#!/usr/bin/env python3
"""مسابقة «سؤال النهاردة» — بوت النقاط والترتيب الأسبوعي.

بيشتغل على GitHub Actions كل 5 دقايق، ومحتاجش سيرفر ولا داتابيز:

  1) يقرأ تحديثات البوت (رسايل الخاص + ضغطات الأزرار) ويصحح الإجابات ويسجل النقاط.
  2) ينشر سؤال اليوم في القناة الساعة 8 بالليل (مرة واحدة بس في اليوم).
  3) ينشر ترتيب الأسبوع كل يوم جمعة 10 بالليل، ويكافئ الأول والتاني
     (رسالة في الخاص + لينك المطور).

النقاط بتتحفظ في quiz-bot/data/state.json جوه الريبو، والوركفلو بيعملها commit
في آخر كل تشغيل — فمفيش ضياع لما الـ runner يقفل.

الاستخدام:
    python3 quiz-bot/quiz_bot.py                # التشغيل العادي
    python3 quiz-bot/quiz_bot.py --check        # فحص التوكن والقناة (قراءة بس)
    python3 quiz-bot/quiz_bot.py --preview      # طباعة الرسايل من غير أي إرسال
    python3 quiz-bot/quiz_bot.py --force-post   # تنزيل سؤال النهاردة فورًا
    python3 quiz-bot/quiz_bot.py --no-post      # معالجة الإجابات بس، من غير نشر
"""

import argparse
import datetime as dt
import html
import json
import os
import pathlib
import sys
import time
import urllib.error
import urllib.request
from zoneinfo import ZoneInfo

ROOT = pathlib.Path(__file__).resolve().parent.parent
BANK_PATH = ROOT / "daily-question" / "questions.json"
STATE_PATH = ROOT / "quiz-bot" / "data" / "state.json"

TZ = ZoneInfo("Africa/Cairo")
EPOCH = dt.date(2026, 1, 1)
POINTS = 10
POST_HOUR = 20          # سؤال اليوم 8 بالليل
POST_HOUR_12 = POST_HOUR % 12 or 12
OPEN_HOURS = 10          # مدة السؤال من لحظة نشره
WEEKLY_WEEKDAY = 4      # الجمعة (0 = الاتنين)
WEEKLY_HOUR = 22        # الترتيب 10 بالليل
WEEKLY_DAYS = 7

DEFAULT_CHANNEL = "@mohab_jokr"
OWNER_USERNAME = (os.environ.get("OWNER_USERNAME") or "MOHAB_EL_JOKER").strip().lstrip("@")
TOKEN = os.environ.get("QUIZ_BOT_TOKEN", "").strip()
CHANNEL = (os.environ.get("QUIZ_CHANNEL") or DEFAULT_CHANNEL).strip()

AR_DIGITS = "٠١٢٣٤٥٦٧٨٩"
AR_MONTHS = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو",
             "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"]
AR_WEEKDAYS = ["الاتنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت", "الأحد"]
LETTERS = {"ا": 0, "أ": 0, "a": 0, "ب": 1, "b": 1, "ج": 2, "c": 2, "د": 3, "d": 3}


# ---------------------------------------------------------------- أدوات صغيرة

def esc(text):
    return html.escape(str(text or ""), quote=False)


def ar_num(value):
    return str(value).translate(str.maketrans("0123456789", AR_DIGITS))


def short(text, limit):
    text = (text or "").strip()
    if len(text) <= limit:
        return text
    return text[: limit - 1].rstrip() + "…"


def ar_day_month(day):
    return "%s %s" % (ar_num(day.day), AR_MONTHS[day.month - 1])


def ar_date(day):
    return "%s %s %s" % (AR_WEEKDAYS[day.weekday()], ar_num(day.day), AR_MONTHS[day.month - 1])


def now_cairo():
    return dt.datetime.now(TZ)


def log(msg):
    print(msg, flush=True)


# ------------------------------------------------------------------ تيليجرام

def api(method, payload=None, timeout=30):
    """نداء Bot API واحد مع إعادة محاولة على 429/الشبكة."""
    if not TOKEN:
        return {"ok": False, "description": "مفيش QUIZ_BOT_TOKEN"}
    url = "https://api.telegram.org/bot%s/%s" % (TOKEN, method)
    data = json.dumps(payload or {}, ensure_ascii=False).encode("utf-8")
    for attempt in range(3):
        req = urllib.request.Request(url, data=data, headers={"Content-Type": "application/json"})
        try:
            with urllib.request.urlopen(req, timeout=timeout) as resp:
                return json.loads(resp.read().decode("utf-8"))
        except urllib.error.HTTPError as err:
            body = err.read().decode("utf-8", "replace")
            try:
                res = json.loads(body)
            except ValueError:
                res = {"ok": False, "error_code": err.code, "description": body[:300]}
            if res.get("error_code") == 429 and attempt < 2:
                wait = int((res.get("parameters") or {}).get("retry_after", 3))
                log("تيليجرام طالب استنى %ss — هستنى." % wait)
                time.sleep(wait + 1)
                continue
            return res
        except urllib.error.URLError as err:
            if attempt < 2:
                time.sleep(2)
                continue
            return {"ok": False, "description": str(err.reason)}
    return {"ok": False, "description": "فشل الاتصال"}


