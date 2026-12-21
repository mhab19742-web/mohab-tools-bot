/* مسار تعليم الأمان — بيانات الإضافات: سيناريو عملي لكل مرحلة، بطاقات مراجعة، الاختبار النهائي الشامل */
/* بيعتمد على Q من quiz-data.js (بيتحمّل قبله) */

/* ===== سيناريو عملي صغير لكل مرحلة ===== */
window.LEARN_SCENARIO = {
  s1: {
    t: { ar: 'موقع مش بيفتح عندك، وبيفتح عند غيرك', en: 'A site will not load for you but loads for someone else' },
    steps: [
      { ar: 'من التيرمنال جرّب ping على الدومين: لو بيرد، يبقى الاسم بيتحوّل لرقم والاتصال واصل.', en: 'From the terminal, ping the domain: if it answers, the name resolves and the connection works.' },
      { ar: 'جرّب nslookup على نفس الدومين، وقارن الرد باللي المتصفح بيحاول يفتحه.', en: 'Run nslookup on the same domain and compare the reply with what the browser is opening.' },
      { ar: 'افتح F12 ثم Network، وشوف كود الحالة: 404 مشكلة مسار، 500 مشكلة سيرفر، ومفيش رد خالص مشكلة شبكة أو DNS.', en: 'Open F12 then Network and read the status: 404 is a path problem, 500 is a server problem, no reply at all is network or DNS.' }
    ],
    why: { ar: 'التشخيص بالترتيب بيوفّر وقت: تعرف المشكلة عندك ولا عند السيرفر قبل ما تغيّر أي حاجة.', en: 'Diagnosing in order saves time: you know whether the problem is yours or the server is before changing anything.' }
  },
  s2: {
    t: { ar: 'القرص اتملى ومش عارف إيه اللي واخد المساحة', en: 'The disk is full and you do not know what is taking the space' },
    steps: [
      { ar: 'du -sh * جوه الفولدر اللي بتشك فيه، ورتّب الناتج بـ sort -h.', en: 'Run du -sh * inside the folder you suspect, then sort the output with sort -h.' },
      { ar: 'find . -type f -size +100M عشان تلاقي الملفات الكبيرة على طول.', en: 'Run find . -type f -size +100M to find the big files straight away.' },
      { ar: 'grep -r على اسم قديم أو كلمة معروفة عشان تلاقي نسخ ومنسوخات مش محتاجها.', en: 'grep -r for an old name or a known word to find copies you no longer need.' }
    ],
    why: { ar: 'الأوامر دي بتشتغل على أي سيرفر لينكس من غير أي أداة زيادة، وده اللي بتحتاجه في الشغل الحقيقي.', en: 'These commands work on any Linux box with nothing extra installed, which is what real work needs.' }
  },
  s3: {
    t: { ar: 'واحد قالك إنه شاف بيانات حساب تاني بمجرد ما غيّر رقم في الرابط', en: 'Someone says they saw another account data by changing a number in the URL' },
    steps: [
      { ar: 'جرّب الحكاية على نسخة تجريبية من موقعك إنت، مش على موقع حد تاني.', en: 'Try it on a test copy of your own site, never on someone else site.' },
      { ar: 'اعمل حسابين، وسجّل دخول بالتاني، وغيّر رقم الحساب في الطلب للأول.', en: 'Create two accounts, sign in with the second, and change the account id in the request to the first.' },
      { ar: 'لو ظهرت بيانات الحساب الأول، يبقى ده IDOR: السيرفر بيسأل «مين مسجّل» ومش بيسأل «مسموح له يفتح ده».', en: 'If the first account data appears, that is IDOR: the server asks who is signed in, not whether that user may open this.' }
    ],
    why: { ar: 'الإصلاح إن كل طلب يتأكد إن المستخدم الحالي مالك المورد ده، مش بس إنه داخل بحساب.', en: 'The fix is that every request checks the current user owns that record, not only that they are signed in.' }
  },
  s4: {
    t: { ar: 'أول تحدي CTF وواقف مش عارف تبدأ منين', en: 'Your first CTF challenge and you are stuck at the start' },
    steps: [
      { ar: 'اقرا اسم التحدي والوصف والفئة، واكتب كل معطى عندك في نوتة.', en: 'Read the challenge name, description and category, and write every fact you have into a note.' },
      { ar: 'ابص على الحاجات الظاهرة الأول: صفحة، ملف، رسالة، سكربت — من غير تخمين عشوائي.', en: 'Look at what is in front of you first: a page, a file, a message, a script, with no random guessing.' },
      { ar: 'جرّب فرضية واحدة في المرة، واكتب إيه اللي حصل حتى لو فشلت.', en: 'Test one hypothesis at a time and write down what happened even when it fails.' },
      { ar: 'خد تلميح واحد بس لما تقف فعلًا، وبعده كمّل لوحدك.', en: 'Take one hint only when you are truly stuck, then carry on yourself.' }
    ],
    why: { ar: 'اللي بتتعلمه مش الحل نفسه، هو طريقة التفكير والتوثيق — ودي اللي هتحتاجها في الشغل.', en: 'What you are learning is not the answer, it is the thinking and the notes, and that is what the job needs.' }
  },
  s5: {
    t: { ar: 'إيميل من «البنك» بيقول حسابك هيتقفل خلال ٢٤ ساعة', en: 'An email from the bank says your account closes in 24 hours' },
    steps: [
      { ar: 'بص على العنوان الحقيقي للراسل مش الاسم الظاهر، وقارنه بدومين البنك.', en: 'Look at the real sender address, not the display name, and compare it with the bank domain.' },
      { ar: 'متفتحش اللينك. افتح تطبيق البنك أو موقعه الرسمي اللي بتستخدمه دايمًا، وشوف الحساب من هناك.', en: 'Do not open the link. Open the bank app or its official site you always use and check the account there.' },
      { ar: 'لو لسه محتاج تأكيد، اتصل بالبنك على الرقم اللي على الكارت أو على الموقع الرسمي.', en: 'If you still need to confirm, call the bank on the number on your card or on the official site.' },
      { ar: 'بلّغ عن الرسالة وامسحها، ومتشاركهاش مع حد على إنها حقيقية.', en: 'Report the message, delete it, and do not pass it on as real.' }
    ],
    why: { ar: 'الاستعجال والخوف هو سلاح الرسالة، والتحقق من طريق تاني بيكسره.', en: 'Urgency and fear are the message weapon, and checking through another route breaks it.' }
  },
  s6: {
    t: { ar: 'لقيت ثغرة في موقع شركة عندها برنامج مكافآت', en: 'You found a weakness in a company that runs a bounty program' },
    steps: [
      { ar: 'اقرا الـscope الأول: أنهي نطاقات مسموحة، وأنهي أنواع ضعف مقبولة، وأنهي حاجات ممنوعة.', en: 'Read the scope first: which domains are allowed, which weakness types are accepted, what is out of bounds.' },
      { ar: 'أكّد الضعف على حسابين من حسابينك إنت، وبأقل أثر ممكن، من غير ما تاخد بيانات حد.', en: 'Confirm it with two accounts that are yours, with the least impact, without taking anyone data.' },
      { ar: 'صوّر الخطوات: الطلب، الرد، والتاريخ، وشيل أي بيانات شخصية.', en: 'Capture the steps: request, response and date, and strip any personal data.' },
      { ar: 'اكتب التقرير بالقالب: ملخص، خطوات، أثر، شدة، إصلاح — وابعته من القناة الرسمية بس.', en: 'Write the report with the template: summary, steps, impact, severity, fix, and send it through the official channel only.' }
    ],
    why: { ar: 'التقرير الواضح هو اللي بيتصلّح فعلًا، والالتزام بالـscope هو اللي بيخلي شغلك قانوني ومقبول.', en: 'A clear report is what actually gets fixed, and staying inside the scope is what keeps the work legal and welcome.' }
  }
};

