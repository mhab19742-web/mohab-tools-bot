#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""بوت «السيرة الذاتية» — تيليجرام.

الأسئلة → معاينة مجانية → تحميل PDF مدفوع (تحويل على المحفظة + موافقة يدوية من صاحب البوت).
الحالة كلها متخزنة في data/state.json والـ workflow بيعمل commit ليها بعد كل تشغيل.
"""
from __future__ import annotations

import asyncio
import io
import json
import logging
import os
import base64
import hashlib
import re
import time
from datetime import datetime, timezone

LOG = logging.getLogger("cv-bot")

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
STATE_PATH = os.environ.get("STATE_PATH") or os.path.join(BASE_DIR, "data", "state.json")
BOT_TOKEN = (os.environ.get("BOT_TOKEN") or "").strip()
VODAFONE = (os.environ.get("VODAFONE_CASH_NUMBER") or "").strip()
# مفتاح تشفير ملف الحالة. الريبو عام، فالحالة لازم تتخزن مشفّرة.
# المفتاح = Fernet key (32 بايت base64) جاي من GitHub Secret اسمه STATE_KEY.
STATE_KEY = (os.environ.get("STATE_KEY") or "").strip()


def _int_env(name: str, default: int) -> int:
    raw = (os.environ.get(name) or "").strip()
    try:
        return int(raw)
    except ValueError:
        return default


OWNER_ID = _int_env("OWNER_ID", 0)
DEFAULT_PRICE = _int_env("PRICE", 15)
RUN_MINUTES = _int_env("RUN_MINUTES", 25)

FLOW = ["name", "title", "phone", "email", "city", "summary",
        "experience", "education", "courses", "skills", "languages"]

GROUPS = {
    "experience": ["job", "company", "period", "tasks"],
    "education": ["degree", "school", "period"],
    "courses": ["name", "provider", "year"],
}


# --------------------------------------------------------------------------- state
def now_iso() -> str:
    return datetime.now(timezone.utc).isoformat(timespec="seconds")


def _state_key() -> str:
    """مفتاح Fernet: STATE_KEY لو موجود، وإلا مشتق من توكن البوت.

    الاشتقاق ده معناه إن مفيش secret إضافي مطلوب: نفس التوكن اللي البوت شغال بيه
    بيعمل مفتاح ثابت. ملحوظة: لو التوكن اتغيّر، الحالة القديمة مش هتتفتح.
    """
    if STATE_KEY:
        return STATE_KEY
    if BOT_TOKEN:
        digest = hashlib.sha256(("cvbot:" + BOT_TOKEN).encode("utf-8")).digest()
        return base64.urlsafe_b64encode(digest).decode("ascii")
    return ""


def _fernet():
    """يرجّع كائن Fernet لو فيه مفتاح، وإلا None."""
    key = _state_key()
    if not key:
        return None
    try:
        from cryptography.fernet import Fernet
    except ImportError:
        LOG.error("مكتبة cryptography مش متسطبة — مش هقدر أفك تشفير الحالة")
        return None
    try:
        return Fernet(key.encode("utf-8"))
    except Exception as exc:
        LOG.error("مفتاح التشفير مش مفتاح Fernet صالح (%s)", type(exc).__name__)
        return None


def _read_state_bytes() -> bytes:
    with open(STATE_PATH, "rb") as f:
        return f.read()


def load_state() -> dict:
    st = {}
    try:
        raw = _read_state_bytes()
        # الحالة المتخزنة في الريبو مشفّرة (بتبدأ بـgAAAAA من Fernet)
        if raw[:6] == b"gAAAAA":
            box = _fernet()
            if box is None:
                raise SystemExit("الحالة مشفّرة ومحتاج مفتاح التشفير (STATE_KEY أو BOT_TOKEN)")
            try:
                raw = box.decrypt(raw)
            except Exception as exc:  # مفتاح مختلف — غالبًا التوكن اتغيّر
                LOG.error("مش قادر أفك تشفير الحالة (%s) — هبدأ بحالة جديدة. "
                          "النسخة القديمة موجودة في تاريخ الريبو", type(exc).__name__)
                raw = b"{}"
        st = json.loads(raw.decode("utf-8"))
    except FileNotFoundError:
        LOG.info("state file not found, starting fresh: %s", STATE_PATH)
    except Exception as exc:  # تالف أو مش JSON
        LOG.warning("could not read state (%s), starting fresh", exc)
    if not isinstance(st, dict):
        st = {}
    st.setdefault("users", {})
    st.setdefault("payments", [])
    st.setdefault("price", DEFAULT_PRICE)
    st.setdefault("wallet", "")
    st.setdefault("created_at", now_iso())
    return st


def save_state(st: dict) -> None:
    folder = os.path.dirname(STATE_PATH) or "."
    os.makedirs(folder, exist_ok=True)
    payload = json.dumps(st, ensure_ascii=False, indent=1, sort_keys=True).encode("utf-8")
    box = _fernet()
    if box is not None:
        payload = box.encrypt(payload)
    tmp = STATE_PATH + ".tmp"
    with open(tmp, "wb") as f:
        f.write(payload)
    os.replace(tmp, STATE_PATH)


STATE = load_state()


def empty_profile() -> dict:
    return {"name": "", "title": "", "phone": "", "email": "", "city": "", "summary": "",
            "experience": [], "education": [], "courses": [],
            "skills": "", "languages": ""}


def get_user(uid: int) -> dict:
    users = STATE["users"]
    u = users.get(str(uid))
    if not u:
        u = {"lang": "ar", "profile": empty_profile(), "step": {"t": "lang"},
             "unlocked": False, "requests": [], "created_at": now_iso()}
        users[str(uid)] = u
    u.setdefault("profile", empty_profile())
    for k, v in empty_profile().items():
        u["profile"].setdefault(k, v)
    u.setdefault("requests", [])
    u.setdefault("unlocked", False)
    u.setdefault("lang", "ar")
    return u


def touch(uid: int, username: str = "", first_name: str = "") -> dict:
    u = get_user(uid)
    if username:
        u["username"] = username
    if first_name:
        u["first_name"] = first_name
    return u


def commit() -> None:
    save_state(STATE)


def current_wallet() -> str:
    """رقم المحفظة: اللي متحفظ في الـ state الأول، وإلا متغير البيئة."""
    saved = (STATE.get("wallet") or "").strip()
    return saved or VODAFONE


# --------------------------------------------------------------------------- نصوص
T = {
    "ar": {
        "choose_lang": "أهلاً بيك 👋\n\nهعملك سيرة ذاتية مرتبة، تبعتها لأي شركة.\n\nتحب السيرة بالعربي ولا بالإنجليزي؟",
        "lang_ar": "عربي 🇪🇬",
        "lang_en": "English 🇬🇧",
        "go": "يلا نبدأ 👌\n\nهسألك شوية أسئلة قصيرة، وكل سؤال تقدر ترجع تعدله في الآخر.",
        "saved": "تمام ✅",
        "preview_head": "دي السيرة بتاعتك 👇\n\n",
        "preview_foot": "\n\nتحب تعمل إيه؟",
        "btn_pdf": "⬇️ نزّل PDF",
        "btn_edit": "✏️ عدّل حاجة",
        "btn_restart": "🔄 ابدأ من جديد",
        "btn_back": "🔙 رجوع",
        "edit_menu": "اختار اللي عايز تعدله:",
        "pay_head": "تحميل الـ PDF بـ {price} جنيه على المحفظة (فودافون كاش / اتصالات كاش) 📲\n\n",
        "pay_number": "حوّل المبلغ على المحفظة دي: {number}\n\nوبعد التحويل ابعت صورة التحويل هنا.",
        "pay_none": "الدفع مش متظبط لحد دلوقتي. كلّم صاحب البوت وهو هيظبطهولك.",
        "btn_pay_proof": "📤 ابعت صورة التحويل",
        "choose_tpl": "اختار شكل السيرة 👇",
        "proof_ask": "ابعت صورة التحويل هنا (صورة أو رسالة فيها رقم العملية).",
        "proof_thanks": "وصلتني ✅\nهنراجع التحويل ونفتحلك التحميل خلال شوية.",
        "unlocked_send": "التحميل مفتوح ✅ ثانية واحدة وهجهز الـ PDF.",
        "invalid_email": "الإيميل مش مظبوط. اكتبه بالشكل ده: name@example.com",
        "invalid_phone": "رقم الموبايل مش مظبوط. اكتب الأرقام بس (مثال: 01012345678).",
        "invalid_short": "محتاج إجابة أطول من كده شوية.",
        "help": (
            "بوت السيرة الذاتية 📄\n\n"
            "/start — تعمل سيرة جديدة\n"
            "/cv — تستلم السيرة PDF (لو التحميل مفتوح)\n"
            "/help — المساعدة\n\n"
            "السيرة والمعاينة مجانًا. تحميل الـ PDF بـ {price} جنيه على المحفظة (فودافون كاش / اتصالات كاش)."
        ),
        "cv_none": "مفيش سيرة محفوظة ليك. اكتب /start ونبدأ.",
        "cv_locked": "السيرة جاهزة، بس التحميل لسه مقفول. اكتب /start واختار «نزّل PDF» عشان تشوف طريقة الدفع.",
        "more_what": {"experience": "خبرة", "education": "مؤهل", "courses": "كورس"},
        "more": "تحب تضيف {what} تانية؟",
        "yes": "أيوه ➕",
        "no": "لأ، كفاية",
        "owner_new": "🔔 طلب تحميل جديد\n\nالاسم: {name}\nuser_id: {uid}\nيوزر: {username}\nالطلب رقم: {rid}\n\nللفتح: /unlock {uid}",
        "owner_proof": "📸 بعت دليل تحويل\n\nuser_id: {uid}\nالطلب رقم: {rid}\n\nللفتح: /unlock {uid}",
        "restart_done": "مسحنا اللي فات. نبدأ من الأول:",
        "owner_help": (
            "\n\n— أوامر صاحب البوت —\n"
            "/pending — الطلبات المستنية\n"
            "/unlock <user_id> — يفتح التحميل لمستخدم\n"
            "/price <رقم> — سعر التحميل\n"
            "/wallet <رقم> — رقم المحفظة اللي الفلوس توصل عليه\n"
            "/stats — الإحصائيات"
        ),
        "wallet_set": "تم. رقم المحفظة بقى: {number}",
        "wallet_show": "رقم المحفظة الحالي: {number}",
        "wallet_usage": "اكتب: /wallet 01xxxxxxxxx",
        "wallet_bad": "الرقم مش مظبوط. اكتب: /wallet 01xxxxxxxxx",
    },
    "en": {
        "choose_lang": "Welcome 👋\n\nI'll build you a clean CV you can send to any company.\n\nArabic or English?",
        "lang_ar": "عربي 🇪🇬",
        "lang_en": "English 🇬🇧",
        "go": "Let's start 👌\n\nA few short questions, and you can edit anything at the end.",
        "saved": "Got it ✅",
        "preview_head": "Here is your CV 👇\n\n",
        "preview_foot": "\n\nWhat next?",
        "btn_pdf": "⬇️ Download PDF",
        "btn_edit": "✏️ Edit something",
        "btn_restart": "🔄 Start over",
        "btn_back": "🔙 Back",
        "edit_menu": "Pick what to edit:",
        "pay_head": "The PDF costs {price} EGP on a mobile wallet (Vodafone Cash / Etisalat Cash) 📲\n\n",
        "pay_number": "Send the amount to this wallet number: {number}\n\nThen send the transfer screenshot here.",
        "pay_none": "Payment isn't set up yet. Message the bot owner and they'll sort it out.",
        "btn_pay_proof": "📤 Send the transfer screenshot",
        "choose_tpl": "Pick a design 👇",
        "proof_ask": "Send the transfer screenshot here (a photo, or a message with the transaction number).",
        "proof_thanks": "Received ✅\nWe'll check the transfer and unlock your download shortly.",
        "unlocked_send": "Download unlocked ✅ one moment, generating the PDF.",
        "invalid_email": "That email doesn't look right. Use the form name@example.com",
        "invalid_phone": "That phone number doesn't look right. Digits only (e.g. 01012345678).",
        "invalid_short": "I need a bit more than that.",
        "help": (
            "CV bot 📄\n\n"
            "/start — build a new CV\n"
            "/cv — get your CV as PDF (once unlocked)\n"
            "/help — this message\n\n"
            "The CV and the preview are free. The PDF costs {price} EGP on a mobile wallet (Vodafone Cash / Etisalat Cash)."
        ),
        "cv_none": "No saved CV for you yet. Send /start to begin.",
        "cv_locked": "Your CV is ready, but the download is still locked. Send /start and tap “Download PDF” to see payment.",
        "more_what": {"experience": "experience", "education": "qualification", "courses": "course"},
        "more": "Add another {what}?",
        "yes": "Yes ➕",
        "no": "No, that's enough",
        "owner_new": "🔔 New download request\n\nName: {name}\nuser_id: {uid}\nusername: {username}\nrequest: {rid}\n\nTo unlock: /unlock {uid}",
        "owner_proof": "📸 Transfer proof received\n\nuser_id: {uid}\nrequest: {rid}\n\nTo unlock: /unlock {uid}",
        "restart_done": "Cleared. Starting over:",
        "owner_help": (
            "\n\n— Owner commands —\n"
            "/pending — pending requests\n"
            "/unlock <user_id> — unlock one user\n"
            "/price <number> — PDF price\n"
            "/wallet <number> — the wallet number that receives payments\n"
            "/stats — statistics"
        ),
        "wallet_set": "Done. Wallet number is now: {number}",
        "wallet_show": "Current wallet number: {number}",
        "wallet_usage": "Send: /wallet 01xxxxxxxxx",
        "wallet_bad": "That number doesn't look right. Send: /wallet 01xxxxxxxxx",
    },
}

PROMPTS = {
    "ar": {
        "name": "✍️ اكتب اسمك بالكامل زي ما تحب يظهر في السيرة:",
        "title": "💼 المسمى الوظيفي اللي بتقدم عليه (مثال: محاسب، كول سنتر، مطور ويب):",
        "phone": "📱 رقم الموبايل:",
        "email": "📧 الإيميل:",
        "city": "📍 المدينة:",
        "summary": "📝 اكتب نبذة قصيرة عنك في ٢-٣ سطور.\nلو مش عارف تكتبها اكتب: سيبها — وأنا أظبطها من بياناتك.",
        "skills": "🛠 المهارات (افصل بينهم بفاصلة):\nمثال: Excel، محاسبة، تواصل، إدارة وقت",
        "languages": "🌍 اللغات ومستواها:\nمثال: عربي - لغة أم، إنجليزي - جيد",
        "group": {
            "experience": {
                "job": "خبرة {n} — اسم الوظيفة (مثال: محاسب):\n(لو مفيش خبرة خالص اكتب: تخطي)",
                "company": "اسم الشركة:",
                "period": "الفترة (مثال: 2022 - 2024، أو: لحد دلوقتي):",
                "tasks": "أهم المهام (سطر واحد، افصل بينهم بفاصلة):",
            },
            "education": {
                "degree": "المؤهل الدراسي (مثال: بكالوريوس تجارة):\n(لو مش عايز تضيفه اكتب: تخطي)",
                "school": "اسم الجامعة أو المدرسة:",
                "period": "سنة التخرج (مثال: 2023):",
            },
            "courses": {
                "name": "اسم الكورس أو الشهادة:\n(لو مفيش اكتب: تخطي)",
                "provider": "الجهة المانحة (مثال: Coursera، وزارة الاتصالات):",
                "year": "السنة (مثال: 2025):",
            },
        },
    },
    "en": {
        "name": "✍️ Your full name as you want it on the CV:",
        "title": "💼 The job title you're applying for (e.g. Accountant, Call center agent, Web developer):",
        "phone": "📱 Phone number:",
        "email": "📧 Email:",
        "city": "📍 City:",
        "summary": "📝 A short profile, 2-3 lines.\nIf you'd rather not write it, send: skip — and I'll write it from your details.",
        "skills": "🛠 Skills (comma separated):\n e.g. Excel, Accounting, Communication, Time management",
        "languages": "🌍 Languages and level:\n e.g. Arabic - native, English - good",
        "group": {
            "experience": {
                "job": "Experience {n} — job title (e.g. Accountant):\n(no experience at all? send: skip)",
                "company": "Company:",
                "period": "Period (e.g. 2022 - 2024, or: present):",
                "tasks": "Main responsibilities (one line, comma separated):",
            },
            "education": {
                "degree": "Degree (e.g. BSc Commerce):\n(send: skip to leave it out)",
                "school": "University or school:",
                "period": "Graduation year (e.g. 2023):",
            },
            "courses": {
                "name": "Course or certificate name:\n(send: skip to leave it out)",
                "provider": "Issuer (e.g. Coursera, Ministry of Communications):",
                "year": "Year (e.g. 2025):",
            },
        },
    },
}

SECTION_TITLES = {
    "ar": {"summary": "الملخص المهني", "experience": "الخبرة العملية", "education": "التعليم",
           "skills": "المهارات", "languages": "اللغات", "courses": "الكورسات والشهادات"},
    "en": {"summary": "PROFILE", "experience": "EXPERIENCE", "education": "EDUCATION",
           "skills": "SKILLS", "languages": "LANGUAGES", "courses": "COURSES & CERTIFICATES"},
}

EDIT_LABELS = {
    "ar": {"name": "الاسم", "title": "المسمى الوظيفي", "phone": "الموبايل", "email": "الإيميل",
           "city": "المدينة", "summary": "النبذة", "experience": "الخبرات",
           "education": "التعليم", "courses": "الكورسات", "skills": "المهارات", "languages": "اللغات"},
    "en": {"name": "Name", "title": "Job title", "phone": "Phone", "email": "Email",
           "city": "City", "summary": "Profile", "experience": "Experience",
           "education": "Education", "courses": "Courses", "skills": "Skills", "languages": "Languages"},
}


# --------------------------------------------------------------------------- actions
def act_text(text: str, kb=None) -> dict:
    return {"type": "text", "text": text, "kb": kb}


def act_doc(filename: str, data: bytes) -> dict:
    return {"type": "doc", "filename": filename, "data": data}


def act_notify(text: str) -> dict:
    return {"type": "notify", "text": text}


def tr(u: dict, key: str, **kw) -> str:
    txt = T[u.get("lang", "ar")][key]
    return txt.format(**kw) if kw else txt


SKIP_GROUP = {"تخطي", "تخطى", "مفيش", "لا يوجد", "skip", "none", "-"}

SKIP_WORDS = {"سيبها", "سيبها.", "skip", "-", "لا", "مش عارف", "معرفش", "idk", "none"}

EMAIL_RE = re.compile(r"^[^@\s]+@[^@\s]+\.[A-Za-z]{2,}$")


def _digits(text: str) -> str:
    table = str.maketrans("٠١٢٣٤٥٦٧٨٩۰۱۲۳۴۵۶۷۸۹", "01234567890123456789")
    return re.sub(r"\D", "", text.translate(table))


def auto_summary(profile: dict, lang: str) -> str:
    title = profile.get("title") or ("محترف" if lang == "ar" else "Professional")
    city = profile.get("city") or ""
    skills = profile.get("skills") or ""
    if lang == "ar":
        base = f"{title}"
        if city:
            base += f" مقيم في {city}"
        if skills:
            first = skills.split("،")[0].split(",")[0].strip()
            base += f"، بخبرة في {first}"
        base += f". بدور على فرصة {title} أقدر أضيف فيها وأتعلم فيها."
        return base
    base = f"{title}"
    if city:
        base += f" based in {city}"
    if skills:
        first = skills.split(",")[0].strip()
        base += f", with hands-on experience in {first}"
    base += f". Looking for a role as {title} where I can contribute and grow."
    return base


# --------------------------------------------------------------------------- السؤال الحالي
def _ask(uid: int, u: dict) -> list:
    lang = u["lang"]
    step = u.get("step") or {"t": "lang"}
    p = PROMPTS[lang]
    if step["t"] == "field":
        return [act_text(p[step["key"]])]
    if step["t"] == "group":
        g, f = step["group"], step["field"]
        n = len(u["profile"][g]) or 1
        return [act_text(p["group"][g][f].format(n=n))]
    if step["t"] == "more":
        g = step["group"]
        what = tr(u, "more_what")[g]
        return [act_text(tr(u, "more", what=what),
                         [[(tr(u, "yes"), "more:yes"), (tr(u, "no"), "more:no")]])]
    if step["t"] == "pay":
        return _pay_actions(uid, u)
    if step["t"] == "preview":
        return _preview_actions(uid, u)
    if step["t"] == "await_payment":
        return [act_text(tr(u, "proof_ask"))]
    return [act_text(tr(u, "choose_lang"),
                     [[(T[lang]["lang_ar"], "lang:ar"), (T[lang]["lang_en"], "lang:en")]])]


def _pay_actions(uid: int, u: dict) -> list:
    price = STATE.get("price", DEFAULT_PRICE)
    head = tr(u, "pay_head", price=price)
    wallet = current_wallet()
    if wallet:
        u["step"] = {"t": "pay"}
        kb = [[(tr(u, "btn_pay_proof"), "pay:proof")], [(tr(u, "btn_back"), "nav:back")]]
        return [act_text(head + tr(u, "pay_number", number=wallet), kb)]
    return [act_text(head + tr(u, "pay_none"), [[(tr(u, "btn_back"), "nav:back")]])]


def _preview_actions(uid: int, u: dict) -> list:
    u["step"] = {"t": "preview"}
    text = tr(u, "preview_head") + build_preview(u["profile"], u["lang"]) + tr(u, "preview_foot")
    kb = [[(tr(u, "btn_pdf"), "nav:pdf")], [(tr(u, "btn_edit"), "nav:edit"),
                                            (tr(u, "btn_restart"), "nav:restart")]]
    return [act_text(text, kb)]


def _edit_menu(uid: int, u: dict) -> list:
    labels = EDIT_LABELS[u["lang"]]
    rows, row = [], []
    for key in FLOW:
        row.append((labels[key], "edit:" + key))
        if len(row) == 2:
            rows.append(row)
            row = []
    if row:
        rows.append(row)
    rows.append([(tr(u, "btn_back"), "nav:back")])
    return [act_text(tr(u, "edit_menu"), rows)]


# --------------------------------------------------------------------------- تدفق الأسئلة
def start(uid: int) -> list:
    u = get_user(uid)
    u["profile"] = empty_profile()
    u["step"] = {"t": "lang"}
    commit()
    return [act_text(tr(u, "choose_lang"),
                     [[(T[u["lang"]]["lang_ar"], "lang:ar"), (T[u["lang"]]["lang_en"], "lang:en")]])]


def set_lang(uid: int, lang: str) -> list:
    u = get_user(uid)
    u["lang"] = "en" if lang == "en" else "ar"
    u["profile"] = empty_profile()
    u["step"] = {"t": "field", "key": FLOW[0], "ret": "flow"}
    commit()
    return [act_text(tr(u, "go")), act_text(PROMPTS[u["lang"]][FLOW[0]])]


def _next_section(section: str):
    i = FLOW.index(section)
    return FLOW[i + 1] if i + 1 < len(FLOW) else None


def _goto_section(uid: int, u: dict, section, ret: str) -> list:
    if section is None:
        return _preview_actions(uid, u)
    if section in GROUPS:
        u["profile"][section] = []
        u["profile"][section].append({})
        u["step"] = {"t": "group", "group": section, "field": GROUPS[section][0], "ret": ret}
        return _ask(uid, u)
    u["step"] = {"t": "field", "key": section, "ret": ret}
    return _ask(uid, u)


def _validate(u: dict, key: str, text: str):
    """يرجّع رسالة خطأ أو None."""
    lang = u["lang"]
    t = T[lang]
    if key == "email" and not EMAIL_RE.match(text):
        return t["invalid_email"]
    if key == "phone" and len(_digits(text)) < 8:
        return t["invalid_phone"]
    if key in ("name", "title", "city", "skills", "languages") and len(text) < 2:
        return t["invalid_short"]
    return None


def _store_field(u: dict, key: str, text: str) -> None:
    if key == "phone":
        digits = _digits(text)
        if digits.startswith("20") and len(digits) > 10:
            digits = "0" + digits[2:]
        u["profile"][key] = digits
    elif key == "summary":
        u["profile"][key] = "" if text.strip().lower() in SKIP_WORDS else text.strip()
    else:
        u["profile"][key] = text.strip()


def on_text_core(uid: int, text: str) -> list:
    u = get_user(uid)
    text = (text or "").strip()
    step = u.get("step") or {"t": "lang"}
    t = step["t"]

    if t == "lang" or t == "preview" or t == "pay":
        return _ask(uid, u)
    if t == "await_payment":
        return _take_proof(uid, u, text)
    if t == "field":
        key = step["key"]
        if not text:
            return [act_text(tr(u, "invalid_short"))] + _ask(uid, u)
        err = _validate(u, key, text)
        if err:
            return [act_text(err)]
        _store_field(u, key, text)
        if key == "summary" and not u["profile"]["summary"]:
            u["profile"]["summary"] = auto_summary(u["profile"], u["lang"])
        ret = step.get("ret", "flow")
        if ret == "preview":
            commit()
            return [act_text(tr(u, "saved"))] + _preview_actions(uid, u)
        nxt = _next_section(key)
        commit()
        return _goto_section(uid, u, nxt, "flow")
    if t == "group":
        g, f = step["group"], step["field"]
        if not text:
            return [act_text(tr(u, "invalid_short"))]
        if f == GROUPS[g][0] and text.strip().lower() in SKIP_GROUP:
            u["profile"][g] = [e for e in u["profile"][g] if any(v for v in e.values())]
            ret = step.get("ret", "flow")
            if ret == "preview":
                commit()
                return [act_text(tr(u, "saved"))] + _preview_actions(uid, u)
            nxt = _next_section(g)
            commit()
            return _goto_section(uid, u, nxt, "flow")
        entries = u["profile"][g]
        if not entries:
            entries.append({})
        entries[-1][f] = text
        fields = GROUPS[g]
        i = fields.index(f)
        if i + 1 < len(fields):
            u["step"] = {"t": "group", "group": g, "field": fields[i + 1], "ret": step.get("ret", "flow")}
            commit()
            return _ask(uid, u)
        u["step"] = {"t": "more", "group": g, "ret": step.get("ret", "flow")}
        commit()
        return _ask(uid, u)
    if t == "more":
        low = text.strip().lower()
        if low in {"أيوه", "ايوه", "أيوة", "yes", "y", "١"}:
            return _more_yes(uid, u)
        return _more_no(uid, u)
    return _ask(uid, u)


def _more_yes(uid: int, u: dict) -> list:
    step = u["step"]
    g = step["group"]
    u["profile"][g].append({})
    u["step"] = {"t": "group", "group": g, "field": GROUPS[g][0], "ret": step.get("ret", "flow")}
    commit()
    return _ask(uid, u)


def _more_no(uid: int, u: dict) -> list:
    step = u["step"]
    g = step["group"]
    ret = step.get("ret", "flow")
    u["profile"][g] = [e for e in u["profile"][g] if any(v for v in e.values())]
    if ret == "preview":
        commit()
        return _preview_actions(uid, u)
    nxt = _next_section(g)
    commit()
    return _goto_section(uid, u, nxt, "flow")


def _take_proof(uid: int, u: dict, text: str) -> list:
    rid = len(STATE["payments"]) + 1
    entry = {"id": rid, "user_id": uid, "ts": now_iso(), "status": "pending",
             "note": (text or "")[:300], "name": u["profile"].get("name", "")}
    STATE["payments"].append(entry)
    u["requests"].append({"id": rid, "ts": entry["ts"], "status": "pending"})
    u["step"] = {"t": "preview"}
    commit()
    who = ("@" + u["username"]) if u.get("username") else "—"
    out = [act_notify(tr(u, "owner_proof", uid=uid, rid=rid)),
           act_text(tr(u, "proof_thanks"))]
    LOG.info("payment proof from %s (request %s) %s", uid, rid, who)
    return out


def on_callback_core(uid: int, data: str) -> list:
    u = get_user(uid)
    if data.startswith("lang:"):
        return set_lang(uid, data.split(":", 1)[1])
    if data == "more:yes":
        if (u.get("step") or {}).get("t") != "more":
            return _ask(uid, u)
        return _more_yes(uid, u)
    if data == "more:no":
        if (u.get("step") or {}).get("t") != "more":
            return _ask(uid, u)
        return _more_no(uid, u)
    if data == "nav:pdf":
        return pdf_or_pay(uid, u)
    if data == "nav:edit":
        return _edit_menu(uid, u)
    if data == "nav:back":
        return _preview_actions(uid, u)
    if data == "nav:restart":
        out = start(uid)
        return [act_text(tr(u, "restart_done"))] + out
    if data.startswith("tpl:"):
        u["template"] = data.split(":", 1)[1]
        commit()
        return [act_text(tr(u, "unlocked_send")), _cv_document(uid, u)]
    if data == "pay:proof":
        u["step"] = {"t": "await_payment"}
        commit()
        return [act_text(tr(u, "proof_ask"))]
    if data.startswith("edit:"):
        key = data.split(":", 1)[1]
        if key in GROUPS:
            u["profile"][key] = [{}]
            u["step"] = {"t": "group", "group": key, "field": GROUPS[key][0], "ret": "preview"}
            commit()
            return _ask(uid, u)
        u["step"] = {"t": "field", "key": key, "ret": "preview"}
        commit()
        return _ask(uid, u)
    return _ask(uid, u)


def pdf_or_pay(uid: int, u: dict = None) -> list:
    u = u or get_user(uid)
    if u.get("unlocked"):
        labels = TEMPLATE_LABELS[u["lang"]]
        kb = [[(labels[k], "tpl:" + k) for k in ("classic", "modern", "minimal")],
              [(tr(u, "btn_back"), "nav:back")]]
        return [act_text(tr(u, "choose_tpl"), kb)]
    return _pay_actions(uid, u)


def _cv_document(uid: int, u: dict) -> dict:
    data = build_pdf(u["profile"], u["lang"], u.get("template") or "classic")
    safe = re.sub(r"[^\w\u0600-\u06FF]+", "_", u["profile"].get("name") or "CV").strip("_") or "CV"
    return act_doc(f"CV_{safe}.pdf", data)


# --------------------------------------------------------------------------- معاينة نصية
def _split_list(value: str) -> list:
    if not value:
        return []
    parts = re.split(r"[،,؛;]\s*", value)
    return [p.strip() for p in parts if p.strip()]


def build_preview(profile: dict, lang: str) -> str:
    titles = SECTION_TITLES[lang]
    p = profile
    lines = []
    head = [p.get("name") or "—"]
    if p.get("title"):
        head.append(p["title"])
    contact = []
    if p.get("phone"):
        contact.append("📱 " + p["phone"])
    if p.get("email"):
        contact.append("📧 " + p["email"])
    if p.get("city"):
        contact.append("📍 " + p["city"])
    out = [head[0]]
    if len(head) > 1:
        out.append(head[1])
    if contact:
        out.append(" | ".join(contact))

    if p.get("summary"):
        out += ["", titles["summary"], p["summary"]]

    if p.get("experience"):
        out += ["", titles["experience"]]
        for e in p["experience"]:
            if not any(e.values()):
                continue
            line = " • " + " — ".join(x for x in [e.get("job", ""), e.get("company", "")] if x)
            if e.get("period"):
                line += f" ({e['period']})"
            out.append(line)
            for task in _split_list(e.get("tasks", "")):
                out.append("    - " + task)

    if p.get("education"):
        out += ["", titles["education"]]
        for e in p["education"]:
            if not any(e.values()):
                continue
            line = " • " + " — ".join(x for x in [e.get("degree", ""), e.get("school", "")] if x)
            if e.get("period"):
                line += f" ({e['period']})"
            out.append(line)

    if p.get("skills"):
        out += ["", titles["skills"], " • " + " · ".join(_split_list(p["skills"]))]

    if p.get("languages"):
        out += ["", titles["languages"], " • " + " · ".join(_split_list(p["languages"]))]

    if p.get("courses"):
        rows = [e for e in p["courses"] if any(e.values())]
        if rows:
            out += ["", titles["courses"]]
            for e in rows:
                line = " • " + " — ".join(x for x in [e.get("name", ""), e.get("provider", "")] if x)
                if e.get("year"):
                    line += f" ({e['year']})"
                out.append(line)

    return "\n".join(out)


# --------------------------------------------------------------------------- PDF
TEMPLATES = {
    "classic": {"accent": "#1F3A5F", "header": "centered", "rule": True},
    "modern": {"accent": "#0F766E", "header": "band", "rule": False},
    "minimal": {"accent": "#7C2D12", "header": "left", "rule": True},
}
TEMPLATE_LABELS = {"ar": {"classic": "كلاسيك", "modern": "مودرن", "minimal": "مينيمال"},
                   "en": {"classic": "Classic", "modern": "Modern", "minimal": "Minimal"}}

FONT_BODY, FONT_BOLD = "CVBody", "CVBold"
_FONTS_READY = False

FONT_FILES = {
    "body": [os.path.join(BASE_DIR, "fonts", "Amiri-Regular.ttf"),
             "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
             "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf"],
    "bold": [os.path.join(BASE_DIR, "fonts", "Amiri-Bold.ttf"),
             "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
             "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf"],
}


def _register_fonts() -> None:
    global _FONTS_READY
    if _FONTS_READY:
        return
    from reportlab.pdfbase import pdfmetrics
    from reportlab.pdfbase.ttfonts import TTFont
    ok = {}
    for kind, paths in FONT_FILES.items():
        for path in paths:
            if os.path.exists(path):
                try:
                    pdfmetrics.registerFont(TTFont(FONT_BODY if kind == "body" else FONT_BOLD, path))
                    ok[kind] = path
                    break
                except Exception as exc:  # خط تالف
                    LOG.warning("font %s failed: %s", path, exc)
    if "body" not in ok:
        LOG.warning("no Unicode font found — Arabic will not render")
        pdfmetrics.registerFont(TTFont(FONT_BODY, FONT_FILES["body"][0])) if os.path.exists(FONT_FILES["body"][0]) else None
    if "bold" not in ok:
        try:
            pdfmetrics.registerFont(TTFont(FONT_BOLD, ok.get("body", FONT_FILES["body"][0])))
        except Exception:
            pass
    LOG.info("fonts: %s", ok)
    _FONTS_READY = True


def _shape(text: str, lang: str) -> str:
    if lang != "ar":
        return text
    import arabic_reshaper
    from bidi.algorithm import get_display
    try:
        return get_display(arabic_reshaper.reshape(text), base_dir="R")
    except Exception:
        return get_display(arabic_reshaper.reshape(text))


def _hex(color: str):
    from reportlab.lib.colors import HexColor
    return HexColor(color)


def _width(text: str, font: str, size: float, lang: str) -> float:
    from reportlab.pdfbase.pdfmetrics import stringWidth
    return stringWidth(_shape(text, lang), font, size)


def _wrap(text: str, font: str, size: float, maxw: float, lang: str) -> list:
    lines, cur = [], ""
    for word in (text or "").split():
        cand = (cur + " " + word).strip()
        if not cur or _width(cand, font, size, lang) <= maxw:
            cur = cand
        else:
            lines.append(cur)
            cur = word
    if cur:
        lines.append(cur)
    return lines or [""]


class _Sheet:
    """راسم PDF بسيط بيتحكم في مكان الكتابة بنفسه (عشان العربي يتكتب صح)."""

    def __init__(self, template: dict, lang: str):
        from reportlab.lib.pagesizes import A4
        from reportlab.pdfgen import canvas
        self.buf = io.BytesIO()
        self.c = canvas.Canvas(self.buf, pagesize=A4)
        self.W, self.H = A4
        self.margin = 46
        self.tpl = template
        self.lang = lang
        self.accent = _hex(template["accent"])
        self.grey = _hex("#4B5563")
        self.dark = _hex("#111827")
        self.y = self.H - self.margin
        self.page = 1
        self.left = self.margin
        self.right = self.W - self.margin

    # --- primitives
    def space(self, amount: float) -> None:
        self.y -= amount

    def ensure(self, height: float) -> None:
        if self.y - height < self.margin + 20:
            self.footer()
            self.c.showPage()
            self.page += 1
            self.y = self.H - self.margin

    def footer(self) -> None:
        self.c.setFont(FONT_BODY, 7.5)
        self.c.setFillColor(_hex("#9CA3AF"))
        self.c.drawCentredString(self.W / 2, 22, str(self.page))

    def text(self, txt: str, font: str, size: float, color, x_left=None, x_right=None,
             leading=None, indent=0.0, centered=False) -> None:
        xl = self.left if x_left is None else x_left
        xr = self.right if x_right is None else x_right
        if self.lang == "ar":
            xr -= indent
        else:
            xl += indent
        lines = _wrap(txt, font, size, xr - xl, self.lang)
        lead = leading or size * 1.45
        self.c.setFont(font, size)
        self.c.setFillColor(color)
        for line in lines:
            self.ensure(lead)
            shaped = _shape(line, self.lang)
            if centered:
                self.c.drawCentredString((xl + xr) / 2, self.y, shaped)
            elif self.lang == "ar":
                self.c.drawRightString(xr, self.y, shaped)
            else:
                self.c.drawString(xl, self.y, shaped)
            self.y -= lead

    def rule(self, color=None, thickness: float = 0.8) -> None:
        self.c.setStrokeColor(color or _hex("#D1D5DB"))
        self.c.setLineWidth(thickness)
        self.c.line(self.left, self.y + 4, self.right, self.y + 4)

    def section(self, title: str) -> None:
        self.ensure(52)
        self.y -= 17
        self.text(title, FONT_BOLD, 11.5, self.accent, leading=15)
        if self.tpl["rule"]:
            self.rule(self.accent, 1.2)
            self.y -= 13
        else:
            self.y -= 8

    def bullet(self, txt: str) -> None:
        size = 9.8
        lead = size * 1.55
        self.ensure(lead)
        self.c.setFont(FONT_BODY, size)
        self.c.setFillColor(self.accent)
        if self.lang == "ar":
            self.c.drawRightString(self.right, self.y, "•")
            self.text(txt, FONT_BODY, size, self.grey, x_right=self.right - 13, leading=lead)
        else:
            self.c.drawString(self.left, self.y, "•")
            self.text(txt, FONT_BODY, size, self.grey, x_left=self.left + 13, leading=lead)

    def entry(self, head: str, tail: str = "") -> None:
        """سطر عنوان (بولد) + حاجة على جنبه (مدة/سنة) بلون أهدى."""
        size = 9.8
        lead = size * 1.55
        self.ensure(lead)
        avail = (self.right - self.left) - 16
        hw = _width(head, FONT_BOLD, size, self.lang)
        tw = _width(tail, FONT_BODY, size, self.lang) if tail else 0
        self.c.setFont(FONT_BODY, size)
        self.c.setFillColor(self.accent)
        if self.lang == "ar":
            self.c.drawRightString(self.right, self.y, "•")
            xr = self.right - 13
            if tail and hw + tw + 8 <= avail:
                self.c.setFont(FONT_BODY, size)
                self.c.setFillColor(self.grey)
                self.c.drawRightString(xr - hw - 6, self.y, _shape(tail, self.lang))
                self.c.setFont(FONT_BOLD, size)
                self.c.setFillColor(self.dark)
                self.c.drawRightString(xr, self.y, _shape(head, self.lang))
                self.y -= lead
            else:
                self.text(head, FONT_BOLD, size, self.dark, x_right=xr, leading=lead)
                if tail:
                    self.text(tail, FONT_BODY, size, self.grey, x_right=xr, leading=lead)
        else:
            self.c.drawString(self.left, self.y, "•")
            xl = self.left + 13
            if tail and hw + tw + 8 <= avail:
                self.c.setFont(FONT_BOLD, size)
                self.c.setFillColor(self.dark)
                self.c.drawString(xl, self.y, head)
                self.c.setFont(FONT_BODY, size)
                self.c.setFillColor(self.grey)
                self.c.drawString(xl + hw + 6, self.y, tail)
                self.y -= lead
            else:
                self.text(head, FONT_BOLD, size, self.dark, x_left=xl, leading=lead)
                if tail:
                    self.text(tail, FONT_BODY, size, self.grey, x_left=xl, leading=lead)


def _period(text: str, lang: str) -> str:
    """يمنع انعكاس ترتيب الأرقام في «2022 - 2024» جوه نص عربي."""
    if not text:
        return ""
    if lang == "ar":
        return re.sub(r"(\d)\s*[-\u2013]\s*(\d)", "\\1\u200e - \u200e\\2", text)
    return text


def _contact_line(profile: dict) -> str:
    parts = [profile.get("phone", ""), profile.get("email", ""), profile.get("city", "")]
    return "  |  ".join(p for p in parts if p)


def _draw_header(s: _Sheet, profile: dict, lang: str) -> None:
    style = s.tpl["header"]
    name = profile.get("name") or ("سيرة ذاتية" if lang == "ar" else "Curriculum Vitae")
    title = profile.get("title", "")
    contact = _contact_line(profile)

    if style == "band":
        from reportlab.lib.colors import white
        band_h = 104
        s.c.setFillColor(s.accent)
        s.c.rect(0, s.H - band_h, s.W, band_h, stroke=0, fill=1)
        s.y = s.H - 44
        s.c.setFillColor(white)
        s.c.setFont(FONT_BOLD, 24)
        shaped = _shape(name, lang)
        if lang == "ar":
            s.c.drawRightString(s.right, s.y, shaped)
        else:
            s.c.drawString(s.left, s.y, shaped)
        s.y -= 24
        if title:
            s.c.setFont(FONT_BODY, 12.5)
            shaped = _shape(title, lang)
            if lang == "ar":
                s.c.drawRightString(s.right, s.y, shaped)
            else:
                s.c.drawString(s.left, s.y, shaped)
            s.y -= 17
        if contact:
            s.c.setFont(FONT_BODY, 9)
            shaped = _shape(contact, lang)
            if lang == "ar":
                s.c.drawRightString(s.right, s.y, shaped)
            else:
                s.c.drawString(s.left, s.y, shaped)
        s.y = s.H - band_h - 22
        return

    if style == "centered":
        s.y = s.H - s.margin - 18
        s.text(name, FONT_BOLD, 24, s.dark, centered=True, leading=28)
        if title:
            s.text(title, FONT_BODY, 12.5, s.accent, centered=True, leading=17)
        if contact:
            s.text(contact, FONT_BODY, 9, s.grey, centered=True, leading=14)
        s.y -= 6
        s.rule(s.accent, 1.4)
        s.y -= 8
        return

    # left
    s.y = s.H - s.margin - 16
    s.text(name, FONT_BOLD, 26, s.dark, leading=30)
    if title:
        s.text(title, FONT_BODY, 12.5, s.accent, leading=17)
    if contact:
        s.text(contact, FONT_BODY, 9, s.grey, leading=14)
    s.y -= 4
    s.rule(s.accent, 1.4)
    s.y -= 8


def build_pdf(profile: dict, lang: str, template: str = "classic") -> bytes:
    """يرجّع بايتات PDF جاهزة للإرسال."""
    _register_fonts()
    tpl = TEMPLATES.get(template or "classic", TEMPLATES["classic"])
    s = _Sheet(tpl, lang)
    titles = SECTION_TITLES[lang]
    _draw_header(s, profile, lang)

    if profile.get("summary"):
        s.section(titles["summary"])
        s.text(profile["summary"], FONT_BODY, 9.8, s.grey, leading=15)

    exp = [e for e in profile.get("experience") or [] if any(v for v in e.values())]
    if exp:
        s.section(titles["experience"])
        for e in exp:
            head = " — ".join(x for x in [e.get("job", ""), e.get("company", "")] if x)
            s.entry(head, _period(e.get("period", ""), lang))
            for task in _split_list(e.get("tasks", "")):
                s.bullet(task)
            s.y -= 6

    edu = [e for e in profile.get("education") or [] if any(v for v in e.values())]
    if edu:
        s.section(titles["education"])
        for e in edu:
            head = " — ".join(x for x in [e.get("degree", ""), e.get("school", "")] if x)
            tail = f"({_period(e.get('period', ''), lang)})" if e.get("period") else ""
            s.entry(head, tail)
            s.y -= 2

    if profile.get("skills"):
        s.section(titles["skills"])
        s.text(" · ".join(_split_list(profile["skills"])), FONT_BODY, 9.8, s.grey, leading=15)

    if profile.get("languages"):
        s.section(titles["languages"])
        s.text(" · ".join(_split_list(profile["languages"])), FONT_BODY, 9.8, s.grey, leading=15)

    courses = [e for e in profile.get("courses") or [] if any(v for v in e.values())]
    if courses:
        s.section(titles["courses"])
        for e in courses:
            head = " — ".join(x for x in [e.get("name", ""), e.get("provider", "")] if x)
            tail = f"({_period(e.get('year', ''), lang)})" if e.get("year") else ""
            s.entry(head, tail)

    s.footer()
    s.c.showPage()
    s.c.save()
    return s.buf.getvalue()


# --------------------------------------------------------------------------- طبقة تيليجرام
def _remember(update) -> int:
    user = update.effective_user
    touch(user.id, user.username or "", user.first_name or "")
    return user.id


def _chunks(text: str, limit: int = 3800) -> list:
    """تيليجرام بيرفض الرسايل الأطول من 4096 حرف — بنقسّمها."""
    if len(text) <= limit:
        return [text]
    parts, cur = [], ""
    for line in text.split("\n"):
        if len(cur) + len(line) + 1 > limit:
            parts.append(cur)
            cur = line
        else:
            cur = (cur + "\n" + line) if cur else line
    if cur:
        parts.append(cur)
    return parts


async def _send(bot, chat_id: int, actions: list) -> None:
    from telegram import InlineKeyboardButton, InlineKeyboardMarkup
    for a in actions:
        if a["type"] == "text":
            kb = None
            if a.get("kb"):
                kb = InlineKeyboardMarkup([[InlineKeyboardButton(label, callback_data=data)
                                            for label, data in row] for row in a["kb"]])
            chunks = _chunks(a["text"])
            for i, chunk in enumerate(chunks):
                await bot.send_message(chat_id, chunk,
                                       reply_markup=kb if i == len(chunks) - 1 else None)
        elif a["type"] == "doc":
            await bot.send_document(chat_id, document=io.BytesIO(a["data"]),
                                    filename=a["filename"], caption=a["filename"])
        elif a["type"] == "notify" and OWNER_ID:
            try:
                await bot.send_message(OWNER_ID, a["text"].replace("`", ""))
            except Exception as exc:
                LOG.warning("owner notify failed: %s", exc)


async def cmd_start(update, context):
    uid = _remember(update)
    await _send(context.bot, uid, start(uid))


async def cmd_help(update, context):
    uid = _remember(update)
    u = get_user(uid)
    text = tr(u, "help", price=STATE.get("price", DEFAULT_PRICE))
    if update.effective_user.id == OWNER_ID:
        text += tr(u, "owner_help")
    await _send(context.bot, uid, [act_text(text)])


async def cmd_id(update, context):
    uid = _remember(update)
    await _send(context.bot, uid, [act_text(f"user_id: {uid}")])


async def cmd_cv(update, context):
    uid = _remember(update)
    u = get_user(uid)
    if not (u["profile"].get("name") or u["profile"].get("title")):
        await _send(context.bot, uid, [act_text(tr(u, "cv_none"))])
        return
    await _send(context.bot, uid, pdf_or_pay(uid, u))


async def cmd_pending(update, context):
    if update.effective_user.id != OWNER_ID:
        return
    rows = [p for p in STATE["payments"] if p.get("status") == "pending"]
    if not rows:
        await _send(context.bot, update.effective_user.id, [act_text("مفيش طلبات مستنية ✅")])
        return
    out = ["طلبات مستنية:"]
    for p in rows[-25:]:
        out.append(f"#{p['id']} — {p.get('name') or '—'} — user_id {p['user_id']} — {p['ts'][:16]}")
    out.append("\nللفتح: /unlock <user_id>")
    await _send(context.bot, update.effective_user.id, [act_text("\n".join(out))])


async def cmd_unlock(update, context):
    if update.effective_user.id != OWNER_ID:
        return
    args = context.args or []
    if not args or not args[0].lstrip("-").isdigit():
        await _send(context.bot, OWNER_ID, [act_text("اكتب: /unlock <user_id>")])
        return
    target = int(args[0])
    if str(target) not in STATE["users"]:
        await _send(context.bot, OWNER_ID, [act_text(f"مفيش مستخدم بالرقم {target}")])
        return
    u = get_user(target)
    u["unlocked"] = True
    opened = 0
    for p in STATE["payments"]:
        if p["user_id"] == target and p.get("status") == "pending":
            p["status"] = "unlocked"
            p["unlocked_at"] = now_iso()
            opened += 1
    commit()
    await _send(context.bot, OWNER_ID, [act_text(f"اتفتح لـ {target} ✅ ({opened} طلب)")])
    try:
        await context.bot.send_message(target, "تم فتح التحميل بتاعك ✅\nاكتب /cv وهبعتلك السيرة PDF.")
    except Exception as exc:
        LOG.warning("could not message %s: %s", target, exc)


async def cmd_price(update, context):
    if update.effective_user.id != OWNER_ID:
        return
    args = context.args or []
    if not args or not args[0].isdigit():
        await _send(context.bot, OWNER_ID, [act_text(f"السعر الحالي: {STATE.get('price')} جنيه\nللتغيير: /price 20")])
        return
    STATE["price"] = int(args[0])
    commit()
    await _send(context.bot, OWNER_ID, [act_text(f"السعر بقى {STATE['price']} جنيه ✅")])


async def cmd_wallet(update, context):
    if update.effective_user.id != OWNER_ID:
        return
    u = get_user(OWNER_ID)
    args = context.args or []
    raw = " ".join(args).strip()
    if not raw:
        wallet = current_wallet()
        await _send(context.bot, OWNER_ID,
                    [act_text(tr(u, "wallet_show", number=wallet) if wallet else tr(u, "wallet_usage"))])
        return
    digits = _digits(raw)
    if len(digits) < 8:
        await _send(context.bot, OWNER_ID, [act_text(tr(u, "wallet_bad"))])
        return
    if digits.startswith("20") and len(digits) > 10:
        digits = "0" + digits[2:]
    STATE["wallet"] = digits
    commit()
    await _send(context.bot, OWNER_ID, [act_text(tr(u, "wallet_set", number=digits))])


async def cmd_stats(update, context):
    if update.effective_user.id != OWNER_ID:
        return
    users = STATE["users"]
    cvs = sum(1 for u in users.values() if u["profile"].get("name"))
    paid = [p for p in STATE["payments"] if p.get("status") == "unlocked"]
    pending = [p for p in STATE["payments"] if p.get("status") == "pending"]
    revenue = len(paid) * STATE.get("price", DEFAULT_PRICE)
    text = (f"السير الذاتية: {cvs}\nالمستخدمين: {len(users)}\n"
            f"مدفوعات مفتوحة: {len(paid)}\nطلبات مستنية: {len(pending)}\n"
            f"الإيراد: {revenue} جنيه")
    await _send(context.bot, OWNER_ID, [act_text(text)])


async def on_text(update, context):
    uid = _remember(update)
    text = update.message.text or ""
    await _send(context.bot, uid, on_text_core(uid, text))


async def on_photo(update, context):
    uid = _remember(update)
    u = get_user(uid)
    step = u.get("step") or {}
    if step.get("t") == "await_payment":
        await _send(context.bot, uid, _take_proof(uid, u, "صورة تحويل"))
        return
    await _send(context.bot, uid, [act_text(tr(u, "proof_ask")), _ask(uid, u)[0]])


async def on_document(update, context):
    return await on_photo(update, context)


async def on_callback(update, context):
    q = update.callback_query
    await q.answer()
    uid = _remember(update)
    try:
        await q.edit_message_reply_markup(reply_markup=None)
    except Exception:
        pass
    await _send(context.bot, uid, on_callback_core(uid, q.data or ""))


def main() -> None:
    from telegram import Update
    from telegram.ext import (Application, CallbackQueryHandler, CommandHandler,
                              MessageHandler, filters)
    logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(name)s %(message)s")
    if not BOT_TOKEN:
        raise SystemExit("BOT_TOKEN مش متظبط")
    LOG.info("state=%s owner=%s price=%s run_minutes=%s encrypt=%s", STATE_PATH, OWNER_ID,
             STATE.get("price"), RUN_MINUTES,
             ("STATE_KEY" if STATE_KEY else ("derived" if BOT_TOKEN else "OFF")))
    async def _post_init(application):
        async def _stop_later():
            await asyncio.sleep(max(1, RUN_MINUTES) * 60)
            LOG.info("وقت التشغيل خلص، بنقفل بهدوء")
            application.stop_running()
        asyncio.create_task(_stop_later())

    app = Application.builder().token(BOT_TOKEN).post_init(_post_init).build()
    app.add_handler(CommandHandler("start", cmd_start))
    app.add_handler(CommandHandler("help", cmd_help))
    app.add_handler(CommandHandler("id", cmd_id))
    app.add_handler(CommandHandler("cv", cmd_cv))
    app.add_handler(CommandHandler("pending", cmd_pending))
    app.add_handler(CommandHandler("unlock", cmd_unlock))
    app.add_handler(CommandHandler("price", cmd_price))
    app.add_handler(CommandHandler("wallet", cmd_wallet))
    app.add_handler(CommandHandler("stats", cmd_stats))
    app.add_handler(CallbackQueryHandler(on_callback))
    app.add_handler(MessageHandler(filters.PHOTO, on_photo))
    app.add_handler(MessageHandler(filters.Document.ALL, on_document))
    app.add_handler(MessageHandler(filters.TEXT & ~filters.COMMAND, on_text))
    LOG.info("polling…")
    app.run_polling(timeout=30, allowed_updates=Update.ALL_TYPES, drop_pending_updates=False)
    LOG.info("stopped")


if __name__ == "__main__":
    main()