def send_message(chat_id, text, keyboard=None, preview=False):
    payload = {
        "chat_id": chat_id,
        "text": text,
        "parse_mode": "HTML",
        "disable_web_page_preview": True,
    }
    if keyboard:
        payload["reply_markup"] = {"inline_keyboard": keyboard}
    return api("sendMessage", payload)


# -------------------------------------------------------------------- الحالة

def load_state():
    state = {}
    if STATE_PATH.exists():
        try:
            state = json.loads(STATE_PATH.read_text(encoding="utf-8"))
        except Exception as err:  # ملف تالف: نبدأ من جديد بدل ما نقع
            log("تحذير: ملف الحالة مش مقروء (%s) — هبدأ من جديد." % err)
            state = {}
    state.setdefault("version", 1)
    state.setdefault("offset", 0)
    state.setdefault("users", {})
    state.setdefault("days", {})
    state.setdefault("posts", {})
    return state


def save_state(state):
    cutoff = (now_cairo().date() - dt.timedelta(days=45)).isoformat()
    state["days"] = {d: v for d, v in state["days"].items() if d >= cutoff}
    STATE_PATH.parent.mkdir(parents=True, exist_ok=True)
    STATE_PATH.write_text(
        json.dumps(state, ensure_ascii=False, indent=1, sort_keys=True), encoding="utf-8"
    )


# --------------------------------------------------------------- بنك الأسئلة

def load_bank():
    if not BANK_PATH.exists():
        raise SystemExit(
            "مفيش %s — شغّل `node daily-question/build-bank.js` الأول." % BANK_PATH
        )
    bank = json.loads(BANK_PATH.read_text(encoding="utf-8"))
    if not isinstance(bank, list) or not bank:
        raise SystemExit("بنك الأسئلة فاضي.")
    return bank


def item_for(bank, day):
    return bank[(day - EPOCH).days % len(bank)]


def posted_question(state):
    """تاريخ آخر سؤال اتنشر في القناة."""
    dates = [k[2:] for k in state["posts"] if k.startswith("q:")]
    return max(dates) if dates else None


def previous_question(state, date_str):
    """السؤال اللي قبل تاريخ معيّن (عشان سطر «إجابة إمبارح»)."""
    dates = sorted(k[2:] for k in state["posts"] if k.startswith("q:") and k[2:] < date_str)
    return dates[-1] if dates else None


def open_question(state, now):
    """السؤال المفتوح = آخر سؤال اتنشر ولسه جوه مدته (10 ساعات من وقت النشر).

    بيرجّع (التاريخ، وقت القفل) أو (None, None).
    """
    date_str = posted_question(state)
    if not date_str:
        return None, None
    info = state["posts"].get("q:" + date_str) or {}
    try:
        opened = dt.datetime.fromisoformat(info.get("at") or "")
    except ValueError:
        return None, None
    if opened.tzinfo is None:
        opened = opened.replace(tzinfo=TZ)
    closes = opened + dt.timedelta(hours=OPEN_HOURS)
    if now >= closes:
        return None, None
    return date_str, closes


def ar_clock(moment):
    hour = moment.hour % 12 or 12
    if 4 <= moment.hour < 12:
        part = "الصبح"
    elif 12 <= moment.hour < 17:
        part = "بعد الضهر"
    else:
        part = "بالليل"
    text = ar_num(hour)
    if moment.minute:
        text += ":" + ar_num("%02d" % moment.minute)
    return "%s %s" % (text, part)


# ------------------------------------------------------------------ الرسايل

def build_question_text(item, day, prev_date, bank, bot_username, close_at=None):
    lines = ["🧠 <b>سؤال النهاردة</b> — %s" % ar_date(day), "", "<b>%s</b>" % esc(item["q"]), ""]
    for i, option in enumerate(item["options"]):
        lines.append("%s) %s" % (ar_num(i + 1), esc(option)))
    lines.append("")
    lines.append("🎯 كل إجابة صح = <b>%s نقط</b>" % ar_num(POINTS))
    lines.append("📩 الإجابة في الخاص معايا: https://t.me/%s" % bot_username)
    lines.append("افتحه وهتلاقي السؤال بأربع أزرار — دوس على إجابتك أو اكتب رقمها.")
    if close_at is not None:
        lines.append("⏳ السؤال مفتوح لحد %s" % ar_clock(close_at))
    if prev_date:
        prev_item = item_for(bank, dt.date.fromisoformat(prev_date))
        lines.append("")
        lines.append("📌 <b>إجابة سؤال إمبارح:</b> %s" % esc(prev_item["options"][prev_item["c"]]))
        lines.append("<i>%s</i>" % esc(short(prev_item["e"], 280)))
    return "\n".join(lines)


