'use strict';

/* ============================================================
   مهاب جوكر — منطق التطبيق
   القفل هنا شكلي: الكود في الملف، وأي حد يفتح الصفحة يقدر يقراه.
   ============================================================ */

const PIN = '2244';

/* ---------------------- بيانات: القصص ---------------------- */

const STORIES = [
    {
        y: '1988',
        title: 'دودة موريس',
        tag: 'أول دودة إنترنت في التاريخ',
        what: 'طالب اسمه روبرت موريس كتب برنامج صغير بيكرر نفسه وينتشر لوحده على الإنترنت. غلطة في حسابات الكود خلّته يتكرر أسرع بكتير من اللي خطط له، فقفل حوالي ٦٠٠٠ جهاز من أصل ٦٠ ألف على الإنترنت وقتها. الحكاية دي هي اللي خلّت العالم يعمل أول فريق طوارئ للكمبيوتر (CERT).',
        how: 'استغل ثغرات معروفة في خدمة البريد وفي برنامج اسمه finger، وجرّب باسوردات ضعيفة على أجهزة كتير.',
        lesson: 'أي حاجة بتتكرر لوحدها بتخرج عن السيطرة في دقايق. وأغلب الكوارث بتيجي من غلطة صغيرة في كود، مش من خطة عبقرية.'
    },
    {
        y: '1995',
        title: 'كيفن ميتنيك',
        tag: 'أشهر هاكر في التسعينات',
        what: 'دخل شركات ضخمة من غير أي أداة تخريب. كان بيتكلم مع الموظفين ويقنعهم يدّوه معلومات وأكواد. FBI طارده سنين، واتقبض عليه سنة ١٩٩٥، وقعد في السجن، وبعدها بقى هو نفسه اللي بيشرح للشركات إزاي تتأمّن.',
        how: 'هندسة اجتماعية (كلام وثقة)، وتصنت على خطوط التليفون، وباسوردات سهلة.',
        lesson: 'أغلب الاختراقات بتبدأ بمكالمة أو رسالة بتخلي حد يثق، مش بثغرة في سيرفر.'
    },
    {
        y: '2013',
        title: 'تارجت',
        tag: 'سلسلة متاجر أمريكية كبيرة',
        what: 'اتسرقت بيانات كروت بنك حوالي ٤٠ مليون عميل. الدخول مجاش من سيرفرات الشركة نفسها، جه من شركة صيانة التكييف اللي كانت متوصلة بشبكتهم.',
        how: 'رسالة تصيد لفريق شركة الصيانة، وبعدها جهاز المتعاقد بقى الباب، ومنه للشبكة الداخلية ولأجهزة الكاشير.',
        lesson: 'أقوى خزنة بتتفتح من الباب الجانبي. أي شركة أو جهاز خارجي متوصل بشبكتك هو جزء من شبكتك.'
    },
    {
        y: '2014',
        title: 'سوني بيكتشرز',
        tag: 'استوديو أفلام كبير',
        what: 'اتسرقت ملفات داخلية، واتنشرت إيميلات وأفلام لسه ما نزلتش، واتمسح جزء من أنظمة الشركة. فضيحة عالمية وخسارة كبيرة.',
        how: 'رسايل تصيد موجّهة لعدد صغير من الموظفين، وباسوردات ضعيفة، وبعد الدخول برنامج بيمسح الملفات.',
        lesson: 'الموظف هو مفتاح الشركة. رسالة واحدة مقنعة بتكفي تفتح باب كبير.'
    },
    {
        y: '2016',
        title: 'هجوم Dyn',
        tag: 'وقّع تويتر ونتفليكس',
        what: 'هجوم إغراق (DDoS) على شركة بتدير أسماء المواقع (DNS) اسمها Dyn، فوقّع مواقع زي تويتر ونتفليكس وسبوتيفاي وأمازون في أمريكا وأوروبا لساعات.',
        how: 'شبكة أجهزة مخترقة اسمها Mirai، معمولة من كاميرات وراوترات إنترنت أشياء باسوردها الافتراضي لسه admin/admin ما اتغيرش.',
        lesson: 'أي جهاز متوصل بالنت بباسورد افتراضي هو جندي مستني يتجنّد. غيّر باسورد الراوتر والكاميرا.'
    },
    {
        y: '2017',
        title: 'WannaCry',
        tag: 'فدية وقفت مستشفيات',
        what: 'فيروس فدية قفل حوالي ٢٠٠ ألف جهاز في ١٥٠ دولة، منهم مستشفيات هيئة الصحة البريطانية، واتلغت عمليات ومواعيد. باحث اسمه ماركوس هاتشينز لقي في الكود مفتاح إيقاف أوقف الانتشار.',
        how: 'ثغرة EternalBlue في ويندوز (اتسربت من وكالة أمن أمريكية) على أجهزة محدش حدّثها.',
        lesson: 'التحديث اللي بتأجّله هو أرخص تأمين عندك. ثغرة معروفة ومش مرقّعة = هجوم مضمون.'
    },
    {
        y: '2017',
        title: 'Equifax',
        tag: 'بيانات ١٤٧ مليون أمريكي',
        what: 'شركة تقارير ائتمانية أمريكية اتسرقت منها بيانات حوالي ١٤٧ مليون شخص: أرقام ضمان اجتماعي وعناوين وتواريخ. الشركة عرفت بالثغرة واتأخرت شهور في الترقيع.',
        how: 'ثغرة معروفة في سيرفر Apache Struts، والباتش بتاعها كان موجود قبل الهجوم بشهور.',
        lesson: 'الثغرة اللي منشورة ومش مرقّعة هي دعوة مفتوحة. راقب تحديثات أي حاجة بتشغّلها.'
    },
    {
        y: '2013',
        title: 'ياهو',
        tag: 'أكبر تسريب في التاريخ',
        what: 'حسابات حوالي ٣ مليار مستخدم اتسرقت على مرحلتين (٢٠١٣ و٢٠١٤)، وده أكبر تسريب بيانات في التاريخ لحد دلوقتي.',
        how: 'هجمات مدعومة من دول: تصيد، وبعد كده تزوير ملفات تعريف الدخول (الكوكيز) بدل ما ياخدوا باسوردات.',
        lesson: 'الباسورد مش كل حاجة؛ الجلسة نفسها بتتسرق. فعّل التحقق بخطوتين ومتسيبش حساب مفتوح على جهاز مش بتاعك.'
    },
    {
        y: '2020',
        title: 'اختراق تويتر',
        tag: 'حسابات مشاهير تنشر احتيال',
        what: 'حسابات أوباما وبيل جيتس وأبل وإيلون ماسك نشرت إعلان احتيال بيتكوين في نفس اللحظة. الهجوم ماكانش على السيرفرات: شباب اتصلوا بموظفين في تويتر واقنعوهم إنهم من قسم الـIT.',
        how: 'هندسة اجتماعية على الموظفين، وبعد كده استخدام أدوات داخلية الشركة.',
        lesson: 'الموظف اللي عنده صلاحية هو الهدف الأول. أي طلب صلاحيات لازم يتأكد من قناة تانية.'
    },
    {
        y: '2021',
        title: 'Colonial Pipeline',
        tag: 'خط بنزين كامل اتقفل',
        what: 'خط أنابيب بنزين أمريكي ضخم اتقفل بالكامل بسبب هجوم فدية، وناس فضلت تصطف على محطات البنزين. الشركة دفعت فدية حوالي ٤.٤ مليون دولار.',
        how: 'باسورد واحد لحساب VPN قديم كان مسرّب، والحساب ماكانش عليه تحقق بخطوتين.',
        lesson: 'باسورد قديم مسرّب + مفيش تحقق بخطوتين = باب مفتوح لشركة كلها. اقفل الحسابات القديمة.'
    }
];