/* ===== بطاقات مراجعة قبل كل اختبار ===== */
window.LEARN_REVIEW = {
  s1: [
    { f: { ar: 'IP', en: 'IP' }, b: { ar: 'عنوان رقمي لكل جهاز على الشبكة. الخاص جوه بيتك (192.168.x.x)، والعام هو اللي بيطلع بيه الراوتر للإنترنت.', en: 'A numeric address for a device on a network. Private ones stay inside your home (192.168.x.x); the public one is how the router reaches the internet.' } },
    { f: { ar: 'DNS', en: 'DNS' }, b: { ar: 'دفتر أسماء الإنترنت: بيترجم اسم الموقع لرقم IP.', en: 'The internet phone book: it turns a site name into an IP address.' } },
    { f: { ar: 'HTTP', en: 'HTTP' }, b: { ar: 'بروتوكول الطلب والرد بين المتصفح والسيرفر: طلب، هيدرز، ورد بكود حالة.', en: 'The request and response protocol between browser and server: a request, headers, and a response with a status code.' } },
    { f: { ar: '200 · 301 · 404 · 500', en: '200 · 301 · 404 · 500' }, b: { ar: 'نجح · اتحوّل لمكان تاني · مش موجود · خطأ في السيرفر.', en: 'OK · moved elsewhere · not found · server error.' } },
    { f: { ar: 'HTTPS و TLS', en: 'HTTPS and TLS' }, b: { ar: 'اتصال مشفّر بشهادة. القفل معناه الاتصال آمن، مش معناه الموقع أمين.', en: 'An encrypted connection with a certificate. The padlock means the connection is secure, not that the site is honest.' } },
    { f: { ar: 'البورت', en: 'Port' }, b: { ar: 'رقم بيحدد الخدمة على الجهاز: ٤٤٣ لـHTTPS و٨٠ لـHTTP.', en: 'A number that names the service on a machine: 443 for HTTPS, 80 for HTTP.' } }
  ],
  s2: [
    { f: { ar: 'pwd · cd · ls -la', en: 'pwd · cd · ls -la' }, b: { ar: 'مكانك الحالي · التنقل · كل الملفات بالمخفي والصلاحيات.', en: 'Where you are · move · every file including hidden ones with permissions.' } },
    { f: { ar: 'chmod', en: 'chmod' }, b: { ar: 'بيغيّر صلاحيات الملف: r قراية، w كتابة، x تنفيذ.', en: 'Changes file permissions: r read, w write, x execute.' } },
    { f: { ar: 'grep', en: 'grep' }, b: { ar: 'بيدوّر عن نص أو نمط جوه الملفات، ومع -r جوه فولدر كامل.', en: 'Searches files for text or a pattern, and with -r across a whole folder.' } },
    { f: { ar: '| البايب', en: '| the pipe' }, b: { ar: 'بياخد خرج أمر ويدخّله كدخل للأمر اللي بعده.', en: 'Takes one command output and feeds it as input to the next.' } },
    { f: { ar: 'sudo', en: 'sudo' }, b: { ar: 'تشغيل أمر بصلاحيات المدير. استخدمه بأقل قدر ممكن.', en: 'Runs a command with admin rights. Use it as little as possible.' } },
    { f: { ar: 'ss -tulpn', en: 'ss -tulpn' }, b: { ar: 'بيوريك البورتات المفتوحة والبرامج اللي فاتحاها.', en: 'Shows the open ports and which programs hold them.' } }
  ],
  s3: [
    { f: { ar: 'SQL Injection', en: 'SQL injection' }, b: { ar: 'إدخال من المستخدم بيوصل لاستعلام قاعدة البيانات من غير تحقق، فيغيّر معنى الاستعلام.', en: 'User input reaches a database query unchecked, so it changes what the query means.' } },
    { f: { ar: 'XSS', en: 'XSS' }, b: { ar: 'كود بيتنفّذ في متصفح زائر تاني، مش في متصفحك.', en: 'Code that runs in another visitor browser, not yours.' } },
    { f: { ar: 'IDOR', en: 'IDOR' }, b: { ar: 'تغيير معرّف في الطلب بيديك بيانات مش بتاعتك، لأن مفيش تحقق ملكية.', en: 'Changing an id in a request gives you records that are not yours, because ownership is never checked.' } },
    { f: { ar: 'CSRF', en: 'CSRF' }, b: { ar: 'موقع تاني بيخلي متصفحك يبعت طلب باسمك وإنت مش قاصد.', en: 'Another site makes your browser send a request as you without you meaning to.' } },
    { f: { ar: 'SSRF', en: 'SSRF' }, b: { ar: 'السيرفر نفسه بيتجبّر يطلب عنوان جوه شبكته الداخلية.', en: 'The server itself is pushed into requesting an address inside its own network.' } },
    { f: { ar: 'Authentication و Authorization', en: 'Authentication vs authorization' }, b: { ar: 'مين إنت، ومسموح لك تعمل إيه. أغلب الثغرات في التاني.', en: 'Who you are, and what you may do. Most weaknesses sit in the second.' } }
  ],
  s4: [
    { f: { ar: 'CTF', en: 'CTF' }, b: { ar: 'مسابقة تحديات أمنية في بيئة مخصصة ومسموح بيها.', en: 'A security challenge competition on a dedicated environment you are allowed to attack.' } },
    { f: { ar: 'Flag', en: 'Flag' }, b: { ar: 'نص بيثبت إنك وصلت للحل، وبيتسلّم للمنصة.', en: 'A string that proves you reached the answer, submitted to the platform.' } },
    { f: { ar: 'Scope', en: 'Scope' }, b: { ar: 'حدود المسموح: أنهي نطاقات وأنواع — أي حاجة براه ممنوعة.', en: 'The allowed boundary: which domains and types. Anything outside is off limits.' } },
    { f: { ar: 'Writeup', en: 'Writeup' }, b: { ar: 'توثيق خطوات الحل: مفيد لك بعد شهور، ومفيد لغيرك.', en: 'Notes on how you solved it: useful to you months later, and to others.' } },
    { f: { ar: 'Hint', en: 'Hint' }, b: { ar: 'تلميح من المنصة، خده لما تقف فعلًا مش من أول دقيقة.', en: 'A platform hint; take it when you are truly stuck, not in the first minute.' } },
    { f: { ar: 'Recon', en: 'Recon' }, b: { ar: 'جمع المعلومات عن الهدف أول حاجة، جوه الحدود المسموح بيها.', en: 'Gathering information about the target first, inside the allowed boundary.' } }
  ],
  s5: [
    { f: { ar: 'مدير باسوردات', en: 'Password manager' }, b: { ar: 'باسورد مختلف لكل حساب، ومش محتاج تحفظهم كلهم.', en: 'A different password per account, with none of them to memorize.' } },
    { f: { ar: '2FA', en: '2FA' }, b: { ar: 'خطوة تانية بعد الباسورد. تطبيق أو مفتاح أمان أقوى بكتير من رسالة SMS.', en: 'A second step after the password. An app or a security key is far stronger than SMS.' } },
    { f: { ar: 'Have I Been Pwned', en: 'Have I Been Pwned' }, b: { ar: 'بتشوف إيميلك ظهر في تسريب معروف ولا لأ.', en: 'Check whether your email appeared in a known breach.' } },
    { f: { ar: 'قاعدة ٣-٢-١', en: 'The 3-2-1 rule' }, b: { ar: '٣ نسخ من الباك أب، على وسطين مختلفين، وواحدة برّه المكان.', en: 'Three backup copies, on two different media, one of them off site.' } },
    { f: { ar: 'شبكة الزوار', en: 'Guest network' }, b: { ar: 'شبكة منفصلة للضيوف وأجهزة البيت الذكية، بعيد عن أجهزتك المهمة.', en: 'A separate network for guests and smart home devices, away from your important machines.' } },
    { f: { ar: 'تحديث الراوتر', en: 'Router updates' }, b: { ar: 'أشهر ثغرة في البيت: راوتر قديم بباسورد افتراضي ولوحة إدارة مفتوحة.', en: 'The most common home weakness: an old router with a default password and an open admin page.' } }
  ],
  s6: [
    { f: { ar: 'عنوان التقرير', en: 'Report title' }, b: { ar: 'نوع الضعف + المكان، في سطر واحد يفهمه القارئ على طول.', en: 'The weakness type plus the place, in one line a reader understands immediately.' } },
    { f: { ar: 'خطوات إعادة الإنتاج', en: 'Reproduction steps' }, b: { ar: 'خطوات مرقّمة أي حد يمشيها ويشوف نفس النتيجة.', en: 'Numbered steps anyone can follow and see the same result.' } },
    { f: { ar: 'الأثر', en: 'Impact' }, b: { ar: 'إيه اللي بيحصل فعلًا: بيانات مين، وكام حساب، وإيه الضرر.', en: 'What actually happens: whose data, how many accounts, what damage.' } },
    { f: { ar: 'CVSS', en: 'CVSS' }, b: { ar: 'درجة شدة معيارية. التبرير اللي جنبها أهم من الرقم نفسه.', en: 'A standard severity score. The reasoning beside it matters more than the number.' } },
    { f: { ar: 'الإصلاح', en: 'The fix' }, b: { ar: 'التغيير المطلوب في الكود أو الإعداد، ومعاه اختبار يمنع رجوع الضعف.', en: 'The change needed in code or config, plus a test that stops the weakness coming back.' } },
    { f: { ar: 'security.txt', en: 'security.txt' }, b: { ar: 'ملف على الموقع بيقولك تبعت البلاغ فين بدل ما تدوّر.', en: 'A file on the site that says where to send a report instead of hunting for a contact.' } }
  ]
};