def build_question_keyboard(date_str, item):
    rows = []
    for i, _option in enumerate(item["options"]):
        rows.append([{"text": ar_num(i + 1), "callback_data": "a:%s:%d" % (date_str, i)}])
    return rows


def build_weekly_text(ranking, users, start, end):
    lines = ["🏆 <b>ترتيب الأسبوع</b>", "من %s لـ %s" % (ar_day_month(start), ar_day_month(end)), ""]
    if not ranking:
        lines.append("الأسبوع ده محدش جاوب لسه 😅")
        lines.append("")
        lines.append("سؤال النهاردة بينزل كل يوم %s بالليل — جاوب في الخاص وخد الـ%s نقط بتوعك."
                     % (ar_num(POST_HOUR_12), ar_num(POINTS)))
        return "\n".join(lines)
    medals = ["🥇", "🥈", "🥉"]
    for i, (uid, points) in enumerate(ranking[:10]):
        name = esc(users.get(uid, {}).get("name") or "مشترك")
        prefix = medals[i] if i < 3 else "%s)" % ar_num(i + 1)
        lines.append("%s <b>%s</b> — %s نقطة" % (prefix, name, ar_num(points)))
    lines.append("")
    if len(ranking) > 10:
        lines.append("و%s كمان جاوبوا معانا 💙" % ar_num(len(ranking) - 10))
        lines.append("")
    if len(ranking) >= 2:
        first = esc(users.get(ranking[0][0], {}).get("name") or "الأول")
        second = esc(users.get(ranking[1][0], {}).get("name") or "التاني")
        lines.append("🎁 <b>%s</b> و<b>%s</b> كسبوا هدية من المطور!" % (first, second))
        lines.append("هتوصلكم رسالة مني في الخاص دلوقتي، وتقدروا تكلموه على طول: @%s" % OWNER_USERNAME)
    elif len(ranking) == 1:
        first = esc(users.get(ranking[0][0], {}).get("name") or "الأول")
        lines.append("🎁 <b>%s</b> كسب هدية من المطور!" % first)
        lines.append("هتوصلك رسالة مني في الخاص دلوقتي، وتقدر تكلمه على طول: @%s" % OWNER_USERNAME)
    lines.append("")
    lines.append("👏 شكرًا لكل اللي جاوب — الأسبوع الجديد بدأ، وسؤال النهاردة مستنيكم %s بالليل."
                 % ar_num(POST_HOUR_12))
    return "\n".join(lines)


def build_winner_dm(name, place, points):
    place_word = "الأول" if place == 1 else "التاني"
    return (
        "🎉 <b>مبروك يا %s!</b>\n\n"
        "إنت %s في ترتيب الأسبوع بـ <b>%s</b> نقطة.\n\n"
        "كسبت هدية من المطور 🎁 — كلّمه على طول من هنا:\n"
        "https://t.me/%s\n\n"
        "وقوله: «أنا كسبت مسابقة %s».\n"
        "ومبروك عليك الأسبوع الجاي كمان 😉"
    ) % (esc(name), place_word, ar_num(points), OWNER_USERNAME, CHANNEL)


def build_owner_dm(ranking, users, start, end):
    lines = ["🎁 <b>فايزين الأسبوع</b>", "من %s لـ %s" % (ar_day_month(start), ar_day_month(end)), ""]
    medals = ["🥇", "🥈"]
    for i, (uid, points) in enumerate(ranking[:2]):
        info = users.get(uid, {})
        name = esc(info.get("name") or "مشترك")
        lines.append("%s <b>%s</b> — %s نقطة — id: <code>%s</code>"
                     % (medals[i], name, ar_num(points), esc(uid)))
    lines.append("")
    lines.append("البوت بعتلهم اللينك بتاعك في الخاص. لو حد منهم مكلّمكش، تقدر تكلمه إنت.")
    return "\n".join(lines)


# ------------------------------------------------------------------- النشر

def post_question(state, bank, now, bot_username, force=False, dry=False):
    today = now.date()
    key = "q:" + today.isoformat()
    if key in state["posts"]:
        return False
    if not force and now.hour < POST_HOUR:
        return False
    item = item_for(bank, today)
    prev = posted_question(state)
    closes = now + dt.timedelta(hours=OPEN_HOURS)
    text = build_question_text(item, today, prev, bank, bot_username, closes)
    if dry:
        log("--- رسالة القناة (سؤال %s) ---\n%s\n---" % (today, text))
        return False
    res = send_message(CHANNEL, text)
    if not res.get("ok"):
        log("فشل نشر السؤال: %s" % res.get("description"))
        return False
    state["posts"][key] = {
        "msg_id": (res.get("result") or {}).get("message_id"),
        "at": now.isoformat(timespec="seconds"),
    }
    log("نزل سؤال %s في القناة ✅" % today)
    return True


