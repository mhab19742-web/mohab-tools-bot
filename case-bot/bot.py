# -*- coding: utf-8 -*-
"""بوت «محقق أمني» — قضايا تفاعلية بالعربي المصري.

كل التقدم محفوظ في الذاكرة (dict) لأن GitHub Actions بيبدأ تشغيل جديد
من غير أي تخزين دايم، فالنتايج بترجع من الأول بعد كل إعادة تشغيل.
"""

import logging
import os

from telegram import InlineKeyboardButton, InlineKeyboardMarkup, Update
from telegram.constants import ParseMode
from telegram.ext import (
    Application,
    CallbackQueryHandler,
    CommandHandler,
    ContextTypes,
)

from cases import CASES, max_points

logging.basicConfig(
    format="%(asctime)s - %(name)s - %(levelname)s - %(message)s",
    level=logging.INFO,
)
logging.getLogger("httpx").setLevel(logging.WARNING)
log = logging.getLogger("case-bot")

TOKEN = os.environ.get("TELEGRAM_BOT_TOKEN", "").strip()

# user_id -> {"case": رقم القضية, "node": اسم العقدة الحالية, "score": نقاط القضية}
SESSIONS = {}
# user_id -> {"score": مجموع النقاط, "done": {أرقام القضايا اللي خلصت}}
TOTALS = {}


# ----------------------------- أدوات مساعدة -----------------------------

def rating(pct):
    """تقييم المحقق حسب نسبة النقاط."""
    if pct >= 0.85:
        return "محقق محترف 🏆"
    if pct >= 0.55:
        return "محقق شاطر 🕵️"
    return "محقق مبتدئ 🌱"


def totals_for(user_id):
    return TOTALS.setdefault(user_id, {"score": 0, "done": set()})


def cases_keyboard():
    rows = []
    row = []
    for cid in CASES:
        case = CASES[cid]
        row.append(
            InlineKeyboardButton(
                f"{case['emoji']} {cid}. {case['title']}",
                callback_data=f"start:{cid}",
            )
        )
        if len(row) == 1:
            rows.append(row)
            row = []
    if row:
        rows.append(row)
    return InlineKeyboardMarkup(rows)


def choices_keyboard(case_id, node_key, choices):
    rows = []
    for idx, (label, _next_key, _pts) in enumerate(choices):
        rows.append(
            [
                InlineKeyboardButton(
                    label, callback_data=f"go:{case_id}:{node_key}:{idx}"
                )
            ]
        )
    return InlineKeyboardMarkup(rows)


def ending_keyboard(case_id):
    return InlineKeyboardMarkup(
        [
            [InlineKeyboardButton("🔁 جرّب القضية تاني", callback_data=f"start:{case_id}")],
            [InlineKeyboardButton("📂 قضية تانية", callback_data="list")],
            [InlineKeyboardButton("📊 نقاطي", callback_data="score")],
        ]
    )


def node_text(case_id, node_key):
    case = CASES[case_id]
    node = case["nodes"][node_key]
    if "end" in node:
        return None
    return f"{case['emoji']} <b>{case['title']}</b>\n\n{node['text']}"


def start_case(case_id):
    """نص بداية القضية + كيبورد أول قرار."""
    case = CASES[case_id]
    node_key = case["start"]
    node = case["nodes"][node_key]
    text = (
        f"{case['emoji']} <b>قضية {case_id}: {case['title']}</b>\n\n"
        f"{case['hook']}\n\n"
        f"➖➖➖\n{node['text']}"
    )
    return text, choices_keyboard(case_id, node_key, node["choices"])


def finish_case(user_id, case_id, score):
    """يسجل نتيجة القضية في المجموع الكلي."""
    totals = totals_for(user_id)
    if case_id in totals["done"]:
        return
    totals["done"].add(case_id)
    totals["score"] += score