/* ---------------------- بيانات: أنواع الهجوم ---------------------- */

const ATTACKS = [
    {
        glyph: '✉',
        title: 'التصيد',
        sub: 'phishing',
        what: 'رسالة إيميل أو واتساب أو SMS شبه رسالة الشركة بالظبط، فيها لينك بيوديك على صفحة مزوّرة بتاخد الباسورد أو كود التحقق.',
        how: [
            'دومين شبه الأصلي بحرف أو اتنين مختلفين.',
            'استعجال وخوف: «حسابك هيتقفل»، «فيه مبلغ اتسحب».',
            'ملف مرفق بيطلب منك تسجّل دخول عشان تفتحه.'
        ],
        fix: [
            'افتح الموقع من التطبيق بنفسك، مش من اللينك.',
            'بص على الدومين حرف حرف قبل ما تكتب أي حاجة.',
            'متدخلش كود تحقق حد بعتهولك، ولا تقوله لحد.',
            'فعّل التحقق بخطوتين.'
        ]
    },
    {
        glyph: '🔑',
        title: 'الباسوردات',
        sub: 'brute force / credential stuffing',
        what: 'مش بيفكوا شفرة. بيجيبوا باسوردات مسربة من تسريبات قديمة ويجربوها على إيميلك وحساباتك التانية، أو يجربوا ملايين الاحتمالات على حساب واحد.',
        how: [
            'قوايم باسوردات جاهزة من تسريبات قديمة، بتتجرب على كل المواقع.',
            'باسورد سهل: اسمك أو تاريخ ميلادك أو 123456.',
            'نفس الباسورد على كل حساب.'
        ],
        fix: [
            'باسورد مختلف لكل حساب مهم.',
            'باسورد طويل من كلمات مش مترابطة، مش كلمة واحدة.',
            'استخدم مدير باسوردات بدل الذاكرة.',
            'شوف لو إيميلك ظهر في تسريب وغيّر اللي لازم يتغير.'
        ]
    },
    {
        glyph: '📶',
        title: 'الواي فاي',
        sub: 'evil twin / sniffing',
        what: 'شبكة وهمية بنفس اسم الكافيه أو المطار، بتخدعك تتوصل بيها، وكل اللي بيعدي منها بيعدي من على جهاز حد تاني. أو شبكة مفتوحة بيتم التنصت على اللي فيها.',
        how: [
            'شبكة باسم قريب جدًا من اسم المكان الحقيقي.',
            'صفحة دخول مزوّرة بتطلب منك تسجّل بحسابك.',
            'شبكة مفتوحة بدون تشفير.'
        ],
        fix: [
            'متفتحش بنك أو إيميل على واي فاي عام؛ استخدم بيانات الموبايل.',
            'اتأكد من اسم الشبكة بالظبط من الموظف.',
            'استخدم VPN لو لازم تشتغل على شبكة مش بتاعتك.',
            'في البيت: باسورد قوي و WPA2 أو WPA3، وغيّر باسورد الراوتر الافتراضي.'
        ]
    },
    {
        glyph: '🎭',
        title: 'الهندسة الاجتماعية',
        sub: 'social engineering',
        what: 'مش هجوم على الجهاز، هجوم على الإنسان: حد بيلعب على الثقة أو الخوف أو الطمع عشان تدي معلومة أو تعمل حاجة بنفسك.',
        how: [
            '«أنا من الدعم الفني، ابعتلي الكود اللي جالك».',
            '«أنا صاحبك، محتاج تحويل بسرعة، ومتقولش لحد».',
            'انتحال شخصية شركة أو مسؤول عشان تفتح ملف.'
        ],
        fix: [
            'أي طلب مستعجل = وقفة. الاستعجال هو الأداة الأساسية.',
            'اتأكد من الشخص بقناة تانية (اتصل عليه برقمك إنت).',
            'الشركات مش بتطلب باسورد ولا كود تحقق أبدًا.',
            'متحوّلش فلوس لحد قبل ما تتأكد بصوتك.'
        ]
    },
    {
        glyph: '🔒',
        title: 'الفدية',
        sub: 'ransomware',
        what: 'برنامج بيشفّر ملفاتك ويطلب فلوس مقابل مفتاح الفك. بيدخل غالبًا من مرفق أو لينك أو برنامج مكرك.',
        how: [
            'مرفق إيميل شكله فاتورة أو سي في.',
            'برنامج من موقع مش رسمي أو كراك.',
            'ثغرة في جهاز مش متحدّث على نفس الشبكة.'
        ],
        fix: [
            'باك أب على مكانين، واحد منهم مش متوصل بالجهاز.',
            'متفتحش مرفقات من مصادر مش متوقعة.',
            'حدّث النظام والبرامج أول بأول.',
            'الفلوس مش بتضمن الفك؛ الباك أب هو الضمانة.'
        ]
    },
    {
        glyph: '📡',
        title: 'أجهزة إنترنت الأشياء',
        sub: 'IoT / routers / cameras',
        what: 'الراوتر والكاميرا والتلفزيون الذكي أجهزة كمبيوتر صغيرة بباسورد افتراضي، وأغلب الناس عمرها ما غيّرته. دي المادة الخام لأي شبكة هجوم كبيرة.',
        how: [
            'باسورد افتراضي زي admin/admin أو 1234.',
            'فيرموير قديم فيه ثغرات معروفة.',
            'خدمات مفتوحة على النت محدش محتاجها.'
        ],
        fix: [
            'غيّر باسورد الراوتر والكاميرا أول يوم.',
            'حدّث الفيرموير من صفحة الشركة.',
            'اقفل الدخول من برّه (Remote/UPnP) لو مش محتاجه.',
            'حط الأجهزة الذكية على شبكة منفصلة (Guest) عن اللابتوب والموبايل.'
        ]
    }
];