def repost_question(state, bank, now, bot_username, dry=False):
    """ينشر نفس السؤال المفتوح تاني (نسخة مكررة) بنفس وقت القفل، وبيسجل الرسالة الجديدة."""
    date_str = posted_question(state)
    if not date_str:
        log("مفيش سؤال اتنشر قبل كده — مفيش حاجة أعيدها.")
        return None
    info = state["posts"]["q:" + date_str]
    try:
        opened = dt.datetime.fromisoformat(info.get("at") or "")
    except ValueError:
        opened = now
    if opened.tzinfo is None:
        opened = opened.replace(tzinfo=TZ)
    closes = opened + dt.timedelta(hours=OPEN_HOURS)
    day = dt.date.fromisoformat(date_str)
    item = item_for(bank, day)
    text = build_question_text(item, day, previous_question(state, date_str), bank, bot_username, closes)
    if dry:
        log("--- إعادة نشر سؤال %s ---\n%s\n---" % (date_str, text))
        return None
    res = send_message(CHANNEL, text)
    if not res.get("ok"):
        log("فشل إعادة النشر: %s" % res.get("description"))
        return None
    msg_id = (res.get("result") or {}).get("message_id")
    info["msg_id"] = msg_id
    info["reposts"] = int(info.get("reposts") or 0) + 1
    log("اتنشر تاني ✅ message_id=%s (سؤال %s، لحد %s)" % (msg_id, date_str, ar_clock(closes)))
    return msg_id


def weekly_ranking(state, now):
    """ترتيب آخر 7 أيام بالنقط (بوقت الإجابة، مش تاريخ السؤال)."""
    start = now - dt.timedelta(days=WEEKLY_DAYS)
    skip = owner_ids(state)
    scores = {}
    for day in state["days"].values():
        for uid, answer in (day.get("answers") or {}).items():
            if not answer.get("ok") or uid in skip:
                continue
            try:
                ts = dt.datetime.fromisoformat(answer.get("ts", ""))
            except ValueError:
                continue
            if ts.tzinfo is None:
                ts = ts.replace(tzinfo=TZ)
            if ts > start:
                scores[uid] = scores.get(uid, 0) + POINTS
    ranking = sorted(scores.items(), key=lambda kv: (-kv[1], kv[0]))
    return ranking, start.date(), now.date()


def weekly_boundary(now):
    """آخر جمعة 10 بالليل عدت (عشان لو Actions اتأخرت أو وقعت، الترتيب ينزل بعدها)."""
    back = (now.weekday() - WEEKLY_WEEKDAY) % 7
    boundary = dt.datetime.combine(now.date() - dt.timedelta(days=back),
                                   dt.time(WEEKLY_HOUR), tzinfo=TZ)
    if now < boundary:
        boundary -= dt.timedelta(days=7)
    return boundary


def post_weekly(state, now, bot_username, dry=False, force=False):
    boundary = weekly_boundary(now)
    if not force:
        if now < boundary:
            return False
        # أول تشغيل: مفيش أسئلة لسه، فمفيش ترتيب ينزل
        if not any(k.startswith("q:") for k in state["posts"]):
            return False
        # لو فات وقت الترتيب بكتير (GitHub وقع مثلًا) مننشرش ترتيب قديم
        if now - boundary > dt.timedelta(hours=48):
            return False
    key = "w:" + boundary.date().isoformat()
    if key in state["posts"]:
        return False
    ranking, start, end = weekly_ranking(state, boundary)
    text = build_weekly_text(ranking, state["users"], start, end)
    if dry:
        log("--- رسالة ترتيب الأسبوع ---\n%s\n---" % text)
        for i, (uid, points) in enumerate(ranking[:2]):
            log("--- رسالة الفايز %d ---\n%s\n---"
                % (i + 1, build_winner_dm(state["users"].get(uid, {}).get("name"), i + 1, points)))
        return False
    res = send_message(CHANNEL, text)
    if not res.get("ok"):
        log("فشل نشر الترتيب: %s" % res.get("description"))
        return False
    state["posts"][key] = {
        "msg_id": (res.get("result") or {}).get("message_id"),
        "at": now.isoformat(timespec="seconds"),
    }
    log("نزل ترتيب الأسبوع ✅")
    for i, (uid, points) in enumerate(ranking[:2]):
        name = state["users"].get(uid, {}).get("name") or "صاحبي"
        dm = send_message(uid, build_winner_dm(name, i + 1, points))
        if not dm.get("ok"):
            log("مقدرتش أبعت للفايز %s: %s" % (uid, dm.get("description")))
    owner = owner_id()
    if owner and ranking:
        info = send_message(owner, build_owner_dm(ranking, state["users"], start, end))
        if not info.get("ok"):
            log("مقدرتش أبعت للمطور: %s" % info.get("description"))
    return True


def owner_id():
    """صاحب القناة — بنجيبه من نفس القناة، مش محتاجين إعداد."""
    res = api("getChatAdministrators", {"chat_id": CHANNEL})
    if not res.get("ok"):
        return None
    for member in res.get("result") or []:
        user = member.get("user") or {}
        if member.get("status") == "creator" and not user.get("is_bot"):
            return user.get("id")
    return None