def ending_text(user_id, case_id, node_key, score):
    what, right, wrong, lesson = CASES[case_id]["nodes"][node_key]["end"]
    best = max_points(case_id)
    pct = score / best if best else 0
    lines = [
        f"{CASES[case_id]['emoji']} <b>قضية {case_id} خلصت</b>",
        "",
        f"<b>إيه اللي حصل:</b> {what}",
        "",
        f"<b>اللي كان صح:</b> {right}",
        "",
        f"<b>اللي كان غلط:</b> {wrong}",
        "",
        f"💡 <b>الدرس:</b> {lesson}",
        "",
        f"📊 <b>نقاطك في القضية:</b> {score} من {best} ({round(pct * 100)}%)",
        f"🎖 <b>تقييمك:</b> {rating(pct)}",
    ]
    return "\n".join(lines)


# ----------------------------- الأوامر -----------------------------

async def cmd_start(update: Update, context: ContextTypes.DEFAULT_TYPE):
    text = (
        "🕵️ <b>أهلاً يا محقق</b>\n\n"
        "ده بوت «محقق أمني»: بتيجيلك قضية حقيقية من عالم الأمن السيبراني، "
        "وإنت اللي تقرر تعمل إيه. كل اختيار بيوديك لنهاية مختلفة، "
        "وفي الآخر البوت يقولك إيه اللي كان صح وإيه اللي ضيّع القضية.\n\n"
        "الاختيارات اللي بتجيب أعلى نقاط هي القرارات الصح فعلاً، "
        "فخليك مركّز ومتختارش على السريع.\n\n"
        "أوامر سريعة:\n"
        "/cases — كل القضايا\n"
        "/case 3 — ابدأ قضية برقمها\n"
        "/score — نقاطك\n"
        "/help — مساعدة\n\n"
        "يلا نبدأ 👇"
    )
    await update.effective_message.reply_text(
        text, parse_mode=ParseMode.HTML, reply_markup=cases_keyboard()
    )


async def cmd_help(update: Update, context: ContextTypes.DEFAULT_TYPE):
    text = (
        "🕵️ <b>إزاي تلعب</b>\n\n"
        "1. اختار قضية من /cases أو اكتب /case ورقمها.\n"
        "2. البوت يحكيلك الموقف ويطلعلك أزرار قرارات — دوس على اللي تعمله.\n"
        "3. كل قرار صح بياخد نقاط، والقرار الغلط بياخد صفر أو أقل.\n"
        "4. في آخر القضية: إيه اللي حصل، اللي كان صح، اللي كان غلط، ودرس قصير.\n"
        "5. /score بيوريك مجموع نقاطك وتقييمك.\n\n"
        "<b>الأوامر:</b>\n"
        "/start — البداية\n"
        "/cases — كل القضايا\n"
        "/case &lt;رقم&gt; — قضية محددة\n"
        "/score — نقاطك\n"
        "/help — الرسالة دي\n\n"
        "ملاحظة: البوت تعليمي بس — مفيش فيه أي أداة هجوم، "
        "وكل القضايا عن حماية نفسك والناس اللي حواليك."
    )
    await update.effective_message.reply_text(text, parse_mode=ParseMode.HTML)


async def cmd_cases(update: Update, context: ContextTypes.DEFAULT_TYPE):
    await update.effective_message.reply_text(
        "📂 <b>القضايا المتاحة</b>\n\nاختار قضية:",
        parse_mode=ParseMode.HTML,
        reply_markup=cases_keyboard(),
    )


async def cmd_case(update: Update, context: ContextTypes.DEFAULT_TYPE):
    args = context.args
    if not args or not args[0].isdigit() or int(args[0]) not in CASES:
        await update.effective_message.reply_text(
            "اكتب رقم القضية كده: <code>/case 3</code>\n"
            "أو شوف كل الأرقام في /cases",
            parse_mode=ParseMode.HTML,
        )
        return
    case_id = int(args[0])
    user_id = update.effective_user.id
    SESSIONS[user_id] = {"case": case_id, "node": CASES[case_id]["start"], "score": 0}
    text, kb = start_case(case_id)
    await update.effective_message.reply_text(text, parse_mode=ParseMode.HTML, reply_markup=kb)