/* ---------------------- بيانات: منصات التدريب ---------------------- */

const PLATFORMS = [
    {
        name: 'TryHackMe',
        level: 'من الصفر',
        desc: 'غرف تعليمية خطوة بخطوة بالشرح، وفيها مسار تمهيدي للأساسيات. أحسن بداية لو لسه بتبدأ.',
        url: 'https://tryhackme.com'
    },
    {
        name: 'PortSwigger Web Security Academy',
        level: 'مجاني بالكامل',
        desc: 'أشهر مرجع لثغرات المواقع، بمعامل تدريب جاهزة وشرح لكل ثغرة. مجاني ومش محتاج اشتراك.',
        url: 'https://portswigger.net/web-security'
    },
    {
        name: 'OverTheWire',
        level: 'أساسيات',
        desc: 'ألعاب حربية (Wargames) بتعلمك لينكس والأوامر من خلال تحديات صغيرة، من أول مستوى.',
        url: 'https://overthewire.org/wargames/'
    },
    {
        name: 'Hack The Box',
        level: 'متوسط / متقدم',
        desc: 'ماكينات وتحديات قريبة من الواقع. أحسن بعد ما تخلص الأساسيات، ومحتاج اشتراك لبعض المحتوى.',
        url: 'https://www.hackthebox.com'
    },
    {
        name: 'CTFtime',
        level: 'مسابقات',
        desc: 'تقويم مسابقات CTF العالمية والمحلية. بتتدرّب فيها على مسائل حقيقية مع فرق، وفيه مسابقات للمبتدئين.',
        url: 'https://ctftime.org'
    }
];