# ------------------------------------------------------------ الإجابات

def owner_chat_id(state):
    """صاحب القناة — بنجيبه مرة وبنحفظه في ملف الحالة."""
    cached = state.get("owner_id")
    if cached:
        return cached
    found = owner_id()
    if found:
        state["owner_id"] = found
    return found


def owner_ids(state):
    """ID المطور — بيتشال من الترتيب والهدية، وإشعاراته لنفسه بتتجاهل."""
    found = owner_chat_id(state)
    return {str(found)} if found else set()


def build_owner_notify(profile, item, uid):
    name = esc(profile.get("name") or "مشترك")
    handle = ""
    if profile.get("username"):
        handle = " (@%s)" % esc(profile["username"])
    return "\n".join([
        "✅ <b>إجابة صح</b> — مسابقة سؤال النهاردة",
        "",
        "👤 <b>%s</b>%s — <code>%s</code>" % (name, handle, esc(uid)),
        "📚 المرحلة %s · %s · سؤال #%s" % (ar_num(item.get("stage", "?")),
                                           esc(item.get("stage_name") or ""),
                                           ar_num(int(item.get("idx", 0)) + 1)),
        "📊 النقاط: <b>%s</b>" % ar_num(profile.get("points", 0)),
    ])


def profile_photo(user_id):
    """أكبر نسخة من صورة بروفايل المستخدم (file_id) أو None لو مفيش صورة."""
    res = api("getUserProfilePhotos", {"user_id": user_id, "limit": 1})
    if not res.get("ok"):
        return None
    photos = (res.get("result") or {}).get("photos") or []
    if not photos or not photos[0]:
        return None
    return (photos[0][-1] or {}).get("file_id")


def notify_owner(state, profile, item, uid, now, dry=False):
    """إشعار المطور في الخاص مع كل إجابة صح — بصورة بروفايل اللي جاوب لو موجودة."""
    chat_id = owner_chat_id(state)
    if not chat_id:
        log("مفيش owner id — مش هبعت إشعار للمطور.")
        return None
    if str(uid) == str(chat_id):
        log("الإجابة دي من المطور نفسه — مش هبعتله إشعار عن نفسه.")
        return None
    text = build_owner_notify(profile, item, uid)
    photo = profile_photo(uid)
    if dry:
        log("--- إشعار المطور (صورة: %s) ---\n%s\n---" % ("أيوه" if photo else "لأ", text))
        return None
    if photo:
        res = api("sendPhoto", {"chat_id": chat_id, "photo": photo, "caption": text,
                                "parse_mode": "HTML"})
        if not res.get("ok"):
            log("sendPhoto فشلت (%s) — هبعت نص بس." % res.get("description"))
            res = send_message(chat_id, text)
    else:
        res = send_message(chat_id, text)
    if not res.get("ok"):
        log("فشل إشعار المطور: %s" % res.get("description"))
        return None
    msg_id = (res.get("result") or {}).get("message_id")
    state["last_notify"] = {"msg_id": msg_id, "uid": str(uid), "photo": bool(photo),
                            "at": now.isoformat(timespec="seconds")}
    log("اتبعت إشعار للمطور ✅ message_id=%s (صورة: %s)" % (msg_id, "أيوه" if photo else "لأ"))
    return msg_id


def user_rank(state, uid):
    points = {k: v.get("points", 0) for k, v in state["users"].items()}
    mine = points.get(uid, 0)
    if mine <= 0:
        return None
    better = sum(1 for value in points.values() if value > mine)
    return better + 1


def parse_option(text, item):
    cleaned = (text or "").strip().translate(str.maketrans(AR_DIGITS, "0123456789"))
    cleaned = cleaned.rstrip(").- ").strip()
    if cleaned in ("1", "2", "3", "4"):
        return int(cleaned) - 1
    low = cleaned.lower()
    if low in LETTERS:
        return LETTERS[low]
    for i, option in enumerate(item["options"]):
        if cleaned == option.strip():
            return i
    return None


def reply(chat_id, text, keyboard=None, dry=False):
    if dry:
        log("--- رد للمستخدم %s ---\n%s\n---" % (chat_id, text))
        return
    res = send_message(chat_id, text, keyboard)
    if not res.get("ok"):
        log("فشل إرسال رد لـ %s: %s" % (chat_id, res.get("description")))