async def cmd_score(update: Update, context: ContextTypes.DEFAULT_TYPE):
    user_id = update.effective_user.id
    totals = totals_for(user_id)
    done = sorted(totals["done"])
    possible = sum(max_points(cid) for cid in done)
    pct = (totals["score"] / possible) if possible else 0
    if not done:
        await update.effective_message.reply_text(
            "📊 لسه مخلصتش أي قضية. ابدأ من /cases",
        )
        return
    lines = [
        "📊 <b>نقاطك</b>",
        "",
        f"مجموع النقاط: <b>{totals['score']}</b> من {possible} ({round(pct * 100)}%)",
        f"تقييمك: <b>{rating(pct)}</b>",
        "",
        "القضايا اللي خلصتها:",
    ]
    for cid in done:
        lines.append(f"• {CASES[cid]['emoji']} {cid}. {CASES[cid]['title']}")
    remaining = [cid for cid in CASES if cid not in done]
    if remaining:
        lines.append("")
        lines.append("فاضل: " + "، ".join(str(cid) for cid in remaining))
    await update.effective_message.reply_text("\n".join(lines), parse_mode=ParseMode.HTML)


# ----------------------------- الأزرار -----------------------------

async def on_button(update: Update, context: ContextTypes.DEFAULT_TYPE):
    query = update.callback_query
    user_id = query.from_user.id
    data = query.data or ""
    await query.answer()

    if data == "list":
        await query.edit_message_text(
            "📂 <b>القضايا المتاحة</b>\n\nاختار قضية:",
            parse_mode=ParseMode.HTML,
            reply_markup=cases_keyboard(),
        )
        return

    if data == "score":
        await query.edit_message_text(
            "📊 اكتب /score عشان تشوف مجموع نقاطك وتقييمك.",
            parse_mode=ParseMode.HTML,
        )
        return

    parts = data.split(":")
    action = parts[0]

    if action == "start" and len(parts) == 2:
        case_id = int(parts[1])
        SESSIONS[user_id] = {
            "case": case_id,
            "node": CASES[case_id]["start"],
            "score": 0,
        }
        text, kb = start_case(case_id)
        await query.edit_message_text(text, parse_mode=ParseMode.HTML, reply_markup=kb)
        return

    if action == "go" and len(parts) == 4:
        case_id = int(parts[1])
        node_key = parts[2]
        idx = int(parts[3])
        session = SESSIONS.get(user_id)
        if not session or session["case"] != case_id or session["node"] != node_key:
            await query.edit_message_text(
                "الجلسة دي خلصت أو اتلغت. ابدأ القضية من الأول:\n"
                f"<code>/case {case_id}</code>",
                parse_mode=ParseMode.HTML,
            )
            return
        node = CASES[case_id]["nodes"][node_key]
        if idx >= len(node["choices"]):
            return
        label, next_key, pts = node["choices"][idx]
        session["score"] += pts
        session["node"] = next_key
        next_node = CASES[case_id]["nodes"][next_key]
        if "end" in next_node:
            finish_case(user_id, case_id, session["score"])
            text = ending_text(user_id, case_id, next_key, session["score"])
            SESSIONS.pop(user_id, None)
            await query.edit_message_text(
                text,
                parse_mode=ParseMode.HTML,
                reply_markup=ending_keyboard(case_id),
            )
            return
        text = (
            f"{CASES[case_id]['emoji']} <b>{CASES[case_id]['title']}</b>\n\n"
            f"اخترت: <i>{label}</i>\n\n➖➖➖\n{next_node['text']}"
        )
        await query.edit_message_text(
            text,
            parse_mode=ParseMode.HTML,
            reply_markup=choices_keyboard(case_id, next_key, next_node["choices"]),
        )
        return

    await query.edit_message_text(
        "حصلت مشكلة في الزرار ده. ابدأ من /cases",
        parse_mode=ParseMode.HTML,
    )


def main():
    if not TOKEN:
        raise SystemExit("مفيش توكن: حط CASE_BOT_TOKEN في Secrets")
    app = Application.builder().token(TOKEN).build()
    app.add_handler(CommandHandler("start", cmd_start))
    app.add_handler(CommandHandler("help", cmd_help))
    app.add_handler(CommandHandler("cases", cmd_cases))
    app.add_handler(CommandHandler("case", cmd_case))
    app.add_handler(CommandHandler("score", cmd_score))
    app.add_handler(CallbackQueryHandler(on_button))
    log.info("البوت شغال...")
    app.run_polling(drop_pending_updates=True, allowed_updates=["message", "callback_query"])


if __name__ == "__main__":
    main()