/* ===== الاختبار النهائي الشامل: ٢٠ سؤال من الست مراحل ===== */
window.LEARN_FINAL = [
  Q('أول حاجة بتحصل لما تكتب اسم موقع في المتصفح إيه؟', 'What happens first when you type a site name in the browser?',
    [['المتصفح بيبعت الطلب على طول', 'The browser sends the request right away'],
     ['الاسم بيتحوّل لرقم IP عن طريق DNS', 'The name is turned into an IP by DNS'],
     ['السيرفر بيبعت الشهادة', 'The server sends its certificate'],
     ['الراوتر بيفتح البورت', 'The router opens the port']], 1,
    'المتصفح محتاج رقم IP الأول، وDNS هو اللي بيجيبله الرقم من الاسم.',
    'The browser needs an IP first, and DNS is what gives it the address for the name.',
    { 0: ['مش هيقدر يبعت الطلب قبل ما يعرف السيرفر فين.', 'It cannot send the request before it knows where the server is.'],
      2: ['الشهادة بتيجي بعد ما الاتصال يبدأ.', 'The certificate comes after the connection starts.'],
      3: ['الراوتر مش بيفتح بورتات للسيرفرات الخارجية.', 'A router does not open ports for outside servers.'] }),

  Q('كود الحالة 403 معناه إيه؟', 'What does status code 403 mean?',
    [['مفيش صفحة بالمسار ده', 'No page exists at that path'],
     ['السيرفر واقع', 'The server is down'],
     ['السيرفر فاهم الطلب بس رافض يديه لك', 'The server understood the request but refuses to serve it'],
     ['الصفحة اتحوّلت لمكان تاني', 'The page moved elsewhere']], 2,
    '403 ممنوع: الطلب سليم بس مفيش صلاحية. اللي مش موجود 404، والتحويل 301.',
    '403 forbidden: the request is fine but you lack permission. Missing is 404 and a redirect is 301.',
    { 0: ['ده 404.', 'That is 404.'], 1: ['وقوع السيرفر 500.', 'A server failure is 500.'],
      3: ['التحويل 301 أو 302.', 'A redirect is 301 or 302.'] }),

  Q('القفل في المتصفح بيثبت إيه بالظبط؟', 'What does the browser padlock actually prove?',
    [['إن الموقع أمين ومش محتال', 'That the site is honest and not a scam'],
     ['إن الاتصال مشفّر لصاحب الشهادة', 'That the connection is encrypted to the certificate holder'],
     ['إن الموقع مفيهوش ثغرات', 'That the site has no weaknesses'],
     ['إن الموقع مسجّل في مصر', 'That the site is registered in Egypt']], 1,
    'القفل معناه تشفير وشهادة سليمة، ومش بيقول أي حاجة عن نيّة صاحب الموقع.',
    'The padlock means encryption and a valid certificate; it says nothing about the owner intent.',
    { 0: ['مواقع الاحتيال بتحط HTTPS عادي.', 'Scam sites use HTTPS too.'],
      2: ['التشفير مش بيمنع ثغرات الموقع.', 'Encryption does not prevent site weaknesses.'],
      3: ['الشهادة مالهاش علاقة بمكان التسجيل.', 'A certificate has nothing to do with where a site is registered.'] }),

  Q('أنهي أمر بيعرض الملفات المخفية مع الصلاحيات؟', 'Which command lists hidden files with their permissions?',
    [['ls', 'ls'], ['ls -la', 'ls -la'], ['pwd', 'pwd'], ['cat', 'cat']], 1,
    '-a بتعرض المخفي، و-l بتعرض الصلاحيات والمالك والحجم.',
    '-a shows hidden files, -l shows permissions, owner and size.',
    { 0: ['ls لوحدها بتعرض الأسماء بس من غير المخفي.', 'Plain ls shows names only, without hidden files.'],
      2: ['pwd بتقولك مكانك الحالي.', 'pwd prints your current directory.'],
      3: ['cat بتطبع محتوى ملف.', 'cat prints a file content.'] }),

  Q('عايز تدوّر عن كلمة جوه كل الملفات في فولدر وكل اللي تحته؟', 'You want to search for a word inside every file in a folder and below it?',
    [['grep -r "الكلمة" .', 'grep -r "word" .'], ['cat .', 'cat .'], ['chmod -R .', 'chmod -R .'], ['du -sh .', 'du -sh .']], 0,
    '-r معناها recursive: بيدوّر في الفولدر وكل الفولدرات اللي جواه.',
    '-r means recursive: it searches the folder and every folder inside it.',
    { 1: ['cat على فولدر بيرجع خطأ.', 'cat on a folder just errors.'],
      2: ['chmod بيغيّر صلاحيات، مش بيدوّر.', 'chmod changes permissions, it does not search.'],
      3: ['du بيقيس المساحة.', 'du measures disk usage.'] }),

  Q('chmod 600 على ملف معناه إيه؟', 'What does chmod 600 on a file mean?',
    [['الكل يقدر يقراه', 'Everyone can read it'],
     ['صاحبه يقرا ويكتب، والباقي ممنوع تمامًا', 'The owner can read and write, everyone else has nothing'],
     ['صاحبه ينفّذه بس', 'Only the owner can execute it'],
     ['الملف بقى مخفي', 'The file becomes hidden']], 1,
    '٦ = قراية + كتابة لصاحب الملف، والصفرين معناهم مفيش صلاحية للمجموعة ولا للناس.',
    '6 is read plus write for the owner, and the two zeros give the group and others nothing.',
    { 0: ['الكل هيبقى ٦٦٦.', 'Everyone would be 666.'],
      2: ['التنفيذ بيبقى ١، والرقم هنا ٦.', 'Execute is 1, and this number is 6.'],
      3: ['الإخفاء بيبدأ باسم الملف، مش بالصلاحيات.', 'Hiding is about the file name, not permissions.'] }),

  Q('الفرق بين authentication و authorization إيه؟', 'What is the difference between authentication and authorization?',
    [['الاتنين نفس الحاجة', 'They are the same thing'],
     ['الأول: مين إنت. التاني: مسموح لك تعمل إيه', 'First: who you are. Second: what you may do'],
     ['الأول للسيرفرات والتاني للموبايل', 'The first is for servers, the second for phones'],
     ['الأول للباسورد والتاني للإيميل', 'The first is the password, the second the email']], 1,
    'الدخول بيثبت هويتك، والصلاحيات بتحدد اللي مسموح لك بيه — وأغلب الثغرات في التاني.',
    'Signing in proves who you are; permissions decide what you may do, and most weaknesses sit in the second.',
    { 0: ['الدخول ممكن ينجح وبعدها كل حاجة ممنوعة.', 'You can sign in and still be denied everything.'],
      2: ['المفهومين على أي نظام.', 'Both apply on any system.'],
      3: ['الاتنين مالهمش علاقة ببعض بالشكل ده.', 'Neither maps to password or email like that.'] }),

  Q('واحد غيّر رقم الحساب في الرابط وشاف بيانات حساب تاني. ده إيه؟', 'Someone changed the account id in a URL and saw another account data. What is that?',
    [['XSS', 'XSS'], ['IDOR', 'IDOR'], ['CSRF', 'CSRF'], ['DDoS', 'DDoS']], 1,
    'IDOR: معرّف بيتغيّر والسيرفر مش بيتأكد إن المستخدم مالك السجل ده.',
    'IDOR: an id can be swapped and the server never checks the user owns that record.',
    { 0: ['XSS كود بيتنفّذ في المتصفح.', 'XSS runs code in the browser.'],
      2: ['CSRF بيستغل متصفحك وإنت مسجّل.', 'CSRF abuses your signed-in browser.'],
      3: ['DDoS إغراق بالطلبات.', 'DDoS is flooding with requests.'] }),

  Q('XSS بيأثر على مين بشكل أساسي؟', 'Who does XSS mainly affect?',
    [['على السيرفر نفسه', 'The server itself'],
     ['على متصفح الزوار اللي بيفتحوا الصفحة', 'The browsers of visitors who open the page'],
     ['على الراوتر', 'The router'],
     ['على قاعدة البيانات بس', 'Only the database']], 1,
    'الكود بيتنفّذ في متصفح اللي بيفتح الصفحة، فبيوصل لجلسة الزائر وبياناته.',
    'The code runs in the browser of whoever opens the page, so it reaches that visitor session and data.',
    { 0: ['السيرفر بيبعت الكود، اللي بيتأثر المتصفح.', 'The server sends the code; the browser is what runs it.'],
      2: ['الراوتر مش داخل في الموضوع.', 'The router is not involved.'],
      3: ['قاعدة البيانات مكان التخزين، مش مكان التنفيذ.', 'The database stores data, it does not execute this.'] }),

  Q('Burp Repeater بيستخدم لإيه؟', 'What is Burp Repeater for?',
    [['بيشفّر الترافيك', 'It encrypts traffic'],
     ['بتعدّل الطلب وتبعته تاني وتشوف الرد', 'You edit a request, resend it, and read the response'],
     ['بيعمل باك أب للسيرفر', 'It backs up the server'],
     ['بيولّد باسوردات', 'It generates passwords']], 1,
    'Repeater بياخد الطلب زي ما هو، تعدّله، تبعته كذا مرة، وتقارن الردود — ده أساس اختبار أي ضعف.',
    'Repeater takes the request as is, lets you change it, resend it many times and compare responses, which is the base of testing any weakness.',
    { 0: ['التشفير وظيفة HTTPS مش Burp.', 'Encryption is HTTPS, not Burp.'],
      2: ['مش وظيفته خالص.', 'Not its job at all.'],
      3: ['مولّد الباسورد حاجة تانية.', 'A password generator is something else.'] }),

  Q('قبل أي تدريب أو اختبار، أهم حاجة تتأكد منها إيه؟', 'Before any practice or test, what matters most to confirm?',
    [['إن الأداة اللي معاك أحدث نسخة', 'That your tool is the latest version'],
     ['إنك مسموح لك بالهدف ده بشكل واضح', 'That you are clearly allowed to work on this target'],
     ['إن الإنترنت سريع', 'That the internet is fast'],
     ['إن الجهاز قوي', 'That the machine is powerful']], 1,
    'الإذن المكتوب أو نطاق التدريب الرسمي هو الفرق بين تدريب وجريمة، قبل أي حاجة تانية.',
    'Written permission or an official training scope is the line between practice and a crime, before anything else.',
    { 0: ['الأداة المحدّثة مفيدة بس مش هي الفرق القانوني.', 'An updated tool helps but is not the legal line.'],
      2: ['السرعة مش شرط ولا إذن.', 'Speed is neither required nor permission.'],
      3: ['قوة الجهاز مالهاش علاقة بالمسموح.', 'Machine power says nothing about permission.'] }),

  Q('الـ flag في CTF معناه إيه؟', 'What is a flag in a CTF?',
    [['علامة إنك خلّصت الوقت', 'A marker that time is up'],
     ['نص بيثبت إنك وصلت للحل وبتسلّمه للمنصة', 'A string proving you reached the answer, submitted to the platform'],
     ['اسم الفريق', 'The team name'],
     ['تلميح من المنصة', 'A hint from the platform']], 1,
    'الـflag هو الدليل على الحل، وشكله غالبًا زي flag{...}، وبيتسلّم في خانة الإجابة.',
    'The flag is the proof of the solution, usually shaped like flag{...}, submitted in the answer box.',
    { 0: ['الوقت بيتقاس لوحده.', 'Time is tracked separately.'],
      2: ['اسم الفريق حاجة تانية.', 'A team name is something else.'],
      3: ['التلميح مساعدة، مش إجابة.', 'A hint is help, not an answer.'] }),

  Q('وقفت في تحدي ومش عارف تكمّل. أحسن خطوة؟', 'You are stuck in a challenge. Best next step?',
    [['تقفّل التحدي وتسيبه', 'Close it and leave it'],
     ['تراجع ملاحظاتك وتجرّب فرضية جديدة، وخد تلميح واحد لو لزم', 'Review your notes, test a new hypothesis, and take one hint if needed'],
     ['تجرّب عشوائي على كل حاجة', 'Try everything at random'],
     ['تسأل حد يديك الحل كامل', 'Ask someone for the full answer']], 1,
    'المراجعة والفرضية الواحدة هي طريقة الشغل الحقيقية، والتلميح الواحد جزء من التدريب.',
    'Reviewing and one hypothesis at a time is how the work is really done, and one hint is part of training.',
    { 0: ['الانسحاب بيضيّع أهم جزء من التعلم.', 'Quitting loses the most important part of the learning.'],
      2: ['العشوائية بتضيّع وقت من غير ما تفهم.', 'Random attempts burn time without understanding.'],
      3: ['الحل الكامل بيقفل التعلم.', 'A full answer shuts the learning down.'] }),

  Q('ليه تكرار نفس الباسورد أخطر من باسورد ضعيف؟', 'Why is reusing one password worse than a weak password?',
    [['لأنه أسهل في الكتابة', 'Because it is easier to type'],
     ['لأن تسريب واحد بيفتح كل الحسابات اللي فيها نفس الباسورد', 'Because one breach opens every account that shares it'],
     ['لأنه بيبطّأ الجهاز', 'Because it slows the machine'],
     ['مفيش فرق', 'There is no difference']], 1,
    'التسريبات بتحصل باستمرار، وباسورد واحد متكرر معناه إن تسريب واحد يساوي كل حساباتك.',
    'Breaches happen constantly, and one reused password means a single breach equals all your accounts.',
    { 0: ['السهولة مش هي المشكلة الأمنية.', 'Ease is not the security problem.'],
      2: ['مفيش علاقة بالسرعة.', 'Nothing to do with speed.'],
      3: ['الفرق كبير جدًا.', 'The difference is very large.'] }),

  Q('أنهي طريقة تحقق بخطوتين أقوى؟', 'Which second factor is strongest?',
    [['رسالة SMS بكود', 'An SMS code'],
     ['تطبيق مصادقة أو مفتاح أمان', 'An authenticator app or a security key'],
     ['سؤال أمان', 'A security question'],
     ['كود على الإيميل', 'A code by email']], 1,
    'التطبيق والمفتاح مش بيتبعتوا على شبكة، فمش بيتعرضوا لاعتراض الرسائل ولا لتبديل الشريحة.',
    'An app or a key is not sent over a network, so it is not exposed to message interception or SIM swap.',
    { 0: ['SMS بيتعرض للاعتراض وتبديل الشريحة.', 'SMS is exposed to interception and SIM swap.'],
      2: ['سؤال الأمان غالبًا معروف أو سهل التخمين.', 'A security question is often known or easy to guess.'],
      3: ['كود الإيميل بيتعتمد على أمان إيميلك.', 'An email code depends on your email being secure.'] }),

  Q('قاعدة ٣-٢-١ في الباك أب معناها إيه؟', 'What does the 3-2-1 backup rule mean?',
    [['٣ نسخ، على وسطين مختلفين، وواحدة برّه المكان', 'Three copies, on two different media, one off site'],
     ['٣ أجهزة، ٢ باسوردات، ١ إيميل', 'Three devices, two passwords, one email'],
     ['٣ مرات في اليوم لمدة أسبوعين', 'Three times a day for two weeks'],
     ['٣ شركات، ٢ فواتير، ١ عقد', 'Three vendors, two invoices, one contract']], 0,
    'القاعدة بتحميك من تلف الجهاز ومن السرقة ومن الحرائق، مش من نوع واحد من المشاكل بس.',
    'The rule protects you from device failure, theft and fire, not just one kind of problem.',
    { 1: ['مفيش علاقة بالباسوردات.', 'Nothing to do with passwords.'],
      2: ['التكرار الزمني مش هو القاعدة.', 'Timing frequency is not the rule.'],
      3: ['ده كلام تعاقدات مش باك أب.', 'That is contracts, not backups.'] }),

  Q('جالك إيميل من البنك بيطلب تأكيد بياناتك من لينك. تعمل إيه؟', 'An email from the bank asks you to confirm your details via a link. What do you do?',
    [['تدوس على اللينك بسرعة قبل ما الحساب يتقفل', 'Click fast before the account closes'],
     ['تفتح تطبيق البنك أو موقعه الرسمي بنفسك وتتحقق من هناك', 'Open the bank app or official site yourself and check there'],
     ['ترد على الإيميل وتسأل', 'Reply to the email and ask'],
     ['تبعت البيانات لأي حد يطلبها', 'Send the details to whoever asks']], 1,
    'اللينك في الرسالة مش دليل إنها من البنك، والطريق الآمن إنك تبدأ إنت من مكان بتثق فيه.',
    'A link in the message does not prove it came from the bank; the safe route is to start yourself from somewhere you trust.',
    { 0: ['الاستعجال هو اللي الرسالة عايزاه.', 'Urgency is exactly what the message wants.'],
      2: ['الرد بيروح لنفس المرسل المشبوه.', 'A reply goes to the same suspicious sender.'],
      3: ['مفيش بنك بيطلب بيانات بالطريقة دي.', 'No bank asks for details that way.'] }),

  Q('تقرير ضعف محترم لازم يكون فيه إيه؟', 'A solid vulnerability report must contain what?',
    [['صورة واحدة بس', 'One screenshot only'],
     ['خطوات إعادة إنتاج، أثر، وشدة، وإصلاح مقترح', 'Reproduction steps, impact, severity and a suggested fix'],
     ['اسم المهاجم', 'The attacker name'],
     ['كود استغلال كامل', 'A full exploit']], 1,
    'الفريق محتاج يعيد المشكلة ويقيس أثرها ويصلّحها، والقالب بيغطي التلاتة.',
    'The team needs to reproduce it, measure the impact and fix it, and the template covers all three.',
    { 0: ['الصورة لوحدها مش بتوصف المشكلة.', 'A screenshot alone does not describe the problem.'],
      2: ['مش مطلوب ولا مفيد.', 'Not needed and not useful.'],
      3: ['كود الاستغلال مش مطلوب في التقرير المسؤول.', 'Exploit code is not needed in a responsible report.'] }),

  Q('CVSS بيقيس إيه؟', 'What does CVSS measure?',
    [['سرعة النت', 'Internet speed'],
     ['شدة الضعف بشكل معياري', 'The severity of a weakness in a standard way'],
     ['عدد مستخدمي الموقع', 'How many users a site has'],
     ['عمر السيرفر', 'The age of the server']], 1,
    'CVSS بيحوّل خصائص الضعف لدرجة معيارية، والتبرير اللي جنبها هو اللي بيوصّلها للفريق.',
    'CVSS turns the weakness properties into a standard score, and the reasoning beside it is what makes it land with the team.',
    { 0: ['مالوش علاقة بالسرعة.', 'Nothing to do with speed.'],
      2: ['عدد المستخدمين بيأثر في الأثر بس، مش في الدرجة.', 'User count feeds impact only, not the score.'],
      3: ['عمر السيرفر مش جزء من الدرجة.', 'Server age is not part of the score.'] }),

  Q('لقيت ضعف في موقع حقيقي مش مسجّل في برنامج مكافآت. تعمل إيه؟', 'You found a weakness on a real site that has no bounty program. What do you do?',
    [['تستغله وتاخد بيانات', 'Exploit it and take data'],
     ['تبلّغ الجهة المسؤولة من غير استغلال ولا أخذ بيانات حد', 'Report it to the responsible party without exploiting or taking anyone data'],
     ['تنشره على السوشيال قبل أي حد', 'Post it on social media first'],
     ['تسيبه ومتقولش لحد', 'Leave it and tell nobody']], 1,
    'البلاغ المسؤول بيحمي المستخدمين ويحميك قانونيًا؛ الاستغلال أو النشر بيعرضك للمساءلة.',
    'A responsible report protects users and keeps you legal; exploiting or publishing exposes you to liability.',
    { 0: ['ده استغلال لجريمة، حتى لو النية اختبار.', 'That is exploitation and a crime, even with testing intent.'],
      2: ['النشر بيضر المستخدمين وبيسرّب تفاصيل.', 'Publishing harms users and leaks details.'],
      3: ['السكوت بيخلي المستخدمين في خطر.', 'Silence leaves users exposed.'] })
];