def show_question(state, bank, chat_id, user, now, dry=False):
    date_str, closes = open_question(state, now)
    if not date_str:
        reply(chat_id, "مفيش سؤال مفتوح دلوقتي 🤍 سؤال النهاردة بينزل %s بالليل في القناة، "
                       "ويفضل مفتوح %s ساعات." % (ar_num(POST_HOUR_12), ar_num(OPEN_HOURS)), dry=dry)
        return
    item = item_for(bank, dt.date.fromisoformat(date_str))
    uid = str(user.get("id"))
    answered = (state["days"].get(date_str, {}).get("answers") or {}).get(uid)
    if answered:
        status = "✅ جاوبت صح" if answered.get("ok") else "❌ جاوبت غلط"
        reply(chat_id, "%s على سؤال %s.\nالإجابة الصح كانت: <b>%s</b>\n\nسؤال جديد بينزل %s بالليل."
              % (status, ar_date(dt.date.fromisoformat(date_str)),
                 esc(item["options"][item["c"]]), ar_num(POST_HOUR_12)), dry=dry)
        return
    text = "🧠 <b>سؤال %s</b>\n\n<b>%s</b>\n\n" % (ar_date(dt.date.fromisoformat(date_str)), esc(item["q"]))
    for i, option in enumerate(item["options"]):
        text += "%s) %s\n" % (ar_num(i + 1), esc(option))
    text += "\n🎯 إجابة صح = <b>%s نقط</b>\n⏳ معاك لحد %s\nاختار إجابتك:" % (ar_num(POINTS), ar_clock(closes))
    reply(chat_id, text, build_question_keyboard(date_str, item), dry=dry)


def grade(state, bank, date_str, option, user, now, dry=False):
    chat_id = user.get("id")
    uid = str(chat_id)
    name = (user.get("first_name") or "").strip() or "صاحبي"
    item = item_for(bank, dt.date.fromisoformat(date_str))
    current, _closes = open_question(state, now)
    if current is None:
        reply(chat_id, "السؤال ده اتقفل خلاص 🙈 سؤال النهاردة بينزل %s بالليل في القناة."
              % ar_num(POST_HOUR_12), dry=dry)
        return
    if date_str != current:
        reply(chat_id, "السؤال ده اتقفل خلاص 🙈 سؤال %s هو المفتوح دلوقتي — اكتب /سؤال وأنا أبعتهولك."
              % ar_date(dt.date.fromisoformat(current)), dry=dry)
        return
    day = state["days"].setdefault(date_str, {"answers": {}})
    answers = day.setdefault("answers", {})
    if uid in answers:
        old = answers[uid]
        reply(chat_id, "سجلت إجابتك خلاص %s — الإجابة مينفعش تتغير 😅\nمجموعك: <b>%s</b> نقطة."
              % ("✅" if old.get("ok") else "❌",
                 ar_num(state["users"].get(uid, {}).get("points", 0))), dry=dry)
        return
    ok = option == item["c"]
    answers[uid] = {"o": option, "ok": ok, "ts": now.isoformat(timespec="seconds")}
    profile = state["users"].setdefault(uid, {
        "name": name, "points": 0, "correct": 0, "answered": 0, "since": now.date().isoformat(),
    })
    profile["name"] = name
    if user.get("username"):
        profile["username"] = user["username"]
    profile["answered"] = profile.get("answered", 0) + 1
    if ok:
        profile["points"] = profile.get("points", 0) + POINTS
        profile["correct"] = profile.get("correct", 0) + 1
    total = profile.get("points", 0)
    rank = user_rank(state, uid)
    if ok:
        reply(chat_id,
              "✅ <b>صح يا %s!</b> +%s نقط\n\nمجموعك بقى <b>%s</b> نقطة — إنت في المركز %s 🔥"
              % (esc(name), ar_num(POINTS), ar_num(total), ar_num(rank or 1)), dry=dry)
        notify_owner(state, profile, item, uid, now, dry=dry)
    else:
        reply(chat_id,
              "❌ مش المرة دي يا %s.\n\nالإجابة الصح: <b>%s</b>\n<i>%s</i>\n\nلسه معاك فرصة بكرة 💪"
              % (esc(name), esc(item["options"][item["c"]]), esc(short(item["e"], 260))), dry=dry)
    log("إجابة %s: %s على %s" % (uid, "صح" if ok else "غلط", date_str))