/* ---------------------- بيانات: التواصل ---------------------- */

const CONTACTS = [
    {
        name: 'تليجرام',
        desc: 'كلمني مباشرة أو اسأل عن أي تطبيق',
        url: 'https://t.me/+5VGFtv2ZBFVkMDE0',
        icon: 'tg'
    },
    {
        name: 'روم واتساب',
        desc: 'الجروب اللي فيه الناس بتسأل وتشارك',
        url: 'https://chat.whatsapp.com/HIFB3yyVH3r2IhnDPOG073',
        icon: 'wa'
    },
    {
        name: 'قناة واتساب',
        desc: 'كل جديد ينزل هنا الأول',
        url: 'https://whatsapp.com/channel/0029VbEN8xv4o7qJ10PGQd02',
        icon: 'ch'
    }
];

const ICONS = {
    tg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 2 11 13"/><path d="M22 2 15 22l-4-9-9-4z"/></svg>',
    wa: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.4 8.4 0 0 1-12.6 7.4L3 21l2.1-5.3A8.4 8.4 0 1 1 21 11.5z"/><path d="M8.6 9.4c0 3 2.4 5.4 5.4 5.4"/></svg>',
    ch: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11v2a1 1 0 0 0 1 1h3l5 4V6L7 10H4a1 1 0 0 0-1 1z"/><path d="M16 8.5a5 5 0 0 1 0 7"/><path d="M18.6 6a8.5 8.5 0 0 1 0 12"/></svg>'
};

