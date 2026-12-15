# سايبر تولز — بوت أدوات أمنية بالعربي 🛡

بوت تيليجرام فيه ٢٢ أداة أمنية شغالة فعليًا + ١٦ أمر إدارة جروب، وموقع جاهز للنشر على GitHub Pages.

## الملفات

| الملف | إيه هو |
|---|---|
| `bot.py` | البوت كامل (بايثون + python-telegram-bot) |
| `bot.py.txt` | نفس الملف بنسخة `.txt` — لو تيليجرام مش بيوصّل `.py` |
| `requirements.txt` | المكتبة المطلوبة |
| `.github/workflows/bot.yml` | التشغيل التلقائي على GitHub Actions |
| `index.html` | الموقع: الأدوات + الأوامر + التنصيب |
| `SETUP_AR.md` | خطوات التشغيل بالتفصيل |

## الأدوات (٨٣)

باسوردات: `/pass` `/strength` `/passphrase` `/pin` `/breach` `/weaklist`
تشفير وترميز: `/hash` `/md5` `/sha256` `/hmac` `/hashid` `/encode` `/decode` `/base32` `/base58` `/binary` `/jwt` `/totp`
فحص وتصيد: `/link` `/phish` `/prepublish` `/redact` `/card` `/iban` `/email` `/phone` `/nationalid` `/extract`
شبكة ووقت: `/subnet` `/ip` `/mac` `/domain` `/puny` `/dns` `/headers` `/ports` `/timestamp` `/now` `/uuid`
نصوص وبيانات: `/json` `/count` `/slug` `/sort` `/entropy` `/unixperm` `/httpstatus` `/mime` `/cron`
بروفايل: `/me` `/profile` `/id` + بصمة ملف (ابعت الملف)

كل أداة ليها **أمر عربي** كمان (مثال: `/باسورد` بدل `/pass`، `/لينك` بدل `/link`).
تيليجرام مايعرضش الأوامر العربي في قايمة الأوامر (لازم a-z0-9_)، بس البوت بيفهمها لما تتكتب كنص عادي.

## أوامر الجروبات (٣٦)

أعضاء: `/kick` `/ban` `/unban` `/mute` `/unmute` `/warn` `/warns` `/mywarns` `/resetwarns` `/warnlimit`
جروب: `/setwelcome` `/welcome` `/setgoodbye` `/goodbye` `/setrules` `/rules` `/del` `/pin` `/unpin` `/silence` `/unsilence` `/settitle` `/setdesc` `/invitelink` `/chatinfo` `/stats`
معلومات وأدوار: `/whois` `/profile` `/me` `/id` `/admins` `/promote` `/demote` `/admin`
تشغيل/إيقاف البوت في الجروب: `/قفل` و `/فتح` (أو `/lockbot` `/unlockbot`)

## التشغيل

راجع [`SETUP_AR.md`](SETUP_AR.md) — ٧ خطوات، من غير سيرفر.

**التوكن:** مكانه الوحيد هو GitHub Secrets باسم `TELEGRAM_BOT_TOKEN`. متحطهوش في الكود ولا في أي شات.

## الخصوصية

البوت مابيخزّنش رسايل ولا بيانات. كل الحسابات بتحصل في اللحظة. التحذيرات ورسالة الترحيب والتحقق من الاشتراك في الذاكرة وبيتصفّروا مع كل إعادة تشغيل.

مفيش أدوات هجومية: لا اختراق، لا تخمين باسوردات، لا رسايل جماعية، ولا جمع بيانات أعضاء.
