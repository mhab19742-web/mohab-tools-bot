#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
سايبر تولز — بوت تيليجرام بالعربي
=================================
أدوات أمنية شغالة فعليًا + أوامر إدارة جروبات (طرد، حظر، كتم، تحذيرات، ترحيب، معلومات عضو).

التشغيل محليًا:
    export TELEGRAM_BOT_TOKEN="التوكن"
    python bot.py

التشغيل على GitHub Actions: راجع SETUP_AR.md

مفيش أي تخزين دائم: البوت مابيخزّنش رسايل ولا بيانات مستخدمين على أي سيرفر.
"""

from __future__ import annotations

import base64
import hashlib
import hmac
import html
import ipaddress
import json
import logging
import math
import os
import re
import secrets
import struct
import time
import unicodedata
import urllib.error
import urllib.parse
import urllib.request
import uuid as uuidlib
import zlib
from datetime import datetime, timedelta, timezone
from typing import Any

try:
    from zoneinfo import ZoneInfo

    CAIRO = ZoneInfo("Africa/Cairo")
except Exception:  # pragma: no cover
    CAIRO = timezone(timedelta(hours=2))

from telegram import (
    ChatPermissions,
    InlineKeyboardButton,
    InlineKeyboardMarkup,
    Update,
)
from telegram.constants import ChatMemberStatus, ChatType, ParseMode
from telegram.ext import (
    Application,
    ApplicationHandlerStop,
    CallbackQueryHandler,
    ChatMemberHandler,
    CommandHandler,
    ContextTypes,
    MessageHandler,
    filters,
)
from telegram.helpers import mention_html

# ---------------------------------------------------------------------------
# إعدادات
# ---------------------------------------------------------------------------

TOKEN_ENV = "TELEGRAM_BOT_TOKEN"
BOT_NAME = "سايبر تولز"
OWNER_USERNAME = (os.environ.get("OWNER_USERNAME") or "MOHAB_EL_JOKER").strip().lstrip("@")
APP_URL = "https://mhab19742-web.github.io/mohab-security-app/"

logging.basicConfig(
    format="%(asctime)s | %(levelname)s | %(name)s | %(message)s",
    level=logging.INFO,
)
logging.getLogger("httpx").setLevel(logging.WARNING)
log = logging.getLogger("cyber-tools-bot")

MAX_MSG = 3800          # أقل من حد تيليجرام (٤٠٩٦) عشان الأمان
WARN_LIMIT = 3          # عدد التحذيرات اللي بعدها البوت يكتم تلقائيًا

# حالة مؤقتة في الذاكرة (بتتمسح مع كل restart — مقصود: مفيش تخزين دائم)
PENDING: dict[int, str] = {}                 # chat_id -> الأمر اللي مستني نص
WELCOME: dict[int, str] = {}                 # chat_id -> رسالة الترحيب
WELCOME_ON: dict[int, bool] = {}             # chat_id -> الترحيب شغال؟
WARNS: dict[tuple[int, int], int] = {}       # (chat_id, user_id) -> عدد التحذيرات
GROUP_COUNT: dict[int, int] = {}             # chat_id -> عدد الأعضاء وقت آخر ترحيب


# ---------------------------------------------------------------------------
# أدوات مساعدة عامة
# ---------------------------------------------------------------------------

def esc(text: str) -> str:
    """تهريب HTML قبل ما يتبعت في رسالة."""
    return html.escape(str(text), quote=False)


def code(text: str) -> str:
    return f"<code>{esc(text)}</code>"


def clip(text: str, limit: int = MAX_MSG) -> str:
    if len(text) <= limit:
        return text
    return text[: limit - 60] + "\n\n… (الرسالة طويلة، اتبعت أول جزء منها)"


def now_cairo() -> datetime:
    return datetime.now(CAIRO)


def human_duration(seconds: float) -> str:
    """مدة مفهومة بالعربي."""
    seconds = max(0.0, seconds)
    if seconds < 1:
        return "أقل من ثانية"
    units = [
        (60 * 60 * 24 * 365, "سنة"),
        (60 * 60 * 24 * 30, "شهر"),
        (60 * 60 * 24 * 7, "أسبوع"),
        (60 * 60 * 24, "يوم"),
        (60 * 60, "ساعة"),
        (60, "دقيقة"),
        (1, "ثانية"),
    ]
    for size, name in units:
        if seconds >= size:
            value = seconds / size
            if value >= 10 or size == 1:
                return f"{value:,.0f} {name}"
            return f"{value:.1f} {name}"
    return "أقل من ثانية"


def crack_time(seconds: float) -> str:
    """زمن الكسر بشكل مفهوم، من غير أرقام فلكية."""
    years = seconds / (365 * 24 * 3600)
    if years >= 1000:
        return "آلاف السنين — مستحيل عمليًا"
    if years >= 2:
        return f"{years:,.0f} سنة"
    return human_duration(seconds)


# ---------------------------------------------------------------------------
# ١) الباسوردات
# ---------------------------------------------------------------------------

COMMON_PASSWORDS = {
    "123456", "password", "123456789", "12345678", "12345", "qwerty", "1234567",
    "111111", "1234567890", "123123", "abc123", "1234", "password1", "iloveyou",
    "1q2w3e4r", "admin", "welcome", "monkey", "dragon", "master", "football",
    "letmein", "sunshine", "princess", "qwerty123", "egypt123", "0123456789",
}

SEQUENCES = (
    "012", "123", "234", "345", "456", "567", "678", "789", "890",
    "abc", "bcd", "cde", "def", "qwe", "wer", "ert", "asd", "sdf", "zxc",
)


def gen_password(length: int = 16, symbols: bool = True) -> str:
    """باسورد عشوائي حقيقي من secrets (مش random)."""
    length = max(6, min(64, int(length)))
    lower = string_ascii_lower()
    upper = lower.upper()
    digits = "23456789"
    syms = "!@#$%^&*-_=+?"
    pool = lower + upper + digits + (syms if symbols else "")
    # نضمن وجود نوع واحد على الأقل من كل فئة
    required = [secrets.choice(lower), secrets.choice(upper), secrets.choice(digits)]
    if symbols:
        required.append(secrets.choice(syms))
    rest = [secrets.choice(pool) for _ in range(max(0, length - len(required)))]
    chars = required + rest
    secrets.SystemRandom().shuffle(chars)
    return "".join(chars[:length])


def string_ascii_lower() -> str:
    # حروف من غير اللي بتتلخبط (l و o)
    return "abcdefghijkmnpqrstuvwxyz"


ARABIC_WORDS = [
    "قمر", "شمس", "بحر", "جبل", "نهر", "باب", "كتاب", "قلم", "ورق", "مفتاح",
    "ساعة", "كوب", "شاي", "قهوة", "سكر", "ملح", "خبز", "جبن", "تفاح", "موز",
    "عنب", "ليمون", "بطيخ", "فراولة", "تين", "زيتون", "نخلة", "وردة", "شجرة",
    "عشب", "حجر", "رمل", "ريح", "مطر", "سحاب", "نجم", "سماء", "أرض", "طريق",
    "جسر", "سيارة", "عجلة", "طيارة", "مركب", "قطار", "حصان", "قطة", "كلب",
    "عصفور", "سمكة", "نحلة", "فراشة", "نملة", "أسد", "نمر", "فيل", "قرد",
    "زرافة", "تمساح", "خروف", "بقرة", "دجاجة", "بيضة", "قمح", "أرز", "عسل",
    "لبن", "جليد", "ثلج", "نار", "شمعة", "مصباح", "كهربا", "تليفون", "شاشة",
    "كيبورد", "ماوس", "سماعة", "كاميرا", "صورة", "فيلم", "أغنية", "طبلة",
    "ملعب", "كرة", "هدف", "شبكة", "حبل", "سلم", "صندوق", "شنطة", "جزمة",
    "قبعة", "نظارة", "خاتم", "مرايا", "سكين", "طبق", "كرسي", "سرير", "بطانية",
]

ENGLISH_WORDS = [
    "anchor", "basket", "cactus", "dolphin", "ember", "falcon", "galaxy", "harbor",
    "island", "jungle", "kettle", "lantern", "meadow", "nectar", "orbit", "pepper",
    "quartz", "rocket", "saddle", "tunnel", "umbrella", "valley", "walnut", "yonder",
    "zebra", "bamboo", "copper", "domino", "engine", "fossil", "ginger", "hollow",
    "indigo", "jacket", "kernel", "lemon", "marble", "nickel", "olive", "puzzle",
    "quiver", "ribbon", "silver", "timber", "urban", "violet", "wagon", "yogurt",
    "almond", "bronze", "candle", "desert", "eagle", "fabric", "gadget", "helmet",
    "insect", "jaguar", "koala", "lizard", "magnet", "napkin", "oyster", "parrot",
    "quilt", "rabbit", "socket", "tiger", "unicorn", "vessel", "wizard", "yarrow",
    "zipper", "banjo", "cobalt", "dragon", "elbow", "flute", "glider", "hammer",
    "iceberg", "jasmine", "kayak", "ladder", "mango", "needle", "otter", "pebble",
    "quail", "raccoon", "sparrow", "turtle", "violin", "whistle", "yacht", "zinnia",
]


def gen_passphrase(words: int = 5, lang: str = "ar", sep: str = "-") -> tuple[str, float]:
    """عبارة مرور من كلمات عشوائية. بترجع (العبارة، عدد البتات)."""
    words = max(3, min(10, int(words)))
    pool = ARABIC_WORDS if lang == "ar" else ENGLISH_WORDS
    picked = [secrets.choice(pool) for _ in range(words)]
    number = secrets.randbelow(90) + 10
    phrase = sep.join(picked) + f"{sep}{number}"
    bits = words * math.log2(len(pool)) + math.log2(90)
    return phrase, bits


def gen_pin(length: int = 6) -> str:
    length = max(4, min(12, int(length)))
    while True:
        pin = "".join(secrets.choice("0123456789") for _ in range(length))
        if pin in ("0" * length, "1" * length) or pin == "1234567890"[:length]:
            continue
        if len(set(pin)) == 1:
            continue
        if pin in ("1234", "4321", "1122", "1212", "6969", "0000"):
            continue
        return pin


def entropy_bits(pw: str) -> float:
    if not pw:
        return 0.0
    pool = 0
    if re.search(r"[a-z]", pw):
        pool += 25
    if re.search(r"[A-Z]", pw):
        pool += 25
    if re.search(r"\d", pw):
        pool += 10
    if re.search(r"[^\w\s]", pw, re.UNICODE):
        pool += 33
    if re.search(r"[\u0600-\u06FF]", pw):
        pool += 30
    if re.search(r"\s", pw):
        pool += 1
    pool = max(pool, 1)
    bits = len(pw) * math.log2(pool)

    if pw.lower() in COMMON_PASSWORDS:
        bits = min(bits, 12.0)
    if len(set(pw)) <= max(1, len(pw) // 3):
        bits *= 0.7
    if re.search(r"(.)\1{2,}", pw):
        bits *= 0.85
    low = pw.lower()
    if any(seq in low for seq in SEQUENCES):
        bits *= 0.85
    if re.fullmatch(r"\d+", pw):
        bits *= 0.9
    return round(bits, 1)


def strength_report(pw: str) -> str:
    bits = entropy_bits(pw)
    guesses = 2 ** min(bits, 200)
    per_second = 1e10  # تقدير: مليار محاولة/ثانية على كروت جرافيك قوية
    seconds = guesses / 2 / per_second

    if bits < 28:
        verdict, emoji = "ضعيف جدًا", "🔴"
    elif bits < 40:
        verdict, emoji = "ضعيف", "🟠"
    elif bits < 60:
        verdict, emoji = "متوسط", "🟡"
    elif bits < 80:
        verdict, emoji = "قوي", "🟢"
    else:
        verdict, emoji = "قوي جدًا", "💚"

    score = int(max(0, min(100, bits * 1.15)))
    # الطول القصير مايستاهلش درجة عالية مهما كانت الرموز
    if len(pw) < 8:
        score = min(score, 35)
    elif len(pw) < 12:
        score = min(score, 80)
    bar = "█" * (score // 10) + "░" * (10 - score // 10)

    checks = [
        ("الطول ١٢ حرف أو أكتر", len(pw) >= 12),
        ("حروف صغيرة", bool(re.search(r"[a-z]", pw))),
        ("حروف كبيرة", bool(re.search(r"[A-Z]", pw))),
        ("أرقام", bool(re.search(r"\d", pw))),
        ("رموز", bool(re.search(r"[^\w\s]", pw, re.UNICODE))),
        ("مش باسورد مشهور", pw.lower() not in COMMON_PASSWORDS),
        ("مفيهوش تكرار واضح", not re.search(r"(.)\1{2,}", pw)),
        ("مفيهوش تسلسل", not any(s in pw.lower() for s in SEQUENCES)),
    ]
    lines = [
        f"{emoji} <b>التقييم: {verdict}</b>",
        f"{bar}  {score}/100",
        "",
        f"الطول: {code(str(len(pw)))} حرف",
        f"عدد الاحتمالات: {code(f'{bits:g}')} بت",
        f"زمن الكسر التقديري: <b>{crack_time(seconds)}</b>",
        "",
        "<b>التفاصيل:</b>",
    ]
    for label, ok in checks:
        lines.append(f"{'✅' if ok else '❌'} {label}")

    tips = []
    if len(pw) < 12:
        tips.append("زوّد الطول لـ ١٤–١٦ حرف — الطول أهم من الرموز.")
    if pw.lower() in COMMON_PASSWORDS:
        tips.append("الباسورد ده في قوايم مشهورة، اتكسر في ثواني.")
    if not re.search(r"[^\w\s]", pw, re.UNICODE):
        tips.append("ضيف رمز واحد على الأقل (! @ # $ %).")
    if re.search(r"(.)\1{2,}", pw):
        tips.append("قلّل الحروف المكررة زي aaa أو 111.")
    if not tips:
        tips.append("كمّل كده، وكل باسورد مختلف عن التاني.")
    lines += ["", "<b>نصايح:</b>"] + [f"• {t}" for t in tips]
    return "\n".join(lines)


# ---------------------------------------------------------------------------
# ٢) الهاش والترميز
# ---------------------------------------------------------------------------

def hashes_report(text: str) -> str:
    data = text.encode("utf-8")
    rows = [
        ("MD5", hashlib.md5(data).hexdigest()),
        ("SHA-1", hashlib.sha1(data).hexdigest()),
        ("SHA-256", hashlib.sha256(data).hexdigest()),
        ("SHA-512", hashlib.sha512(data).hexdigest()),
    ]
    out = [f"<b>بصمة النص</b> ({len(data)} بايت)", ""]
    for name, value in rows:
        out.append(f"<b>{name}</b>\n{code(value)}")
    out += [
        "",
        "البصمة بتثبت إن المحتوى ما اتغيرش، بس مش بتخفي المحتوى — أي حد عنده النص يقدر يتأكد.",
    ]
    return "\n".join(out)


def encode_text(text: str, scheme: str = "base64") -> str:
    raw = text.encode("utf-8")
    scheme = scheme.lower()
    if scheme in ("b64", "base64"):
        value = base64.b64encode(raw).decode()
        label = "Base64"
    elif scheme in ("b64url", "base64url"):
        value = base64.urlsafe_b64encode(raw).decode()
        label = "Base64URL"
    elif scheme in ("hex", "hexadecimal"):
        value = raw.hex()
        label = "Hex"
    elif scheme in ("url", "urlencode"):
        value = urllib.parse.quote(text, safe="")
        label = "URL"
    elif scheme in ("b32", "base32"):
        value = base64.b32encode(raw).decode()
        label = "Base32"
    elif scheme in ("b58", "base58"):
        value = base58_encode(raw)
        label = "Base58"
    else:
        raise ValueError("نوع ترميز مش معروف")
    return f"<b>{label}</b>\n{code(value)}"


def decode_text(text: str, scheme: str = "auto") -> str:
    text = text.strip()
    scheme = scheme.lower()
    candidates: list[tuple[str, str]] = []

    def try_add(label: str, fn) -> None:
        try:
            value = fn()
            if value and value.strip():
                candidates.append((label, value))
        except Exception:
            pass

    if scheme in ("auto", "b64", "base64"):
        try_add("Base64", lambda: base64.b64decode(text + "=" * (-len(text) % 4), validate=False).decode("utf-8"))
    if scheme in ("auto", "b64url", "base64url"):
        try_add("Base64URL", lambda: base64.urlsafe_b64decode(text + "=" * (-len(text) % 4)).decode("utf-8"))
    if scheme in ("auto", "b32", "base32"):
        try_add("Base32", lambda: base64.b32decode(text.upper() + "=" * (-len(text) % 8)).decode("utf-8"))
    if scheme in ("auto", "b58", "base58"):
        try_add("Base58", lambda: base58_decode(text).decode("utf-8"))
    if scheme in ("auto", "url", "urlencode"):
        try_add("URL", lambda: urllib.parse.unquote(text))
    if scheme in ("auto", "hex", "hexadecimal"):
        try_add("Hex", lambda: bytes.fromhex(re.sub(r"[\s:-]", "", text)).decode("utf-8"))

    if not candidates:
        return "مش عارف أفك الترميز ده. اتأكد إن النص كامل، أو حدد النوع: /decode b64 النص"

    out = [f"<b>النتيجة ({candidates[0][0]})</b>", code(candidates[0][1])]
    others = [c for c in candidates[1:] if c[1] != candidates[0][1]]
    if others:
        out += ["", "<i>احتمالات تانية:</i>"]
        for label, value in others[:2]:
            out.append(f"{label}: {code(value[:200])}")
    return "\n".join(out)


B58_ALPHABET = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz"


def base58_encode(raw: bytes) -> str:
    number = int.from_bytes(raw, "big")
    out = ""
    while number:
        number, rem = divmod(number, 58)
        out = B58_ALPHABET[rem] + out
    pad = len(raw) - len(raw.lstrip(b"\x00"))
    return "1" * pad + out


def base58_decode(text: str) -> bytes:
    number = 0
    for char in text:
        number = number * 58 + B58_ALPHABET.index(char)
    body = number.to_bytes((number.bit_length() + 7) // 8, "big")
    pad = len(text) - len(text.lstrip("1"))
    return b"\x00" * pad + body


def jwt_report(token: str) -> str:
    parts = token.strip().split(".")
    if len(parts) < 2:
        return "ده مش JWT. لازم يكون ٣ أجزاء مفصولة بنقطة: header.payload.signature"
    def dec(segment: str) -> Any:
        padded = segment + "=" * (-len(segment) % 4)
        return json.loads(base64.urlsafe_b64decode(padded).decode("utf-8"))
    try:
        header = dec(parts[0])
        payload = dec(parts[1])
    except Exception:
        return "مقدرتش أفك التوكن — اتأكد إنه كامل ومنسوخ صح."

    out = ["<b>محتوى JWT</b>", "", "<b>Header</b>", code(json.dumps(header, ensure_ascii=False, indent=2))]
    out += ["", "<b>Payload</b>", code(json.dumps(payload, ensure_ascii=False, indent=2)[:1500])]

    notes = []
    now = int(time.time())
    if "exp" in payload:
        try:
            exp = int(payload["exp"])
            if exp < now:
                notes.append(f"❌ التوكن منتهي من {human_duration(now - exp)}")
            else:
                notes.append(f"⏳ فاضل له {human_duration(exp - now)}")
        except Exception:
            pass
    if "iat" in payload:
        try:
            notes.append(f"اتعمل من {human_duration(now - int(payload['iat']))}")
        except Exception:
            pass
    if header.get("alg", "").lower() == "none":
        notes.append("🚨 الخوارزمية none — توكن مزوّر ومش موقّع خالص.")
    if parts[2] in ("", "AA", "AAAA"):
        notes.append("🚨 التوقيع فاضي — متعتمدش عليه.")

    out += ["", "<b>ملاحظات</b>"] + [f"• {n}" for n in notes] if notes else []
    out += [
        "",
        "⚠️ ده فك ترميز بس — <b>مش تحقق من التوقيع</b>. أي حد يقدر يكتب أي محتوى في التوكن. متعتمدش على أي معلومة فيه قبل ما السيرفر يتحقق منها.",
    ]
    return "\n".join(out)


HASH_PATTERNS = [
    (r"^\$2[aby]\$\d{2}\$[./A-Za-z0-9]{53}$", "bcrypt", "قوي — مخصص للباسوردات"),
    (r"^\$argon2(id|i|d)\$", "Argon2", "قوي جدًا — مخصص للباسوردات"),
    (r"^\$6\$[./A-Za-z0-9]{1,16}\$[./A-Za-z0-9]{86}$", "SHA-512 crypt", "قوي — مستخدم في لينكس"),
    (r"^\$5\$[./A-Za-z0-9]{1,16}\$[./A-Za-z0-9]{43}$", "SHA-256 crypt", "قوي — مستخدم في لينكس"),
    (r"^\$1\$[./A-Za-z0-9]{1,8}\$[./A-Za-z0-9]{22}$", "MD5 crypt", "ضعيف — قديم"),
    (r"^[a-f0-9]{128}$", "SHA-512", "سريع — مش مناسب للباسوردات"),
    (r"^[a-f0-9]{96}$", "SHA-384", "سريع — مش مناسب للباسوردات"),
    (r"^[a-f0-9]{64}$", "SHA-256 (أو SHA3-256)", "سريع — مش مناسب للباسوردات"),
    (r"^[a-f0-9]{56}$", "SHA-224", "سريع — مش مناسب للباسوردات"),
    (r"^[a-f0-9]{40}$", "SHA-1", "مكسور — متستخدموش"),
    (r"^[a-f0-9]{32}$", "MD5 أو NTLM", "مكسور — متستخدموش"),
    (r"^[a-f0-9]{16}$", "CRC-64 / MySQL 4", "ضعيف جدًا — للتحقق من الأخطاء بس"),
    (r"^[a-f0-9]{8}$", "CRC-32", "مش أمان — للتحقق من الأخطاء بس"),
    (r"^[A-Za-z0-9+/]{27}=$", "bcrypt-like Base64 (احتمال)", "غير محدد"),
]


def hashid_report(value: str) -> str:
    value = value.strip()
    for pattern, name, note in HASH_PATTERNS:
        if re.match(pattern, value, re.IGNORECASE):
            weak = "مكسور" in note or "ضعيف" in note or "مش مناسب" in note or "مش أمان" in note
            return "\n".join([
                f"<b>النوع المحتمل: {name}</b>",
                f"الطول: {code(str(len(value)))}",
                f"التقييم: {'🔴' if weak else '🟢'} {note}",
                "",
                "البصمة لوحدها مش سر — اللي بيأمّن الباسورد هو البطء (bcrypt/Argon2) والملح (salt).",
            ])
    return "مش متعرف على النوع ده. بصمات الباسوردات القوية بتبدأ بـ $2b$ (bcrypt) أو $argon2."


# ---------------------------------------------------------------------------
# ٣) الفحص
# ---------------------------------------------------------------------------

SHORTENERS = {
    "bit.ly", "tinyurl.com", "t.co", "goo.gl", "ow.ly", "is.gd", "buff.ly",
    "cutt.ly", "shorturl.at", "rb.gy", "tiny.cc", "bit.do", "rebrand.ly",
    "t.ly", "shorte.st", "adf.ly", "bc.vc", "x.co", "soo.gd", "clck.ru",
}
SUSPICIOUS_TLDS = {
    "zip", "mov", "top", "xyz", "click", "link", "gq", "tk", "ml", "cf", "ga",
    "work", "rest", "fit", "loan", "country", "stream", "download", "racing",
    "review", "win", "bid", "icu", "buzz", "monster", "quest", "sbs", "cyou",
}
DANGEROUS_EXT = {
    ".exe", ".scr", ".bat", ".cmd", ".com", ".pif", ".vbs", ".js", ".jse",
    ".wsf", ".hta", ".msi", ".jar", ".apk", ".dll", ".ps1", ".lnk", ".iso",
}
BRANDS = {
    "whatsapp": ["whatsapp", "whatsap", "whatssap", "whatsappp"],
    "telegram": ["telegram", "telegrm", "telgram"],
    "facebook": ["facebook", "faceb00k", "facebok"],
    "instagram": ["instagram", "instgram", "1nstagram"],
    "google": ["google", "gooogle", "g00gle"],
    "paypal": ["paypal", "paypa1", "paypall"],
    "vodafone": ["vodafone", "vodafon", "vodaphone"],
    "instapay": ["instapay", "insta-pay"],
    "binance": ["binance", "blnance"],
    "microsoft": ["microsoft", "micros0ft", "microsooft"],
}


def check_link(url: str) -> str:
    raw = url.strip()
    if "://" not in raw:
        raw = "http://" + raw
    try:
        parsed = urllib.parse.urlsplit(raw)
    except Exception:
        return "اللينك مش مفهوم. ابعت اللينك كامل، مثال: /link example.com/login"
    host = (parsed.hostname or "").lower()
    if not host:
        return "مفيش دومين في اللينك ده."

    findings: list[tuple[str, str]] = []   # (خطورة، النص)
    score = 0

    if parsed.scheme == "http":
        findings.append(("medium", "اللينك بـ http مش https — أي حاجة بتتبعت فيه مكشوفة على الشبكة."))
        score += 2

    if re.fullmatch(r"[\d.]+", host):
        findings.append(("high", "اللينك بيروح على عنوان IP مش اسم دومين — نادر في المواقع الحقيقية."))
        score += 4

    if host.startswith("xn--") or ".xn--" in host:
        findings.append(("high", "الدومين فيه حروف مش لاتينية متشفّرة (punycode) — طريقة مشهورة لانتحال شكل دومين مشهور."))
        score += 4

    if "@" in parsed.netloc:
        findings.append(("high", "اللينك فيه @ — الجزء اللي قبل @ وهمي، والدومين الحقيقي هو اللي بعده."))
        score += 4

    labels = host.split(".")
    if len(labels) >= 5:
        findings.append(("medium", f"عدد كبير من النطاقات الفرعية ({len(labels)}) — بيلخبط العين على الدومين الحقيقي."))
        score += 2

    tld = labels[-1] if labels else ""
    if tld in SUSPICIOUS_TLDS:
        findings.append(("medium", f"الامتداد .{tld} رخيص ومستخدم كتير في التصيد."))
        score += 2

    if host in SHORTENERS or ".".join(labels[-2:]) in SHORTENERS:
        findings.append(("medium", "ده لينك مختصر — الوجهة الحقيقية مخفية لحد ما تدوس."))
        score += 2

    registrable = ".".join(labels[-2:]) if len(labels) >= 2 else host
    for brand, variants in BRANDS.items():
        if brand in registrable:
            extra = registrable.replace(brand, "")
            if extra not in ("", ".com", ".net", ".org", ".eg", ".io", ".app"):
                findings.append(("high", f"الدومين بيحتوي اسم «{brand}» بس مش الدومين الرسمي — انتحال محتمل."))
                score += 4
            break
    else:
        for brand, variants in BRANDS.items():
            if any(v in host for v in variants) and brand not in registrable:
                findings.append(("high", f"اسم «{brand}» موجود في نطاق فرعي، بس الدومين الحقيقي {registrable} مش بتاعهم."))
                score += 5
                break

    if len(host) > 40:
        findings.append(("medium", "اسم الدومين طويل جدًا — مؤشر شائع في روابط التصيد."))
        score += 1

    path = (parsed.path or "").lower()
    for ext in DANGEROUS_EXT:
        if path.endswith(ext):
            findings.append(("high", f"اللينك بينزّل ملف {ext} — ملف تنفيذي، خطر لو فتحته."))
            score += 5
            break

    if re.search(r"(login|verify|secure|update|account|wallet|confirm|signin|password)", path):
        findings.append(("medium", "مسار اللينك فيه كلمات زي login/verify — بيسألك تدخل بياناتك، اتأكد من الدومين الأول."))
        score += 1

    if score >= 7:
        verdict, emoji = "خطر عالي — متدوسش", "🔴"
    elif score >= 4:
        verdict, emoji = "مشكوك فيه", "🟠"
    elif score >= 2:
        verdict, emoji = "فيه علامات تستاهل الحذر", "🟡"
    else:
        verdict, emoji = "مفيش علامات خطر واضحة", "🟢"

    out = [
        f"{emoji} <b>{verdict}</b>",
        "",
        f"الدومين: {code(host)}",
        f"المسار: {code((parsed.path or '/')[:120])}",
        "",
        "<b>اللي لقيته:</b>",
    ]
    if findings:
        order = {"high": 0, "medium": 1, "low": 2}
        for level, text in sorted(findings, key=lambda f: order.get(f[0], 3)):
            mark = {"high": "🔴", "medium": "🟠", "low": "🟡"}.get(level, "•")
            out.append(f"{mark} {text}")
    else:
        out.append("• مفيش حاجة لافتة في شكل اللينك.")

    out += [
        "",
        "⚠️ ده تحليل للشكل بس — مش فحص للمحتوى. لينك شكله نضيف ممكن يكون تصيد، وده سبب كفاية إنك تفتحه من متصفح تاني أو متفتحهوش خالص.",
    ]
    return "\n".join(out)


def breach_check(password: str) -> str:
    sha1 = hashlib.sha1(password.encode("utf-8")).hexdigest().upper()
    prefix, suffix = sha1[:5], sha1[5:]
    request = urllib.request.Request(
        f"https://api.pwnedpasswords.com/range/{prefix}",
        headers={"Add-Padding": "true", "User-Agent": "cyber-tools-bot"},
    )
    try:
        with urllib.request.urlopen(request, timeout=12) as response:
            body = response.read().decode("utf-8", "ignore")
    except Exception as error:  # pragma: no cover
        log.warning("HIBP failed: %s", error)
        return "مقدرتش أوصل لقاعدة بيانات التسريبات دلوقتي. جرّب تاني بعد شوية."

    for line in body.splitlines():
        if ":" not in line:
            continue
        hash_suffix, count = line.split(":", 1)
        if hash_suffix.strip().upper() == suffix:
            try:
                times = int(count.strip())
            except ValueError:
                times = 0
            return "\n".join([
                "🚨 <b>الباسورد ده ظهر في تسريبات معروفة</b>",
                f"عدد المرات: {code(f'{times:,}')}",
                "",
                "غيّره فورًا في كل حساب بيستخدمه، ومتستخدمهوش تاني.",
                "",
                "<i>الفحص بيتم بطريقة k-anonymity: البوت بيبعت أول ٥ حروف من البصمة بس، والباسورد نفسه ما بيطلعش من جهازك.</i>",
            ])
    return "\n".join([
        "✅ <b>الباسورد ده مش موجود في التسريبات المعروفة</b>",
        "",
        "ده مش معناه إنه قوي — ممكن يكون سهل التخمين. جرّب /strength عشان تعرف.",
        "",
        "<i>الفحص بـ k-anonymity: أول ٥ حروف من البصمة بس اللي بتتبعت.</i>",
    ])


PHISH_URGENCY = [
    "فورا", "فورًا", "حالا", "حالًا", "خلال ٢٤", "خلال 24", "آخر تحذير", "اخر تحذير",
    "هيتم إغلاق", "هيتم اغلاق", "سيتم إغلاق", "سيتم اغلاق", "حسابك هيتقفل", "حسابك هيتوقف",
    "تم إيقاف", "تم ايقاف", "مطلوب منك", "urgent", "immediately", "final warning",
    "account will be", "suspended", "verify now", "act now",
]
PHISH_SECRETS = [
    "كلمة السر", "كلمه السر", "الباسورد", "باسورد", "رمز التحقق", "كود التحقق",
    "الكود اللي وصلك", "رمز الدخول", "otp", "password", "one-time", "verification code",
    "رمز تفعيل", "الرقم السري", "cvv", "رقم البطاقة", "رقم البطاقه", "بياناتك البنكية",
]
PHISH_PAYMENT = [
    "فودافون كاش", "فودفون كاش", "instapay", "انستاباي", "انستا باي", "تحويل فوري",
    "جيفت كارد", "gift card", "itunes card", "بطاقة هدايا", "bitcoin", "بيتكوين",
    "usdt", "محفظة إلكترونية", "محفظه الكترونيه",
]
PHISH_ATTACH = [".exe", ".scr", ".apk", ".zip", ".rar", ".html", ".htm", ".js", ".vbs", ".iso"]


def phishing_report(text: str) -> str:
    low = text.lower()
    findings: list[str] = []
    score = 0

    urgency = [w for w in PHISH_URGENCY if w in low]
    if urgency:
        score += 2
        findings.append(f"🔥 استعجال وتهديد: {code('، '.join(urgency[:4]))}")

    secrets_ = [w for w in PHISH_SECRETS if w in low]
    if secrets_:
        score += 5
        findings.append(f"🚨 بيطلب منك سر/كود: {code('، '.join(secrets_[:4]))} — أي جهة رسمية مش بتطلب منك كود التحقق أبدًا.")

    payments = [w for w in PHISH_PAYMENT if w in low]
    if payments:
        score += 4
        findings.append(f"💸 بيطلب دفع أو تحويل: {code('، '.join(payments[:4]))}")

    links = re.findall(r"https?://\S+", text)
    if links:
        short = [l for l in links if any(s in l.lower() for s in SHORTENERS)]
        if short:
            score += 2
            findings.append(f"🔗 لينك مختصر مخفي الوجهة ({len(short)} لينك).")
        if len(links) >= 3:
            score += 1
            findings.append(f"🔗 عدد لينكات كتير في رسالة واحدة ({len(links)}).")

    attach = [a for a in PHISH_ATTACH if a in low]
    if attach:
        score += 2
        findings.append(f"📎 بيذكر ملف مرفق خطر: {code('، '.join(attach[:3]))}")

    if re.search(r"(عزيزي العميل|عزيزى العميل|dear customer|dear user)", low):
        score += 1
        findings.append("👤 بيبدأ بنداء عام «عزيزي العميل» بدل اسمك.")

    if re.search(r"(اضغط هنا|دوس هنا|click here|اضغط علي الرابط|اضغط على الرابط)", low):
        score += 1
        findings.append("👆 بيحثّك تدوس على لينك.")

    if score >= 7:
        verdict, emoji = "ده تصيد على الأغلب — متردش ومتدوسش", "🔴"
    elif score >= 4:
        verdict, emoji = "فيه علامات تصيد واضحة — اتعامل بحذر", "🟠"
    elif score >= 2:
        verdict, emoji = "فيه شوية علامات، اتأكد من المرسل", "🟡"
    else:
        verdict, emoji = "مفيش علامات تصيد واضحة", "🟢"

    out = [f"{emoji} <b>{verdict}</b>", "", "<b>اللي لقيته:</b>"]
    out += [f"• {f}" for f in findings] if findings else ["• مفيش أنماط تصيد معروفة."]
    out += [
        "",
        "<b>القاعدة الذهبية:</b> أي حد بيطلب منك كود تحقق أو باسورد أو تحويل فلوس — ده تصيد، حتى لو جاي من رقم صاحبك.",
    ]
    return "\n".join(out)


# الترتيب مهم: الأطول والأدق الأول، عشان رقم الكارت ما يتقريش كأنه رقم موبايل
REDACT_PATTERNS = [
    ("توكن JWT", re.compile(r"eyJ[\w-]{10,}\.[\w-]{10,}\.[\w-]{5,}")),
    ("مفتاح API", re.compile(r"\b(?:sk|pk|ghp|gho|AKIA|AIza|xox[baprs])[-_]?[A-Za-z0-9_\-]{16,}\b")),
    ("IBAN", re.compile(r"\b[A-Z]{2}\d{2}[A-Z0-9]{10,30}\b")),
    ("بطاقة بنكية", re.compile(r"(?<!\d)(?:\d[ -]?){13,19}(?!\d)")),
    ("إيميل", re.compile(r"[\w.+-]+@[\w-]+\.[\w.]{2,}")),
    ("رقم دولي", re.compile(r"(?<![\d+])\+\d{9,15}(?!\d)")),
    ("رقم موبايل", re.compile(r"(?<![\d+])(?:\+?20|0)?1[0125]\d{8}(?!\d)")),
    ("رقم قومي", re.compile(r"(?<!\d)[23]\d{13}(?!\d)")),
    ("IP", re.compile(r"\b(?:\d{1,3}\.){3}\d{1,3}\b")),
]


def redact_text(text: str) -> tuple[str, dict[str, int]]:
    counts: dict[str, int] = {}
    result = text
    for label, pattern in REDACT_PATTERNS:
        matches = pattern.findall(result)
        if matches:
            counts[label] = counts.get(label, 0) + len(matches)
            result = pattern.sub("[محذوف]", result)
    return result, counts


def prepublish_report(text: str) -> str:
    cleaned, counts = redact_text(text)
    if not counts:
        return "✅ <b>مفيش بيانات حساسة واضحة في النص ده.</b>\n\nبرضه راجع بعينك: أسماء ناس، أماكن، أو تفاصيل شغل ممكن تكون حساسة."
    total = sum(counts.values())
    out = [
        f"🩻 <b>لقيت {total} حاجة حساسة</b>",
        "",
        "<b>التفاصيل:</b>",
    ]
    for label, count in sorted(counts.items(), key=lambda kv: -kv[1]):
        out.append(f"• {label}: {code(str(count))}")
    out += ["", "<b>النص بعد الإخفاء (انسخه بدل الأصلي):</b>", code(cleaned[:1200])]
    return "\n".join(out)


def luhn_ok(number: str) -> bool:
    digits = [int(d) for d in re.sub(r"\D", "", number)]
    if len(digits) < 12:
        return False
    checksum = 0
    for index, digit in enumerate(reversed(digits)):
        if index % 2 == 1:
            digit *= 2
            if digit > 9:
                digit -= 9
        checksum += digit
    return checksum % 10 == 0


def card_brand(number: str) -> str:
    digits = re.sub(r"\D", "", number)
    if re.match(r"^4", digits):
        return "Visa"
    if re.match(r"^(5[1-5]|2[2-7])", digits):
        return "Mastercard"
    if re.match(r"^3[47]", digits):
        return "American Express"
    if re.match(r"^(506[01]|507[89]|6504|6505)", digits):
        return "Meeza (ميزة)"
    if re.match(r"^6", digits):
        return "Discover / محلية"
    return "غير معروف"


def iban_ok(iban: str) -> bool:
    cleaned = re.sub(r"\s+", "", iban).upper()
    if not re.match(r"^[A-Z]{2}\d{2}[A-Z0-9]{10,30}$", cleaned):
        return False
    rearranged = cleaned[4:] + cleaned[:4]
    numeric = "".join(str(int(ch, 36)) for ch in rearranged)
    return int(numeric) % 97 == 1


def card_report(value: str) -> str:
    cleaned = re.sub(r"\s+", "", value)
    if re.fullmatch(r"[A-Z]{2}\d{2}[A-Z0-9]{10,30}", cleaned.upper()) and not cleaned.isdigit():
        ok = iban_ok(cleaned)
        return "\n".join([
            f"{'✅' if ok else '❌'} <b>IBAN {'صح' if ok else 'غلط'}</b>",
            f"الدولة: {code(cleaned[:2])}",
            f"البنك: {code(cleaned[4:8])}",
            "",
            "الفحص ده بيتأكد من صيغة الرقم بس — مش بيتأكد إن الحساب موجود ولا إنه ليك.",
        ])
    digits = re.sub(r"\D", "", value)
    if not (12 <= len(digits) <= 19):
        return "الرقم مش شبه كارت ولا IBAN. ابعت الأرقام بس، مثال: /card 4111111111111111"
    ok = luhn_ok(digits)
    return "\n".join([
        f"{'✅' if ok else '❌'} <b>الكارت {'صحيح الصيغة' if ok else 'غلط'}</b>",
        f"النوع: {code(card_brand(digits))}",
        f"الطول: {code(str(len(digits)))}",
        f"آخر ٤ أرقام: {code(digits[-4:])}",
        "",
        "⚠️ الصيغة الصح مش معناها إن الكارت شغال. الفحص ده محلي بالكامل ومش بيتصل بأي بنك.",
    ])


def subnet_report(value: str) -> str:
    value = value.strip()
    try:
        if "/" in value:
            net = ipaddress.ip_network(value, strict=False)
        else:
            net = ipaddress.ip_network(value + ("/32" if ":" in value else "/24"), strict=False)
    except Exception:
        return "الصيغة غلط. مثال: /subnet 192.168.1.0/24 أو /subnet 10.0.0.5/16"
    hosts = net.num_addresses - (2 if net.version == 4 and net.prefixlen < 31 else 0)
    lines = [
        "<b>حاسبة الشبكة</b>",
        "",
        f"الشبكة: {code(str(net.network_address))}",
        f"القناع: {code(str(net.netmask))}",
        f"CIDR: {code(str(net))}",
    ]
    if net.version == 4:
        lines += [
            f"البث (broadcast): {code(str(net.broadcast_address))}",
            f"عناوين الأجهزة المتاحة: {code(f'{hosts:,}')}",
            f"أول جهاز: {code(str(net.network_address + 1))}",
            f"آخر جهاز: {code(str(net.broadcast_address - 1))}",
            f"Wildcard: {code(str(net.hostmask))}",
        ]
    else:
        lines.append(f"عدد العناوين: {code(f'{net.num_addresses:,}')}")
    if net.is_private:
        lines += ["", "🔒 الشبكة دي داخلية (private) — مش ظاهرة على الإنترنت."]
    elif net.is_global:
        lines += ["", "🌍 الشبكة دي عامة (public)."]
    return "\n".join(lines)


def timestamp_report(value: str) -> str:
    value = value.strip()
    if re.fullmatch(r"\d{9,13}", value):
        number = int(value)
        if len(value) >= 13:
            number //= 1000
        moment = datetime.fromtimestamp(number, tz=CAIRO)
        return "\n".join([
            "<b>محوّل الوقت</b>",
            "",
            f"Unix: {code(str(number))}",
            f"بتوقيت القاهرة: {code(moment.strftime('%Y-%m-%d %H:%M:%S'))}",
            f"UTC: {code(datetime.fromtimestamp(number, tz=timezone.utc).strftime('%Y-%m-%d %H:%M:%S'))}",
            f"منها للآن: {human_duration(time.time() - number)}",
        ])
    text = value.replace("T", " ").replace("Z", "")
    for fmt in ("%Y-%m-%d %H:%M:%S", "%Y-%m-%d %H:%M", "%Y-%m-%d", "%d/%m/%Y %H:%M", "%d/%m/%Y", "%d-%m-%Y"):
        try:
            parsed = datetime.strptime(text, fmt).replace(tzinfo=CAIRO)
            return "\n".join([
                "<b>محوّل الوقت</b>",
                "",
                f"التاريخ: {code(parsed.strftime('%Y-%m-%d %H:%M:%S'))} (القاهرة)",
                f"Unix: {code(str(int(parsed.timestamp())))}",
            ])
        except ValueError:
            continue
    return "مش عارف أفهم الوقت ده. ابعت أرقام (Unix) أو تاريخ زي 2026-12-15 أو 15/12/2026."


PORTS = {
    20: ("FTP-Data", "نقل ملفات قديم، غير مشفّر", "medium"),
    21: ("FTP", "نقل ملفات قديم، غير مشفّر — استخدم SFTP", "high"),
    22: ("SSH", "إدارة سيرفرات مشفّرة — اقفل الدخول بكلمة سر واستخدم مفتاح", "medium"),
    23: ("Telnet", "غير مشفّر خالص — متستخدمهوش", "critical"),
    25: ("SMTP", "إرسال إيميل — لو مفتوح ممكن يستخدموه في السبام", "high"),
    53: ("DNS", "ترجمة أسماء — مفتوح على النت عادة", "low"),
    80: ("HTTP", "ويب غير مشفّر — يتحول لـ https", "medium"),
    110: ("POP3", "إيميل قديم غير مشفّر", "medium"),
    135: ("MS RPC", "ويندوز — اقفله على النت", "critical"),
    137: ("NetBIOS", "مشاركة ملفات ويندوز قديمة", "high"),
    139: ("NetBIOS", "مشاركة ملفات ويندوز", "high"),
    143: ("IMAP", "إيميل غير مشفّر", "medium"),
    161: ("SNMP", "إدارة أجهزة — كلمات سر افتراضية مشهورة", "high"),
    389: ("LDAP", "دليل مستخدمين غير مشفّر", "medium"),
    443: ("HTTPS", "ويب مشفّر — طبيعي", "low"),
    445: ("SMB", "مشاركة ملفات ويندوز — سبب ransomwares مشهور", "critical"),
    587: ("SMTP Submission", "إرسال إيميل مشفّر", "low"),
    993: ("IMAPS", "إيميل مشفّر", "low"),
    995: ("POP3S", "إيميل مشفّر", "low"),
    1433: ("MS SQL", "قاعدة بيانات — متسيبهاش مفتوحة", "critical"),
    1521: ("Oracle DB", "قاعدة بيانات", "critical"),
    2049: ("NFS", "مشاركة ملفات لينكس", "high"),
    2375: ("Docker API", "تحكم كامل في السيرفر من غير تشفير — خطر شديد", "critical"),
    2376: ("Docker TLS", "تحكم في السيرفر — لازم شهادة", "high"),
    3000: ("Dev server", "سيرفر تطوير — متسيبهوش مكشوف", "medium"),
    3306: ("MySQL", "قاعدة بيانات — اقفلها على localhost", "critical"),
    3389: ("RDP", "سطح مكتب ويندوز عن بعد — هدف هجمات فدية", "critical"),
    5432: ("PostgreSQL", "قاعدة بيانات", "critical"),
    5900: ("VNC", "تحكم عن بعد غير مشفّر", "critical"),
    6379: ("Redis", "قاعدة بيانات في الذاكرة — مشفّرة أحيانًا", "critical"),
    8080: ("HTTP alt", "ويب غير مشفّر", "medium"),
    8443: ("HTTPS alt", "ويب مشفّر", "low"),
    9200: ("Elasticsearch", "بحث — لو مفتوح البيانات مكشوفة", "critical"),
    11211: ("Memcached", "كاش — بيستخدم في هجمات تضخيم", "high"),
    27017: ("MongoDB", "قاعدة بيانات", "critical"),
}


def ports_report(query: str = "") -> str:
    query = query.strip().lower()
    if not query:
        critical = [p for p, (name, _, risk) in PORTS.items() if risk == "critical"]
        lines = [
            "<b>أخطر منافذ لازم تكون مقفولة على الإنترنت</b>",
            "",
        ]
        for port in sorted(critical):
            name, note, _ = PORTS[port]
            lines.append(f"🔴 {code(str(port))} {name} — {note}")
        lines += ["", "للمراجعة الكاملة: /ports all — ولتفاصيل منفذ: /ports 3389"]
        return "\n".join(lines)
    if query in ("all", "كل"):
        lines = ["<b>مرجع المنافذ</b>", ""]
        for port in sorted(PORTS):
            name, note, risk = PORTS[port]
            mark = {"critical": "🔴", "high": "🟠", "medium": "🟡", "low": "🟢"}[risk]
            lines.append(f"{mark} {code(str(port))} {name}")
        return "\n".join(lines)
    if query.isdigit() and int(query) in PORTS:
        name, note, risk = PORTS[int(query)]
        mark = {"critical": "🔴", "high": "🟠", "medium": "🟡", "low": "🟢"}[risk]
        return "\n".join([
            f"{mark} <b>المنفذ {query} — {name}</b>",
            "",
            note,
            "",
            f"مستوى الخطر لو مفتوح على الإنترنت: {risk}",
        ])
    matches = [p for p, (name, _, _) in PORTS.items() if query in name.lower()]
    if matches:
        return "\n".join([f"{code(str(p))} {PORTS[p][0]}" for p in sorted(matches)])
    return "المنفذ ده مش في القايمة. جرّب رقم أو اسم خدمة، أو /ports all"


def totp_report(value: str) -> str:
    raw = value.strip()
    secret = raw
    digits, period = 6, 30
    label = ""
    if raw.lower().startswith("otpauth://"):
        parsed = urllib.parse.urlsplit(raw)
        params = urllib.parse.parse_qs(parsed.query)
        secret = (params.get("secret") or [""])[0]
        digits = int((params.get("digits") or ["6"])[0])
        period = int((params.get("period") or ["30"])[0])
        label = urllib.parse.unquote(parsed.path.lstrip("/"))
        if not secret:
            return "نص otpauth مفيهوش secret. الصق النص كامل من تطبيق المصادقة."
    secret = secret.replace(" ", "").replace("-", "").upper()
    if not re.fullmatch(r"[A-Z2-7]+=*", secret):
        return "السر لازم يكون Base32 (حروف A-Z وأرقام 2-7). اتأكد إنك نسخته كامل."
    try:
        key = base64.b32decode(secret + "=" * (-len(secret) % 8), casefold=True)
    except Exception:
        return "مقدرتش أقرا السر ده. جرّب تنسخه تاني من تطبيق المصادقة."

    now = time.time()
    counter = int(now // period)
    message = struct.pack(">Q", counter)
    digest = hmac.new(key, message, hashlib.sha1).digest()
    offset = digest[-1] & 0x0F
    code_value = (struct.unpack(">I", digest[offset:offset + 4])[0] & 0x7FFFFFFF) % (10 ** digits)
    remaining = period - int(now % period)

    out = ["<b>كود 2FA الحالي</b>", "", f"<code>{str(code_value).zfill(digits)}</code>",
           f"بيتغير بعد {remaining} ثانية"]
    if label:
        out.insert(1, f"الحساب: {code(label)}")
    out += [
        "",
        "⚠️ الكود ده ليك انت بس. أي حد بيطلبه منك — حتى لو بيقول إنه من الشركة — ده تصيد.",
        "",
        "<i>الحساب بيتم على السيرفر بتاع البوت، فلو مش مرتاح امسح رسالتك بعد ما تاخد الكود.</i>",
    ]
    return "\n".join(out)


def file_hash_report(name: str, data: bytes) -> str:
    return "\n".join([
        f"<b>بصمة الملف</b> — {esc(name)}",
        f"الحجم: {code(f'{len(data):,}')} بايت",
        "",
        f"<b>MD5</b>\n{code(hashlib.md5(data).hexdigest())}",
        f"<b>SHA-1</b>\n{code(hashlib.sha1(data).hexdigest())}",
        f"<b>SHA-256</b>\n{code(hashlib.sha256(data).hexdigest())}",
        f"<b>SHA-512</b>\n{code(hashlib.sha512(data).hexdigest())}",
        "",
        "قارن SHA-256 بالبصمة اللي الناشر قالها. لو مختلفين — الملف اتغير أو اتحمّل ناقص.",
    ])


# ---------------------------------------------------------------------------
# ٤) الإعدادات اللي بتتغير من غير كود
# ---------------------------------------------------------------------------
# تقدر تحطها من GitHub: Settings → Secrets and variables → Actions → Variables
# أو تعدّل السطرين دول هنا وبس.

PLACEHOLDER_CHANNEL = "@YOUR_CHANNEL"
DEFAULT_WHATSAPP_URL = "https://whatsapp.com/channel/0029VbEN8xv4o7qJ10PGQd02"
# لينك الدعوة اللي بيظهر في الزرار (مش بيتستخدم في التحقق)
DEFAULT_GATE_LINK = "https://t.me/+KBkUQvCQkeI2NTc0"

GATE_CHANNEL = (os.environ.get("GATE_CHANNEL") or PLACEHOLDER_CHANNEL).strip()
WHATSAPP_URL = (os.environ.get("WHATSAPP_URL") or DEFAULT_WHATSAPP_URL).strip()

# GATE_CHANNEL لازم يكون @username أو ID رقمي (-100...) — لينك دعوة مش بينفع للتحقق
GATE_ON = bool(GATE_CHANNEL) and GATE_CHANNEL != PLACEHOLDER_CHANNEL and (
    GATE_CHANNEL.startswith("@") or re.fullmatch(r"-?\d+", GATE_CHANNEL) is not None
)
CHANNEL_LINK = (os.environ.get("GATE_LINK") or DEFAULT_GATE_LINK).strip() if GATE_ON else ""
if GATE_ON and not CHANNEL_LINK and GATE_CHANNEL.startswith("@"):
    CHANNEL_LINK = f"https://t.me/{GATE_CHANNEL.lstrip('@')}"
CHANNEL_LABEL = GATE_CHANNEL if GATE_CHANNEL.startswith("@") else "جروب/قناة تيليجرام"

VERIFIED: dict[int, float] = {}      # user_id -> وقت آخر تحقق
WA_ACK: set[int] = set()             # اللي دوس "اشتركت" في واتساب
VERIFY_TTL = 24 * 60 * 60            # التحقق بيتم تجديده كل ٢٤ ساعة


def gate_ok(user_id: int) -> bool:
    stamp = VERIFIED.get(user_id)
    return bool(stamp and time.time() - stamp < VERIFY_TTL)


async def check_channel_member(context: ContextTypes.DEFAULT_TYPE, user_id: int) -> bool | None:
    """True مشترك، False مش مشترك، None مقدرتش أتحقق."""
    if not GATE_ON:
        return None
    try:
        member = await context.bot.get_chat_member(chat_id=GATE_CHANNEL, user_id=user_id)
    except Exception as error:
        log.warning("gate check failed: %s", error)
        return None
    status = member.status
    if status in (ChatMemberStatus.OWNER, ChatMemberStatus.ADMINISTRATOR, ChatMemberStatus.MEMBER):
        return True
    if status == ChatMemberStatus.RESTRICTED:
        return bool(getattr(member, "is_member", False))
    return False


def gate_text() -> str:
    lines = ["🔐 <b>قبل ما تبدأ</b>", ""]
    if GATE_ON:
        lines += [
            "البوت مجاني، بس محتاج خطوتين:",
            f"١. اشترك في {code(CHANNEL_LABEL)} — الخطوة دي <b>إجبارية</b>، والبوت بيتأكد بنفسه.",
            "٢. اضغط «تحققت».",
        ]
        if WHATSAPP_URL:
            lines += ["", "وفيه كمان قناة واتساب لو تحب تتابع عليها 👇"]
    else:
        lines += ["البوت مجاني. تابعنا على قناة واتساب الأول، وبعدها ادخل 👇"]
    lines += [
        "",
        "<i>ملاحظة صريحة: تيليجرام هو اللي بيتحقق فعليًا. واتساب مش ممكن أي بوت يتأكد منه، "
        "فالزرار بتاعه بيديك المعلومة، والقرار قرارك.</i>",
    ]
    return "\n".join(lines)


def gate_keyboard() -> InlineKeyboardMarkup:
    rows = []
    if GATE_ON:
        if CHANNEL_LINK:
            rows.append([InlineKeyboardButton("📢 اشترك في تيليجرام", url=CHANNEL_LINK)])
        rows.append([InlineKeyboardButton("✅ تحققت — افتح البوت", callback_data="gate:check")])
    if WHATSAPP_URL:
        rows.append([InlineKeyboardButton("💬 قناة واتساب", url=WHATSAPP_URL)])
        rows.append([InlineKeyboardButton("تم الاشتراك في واتساب ✅", callback_data="gate:wa")])
    return InlineKeyboardMarkup(rows)


async def ensure_gate(update: Update, context: ContextTypes.DEFAULT_TYPE) -> bool:
    """بترجع True لو المستخدم مسموح له يكمل. غير كده بتبعت البوابة."""
    user = update.effective_user
    message = update.effective_message
    if user is None or message is None:
        return False
    # البوابة للشات الخاص بس — في الجروبات البوت بيشتغل عادي
    chat = update.effective_chat
    if chat is not None and chat.type in (ChatType.GROUP, ChatType.SUPERGROUP):
        return True
    if not GATE_ON and not WHATSAPP_URL:
        return True
    if gate_ok(user.id):
        return True
    await message.reply_text(gate_text(), parse_mode=ParseMode.HTML, reply_markup=gate_keyboard(),
                             link_preview_options=None)
    return False


# ---------------------------------------------------------------------------
# ٥) القوائم
# ---------------------------------------------------------------------------

MENU_KEYBOARD = InlineKeyboardMarkup([
    [InlineKeyboardButton("🔑 باسوردات", callback_data="cat:pw"),
     InlineKeyboardButton("🔐 تشفير وترميز", callback_data="cat:crypto")],
    [InlineKeyboardButton("🕵️ فحص وتصيد", callback_data="cat:check"),
     InlineKeyboardButton("🌐 شبكة ووقت", callback_data="cat:net")],
    [InlineKeyboardButton("✍️ نصوص وبيانات", callback_data="cat:text"),
     InlineKeyboardButton("👥 إدارة جروب", callback_data="cat:admin")],
    [InlineKeyboardButton("👤 ملفي", callback_data="me"),
     InlineKeyboardButton("ℹ️ عن البوت", callback_data="about")],
    [InlineKeyboardButton("💬 كلّم المطوّر", url=f"https://t.me/{OWNER_USERNAME}")],
])

MENU_TEXT = (
    f"🛡 <b>{BOT_NAME}</b>\n"
    "أدوات أمنية بالعربي، شغالة على السيرفر — مش شرح نظري.\n\n"
    "اختار من تحت، أو اكتب الأمر على طول:\n"
    "<code>/pass</code> · <code>/link</code> · <code>/breach</code> · <code>/totp</code> · <code>/tools</code>"
)

CATEGORIES: dict[str, tuple[str, list[tuple[str, str]]]] = {
    "pw": ("🔑 الباسوردات", [
        ("pass", "مولّد باسوردات"),
        ("strength", "مقياس قوة"),
        ("passphrase", "عبارة مرور"),
        ("pin", "PIN"),
        ("breach", "فحص تسريب"),
    ]),
    "crypto": ("🔐 تشفير وترميز", [
        ("hash", "بصمة نص"),
        ("encode", "ترميز"),
        ("decode", "فك ترميز"),
        ("jwt", "فك JWT"),
        ("hashid", "نوع البصمة"),
        ("totp", "أكواد 2FA"),
    ]),
    "check": ("🕵️ فحص وتصيد", [
        ("link", "فحص لينك"),
        ("phish", "كاشف تصيد"),
        ("prepublish", "قبل ما تنشر"),
        ("redact", "إخفاء بيانات"),
        ("card", "كارت / IBAN"),
    ]),
    "net": ("🌐 شبكة ووقت", [
        ("subnet", "حاسبة شبكة"),
        ("ports", "مرجع المنافذ"),
        ("timestamp", "محوّل وقت"),
        ("uuid", "UUID وعشوائي"),
        ("filehash", "بصمة ملف"),
    ]),
}

TOOL_INFO: dict[str, dict[str, str]] = {
    "pass": {"title": "مولّد باسوردات", "prompt": "ابعت الطول اللي عايزه (٨–٦٤)، مثال: <code>16</code>\nأو اكتب <code>/pass 20</code> على طول.", "usage": "/pass 16"},
    "strength": {"title": "مقياس قوة", "prompt": "ابعت الباسورد اللي عايز تقيسه.", "usage": "/strength كلمة_السر"},
    "passphrase": {"title": "عبارة مرور", "prompt": "ابعت عدد الكلمات (٤–٨) أو <code>en</code> لكلمات إنجليزية.", "usage": "/passphrase 5"},
    "pin": {"title": "PIN", "prompt": "ابعت طول الـPIN (٤–٨)، مثال: <code>6</code>", "usage": "/pin 6"},
    "breach": {"title": "فحص تسريب", "prompt": "ابعت الباسورد اللي عايز تتأكد إنه اتسرب.\n<i>بيتبعت منه أول ٥ حروف بصمة بس — الباسورد نفسه ما بيطلعش.</i>", "usage": "/breach كلمة_السر"},
    "hash": {"title": "بصمة نص", "prompt": "ابعت النص اللي عايز بصمته.", "usage": "/hash نص"},
    "encode": {"title": "ترميز", "prompt": "ابعت النص. تقدر تحدد النوع: <code>b64</code>، <code>hex</code>، <code>url</code>، <code>b32</code>، <code>b58</code>", "usage": "/encode b64 نص"},
    "decode": {"title": "فك ترميز", "prompt": "ابعت النص المرمّز. البوت هيجرب كل الأنواع لوحده.", "usage": "/decode aGVsbG8="},
    "jwt": {"title": "فك JWT", "prompt": "الصق التوكن كامل (٣ أجزاء مفصولة بنقطة).", "usage": "/jwt eyJhbGci..."},
    "hashid": {"title": "نوع البصمة", "prompt": "الصق البصمة (hash) وأنا أقولك نوعها.", "usage": "/hashid 5d41402a..."},
    "totp": {"title": "أكواد 2FA", "prompt": "الصق السر (Base32) أو نص <code>otpauth://</code> كامل.", "usage": "/totp JBSWY3DPEHPK3PXP"},
    "link": {"title": "فحص لينك", "prompt": "ابعت اللينك اللي عايز تفحصه.", "usage": "/link example.com/login"},
    "phish": {"title": "كاشف تصيد", "prompt": "الصق نص الرسالة المشكوك فيها زي ما هي.", "usage": "/phish نص الرسالة"},
    "prepublish": {"title": "قبل ما تنشر", "prompt": "الصق النص اللي هتنشره وأنا أقولك فيه إيه بيانات حساسة.", "usage": "/prepublish نص"},
    "redact": {"title": "إخفاء بيانات", "prompt": "الصق النص وأنا أرجعه مخفي البيانات.", "usage": "/redact نص"},
    "card": {"title": "كارت / IBAN", "prompt": "ابعت رقم الكارت أو الـIBAN.", "usage": "/card 4111111111111111"},
    "subnet": {"title": "حاسبة شبكة", "prompt": "ابعت العنوان مع الـCIDR، مثال: <code>192.168.1.0/24</code>", "usage": "/subnet 10.0.0.0/8"},
    "ports": {"title": "مرجع المنافذ", "prompt": "ابعت رقم منفذ، أو <code>all</code> للقايمة الكاملة.", "usage": "/ports 3389"},
    "timestamp": {"title": "محوّل وقت", "prompt": "ابعت Unix timestamp أو تاريخ (2026-12-15).", "usage": "/timestamp 1766000000"},
    "uuid": {"title": "UUID وعشوائي", "prompt": "", "usage": "/uuid"},
    "filehash": {"title": "بصمة ملف", "prompt": "ابعت الملف نفسه كمرفق (لحد ٢٠ ميجا).", "usage": "ابعت الملف"},
}


def category_keyboard(key: str) -> InlineKeyboardMarkup:
    title, items = CATEGORIES[key]
    rows = [[InlineKeyboardButton(label, callback_data=f"run:{name}")] for name, label in items]
    rows.append([InlineKeyboardButton("⬅️ رجوع", callback_data="menu")])
    return InlineKeyboardMarkup(rows)


def category_text(key: str) -> str:
    title, items = CATEGORIES[key]
    lines = [f"<b>{title}</b>", ""]
    for name, label in items:
        lines.append(f"• {label} — <code>{TOOL_INFO[name]['usage']}</code>")
    lines += ["", "دوس على أي أداة وهقولك تبعت إيه."]
    return "\n".join(lines)


ADMIN_TEXT = "\n".join([
    "<b>👥 أوامر إدارة الجروب</b>",
    "",
    "دي بتشتغل في الجروبات بس، ولازم البوت يكون <b>أدمن</b> بصلاحيات: حظر، تقييد، حذف رسايل.",
    "",
    "<b>الأعضاء:</b>",
    "<code>/kick</code> — يطرد عضو (بالرد على رسالته)",
    "<code>/ban</code> — يحظره نهائي",
    "<code>/unban</code> — يفك الحظر (بالـID)",
    "<code>/mute 1h</code> — يكتم مدة (10m · 1h · 1d · 1w)",
    "<code>/unmute</code> — يفك الكتم",
    "<code>/warn سبب</code> — تحذير، وبعد ٣ تحذيرات كتم تلقائي",
    "<code>/warns</code> — عدد تحذيرات عضو",
    "<code>/resetwarns</code> — يصفّر التحذيرات",
    "",
    "<b>الجروب:</b>",
    "<code>/setwelcome نص</code> — رسالة الترحيب (فيه {name} و {group})",
    "<code>/welcome on|off</code> — تشغيل/إيقاف الترحيب",
    "<code>/del</code> — يحذف الرسالة المردود عليها",
    "<code>/pin</code> — يثبّت الرسالة المردود عليها",
    "",
    "<b>معلومات:</b>",
    "<code>/whois</code> — كل اللي تيليجرام بيديه للبوت عن عضو",
    "<code>/me</code> — ملفك الشخصي",
    "<code>/unpin</code> — فك تثبيت رسالة",
    "<code>/admins</code> — قايمة الأدمنية",
    "<code>/chatinfo</code> — معلومات الجروب",
    "<code>/setrules</code> و <code>/rules</code> — قواعد الجروب",
    "<code>/setgoodbye</code> — رسالة وداع لما حد يخرج",
    "<code>/warnlimit 5</code> — حد التحذيرات قبل الكتم",
    "<code>/mywarns</code> — عضو يشوف تحذيراته",
    "<code>/invitelink</code> — لينك دعوة جديد",
    "<code>/settitle</code> و <code>/setdesc</code> — اسم ووصف الجروب",
    "<code>/silence</code> و <code>/unsilence</code> — كتم الجروب كله",
    "<code>/promote</code> و <code>/demote</code> — رفع/تنزيل أدمن",
    "<code>/قفل</code> و <code>/فتح</code> — إيقاف/تشغيل البوت في الجروب ده",
    "<code>/id</code> — ID الجروب والـID بتاعك",
    "<code>/stats</code> — عدد الأعضاء",
    "",
    "كل الأوامر دي بتشتغل بالرد على رسالة العضو، أو بكتابة الـID بعده.",
])


# ---------------------------------------------------------------------------
# ٦) تنفيذ الأدوات
# ---------------------------------------------------------------------------

SCHEME_WORDS = {"b64", "base64", "b64url", "base64url", "hex", "url", "urlencode", "b32", "base32", "b58", "base58", "auto"}


def split_scheme(arg: str) -> tuple[str, str]:
    parts = arg.split(maxsplit=1)
    if parts and parts[0].lower() in SCHEME_WORDS:
        return parts[0].lower(), (parts[1] if len(parts) > 1 else "")
    return "", arg


def run_tool(name: str, arg: str) -> str:
    """كل الأدوات هنا. بترجع نص HTML جاهز."""
    arg = (arg or "").strip()

    if name == "pass":
        length = int(arg) if arg.isdigit() else 16
        password = gen_password(length)
        bits = entropy_bits(password)
        return "\n".join([
            "<b>🔑 باسورد جديد</b>",
            "",
            f"<code>{esc(password)}</code>",
            "",
            f"الطول: {len(password)} · القوة: {bits:g} بت",
            f"زمن الكسر التقديري: <b>{crack_time(2 ** min(bits, 200) / 2 / 1e10)}</b>",
            "",
            "احفظه في مدير باسوردات، ومتستخدمهوش في أكتر من حساب.",
        ])

    if name == "strength":
        if not arg:
            raise ValueError("ابعت الباسورد بعد الأمر: /strength كلمة_السر")
        return strength_report(arg) + "\n\n🗑 <i>بعد ما تشوف النتيجة، امسح رسالتك اللي فيها الباسورد.</i>"

    if name == "passphrase":
        words = 5
        lang = "ar"
        for token in arg.split():
            if token.isdigit():
                words = int(token)
            elif token.lower() in ("en", "english"):
                lang = "en"
        phrase, bits = gen_passphrase(words, lang)
        return "\n".join([
            "<b>🧩 عبارة مرور</b>",
            "",
            f"<code>{esc(phrase)}</code>",
            "",
            f"{words} كلمات · {bits:g} بت",
            f"زمن الكسر التقديري: <b>{crack_time(2 ** min(bits, 200) / 2 / 1e10)}</b>",
            "",
            "عبارات المرور أسهل في الحفظ من الرموز العشوائية، وبتفضل قوية لو الكلمات كتير.",
        ])

    if name == "pin":
        length = int(arg) if arg.isdigit() else 6
        return "\n".join([
            "<b>🔢 PIN</b>",
            "",
            f"<code>{gen_pin(length)}</code>",
            "",
            "متستخدمش تاريخ ميلاد ولا ١٢٣٤. ولو الموبايل بيسأل عن PIN للشريحة، خليه مختلف عن قفل الشاشة.",
        ])

    if name == "breach":
        if not arg:
            raise ValueError("ابعت الباسورد بعد الأمر: /breach كلمة_السر")
        return breach_check(arg)

    if name == "hash":
        if not arg:
            raise ValueError("ابعت النص بعد الأمر: /hash نص")
        return hashes_report(arg)

    if name == "encode":
        scheme, text = split_scheme(arg)
        if not text:
            raise ValueError("ابعت النص بعد الأمر: /encode نص  أو  /encode hex نص")
        return encode_text(text, scheme or "base64")

    if name == "decode":
        scheme, text = split_scheme(arg)
        if not text:
            raise ValueError("ابعت النص المرمّز: /decode aGVsbG8=")
        return decode_text(text, scheme or "auto")

    if name == "jwt":
        if not arg:
            raise ValueError("الصق التوكن بعد الأمر: /jwt eyJ...")
        return jwt_report(arg)

    if name == "hashid":
        if not arg:
            raise ValueError("الصق البصمة بعد الأمر: /hashid 5d41402a...")
        return hashid_report(arg)

    if name == "totp":
        if not arg:
            raise ValueError("الصق السر بعد الأمر: /totp JBSWY3DPEHPK3PXP")
        return totp_report(arg)

    if name == "link":
        if not arg:
            raise ValueError("ابعت اللينك بعد الأمر: /link example.com")
        return check_link(arg)

    if name == "phish":
        if not arg:
            raise ValueError("الصق نص الرسالة بعد الأمر: /phish نص الرسالة")
        return phishing_report(arg)

    if name == "prepublish":
        if not arg:
            raise ValueError("الصق النص بعد الأمر: /prepublish نص")
        return prepublish_report(arg)

    if name == "redact":
        if not arg:
            raise ValueError("الصق النص بعد الأمر: /redact نص")
        cleaned, counts = redact_text(arg)
        if not counts:
            return "مفيش بيانات حساسة واضحة في النص ده."
        summary = "، ".join(f"{k} ({v})" for k, v in counts.items())
        return f"<b>النص بعد الإخفاء</b>\n\n<code>{esc(cleaned)}</code>\n\nاتشال: {esc(summary)}"

    if name == "card":
        if not arg:
            raise ValueError("ابعت الرقم بعد الأمر: /card 4111111111111111")
        return card_report(arg)

    if name == "subnet":
        if not arg:
            raise ValueError("ابعت الشبكة بعد الأمر: /subnet 192.168.1.0/24")
        return subnet_report(arg)

    if name == "ports":
        return ports_report(arg)

    if name == "timestamp":
        if not arg:
            raise ValueError("ابعت الوقت بعد الأمر: /timestamp 1766000000")
        return timestamp_report(arg)

    if name == "uuid":
        return "\n".join([
            "<b>🎲 عشوائي آمن</b>",
            "",
            f"UUID v4: <code>{uuidlib.uuid4()}</code>",
            f"UUID v4: <code>{uuidlib.uuid4()}</code>",
            f"Hex (16 بايت): <code>{secrets.token_hex(16)}</code>",
            f"Base64: <code>{base64.b64encode(secrets.token_bytes(18)).decode()}</code>",
            f"رقم من ١ لـ ١٠٠: <code>{secrets.randbelow(100) + 1}</code>",
            "",
            "<i>كل القيم دي من مولّد عشوائي آمن (cryptographic)، مش من random العادي.</i>",
        ])

    return run_extra(name, arg)


def tool_help_text() -> str:
    lines = [f"<b>🛡 كل أوامر {BOT_NAME}</b>", ""]
    for key, (title, items) in CATEGORIES.items():
        lines.append(f"<b>{title}</b>")
        for name, label in items:
            arabic = ARABIC_NAMES.get(name)
            if arabic:
                lines.append(f"• <code>/{arabic}</code> — {label}  ·  <code>{TOOL_INFO[name]['usage']}</code>")
            else:
                lines.append(f"• <code>{TOOL_INFO[name]['usage']}</code> — {label}")
        lines.append("")
    lines += [
        "<b>أوامر عامة</b>",
        "• <code>/menu</code> — القائمة",
        "• <code>/tools</code> — كل الأوامر",
        "• <code>/id</code> — ID بتاعك",
        "• <code>/about</code> — عن البوت والخصوصية",
        "",
        "<b>في الجروبات</b> (البوت أدمن): <code>/kick</code> <code>/ban</code> <code>/mute</code> <code>/warn</code> <code>/whois</code> … اكتب <code>/admin</code>",
        "",
        f"🌐 نفس الأدوات كتطبيق على المتصفح: {APP_URL}",
    ]
    return "\n".join(lines)


ABOUT_TEXT = "\n".join([
    f"🛡 <b>{BOT_NAME}</b>",
    "",
    "أدوات أمنية بالعربي، شغالة فعليًا: باسوردات، فحص تسريبات، كشف تصيد، ترميز وفك ترميز، 2FA، شبكات — وكمان إدارة جروبات.",
    "",
    "<b>الخصوصية:</b>",
    "• البوت مابيخزّنش رسايلك ولا بياناتك على أي سيرفر — كل حاجة في الذاكرة وبتتمسح مع كل تشغيل.",
    "• فحص التسريب بيستخدم k-anonymity: أول ٥ حروف من البصمة بس اللي بتتبعت.",
    "• مفيش أدوات هجومية: مفيش اختراق، مفيش تخمين باسوردات، مفيش جمع أرقام أو رسايل جماعية.",
    "",
    "<b>ملاحظة أمنية:</b> أي باسورد بتبعته في الشات بيفضل في محفوظات الشات. امسح رسالتك بعد ما تاخد النتيجة، أو استخدم التطبيق على جهازك بدل البوت.",
    "",
    f"🌐 التطبيق: {APP_URL}",
    f"👤 المطوّر: @{OWNER_USERNAME}",
])


async def deliver(update: Update, text: str, keyboard: InlineKeyboardMarkup | None = None, edit: bool = False) -> None:
    """بتبعت نتيجة. لو جاية من زرار، بتعدّل الرسالة لو edit، وإلا بتبعت رسالة جديدة."""
    text = clip(text)
    kwargs = dict(parse_mode=ParseMode.HTML, reply_markup=keyboard, link_preview_options=None)
    query = update.callback_query
    if query is not None:
        if edit and query.message is not None:
            try:
                await query.edit_message_text(text, **kwargs)
                return
            except Exception:
                pass
        if query.message is not None:
            await query.message.reply_text(text, **kwargs)
            return
    message = update.effective_message
    if message is not None:
        await message.reply_text(text, **kwargs)


# ---------------------------------------------------------------------------
# ٧) أوامر المستخدم
# ---------------------------------------------------------------------------

async def cmd_start(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    user = update.effective_user
    chat = update.effective_chat
    if chat is not None and chat.type in (ChatType.GROUP, ChatType.SUPERGROUP):
        await update.effective_message.reply_text(
            f"🛡 <b>{BOT_NAME}</b> جاهز في الجروب.\n\n"
            "خلّيني <b>أدمن</b> بصلاحيات (حظر، تقييد، حذف رسايل) عشان أوامر الإدارة تشتغل، وبعدها اكتب /admin.",
            parse_mode=ParseMode.HTML,
        )
        return

    if not await ensure_gate(update, context):
        return

    name = esc(user.first_name if user else "")
    await deliver(update, f"أهلًا {name} 👋\n\n{MENU_TEXT}", MENU_KEYBOARD)


async def cmd_menu(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    if not await ensure_gate(update, context):
        return
    await deliver(update, MENU_TEXT, MENU_KEYBOARD)


async def deliver_long(update: Update, text: str, limit: int = 3500) -> None:
    """بتبعت نص طويل مقسّم على رسايل، من غير ما تقطع سطر في نصه."""
    if len(text) <= limit:
        await deliver(update, text)
        return
    chunk: list[str] = []
    size = 0
    for line in text.split("\n"):
        if size + len(line) + 1 > limit and chunk:
            await deliver(update, "\n".join(chunk))
            chunk, size = [], 0
        chunk.append(line)
        size += len(line) + 1
    if chunk:
        await deliver(update, "\n".join(chunk))


async def cmd_tools(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    if not await ensure_gate(update, context):
        return
    await deliver_long(update, tool_help_text())


async def cmd_about(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    await deliver(update, ABOUT_TEXT)


async def cmd_id(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    user = update.effective_user
    chat = update.effective_chat
    lines = ["<b>🆔 المعرفات</b>", ""]
    if user:
        lines.append(f"ID بتاعك: <code>{user.id}</code>")
        if user.username:
            lines.append(f"يوزرنيم: @{esc(user.username)}")
    if chat:
        lines.append(f"ID الشات: <code>{chat.id}</code>")
        lines.append(f"النوع: {esc(str(chat.type))}")
        if chat.title:
            lines.append(f"الاسم: {esc(chat.title)}")
    if chat and chat.type in (ChatType.GROUP, ChatType.SUPERGROUP):
        lines += ["", "خد الـID ده وحطه في <code>GATE_CHANNEL</code> لو عايز بوابة، أو في إعدادات الإدارة."]
    await deliver(update, "\n".join(lines))


async def cmd_tool(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    message = update.effective_message
    if message is None or not message.text:
        return
    name = message.text.split()[0].lstrip("/").split("@")[0].lower()
    if name not in TOOL_INFO:
        return
    chat = update.effective_chat
    if chat is None:
        return
    if not await ensure_gate(update, context):
        return

    arg = " ".join(context.args or []).strip()
    if not arg and TOOL_INFO[name]["prompt"]:
        PENDING[chat.id] = name
        await deliver(update, f"<b>{TOOL_INFO[name]['title']}</b>\n\n{TOOL_INFO[name]['prompt']}")
        return
    try:
        result = run_tool(name, arg)
    except ValueError as error:
        await deliver(update, f"⚠️ {esc(str(error))}")
        return
    except Exception as error:  # pragma: no cover
        log.exception("tool %s failed", name)
        await deliver(update, f"حصلت مشكلة في الأداة دي: {esc(str(error))}")
        return
    PENDING.pop(chat.id, None)
    await deliver(update, result)


async def on_text(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    """نص عادي: لو فيه أداة مستنية مدخلات، نفّذها."""
    chat = update.effective_chat
    message = update.effective_message
    if chat is None or message is None or not message.text:
        return
    if message.text.strip().startswith(("/قفل", "/فتح")):
        await cmd_bot_switch(update, context)
        return
    name = PENDING.get(chat.id)
    if not name:
        if chat.type == ChatType.PRIVATE:
            await deliver(update, "مش فاهم عليك 🙂\nاكتب /menu تشوف كل الأدوات.", MENU_KEYBOARD)
        return
    if not await ensure_gate(update, context):
        return
    PENDING.pop(chat.id, None)
    try:
        result = run_tool(name, message.text.strip())
    except ValueError as error:
        await deliver(update, f"⚠️ {esc(str(error))}")
        return
    except Exception as error:  # pragma: no cover
        log.exception("tool %s failed", name)
        await deliver(update, f"حصلت مشكلة: {esc(str(error))}")
        return
    await deliver(update, result)


async def on_document(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    chat = update.effective_chat
    document = update.effective_message.document if update.effective_message else None
    if chat is None or document is None:
        return
    if not await ensure_gate(update, context):
        return
    if document.file_size and document.file_size > 20 * 1024 * 1024:
        await deliver(update, "الملف أكبر من ٢٠ ميجا — تيليجرام نفسه مابيسمحش للبوتات تنزّل أكبر من كده.")
        return
    await deliver(update, "⏳ بحسب البصمة…")
    try:
        file = await document.get_file()
        data = bytes(await file.download_as_bytearray())
    except Exception as error:  # pragma: no cover
        log.warning("download failed: %s", error)
        await deliver(update, "مقدرتش أنزّل الملف. جرّب تبعته تاني.")
        return
    await deliver(update, file_hash_report(document.file_name or "ملف", data))


async def on_callback(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    query = update.callback_query
    if query is None:
        return
    await query.answer()
    data = query.data or ""
    chat = update.effective_chat

    if data == "gate:check":
        user = update.effective_user
        if user is None:
            return
        member = await check_channel_member(context, user.id)
        if member is True:
            VERIFIED[user.id] = time.time()
            await deliver(update, f"✅ تمام، اتأكدت إنك مشترك.\n\n{MENU_TEXT}", MENU_KEYBOARD, edit=True)
        elif member is False:
            await deliver(update, "لسه مش شايفك مشترك في القناة. اشترك الأول وبعدين دوس «تحققت» تاني.", gate_keyboard())
        else:
            await deliver(update, "مقدرتش أتحقق دلوقتي (يمكن البوت مش أدمن في القناة). جرّب تاني بعد شوية.", gate_keyboard())
        return

    if data == "gate:wa":
        user = update.effective_user
        if user is not None:
            WA_ACK.add(user.id)
            if not GATE_ON:
                VERIFIED[user.id] = time.time()
                await deliver(update, f"تمام 👍\n\n{MENU_TEXT}", MENU_KEYBOARD, edit=True)
                return
        await deliver(update, "شكرًا 🙏 فاضل خطوة قناة تيليجرام — اشترك ودوس «تحققت».", gate_keyboard())
        return

    if data == "me":
        await cmd_me(update, context)
        return

    if data == "menu":
        await deliver(update, MENU_TEXT, MENU_KEYBOARD, edit=True)
        return

    if data == "about":
        await deliver(update, ABOUT_TEXT, InlineKeyboardMarkup([[InlineKeyboardButton("⬅️ رجوع", callback_data="menu")]]), edit=True)
        return

    if data == "cat:admin":
        await deliver(update, ADMIN_TEXT, InlineKeyboardMarkup([[InlineKeyboardButton("⬅️ رجوع", callback_data="menu")]]), edit=True)
        return

    if data.startswith("cat:"):
        key = data.split(":", 1)[1]
        if key in CATEGORIES:
            await deliver(update, category_text(key), category_keyboard(key), edit=True)
        return

    if data.startswith("run:"):
        name = data.split(":", 1)[1]
        if name not in TOOL_INFO:
            return
        if not await ensure_gate(update, context):
            return
        if TOOL_INFO[name]["prompt"] and chat is not None:
            PENDING[chat.id] = name
            await deliver(update, f"<b>{TOOL_INFO[name]['title']}</b>\n\n{TOOL_INFO[name]['prompt']}",
                          InlineKeyboardMarkup([[InlineKeyboardButton("⬅️ رجوع", callback_data="menu")]]), edit=True)
            return
        try:
            result = run_tool(name, "")
        except Exception as error:
            result = f"⚠️ {esc(str(error))}"
        await deliver(update, result, InlineKeyboardMarkup([[InlineKeyboardButton("⬅️ رجوع", callback_data="menu")]]))
        return


# ---------------------------------------------------------------------------
# ٨) إدارة الجروبات
# ---------------------------------------------------------------------------

DURATION_RE = re.compile(r"^(\d+)\s*(m|min|mins|h|hr|hrs|d|day|days|w|week|weeks|د|دق|س|ساع|ي|يوم|أ|اسبوع|أسبوع)?$", re.IGNORECASE)
DURATION_UNITS = {
    "m": 60, "min": 60, "mins": 60, "د": 60, "دق": 60,
    "h": 3600, "hr": 3600, "hrs": 3600, "س": 3600, "ساع": 3600,
    "d": 86400, "day": 86400, "days": 86400, "ي": 86400, "يوم": 86400,
    "w": 604800, "week": 604800, "weeks": 604800, "أ": 604800, "اسبوع": 604800, "أسبوع": 604800,
}


def parse_duration(text: str, default_seconds: int = 3600) -> int:
    text = (text or "").strip()
    if not text:
        return default_seconds
    match = DURATION_RE.match(text)
    if not match:
        return default_seconds
    value = int(match.group(1))
    unit = (match.group(2) or "").lower()
    return value * DURATION_UNITS.get(unit, 1)


def is_group(update: Update) -> bool:
    chat = update.effective_chat
    return bool(chat and chat.type in (ChatType.GROUP, ChatType.SUPERGROUP))


async def require_group_admin(update: Update, context: ContextTypes.DEFAULT_TYPE) -> bool:
    """بتتأكد إن الأمر في جروب، واللي بيبعته أدمن، والبوت نفسه أدمن."""
    message = update.effective_message
    chat = update.effective_chat
    user = update.effective_user
    if message is None or chat is None or user is None:
        return False

    if not is_group(update):
        await message.reply_text(
            "الأمر ده للجروبات بس.\nضيفني جروب وخلّيني أدمن، وبعدها اكتب /admin.",
            parse_mode=ParseMode.HTML,
        )
        return False

    # الأدمن المجهول (بيرد باسم الجروب)
    if getattr(message, "sender_chat", None) is not None and message.sender_chat.id == chat.id:
        pass
    else:
        try:
            member = await context.bot.get_chat_member(chat.id, user.id)
            if member.status not in (ChatMemberStatus.OWNER, ChatMemberStatus.ADMINISTRATOR):
                await message.reply_text("الأمر ده للأدمنية بس.", parse_mode=ParseMode.HTML)
                return False
        except Exception:
            await message.reply_text("مقدرتش أتأكد إنك أدمن. جرّب تاني.", parse_mode=ParseMode.HTML)
            return False

    try:
        me = await context.bot.get_chat_member(chat.id, context.bot.id)
        if me.status not in (ChatMemberStatus.OWNER, ChatMemberStatus.ADMINISTRATOR):
            await message.reply_text(
                "أنا مش أدمن هنا. ارفعني أدمن بصلاحيات: <b>حظر الأعضاء</b>، <b>تقييد الأعضاء</b>، <b>حذف الرسايل</b>.",
                parse_mode=ParseMode.HTML,
            )
            return False
    except Exception:
        pass
    return True


async def resolve_target(update: Update, context: ContextTypes.DEFAULT_TYPE) -> tuple[int | None, str]:
    """بترجع (user_id, اسم) من الرد على رسالة أو من أول وسيط."""
    message = update.effective_message
    if message is None:
        return None, ""
    replied = message.reply_to_message
    if replied is not None:
        if replied.from_user is not None and not replied.from_user.is_bot:
            return replied.from_user.id, replied.from_user.first_name or ""
        if replied.sender_chat is not None:
            return replied.sender_chat.id, replied.sender_chat.title or ""
    if context.args:
        first = context.args[0]
        if first.isdigit() or (first.startswith("-") and first[1:].isdigit()):
            return int(first), ""
    return None, ""


async def cmd_kick(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    if not await require_group_admin(update, context):
        return
    chat = update.effective_chat
    target, name = await resolve_target(update, context)
    if target is None:
        await update.effective_message.reply_text("رد على رسالة العضو، أو اكتب الـID بعده: /kick 123456789")
        return
    try:
        await context.bot.ban_chat_member(chat.id, target)
        await context.bot.unban_chat_member(chat.id, target, only_if_banned=True)
    except Exception as error:
        await update.effective_message.reply_text(f"مقدرتش أطرده: {error}")
        return
    await update.effective_message.reply_text(
        f"👋 اتطرد {esc(name) or code(str(target))}.\n<i>يقدر يرجع تاني بلينك دعوة.</i>",
        parse_mode=ParseMode.HTML,
    )


async def cmd_ban(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    if not await require_group_admin(update, context):
        return
    chat = update.effective_chat
    target, name = await resolve_target(update, context)
    if target is None:
        await update.effective_message.reply_text("رد على رسالة العضو، أو اكتب الـID: /ban 123456789")
        return
    seconds = 0
    for arg in context.args or []:
        if not arg.isdigit() and not arg.lstrip("-").isdigit():
            seconds = parse_duration(arg, 0)
            break
    until = None
    if seconds and 31 < seconds < 366 * 86400:
        until = datetime.now(timezone.utc) + timedelta(seconds=seconds)
    try:
        await context.bot.ban_chat_member(chat.id, target, until_date=until)
    except Exception as error:
        await update.effective_message.reply_text(f"مقدرتش أحظره: {error}")
        return
    if until:
        text = f"🚫 اتحظر {esc(name) or code(str(target))} لمدة {human_duration(seconds)}."
    else:
        text = f"🚫 اتحظر {esc(name) or code(str(target))} نهائيًا."
    await update.effective_message.reply_text(text, parse_mode=ParseMode.HTML)


async def cmd_unban(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    if not await require_group_admin(update, context):
        return
    chat = update.effective_chat
    target, name = await resolve_target(update, context)
    if target is None:
        await update.effective_message.reply_text("اكتب الـID: /unban 123456789")
        return
    try:
        await context.bot.unban_chat_member(chat.id, target, only_if_banned=True)
    except Exception as error:
        await update.effective_message.reply_text(f"مقدرتش أفك الحظر: {error}")
        return
    await update.effective_message.reply_text(f"✅ اتفك الحظر عن {esc(name) or code(str(target))}.", parse_mode=ParseMode.HTML)


MUTED_PERMISSIONS = ChatPermissions(can_send_messages=False)


async def cmd_mute(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    if not await require_group_admin(update, context):
        return
    chat = update.effective_chat
    target, name = await resolve_target(update, context)
    if target is None:
        await update.effective_message.reply_text("رد على رسالة العضو، أو اكتب الـID: /mute 123456789 1h")
        return
    args = context.args or []
    duration_args = args[1:] if (args and (args[0].isdigit() or args[0].lstrip("-").isdigit())) else args
    seconds = parse_duration(" ".join(duration_args), 3600)
    seconds = max(60, min(seconds, 365 * 86400))
    until = datetime.now(timezone.utc) + timedelta(seconds=seconds)
    try:
        await context.bot.restrict_chat_member(chat.id, target, permissions=MUTED_PERMISSIONS, until_date=until)
    except Exception as error:
        await update.effective_message.reply_text(f"مقدرتش أكتمه: {error}")
        return
    await update.effective_message.reply_text(
        f"🔇 اتكتم {esc(name) or code(str(target))} لمدة {human_duration(seconds)}.",
        parse_mode=ParseMode.HTML,
    )


async def cmd_unmute(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    if not await require_group_admin(update, context):
        return
    chat = update.effective_chat
    target, name = await resolve_target(update, context)
    if target is None:
        await update.effective_message.reply_text("رد على رسالة العضو، أو اكتب الـID: /unmute 123456789")
        return
    try:
        await context.bot.restrict_chat_member(chat.id, target, permissions=ChatPermissions.all_permissions())
    except Exception as error:
        await update.effective_message.reply_text(f"مقدرتش أفك الكتم: {error}")
        return
    await update.effective_message.reply_text(f"🔊 اتفك الكتم عن {esc(name) or code(str(target))}.", parse_mode=ParseMode.HTML)


async def cmd_warn(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    if not await require_group_admin(update, context):
        return
    chat = update.effective_chat
    target, name = await resolve_target(update, context)
    if target is None:
        await update.effective_message.reply_text("رد على رسالة العضو: /warn سبب التحذير")
        return
    reason = " ".join(context.args[1:] if (context.args and (context.args[0].isdigit() or context.args[0].lstrip('-').isdigit())) else (context.args or [])).strip()
    key = (chat.id, target)
    WARNS[key] = WARNS.get(key, 0) + 1
    count = WARNS[key]
    who = esc(name) or code(str(target))

    limit = warn_limit(chat.id)
    if count >= limit:
        try:
            await context.bot.restrict_chat_member(
                chat.id, target,
                permissions=MUTED_PERMISSIONS,
                until_date=datetime.now(timezone.utc) + timedelta(hours=1),
            )
            WARNS[key] = 0
            await update.effective_message.reply_text(
                f"🔇 {who} وصل {limit} تحذيرات، واتكتم ساعة تلقائيًا.\n<i>سبب آخر تحذير: {esc(reason) or 'مش مذكور'}</i>",
                parse_mode=ParseMode.HTML,
            )
            return
        except Exception as error:
            await update.effective_message.reply_text(f"وصل حد التحذيرات، بس مقدرتش أكتمه: {error}")
            return

    await update.effective_message.reply_text(
        f"⚠️ تحذير {count}/{limit} لـ {who}\n<i>{esc(reason) or 'مفيش سبب مذكور'}</i>",
        parse_mode=ParseMode.HTML,
    )


async def cmd_warns(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    if not await require_group_admin(update, context):
        return
    chat = update.effective_chat
    target, name = await resolve_target(update, context)
    if target is None:
        await update.effective_message.reply_text("رد على رسالة العضو، أو اكتب الـID.")
        return
    count = WARNS.get((chat.id, target), 0)
    await update.effective_message.reply_text(
        f"{esc(name) or code(str(target))}: {count}/{warn_limit(chat.id)} تحذير.",
        parse_mode=ParseMode.HTML,
    )


async def cmd_resetwarns(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    if not await require_group_admin(update, context):
        return
    chat = update.effective_chat
    target, name = await resolve_target(update, context)
    if target is None:
        await update.effective_message.reply_text("رد على رسالة العضو، أو اكتب الـID.")
        return
    WARNS[(chat.id, target)] = 0
    await update.effective_message.reply_text(
        f"✅ اتصفّرت تحذيرات {esc(name) or code(str(target))}.",
        parse_mode=ParseMode.HTML,
    )


async def cmd_setwelcome(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    if not await require_group_admin(update, context):
        return
    chat = update.effective_chat
    text = " ".join(context.args or []).strip()
    if not text:
        await update.effective_message.reply_text(
            "اكتب رسالة الترحيب بعد الأمر، مثال:\n"
            "<code>/setwelcome أهلًا {name} في {group} 🌹</code>\n\n"
            "المتغيرات: {name} اسم العضو، {group} اسم الجروب، {count} عدد الأعضاء.",
            parse_mode=ParseMode.HTML,
        )
        return
    WELCOME[chat.id] = text
    WELCOME_ON[chat.id] = True
    await update.effective_message.reply_text("✅ اتحفظت رسالة الترحيب، والترحيب اتفعّل.")


async def cmd_welcome(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    if not await require_group_admin(update, context):
        return
    chat = update.effective_chat
    option = (context.args[0].lower() if context.args else "")
    if option in ("on", "تشغيل", "فعل", "فعّل"):
        WELCOME_ON[chat.id] = True
        await update.effective_message.reply_text("✅ الترحيب اتفعّل.")
    elif option in ("off", "ايقاف", "إيقاف", "قفل"):
        WELCOME_ON[chat.id] = False
        await update.effective_message.reply_text("⏸ الترحيب اتوقف.")
    else:
        state = "شغال" if WELCOME_ON.get(chat.id) else "متوقف"
        template = WELCOME.get(chat.id, "مفيش رسالة مخصصة")
        await update.effective_message.reply_text(
            f"الترحيب: <b>{state}</b>\n\nالرسالة:\n{esc(template)}\n\n"
            "للتشغيل: /welcome on · للإيقاف: /welcome off",
            parse_mode=ParseMode.HTML,
        )


async def cmd_del(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    if not await require_group_admin(update, context):
        return
    message = update.effective_message
    if message.reply_to_message is None:
        await message.reply_text("رد على الرسالة اللي عايز تحذفها واكتب /del")
        return
    try:
        await message.reply_to_message.delete()
        try:
            await message.delete()
        except Exception:
            pass
    except Exception as error:
        await message.reply_text(f"مقدرتش أحذف: {error}")


async def cmd_pin(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    if not await require_group_admin(update, context):
        return
    message = update.effective_message
    if message.reply_to_message is None:
        await message.reply_text("رد على الرسالة اللي عايز تثبتها واكتب /pin")
        return
    try:
        await context.bot.pin_chat_message(
            update.effective_chat.id,
            message.reply_to_message.message_id,
            disable_notification=bool(context.args and context.args[0] in ("silent", "هادي")),
        )
        await message.reply_text("📌 اتدبست.")
    except Exception as error:
        await message.reply_text(f"مقدرتش أثبتها: {error}")


async def cmd_stats(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    if not is_group(update):
        await update.effective_message.reply_text("الأمر ده للجروبات بس.")
        return
    try:
        count = await context.bot.get_chat_member_count(update.effective_chat.id)
    except Exception as error:
        await update.effective_message.reply_text(f"مقدرتش أجيب العدد: {error}")
        return
    await update.effective_message.reply_text(
        f"👥 عدد الأعضاء: <b>{count:,}</b>",
        parse_mode=ParseMode.HTML,
    )


async def cmd_whois(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    message = update.effective_message
    chat = update.effective_chat
    target_user = None
    target_id, _ = await resolve_target(update, context)

    if message.reply_to_message is not None and message.reply_to_message.from_user is not None:
        target_user = message.reply_to_message.from_user
    elif target_id is None and update.effective_user is not None:
        target_user = update.effective_user
        target_id = target_user.id
    elif target_id is not None and context.args:
        # لو اتبعت ID، بنحاول نجيب العضو
        target_user = None

    if target_id is None:
        await message.reply_text("رد على رسالة العضو، أو اكتب الـID: /whois 123456789")
        return

    lines = ["<b>👤 معلومات العضو</b>", ""]
    if target_user is not None:
        lines.append(f"الاسم: {esc(target_user.first_name or '')} {esc(target_user.last_name or '')}".strip())
        if target_user.username:
            lines.append(f"اليوزرنيم: @{esc(target_user.username)}")
        lines.append(f"ID: {code(str(target_user.id))}")
        lines.append(f"بوت؟ {'آه' if target_user.is_bot else 'لأ'}")
        if target_user.language_code:
            lines.append(f"لغة التليفون: {esc(target_user.language_code)}")
        lines.append(f"منشن: {mention_html(target_user.id, target_user.first_name or str(target_user.id))}")
    else:
        lines.append(f"ID: {code(str(target_id))}")

    if chat is not None and chat.type in (ChatType.GROUP, ChatType.SUPERGROUP):
        try:
            member = await context.bot.get_chat_member(chat.id, target_id)
            status_map = {
                ChatMemberStatus.OWNER: "مالك الجروب",
                ChatMemberStatus.ADMINISTRATOR: "أدمن",
                ChatMemberStatus.MEMBER: "عضو",
                ChatMemberStatus.RESTRICTED: "مقيّد (مكتوم)",
                ChatMemberStatus.LEFT: "مش موجود",
                ChatMemberStatus.BANNED: "محظور",
            }
            lines += ["", f"الحالة في الجروب: <b>{status_map.get(member.status, member.status)}</b>"]
            joined = getattr(member, "joined_date", None)
            if joined:
                lines.append(f"تاريخ الانضمام: {code(joined.astimezone(CAIRO).strftime('%Y-%m-%d'))}")
            if getattr(member, "custom_title", None):
                lines.append(f"لقب مخصص: {esc(member.custom_title)}")
            warns = WARNS.get((chat.id, target_id), 0)
            lines.append(f"التحذيرات: {warns}/{warn_limit(chat.id)}")
        except Exception:
            lines.append("")
            lines.append("<i>مقدرتش أجيب حالته في الجروب.</i>")

    lines += [
        "",
        "<i>ده كل اللي تيليجرام بيديه للبوت: مفيش رقم تليفون ولا رسايل ولا قائمة أعضاء تانية.</i>",
    ]
    await message.reply_text("\n".join(lines), parse_mode=ParseMode.HTML)


async def cmd_admin(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    await deliver(update, ADMIN_TEXT)


async def on_new_members(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    message = update.effective_message
    chat = update.effective_chat
    if message is None or chat is None or not message.new_chat_members:
        return
    if not WELCOME_ON.get(chat.id, True):
        return
    template = WELCOME.get(chat.id, "أهلًا {name} في {group} 🌹\nاتفضل اقرا القواعد الأول.")
    try:
        count = await context.bot.get_chat_member_count(chat.id)
    except Exception:
        count = 0
    for member in message.new_chat_members:
        if member.is_bot:
            continue
        text = (template
                .replace("{name}", member.first_name or "يا صديقي")
                .replace("{group}", chat.title or "الجروب")
                .replace("{count}", str(count)))
        try:
            await message.reply_text(text, parse_mode=ParseMode.HTML)
        except Exception:
            await message.reply_text(text)


async def on_bot_added(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    """لما حد يضيف البوت جروب."""
    update_ = update.my_chat_member
    if update_ is None:
        return
    chat = update_.chat
    new_status = update_.new_chat_member.status
    if chat.type not in (ChatType.GROUP, ChatType.SUPERGROUP):
        return
    if new_status in (ChatMemberStatus.MEMBER, ChatMemberStatus.ADMINISTRATOR):
        try:
            await context.bot.send_message(
                chat.id,
                f"🛡 <b>{BOT_NAME}</b> وصل.\n\n"
                "عشان أوامر الإدارة تشتغل: ارفعني <b>أدمن</b> بصلاحيات (حظر، تقييد، حذف رسايل).\n"
                "بعدها اكتب /admin تشوف الأوامر، أو /id تجيب ID الجروب.",
                parse_mode=ParseMode.HTML,
            )
        except Exception:
            pass


async def on_error(update: object, context: ContextTypes.DEFAULT_TYPE) -> None:
    log.error("handler error", exc_info=context.error)


# ---------------------------------------------------------------------------
# ٩) التشغيل
# ---------------------------------------------------------------------------

async def post_init(application: Application) -> None:
    try:
        await application.bot.set_my_commands([
            ("start", "ابدأ من هنا"),
            ("menu", "القائمة"),
            ("tools", "كل الأدوات"),
            ("pass", "مولّد باسوردات"),
            ("strength", "مقياس قوة الباسورد"),
            ("breach", "فحص تسريب"),
            ("link", "فحص لينك مشبوه"),
            ("phish", "كاشف تصيد"),
            ("totp", "أكواد 2FA"),
            ("hash", "بصمة نص"),
            ("me", "ملفي الشخصي"),
            ("now", "الوقت الآن"),
            ("json", "تنسيق JSON"),
            ("admin", "أوامر إدارة الجروب"),
            ("id", "الـID بتاعك"),
            ("about", "عن البوت"),
        ])
    except Exception as error:  # pragma: no cover
        log.warning("set_my_commands failed: %s", error)


def build_application(token: str) -> Application:
    application = Application.builder().token(token).post_init(post_init).build()

    application.add_handler(CommandHandler("start", cmd_start))
    application.add_handler(CommandHandler("menu", cmd_menu))
    application.add_handler(CommandHandler("tools", cmd_tools))
    application.add_handler(CommandHandler("help", cmd_tools))
    application.add_handler(CommandHandler("about", cmd_about))
    application.add_handler(CommandHandler("id", cmd_id))

    for name in TOOL_INFO:
        application.add_handler(CommandHandler(name, cmd_tool))

    # إدارة الجروبات
    application.add_handler(CommandHandler("admin", cmd_admin))
    application.add_handler(CommandHandler("kick", cmd_kick))
    application.add_handler(CommandHandler("ban", cmd_ban))
    application.add_handler(CommandHandler("unban", cmd_unban))
    application.add_handler(CommandHandler("mute", cmd_mute))
    application.add_handler(CommandHandler("unmute", cmd_unmute))
    application.add_handler(CommandHandler("warn", cmd_warn))
    application.add_handler(CommandHandler("warns", cmd_warns))
    application.add_handler(CommandHandler("resetwarns", cmd_resetwarns))
    application.add_handler(CommandHandler("setwelcome", cmd_setwelcome))
    application.add_handler(CommandHandler("welcome", cmd_welcome))
    application.add_handler(CommandHandler("del", cmd_del))
    application.add_handler(CommandHandler("pin", cmd_pin))
    application.add_handler(CommandHandler("stats", cmd_stats))
    application.add_handler(CommandHandler("whois", cmd_whois))

    for name, handler in EXTRA_HANDLERS:
        if name in ("قفل", "فتح"):
            continue
        application.add_handler(CommandHandler(name, handler))

    application.add_handler(MessageHandler(filters.StatusUpdate.LEFT_CHAT_MEMBER, on_left_members))
    application.add_handler(MessageHandler(filters.ALL, quiet_guard), group=-1)
    application.add_handler(CallbackQueryHandler(on_callback))
    application.add_handler(MessageHandler(filters.StatusUpdate.NEW_CHAT_MEMBERS, on_new_members))
    application.add_handler(ChatMemberHandler(on_bot_added, ChatMemberHandler.MY_CHAT_MEMBER))
    application.add_handler(MessageHandler(filters.Document.ALL, on_document))
    application.add_handler(MessageHandler(filters.TEXT, on_arabic), group=-2)
    application.add_handler(MessageHandler(filters.TEXT & ~filters.COMMAND, on_text))
    application.add_error_handler(on_error)
    return application


def main() -> None:
    token = os.environ.get(TOKEN_ENV, "").strip()
    if not token:
        raise SystemExit(f"لازم تحط التوكن في متغير البيئة {TOKEN_ENV}")
    log.info("starting %s | gate=%s", BOT_NAME, GATE_CHANNEL if GATE_ON else "off")
    application = build_application(token)
    application.run_polling(allowed_updates=Update.ALL_TYPES, drop_pending_updates=True)




# ---------------------------------------------------------------------------
# ١٠) أدوات إضافية
# ---------------------------------------------------------------------------

DISPOSABLE_DOMAINS = {
    "mailinator.com", "tempmail.com", "10minutemail.com", "guerrillamail.com",
    "yopmail.com", "trashmail.com", "sharklasers.com", "temp-mail.org",
    "throwawaymail.com", "getnada.com", "maildrop.cc", "dispostable.com",
}
EMAIL_TYPOS = {
    "gmial.com": "gmail.com", "gmai.com": "gmail.com", "gmail.co": "gmail.com",
    "gmail.con": "gmail.com", "gmaill.com": "gmail.com", "hotmial.com": "hotmail.com",
    "hotmail.con": "hotmail.com", "yahooo.com": "yahoo.com", "yaho.com": "yahoo.com",
    "outlok.com": "outlook.com", "iclould.com": "icloud.com",
}
EG_GOVERNORATES = {
    "01": "القاهرة", "02": "الإسكندرية", "03": "بورسعيد", "04": "السويس",
    "11": "دمياط", "12": "الدقهلية", "13": "الشرقية", "14": "القليوبية",
    "15": "كفر الشيخ", "16": "الغربية", "17": "المنوفية", "18": "البحيرة",
    "19": "الإسماعيلية", "21": "الجيزة", "22": "بني سويف", "23": "الفيوم",
    "24": "المنيا", "25": "أسيوط", "26": "سوهاج", "27": "قنا", "28": "أسوان",
    "29": "الأقصر", "31": "البحر الأحمر", "32": "الوادي الجديد", "33": "مطروح",
    "34": "شمال سيناء", "35": "جنوب سيناء", "88": "خارج الجمهورية",
}
EG_MOBILE = {
    "010": ("فودافون", "Vodafone"), "011": ("اتصالات", "Etisalat"),
    "012": ("أورنج", "Orange"), "015": ("وي", "WE"),
}
HTTP_STATUS = {
    200: "OK — تمام", 201: "Created — اتعمل", 204: "No Content — نجح من غير محتوى",
    301: "Moved Permanently — نقل دائم", 302: "Found — تحويل مؤقت",
    304: "Not Modified — مفيش تغيير", 307: "Temporary Redirect", 308: "Permanent Redirect",
    400: "Bad Request — الطلب غلط", 401: "Unauthorized — مش مسجل دخول",
    403: "Forbidden — ممنوع", 404: "Not Found — مش موجود",
    405: "Method Not Allowed", 408: "Request Timeout", 409: "Conflict — تعارض",
    410: "Gone — اتحذف خلاص", 413: "Payload Too Large", 415: "Unsupported Media Type",
    418: "I'm a teapot ☕", 422: "Unprocessable Entity — البيانات مش مفهومة",
    429: "Too Many Requests — كتير أوي، اهدى", 500: "Internal Server Error — مشكلة في السيرفر",
    501: "Not Implemented", 502: "Bad Gateway", 503: "Service Unavailable — السيرفر مش متاح",
    504: "Gateway Timeout", 4290: "",
}
MIME_TYPES = {
    "txt": "text/plain", "html": "text/html", "css": "text/css", "js": "text/javascript",
    "json": "application/json", "xml": "application/xml", "csv": "text/csv",
    "pdf": "application/pdf", "zip": "application/zip", "rar": "application/vnd.rar",
    "7z": "application/x-7z-compressed", "tar": "application/x-tar", "gz": "application/gzip",
    "png": "image/png", "jpg": "image/jpeg", "jpeg": "image/jpeg", "gif": "image/gif",
    "webp": "image/webp", "svg": "image/svg+xml", "ico": "image/vnd.microsoft.icon",
    "mp3": "audio/mpeg", "wav": "audio/wav", "ogg": "audio/ogg", "m4a": "audio/mp4",
    "mp4": "video/mp4", "webm": "video/webm", "mkv": "video/x-matroska",
    "doc": "application/msword",
    "docx": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    "xls": "application/vnd.ms-excel",
    "xlsx": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    "ppt": "application/vnd.ms-powerpoint",
    "pptx": "application/vnd.openxmlformats-officedocument.presentationml.presentation",
    "apk": "application/vnd.android.package-archive", "exe": "application/vnd.microsoft.portable-executable",
    "woff": "font/woff", "woff2": "font/woff2", "ttf": "font/ttf", "otf": "font/otf",
    "epub": "application/epub+zip", "wasm": "application/wasm", "bin": "application/octet-stream",
}


def t_weaklist(text: str) -> str:
    rows = [line.strip() for line in text.splitlines() if line.strip()]
    if not rows:
        raise ValueError("ابعت قايمة باسوردات، كل واحد في سطر: /weaklist 123456\nMohab2026")
    if len(rows) > 60:
        rows = rows[:60]
    scored = []
    for pw in rows:
        bits = entropy_bits(pw)
        scored.append((bits, pw))
    scored.sort()
    lines = ["<b>🩹 تقييم القايمة</b>", ""]
    weak = 0
    for bits, pw in scored:
        if bits < 40:
            weak += 1
        mark = "🔴" if bits < 28 else "🟠" if bits < 40 else "🟡" if bits < 60 else "🟢"
        masked = pw[:2] + "•" * max(0, len(pw) - 3) + pw[-1] if len(pw) > 3 else "•" * len(pw)
        lines.append(f"{mark} {code(masked)} — {bits:g} بت")
    lines += ["", f"الضعيف (أقل من ٤٠ بت): <b>{weak}</b> من {len(scored)}"]
    if weak:
        lines.append("ابدأ بتغيير الضعيف في أهم حسابين: الإيميل، والبنك.")
    return "\n".join(lines)


def t_md5(text: str) -> str:
    return f"<b>MD5</b>\n{code(hashlib.md5(text.encode('utf-8')).hexdigest())}\n\n<i>MD5 مكسور — للتحقق من سلامة الملفات بس، مش للباسوردات.</i>"


def t_sha256(text: str) -> str:
    return f"<b>SHA-256</b>\n{code(hashlib.sha256(text.encode('utf-8')).hexdigest())}"


def t_hmac(arg: str) -> str:
    parts = arg.split(maxsplit=1)
    if len(parts) < 2:
        raise ValueError("الصيغة: /hmac المفتاح النص — مثال: /hmac secret123 hello")
    key, message = parts[0], parts[1]
    digest = hmac.new(key.encode("utf-8"), message.encode("utf-8"), hashlib.sha256).hexdigest()
    return "\n".join([
        "<b>HMAC-SHA256</b>",
        "",
        code(digest),
        "",
        "HMAC بيثبت إن الرسالة جاية من حد عنده المفتاح، وإنها ما اتعدلتش في الطريق.",
    ])


def t_base32(arg: str) -> str:
    text = arg.strip()
    if not text:
        raise ValueError("ابعت النص: /base32 نص")
    if re.fullmatch(r"[A-Z2-7=]{8,}", text.upper()) and len(text) % 8 == 0:
        try:
            decoded = base64.b32decode(text.upper()).decode("utf-8")
            return f"<b>Base32 (فك)</b>\n{code(decoded)}"
        except Exception:
            pass
    return f"<b>Base32</b>\n{code(base64.b32encode(text.encode('utf-8')).decode())}"


def t_base58(arg: str) -> str:
    text = arg.strip()
    if not text:
        raise ValueError("ابعت النص: /base58 نص")
    if re.fullmatch(r"[1-9A-HJ-NP-Za-km-z]+", text) and len(text) >= 6:
        try:
            return f"<b>Base58 (فك)</b>\n{code(base58_decode(text).decode('utf-8'))}"
        except Exception:
            pass
    return f"<b>Base58</b>\n{code(base58_encode(text.encode('utf-8')))}"


def t_binary(arg: str) -> str:
    text = arg.strip()
    if not text:
        raise ValueError("ابعت نص أو بايتات: /binary hi")
    if re.fullmatch(r"[01\s]{8,}", text):
        bits = re.sub(r"\s", "", text)
        try:
            data = bytes(int(bits[i:i + 8], 2) for i in range(0, len(bits) - len(bits) % 8, 8))
            return f"<b>من ثنائي لنص</b>\n{code(data.decode('utf-8', 'replace'))}"
        except Exception:
            raise ValueError("الثنائي مش مظبوط — لازم مجموعات من ٨ بت.")
    encoded = " ".join(f"{byte:08b}" for byte in text.encode("utf-8"))
    return f"<b>نص ← ثنائي</b>\n{code(encoded[:1500])}"


def t_iban(value: str) -> str:
    cleaned = re.sub(r"\s+", "", value).upper()
    if not cleaned:
        raise ValueError("ابعت رقم الـIBAN: /iban EG380019000500000000263180002")
    if not re.fullmatch(r"[A-Z]{2}\d{2}[A-Z0-9]{10,30}", cleaned):
        return "الشكل غلط. IBAN بيبدأ بحرفين الدولة + رقمين تحقق + كود البنك + الحساب."
    ok = iban_ok(cleaned)
    country = cleaned[:2]
    length_note = ""
    if country == "EG" and len(cleaned) != 29:
        length_note = "⚠️ IBAN المصري طوله ٢٩ حرف."
    return "\n".join([
        f"{'✅' if ok else '❌'} <b>IBAN {'صح' if ok else 'غلط'}</b>",
        f"الدولة: {code(country)}",
        f"كود البنك: {code(cleaned[4:8])}",
        f"الطول: {code(str(len(cleaned)))}",
        length_note,
        "",
        "ده فحص للصيغة (mod97) بس — مش بيتأكد إن الحساب موجود ولا باسم مين.",
    ])


def t_email(value: str) -> str:
    value = value.strip()
    if "@" not in value:
        raise ValueError("ابعت الإيميل كامل: /email name@example.com")
    if not re.fullmatch(r"[\w.+-]+@[\w-]+(\.[\w-]+)+", value):
        return "❌ الشكل غلط — الإيميل لازم يكون زي name@example.com"
    local, domain = value.rsplit("@", 1)
    domain = domain.lower()
    lines = ["✅ <b>الشكل سليم</b>", "", f"المستخدم: {code(local)}", f"الدومين: {code(domain)}"]
    if domain in EMAIL_TYPOS:
        lines += ["", f"⚠️ غالبًا قصدك {code(EMAIL_TYPOS[domain])} — غلطة شائعة."]
    if domain in DISPOSABLE_DOMAINS:
        lines += ["", "⚠️ ده إيميل مؤقت (disposable) — بيتمسح بعد دقايق."]
    if len(local) > 64:
        lines += ["", "⚠️ الجزء اللي قبل @ أطول من الحد المسموح (٦٤ حرف)."]
    lines += ["", "الفحص ده للشكل بس — الطريقة الوحيدة تتأكد إن الإيميل شغال هي إنك تبعتله رسالة."]
    return "\n".join(lines)


def t_phone(value: str) -> str:
    digits = re.sub(r"[^\d+]", "", value)
    if not digits:
        raise ValueError("ابعت الرقم: /phone 01012345678")
    local = digits
    if digits.startswith("+20"):
        local = "0" + digits[3:]
    elif digits.startswith("0020"):
        local = "0" + digits[4:]
    elif digits.startswith("20") and len(digits) == 12:
        local = "0" + digits[2:]
    if re.fullmatch(r"01[0125]\d{8}", local):
        prefix = local[:3]
        carrier_ar, carrier_en = EG_MOBILE[prefix]
        international = "+20" + local[1:]
        return "\n".join([
            "✅ <b>رقم موبايل مصري صح</b>",
            "",
            f"محلي: {code(local)}",
            f"دولي: {code(international)}",
            f"الشبكة: <b>{carrier_ar}</b> ({carrier_en})",
            "",
            "الفحص للشكل بس — مش بيتأكد إن الرقم شغال ولا مسجل باسم مين.",
        ])
    if re.fullmatch(r"0[2-9]\d{7,8}", local):
        return "\n".join([
            "☎️ <b>رقم أرضي مصري</b>",
            "",
            f"محلي: {code(local)}",
            f"دولي: {code('+20' + local[1:])}",
            "",
            "الأرقام الأرضية بتبدأ بكود محافظة (٢ القاهرة، ٣ الإسكندرية…).",
        ])
    return "\n".join([
        "❌ مش شبه رقم مصري.",
        f"اللي فهمته: {code(digits)}",
        "",
        "المحمول المصري ١١ رقم وبيبدأ بـ 010 أو 011 أو 012 أو 015.",
    ])


def t_nationalid(value: str) -> str:
    digits = re.sub(r"\D", "", value)
    if len(digits) != 14:
        raise ValueError("الرقم القومي المصري ١٤ رقم. ابعت الأرقام بس: /nationalid 30001011234567")
    century = {"2": 1900, "3": 2000}.get(digits[0])
    if not century:
        return "❌ أول رقم لازم يكون ٢ (مواليد ١٩٠٠–١٩٩٩) أو ٣ (مواليد ٢٠٠٠–٢٠٩٩)."
    try:
        year = century + int(digits[1:3])
        month = int(digits[3:5])
        day = int(digits[5:7])
        birth = datetime(year, month, day)
    except ValueError:
        return "❌ تاريخ الميلاد اللي جوه الرقم مش صحيح."
    gov = EG_GOVERNORATES.get(digits[7:9], "غير معروف")
    gender = "ذكر" if int(digits[12]) % 2 else "أنثى"
    age_days = (now_cairo().date() - birth.date()).days
    return "\n".join([
        "✅ <b>شكل الرقم القومي سليم</b>",
        "",
        f"تاريخ الميلاد: <b>{birth.strftime('%Y-%m-%d')}</b>",
        f"السن: {code(str(age_days // 365))} سنة تقريبًا",
        f"محافظة الإصدار: <b>{gov}</b> ({code(digits[7:9])})",
        f"النوع: <b>{gender}</b>",
        "",
        "الرقم القومي مافيهوش رقم تحقق رياضي، فالتأكد الحقيقي بيبقى من مصدر رسمي. وده تحليل للتركيب بس.",
    ])


def t_ip(value: str) -> str:
    value = value.strip()
    try:
        ip = ipaddress.ip_address(value)
    except Exception:
        raise ValueError("ابعت عنوان IP صحيح: /ip 8.8.8.8")
    kind = "داخلي (private)" if ip.is_private else "عام (public)"
    if ip.is_loopback:
        kind = "loopback (الجهاز نفسه)"
    lines = [
        f"<b>🌐 {esc(str(ip))}</b>",
        "",
        f"النوع: {kind}",
        f"الإصدار: IPv{ip.version}",
    ]
    if ip.version == 4:
        lines += [
            f"كعدد: {code(str(int(ip)))}",
            f"بالهكس: {code(hex(int(ip)))}",
            f"القناع الافتراضي: {code(str(ipaddress.ip_network(f'{ip}/24', strict=False).netmask))}",
        ]
    if ip.is_reserved or ip.is_multicast or ip.is_link_local:
        lines += ["", "⚠️ العنوان ده محجوز أو متعدد البث — مش عنوان جهاز عادي."]
    lines += ["", "مفيش أي اتصال بأي خدمة خارجية — التحليل محلي بالكامل."]
    return "\n".join(lines)


def t_mac(value: str) -> str:
    cleaned = re.sub(r"[^0-9A-Fa-f]", "", value)
    if len(cleaned) != 12:
        raise ValueError("عنوان MAC لازم ١٢ رقم هيكس: /mac 00:1A:2B:3C:4D:5E")
    formatted = ":".join(cleaned[i:i + 2] for i in range(0, 12, 2)).upper()
    first = int(cleaned[:2], 16)
    multicast = bool(first & 1)
    local = bool(first & 2)
    return "\n".join([
        f"<b>🔌 {esc(formatted)}</b>",
        "",
        f"النوع: {'متعدد البث (multicast)' if multicast else 'جهاز واحد (unicast)'}",
        f"العنوان: {'محلي مُدار (local)' if local else 'من الشركة المصنّعة (OUI)'}",
        f"بادئة الشركة: {code(formatted[:8])}",
        "",
        "العناوين المحلية المُدارة بتتولد عشوائيًا للخصوصية، مش من الشركة.",
    ])


def t_domain(value: str) -> str:
    host = value.strip().lower()
    host = re.sub(r"^https?://", "", host).split("/")[0].split(":")[0]
    if not host or "." not in host:
        raise ValueError("ابعت دومين: /domain sub.example.com")
    labels = host.split(".")
    tld = labels[-1]
    registrable = ".".join(labels[-2:])
    sub = ".".join(labels[:-2]) or "—"
    ascii_form = host.encode("idna").decode() if any(ord(c) > 127 for c in host) else host
    lines = [
        "<b>🌍 تفكيك الدومين</b>",
        "",
        f"الدومين المسجّل: {code(registrable)}",
        f"الامتداد: {code(tld)}",
        f"النطاقات الفرعية: {code(sub)}",
        f"عدد النطاقات: {code(str(len(labels)))}",
    ]
    if ascii_form != host:
        lines.append(f"بصيغة ASCII: {code(ascii_form)}")
    if tld in SUSPICIOUS_TLDS:
        lines += ["", f"⚠️ الامتداد .{tld} مستخدم كتير في التصيد."]
    if len(labels) > 4:
        lines += ["", "⚠️ نطاقات فرعية كتير — بيلخبط العين على الدومين الحقيقي."]
    return "\n".join(lines)


def t_puny(value: str) -> str:
    text = value.strip().lower()
    if not text:
        raise ValueError("ابعت الدومين: /puny مثال.مصر")
    if text.startswith("xn--") or ".xn--" in text:
        try:
            return f"<b>من punycode</b>\n{code(text.encode('ascii').decode('idna'))}"
        except Exception:
            return "مقدرتش أفك الـpunycode ده."
    try:
        encoded = text.encode("idna").decode()
    except Exception:
        return "الدومين ده مش صالح للتحويل."
    if encoded == text:
        return f"<b>{esc(text)}</b>\nالدومين لاتيني أصلًا — مفيش تحويل."
    return "\n".join([
        "<b>تحويل لـpunycode</b>",
        "",
        f"العربي/الأصلي: {code(text)}",
        f"المشفّر: {code(encoded)}",
        "",
        "أي دومين فيه حروف مش لاتينية بيتحوّل لشكل xn-- ده. لو شفت xn-- في لينك وانت مش متوقع، خد بالك.",
    ])


def t_dns(value: str) -> str:
    import socket
    host = value.strip().lower()
    host = re.sub(r"^https?://", "", host).split("/")[0]
    if not host:
        raise ValueError("ابعت الدومين: /dns example.com")
    try:
        ipaddress.ip_address(host)
        try:
            name = socket.gethostbyaddr(host)[0]
            return f"<b>DNS عكسي</b>\n{code(host)} ← {code(name)}"
        except Exception:
            return f"مفيش اسم DNS عكسي للعنوان {code(host)}."
    except ValueError:
        pass
    try:
        infos = socket.getaddrinfo(host, None)
    except Exception as error:
        return f"مقدرتش أحل الدومين: {esc(str(error))}"
    v4 = sorted({i[4][0] for i in infos if i[0] == socket.AF_INET})
    v6 = sorted({i[4][0] for i in infos if i[0] == socket.AF_INET6})
    lines = [f"<b>🌐 {esc(host)}</b>", ""]
    if v4:
        lines.append("<b>A (IPv4)</b>")
        lines += [code(ip) for ip in v4[:6]]
    if v6:
        lines += ["", "<b>AAAA (IPv6)</b>"]
        lines += [code(ip) for ip in v6[:4]]
    if not v4 and not v6:
        lines.append("مفيش عناوين.")
    return "\n".join(lines)


def is_safe_url(url: str) -> tuple[bool, str]:
    """بترفض العناوين الداخلية عشان البوت مايتستخدمش للوصول لشبكة السيرفر."""
    import socket
    try:
        parsed = urllib.parse.urlsplit(url if "://" in url else "http://" + url)
    except Exception:
        return False, "اللينك مش مفهوم."
    host = parsed.hostname
    if not host:
        return False, "مفيش دومين في اللينك."
    if parsed.scheme not in ("http", "https"):
        return False, "مسموح http و https بس."
    try:
        infos = socket.getaddrinfo(host, None)
        for info in infos:
            ip = ipaddress.ip_address(info[4][0])
            if ip.is_private or ip.is_loopback or ip.is_link_local or ip.is_reserved:
                return False, "العنوان ده داخلي — البوت مش بيلمس شبكات داخلية."
    except Exception:
        return False, "مقدرتش أحل الدومين."
    return True, ""


SECURITY_HEADERS = [
    ("strict-transport-security", "HSTS — بيجبر المتصفح على https"),
    ("content-security-policy", "CSP — بيمنع حقن سكربتات"),
    ("x-frame-options", "بيمنع تضمين الموقع في iframe (clickjacking)"),
    ("x-content-type-options", "بيمنع تخمين نوع الملف"),
    ("referrer-policy", "بيحدد إيه اللي بيتبعت عن مصدر الزيارة"),
    ("permissions-policy", "بيتحكم في الكاميرا والموقع والمايك"),
]


def t_headers(value: str) -> str:
    url = value.strip()
    if not url:
        raise ValueError("ابعت اللينك: /headers example.com")
    ok, why = is_safe_url(url)
    if not ok:
        return f"⚠️ {esc(why)}"
    target = url if "://" in url else "https://" + url
    request = urllib.request.Request(target, method="GET", headers={"User-Agent": "Mozilla/5.0 cyber-tools-bot"})
    try:
        with urllib.request.urlopen(request, timeout=12) as response:
            status = response.status
            headers = {k.lower(): v for k, v in response.headers.items()}
    except urllib.error.HTTPError as error:
        status = error.code
        headers = {k.lower(): v for k, v in error.headers.items()}
    except Exception as error:
        return f"مقدرتش أوصل للموقع: {esc(str(error))}"

    lines = [f"<b>🔎 فحص هيدرات {esc(urllib.parse.urlsplit(target).hostname)}</b>", ""]
    lines.append(f"الحالة: {code(str(status))} — {HTTP_STATUS.get(status, '')}")
    server = headers.get("server")
    if server:
        lines.append(f"السيرفر: {code(server[:60])}")
    lines += ["", "<b>هيدرات الحماية:</b>"]
    missing = 0
    for key, note in SECURITY_HEADERS:
        if key in headers:
            lines.append(f"✅ {esc(key)}")
        else:
            missing += 1
            lines.append(f"❌ {esc(key)} — {esc(note)}")
    lines += ["", f"ناقص: <b>{missing}</b> من {len(SECURITY_HEADERS)}"]
    if missing >= 4:
        lines.append("الموقع ده مش مضبوط أمنيًا كويس، بس ده مش دليل إنه خطر — مواقع كتير قديمة كده.")
    return "\n".join(lines)


def t_now(_: str = "") -> str:
    moment = now_cairo()
    utc = datetime.now(timezone.utc)
    return "\n".join([
        "<b>⏱ الوقت دلوقتي</b>",
        "",
        f"القاهرة: {code(moment.strftime('%Y-%m-%d %H:%M:%S'))}",
        f"UTC: {code(utc.strftime('%Y-%m-%d %H:%M:%S'))}",
        f"Unix: {code(str(int(moment.timestamp())))}",
        f"اليوم: {code(moment.strftime('%A'))}",
        f"الأسبوع رقم: {code(str(moment.isocalendar()[1]))}",
    ])


def _cron_field(field: str, low: int, high: int) -> set[int] | None:
    values: set[int] = set()
    for part in field.split(","):
        part = part.strip()
        step = 1
        if "/" in part:
            part, step_text = part.split("/", 1)
            if not step_text.isdigit():
                return None
            step = int(step_text)
        if part in ("*", ""):
            start, end = low, high
        elif "-" in part:
            a, b = part.split("-", 1)
            if not (a.isdigit() and b.isdigit()):
                return None
            start, end = int(a), int(b)
        elif part.isdigit():
            start = end = int(part)
        else:
            return None
        if start < low or end > high or start > end:
            return None
        values.update(range(start, end + 1, step))
    return values or None


def t_cron(expr: str) -> str:
    expr = (expr or "").strip()
    if not expr:
        raise ValueError("ابعت التعبير: /cron */15 * * * *")
    fields = expr.split()
    if len(fields) != 5:
        return "تعبير cron لازم ٥ خانات: دقيقة ساعة يوم-الشهر شهر يوم-الأسبوع\nمثال: <code>*/15 * * * *</code>"
    minutes = _cron_field(fields[0], 0, 59)
    hours = _cron_field(fields[1], 0, 23)
    days = _cron_field(fields[2], 1, 31)
    months = _cron_field(fields[3], 1, 12)
    weekdays = _cron_field(fields[4].replace("7", "0"), 0, 6)
    if None in (minutes, hours, days, months, weekdays):
        return "التعبير فيه خانة مش مفهومة. الأرقام المسموحة: دقيقة 0-59، ساعة 0-23، يوم 1-31، شهر 1-12، أسبوع 0-6."

    now = now_cairo().replace(second=0, microsecond=0) + timedelta(minutes=1)
    runs = []
    for _ in range(60 * 24 * 400):
        if (now.minute in minutes and now.hour in hours and now.month in months
                and now.day in days and (now.weekday() + 1) % 7 in weekdays):
            runs.append(now)
            if len(runs) >= 5:
                break
        now += timedelta(minutes=1)
    if not runs:
        return "التعبير ده مش بيشتغل أبدًا (مفيش وقت مطابق في السنة الجاية)."
    lines = ["<b>⏰ شرح cron</b>", "", f"<code>{esc(expr)}</code>", ""]
    labels = ["الدقايق", "الساعات", "أيام الشهر", "الشهور", "أيام الأسبوع"]
    for label, field in zip(labels, fields):
        lines.append(f"{label}: {code(field)}")
    lines += ["", "<b>أقرب ٥ تشغيلات (بتوقيت القاهرة):</b>"]
    lines += [f"• {code(run.strftime('%Y-%m-%d %H:%M'))} ({run.strftime('%A')})" for run in runs]
    return "\n".join(lines)


def t_json(arg: str) -> str:
    text = (arg or "").strip()
    if not text:
        raise ValueError("الصق الـJSON: /json {\"a\":1}")
    try:
        data = json.loads(text)
    except json.JSONDecodeError as error:
        return "\n".join([
            "❌ <b>JSON غير صالح</b>",
            f"الخطأ في السطر {error.lineno}، العمود {error.colno}: {esc(error.msg)}",
        ])
    pretty = json.dumps(data, ensure_ascii=False, indent=2)
    kind = type(data).__name__
    size = len(json.dumps(data, ensure_ascii=False))
    return "\n".join([
        "✅ <b>JSON صالح</b>",
        f"النوع: {code(kind)} · الحجم: {code(str(size))} حرف",
        "",
        code(pretty[:1800]),
    ])


def t_extract(text: str) -> str:
    text = (text or "").strip()
    if not text:
        raise ValueError("الصق النص: /extract نص فيه لينكات وأرقام")
    urls = re.findall(r"https?://[^\s<>\"']+", text)
    emails = re.findall(r"[\w.+-]+@[\w-]+\.[\w.]{2,}", text)
    phones = re.findall(r"(?<![\d+])(?:\+?20|0)?1[0125]\d{8}(?!\d)", text)
    ips = re.findall(r"\b(?:\d{1,3}\.){3}\d{1,3}\b", text)
    hashes = re.findall(r"\b[a-f0-9]{32,128}\b", text, re.IGNORECASE)
    lines = ["<b>🧲 اللي طلع من النص</b>", ""]
    found = False
    for label, items in (("لينكات", urls), ("إيميلات", emails), ("موبايلات", phones),
                         ("عناوين IP", ips), ("بصمات", hashes)):
        if items:
            found = True
            unique = list(dict.fromkeys(items))[:6]
            lines.append(f"<b>{label}</b> ({len(items)})")
            lines += [code(item[:90]) for item in unique]
            lines.append("")
    if not found:
        lines.append("مفيش حاجة من دول في النص.")
    return "\n".join(lines).strip()


def t_count(text: str) -> str:
    text = (text or "")
    if not text.strip():
        raise ValueError("ابعت النص: /count نص")
    words = len(re.findall(r"\S+", text))
    lines_count = text.count("\n") + 1
    sentences = len([s for s in re.split(r"[.!?؟\n]+", text) if s.strip()])
    chars = len(text)
    reading = max(1, round(words / 200 * 60))
    return "\n".join([
        "<b>🔢 عدّ النص</b>",
        "",
        f"الحروف: {code(f'{chars:,}')}",
        f"الكلمات: {code(f'{words:,}')}",
        f"السطور: {code(str(lines_count))}",
        f"الجمل: {code(str(sentences))}",
        f"وقت القراءة التقريبي: <b>{reading} ثانية</b>",
    ])


def t_slug(text: str) -> str:
    text = (text or "").strip()
    if not text:
        raise ValueError("ابعت النص: /slug اسم المقال")
    value = re.sub(r"[^\w\u0600-\u06FF\s-]", "", text, flags=re.UNICODE)
    value = re.sub(r"[\s_]+", "-", value.strip())
    value = re.sub(r"-{2,}", "-", value).strip("-").lower()
    return "\n".join([
        "<b>🔗 Slug جاهز للرابط</b>",
        "",
        code(value or "—"),
        "",
        "بيشيل الرموز والمسافات ويسيب حروف عربي وإنجليزي وأرقام وشرطات.",
    ])


def t_sort(text: str) -> str:
    rows = [line.strip() for line in (text or "").splitlines() if line.strip()]
    if not rows:
        raise ValueError("ابعت سطور: /sort تفاح\nموز\nتفاح")
    unique = sorted(dict.fromkeys(rows))
    return "\n".join([
        f"<b>📋 اتصلّحت القايمة</b> — {len(rows)} سطر، بعد إزالة المكرر والترتيب: {len(unique)}",
        "",
        code("\n".join(unique[:80])),
    ])


def t_entropy(text: str) -> str:
    text = (text or "")
    if not text:
        raise ValueError("ابعت النص: /entropy نص")
    counts: dict[str, int] = {}
    for char in text:
        counts[char] = counts.get(char, 0) + 1
    total = len(text)
    entropy = -sum((n / total) * math.log2(n / total) for n in counts.values())
    bits = entropy * total
    if entropy < 2:
        verdict = "منخفضة — النص متكرر ومتوقع"
    elif entropy < 3.5:
        verdict = "متوسطة"
    elif entropy < 4.5:
        verdict = "عالية — نص متنوع"
    else:
        verdict = "عالية جدًا — أقرب لعشوائي أو مشفّر"
    return "\n".join([
        "<b>🎚 عشوائية النص (Shannon)</b>",
        "",
        f"الإنتروبيا: <b>{entropy:.2f}</b> بت/حرف",
        f"إجمالي: {code(f'{bits:.0f}')} بت",
        f"حروف مختلفة: {code(str(len(counts)))} من {code(str(total))}",
        "",
        f"التقييم: {verdict}",
    ])


def t_unixperm(value: str) -> str:
    value = (value or "").strip()
    if not value:
        raise ValueError("ابعت الصلاحيات: /unixperm 755  أو  /unixperm rwxr-xr-x")
    if re.fullmatch(r"[0-7]{3,4}", value):
        octal = value[-3:]
        symbols = ""
        for digit in octal:
            number = int(digit)
            symbols += ("r" if number & 4 else "-") + ("w" if number & 2 else "-") + ("x" if number & 1 else "-")
        special = ""
        if len(value) == 4 and value[0] != "0":
            bits = int(value[0])
            special = ("setuid " if bits & 4 else "") + ("setgid " if bits & 2 else "") + ("sticky " if bits & 1 else "")
        return "\n".join([
            f"<b>🔐 {code(value)} ← {code(symbols)}</b>",
            "",
            f"المالك: {code(symbols[0:3])}",
            f"الجروب: {code(symbols[3:6])}",
            f"الباقي: {code(symbols[6:9])}",
            (f"بتات خاصة: {esc(special.strip())}" if special.strip() else ""),
            "",
            "٧ = قراية وكتابة وتنفيذ · ٥ = قراية وتنفيذ · ٤ = قراية بس",
        ]).strip()
    if re.fullmatch(r"[rwxst-]{9}", value):
        octal = ""
        for index in range(0, 9, 3):
            chunk = value[index:index + 3]
            number = (4 if chunk[0] == "r" else 0) + (2 if chunk[1] == "w" else 0) + (1 if chunk[2] == "x" else 0)
            octal += str(number)
        return f"<b>{code(value)} ← {code(octal)}</b>"
    raise ValueError("اكتب 755 أو rwxr-xr-x")


def t_httpstatus(value: str) -> str:
    value = (value or "").strip()
    if not value:
        lines = ["<b>🚦 أكواد HTTP المهمة</b>", ""]
        for code_value in (200, 301, 400, 401, 403, 404, 429, 500, 502, 503):
            lines.append(f"{code(str(code_value))} {esc(HTTP_STATUS.get(code_value, ''))}")
        lines += ["", "لتفاصيل كود: /httpstatus 404"]
        return "\n".join(lines)
    if not value.isdigit():
        raise ValueError("ابعت رقم الكود: /httpstatus 404")
    code_value = int(value)
    note = HTTP_STATUS.get(code_value)
    if not note:
        group = "معلومة (1xx)" if code_value < 200 else "نجاح (2xx)" if code_value < 300 else \
            "تحويل (3xx)" if code_value < 400 else "خطأ من العميل (4xx)" if code_value < 500 else "خطأ في السيرفر (5xx)"
        return f"<b>{code_value}</b> — {group}"
    return f"<b>{code_value}</b> — {esc(note)}"


def t_mime(value: str) -> str:
    value = (value or "").strip().lower()
    if not value:
        raise ValueError("ابعت الامتداد أو النوع: /mime pdf")
    value = value.lstrip(".")
    if "/" in value:
        matches = [ext for ext, mime in MIME_TYPES.items() if mime == value]
        if matches:
            return f"<b>{esc(value)}</b>\nالامتدادات: {code('، '.join(matches))}"
        return "النوع ده مش في القايمة."
    if value in MIME_TYPES:
        return f"<b>.{esc(value)}</b>\n{code(MIME_TYPES[value])}"
    return "الامتداد ده مش في القايمة. جرّب زي: pdf · png · docx · apk"


def run_extra(name: str, arg: str) -> str:
    arg = (arg or "").strip()
    table = {
        "weaklist": t_weaklist, "md5": t_md5, "sha256": t_sha256, "hmac": t_hmac,
        "base32": t_base32, "base58": t_base58, "binary": t_binary, "iban": t_iban,
        "email": t_email, "phone": t_phone, "nationalid": t_nationalid, "ip": t_ip,
        "mac": t_mac, "domain": t_domain, "puny": t_puny, "dns": t_dns,
        "headers": t_headers, "now": t_now, "cron": t_cron, "json": t_json,
        "extract": t_extract, "count": t_count, "slug": t_slug, "sort": t_sort,
        "entropy": t_entropy, "unixperm": t_unixperm, "httpstatus": t_httpstatus,
        "mime": t_mime,
    }
    if name in table:
        return table[name](arg)
    third = globals().get("EXTRA_TOOL_TABLE") or {}
    if name in third:
        return third[name](arg)
    raise ValueError("الأداة دي مش معروفة.")


TOOL_INFO.update({
    "weaklist": {"title": "كاشف باسوردات ضعيفة", "prompt": "ابعت القايمة، كل باسورد في سطر.", "usage": "/weaklist قايمة"},
    "md5": {"title": "MD5", "prompt": "ابعت النص.", "usage": "/md5 نص"},
    "sha256": {"title": "SHA-256", "prompt": "ابعت النص.", "usage": "/sha256 نص"},
    "hmac": {"title": "HMAC", "prompt": "الصيغة: المفتاح وبعده النص.", "usage": "/hmac مفتاح نص"},
    "base32": {"title": "Base32", "prompt": "ابعت النص أو السر.", "usage": "/base32 نص"},
    "base58": {"title": "Base58", "prompt": "ابعت النص.", "usage": "/base58 نص"},
    "binary": {"title": "ثنائي", "prompt": "ابعت نص أو بايتات.", "usage": "/binary hi"},
    "iban": {"title": "فحص IBAN", "prompt": "ابعت رقم الـIBAN.", "usage": "/iban EG38..."},
    "email": {"title": "فحص إيميل", "prompt": "ابعت الإيميل.", "usage": "/email name@site.com"},
    "phone": {"title": "فحص رقم", "prompt": "ابعت الرقم.", "usage": "/phone 01012345678"},
    "nationalid": {"title": "الرقم القومي", "prompt": "ابعت الـ١٤ رقم.", "usage": "/nationalid 30001011234567"},
    "ip": {"title": "معلومات IP", "prompt": "ابعت عنوان IP.", "usage": "/ip 8.8.8.8"},
    "mac": {"title": "فحص MAC", "prompt": "ابعت عنوان MAC.", "usage": "/mac 00:1A:2B:3C:4D:5E"},
    "domain": {"title": "تفكيك دومين", "prompt": "ابعت الدومين.", "usage": "/domain sub.site.com"},
    "puny": {"title": "punycode", "prompt": "ابعت الدومين.", "usage": "/puny مثال.مصر"},
    "dns": {"title": "استعلام DNS", "prompt": "ابعت الدومين.", "usage": "/dns example.com"},
    "headers": {"title": "فحص هيدرات موقع", "prompt": "ابعت اللينك.", "usage": "/headers example.com"},
    "now": {"title": "الوقت الآن", "prompt": "", "usage": "/now"},
    "cron": {"title": "شرح cron", "prompt": "ابعت التعبير.", "usage": "/cron */15 * * * *"},
    "json": {"title": "تنسيق JSON", "prompt": "الصق الـJSON.", "usage": "/json {...}"},
    "extract": {"title": "استخراج بيانات", "prompt": "الصق النص.", "usage": "/extract نص"},
    "count": {"title": "عدّ نص", "prompt": "ابعت النص.", "usage": "/count نص"},
    "slug": {"title": "Slug", "prompt": "ابعت العنوان.", "usage": "/slug اسم المقال"},
    "sort": {"title": "ترتيب قايمة", "prompt": "ابعت السطور.", "usage": "/sort سطر\nسطر"},
    "entropy": {"title": "عشوائية النص", "prompt": "ابعت النص.", "usage": "/entropy نص"},
    "unixperm": {"title": "صلاحيات لينكس", "prompt": "ابعت 755 أو rwxr-xr-x.", "usage": "/unixperm 755"},
    "httpstatus": {"title": "أكواد HTTP", "prompt": "ابعت رقم الكود.", "usage": "/httpstatus 404"},
    "mime": {"title": "أنواع الملفات", "prompt": "ابعت الامتداد.", "usage": "/mime pdf"},
})

CATEGORIES["pw"][1].append(("weaklist", "كاشف باسوردات ضعيفة"))
CATEGORIES["crypto"][1].extend([
    ("md5", "MD5"), ("sha256", "SHA-256"), ("hmac", "HMAC"),
    ("base32", "Base32"), ("base58", "Base58"), ("binary", "ثنائي"),
])
CATEGORIES["check"][1].extend([
    ("email", "فحص إيميل"), ("phone", "فحص رقم"), ("iban", "فحص IBAN"),
    ("nationalid", "الرقم القومي"), ("extract", "استخراج بيانات"),
])
CATEGORIES["net"][1].extend([
    ("ip", "معلومات IP"), ("mac", "فحص MAC"), ("domain", "تفكيك دومين"),
    ("puny", "punycode"), ("dns", "استعلام DNS"), ("headers", "فحص هيدرات موقع"),
])
CATEGORIES["text"] = ("✍️ نصوص وبيانات", [
    ("json", "تنسيق JSON"), ("count", "عدّ نص"), ("slug", "Slug"),
    ("sort", "ترتيب قايمة"), ("entropy", "عشوائية النص"),
    ("unixperm", "صلاحيات لينكس"), ("httpstatus", "أكواد HTTP"), ("mime", "أنواع الملفات"),
    ("cron", "شرح cron"), ("now", "الوقت الآن"),
])


# ---------------------------------------------------------------------------
# ١١) البروفايل + تنظيم الجروبات + مفتاح تشغيل/إيقاف البوت
# ---------------------------------------------------------------------------

RULES: dict[int, str] = {}
GOODBYE: dict[int, str] = {}
BOT_OFF: set[int] = set()
WARN_LIMIT_BY_CHAT: dict[int, int] = {}


def warn_limit(chat_id: int) -> int:
    return WARN_LIMIT_BY_CHAT.get(chat_id, WARN_LIMIT)


async def cmd_me(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    user = update.effective_user
    if user is None:
        return
    lines = [
        "<b>👤 ملفك الشخصي</b>",
        "",
        f"الاسم: {esc(user.first_name or '')} {esc(user.last_name or '')}".strip(),
    ]
    if user.username:
        lines.append(f"اليوزرنيم: @{esc(user.username)}")
    lines.append(f"ID: {code(str(user.id))}")
    lines.append(f"بوت؟ {'آه' if user.is_bot else 'لأ'}")
    if user.language_code:
        lines.append(f"لغة التليفون: {esc(user.language_code)}")
    premium = getattr(user, "is_premium", None)
    if premium is not None:
        lines.append(f"بريميوم: {'آه' if premium else 'لأ'}")
    try:
        photos = await context.bot.get_user_profile_photos(user.id, limit=1)
        lines.append(f"صور البروفايل: {code(str(photos.total_count))}")
    except Exception:
        pass
    lines += [
        "",
        "<i>ده كل اللي تيليجرام بيديه للبوت. مفيش رقم تليفون ولا رسايل ولا إيميل.</i>",
    ]
    await deliver(update, "\n".join(lines))


async def cmd_bot_switch(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    """/قفل و/فتح — إيقاف البوت في الجروب ده بس، للأدمنية."""
    message = update.effective_message
    chat = update.effective_chat
    if message is None or chat is None:
        return
    if not is_group(update):
        await message.reply_text("الأمر ده للجروبات بس.", parse_mode=ParseMode.HTML)
        return
    if not await require_group_admin(update, context):
        return
    text = (message.text or "").strip()
    command = text.split()[0].split("@")[0]
    off = command in ("/قفل", "/lockbot", "/botoff")
    if off:
        BOT_OFF.add(chat.id)
        await message.reply_text(
            "🔒 <b>البوت اتقفل في الجروب ده.</b>\n"
            "مش هيرد على أي أمر غير /فتح. الأدوات لسه شغالة في الخاص عادي.",
            parse_mode=ParseMode.HTML,
        )
    else:
        BOT_OFF.discard(chat.id)
        await message.reply_text(
            "🔓 <b>البوت رجع شغال في الجروب ده.</b>\nاكتب /admin تشوف الأوامر.",
            parse_mode=ParseMode.HTML,
        )


async def quiet_guard(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    """لو البوت مقفول في الجروب، مفيش رد غير على /فتح."""
    chat = update.effective_chat
    if chat is None or chat.id not in BOT_OFF:
        return
    message = update.effective_message
    text = (message.text or "") if message is not None else ""
    if text.startswith(("/فتح", "/unlockbot", "/boton")):
        return
    raise ApplicationHandlerStop


async def cmd_unpin(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    if not await require_group_admin(update, context):
        return
    message = update.effective_message
    try:
        if message.reply_to_message is not None:
            await context.bot.unpin_chat_message(update.effective_chat.id, message.reply_to_message.message_id)
        else:
            await context.bot.unpin_chat_message(update.effective_chat.id)
    except Exception as error:
        await message.reply_text(f"مقدرتش أفك التثبيت: {error}")
        return
    await message.reply_text("📌 اتفك التثبيت.")


async def cmd_admins(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    if not is_group(update):
        await update.effective_message.reply_text("الأمر ده للجروبات بس.")
        return
    try:
        admins = await context.bot.get_chat_administrators(update.effective_chat.id)
    except Exception as error:
        await update.effective_message.reply_text(f"مقدرتش أجيب الأدمنية: {error}")
        return
    lines = [f"<b>👑 أدمنية الجروب ({len(admins)})</b>", ""]
    for member in admins:
        user = member.user
        title = "مالك" if member.status == ChatMemberStatus.OWNER else "أدمن"
        custom = f" — {esc(member.custom_title)}" if getattr(member, "custom_title", None) else ""
        lines.append(f"• {mention_html(user.id, user.first_name or str(user.id))} ({title}){custom}")
    lines += ["", "<i>تيليجرام بيدي قايمة الأدمنية بس — مش قايمة الأعضاء.</i>"]
    await update.effective_message.reply_text("\n".join(lines), parse_mode=ParseMode.HTML)


async def cmd_chatinfo(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    if not is_group(update):
        await update.effective_message.reply_text("الأمر ده للجروبات بس.")
        return
    chat = update.effective_chat
    try:
        full = await context.bot.get_chat(chat.id)
        count = await context.bot.get_chat_member_count(chat.id)
    except Exception as error:
        await update.effective_message.reply_text(f"مقدرتش أجيب المعلومات: {error}")
        return
    lines = [
        "<b>ℹ️ معلومات الجروب</b>",
        "",
        f"الاسم: {esc(full.title or '—')}",
        f"ID: {code(str(full.id))}",
        f"النوع: {esc(str(full.type))}",
        f"الأعضاء: {code(f'{count:,}')}",
        f"البوت مقفول هنا؟ {'آه 🔒' if chat.id in BOT_OFF else 'لأ 🔓'}",
        f"حد التحذيرات: {code(str(warn_limit(chat.id)))}",
    ]
    if full.description:
        lines += ["", f"<b>الوصف:</b>\n{esc(full.description[:300])}"]
    if full.invite_link:
        lines += ["", f"لينك الدعوة: {esc(full.invite_link)}"]
    await update.effective_message.reply_text("\n".join(lines), parse_mode=ParseMode.HTML,
                                             link_preview_options=None)


async def cmd_setrules(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    if not await require_group_admin(update, context):
        return
    chat = update.effective_chat
    text = " ".join(context.args or []).strip()
    if not text:
        await update.effective_message.reply_text(
            "اكتب القواعد بعد الأمر، مثال:\n<code>/setrules ١) احترم الجميع\n٢) ممنوع الإعلانات</code>",
            parse_mode=ParseMode.HTML,
        )
        return
    RULES[chat.id] = text.replace("\n", "\n")
    await update.effective_message.reply_text("✅ اتحفظت القواعد. أي حد يكتب /rules هيشوفها.")


async def cmd_rules(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    chat = update.effective_chat
    rules = RULES.get(chat.id)
    if not rules:
        await update.effective_message.reply_text("مفيش قواعد متسجلة. الأدمن يكتب /setrules")
        return
    await update.effective_message.reply_text(f"<b>📋 قواعد الجروب</b>\n\n{esc(rules)}",
                                             parse_mode=ParseMode.HTML)


async def cmd_setgoodbye(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    if not await require_group_admin(update, context):
        return
    chat = update.effective_chat
    text = " ".join(context.args or []).strip()
    if not text:
        await update.effective_message.reply_text(
            "اكتب رسالة الوداع، مثال:\n<code>/setgoodbye باي {name} 👋</code>\nللإيقاف: <code>/setgoodbye off</code>",
            parse_mode=ParseMode.HTML,
        )
        return
    if text.lower() == "off":
        GOODBYE.pop(chat.id, None)
        await update.effective_message.reply_text("⏸ رسالة الوداع اتوقفت.")
        return
    GOODBYE[chat.id] = text
    await update.effective_message.reply_text("✅ اتحفظت رسالة الوداع.")


async def cmd_goodbye(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    if not await require_group_admin(update, context):
        return
    chat = update.effective_chat
    text = GOODBYE.get(chat.id)
    await update.effective_message.reply_text(
        f"رسالة الوداع: {'مفيش' if not text else esc(text)}",
        parse_mode=ParseMode.HTML,
    )


async def cmd_mywarns(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    chat = update.effective_chat
    user = update.effective_user
    if chat is None or user is None:
        return
    count = WARNS.get((chat.id, user.id), 0)
    await update.effective_message.reply_text(
        f"تحذيراتك: <b>{count}/{warn_limit(chat.id)}</b>",
        parse_mode=ParseMode.HTML,
    )


async def cmd_warnlimit(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    if not await require_group_admin(update, context):
        return
    chat = update.effective_chat
    value = (context.args[0] if context.args else "").strip()
    if not value.isdigit() or not (2 <= int(value) <= 10):
        await update.effective_message.reply_text(
            f"حد التحذيرات الحالي: <b>{warn_limit(chat.id)}</b>\nللتغيير: /warnlimit 5 (من ٢ لـ١٠)",
            parse_mode=ParseMode.HTML,
        )
        return
    WARN_LIMIT_BY_CHAT[chat.id] = int(value)
    await update.effective_message.reply_text(f"✅ حد التحذيرات بقى {value}.")


async def cmd_invitelink(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    if not await require_group_admin(update, context):
        return
    try:
        link = await context.bot.export_chat_invite_link(update.effective_chat.id)
    except Exception as error:
        await update.effective_message.reply_text(f"مقدرتش أعمل لينك: {error}")
        return
    await update.effective_message.reply_text(
        f"🔗 لينك الدعوة:\n{esc(link)}\n\n<i>أي حد عنده اللينك ده يقدر يدخل. لما تعمله revoke بيتلغي.</i>",
        parse_mode=ParseMode.HTML,
    )


async def cmd_settitle(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    if not await require_group_admin(update, context):
        return
    title = " ".join(context.args or []).strip()
    if not title:
        await update.effective_message.reply_text("اكتب الاسم الجديد: /settitle اسم الجروب")
        return
    try:
        await context.bot.set_chat_title(update.effective_chat.id, title[:128])
    except Exception as error:
        await update.effective_message.reply_text(f"مقدرتش أغيّر الاسم: {error}")
        return
    await update.effective_message.reply_text("✅ اتغيّر اسم الجروب.")


async def cmd_setdesc(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    if not await require_group_admin(update, context):
        return
    desc = " ".join(context.args or []).strip()
    if not desc:
        await update.effective_message.reply_text("اكتب الوصف: /setdesc وصف الجروب")
        return
    try:
        await context.bot.set_chat_description(update.effective_chat.id, desc[:255])
    except Exception as error:
        await update.effective_message.reply_text(f"مقدرتش أغيّر الوصف: {error}")
        return
    await update.effective_message.reply_text("✅ اتغيّر وصف الجروب.")


async def cmd_silence(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    if not await require_group_admin(update, context):
        return
    try:
        await context.bot.set_chat_permissions(update.effective_chat.id, ChatPermissions(can_send_messages=False))
    except Exception as error:
        await update.effective_message.reply_text(f"مقدرتش أكتم الجروب: {error}")
        return
    await update.effective_message.reply_text(
        "🔇 <b>الجروب اتكتم بالكامل</b> — مفيش حد يقدر يكتب غير الأدمنية.\nللفك: /unsilence",
        parse_mode=ParseMode.HTML,
    )


async def cmd_unsilence(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    if not await require_group_admin(update, context):
        return
    try:
        await context.bot.set_chat_permissions(update.effective_chat.id, ChatPermissions.all_permissions())
    except Exception as error:
        await update.effective_message.reply_text(f"مقدرتش أفك الكتم: {error}")
        return
    await update.effective_message.reply_text("🔊 <b>الجروب رجع يكتب عادي.</b>", parse_mode=ParseMode.HTML)


PROMOTE_PERMISSIONS = dict(
    can_delete_messages=True,
    can_restrict_members=True,
    can_pin_messages=True,
    can_invite_users=True,
)


async def cmd_promote(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    if not await require_group_admin(update, context):
        return
    chat = update.effective_chat
    target, name = await resolve_target(update, context)
    if target is None:
        await update.effective_message.reply_text("رد على رسالة العضو، أو اكتب الـID: /promote 123456789")
        return
    try:
        await context.bot.promote_chat_member(chat.id, target, **PROMOTE_PERMISSIONS)
    except Exception as error:
        await update.effective_message.reply_text(f"مقدرتش أرفعه: {error}")
        return
    await update.effective_message.reply_text(
        f"👑 {esc(name) or code(str(target))} بقى أدمن بصلاحيات: حذف، تقييد، تثبيت، دعوة.",
        parse_mode=ParseMode.HTML,
    )


async def cmd_demote(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    if not await require_group_admin(update, context):
        return
    chat = update.effective_chat
    target, name = await resolve_target(update, context)
    if target is None:
        await update.effective_message.reply_text("رد على رسالة العضو، أو اكتب الـID: /demote 123456789")
        return
    try:
        await context.bot.promote_chat_member(
            chat.id, target,
            can_delete_messages=False, can_restrict_members=False,
            can_pin_messages=False, can_invite_users=False,
            can_change_info=False, can_promote_members=False, can_manage_video_chats=False,
        )
    except Exception as error:
        await update.effective_message.reply_text(f"مقدرتش أشيله من الأدمنية: {error}")
        return
    await update.effective_message.reply_text(
        f"⬇️ {esc(name) or code(str(target))} بقى عضو عادي.",
        parse_mode=ParseMode.HTML,
    )


async def on_left_members(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    message = update.effective_message
    chat = update.effective_chat
    if message is None or chat is None or message.left_chat_member is None:
        return
    if chat.id in BOT_OFF:
        return
    template = GOODBYE.get(chat.id)
    if not template:
        return
    member = message.left_chat_member
    if member.is_bot:
        return
    text = template.replace("{name}", member.first_name or "يا صديقي").replace("{group}", chat.title or "الجروب")
    try:
        await message.reply_text(text, parse_mode=ParseMode.HTML)
    except Exception:
        await message.reply_text(text)


async def cmd_cmd_me_callback(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    await cmd_me(update, context)


EXTRA_HANDLERS = [
    ("me", cmd_me),
    ("profile", cmd_whois),
    ("قفل", cmd_bot_switch),
    ("فتح", cmd_bot_switch),
    ("lockbot", cmd_bot_switch),
    ("unlockbot", cmd_bot_switch),
    ("unpin", cmd_unpin),
    ("admins", cmd_admins),
    ("staff", cmd_admins),
    ("chatinfo", cmd_chatinfo),
    ("setrules", cmd_setrules),
    ("rules", cmd_rules),
    ("setgoodbye", cmd_setgoodbye),
    ("goodbye", cmd_goodbye),
    ("mywarns", cmd_mywarns),
    ("warnlimit", cmd_warnlimit),
    ("invitelink", cmd_invitelink),
    ("settitle", cmd_settitle),
    ("setdesc", cmd_setdesc),
    ("silence", cmd_silence),
    ("unsilence", cmd_unsilence),
    ("promote", cmd_promote),
    ("demote", cmd_demote),
]




# ---------------------------------------------------------------------------
# ١٢) الدفعة التالتة من الأدوات
# ---------------------------------------------------------------------------

def t_cipher(arg: str) -> str:
    """قيصر: /قيصر 3 نص  أو  /قيصر -3 نص  أو  /قيصر نص"""
    parts = arg.split(maxsplit=1)
    shift = 3
    text = arg
    if parts and re.fullmatch(r"-?\d{1,2}", parts[0]) and len(parts) > 1:
        shift = int(parts[0]) % 26
        text = parts[1]
    if not text.strip():
        raise ValueError("الصيغة: /قايسر 3 نص")
    out = []
    for char in text:
        if char.isalpha() and char.isascii():
            base = ord("A") if char.isupper() else ord("a")
            out.append(chr((ord(char) - base + shift) % 26 + base))
        else:
            out.append(char)
    return "\n".join([
        f"<b>🏛 تشفير قيصر (إزاحة {shift})</b>",
        "",
        code("".join(out)),
        "",
        "للفك استخدم نفس الأمر بإزاحة سالبة: /قايسر -3 النص",
        "<i>تشفير تعليمي قديم — مكسور في ثانية بتحليل التكرار. متستخدموش لحماية حقيقية.</i>",
    ])


def t_rot13(arg: str) -> str:
    if not arg.strip():
        raise ValueError("ابعت النص: /روت13 نص")
    import codecs
    return f"<b>🔄 ROT13</b>\n{code(codecs.encode(arg, 'rot13'))}"


def t_atbash(arg: str) -> str:
    if not arg.strip():
        raise ValueError("ابعت النص: /اتباش نص")
    out = []
    for char in arg:
        if char.isalpha() and char.isascii():
            base = ord("A") if char.isupper() else ord("a")
            out.append(chr(base + 25 - (ord(char) - base)))
        else:
            out.append(char)
    return f"<b>🔁 Atbash</b>\n{code(''.join(out))}"


MORSE = {
    "a": ".-", "b": "-...", "c": "-.-.", "d": "-..", "e": ".", "f": "..-.",
    "g": "--.", "h": "....", "i": "..", "j": ".---", "k": "-.-", "l": ".-..",
    "m": "--", "n": "-.", "o": "---", "p": ".--.", "q": "--.-", "r": ".-.",
    "s": "...", "t": "-", "u": "..-", "v": "...-", "w": ".--", "x": "-..-",
    "y": "-.--", "z": "--..", "0": "-----", "1": ".----", "2": "..---",
    "3": "...--", "4": "....-", "5": ".....", "6": "-....", "7": "--...",
    "8": "---..", "9": "----.",
}


def t_morse(arg: str) -> str:
    text = arg.strip()
    if not text:
        raise ValueError("ابعت النص: /مورس hello")
    if set(text) <= {".", "-", " ", "/"}:
        reverse = {v: k for k, v in MORSE.items()}
        words = text.split("/")
        decoded = []
        for word in words:
            letters = [reverse.get(code_part, "?") for code_part in word.split() if code_part]
            decoded.append("".join(letters))
        return f"<b>📻 من مورس</b>\n{code(' '.join(decoded))}"
    encoded = " ".join(MORSE.get(char.lower(), "?") for char in text if char != " ")
    return "\n".join([
        "<b>📻 مورس</b>",
        "",
        code(encoded[:1500]),
        "",
        "الحروف الإنجليزية والأرقام بس — العربي مش ليه مورس قياسي.",
    ])


def t_hexdump(arg: str) -> str:
    if not arg.strip():
        raise ValueError("ابعت النص: /هيكس نص")
    data = arg.encode("utf-8")
    lines = []
    for offset in range(0, min(len(data), 256), 16):
        chunk = data[offset:offset + 16]
        hex_part = " ".join(f"{byte:02x}" for byte in chunk)
        text_part = "".join(chr(byte) if 32 <= byte < 127 else "." for byte in chunk)
        lines.append(f"{offset:04x}  {hex_part:<47}  {text_part}")
    return "\n".join([
        f"<b>🔬 بايتات النص</b> — {len(data)} بايت",
        "",
        code("\n".join(lines)),
    ])


def t_crc32(arg: str) -> str:
    if not arg.strip():
        raise ValueError("ابعت النص: /كرك32 نص")
    value = zlib.crc32(arg.encode("utf-8")) & 0xFFFFFFFF
    return "\n".join([
        "<b>CRC-32</b>",
        "",
        f"hex: {code(f'{value:08x}')}",
        f"dec: {code(str(value))}",
        "",
        "<i>CRC للتحقق من أخطاء النقل بس — مش للتأمين.</i>",
    ])


def t_sha1(arg: str) -> str:
    if not arg.strip():
        raise ValueError("ابعت النص: /شا1 نص")
    return f"<b>SHA-1</b>\n{code(hashlib.sha1(arg.encode('utf-8')).hexdigest())}\n\n<i>SHA-1 مكسور — للتوافق القديم بس.</i>"


def t_sha512(arg: str) -> str:
    if not arg.strip():
        raise ValueError("ابعت النص: /شا512 نص")
    return f"<b>SHA-512</b>\n{code(hashlib.sha512(arg.encode('utf-8')).hexdigest())}"


def t_urlparse(arg: str) -> str:
    raw = arg.strip()
    if not raw:
        raise ValueError("ابعت اللينك: /تفكيك_رابط https://example.com/a?x=1")
    if "://" not in raw:
        raw = "https://" + raw
    parsed = urllib.parse.urlsplit(raw)
    params = urllib.parse.parse_qs(parsed.query)
    lines = [
        "<b>🧷 تفكيك الرابط</b>",
        "",
        f"البروتوكول: {code(parsed.scheme)}",
        f"الدومين: {code(parsed.hostname or '—')}",
        f"المنفذ: {code(str(parsed.port) if parsed.port else 'افتراضي')}",
        f"المسار: {code(parsed.path or '/')}",
    ]
    if params:
        lines += ["", "<b>المعاملات:</b>"]
        for key, values in list(params.items())[:10]:
            lines.append(f"• {code(key)} = {code(values[0][:60])}")
    if parsed.fragment:
        lines.append(f"Fragment: {code(parsed.fragment[:60])}")
    if params:
        lines += ["", "⚠️ أي معامل في الرابط ممكن يكون فيه توكن أو بيانات — متشاركش لينكات فيها مفاتيح."]
    return "\n".join(lines)


def t_tls(arg: str) -> str:
    import socket
    import ssl
    host = arg.strip().lower()
    host = re.sub(r"^https?://", "", host).split("/")[0].split(":")[0]
    if not host:
        raise ValueError("ابعت الدومين: /شهادة example.com")
    try:
        context = ssl.create_default_context()
        with socket.create_connection((host, 443), timeout=10) as sock:
            with context.wrap_socket(sock, server_hostname=host) as tls_sock:
                cert = tls_sock.getpeercert()
                protocol = tls_sock.version()
    except Exception as error:
        return f"مقدرتش أفحص الشهادة: {esc(str(error))}"
    subject = dict(item[0] for item in cert.get("subject", ()))
    issuer = dict(item[0] for item in cert.get("issuer", ()))
    not_after = cert.get("notAfter", "")
    days_left = ""
    try:
        expiry = datetime.strptime(not_after, "%b %d %H:%M:%S %Y %Z").replace(tzinfo=timezone.utc)
        delta = (expiry - datetime.now(timezone.utc)).days
        days_left = f"{delta} يوم"
    except Exception:
        pass
    return "\n".join([
        f"<b>🔐 شهادة {esc(host)}</b>",
        "",
        f"صادرة لـ: {code(subject.get('commonName', '—'))}",
        f"من: {code(issuer.get('organizationName', '—'))}",
        f"تنتهي: {code(not_after)}{(' — فاضل ' + days_left) if days_left else ''}",
        f"البروتوكول: {code(protocol or '—')}",
        "",
        "<i>الشهادة سليمة معناها الاتصال مشفّر — مش معناها الموقع أمين.</i>",
    ])


def t_ping(arg: str) -> str:
    import socket
    host = arg.strip().lower()
    host = re.sub(r"^https?://", "", host).split("/")[0]
    if not host:
        raise ValueError("ابعت الدومين: /استجابة example.com")
    port = 443
    if ":" in host and host.rsplit(":", 1)[1].isdigit():
        host, port_text = host.rsplit(":", 1)
        port = int(port_text)
    samples = []
    for _ in range(3):
        started = time.perf_counter()
        try:
            with socket.create_connection((host, port), timeout=5):
                samples.append((time.perf_counter() - started) * 1000)
        except Exception as error:
            return f"مقدرتش أوصل لـ{esc(host)}:{port} — {esc(str(error))}"
    avg = sum(samples) / len(samples)
    return "\n".join([
        f"<b>📶 زمن الاستجابة — {esc(host)}:{port}</b>",
        "",
        f"المتوسط: <b>{avg:.0f} ms</b>",
        f"القراءات: {code(' · '.join(f'{s:.0f}ms' for s in samples))}",
        "",
        "<i>ده قياس TCP مش ping حقيقي (ICMP مش متاح للبوتات)، بس بيديك نفس الفكرة عن السرعة.</i>",
    ])


NANO_ALPHABET = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_"


def t_nanoid(arg: str) -> str:
    size = int(arg) if arg.strip().isdigit() else 21
    size = max(8, min(64, size))
    values = ["".join(secrets.choice(NANO_ALPHABET) for _ in range(size)) for _ in range(3)]
    return "\n".join([
        f"<b>🆔 معرفات قصيرة ({size})</b>",
        "",
        *[code(value) for value in values],
        "",
        "<i>من مولّد آمن — مناسبة للمعرّفات في الكود واللينكات.</i>",
    ])


def t_freq(arg: str) -> str:
    text = arg.strip().lower()
    if not text:
        raise ValueError("ابعت النص: /تكرار نص")
    letters = [char for char in text if char.isalpha()]
    if not letters:
        return "مفيش حروف في النص."
    counts: dict[str, int] = {}
    for char in letters:
        counts[char] = counts.get(char, 0) + 1
    total = len(letters)
    top = sorted(counts.items(), key=lambda kv: -kv[1])[:10]
    lines = [f"<b>📊 تكرار الحروف</b> — {total} حرف، {len(counts)} حرف مختلف", ""]
    for char, count in top:
        share = count / total * 100
        bar = "█" * max(1, round(share / 4))
        lines.append(f"{code(char)} {count:>3} ({share:.1f}%) {bar}")
    lines += ["", "<i>تحليل التكرار أساس كسر الشفرات القديمة زي قيصر.</i>"]
    return "\n".join(lines)


AR_DAYS = ["الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت", "الأحد"]


def t_weekday(arg: str) -> str:
    value = arg.strip()
    if not value:
        raise ValueError("ابعت تاريخ: /يوم 2026-12-15")
    for fmt in ("%Y-%m-%d", "%d/%m/%Y", "%d-%m-%Y"):
        try:
            moment = datetime.strptime(value.replace(" ", ""), fmt)
            break
        except ValueError:
            moment = None
    if moment is None:
        return "الصيغة مش مفهومة. مثال: /يوم 2026-12-15"
    return "\n".join([
        f"<b>📅 {moment.strftime('%Y-%m-%d')}</b>",
        "",
        f"اليوم: <b>{AR_DAYS[moment.weekday()]}</b>",
        f"رقم اليوم في السنة: {code(str(moment.timetuple().tm_yday))}",
        f"الأسبوع رقم: {code(str(moment.isocalendar()[1]))}",
    ])


def t_age(arg: str) -> str:
    value = arg.strip()
    if not value:
        raise ValueError("ابعت تاريخ الميلاد: /عمر 2006-07-15")
    for fmt in ("%Y-%m-%d", "%d/%m/%Y", "%d-%m-%Y"):
        try:
            birth = datetime.strptime(value, fmt).date()
            break
        except ValueError:
            birth = None
    if birth is None:
        return "الصيغة مش مفهومة. مثال: /عمر 2006-07-15"
    today = now_cairo().date()
    years = today.year - birth.year - ((today.month, today.day) < (birth.month, birth.day))
    days = (today - birth).days
    next_birthday = birth.replace(year=today.year)
    if next_birthday < today:
        next_birthday = next_birthday.replace(year=today.year + 1)
    return "\n".join([
        "<b>🎂 العمر</b>",
        "",
        f"السن: <b>{years} سنة</b>",
        f"بالأيام: {code(f'{days:,}')} يوم",
        f"عيد الميلاد الجاي: {code(next_birthday.strftime('%Y-%m-%d'))} (فاضل {(next_birthday - today).days} يوم)",
    ])


def t_countdown(arg: str) -> str:
    value = arg.strip()
    if not value:
        raise ValueError("ابعت التاريخ: /عداد 2027-01-01")
    for fmt in ("%Y-%m-%d %H:%M", "%Y-%m-%d", "%d/%m/%Y"):
        try:
            target = datetime.strptime(value, fmt).replace(tzinfo=CAIRO)
            break
        except ValueError:
            target = None
    if target is None:
        return "الصيغة مش مفهومة. مثال: /عداد 2027-01-01"
    delta = (target - now_cairo()).total_seconds()
    if delta <= 0:
        return f"الوقت ده عدّى من {human_duration(-delta)}."
    days = int(delta // 86400)
    hours = int((delta % 86400) // 3600)
    minutes = int((delta % 3600) // 60)
    return "\n".join([
        f"<b>⏳ فاضل على {target.strftime('%Y-%m-%d')}</b>",
        "",
        f"<b>{days}</b> يوم و <b>{hours}</b> ساعة و <b>{minutes}</b> دقيقة",
        f"بالإجمالي: {code(f'{int(delta):,}')} ثانية",
    ])


TZ_ALIASES = {
    "القاهرة": "Africa/Cairo", "cairo": "Africa/Cairo",
    "مكة": "Asia/Riyadh", "الرياض": "Asia/Riyadh", "riyadh": "Asia/Riyadh",
    "دبي": "Asia/Dubai", "dubai": "Asia/Dubai",
    "لندن": "Europe/London", "london": "Europe/London",
    "باريس": "Europe/Paris", "paris": "Europe/Paris",
    "نيويورك": "America/New_York", "newyork": "America/New_York",
    "طوكيو": "Asia/Tokyo", "tokyo": "Asia/Tokyo",
    "استانبول": "Europe/Istanbul", "istanbul": "Europe/Istanbul",
    "utc": "UTC",
}


def t_tz(arg: str) -> str:
    parts = arg.split()
    if len(parts) < 2:
        raise ValueError("الصيغة: /توقيت القاهرة دبي   أو   /توقيت 2026-12-15 20:00 القاهرة دبي")
    if re.match(r"\d{4}-\d{2}-\d{2}", parts[0]):
        if len(parts) < 4:
            raise ValueError("الصيغة: /توقيت 2026-12-15 20:00 القاهرة دبي")
        try:
            moment = datetime.strptime(f"{parts[0]} {parts[1]}", "%Y-%m-%d %H:%M")
        except ValueError:
            raise ValueError("التاريخ مش مفهوم. مثال: 2026-12-15 20:00")
        source, target = parts[2], parts[3]
    else:
        moment = now_cairo().replace(tzinfo=None)
        source, target = parts[0], parts[1]
    source_zone = TZ_ALIASES.get(source.lower(), source)
    target_zone = TZ_ALIASES.get(target.lower(), target)
    try:
        from zoneinfo import ZoneInfo
        start = moment.replace(tzinfo=ZoneInfo(source_zone))
        result = start.astimezone(ZoneInfo(target_zone))
    except Exception:
        return "اسم المنطقة مش معروف. جرّب: القاهرة · دبي · مكة · لندن · نيويورك · طوكيو · UTC"
    return "\n".join([
        "<b>🌍 تحويل التوقيت</b>",
        "",
        f"{esc(source)}: {code(start.strftime('%Y-%m-%d %H:%M'))}",
        f"{esc(target)}: {code(result.strftime('%Y-%m-%d %H:%M'))}",
        f"الفرق: {code(f'{(result.utcoffset() - start.utcoffset()).total_seconds() / 3600:+.0f}')} ساعة",
    ])


def t_ipv6(arg: str) -> str:
    value = arg.strip()
    if not value:
        raise ValueError("ابعت عنوان IPv6: /ايبي6 2001:db8::1")
    try:
        ip = ipaddress.IPv6Address(value)
    except Exception:
        raise ValueError("ده مش عنوان IPv6 صحيح.")
    groups = ip.exploded.split(":")
    return "\n".join([
        f"<b>🌐 {esc(str(ip))}</b>",
        "",
        f"مفصّل: {code(ip.exploded)}",
        f"مضغوط: {code(ip.compressed)}",
        f"الشبكة /64: {code(str(ipaddress.ip_network(f'{ip}/64', strict=False).network_address))}",
        f"النوع: {'داخلي' if ip.is_private else 'عام'}",
        f"أول ٦٤ بت (البادئة): {code(':'.join(groups[:4]))}",
        f"آخر ٦٤ بت (معرّف الجهاز): {code(':'.join(groups[4:]))}",
        "",
        "<i>الـ64 بت الأخيرة غالبًا بتتولد من عنوان MAC بتاع الجهاز — دي مشكلة خصوصية معروفة.</i>",
    ])


def t_iprange(arg: str) -> str:
    parts = arg.split()
    if len(parts) != 2:
        raise ValueError("الصيغة: /مدى 192.168.1.0/24 192.168.1.50")
    try:
        network = ipaddress.ip_network(parts[0], strict=False)
        address = ipaddress.ip_address(parts[1])
    except Exception:
        raise ValueError("الشبكة أو العنوان مش صحيح.")
    inside = address in network
    return "\n".join([
        f"{'✅' if inside else '❌'} <b>{esc(str(address))} {'جوه' if inside else 'بره'} {esc(str(network))}</b>",
        "",
        f"أول عنوان: {code(str(network.network_address))}",
        f"آخر عنوان: {code(str(network.broadcast_address))}",
        f"عدد العناوين: {code(f'{network.num_addresses:,}')}",
    ])


def t_cidrlist(arg: str) -> str:
    value = arg.strip()
    if not value:
        raise ValueError("ابعت الشبكة: /قايمة_شبكة 192.168.1.0/28")
    try:
        network = ipaddress.ip_network(value, strict=False)
    except Exception:
        raise ValueError("الشبكة مش صحيحة. مثال: 192.168.1.0/28")
    if network.num_addresses > 256:
        return f"الشبكة كبيرة ({network.num_addresses:,} عنوان) — قلل النطاق لـ/24 أو أصغر."
    hosts = list(network.hosts())[:256]
    lines = [f"<b>📋 عناوين {esc(str(network))}</b> — {len(hosts)} جهاز", ""]
    lines.append(code("\n".join(str(host) for host in hosts)))
    return "\n".join(lines)


HTTP_METHODS = {
    "GET": "بيجيب بيانات — الأكثر استخدامًا، وبيظهر في اللوجات",
    "POST": "بيبعت بيانات في الجسم — تسجيل دخول، نماذج",
    "PUT": "بيستبدل المورد بالكامل",
    "PATCH": "بيعدّل جزء من المورد",
    "DELETE": "بيحذف المورد",
    "HEAD": "زي GET بس من غير جسم الرد — لفحص الهيدرات",
    "OPTIONS": "بيسأل السيرفر إيه المسموح — مهم لـCORS",
    "TRACE": "بيرجّع الطلب زي ما وصل — خطر لو مفعّل",
    "CONNECT": "بيفتح نفق للبروكسي",
}


def t_httpmethods(arg: str) -> str:
    lines = ["<b>🛠 طرق HTTP</b>", ""]
    for method, note in HTTP_METHODS.items():
        lines.append(f"{code(method)} — {esc(note)}")
    lines += ["", "لو السيرفر بيرد على TRACE أو PUT من غير صلاحيات — دي ثغرة إعداد."]
    return "\n".join(lines)


RISKY_EXT = {
    ".exe": "برنامج ويندوز تنفيذي", ".scr": "سكرين سيفر — تنفيذي متنكر",
    ".bat": "سكربت ويندوز", ".cmd": "سكربت ويندوز", ".com": "تنفيذي قديم",
    ".vbs": "سكربت فيجوال بيسك", ".js": "سكربت جافاسكريبت", ".jse": "سكربت جافاسكريبت مشفّر",
    ".wsf": "سكربت ويندوز", ".hta": "تطبيق HTML — خطر", ".msi": "مثبّت ويندوز",
    ".ps1": "سكربت باورشل", ".jar": "جافا — محتاج تشغيل جافا", ".apk": "تطبيق أندرويد",
    ".iso": "صورة قرص — بتتجاوز الفحص أحيانًا", ".lnk": "اختصار ويندوز — شائع في التصيد",
    ".docm": "وورد بماكرو", ".xlsm": "إكسل بماكرو", ".pptm": "بوربوينت بماكرو",
    ".zip": "أرشيف — الفحص بيحصله لوحده", ".rar": "أرشيف",
}


def t_extrisk(arg: str) -> str:
    value = arg.strip().lower().lstrip(".")
    if value and not value.startswith("."):
        value = "." + value
    if value:
        note = RISKY_EXT.get(value)
        if note:
            return "\n".join([
                f"🔴 <b>{esc(value)}</b> — {esc(note)}",
                "",
                "متدوسش على ملف بالامتداد ده جاي من حد مش متوقع، حتى لو جاي من حساب صاحبك.",
            ])
        return f"🟢 <b>{esc(value)}</b> مش في قايمة الامتدادات الخطرة المعروفة — بس ده مش ضمان."
    lines = ["<b>⚠️ امتدادات خطرة</b>", ""]
    for ext, note in RISKY_EXT.items():
        lines.append(f"🔴 {code(ext)} — {esc(note)}")
    lines += ["", "لتفاصيل امتداد: /امتدادات exe"]
    return "\n".join(lines)


INVISIBLE = {
    "\u200b": "مسافة صفرية (ZWSP)", "\u200c": "رابط غير فاصل (ZWNJ)",
    "\u200d": "رابط فاصل (ZWJ)", "\u200e": "علامة يسار لليمين (LRM)",
    "\u200f": "علامة يمين ليسار (RLM)", "\u202a": "تضمين LTR", "\u202b": "تضمين RTL",
    "\u202c": "إنهاء التضمين", "\u202d": "تجاوز LTR", "\u202e": "تجاوز RTL (RLO)",
    "\u2066": "عزل LTR", "\u2067": "عزل RTL", "\u2069": "إنهاء العزل",
    "\ufeff": "علامة ترتيب البايت (BOM)", "\u00a0": "مسافة غير فاصلة",
}


def t_clean(arg: str) -> str:
    text = arg
    if not text.strip():
        raise ValueError("الصق النص: /تنظيف نص")
    found: dict[str, int] = {}
    for char in text:
        if char in INVISIBLE:
            found[INVISIBLE[char]] = found.get(INVISIBLE[char], 0) + 1
    cleaned = text
    for char in INVISIBLE:
        cleaned = cleaned.replace(char, " ")
    cleaned = re.sub(r"[ \t]{2,}", " ", cleaned)
    cleaned = re.sub(r"\n{3,}", "\n\n", cleaned).strip()
    lines = ["<b>🧽 تنظيف النص</b>", ""]
    if found:
        lines.append("<b>أحرف خفية اتشالت:</b>")
        for name, count in found.items():
            lines.append(f"• {esc(name)} × {count}")
        lines.append("")
        lines.append("⚠️ الأحرف دي بتستخدم في التصيد والغش في النصوص — إنك تلاقيها في رسالة مش متوقعة مؤشر خطر.")
    else:
        lines.append("✅ مفيش أحرف خفية معروفة.")
    lines += ["", "<b>النص بعد التنظيف:</b>", code(cleaned[:1200])]
    return "\n".join(lines)


def t_homoglyph(arg: str) -> str:
    text = arg.strip()
    if not text:
        raise ValueError("ابعت النص أو الدومين: /حروف_مشابهة paypa1.com")
    scripts: dict[str, int] = {}
    for char in text:
        if not char.isalpha():
            continue
        name = unicodedata.name(char, "?")
        script = "لاتيني" if "LATIN" in name else "سيريلي" if "CYRILLIC" in name else \
            "يوناني" if "GREEK" in name else "عربي" if "ARABIC" in name else "تاني"
        scripts[script] = scripts.get(script, 0) + 1
    digits = [char for char in text if char in "01345" and char.isdigit()]
    mixed = len([k for k in scripts if k not in ("تاني",)]) > 1
    lines = [f"<b>🕵️ تحليل الحروف — {esc(text[:60])}</b>", ""]
    for script, count in sorted(scripts.items(), key=lambda kv: -kv[1]):
        lines.append(f"• {esc(script)}: {count}")
    if mixed:
        lines += ["", "🚨 النص فيه أكتر من نظام كتابة — ده أسلوب انتحال شائع (حروف سيريلية شكلها لاتيني)."]
    if digits:
        lines += ["", f"⚠️ فيه أرقام ممكن تتقري كحروف: {code(' '.join(digits))} (0→o · 1→l · 3→e · 4→a · 5→s)"]
    if not mixed and not digits:
        lines += ["", "✅ مفيش خلط أنظمة كتابة ولا أرقام متشابهة."]
    return "\n".join(lines)


ARABIC_DIGITS = str.maketrans("٠١٢٣٤٥٦٧٨٩", "0123456789")
WESTERN_DIGITS = str.maketrans("0123456789", "٠١٢٣٤٥٦٧٨٩")


def t_arnum(arg: str) -> str:
    text = arg.strip()
    if not text:
        raise ValueError("ابعت النص: /ارقام ١٢٣")
    to_western = text.translate(ARABIC_DIGITS)
    to_arabic = text.translate(WESTERN_DIGITS)
    return "\n".join([
        "<b>🔢 تحويل الأرقام</b>",
        "",
        f"لأرقام إنجليزية: {code(to_western)}",
        f"لأرقام عربية: {code(to_arabic)}",
    ])


def t_normalize(arg: str) -> str:
    text = arg.strip()
    if not text:
        raise ValueError("ابعت النص: /تطبيع نص")
    normalized = text
    for source, target in (("أ", "ا"), ("إ", "ا"), ("آ", "ا"), ("ة", "ه"), ("ى", "ي"), ("ؤ", "و"), ("ئ", "ي")):
        normalized = normalized.replace(source, target)
    normalized = re.sub(r"[\u064B-\u0652\u0670\u0640]", "", normalized)
    return "\n".join([
        "<b>🧭 تطبيع النص العربي</b>",
        "",
        f"الأصل: {code(text[:400])}",
        f"المطبّع: {code(normalized[:400])}",
        "",
        "<i>مفيد للبحث والمقارنة: «أحمد» و«احمد» و«أحمـد» بيبقوا نفس الكلمة.</i>",
    ])


def t_tashkeel(arg: str) -> str:
    text = arg.strip()
    if not text:
        raise ValueError("ابعت النص: /تشكيل نص")
    marks = re.findall(r"[\u064B-\u0652]", text)
    stripped = re.sub(r"[\u064B-\u0652]", "", text)
    return "\n".join([
        f"<b>✂️ إزالة التشكيل</b> — اتشال {len(marks)} علامة",
        "",
        code(stripped[:800]),
    ])


def t_similarity(arg: str) -> str:
    if "|" not in arg:
        raise ValueError("افصل النصين بخط عمودي: /تشابه النص الأول | النص التاني")
    import difflib
    first, second = [part.strip() for part in arg.split("|", 1)]
    if not first or not second:
        raise ValueError("لازم نصين. مثال: /تشابه أحمد | احمد")
    ratio = difflib.SequenceMatcher(None, first, second).ratio() * 100
    verdict = "متطابقين" if ratio >= 99 else "قريبين جدًا" if ratio >= 85 else \
        "فيهم تشابه" if ratio >= 60 else "مختلفين"
    return "\n".join([
        "<b>⚖️ نسبة التشابه</b>",
        "",
        f"<b>{ratio:.0f}%</b> — {verdict}",
        "",
        f"الأول: {code(first[:80])}",
        f"التاني: {code(second[:80])}",
    ])


def t_diff(arg: str) -> str:
    if "|" not in arg:
        raise ValueError("افصل النصين بخط عمودي: /فروق القديم | الجديد")
    import difflib
    first, second = [part.strip() for part in arg.split("|", 1)]
    lines = list(difflib.unified_diff(first.splitlines() or [first], second.splitlines() or [second],
                                      lineterm="", n=1))
    if not lines:
        return "✅ النصين متطابقين."
    body = "\n".join(lines[:40])
    return "\n".join(["<b>🔀 الفروق</b>", "", code(body[:1800])])


def t_csvjson(arg: str) -> str:
    import csv
    import io
    text = arg.strip()
    if not text:
        raise ValueError("الصق CSV: /سي_اس_في name,age\nAli,20")
    try:
        rows = list(csv.DictReader(io.StringIO(text)))
    except Exception as error:
        return f"مقدرتش أقرا الـCSV: {esc(str(error))}"
    if not rows:
        return "الـCSV فاضي أو مفيهوش صف عناوين."
    return "\n".join([
        f"<b>📊 CSV ← JSON</b> — {len(rows)} صف",
        "",
        code(json.dumps(rows[:20], ensure_ascii=False, indent=2)[:1800]),
    ])


def t_htmlent(arg: str) -> str:
    text = arg.strip()
    if not text:
        raise ValueError("ابعت النص: /هتمل <b>")
    if re.search(r"&(#\d+|#x[0-9a-fA-F]+|[a-zA-Z]+);", text):
        return f"<b>فك ترميز HTML</b>\n{code(html.unescape(text)[:1500])}"
    return f"<b>ترميز HTML</b>\n{code(html.escape(text, quote=False)[:1500])}"


def t_unicode(arg: str) -> str:
    text = arg.strip()
    if not text:
        raise ValueError("ابعت حرف: /يونيكود أ")
    lines = ["<b>🔤 تفاصيل الحروف</b>", ""]
    for char in text[:8]:
        name = unicodedata.name(char, "غير معروف")
        lines += [
            f"<b>{esc(char)}</b>",
            f"  الكود: {code('U+' + format(ord(char), '04X'))}",
            f"  الاسم: {esc(name)}",
            f"  النوع: {code(unicodedata.category(char))}",
            "",
        ]
    return "\n".join(lines).strip()


def t_regex(arg: str) -> str:
    if "|" not in arg:
        raise ValueError("الصيغة: /نمط \\d+ | عندي 123 رقم")
    pattern_text, text = [part.strip() for part in arg.split("|", 1)]
    if len(pattern_text) > 200:
        raise ValueError("النمط طويل أوي.")
    try:
        pattern = re.compile(pattern_text)
    except re.error as error:
        return f"❌ النمط غلط: {esc(str(error))}"
    matches = pattern.findall(text)
    lines = ["<b>🧪 اختبار نمط</b>", "", f"النمط: {code(pattern_text)}"]
    if not matches:
        return "\n".join(lines + ["", "مفيش تطابق."])
    lines += [f"عدد التطابقات: <b>{len(matches)}</b>", ""]
    shown = []
    for match in matches[:10]:
        shown.append(match if isinstance(match, str) else " | ".join(match))
    lines.append(code("\n".join(str(item)[:120] for item in shown)))
    return "\n".join(lines)


def t_swift(arg: str) -> str:
    value = arg.strip().upper()
    if not value:
        raise ValueError("ابعت كود SWIFT: /سويفت NBEGEGCX")
    if re.fullmatch(r"[A-Z]{8}|[A-Z]{11}", value):
        return "\n".join([
            f"✅ <b>{esc(value)}</b> — الشكل سليم",
            "",
            f"البنك: {code(value[:4])}",
            f"الدولة: {code(value[4:6])}",
            f"المدينة: {code(value[6:8])}",
            (f"الفرع: {code(value[8:11])}" if len(value) == 11 else "الفرع: المكتب الرئيسي"),
            "",
            "<i>الشكل الصح مش معناه إن الكود موجود فعلًا — ده بيتأكد من البنك نفسه.</i>",
        ])
    return "❌ كود SWIFT/BIC لازم ٨ أو ١١ حرف إنجليزي. مثال: NBEGEGCX"


EXTRA_TOOL_TABLE = {
    "cipher": t_cipher, "rot13": t_rot13, "atbash": t_atbash, "morse": t_morse,
    "hexdump": t_hexdump, "crc32": t_crc32, "sha1": t_sha1, "sha512": t_sha512,
    "urlparse": t_urlparse, "tls": t_tls, "ping": t_ping, "nanoid": t_nanoid,
    "freq": t_freq, "weekday": t_weekday, "age": t_age, "countdown": t_countdown,
    "tz": t_tz, "ipv6": t_ipv6, "iprange": t_iprange, "cidrlist": t_cidrlist,
    "httpmethods": t_httpmethods, "extrisk": t_extrisk, "clean": t_clean,
    "homoglyph": t_homoglyph, "arnum": t_arnum, "normalize": t_normalize,
    "tashkeel": t_tashkeel, "similarity": t_similarity, "diff": t_diff,
    "csvjson": t_csvjson, "htmlent": t_htmlent, "unicode": t_unicode,
    "regex": t_regex, "swift": t_swift,
}

TOOL_INFO.update({
    "cipher": {"title": "تشفير قيصر", "prompt": "الصيغة: الإزاحة وبعدها النص.", "usage": "/cipher 3 نص"},
    "rot13": {"title": "ROT13", "prompt": "ابعت النص.", "usage": "/rot13 نص"},
    "atbash": {"title": "Atbash", "prompt": "ابعت النص.", "usage": "/atbash نص"},
    "morse": {"title": "مورس", "prompt": "ابعت نص أو شفرة مورس.", "usage": "/morse hello"},
    "hexdump": {"title": "بايتات النص", "prompt": "ابعت النص.", "usage": "/hexdump نص"},
    "crc32": {"title": "CRC-32", "prompt": "ابعت النص.", "usage": "/crc32 نص"},
    "sha1": {"title": "SHA-1", "prompt": "ابعت النص.", "usage": "/sha1 نص"},
    "sha512": {"title": "SHA-512", "prompt": "ابعت النص.", "usage": "/sha512 نص"},
    "urlparse": {"title": "تفكيك رابط", "prompt": "ابعت اللينك.", "usage": "/urlparse https://a.bc/x?y=1"},
    "tls": {"title": "شهادة TLS", "prompt": "ابعت الدومين.", "usage": "/tls example.com"},
    "ping": {"title": "زمن الاستجابة", "prompt": "ابعت الدومين.", "usage": "/ping example.com"},
    "nanoid": {"title": "معرفات قصيرة", "prompt": "ابعت الطول (٨–٦٤).", "usage": "/nanoid 16"},
    "freq": {"title": "تكرار الحروف", "prompt": "ابعت النص.", "usage": "/freq نص"},
    "weekday": {"title": "يوم التاريخ", "prompt": "ابعت التاريخ.", "usage": "/weekday 2026-12-15"},
    "age": {"title": "حساب العمر", "prompt": "ابعت تاريخ الميلاد.", "usage": "/age 2006-07-15"},
    "countdown": {"title": "عداد تنازلي", "prompt": "ابعت التاريخ.", "usage": "/countdown 2027-01-01"},
    "tz": {"title": "تحويل توقيت", "prompt": "الصيغة: المدينة المصدر والهدف.", "usage": "/tz القاهرة دبي"},
    "ipv6": {"title": "تفكيك IPv6", "prompt": "ابعت العنوان.", "usage": "/ipv6 2001:db8::1"},
    "iprange": {"title": "هل العنوان في الشبكة؟", "prompt": "الصيغة: الشبكة والعنوان.", "usage": "/iprange 10.0.0.0/8 10.1.2.3"},
    "cidrlist": {"title": "قايمة عناوين شبكة", "prompt": "ابعت الشبكة (لحد ٢٥٦ عنوان).", "usage": "/cidrlist 192.168.1.0/28"},
    "httpmethods": {"title": "طرق HTTP", "prompt": "", "usage": "/httpmethods"},
    "extrisk": {"title": "امتدادات خطرة", "prompt": "ابعت الامتداد أو سيبه فاضي.", "usage": "/extrisk exe"},
    "clean": {"title": "تنظيف نص", "prompt": "الصق النص.", "usage": "/clean نص"},
    "homoglyph": {"title": "حروف مشابهة", "prompt": "ابعت النص أو الدومين.", "usage": "/homoglyph paypa1.com"},
    "arnum": {"title": "تحويل أرقام", "prompt": "ابعت النص.", "usage": "/arnum ١٢٣"},
    "normalize": {"title": "تطبيع عربي", "prompt": "ابعت النص.", "usage": "/normalize نص"},
    "tashkeel": {"title": "إزالة التشكيل", "prompt": "ابعت النص.", "usage": "/tashkeel نص"},
    "similarity": {"title": "تشابه نصين", "prompt": "افصل بخط عمودي |", "usage": "/similarity أ | ب"},
    "diff": {"title": "فروق نصين", "prompt": "افصل بخط عمودي |", "usage": "/diff قديم | جديد"},
    "csvjson": {"title": "CSV إلى JSON", "prompt": "الصق CSV فيه عناوين.", "usage": "/csvjson a,b\n1,2"},
    "htmlent": {"title": "ترميز HTML", "prompt": "ابعت النص.", "usage": "/htmlent <b>"},
    "unicode": {"title": "تفاصيل حرف", "prompt": "ابعت الحرف.", "usage": "/unicode أ"},
    "regex": {"title": "اختبار نمط", "prompt": "الصيغة: النمط | النص", "usage": "/regex \\d+ | عندي 123"},
    "swift": {"title": "كود SWIFT", "prompt": "ابعت الكود.", "usage": "/swift NBEGEGCX"},
})

CATEGORIES["crypto"][1].extend([
    ("cipher", "تشفير قيصر"), ("rot13", "ROT13"), ("atbash", "Atbash"),
    ("morse", "مورس"), ("hexdump", "بايتات النص"), ("crc32", "CRC-32"),
    ("sha1", "SHA-1"), ("sha512", "SHA-512"),
])
CATEGORIES["check"][1].extend([
    ("homoglyph", "حروف مشابهة"), ("clean", "تنظيف نص"), ("swift", "كود SWIFT"),
    ("urlparse", "تفكيك رابط"),
])
CATEGORIES["net"][1].extend([
    ("tls", "شهادة TLS"), ("ping", "زمن الاستجابة"), ("ipv6", "تفكيك IPv6"),
    ("iprange", "هل في الشبكة؟"), ("cidrlist", "قايمة عناوين شبكة"),
    ("httpmethods", "طرق HTTP"), ("extrisk", "امتدادات خطرة"),
])
CATEGORIES["text"][1].extend([
    ("weekday", "يوم التاريخ"), ("age", "حساب العمر"), ("countdown", "عداد تنازلي"),
    ("tz", "تحويل توقيت"), ("arnum", "تحويل أرقام"), ("normalize", "تطبيع عربي"),
    ("tashkeel", "إزالة التشكيل"), ("similarity", "تشابه نصين"), ("diff", "فروق نصين"),
    ("csvjson", "CSV إلى JSON"), ("htmlent", "ترميز HTML"), ("unicode", "تفاصيل حرف"),
    ("regex", "اختبار نمط"), ("freq", "تكرار الحروف"), ("nanoid", "معرفات قصيرة"),
])


# ---------------------------------------------------------------------------
# ١٣) الأوامر العربية
# ---------------------------------------------------------------------------

ARABIC_ALIASES = {
    "باسورد": "pass", "قوة": "strength", "عبارة": "passphrase", "بين": "pin",
    "تسريب": "breach", "ضعيف": "weaklist",
    "بصمة": "hash", "مد5": "md5", "شا1": "sha1", "شا256": "sha256", "شا512": "sha512",
    "توقيع": "hmac", "نوع_بصمة": "hashid", "كود": "totp", "توكن": "jwt",
    "ترميز": "encode", "فك": "decode", "بيس32": "base32", "بيس58": "base58",
    "ثنائي": "binary", "قيصر": "cipher", "قايسر": "cipher", "روت13": "rot13",
    "اتباش": "atbash", "مورس": "morse", "هيكس": "hexdump", "كرك32": "crc32",
    "لينك": "link", "تصيد": "phish", "قبل_النشر": "prepublish", "اخفاء": "redact",
    "كارت": "card", "ايبان": "iban", "ايميل": "email", "رقم": "phone",
    "قومي": "nationalid", "استخراج": "extract", "حروف_مشابهة": "homoglyph",
    "تنظيف": "clean", "سويفت": "swift", "تفكيك_رابط": "urlparse",
    "شبكة": "subnet", "ايبي": "ip", "ايبي6": "ipv6", "ماك": "mac",
    "دومين": "domain", "بيني": "puny", "دنس": "dns", "هيدرات": "headers",
    "منافذ": "ports", "شهادة": "tls", "استجابة": "ping", "مدى": "iprange",
    "قايمة_شبكة": "cidrlist", "طرق": "httpmethods", "امتدادات": "extrisk",
    "وقت": "timestamp", "الان": "now", "معرف": "uuid", "كرون": "cron",
    "جيسون": "json", "عدد": "count", "سلاج": "slug", "ترتيب": "sort",
    "عشوائية": "entropy", "صلاحيات": "unixperm", "حالة": "httpstatus",
    "نوع_ملف": "mime", "يوم": "weekday", "عمر": "age", "عداد": "countdown",
    "توقيت": "tz", "ارقام": "arnum", "تطبيع": "normalize", "تشكيل": "tashkeel",
    "تشابه": "similarity", "فروق": "diff", "سي_اس_في": "csvjson",
    "هتمل": "htmlent", "يونيكود": "unicode", "نمط": "regex", "تكرار": "freq",
    "نانو": "nanoid", "ملفي": "me", "بروفايل": "profile", "ايدي": "id",
}

ARABIC_NAMES: dict[str, str] = {}
for _ar_word, _en_name in ARABIC_ALIASES.items():
    ARABIC_NAMES.setdefault(_en_name, _ar_word)

ARABIC_PREFIX_RE = re.compile(r"^/([^\s/]+)\s*(.*)$", re.S)


def arabic_command(update: Update, context: ContextTypes.DEFAULT_TYPE) -> tuple[str, str] | None:
    """لو الرسالة أمر عربي، بترجع (اسم الأمر الإنجليزي، الوسيط)."""
    message = update.effective_message
    if message is None or not message.text:
        return None
    match = ARABIC_PREFIX_RE.match(message.text.strip())
    if not match:
        return None
    word, rest = match.group(1), (match.group(2) or "").strip()
    if word in ("قفل", "فتح"):
        return ("__switch__", rest)
    target = ARABIC_ALIASES.get(word)
    if not target:
        return None
    return (target, rest)


async def on_arabic(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    parsed = arabic_command(update, context)
    if parsed is None:
        return
    name, arg = parsed
    chat = update.effective_chat
    if name == "__switch__":
        await cmd_bot_switch(update, context)
        return
    if chat is None:
        return
    if name == "me":
        await cmd_me(update, context)
        return
    if name == "profile":
        await cmd_whois(update, context)
        return
    if not await ensure_gate(update, context):
        return
    if not arg and TOOL_INFO.get(name, {}).get("prompt"):
        PENDING[chat.id] = name
        await deliver(update, f"<b>{TOOL_INFO[name]['title']}</b>\n\n{TOOL_INFO[name]['prompt']}")
        return
    try:
        result = run_tool(name, arg)
    except ValueError as error:
        await deliver(update, f"⚠️ {esc(str(error))}")
        return
    except Exception as error:
        log.exception("arabic tool %s failed", name)
        await deliver(update, f"حصلت مشكلة: {esc(str(error))}")
        return
    PENDING.pop(chat.id, None)
    await deliver(update, result)


if __name__ == "__main__":
    main()