const QUICK = [
    { view: 'stories', glyph: '☠', title: 'قصص الاختراقات', sub: 'من دودة ١٩٨٨ لتويتر ٢٠٢٠، وإيه الدرس' },
    { view: 'attacks', glyph: '⚡', title: 'إزاي الهجوم بيحصل', sub: 'تصيد، باسوردات، واي فاي، هندسة اجتماعية' },
    { view: 'train', glyph: '▶', title: 'تدرّب بشكل قانوني', sub: 'منصات تدريب شرعية وتحديات آمنة' },
    { view: 'contact', glyph: '✆', title: 'تواصل معايا', sub: 'تليجرام وروم وقناة واتساب' }
];

/* ---------------------- أدوات صغيرة ---------------------- */

const $ = (selector, root = document) => root.querySelector(selector);
const esc = (value) => String(value).replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[ch]));

/* ---------------------- بناء الأقسام ---------------------- */

function renderStats() {
    const box = $('#stats');
    if (!box) return;
    const items = [
        { n: STORIES.length, label: 'قصة اختراق' },
        { n: ATTACKS.length, label: 'نوع هجوم' },
        { n: PLATFORMS.length, label: 'منصة تدريب' }
    ];
    box.innerHTML = items.map((item) => (
        '<div class="stat"><b>' + item.n + '</b><span>' + esc(item.label) + '</span></div>'
    )).join('');
}

function renderQuick() {
    const box = $('#quick');
    if (!box) return;
    box.innerHTML = QUICK.map((item) => (
        '<button class="quick-card" type="button" data-goto="' + esc(item.view) + '">' +
            '<span class="qc-glyph" aria-hidden="true">' + item.glyph + '</span>' +
            '<span class="qc-text"><b>' + esc(item.title) + '</b><small>' + esc(item.sub) + '</small></span>' +
            '<span class="qc-arrow" aria-hidden="true">←</span>' +
        '</button>'
    )).join('');
}

function renderStories() {
    const box = $('#stories');
    if (!box) return;
    box.innerHTML = STORIES.map((story, index) => (
        '<details class="story"' + (index === 0 ? ' open' : '') + '>' +
            '<summary>' +
                '<span class="story-year">' + esc(story.y) + '</span>' +
                '<span class="story-head">' +
                    '<span class="story-title">' + esc(story.title) + '</span>' +
                    '<span class="story-tag">' + esc(story.tag) + '</span>' +
                '</span>' +
                '<span class="story-plus" aria-hidden="true">+</span>' +
            '</summary>' +
            '<div class="story-body">' +
                '<p><span class="lbl">إيه اللي حصل:</span>' + esc(story.what) + '</p>' +
                '<p><span class="lbl">إزاي حصل:</span>' + esc(story.how) + '</p>' +
                '<p class="lesson"><span class="lbl">الدرس:</span>' + esc(story.lesson) + '</p>' +
            '</div>' +
        '</details>'
    )).join('');
}