def handle_update(state, bank, update, now, dry=False):
    if "callback_query" in update:
        query = update["callback_query"]
        user = query.get("from") or {}
        data = query.get("data") or ""
        if not dry:
            api("answerCallbackQuery", {"callback_query_id": query["id"]})
        if data.startswith("a:"):
            parts = data.split(":")
            if len(parts) == 3 and parts[2].isdigit():
                grade(state, bank, parts[1], int(parts[2]), user, now, dry=dry)
        return
    message = update.get("message") or {}
    chat = message.get("chat") or {}
    if chat.get("type") != "private":
        return
    user = message.get("from") or {}
    text = (message.get("text") or "").strip()
    if not text:
        return
    command = text.split()[0].split("@")[0].lower()
    if command in ("/start", "/help", "/سؤال", "/سوال"):
        show_question(state, bank, chat["id"], user, now, dry=dry)
        return
    if command in ("/نقاطي", "/نقاطى", "/mypoints", "/نقطي"):
        uid = str(user.get("id"))
        profile = state["users"].get(uid, {})
        if not profile:
            reply(chat["id"], "لسه مفيش نقط 🤍 جاوب على سؤال النهاردة وخد أول %s نقط." % ar_num(POINTS), dry=dry)
            return
        reply(chat["id"],
              "📊 <b>حسابك يا %s</b>\n\n• مجموعك: <b>%s</b> نقطة\n• إجابات صح: %s من %s\n• مركزك: %s"
              % (esc(profile.get("name") or "صاحبي"), ar_num(profile.get("points", 0)),
                 ar_num(profile.get("correct", 0)), ar_num(profile.get("answered", 0)),
                 ar_num(user_rank(state, uid) or "-")), dry=dry)
        return
    if command in ("/ترتيب", "/top", "/الترتيب"):
        skip = owner_ids(state)
        ranking = sorted(((k, v.get("points", 0)) for k, v in state["users"].items()
                          if v.get("points", 0) > 0 and k not in skip),
                         key=lambda kv: (-kv[1], kv[0]))[:10]
        if not ranking:
            reply(chat["id"], "الترتيب فاضي لسه 😅 خد السبق وابدأ إنت.", dry=dry)
            return
        lines = ["🏆 <b>أعلى ١٠</b>", ""]
        medals = ["🥇", "🥈", "🥉"]
        for i, (uid, points) in enumerate(ranking):
            name = esc(state["users"].get(uid, {}).get("name") or "مشترك")
            prefix = medals[i] if i < 3 else "%s)" % ar_num(i + 1)
            lines.append("%s %s — %s نقطة" % (prefix, name, ar_num(points)))
        reply(chat["id"], "\n".join(lines), dry=dry)
        return
    # أي نص تاني = محاولة إجابة على السؤال المفتوح
    date_str, _closes = open_question(state, now)
    if not date_str:
        show_question(state, bank, chat["id"], user, now, dry=dry)
        return
    item = item_for(bank, dt.date.fromisoformat(date_str))
    option = parse_option(text, item)
    if option is None:
        reply(chat["id"], "مش فاهم إجابتك 🤔 اكتب رقم الاختيار (%s لـ %s) أو دوس على الزرار."
              % (ar_num(1), ar_num(len(item["options"]))), dry=dry)
        return
    grade(state, bank, date_str, option, user, now, dry=dry)


# --------------------------------------------------------------- التشغيل

def drain(state, bank, now, dry=False, first_run=False):
    """يقرأ تحديثات البوت ويعالجها. أول تشغيل بيتجاهل القديم (أكتر من ساعة)."""
    processed = 0
    for _ in range(5):
        payload = {
            "offset": state.get("offset") or None,
            "limit": 100,
            "timeout": 0,
            "allowed_updates": ["message", "callback_query"],
        }
        res = api("getUpdates", payload, timeout=20)
        if not res.get("ok"):
            log("getUpdates فشل: %s" % res.get("description"))
            return processed
        updates = res.get("result") or []
        if not updates:
            break
        for update in updates:
            state["offset"] = update["update_id"] + 1
            if first_run:
                stamp = ((update.get("message") or {}).get("date")
                         or ((update.get("callback_query") or {}).get("message") or {}).get("date") or 0)
                if stamp and now.timestamp() - stamp > 3600:
                    continue
            try:
                handle_update(state, bank, update, now, dry=dry)
            except Exception as err:  # تحديث بايظ ميقفش الباقي
                log("خطأ في تحديث %s: %s" % (update.get("update_id"), err))
            processed += 1
        if len(updates) < 100:
            break
    return processed


