# خطوات التشغيل (لمهاب) — بوت السيرة الذاتية

## ١) اعمل ريبو جديد
- GitHub → New repository → الاسم: `mohab-bots` → Public → Create.
- الريبو ده هيشيل بوت السيرة الذاتية (فولدر `cv-bot/`) وأي بوت تاني بعد كده.

## ٢) ارفع الملفات (Upload files)
من صفحة الريبو: **Add file → Upload files**، وارفع:

```
cv-bot/bot.py
cv-bot/requirements.txt
cv-bot/README.md
cv-bot/SETUP_AR.md
cv-bot/data/state.json
.github/workflows/cv-bot.yml
```

مهم: المسار لازم يبقى زي ما هو بالظبط، ومجلد `.github` لازم يبقى في جذر الريبو مش جوه `cv-bot`.

## ٣) اعمل البوت من BotFather
- تيليجرام → @BotFather → `/newbot` → اسم ويوزر نيم للبوت → هيبعتلك التوكن (شكله `123456:ABC...`).
- خد التوكن ده للخطوة اللي بعدها.

## ٤) ضيف الـ Secrets
الريبو → **Settings → Secrets and variables → Actions → New repository secret**:

| الاسم | القيمة |
|---|---|
| `CV_BOT_TOKEN` | التوكن من BotFather |
| `OWNER_ID` | رقمك في تيليجرام (من @userinfobot) |
| `VODAFONE_CASH_NUMBER` | رقم المحفظة اللي الفلوس توصل عليها (فودافون كاش أو اتصالات كاش). سيب اسم المتغير زي ما هو |
| `PRICE` | سعر التحميل بالجنيه (مثال: 15) |

## ٥) اسمح للـ workflow يكتب في الريبو (خطوة مهمة)
الريبو → **Settings → Actions → General → Workflow permissions** → اختار
**Read and write permissions** → Save.

ده اللي بيخلي البوت يحفظ `data/state.json` في الريبو بعد كل تشغيل.
**من غيره البيانات (المدفوعات والفتحات) بتضيع لما البوت يقفل** — وده كان بيحصل في البوت القديم.

## ٦) شغّله
الريبو → تبويب **Actions** → **cv-bot** → **Run workflow**.

بعد كده بيشتغل لوحده كل ٣٠ دقيقة. أول ما تشغله: افتح البوت في تيليجرام واكتب `/start`.

## ملاحظات
- البوت مش شغال ٢٤ ساعة متواصلة: بيشتغل ~٢٥ دقيقة كل نص ساعة. الرسايل اللي تتبعت وهو مقفول
  بتستنى وتتجاوب أول ما يرجع (تيليجرام بيحفظها ٢٤ ساعة).
- الأسعار والفتحات: `/price 20` لتغيير السعر، `/pending` للطلبات، `/unlock <user_id>` لفتح التحميل.
- لو الـ Actions وقف لوحده بعد فترة سكون، دوس **Run workflow** تاني (بيحصل في الريبوهات المجانية).
