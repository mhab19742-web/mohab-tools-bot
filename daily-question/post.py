#!/usr/bin/env python3
"""سؤال اليوم على قناة تيليجرام.

بياخد سؤال من بنك الأسئلة (questions.json) اللي متولّد من أسئلة المسار،
وبيبعته كـ«كويز بول» في القناة: المستخدم يختار، وتيليجرام يقولله صح ولا غلط
مع الشرح. الاختيار ثابت بالتاريخ، فمفيش تكرار عشوائي ولا داتابيز.

الاستخدام:
    python3 daily-question/post.py              # يبعت سؤال النهاردة
    python3 daily-question/post.py --dry-run    # يطبع البول من غير ما يبعت
    python3 daily-question/post.py --date 2026-12-25
    python3 daily-question/post.py --index 7

المطلوب من البيئة (أسرار الريبو):
    TELEGRAM_BOT_TOKEN   توكن البوت من @BotFather
    TELEGRAM_CHANNEL     القناة (افتراضي: @mohab_jokr)
"""

import argparse
import datetime as dt
import json
import os
import pathlib
import sys
import time
import urllib.error
import urllib.parse
import urllib.request

HERE = pathlib.Path(__file__).resolve().parent
BANK = HERE / "questions.json"
BUILDER = HERE / "build-bank.js"
EPOCH = dt.date(2026, 1, 1)
DEFAULT_CHANNEL = "@mohab_jokr"
SITE = "mhab19742-web.github.io/mohab-tools-bot/learn/"
MAX_EXPLANATION = 200


def ensure_bank():
    """البنك بيتولّد من أسئلة المسار نفسها (learn/quiz-data.js و more-data.js)
    عن طريق build-bank.js. لو الملف مش موجود بنعمله، وبعد كده بنقراه."""
    if BANK.exists():
        return
    if not BUILDER.exists():
        raise SystemExit("مفيش questions.json ولا build-bank.js جنب السكريبت.")
    import subprocess

    res = subprocess.run(
        ["node", str(BUILDER), str(BANK)],
        capture_output=True, text=True
    )
    if res.returncode != 0:
        raise SystemExit("build-bank.js فشل: " + (res.stderr or res.stdout)[:400])


def load_bank():
    ensure_bank()
    with BANK.open(encoding="utf-8") as fh:
        bank = json.load(fh)
    if not isinstance(bank, list) or not bank:
        raise SystemExit("questions.json فاضي أو مش قائمة.")
    return bank


def pick(bank, day, index=None):
    if index is not None:
        return bank[index % len(bank)]
    return bank[(day - EPOCH).days % len(bank)]


def build_poll(item, day):
    explanation = item["e"].strip()
    if len(explanation) > MAX_EXPLANATION:
        explanation = explanation[: MAX_EXPLANATION - 1].rstrip() + "…"
    explanation += "\nالمسار كامل: " + SITE
    return {
        "question": item["q"],
        "options": item["options"],
        "type": "quiz",
        "correct_option_id": item["c"],
        "is_anonymous": True,
        "allows_multiple_answers": False,
        "explanation": explanation,
        "open_period": 86400,
    }


def call(token, method, payload):
    url = "https://api.telegram.org/bot%s/%s" % (token, method)
    data = json.dumps(payload).encode("utf-8")
    req = urllib.request.Request(
        url, data=data, headers={"Content-Type": "application/json"}
    )
    try:
        with urllib.request.urlopen(req, timeout=30) as resp:
            return json.loads(resp.read().decode("utf-8"))
    except urllib.error.HTTPError as err:
        body = err.read().decode("utf-8", "replace")
        try:
            return json.loads(body)
        except ValueError:
            raise SystemExit("تيليجرام رجّع خطأ %s: %s" % (err.code, body[:400]))
    except urllib.error.URLError as err:
        raise SystemExit("مش قادر أوصل لتيليجرام: %s" % err.reason)


def main(argv=None):
    ap = argparse.ArgumentParser()
    ap.add_argument("--dry-run", action="store_true", help="اطبع البول من غير إرسال")
    ap.add_argument("--date", help="التاريخ بصيغة YYYY-MM-DD (افتراضي: النهاردة UTC)")
    ap.add_argument("--index", type=int, help="اختار سؤال برقمه بدل التاريخ")
    ap.add_argument("--channel", help="القناة (افتراضي TELEGRAM_CHANNEL أو @mohab_jokr)")
    args = ap.parse_args(argv)

    day = dt.date.fromisoformat(args.date) if args.date else dt.datetime.utcnow().date()
    bank = load_bank()
    item = pick(bank, day, args.index)
    poll = build_poll(item, day)
    channel = args.channel or os.environ.get("TELEGRAM_CHANNEL") or DEFAULT_CHANNEL

    print("سؤال %s — المرحلة %d (%s) #%d" % (day, item["stage"], item["stage_name"], item["idx"] + 1))
    print(poll["question"])

    if args.dry_run:
        print(json.dumps({"chat_id": channel, "poll": poll}, ensure_ascii=False, indent=1))
        return 0

    token = os.environ.get("TELEGRAM_BOT_TOKEN", "").strip()
    if not token:
        raise SystemExit(
            "مفيش TELEGRAM_BOT_TOKEN. لازم يتضاف كسر في إعدادات الريبو "
            "(Settings → Secrets and variables → Actions)."
        )

    payload = {
        "chat_id": channel,
        "question": poll["question"],
        "options": poll["options"],
        "type": "quiz",
        "correct_option_id": poll["correct_option_id"],
        "is_anonymous": True,
        "allows_multiple_answers": False,
        "explanation": poll["explanation"],
        "open_period": poll["open_period"],
    }

    for attempt in range(3):
        res = call(token, "sendPoll", payload)
        if res.get("ok"):
            msg = res["result"]
            print("اتبعت ✅ message_id=%s" % msg.get("message_id"))
            return 0
        desc = res.get("description", "")
        code = res.get("error_code")
        if code == 429 and attempt < 2:
            wait = int(res.get("parameters", {}).get("retry_after", 5))
            print("تيليجرام طالب استنى %ss، هستنى وأحاول تاني." % wait)
            time.sleep(wait + 1)
            continue
        raise SystemExit("تيليجرام رفض البول (%s): %s" % (code, desc))
    return 1


if __name__ == "__main__":
    sys.exit(main())