def main(argv=None):
    parser = argparse.ArgumentParser()
    parser.add_argument("--check", action="store_true", help="فحص التوكن والقناة (قراءة بس)")
    parser.add_argument("--preview", action="store_true", help="طباعة الرسايل من غير إرسال")
    parser.add_argument("--dry-run", action="store_true", help="زي preview بس على الحالة الحقيقية")
    parser.add_argument("--force-post", action="store_true", help="نزّل سؤال النهاردة فورًا")
    parser.add_argument("--force-weekly", action="store_true", help="نزّل ترتيب الأسبوع فورًا")
    parser.add_argument("--no-post", action="store_true", help="معالجة الإجابات من غير نشر")
    parser.add_argument("--repost", action="store_true", help="انشر نفس السؤال المفتوح تاني")
    parser.add_argument("--notify-test", action="store_true", help="ابعت إشعار تجربة للمطور")
    args = parser.parse_args(argv)

    now = now_cairo()
    bank = load_bank()
    state = load_state()

    if args.check:
        me = api("getMe")
        print("getMe:", json.dumps(me.get("result") or me, ensure_ascii=False))
        chat = api("getChat", {"chat_id": CHANNEL})
        print("getChat:", json.dumps(chat.get("result") or chat, ensure_ascii=False)[:600])
        hook = api("getWebhookInfo", {})
        print("webhook:", json.dumps(hook.get("result") or hook, ensure_ascii=False))
        admins = api("getChatAdministrators", {"chat_id": CHANNEL})
        names = [(m.get("status"), (m.get("user") or {}).get("id"),
                  (m.get("user") or {}).get("username")) for m in (admins.get("result") or [])]
        print("admins:", names)
        print("owner:", owner_id())
        print("بنك الأسئلة: %d سؤال" % len(bank))
        print("سؤال النهاردة:", item_for(bank, now.date())["q"])
        return 0

    if args.preview:
        demo = dict(state)
        if not demo["users"]:
            demo["users"] = {}
            demo["days"] = {}
            for i, (name, pts) in enumerate([("أحمد", 70), ("سارة", 60), ("محمود", 50),
                                             ("نور", 40), ("كريم", 30), ("مريم", 30),
                                             ("يوسف", 20), ("هبة", 20), ("عمر", 10),
                                             ("سلمى", 10), ("زياد", 10), ("ملك", 10)]):
                uid = str(900000000 + i)
                demo["users"][uid] = {"name": name, "points": pts, "correct": pts // POINTS,
                                      "answered": pts // POINTS, "since": "2026-12-22"}
                for k in range(pts // POINTS):
                    d = (now - dt.timedelta(days=k + 1)).date().isoformat()
                    demo["days"].setdefault(d, {"answers": {}})["answers"][uid] = {
                        "o": 0, "ok": True, "ts": (now - dt.timedelta(days=k + 1)).isoformat()}
        item = item_for(bank, now.date())
        prev_day = (now.date() - dt.timedelta(days=1)).isoformat()
        print("=== رسالة سؤال اليوم في القناة ===")
        print(build_question_text(item, now.date(), prev_day, bank, "QUIZ_BOT_USERNAME",
                                  now + dt.timedelta(hours=OPEN_HOURS)))
        print()
        ranking, start, end = weekly_ranking(demo, now)
        print("=== رسالة ترتيب الأسبوع ===")
        print(build_weekly_text(ranking, demo["users"], start, end))
        print()
        if len(ranking) >= 2:
            print("=== رسالة الفايز في الخاص ===")
            print(build_winner_dm(demo["users"].get(ranking[0][0], {}).get("name"), 1, ranking[0][1]))
            print()
            print("=== رسالة الفايز التاني في الخاص ===")
            print(build_winner_dm(demo["users"].get(ranking[1][0], {}).get("name"), 2, ranking[1][1]))
        else:
            print("=== مفيش فايزين في الترتيب (زي الحالة الحقيقية دلوقتي) ===")
        print()
        print("=== رسالة المطور في الخاص ===")
        print(build_owner_dm(ranking, demo["users"], start, end))
        return 0

    me = api("getMe")
    if not me.get("ok"):
        raise SystemExit("التوكن مش شغال: %s" % me.get("description"))
    bot_username = (me.get("result") or {}).get("username") or ""
    log("البوت: @%s | القناة: %s | التوقيت: %s" % (bot_username, CHANNEL, now.isoformat(timespec="minutes")))

    hook = api("getWebhookInfo", {})
    if (hook.get("result") or {}).get("url"):
        api("deleteWebhook", {"drop_pending_updates": False})
        log("شلت webhook قديم عشان getUpdates يشتغل.")

    mode = (os.environ.get("MODE") or "").strip().lower()
    if args.notify_test or mode in ("test-notify", "notify-test"):
        date_str = posted_question(state)
        item = item_for(bank, dt.date.fromisoformat(date_str)) if date_str else item_for(bank, now.date())
        last = None
        for day in state["days"].values():
            for uid, answer in (day.get("answers") or {}).items():
                if answer.get("ok"):
                    last = uid
        uid = last or str(owner_id() or "")
        profile = state["users"].get(uid) or {"name": "محمد تجربة", "points": POINTS,
                                              "answered": 1, "correct": 1}
        msg_id = notify_owner(state, profile, item, uid, now)
        if msg_id:
            save_state(state)
        print("notify message_id: %s" % msg_id)
        return 0 if msg_id else 1

    if args.repost or mode == "repost":
        posted = repost_question(state, bank, now, bot_username)
        if posted:
            save_state(state)
        print("message_id: %s" % posted)
        return 0 if posted else 1

    first_run = not (state.get("offset") or 0)
    if args.no_post or args.dry_run:
        log("وضع الاختبار: مفيش أي نشر في القناة.")
    else:
        posted = post_question(state, bank, now, bot_username, force=args.force_post)
        posted = post_weekly(state, now, bot_username, force=args.force_weekly) or posted
        if posted:
            save_state(state)  # عشان لو التشغيل وقع بعد كده مينزلش تاني

    count = drain(state, bank, now, dry=args.dry_run, first_run=first_run)
    log("اتعالج %d تحديث." % count)

    if args.dry_run:
        log("dry-run: الحالة مش هتتحفظ.")
        return 0
    save_state(state)
    log("الحالة اتحفظت: %d مستخدم، %d يوم." % (len(state["users"]), len(state["days"])))
    return 0


if __name__ == "__main__":
    sys.exit(main())