function renderAttacks() {
    const box = $('#attacks');
    if (!box) return;
    box.innerHTML = ATTACKS.map((attack) => (
        '<article class="attack">' +
            '<div class="attack-head">' +
                '<span class="attack-glyph" aria-hidden="true">' + attack.glyph + '</span>' +
                '<h3>' + esc(attack.title) + '<span class="sub">' + esc(attack.sub) + '</span></h3>' +
            '</div>' +
            '<p>' + esc(attack.what) + '</p>' +
            '<p class="sect">إزاي بيحصل</p>' +
            '<ul class="bullets">' + attack.how.map((line) => '<li>' + esc(line) + '</li>').join('') + '</ul>' +
            '<p class="sect">تحمي نفسك</p>' +
            '<ul class="bullets check">' + attack.fix.map((line) => '<li>' + esc(line) + '</li>').join('') + '</ul>' +
        '</article>'
    )).join('');
}

function renderPlatforms() {
    const box = $('#train');
    if (!box) return;
    box.innerHTML = PLATFORMS.map((platform) => (
        '<a class="platform" href="' + esc(platform.url) + '" target="_blank" rel="noopener noreferrer">' +
            '<span class="platform-top">' +
                '<span class="platform-name">' + esc(platform.name) + '</span>' +
                '<span class="platform-lvl">' + esc(platform.level) + '</span>' +
            '</span>' +
            '<p>' + esc(platform.desc) + '</p>' +
            '<span class="url">' + esc(platform.url.replace(/^https?:\/\//, '')) + '</span>' +
        '</a>'
    )).join('');
}

function renderContacts() {
    const box = $('#contact');
    if (!box) return;
    box.innerHTML = CONTACTS.map((contact) => (
        '<a class="link-row" href="' + esc(contact.url) + '" target="_blank" rel="noopener noreferrer">' +
            '<span class="link-glyph" aria-hidden="true">' + (ICONS[contact.icon] || '') + '</span>' +
            '<span class="link-text"><b>' + esc(contact.name) + '</b><small>' + esc(contact.desc) + '</small></span>' +
            '<span class="link-arrow" aria-hidden="true">←</span>' +
        '</a>'
    )).join('');
}

/* ---------------------- التبويبات ---------------------- */

function showView(name) {
    const view = document.getElementById('view-' + name);
    if (!view) return;
    document.querySelectorAll('.view').forEach((section) => section.classList.toggle('is-on', section === view));
    document.querySelectorAll('.tab').forEach((tab) => {
        const on = tab.dataset.view === name;
        tab.classList.toggle('is-on', on);
        tab.setAttribute('aria-current', on ? 'page' : 'false');
    });
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
}

function initTabs() {
    document.querySelectorAll('.tab').forEach((tab) => {
        tab.addEventListener('click', () => showView(tab.dataset.view));
    });
    document.querySelectorAll('[data-goto]').forEach((button) => {
        button.addEventListener('click', () => showView(button.dataset.goto));
    });
}

/* ---------------------- شاشة القفل ---------------------- */

function logLines(lines) {
    const box = $('#lock-log');
    if (!box) return;
    box.innerHTML = lines.map((line) => (
        '<span class="' + (line.kind || '') + '">' + esc(line.text) + '</span>'
    )).join('');
}

function bootLog() {
    const lines = [
        { text: '[ ok ] kernel loaded', kind: '' },
        { text: '[ !! ] vault: locked', kind: '' },
        { text: '[ .. ] waiting for passcode', kind: '' }
    ];
    logLines(lines);
}

function initLock() {
    const lock = $('#lock');
    const app = $('#app');
    const form = $('#lock-form');
    const input = $('#pin');
    const card = $('.lock-card');
    const keypad = $('#keypad');

    if (!lock || !app || !form || !input) return;

    // لوحة الأرقام
    if (keypad) {
        const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'del', '0', 'ok'];
        keypad.innerHTML = keys.map((key) => {
            if (key === 'del') return '<button class="key is-fn" type="button" data-key="del" aria-label="امسح رقم">⌫ مسح</button>';
            if (key === 'ok') return '<button class="key is-fn" type="button" data-key="ok" aria-label="دخول">↵ دخول</button>';
            return '<button class="key" type="button" data-key="' + key + '">' + key + '</button>';
        }).join('');

        keypad.addEventListener('click', (event) => {
            const button = event.target.closest('[data-key]');
            if (!button) return;
            const key = button.dataset.key;
            if (key === 'del') {
                input.value = input.value.slice(0, -1);
            } else if (key === 'ok') {
                submitPin();
            } else if (input.value.length < 4) {
                input.value += key;
                if (input.value.length === 4) submitPin();
            }
            input.focus({ preventScroll: true });
        });
    }

    // الكتابة من الكيبورد
    input.addEventListener('input', () => {
        input.value = input.value.replace(/\D/g, '').slice(0, 4);
    });

    input.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
            event.preventDefault();
            submitPin();
        }
    });

    form.addEventListener('submit', (event) => {
        event.preventDefault();
        submitPin();
    });

    function submitPin() {
        const value = input.value.trim();
        if (value.length === 0) {
            logLines([{ text: '[ .. ] enter a passcode first', kind: '' }]);
            input.focus();
            return;
        }
        if (value === PIN) {
            logLines([{ text: '[ ok ] access granted', kind: 'ok' }, { text: 'أهلاً يا مهاب — اتفضل.', kind: 'ok ar' }]);
            input.blur();
            window.setTimeout(openApp, 420);
            return;
        }
        logLines([{ text: '[ !! ] access denied', kind: 'bad' }, { text: 'تواصل مع الجوكر الأكبر علشان تاخد الباسورد', kind: 'bad ar' }]);
        input.value = '';
        if (card) {
            card.classList.remove('is-shaking');
            void card.offsetWidth;
            card.classList.add('is-shaking');
        }
        input.focus();
    }

    function openApp() {
        lock.classList.add('is-hidden');
        app.hidden = false;
        app.setAttribute('tabindex', '-1');
        app.focus({ preventScroll: true });
        window.scrollTo(0, 0);
    }

    function closeApp() {
        app.hidden = true;
        lock.classList.remove('is-hidden');
        input.value = '';
        bootLog();
        input.focus();
    }

    const lockAgain = $('#lock-again');
    if (lockAgain) lockAgain.addEventListener('click', closeApp);

    // أي رقم من الكيبورد وهو على شاشة القفل يروح للخانة
    document.addEventListener('keydown', (event) => {
        if (lock.classList.contains('is-hidden')) return;
        if (document.activeElement === input) return;
        if (/^[0-9]$/.test(event.key)) {
            if (input.value.length < 4) input.value += event.key;
            if (input.value.length === 4) submitPin();
        } else if (event.key === 'Backspace') {
            input.value = input.value.slice(0, -1);
        } else if (event.key === 'Enter') {
            submitPin();
        }
    });

    bootLog();
    window.setTimeout(() => input.focus({ preventScroll: true }), 120);
}

/* ---------------------- الخدمة أوفلاين ---------------------- */

function initServiceWorker() {
    if (!('serviceWorker' in navigator)) return;
    if (location.protocol !== 'https:' && location.hostname !== 'localhost') return;
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
}

/* ---------------------- التشغيل ---------------------- */

renderStats();
renderQuick();
renderStories();
renderAttacks();
renderPlatforms();
renderContacts();
initTabs();
initLock();
initServiceWorker();
