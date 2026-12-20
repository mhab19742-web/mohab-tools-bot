(function () {
  "use strict";

  var LP = window.libphonenumber;

  /* ---------- text ---------- */
  var T = {
    ar: {
      dir: "rtl",
      title: "مهاب الجوكࢪ · صندوق الأدوات",
      tagline: "صندوق أدوات في صفحة واحدة · كل الفحص على جهازك",
      shareBtn: "شارك التطبيق",
      shareTitle: "مهاب الجوكࢪ",
      shareText: "مهاب الجوكࢪ — صندوق أدوات في صفحة واحدة: فحص رقم، IP، إيميل، دومين، QR، زخرفة عربي وإنجليزي، باسورد، فحص صور، تقصير لينك، فاحص لينك، عملات، تفقيط، حساب عمر، باركود. ببلاش ومن غير تسجيل، وبيتثبت على الموبايل زي أي تطبيق.",
      shareCopied: "اتنسخ ✓",
      shareFail: "معرفتش أنسخ. اللينك: ",
      newChip: "جديد",
      visitsOne: "شخص استخدم التطبيق",
      checkTitle: "افحص رقم",
      offlineChip: "بدون إنترنت",
      countryLabel: "الدولة",
      phoneLabel: "رقم الموبايل",
      hint: "اكتب الرقم بصيغة دولية (+20...) أو محلية واختار الدولة.",
      checkBtn: "افحص الرقم",
      clearBtn: "مسح",
      examplesLabel: "جرّب:",
      aboutTitle: "عن التطبيق",
      localChip: "محلي بالكامل",
      a1: "فحص الرقم والـQR ومولّد الباسورد بيشتغلوا جوه المتصفح على جهازك. أدوات الـIP والإيميل والدومين محتاجة إنترنت: بيانات الـIP من ipwho.is، سيرفرات البريد بتتسأل من Google DNS باسم الدومين بس، صورة جرافتار من Gravatar بالبصمة، وسجلات الدومين وبيانات تسجيله من Google DNS و RDAP — ومفيش أي حاجة غير المذكور في كل أداة بتتبعت.",
      a2: "مفيش تبليغ عن أرقام، ومفيش رفع لأي مكان، ومفيش إشعارات بتتبعت لحد.",
      a3: "المكتبة اللي بتفك الأرقام (libphonenumber-js) موجودة جوه الصفحة نفسها، مش بتتحمّل من الإنترنت وقت الفحص.",
      a4: "«صحيح» معناها إن الرقم مطابق لخطة الترقيم الدولية للبلد. مش معناها إن الرقم متوثق ولا إنه لصاحبه الحالي. مفيش هنا أي توثيق.",
      a5: "الشبكة المصرية بتتحدد من البادئة الأصلية بس. مع نقل الأرقام، الرقم ممكن يكون بقى على شبكة تانية.",
      a6: "التطبيق مستقل باسم «مهاب الجوكࢪ» ومالوش أي علاقة بأي شركة أو تطبيق تاني.",
      a7: "اللي بيتحفظ في المتصفح على جهازك: اختيار اللغة، وسجل آخر ١٠ أرقام فحصتها (وتقدر تمسحه من زرار «امسح السجل»).",
      a8: "صور البروفايل في القسم ده رسومات أنمي بأسلوب الحبر، موجودة جوه التطبيق، ومفيش أي صور بتتحمّل من الإنترنت.",
      a9: "أدوات الرقم والـQR ومولّد الباسورد بتشتغل من غير إنترنت بعد أول فتح، والتطبيق ممكن يتثبّت على شاشة موبايلك ويفتح لوحده زي أي تطبيق.",
      a10: "قناة التطبيق على تليجرام @mohab_jokr — أي جديد أو أداة بتتنزل هناك الأول.",
      updated: "آخر تحديث: 20 ديسمبر 2026",
      copyBtn: "انسخ الرقم بصيغة دولية",
      waBtn: "افتح على واتساب",
      waNote: "واتساب هو اللي هيقولك لو الرقم مش متسجل.",
      cardBtn: "اعمل كارت",
      cardNote: "الكارت جاهز.",
      cardTitle: "كارت فحص الرقم",
      copied: "اتنسخ ✓",
      copyFail: "النسخ مش شغال هنا، انسخ الرقم من فوق.",
      autoCountry: "تلقائي · حسب كود +",
      valid: "رقم صحيح",
      invalid: "رقم غلط",
      warn: "ناقص معلومة",
      rCountry: "الدولة",
      rDial: "كود الدولة",
      rType: "نوع الخط",
      rNet: "الشبكة",
      rPrefix: "البادئة",
      rIntl: "الصيغة الدولية",
      rNat: "الصيغة المحلية",
      unknown: "غير معروف",
      tMOBILE: "موبايل",
      tFIXED_LINE: "أرضي",
      tFIXED_LINE_OR_MOBILE: "أرضي أو موبايل",
      tTOLL_FREE: "رقم مجاني",
      tPREMIUM_RATE: "خدمة مدفوعة",
      tSHARED_COST: "تكلفة مشتركة",
      tVOIP: "VoIP",
      tPERSONAL_NUMBER: "رقم شخصي",
      tPAGER: "بيجر",
      tUAN: "رقم موحّد",
      tVOICEMAIL: "بريد صوتي",
      reasonEmpty: "اكتب رقم الأول.",
      reasonNoCountry: "اختار الدولة، أو اكتب الرقم بصيغة دولية يبدأ بـ +.",
      reasonBadCountry: "كود الدولة في الرقم مش معروف.",
      reasonLength: "طول الرقم مش مناسب لأرقام الدولة دي.",
      reasonShape: "الطول مظبوط، بس الرقم نفسه مش متوافق مع تخطيط الترقيم بتاع الدولة.",
      voda: "فودافون",
      eti: "اتصالات",
      orange: "أورنج",
      we: "WE",
      jokesValid: [
        "الرقم واقف على رجليه ✅",
        "الرقم ده سليم زي الساعة",
        "الرقم شغال وبيتنفس، اتكل على الله",
        "رقم محترم، مفيش عليه غبار"
      ],
      jokesInvalid: [
        "الرقم طار يا صاحبي، مفيش رقم بالشكل ده",
        "ده رقم ولا نمرة أوضة؟ مش مظبوط",
        "الرقم ده مشي في طريق تاني",
        "الرقم اتكسّر في النص، جرّب تاني"
      ],
      tabPhone: "رقم",
      tabIp: "IP",
      tabEmail: "إيميل",
      tabQr: "QR",
      needNet: "محتاج إنترنت",
      tabDomain: "دومين",
      tabPass: "باسورد",
      domainTitle: "فحص دومين",
      domainLabel: "الدومين (من غير https)",
      domainBtn: "افحص الدومين",
      domainNote: "السجلات (DNS) بتتسأل من Google DNS، وبيانات التسجيل من RDAP (سجل الدومينات الرسمي) — مجاني ومن غير مفتاح. اللي بيتبعت هو اسم الدومين بس.",
      domainLoading: "بنسأل DNS و RDAP...",
      domainEmpty: "اكتب اسم الدومين الأول.",
      domainBad: "الشكل مش شكل دومين. اكتب زي example.com",
      domainIp: "عنوان IP",
      domainIpv6: "عنوان IPv6",
      domainNs: "سيرفرات الأسماء (NS)",
      domainMx: "سيرفرات البريد (MX)",
      domainNoExist: "الدومين مش مسجّل",
      domainNoResolve: "مفيش عنوان — الدومين مش بيتحل",
      domainRegistrar: "المسجّل",
      domainCreated: "تاريخ التسجيل",
      domainExpires: "تاريخ الانتهاء",
      domainStatus: "حالة الدومين",
      domainNoRdap: "مفيش بيانات تسجيل متاحة للامتداد ده",
      domainRdapErr: "تعذّر جلب بيانات التسجيل",
      domainOk: "الدومين مسجّل وبيتحل لعنوان.",
      domainRegisteredNoDns: "الدومين مسجّل بس مش بيتحل لأي عنوان دلوقتي.",
      domainFree: "الدومين ده مش مسجّل. (التوفر النهائي بيتأكد وقت الحجز من المسجّل.)",
      domainDnsErr: "مش عارفين نسأل DNS دلوقتي. جرّب تاني.",
      passTitle: "مولّد باسورد",
      passLabel: "الباسورد",
      passLenLabel: "الطول",
      passUpper: "حروف كابيتال (A-Z)",
      passLower: "حروف صغيرة (a-z)",
      passDigits: "أرقام (0-9)",
      passSymbols: "رموز (!@#$)",
      passBtn: "اعمل باسورد جديد",
      passCopy: "انسخ",
      passCopied: "اتنسخ على جهازك.",
      passNeedOne: "اختار نوع حرف واحد على الأقل.",
      passNote: "بيتولّد على جهازك بمولّد الأرقام العشوائية بتاع المتصفح (crypto)، ومش بيتبعت ولا بيتحفظ في أي مكان.",
      passStrength: "القوة: {s} · حوالي {b} بت",
      passWeak: "ضعيف",
      passMid: "متوسط",
      passStrong: "قوي",
      passVstrong: "قوي جدًا",
      tabFancy: "زخرفة",
      tabImg: "صورة",
      fancyTitle: "زخرفة الاسم",
      fancyLabel: "اكتب الاسم أو الكلام",
      fancyHint: "دوس على أي شكل ينتسخ على طول، وبعدها الصقه في واتساب أو تليجرام.",
      fancyNote: "الزخرفة بتستبدل الحروف بحروف مزخرفة من نفس اليونيكود، وكله بيحصل على جهازك. الأشكال اللي جهازك مش بيعرف يرسمها بتتشال تلقائي، فاللي بيظهر كله شغال.",
      fancyEmpty: "اكتب حاجة الأول.",
      fancyCopy: "دوس للنسخ",
      styBold: "عريض",
      styItalic: "مايل",
      styBoldItalic: "عريض مايل",
      styScript: "خط اليد",
      styBoldScript: "خط يد تقيل",
      styFraktur: "قوطي",
      styDouble: "مفرغ",
      stySans: "ساده",
      stySansBold: "ساده عريض",
      styMono: "آلة كاتبة",
      styFull: "عريض عربي",
      styCircle: "دواير",
      stySquare: "مربعات",
      stySmall: "صغير",
      styStrike: "مشطوب",
      styUnder: "تحته خط",
      styArabicJoin: "عربي ممدود",
      styArabicOver: "عربي بخط تحت",
      styArabicTilde: "عربي بموجة",
      styArabicDots: "عربي بشدة",
      styStars: "نجوم",
      styCrown: "تاج",
      styFrames: "إطار",
      styDots: "نقط",
      styLines: "خطوط",
      styCircleNeg: "دواير مليانة",
      styParen: "بين قوسين",
      styRegion: "حروف أعلام",
      stySuper: "فوق السطر",
      stySub: "تحت السطر",
      styUpside: "مقلوب",
      styMirror: "معكوس",
      styDoubleUnder: "خطين تحته",
      styOverline: "خط فوقه",
      styWavy: "موجة تحته",
      stySlash: "مشطوب بميل",
      styDotted: "منقوط",
      styArabicJoinFatha: "ممدود بفتحة",
      styArabicFatha: "بالفتحة",
      styArabicDamma: "بالضمة",
      styArabicKasra: "بالكسرة",
      styArabicSukun: "بالسكون",
      styArabicTanween: "بالتنوين",
      styArabicAlef: "بألف خنجرية",
      styArabicLine: "تحته خط",
      styRoyal: "ملكي",
      styBracket: "قوس",
      styQuran: "قوس قرآني",
      styOrnate: "زخرفة عربية",
      styComet: "نجمة مذنّبة",
      styFleur: "زهرة زنبق",
      stySkull: "جمجمة",
      styChess: "شاه",
      styFlower: "وردة",
      styBlock: "بلوك",
      styDiamond: "معين",
      styArrow: "سهم",
      leakTitle: "الباسورد اتسرب؟",
      leakLabel: "الباسورد اللي عايز تتأكد منه",
      leakBtn: "افحص الباسورد",
      leakNote: "بنسأل خدمة Pwned Passwords (مجانية وبدون مفتاح) بأول ٥ حروف من بصمة SHA-1 للباسورد بس — الباسورد نفسه مش بيخرج من جهازك ولا بيتخزن. الرد بيقول ظهر كام مرة في تسريبات معروفة.",
      leakEmpty: "اكتب الباسورد الأول.",
      leakNoCrypto: "المتصفح ده مش بيدعم الحساب المطلوب.",
      leakWorking: "بنشوف البصمة...",
      leakFound: "الباسورد ده ظهر {n} مرة في تسريبات معروفة. غيّره فورًا ولو مستخدم في أي حاجة تانية.",
      leakClean: "مش موجود في التسريبات المعروفة. (ده مش ضمان إنه قوي، بس معناه إنه مش منتشر في التسريبات.)",
      leakErr: "الخدمة مش رادة دلوقتي. جرّب تاني.",
      imgTitle: "بيانات الصورة",
      imgHint: "ارفع صورة، والتطبيق يقولك تاريخ التصوير، الجهاز أو الكاميرا، مكان التصوير لو موجود، وأي برنامج تعديل ساب اسمه في الملف.",
      imgPick: "ارفع صورة",
      imgNote: "البيانات بتتقرا من الملف نفسه على جهازك، ومفيش صورة بتتبعت لأي مكان. التطبيق بيقول اللي الملف بيقوله بس — مش بيحكم إن الصورة حقيقية ولا مزيفة، لأن البيانات دي ممكن تتمسح أو تتغير.",
      imgWorking: "بنقرا الملف...",
      imgName: "اسم الملف",
      imgSize: "حجم الملف",
      imgType: "نوع الملف",
      imgDevice: "الجهاز / الكاميرا",
      imgLens: "العدسة",
      imgTaken: "تاريخ التصوير",
      imgSoftware: "برنامج في الملف",
      imgDims: "أبعاد الصورة",
      imgGps: "مكان التصوير",
      imgNoExif: "الصورة دي مفيهاش بيانات EXIF — يا إما اتشالت لما اتبعتت على واتساب أو تليجرام، يا إما الصورة أصلاً مش من كاميرا (سكرين شوت مثلاً).",
      imgNoGps: "مفيش مكان محفوظ في الصورة — بيتشال لما تتبعت على واتساب أو تليجرام، أو لو الكاميرا مش مسموح لها بالمكان.",
      imgHeicGps: "مفيش — الصورة بصيغة HEIC والبيانات بتاعتها مش بتتقرا هنا.",
      imgHeic: "الصورة بصيغة HEIC (زي صور الآيفون). البيانات جواها بشكل تاني ومش بتتقرا هنا — حوّلها JPG أو خد سكرين شوت وهتشتغل.",
      imgHasSoftware: "في بيانات الصورة اسم برنامج: {s} — يعني الصورة عدّت على الكمبيوتر أو على برنامج تعديل. ده مش دليل على إنها مزيفة.",
      imgHasExif: "الصورة فيها بيانات من الجهاز اللي صورها. ده مش دليل على إنها حقيقية ولا مزيفة.",
      imgMap: "افتح المكان على الخريطة",
      imgErr: "الملف مش بيتقرا.",
      tabBarcode: "باركود",
      tabLink: "لينك",
      tabLinkCheck: "فاحص لينك",
      tabTafqit: "تفقيط",
      tabAge: "العمر",
      lcTitle: "فاحص لينك",
      lcLabel: "اللينك اللي عايز تعرف بيوصل فين",
      lcBtn: "افحص اللينك",
      lcWorking: "بيفحص التحويلات...",
      lcEmpty: "اكتب لينك الأول.",
      lcBad: "ده مش لينك صالح — لازم يبدأ بـ http:// أو https:// ويكون فيه دومين.",
      lcErr: "معرفتش أوصل للعنوان الأخير. جرّب تاني بعد شوية، أو افتح اللينك في متصفح التصفح المتخفي.",
      lcFinal: "العنوان الأخير",
      lcDomain: "الدومين الأخير",
      lcFrom: "الدومين اللي كتبته",
      lcHow: "إزاي اتفحص",
      lcHowDirect: "من المتصفح على طول",
      lcHowService: "عن طريق خدمة تتبع التحويلات (microlink)",
      lcShortWarn: "ده لينك مقصّر — بيخفي العنوان الحقيقي. بص على العنوان الأخير فوق قبل ما تفتحه.",
      lcMoved: "اللينك بيتحوّل لعنوان تاني، والعنوان اللي فوق هو اللي بيتفتح فعلاً.",
      lcSame: "اللينك مالوش تحويلات — بيوصل على طول.",
      lcOpen: "افتح العنوان الأخير",
      lcCopy: "انسخ العنوان الأخير",
      lcCopied: "اتنسخ على جهازك.",
      tabCurrency: "عملة",
      grpNumbers: "أرقام",
      grpNet: "إنترنت",
      grpTools: "أدوات",
      grpPhotos: "صور",
      linkTitle: "تقصير لينك",
      linkLabel: "اللينك الطويل",
      linkBtn: "قصّر اللينك",
      linkNote: "بيستخدم is.gd (مجاني وبدون مفتاح). اللينك اللي بتكتبه بيروح للخدمة دي عشان تطلع منه نسخة قصيرة — متحطّش فيها حاجة سرية.",
      lcNote: "بيتبع التحويلات ويقولك العنوان الأخير بس — مش بيفتح الصفحة عندك ولا بيعرض محتواها، ومش بيقول لو الصفحة نفسها نصبة. اللينك اللي بتكتبه بيتبعت لخدمة مجانية بدون مفتاح عشان تعرف آخره.",
      linkEmpty: "حط اللينك الأول.",
      linkBad: "الشكل مش شكل لينك. اكتب زي example.com/any-page",
      linkWorking: "بنقصّر...",
      linkErr: "الخدمة مش رادة دلوقتي. جرّب تاني.",
      linkOutCap: "اللينك القصير",
      linkCopy: "انسخ اللينك",
      linkOpen: "افتح اللينك",
      linkCopied: "اتنسخ.",
      curTitle: "تحويل عملات",
      curAmountLabel: "المبلغ",
      curFromLabel: "من",
      curToLabel: "إلى",
      curBtn: "حوّل",
      curNote: "الأسعار من open.er-api.com (مجانية وبدون مفتاح)، وبتتحدث كل يوم. السعر اللي بتشوفه هو سعر السوق المرجعي، والبنوك ممكن تفرق عنه.",
      tfTitle: "تفقيط المبلغ",
      tfLabel: "المبلغ بالأرقام",
      tfCurLabel: "العملة",
      tfBtn: "حوّله لكلام",
      tfEmpty: "اكتب المبلغ الأول.",
      tfBad: "المبلغ مش مفهوم — اكتب أرقام بس، وممكن تحط فاصلة عشرية.",
      tfBig: "المبلغ كبير أوي — الحد الأقصى ٩٩٩٬٩٩٩٬٩٩٩٬٩٩٩٫٩٩",
      tfCopy: "انسخ النص",
      tfNote: "بيحوّل المبلغ لكلام عربي مناسب للفواتير والإيصالات، مع القروش. التحويل بيحصل على جهازك، ومفيش رقم بيتبعت لأي مكان.",
      ageTitle: "حساب العمر",
      ageLabel: "تاريخ الميلاد",
      ageBtn: "احسب العمر",
      ageEmpty: "اختار تاريخ الميلاد الأول.",
      ageFuture: "التاريخ ده في المستقبل — اتأكد من السنة.",
      ageYears: "العمر",
      ageTotal: "إجمالي الأيام",
      ageNext: "عيد الميلاد الجاي",
      ageLeft: "فاضل عليه",
      ageBorn: "يوم الميلاد",
      ageToday: "كل سنة وانت طيب — النهاردة عيد ميلادك 🎉",
      ageDayUnit: "يوم",
      ageNote: "الحساب بيتم على جهازك من التاريخ اللي بتكتبه، والتاريخ نفسه مش بيتبعت لأي مكان.",
      curWorking: "بنجيب السعر...",
      curErr: "مش عارفين نجيب السعر دلوقتي. جرّب تاني.",
      curRateLine: "السعر: {a} = {b} · آخر تحديث {d}",
      curUpdated: "آخر تحديث للأسعار",
      bcTitle: "توليد باركود",
      bcLabel: "النص أو الرقم",
      bcBtn: "اعمل الباركود",
      bcDl: "نزّل الصورة",
      bcNote: "باركود من نوع Code128، بيتولد جوه المتصفح على جهازك، مفيش أي بيانات بتتبعت لأي مكان.",
      bcEmpty: "اكتب نص أو رقم الأول.",
      bcBad: "الكود ده فيه حروف مش مدعومة في Code128 (بياخد حروف إنجليزي وأرقام ورموز بسيطة).",
      bcErr: "مكتبة الباركود مش محمّلة.",
      bcReady: "جاهز — نزّل الصورة أو صوّرها.",
      cur_EGP: "جنيه مصري",
      cur_USD: "دولار أمريكي",
      cur_SAR: "ريال سعودي",
      cur_AED: "درهم إماراتي",
      cur_EUR: "يورو",
      cur_GBP: "جنيه إسترليني",
      cur_KWD: "دينار كويتي",
      cur_QAR: "ريال قطري",
      cur_JOD: "دينار أردني",
      cur_BHD: "دينار بحريني",
      cur_OMR: "ريال عماني",
      cur_IQD: "دينار عراقي",
      cur_LYD: "دينار ليبي",
      cur_MAD: "درهم مغربي",
      cur_DZD: "دينار جزائري",
      cur_TND: "دينار تونسي",
      cur_SDG: "جنيه سوداني",
      cur_SYP: "ليرة سورية",
      cur_LBP: "ليرة لبنانية",
      cur_YER: "ريال يمني",
      cur_TRY: "ليرة تركية",
      cur_RUB: "روبل روسي",
      cur_CAD: "دولار كندي",
      cur_AUD: "دولار أسترالي",
      cur_JPY: "ين ياباني",
      cur_CNY: "يوان صيني",
      cur_INR: "روبية هندية",
      cur_PKR: "روبية باكستانية",
      cur_CHF: "فرنك سويسري",
      cur_SEK: "كرونة سويدية",
      installBtn: "ثبّت التطبيق",
      installTip: "لو مش لاقي زرار التثبيت: من قائمة المتصفح اختار «إضافة إلى الشاشة الرئيسية».",
      ipTitle: "فحص IP",
      ipLabel: "IP (سيبها فاضية عشان تفحص IP بتاعك)",
      ipBtn: "افحص الـIP",
      ipNote: "البيانات من ipwho.is (خدمة مجانية بدون مفتاح). وقت الفحص بنبعتلهم الـIP بس، ومفيش أي حاجة تانية بتتبعت.",
      ipIp: "الـIP",
      ipCountry: "البلد",
      ipCity: "المدينة",
      ipRegion: "المنطقة",
      ipIsp: "مزوّد الخدمة",
      ipAsn: "ASN",
      ipLoading: "بنجيب البيانات...",
      ipErr: "معرفناش نجيب بيانات الـIP دلوقتي. جرّب تاني بعد شوية.",
      ipErrBad: "الـIP مش صحيح. اكتب IP زي 8.8.8.8 أو سيبها فاضية.",
      ipVpn: "يبدو VPN أو بروكسي",
      ipHost: "يبدو سيرفر أو استضافة (مش اتصال شخصي عادةً)",
      ipNormal: "اتصال عادي، مش باين إنه VPN ولا استضافة",
      ipVerdictNote: "ده تقدير من اسم الشبكة والـASN، مش فحص مؤكد.",
      emailTitle: "فحص إيميل",
      emailLabel: "الإيميل",
      emailBtn: "افحص الإيميل",
      emailNote: "الصيغة بتتفحص على جهازك. سيرفرات البريد (MX) بنسأل عنها اسم الدومين بس من Google DNS، وصورة جرافتار بتتطلب بالبصمة (md5) مش بالإيميل نفسه.",
      emailFormat: "الصيغة",
      emailDomain: "الدومين",
      emailMx: "سيرفرات البريد (MX)",
      emailGrav: "جرافتار",
      formatOk: "صيغة صحيحة",
      formatBad: "الصيغة غلط",
      mxYes: "موجود ({n} سيرفر)",
      mxNo: "مفيش سيرفرات بريد — الدومين غالبًا مش بيستقبل إيميل",
      mxNull: "الدومين معلن إنه مش بيستقبل إيميل (null MX)",
      mxErr: "معرفناش نسأل DNS دلوقتي",
      domainNoExist: "الدومين مش موجود",
      gravYes: "فيه صورة",
      gravNo: "مفيش صورة",
      emailLoading: "بنسأل DNS...",
      qrTitle: "QR للرقم",
      qrLabel: "الرقم بالصيغة الدولية",
      qrBtn: "اعمل QR",
      qrDl: "نزّل الصورة",
      qrNote: "الـQR بيتولّد جوه المتصفح على جهازك، مفيش أي صورة أو خدمة خارجية.",
      qrEmpty: "اكتب رقم الأول.",
      qrBad: "الرقم مش صالح — اكتبه بالصيغة الدولية زي +201012345678.",
      qrReady: "جاهز — امسح الكود بكاميرا الموبايل.",
      qrReadTitle: "اقرا QR",
      qrReadHint: "ارفع صورة فيها QR، أو شغّل الكاميرا ووجّهها ناحيته. الصورة بتتفك على جهازك.",
      qrReadUpload: "ارفع صورة",
      qrCamStart: "شغّل الكاميرا",
      qrCamStop: "اقفل الكاميرا",
      qrReadWorking: "بنفك الكود...",
      qrReadOk: "اتقرا تمام.",
      qrReadNone: "مفيش QR واضح في الصورة دي. جرّب صورة أوضح أو أقرب.",
      qrReadImgErr: "الصورة مش بتتقرا.",
      qrCamNo: "المتصفح ده مش بيسمح بالكاميرا من هنا.",
      qrCamAsk: "بنستأذن الكاميرا...",
      qrCamOn: "وجّه الكاميرا ناحية الكود.",
      qrCamErr: "الكاميرا مش شغالة (مرفوضة أو مش موجودة).",
      qrReadOutCap: "اللي مكتوب في الكود",
      qrReadCopy: "انسخ",
      qrReadOpen: "افتح اللينك",
      qrReadNote: "فك الكود بيحصل جوه الصفحة بمكتبة jsQR الموجودة مع التطبيق — مفيش صورة أو كود بيتبعت لأي سيرفر. الكاميرا بتشتغل بس لو المتصفح سامح، ومش بتسجّل حاجة.",
      profTitle: "صورة بروفايل جاهزة",
      prof1: "قصّة قريبة",
      prof2: "سيلويت في الضباب",
      prof3: "قاعد في الضلمة",
      prof4: "سما رمادية",
      prof5: "بروفايل جانبي",
      prof6: "ضحكة خفيفة",
      prof7: "وش مخفي",
      prof8: "عين واحدة",
      prof9: "واقف",
      prof10: "ضهره لينا",
      prof11: "متحركة",
      prof12: "ماسك وتاج",
      prof13: "خلفية مافيا",
      prof14: "بلكونة المدينة",
      prof15: "ضهره للمدينة",
      prof16: "ورد أحمر",
      prof17: "مطر ونبيتي",
      prof18: "وردة سودة",
      prof19: "بيظبط الكم",
      prof20: "سطح المدينة",
      prof21: "قعدة المدينة",
      prof22: "قناع بنفسجي",
      prof23: "وشوشة الليل",
      prof24: "حبر بنفسجي",
      prof25: "هودي أسود",
      prof26: "ليل المدينة",
      prof27: "طريق الليل",
      prof28: "تحت الشجرة",
      prof29: "قعدة الغابة",
      prof30: "برج إيفل",
      prof31: "مطر ونيون",
      prof32: "جيتار في الضلمة",
      prof33: "جيتار في النور",
      prof34: "سيلويت السطوح",
      shareResBtn: "شارك النتيجة",
      shareCardNote: "الكارت جاهز للمشاركة.",
      profDl: "نزّل الصورة",
      profShare: "شارك",
      profNext: "صورة تانية",
      histTitle: "آخر ١٠ فحوصات",
      histClear: "امسح السجل",
      histEmpty: "لسه مفيش فحوصات.",
      histNote: "محفوظ على جهازك بس.",
      bulkTitle: "فحص قايمة أرقام",
      bulkChip: "حتى ١٠٠ رقم",
      bulkPlaceholder: "كل رقم في سطر، أو مفصولين بفواصل\nمثال: 01012345678, +14155552671",
      bulkBtn: "افحص القايمة",
      bulkSummary: "{ok} صح من {total}",
      bulkCapped: "خدنا أول ١٠٠ رقم بس.",
      bulkHeadNum: "الرقم",
      bulkHeadRes: "النتيجة",
      bulkHeadCountry: "البلد",
      bulkHeadType: "النوع",
      yes: "صح",
      no: "غلط",
      cardFooter: "كل الفحص على جهازك"
    },
    en: {
      dir: "ltr",
      title: "مهاب الجوكࢪ · Number Checker",
      tagline: "A whole toolbox in one page · everything runs on your device",
      shareBtn: "Share",
      shareTitle: "مهاب الجوكࢪ",
      shareText: "مهاب الجوكࢪ — a whole toolbox in one page: phone check, IP, email, domain, QR, Arabic and English fancy text, password, photo check, link shortener, link inspector, currency, amount in words, age, barcode. Free, no signup, installs on your phone like an app.",
      shareCopied: "Copied ✓",
      shareFail: "Could not copy. The link: ",
      newChip: "New",
      visitsOne: "people have used the app",
      checkTitle: "Check a number",
      offlineChip: "Offline",
      countryLabel: "Country",
      phoneLabel: "Phone number",
      hint: "Type an international number (+20...) or a local one and pick the country.",
      checkBtn: "Check number",
      clearBtn: "Clear",
      examplesLabel: "Try:",
      aboutTitle: "About",
      localChip: "Fully local",
      a1: "The number check, the QR and the password generator run inside your browser, on your device. The IP, email and domain tools need the internet: IP data comes from ipwho.is, mail servers are asked from Google DNS by domain name only, the Gravatar picture comes from Gravatar by hash, and domain records and registration data come from Google DNS and RDAP — nothing beyond what each tool says is sent.",
      a2: "No numbers are reported, nothing is uploaded, and nothing is sent to anyone.",
      a3: "The parsing library (libphonenumber-js) is bundled with the page, so it is not fetched from the internet when you check.",
      a4: "\"Valid\" means the number matches the country's international numbering plan. It does not mean the number is verified or that it belongs to anyone in particular. There is no verification here.",
      a5: "The Egyptian network comes from the original prefix only. With number portability, the number may now be on another network.",
      a6: "This app is independent, named \"مهاب الجوكࢪ\", and is not connected to any company or other app.",
      a7: "Saved in your browser on this device: your language choice, and the last 10 numbers you checked (you can clear that with \"Clear history\").",
      a8: "The profile pictures here are ink-style anime drawings bundled inside the app; no images are loaded from the internet.",
      a9: "The number, QR and password tools work offline after the first visit, and the app can be installed on your phone's home screen and open on its own like any app.",
      a10: "The app's Telegram channel: @mohab_jokr — new tools land there first.",
      updated: "Last updated: December 20, 2026",
      copyBtn: "Copy international format",
      waBtn: "Open in WhatsApp",
      waNote: "WhatsApp is the one that tells you if the number isn't registered.",
      cardBtn: "Make a card",
      cardNote: "Card is ready.",
      cardTitle: "Number check card",
      copied: "Copied ✓",
      copyFail: "Copy is blocked here, copy the number above.",
      autoCountry: "Auto · from the + code",
      valid: "Valid number",
      invalid: "Invalid number",
      warn: "Missing info",
      rCountry: "Country",
      rDial: "Country code",
      rType: "Line type",
      rNet: "Network",
      rPrefix: "Prefix",
      rIntl: "International",
      rNat: "National",
      unknown: "Unknown",
      tMOBILE: "Mobile",
      tFIXED_LINE: "Landline",
      tFIXED_LINE_OR_MOBILE: "Landline or mobile",
      tTOLL_FREE: "Toll-free",
      tPREMIUM_RATE: "Premium rate",
      tSHARED_COST: "Shared cost",
      tVOIP: "VoIP",
      tPERSONAL_NUMBER: "Personal number",
      tPAGER: "Pager",
      tUAN: "Unified number",
      tVOICEMAIL: "Voicemail",
      reasonEmpty: "Type a number first.",
      reasonNoCountry: "Pick a country, or type the number in international form starting with +.",
      reasonBadCountry: "The country code in this number is not recognised.",
      reasonLength: "The length does not fit numbers in this country.",
      reasonShape: "The length is right, but the digits do not match this country's numbering plan.",
      voda: "Vodafone",
      eti: "Etisalat",
      orange: "Orange",
      we: "WE",
      jokesValid: [
        "This number is standing on its own two feet ✅",
        "Clean number, like clockwork",
        "That number is alive and well",
        "Solid number, no notes"
      ],
      jokesInvalid: [
        "That number flew away, my friend",
        "Is this a number or a room key? Not quite",
        "That number took a wrong turn",
        "It broke in the middle, try again"
      ],
      tabPhone: "Number",
      tabIp: "IP",
      tabEmail: "Email",
      tabQr: "QR",
      needNet: "Needs internet",
      tabDomain: "Domain",
      tabPass: "Password",
      domainTitle: "Domain check",
      domainLabel: "Domain (no https)",
      domainBtn: "Check the domain",
      domainNote: "DNS records are asked from Google DNS, and registration data from RDAP (the official domain registry) — free, no key. Only the domain name is sent.",
      domainLoading: "Asking DNS and RDAP...",
      domainEmpty: "Type a domain first.",
      domainBad: "That is not a domain shape. Try example.com",
      domainIp: "IP address",
      domainIpv6: "IPv6 address",
      domainNs: "Name servers (NS)",
      domainMx: "Mail servers (MX)",
      domainNoExist: "Not registered",
      domainNoResolve: "No address — the domain does not resolve",
      domainRegistrar: "Registrar",
      domainCreated: "Registered",
      domainExpires: "Expires",
      domainStatus: "Domain status",
      domainNoRdap: "No registration data for this extension",
      domainRdapErr: "Could not fetch registration data",
      domainOk: "Registered and resolves to an address.",
      domainRegisteredNoDns: "Registered, but it does not resolve to any address right now.",
      domainFree: "This domain is not registered. (Final availability is confirmed at the registrar.)",
      domainDnsErr: "Could not reach DNS right now. Try again.",
      passTitle: "Password generator",
      passLabel: "Password",
      passLenLabel: "Length",
      passUpper: "Capitals (A-Z)",
      passLower: "Lowercase (a-z)",
      passDigits: "Digits (0-9)",
      passSymbols: "Symbols (!@#$)",
      passBtn: "New password",
      passCopy: "Copy",
      passCopied: "Copied on your device.",
      passNeedOne: "Pick at least one character type.",
      passNote: "Generated on your device with the browser's crypto random generator. It is never sent or stored.",
      passStrength: "Strength: {s} · about {b} bits",
      passWeak: "Weak",
      passMid: "Medium",
      passStrong: "Strong",
      passVstrong: "Very strong",
      tabFancy: "Fancy",
      tabImg: "Photo",
      fancyTitle: "Fancy text",
      fancyLabel: "Type a name or some words",
      fancyHint: "Tap any style to copy it, then paste it in WhatsApp or Telegram.",
      fancyNote: "Styles swap the letters for decorative Unicode characters, all on your device. Any style this device cannot draw is hidden automatically, so what you see is what works.",
      fancyEmpty: "Type something first.",
      fancyCopy: "Tap to copy",
      styBold: "Bold",
      styItalic: "Italic",
      styBoldItalic: "Bold italic",
      styScript: "Script",
      styBoldScript: "Bold script",
      styFraktur: "Gothic",
      styDouble: "Outline",
      stySans: "Sans",
      stySansBold: "Sans bold",
      styMono: "Typewriter",
      styFull: "Full width",
      styCircle: "Circles",
      stySquare: "Squares",
      stySmall: "Small caps",
      styStrike: "Struck",
      styUnder: "Underlined",
      styArabicJoin: "Arabic stretched",
      styArabicOver: "Arabic underline",
      styArabicTilde: "Arabic wave",
      styArabicDots: "Arabic stress",
      styStars: "Stars",
      styCrown: "Crown",
      styFrames: "Frame",
      styDots: "Dots",
      styLines: "Lines",
      styCircleNeg: "Filled circles",
      styParen: "In brackets",
      styRegion: "Flag letters",
      stySuper: "Superscript",
      stySub: "Subscript",
      styUpside: "Upside down",
      styMirror: "Mirrored",
      styDoubleUnder: "Double underline",
      styOverline: "Overlined",
      styWavy: "Wavy",
      stySlash: "Slashed",
      styDotted: "Dotted",
      styArabicJoinFatha: "Arabic stretched + fatha",
      styArabicFatha: "Arabic fatha",
      styArabicDamma: "Arabic damma",
      styArabicKasra: "Arabic kasra",
      styArabicSukun: "Arabic sukun",
      styArabicTanween: "Arabic tanween",
      styArabicAlef: "Arabic dagger alef",
      styArabicLine: "Arabic underlined",
      styRoyal: "Royal",
      styBracket: "Quotes",
      styQuran: "Quranic brackets",
      styOrnate: "Arabic ornament",
      styComet: "Comet",
      styFleur: "Fleur",
      stySkull: "Skull",
      styChess: "Chess",
      styFlower: "Flower",
      styBlock: "Blocks",
      styDiamond: "Diamond",
      styArrow: "Arrow",
      leakTitle: "Was it leaked?",
      leakLabel: "The password to check",
      leakBtn: "Check the password",
      leakNote: "We ask the free Pwned Passwords service with only the first 5 characters of the password's SHA-1 hash — the password itself never leaves your device and is never stored. The answer says how many times it showed up in known breaches.",
      leakEmpty: "Type the password first.",
      leakNoCrypto: "This browser does not support the needed crypto.",
      leakWorking: "Checking the hash...",
      leakFound: "This password showed up {n} times in known breaches. Change it now, and anywhere else you used it.",
      leakClean: "Not in the known breaches. (Not a strength guarantee, just that it is not in the leaked lists.)",
      leakErr: "The service is not answering right now. Try again.",
      imgTitle: "Photo details",
      imgHint: "Upload a photo and the app tells you when it was taken, the phone or camera, where it was taken if that is in the file, and any editing app that left its name.",
      imgPick: "Upload a photo",
      imgNote: "The data is read from the file itself on your device, and no photo is sent anywhere. The app only reports what the file says — it does not judge whether a photo is real or fake, because that data can be removed or changed.",
      imgWorking: "Reading the file...",
      imgName: "File name",
      imgSize: "File size",
      imgType: "File type",
      imgDevice: "Phone / camera",
      imgLens: "Lens",
      imgTaken: "Taken",
      imgSoftware: "Software in the file",
      imgDims: "Dimensions",
      imgGps: "Taken at",
      imgNoExif: "This photo has no EXIF data — either it was stripped when it was sent on WhatsApp or Telegram, or the photo never came from a camera (a screenshot, for example).",
      imgNoGps: "No location saved in this photo — it gets stripped when a photo is sent on WhatsApp or Telegram, or when the camera is not allowed to use location.",
      imgHeicGps: "None — this is a HEIC file and its data is not read here.",
      imgHeic: "This is a HEIC file (like iPhone photos). Its data is stored differently and is not read here — convert it to JPG or take a screenshot and it will work.",
      imgHasSoftware: "The photo data names software: {s} — so it passed through a computer or an editing app. That is not proof the photo is fake.",
      imgHasExif: "The photo carries data from the device that shot it. That is not proof it is real or fake.",
      imgMap: "Open the place on the map",
      imgErr: "That file could not be read.",
      tabBarcode: "Barcode",
      tabLink: "Link",
      tabLinkCheck: "Link check",
      tabTafqit: "Amount in words",
      tabAge: "Age",
      lcTitle: "Link inspector",
      lcLabel: "The link you want to see the destination of",
      lcBtn: "Check the link",
      lcWorking: "Following redirects...",
      lcEmpty: "Type a link first.",
      lcBad: "That is not a valid link — it needs http:// or https:// and a domain.",
      lcErr: "Could not reach the final address. Try again in a moment, or open the link in a private window.",
      lcFinal: "Final address",
      lcDomain: "Final domain",
      lcFrom: "Domain you typed",
      lcHow: "How it was checked",
      lcHowDirect: "Directly from the browser",
      lcHowService: "Through a redirect-tracing service (microlink)",
      lcShortWarn: "This is a shortened link — it hides the real address. Look at the final address above before opening it.",
      lcMoved: "The link redirects elsewhere; the address above is what actually opens.",
      lcSame: "No redirects — the link goes straight there.",
      lcOpen: "Open the final address",
      lcCopy: "Copy the final address",
      lcCopied: "Copied on your device.",
      tabCurrency: "Currency",
      grpNumbers: "Numbers",
      grpNet: "Internet",
      grpTools: "Tools",
      grpPhotos: "Photos",
      linkTitle: "Shorten a link",
      linkLabel: "The long link",
      linkBtn: "Shorten it",
      linkNote: "Uses is.gd (free, no key). The link you type goes to that service to get a short version — do not paste anything private.",
      lcNote: "Follows the redirects and shows the final address only — it does not open the page for you, does not show its content, and does not tell you whether the page is a scam. The link you type goes to a free no-key service so it can find the end of the chain.",
      linkEmpty: "Paste the link first.",
      linkBad: "That does not look like a link. Try example.com/any-page",
      linkWorking: "Shortening...",
      linkErr: "The service is not answering right now. Try again.",
      linkOutCap: "Short link",
      linkCopy: "Copy the link",
      linkOpen: "Open the link",
      linkCopied: "Copied.",
      curTitle: "Currency converter",
      curAmountLabel: "Amount",
      curFromLabel: "From",
      curToLabel: "To",
      curBtn: "Convert",
      curNote: "Rates come from open.er-api.com (free, no key) and update daily. This is the reference market rate; banks may differ.",
      tfTitle: "Amount in Arabic words",
      tfLabel: "Amount in digits",
      tfCurLabel: "Currency",
      tfBtn: "Turn it into words",
      tfEmpty: "Type an amount first.",
      tfBad: "Amount not understood — digits only, a decimal point is fine.",
      tfBig: "That amount is too large — the maximum is 999,999,999,999.99",
      tfCopy: "Copy the text",
      tfNote: "Writes the amount as Arabic words for invoices and receipts, piasters included. The conversion happens on your device and nothing is sent anywhere.",
      ageTitle: "Age calculator",
      ageLabel: "Date of birth",
      ageBtn: "Calculate",
      ageEmpty: "Pick a date of birth first.",
      ageFuture: "That date is in the future — check the year.",
      ageYears: "Age",
      ageTotal: "Total days",
      ageNext: "Next birthday",
      ageLeft: "Days until then",
      ageBorn: "Born on a",
      ageToday: "Happy birthday — today is the day 🎉",
      ageDayUnit: "days",
      ageNote: "The calculation runs on your device from the date you type; the date itself is never sent anywhere.",
      curWorking: "Getting the rate...",
      curErr: "Could not get the rate right now. Try again.",
      curRateLine: "Rate: {a} = {b} · updated {d}",
      curUpdated: "Rates updated",
      bcTitle: "Barcode generator",
      bcLabel: "Text or number",
      bcBtn: "Make the barcode",
      bcDl: "Download the image",
      bcNote: "Code128 barcode, generated inside your browser on your device; nothing is sent anywhere.",
      bcEmpty: "Type some text or a number first.",
      bcBad: "That text has characters Code128 cannot encode (it takes English letters, digits and simple symbols).",
      bcErr: "The barcode library is not loaded.",
      bcReady: "Ready — download the image or screenshot it.",
      cur_EGP: "Egyptian pound",
      cur_USD: "US dollar",
      cur_SAR: "Saudi riyal",
      cur_AED: "UAE dirham",
      cur_EUR: "Euro",
      cur_GBP: "Pound sterling",
      cur_KWD: "Kuwaiti dinar",
      cur_QAR: "Qatari riyal",
      cur_JOD: "Jordanian dinar",
      cur_BHD: "Bahraini dinar",
      cur_OMR: "Omani rial",
      cur_IQD: "Iraqi dinar",
      cur_LYD: "Libyan dinar",
      cur_MAD: "Moroccan dirham",
      cur_DZD: "Algerian dinar",
      cur_TND: "Tunisian dinar",
      cur_SDG: "Sudanese pound",
      cur_SYP: "Syrian pound",
      cur_LBP: "Lebanese pound",
      cur_YER: "Yemeni rial",
      cur_TRY: "Turkish lira",
      cur_RUB: "Russian ruble",
      cur_CAD: "Canadian dollar",
      cur_AUD: "Australian dollar",
      cur_JPY: "Japanese yen",
      cur_CNY: "Chinese yuan",
      cur_INR: "Indian rupee",
      cur_PKR: "Pakistani rupee",
      cur_CHF: "Swiss franc",
      cur_SEK: "Swedish krona",
      installBtn: "Install app",
      installTip: "No install button? Use your browser menu and pick “Add to Home screen”.",
      ipTitle: "IP check",
      ipLabel: "IP (leave it empty to check your own)",
      ipBtn: "Check the IP",
      ipNote: "Data comes from ipwho.is (free, no key). The check sends them the IP only, nothing else.",
      ipIp: "IP",
      ipCountry: "Country",
      ipCity: "City",
      ipRegion: "Region",
      ipIsp: "Provider",
      ipAsn: "ASN",
      ipLoading: "Fetching...",
      ipErr: "Could not get the IP data right now. Try again in a moment.",
      ipErrBad: "That is not a valid IP. Type one like 8.8.8.8, or leave it empty.",
      ipVpn: "Looks like a VPN or proxy",
      ipHost: "Looks like a server or hosting provider (usually not a person's connection)",
      ipNormal: "Looks like a normal connection, no VPN or hosting sign",
      ipVerdictNote: "This is a guess from the network name and ASN, not a confirmed check.",
      emailTitle: "Email check",
      emailLabel: "Email",
      emailBtn: "Check the email",
      emailNote: "The format is checked on your device. For mail servers (MX) only the domain name is asked from Google DNS, and the Gravatar picture is requested by its hash (md5), not by the email itself.",
      emailFormat: "Format",
      emailDomain: "Domain",
      emailMx: "Mail servers (MX)",
      emailGrav: "Gravatar",
      formatOk: "Valid format",
      formatBad: "Wrong format",
      mxYes: "Found ({n} servers)",
      mxNo: "No mail servers — the domain probably cannot receive email",
      mxNull: "The domain says it accepts no email (null MX)",
      mxErr: "Could not ask DNS right now",
      domainNoExist: "The domain does not exist",
      gravYes: "Has a picture",
      gravNo: "No picture",
      emailLoading: "Asking DNS...",
      qrTitle: "QR for the number",
      qrLabel: "Number in international format",
      qrBtn: "Make QR",
      qrDl: "Download image",
      qrNote: "The QR is generated inside your browser on your device, no external image or service.",
      qrEmpty: "Type a number first.",
      qrBad: "That number is not valid. Use international format like +201012345678.",
      qrReady: "Ready — scan it with the phone camera.",
      qrReadTitle: "Read a QR",
      qrReadHint: "Upload a picture with a QR, or turn the camera on and point it at one. The picture is decoded on your device.",
      qrReadUpload: "Upload a picture",
      qrCamStart: "Turn on camera",
      qrCamStop: "Turn off camera",
      qrReadWorking: "Decoding...",
      qrReadOk: "Decoded.",
      qrReadNone: "No clear QR in this picture. Try a sharper or closer one.",
      qrReadImgErr: "That picture could not be read.",
      qrCamNo: "This browser does not allow the camera here.",
      qrCamAsk: "Asking for the camera...",
      qrCamOn: "Point the camera at the code.",
      qrCamErr: "The camera is not working (blocked or missing).",
      qrReadOutCap: "What the code says",
      qrReadCopy: "Copy",
      qrReadOpen: "Open the link",
      qrReadNote: "Decoding runs inside the page with the bundled jsQR library — no picture or code is sent to any server. The camera only runs if the browser allows it, and nothing is recorded.",
      profTitle: "Ready profile picture",
      prof1: "Close crop",
      prof2: "Silhouette in fog",
      prof3: "Sitting in the dark",
      prof4: "Gray sky",
      prof5: "Side profile",
      prof6: "Slight laugh",
      prof7: "Hidden face",
      prof8: "One eye",
      prof9: "Standing",
      prof10: "Back turned",
      prof11: "Live",
      prof12: "Mask and crown",
      prof13: "Mafia wall",
      prof14: "City balcony",
      prof15: "Back to the city",
      prof16: "Red roses",
      prof17: "Rain and burgundy",
      prof18: "Black rose",
      prof19: "Cuff check",
      prof20: "Rooftop city",
      prof21: "City lounge",
      prof22: "Purple mask",
      prof23: "Night whisper",
      prof24: "Purple ink",
      prof25: "Black hoodie",
      prof26: "City night",
      prof27: "Night road",
      prof28: "Under the tree",
      prof29: "Forest sit",
      prof30: "Eiffel Tower",
      prof31: "Rain and neon",
      prof32: "Guitar in the dark",
      prof33: "Guitar in the light",
      prof34: "Rooftop silhouette",
      shareResBtn: "Share result",
      shareCardNote: "Card ready to share.",
      profDl: "Download",
      profShare: "Share",
      profNext: "Another picture",
      histTitle: "Last 10 checks",
      histClear: "Clear history",
      histEmpty: "No checks yet.",
      histNote: "Saved on your device only.",
      bulkTitle: "Check a list of numbers",
      bulkChip: "Up to 100",
      bulkPlaceholder: "One number per line, or separated by commas\nExample: 01012345678, +14155552671",
      bulkBtn: "Check the list",
      bulkSummary: "{ok} valid out of {total}",
      bulkCapped: "Only the first 100 numbers were used.",
      bulkHeadNum: "Number",
      bulkHeadRes: "Result",
      bulkHeadCountry: "Country",
      bulkHeadType: "Type",
      yes: "Valid",
      no: "Invalid",
      cardFooter: "Everything runs on your device"
    }
  };

  var lang = "ar";
  try { if (localStorage.getItem("mj-check-lang") === "en") lang = "en"; } catch (e) {}
  function t(k) { return (T[lang] && T[lang][k]) || T.ar[k] || k; }

  /* ---------- helpers ---------- */
  var AR_DIGITS = "٠١٢٣٤٥٦٧٨٩";
  var FA_DIGITS = "۰۱۲۳۴۵۶۷۸۹";

  function normalizeDigits(s) {
    var out = "";
    for (var i = 0; i < s.length; i++) {
      var ch = s.charAt(i);
      var ai = AR_DIGITS.indexOf(ch);
      var fi = FA_DIGITS.indexOf(ch);
      if (ai > -1) out += String(ai);
      else if (fi > -1) out += String(fi);
      else out += ch;
    }
    return out;
  }

  function cleanNumber(raw) {
    var s = normalizeDigits(String(raw)).trim();
    s = s.replace(/[\s\-().\u2010-\u2015]/g, "");
    var plus = s.charAt(0) === "+";
    s = s.replace(/[^\d]/g, "");
    if (s.slice(0, 2) === "00") { s = s.slice(2); plus = true; }
    return plus ? "+" + s : s;
  }

  function regionName(code) {
    if (!code) return t("unknown");
    try {
      var dn = new Intl.DisplayNames([lang === "ar" ? "ar" : "en"], { type: "region" });
      var n = dn.of(code);
      if (n && n !== code) return n;
    } catch (e) {}
    return code;
  }

  function typeLabel(type) {
    if (!type) return "";
    var key = "t" + type;
    return T[lang][key] || T.ar[key] || type;
  }

  function fmtTime(ts) {
    var d = new Date(ts), now = new Date();
    var loc = (lang === "ar" ? "ar-EG-u-nu-latn" : "en-GB");
    try {
      if (d.toDateString() === now.toDateString()) {
        return new Intl.DateTimeFormat(loc, { hour: "2-digit", minute: "2-digit" }).format(d);
      }
      return new Intl.DateTimeFormat(loc, { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }).format(d);
    } catch (e) {
      return String(d).slice(4, 21);
    }
  }

  /* ---------- Egypt carrier ---------- */
  var EG_CARRIERS = [
    { p: "10", key: "voda", label: "010" },
    { p: "11", key: "eti", label: "011" },
    { p: "12", key: "orange", label: "012" },
    { p: "15", key: "we", label: "015" }
  ];

  function egCarrier(national) {
    if (!national) return null;
    for (var i = 0; i < EG_CARRIERS.length; i++) {
      if (national.indexOf(EG_CARRIERS[i].p) === 0) {
        return { name: t(EG_CARRIERS[i].key), prefix: EG_CARRIERS[i].label };
      }
    }
    return null;
  }

  /* ---------- DOM ---------- */
  var $ = function (id) { return document.getElementById(id); };
  var countrySel = $("country");
  var phoneInput = $("phone");
  var checkBtn = $("checkBtn");
  var clearBtn = $("clearBtn");
  var langBtn = $("langBtn");
  var resultBox = $("result");
  var badgeEl = $("badge");
  var resNumEl = $("resNum");
  var resReasonEl = $("resReason");
  var resRowsEl = $("resRows");
  var jokeEl = $("joke");
  var copyBtn = $("copyBtn");
  var copyNoteEl = $("copyNote");
  var shareResBtn = $("shareResBtn");
  var shareCardNoteEl = $("shareCardNote");
  var waBtn = $("waBtn");
  var waNote = $("waNote");
  var cardBtn = $("cardBtn");
  var cardNoteEl = $("cardNote");
  var profilesCard = $("profilesCard");
  var profImg = $("profImg");
  var profVid = $("profVid");
  var profCap = $("profCap");
  var profDl = $("profDl");
  var profSh = $("profSh");
  var profNext = $("profNext");
  var histCard = $("historyCard");
  var histList = $("histList");
  var histClear = $("clearHist");
  var bulkInput = $("bulkInput");
  var bulkBtn = $("bulkBtn");
  var bulkClear = $("bulkClear");
  var bulkSummary = $("bulkSummary");
  var bulkTable = $("bulkTable");

  var lastIntl = "";
  var lastResult = null;
  var skipHist = false;
  var suppressScroll = false;

  /* ---------- country list ---------- */
  var countries = [];
  try { countries = LP.getCountries() || []; } catch (e) { countries = []; }

  function fillCountries() {
    var prev = countrySel.value;
    var list = countries.slice().map(function (c) {
      var cc = "";
      try { cc = LP.getCountryCallingCode(c); } catch (e) {}
      return { code: c, cc: cc, name: regionName(c) };
    });
    list.sort(function (a, b) { return a.name.localeCompare(b.name, lang === "ar" ? "ar" : "en"); });

    var html = '<option value="">' + t("autoCountry") + "</option>";
    for (var i = 0; i < list.length; i++) {
      html += '<option value="' + list[i].code + '">' + list[i].name + " (+" + list[i].cc + ")</option>";
    }
    countrySel.innerHTML = html;
    countrySel.value = prev || "EG";
    if (!countrySel.value) countrySel.value = "EG";
  }

  /* ---------- analyze ---------- */
  function analyze(raw, country) {
    var s = cleanNumber(raw);
    var digits = s.replace(/\D/g, "");

    if (!digits) return { kind: "warn", reason: t("reasonEmpty") };

    var parsed = null;
    if (s.charAt(0) === "+") parsed = LP.parsePhoneNumberFromString(s);
    else if (country) parsed = LP.parsePhoneNumberFromString(s, country);
    else return { kind: "warn", reason: t("reasonNoCountry") };

    if (!parsed) return { kind: "bad", reason: t("reasonBadCountry"), intl: s, country: "", countryName: "", cc: "", typeName: "" };

    var valid = parsed.isValid();
    var possible = parsed.isPossible();
    var cc = parsed.country || country || "";
    var national = parsed.nationalNumber || "";
    var type = "";
    try { type = parsed.getType() || ""; } catch (e) { type = ""; }

    var intl = "+" + parsed.countryCallingCode + national;
    var intlPretty = "";
    var natPretty = "";
    try { intlPretty = parsed.formatInternational(); } catch (e) { intlPretty = intl; }
    try { natPretty = parsed.formatNational(); } catch (e) { natPretty = national; }

    var res = {
      kind: valid ? "ok" : "bad",
      intl: intl,
      intlPretty: intlPretty,
      natPretty: natPretty,
      country: cc,
      countryName: regionName(cc),
      cc: parsed.countryCallingCode,
      type: type,
      typeName: type ? typeLabel(type) : t("unknown"),
      network: "",
      reason: ""
    };

    if (!valid) {
      res.reason = possible ? t("reasonShape") : t("reasonLength");
      return res;
    }

    if (cc === "EG") {
      var carrier = null;
      if (type === "MOBILE" || type === "FIXED_LINE_OR_MOBILE") carrier = egCarrier(national);
      if (carrier) res.network = carrier.name + " · " + carrier.prefix;
      else if (type === "FIXED_LINE") res.network = t("tFIXED_LINE") + " · " + (national.charAt(0) === "2" ? "02" : national.slice(0, 2));
      else res.network = t("unknown");
    }
    return res;
  }

  /* ---------- render result ---------- */
  function setBadge(kind, text) {
    badgeEl.className = "badge " + kind;
    badgeEl.textContent = text;
  }

  function addRow(label, value, opts) {
    var row = document.createElement("div");
    var dt = document.createElement("dt");
    dt.textContent = label;
    var dd = document.createElement("dd");
    dd.textContent = value;
    if (opts && opts.mono) dd.className = "mono";
    if (opts && opts.hi) dd.className = (dd.className ? dd.className + " " : "") + "hi";
    row.appendChild(dt);
    row.appendChild(dd);
    resRowsEl.appendChild(row);
  }

  function pickJoke(kind) {
    var list = kind === "ok" ? T[lang].jokesValid : (kind === "bad" ? T[lang].jokesInvalid : null);
    if (!list || !list.length) return "";
    return list[Math.floor(Math.random() * list.length)];
  }

  /* ---------- state that survives a reload ---------- */
  var STATE_KEY = "mj-check-state";
  var STATE_TTL = 2 * 60 * 60 * 1000;

  function saveState() {
    var payload = {
      phone: phoneInput.value || "",
      country: countrySel.value || "",
      prof: profIndex,
      t: Date.now()
    };
    try { sessionStorage.setItem(STATE_KEY, JSON.stringify(payload)); } catch (e) {}
    try { localStorage.setItem(STATE_KEY, JSON.stringify(payload)); } catch (e) {}
  }

  function clearState() {
    try { sessionStorage.removeItem(STATE_KEY); } catch (e) {}
    try { localStorage.removeItem(STATE_KEY); } catch (e) {}
  }

  function readState() {
    var raw = null;
    try { raw = JSON.parse(sessionStorage.getItem(STATE_KEY) || "null"); } catch (e) { raw = null; }
    if (!raw) {
      try { raw = JSON.parse(localStorage.getItem(STATE_KEY) || "null"); } catch (e) { raw = null; }
    }
    if (!raw || !raw.phone) return null;
    if (raw.t && (Date.now() - raw.t) > STATE_TTL) { clearState(); return null; }
    return raw;
  }

  function restoreState() {
    var st = readState();
    if (!st) return;
    if (st.country !== undefined) countrySel.value = st.country;
    phoneInput.value = st.phone;
    suppressScroll = true;
    skipHist = true;
    check(true);
    skipHist = false;
    suppressScroll = false;
    if (typeof st.prof === "number" && st.prof >= 0 && st.prof < PROFILES.length) {
      profIndex = st.prof;
      renderProfile();
    }
  }

  function showResult(kind, badgeText, displayNum, reason, rows, intlCopy) {
    resRowsEl.innerHTML = "";
    resultBox.hidden = false;
    setBadge(kind, badgeText);
    resNumEl.textContent = displayNum || "";
    jokeEl.textContent = pickJoke(kind);
    jokeEl.className = "joke " + (kind === "ok" ? "ok" : "bad");
    resReasonEl.textContent = reason || "";
    (rows || []).forEach(function (r) { addRow(r[0], r[1], r[2]); });

    lastIntl = intlCopy || "";
    copyBtn.hidden = !lastIntl;
    shareResBtn.hidden = !(kind === "ok" && lastIntl);

    if (kind === "ok" && lastIntl) {
      waBtn.href = "https://wa.me/" + lastIntl.replace(/\D/g, "");
      waBtn.hidden = false;
      waNote.hidden = false;
    } else {
      waBtn.removeAttribute("href");
      waBtn.hidden = true;
      waNote.hidden = true;
    }

    cardBtn.hidden = !(kind === "ok" || kind === "bad");
    profilesCard.hidden = kind !== "ok";
    if (kind === "ok" && intlCopy) profileForNumber(intlCopy);
    cardNoteEl.hidden = true;
    cardNoteEl.textContent = "";
    copyNoteEl.hidden = true;
    copyNoteEl.textContent = "";
    shareCardNoteEl.hidden = true;
    shareCardNoteEl.textContent = "";
    if (!suppressScroll) {
      resultBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
    saveState();
  }

  /* ---------- check ---------- */
  function check(silent) {
    var r = analyze(phoneInput.value, countrySel.value || undefined);

    if (r.kind === "warn") {
      showResult("warn", t("warn"), "", r.reason, [], "");
      return;
    }

    if (r.kind === "bad") {
      var rows = [];
      if (r.country) {
        rows.push([t("rCountry"), r.countryName]);
        rows.push([t("rDial"), "+" + r.cc, { mono: true }]);
      }
      lastResult = r;
      showResult("bad", t("invalid"), r.intlPretty || r.intl, r.reason, rows, "");
      if (r.intl && !skipHist) pushHist(r.intl, false);
      return;
    }

    var rowsOk = [
      [t("rCountry"), r.countryName],
      [t("rDial"), "+" + r.cc, { mono: true }],
      [t("rType"), r.typeName]
    ];
    if (r.country === "EG") rowsOk.push([t("rNet"), r.network, { hi: true }]);
    rowsOk.push([t("rIntl"), r.intlPretty, { mono: true }]);
    rowsOk.push([t("rNat"), r.natPretty, { mono: true }]);

    lastResult = r;
    showResult("ok", "✓ " + t("valid"), r.intlPretty, "", rowsOk, r.intl);
    if (!skipHist) pushHist(r.intl, true);
  }

  /* ---------- profile pictures ---------- */
  var PROFILES = [];
  for (var pi = 1; pi <= 10; pi++) {
    var pnum = (pi < 10 ? "0" : "") + pi;
    PROFILES.push({ file: "assets/profile-" + pnum + ".jpg", key: "prof" + pi });
  }
  PROFILES.push({ file: "assets/profile-11.mp4", key: "prof11", type: "video", poster: "assets/profile-11-poster.jpg" });
  for (var pj = 12; pj <= 34; pj++) {
    PROFILES.push({ file: "assets/profile-" + pj + ".jpg", key: "prof" + pj });
  }

  var profIndex = 0;
  var profBase = 0;

  function hashIndex(str, mod) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return (h >>> 0) % mod;
  }

  function renderProfile() {
    var item = PROFILES[profIndex];
    if (!item) return;
    var isVid = item.type === "video";
    var name = "mohab-joker-" + item.file.split("/").pop();
    profImg.hidden = isVid;
    if (profVid) profVid.hidden = !isVid;
    if (isVid && profVid) {
      if (profVid.getAttribute("src") !== item.file) profVid.setAttribute("src", item.file);
      if (item.poster) profVid.setAttribute("poster", item.poster);
      try {
        var pr = profVid.play();
        if (pr && pr.catch) pr.catch(function () {});
      } catch (e) {}
    } else {
      if (profVid) { try { profVid.pause(); } catch (e) {} }
      profImg.src = item.file;
    }
    profImg.alt = t("profTitle") + " · " + t(item.key);
    profCap.textContent = t(item.key);
    profDl.href = item.file;
    profDl.setAttribute("download", name);
  }

  function profileForNumber(intl) {
    profBase = hashIndex(intl || "", PROFILES.length);
    profIndex = profBase;
    renderProfile();
  }

  function nextProfile() {
    profIndex = (profIndex + 1) % PROFILES.length;
    renderProfile();
    saveState();
  }

  function shareProfile() {
    var item = PROFILES[profIndex];
    if (!item) return;
    var src = item.file;
    var name = "mohab-joker-" + src.split("/").pop();
    var fallback = function () {
      var a = document.createElement("a");
      a.href = src;
      a.download = name;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    };
    if (!navigator.share) { fallback(); return; }
    fetch(src).then(function (r) { return r.blob(); }).then(function (blob) {
      var file = null;
      try { file = new File([blob], name, { type: blob.type || "image/jpeg" }); } catch (e) { file = null; }
      if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
        navigator.share({ files: [file], title: t("profTitle") }).catch(function () {});
      } else {
        fallback();
      }
    }).catch(function () { fallback(); });
  }

  /* ---------- history (device only) ---------- */
  var HIST_KEY = "mj-check-history";
  var HIST_MAX = 10;

  function loadHist() {
    try {
      var raw = JSON.parse(localStorage.getItem(HIST_KEY) || "[]");
      return Array.isArray(raw) ? raw : [];
    } catch (e) { return []; }
  }

  function saveHist(list) {
    try { localStorage.setItem(HIST_KEY, JSON.stringify(list.slice(0, HIST_MAX))); } catch (e) {}
  }

  function pushHist(intl, valid) {
    if (!intl) return;
    var list = loadHist().filter(function (x) { return x.n !== intl; });
    list.unshift({ n: intl, v: !!valid, t: Date.now() });
    saveHist(list);
    renderHist();
  }

  function renderHist() {
    var list = loadHist();
    histList.innerHTML = "";
    if (!list.length) {
      histCard.hidden = true;
      return;
    }
    histCard.hidden = false;
    for (var i = 0; i < list.length; i++) {
      (function (item) {
        var li = document.createElement("li");
        var b = document.createElement("button");
        b.type = "button";
        b.className = "hist-item";

        var n = document.createElement("span");
        n.className = "hn mono";
        n.dir = "ltr";
        n.textContent = item.n;

        var v = document.createElement("span");
        v.className = "hv " + (item.v ? "ok" : "bad");
        v.textContent = item.v ? "✓ " + t("yes") : "✗ " + t("no");

        var tm = document.createElement("span");
        tm.className = "ht";
        tm.textContent = fmtTime(item.t);

        b.appendChild(n);
        b.appendChild(v);
        b.appendChild(tm);
        b.addEventListener("click", function () {
          phoneInput.value = item.n;
          countrySel.value = "";
          check();
          resultBox.scrollIntoView({ behavior: "smooth", block: "start" });
        });
        li.appendChild(b);
        histList.appendChild(li);
      })(list[i]);
    }
  }

  /* ---------- bulk ---------- */
  var BULK_MAX = 100;

  function bulkCheck() {
    var raw = bulkInput.value || "";
    var parts = raw.split(/[\n,;]+/).map(function (s) { return s.trim(); }).filter(function (s) { return s.length > 0; });
    if (!parts.length) {
      bulkSummary.hidden = false;
      bulkSummary.textContent = t("reasonEmpty");
      bulkTable.innerHTML = "";
      return;
    }
    var capped = parts.length > BULK_MAX;
    var items = parts.slice(0, BULK_MAX);
    var country = countrySel.value || undefined;

    var okCount = 0;
    var frag = document.createDocumentFragment();

    var head = document.createElement("div");
    head.className = "bt-head";
    var h1 = document.createElement("span");
    h1.textContent = t("bulkHeadNum") + " · " + t("bulkHeadCountry") + " · " + t("bulkHeadType");
    var h2 = document.createElement("span");
    h2.textContent = t("bulkHeadRes");
    head.appendChild(h1);
    head.appendChild(h2);
    frag.appendChild(head);

    for (var i = 0; i < items.length; i++) {
      var r = analyze(items[i], country);
      var ok = r.kind === "ok";
      if (ok) okCount++;

      var row = document.createElement("div");
      row.className = "bt-row";

      var c1 = document.createElement("span");
      c1.className = "bt-num";
      c1.dir = "ltr";
      c1.textContent = r.intlPretty || r.intl || items[i];

      var c2 = document.createElement("span");
      c2.className = "res " + (ok ? "ok" : "bad");
      c2.textContent = ok ? "✓ " + t("yes") : (r.kind === "warn" ? "?" : "✗ " + t("no"));

      var c3 = document.createElement("span");
      c3.className = "bt-meta";
      c3.textContent = (r.countryName || "-") + (ok && r.typeName ? " · " + r.typeName : "");

      row.appendChild(c1); row.appendChild(c2); row.appendChild(c3);
      frag.appendChild(row);
    }

    bulkTable.innerHTML = "";
    bulkTable.appendChild(frag);

    bulkSummary.hidden = false;
    bulkSummary.textContent = t("bulkSummary").replace("{ok}", okCount).replace("{total}", items.length)
      + (capped ? " · " + t("bulkCapped") : "");
  }

  /* ---------- shareable card (canvas) ---------- */
  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function drawCard() {
    var r = lastResult;
    if (!r || !r.intl) return null;

    var W = 1080, H = 1350;
    var cv = document.createElement("canvas");
    cv.width = W; cv.height = H;
    var x = cv.getContext("2d");
    if (!x) return null;

    var bg = x.createRadialGradient(W / 2, 0, 60, W / 2, 0, H);
    bg.addColorStop(0, "#3c0512");
    bg.addColorStop(0.5, "#0b0408");
    bg.addColorStop(1, "#050306");
    x.fillStyle = bg;
    x.fillRect(0, 0, W, H);

    x.strokeStyle = "rgba(255,43,77,0.07)";
    x.lineWidth = 2;
    for (var gx = 0; gx < W; gx += 60) { x.beginPath(); x.moveTo(gx, 0); x.lineTo(gx, H); x.stroke(); }
    for (var gy = 0; gy < H; gy += 60) { x.beginPath(); x.moveTo(0, gy); x.lineTo(W, gy); x.stroke(); }

    x.strokeStyle = "rgba(255,43,77,0.55)";
    x.lineWidth = 6;
    roundRect(x, 44, 44, W - 88, H - 88, 46);
    x.stroke();

    /* star mark */
    x.save();
    x.translate(W / 2, 152);
    x.beginPath();
    for (var k = 0; k < 10; k++) {
      var ang = -Math.PI / 2 + k * Math.PI / 5;
      var rad = (k % 2 === 0) ? 34 : 15;
      var px = Math.cos(ang) * rad, py = Math.sin(ang) * rad;
      if (k === 0) x.moveTo(px, py); else x.lineTo(px, py);
    }
    x.closePath();
    x.fillStyle = "#ff2b4d";
    x.shadowColor = "rgba(255,43,77,0.85)";
    x.shadowBlur = 28;
    x.fill();
    x.restore();

    /* name + subtitle */
    x.direction = "rtl";
    x.textAlign = "center";
    x.fillStyle = "#ffffff";
    x.shadowColor = "rgba(255,43,77,0.55)";
    x.shadowBlur = 34;
    x.font = '700 82px "Cairo", "Tajawal", "Segoe UI", system-ui, sans-serif';
    x.fillText("مهاب الجوكࢪ", W / 2, 268);
    x.shadowBlur = 0;
    x.fillStyle = "#b39097";
    x.font = '400 32px "Cairo", "Tajawal", "Segoe UI", system-ui, sans-serif';
    x.fillText(t("tagline"), W / 2, 326);

    /* number */
    x.direction = "ltr";
    x.textAlign = "center";
    x.fillStyle = "#ffffff";
    x.font = '700 64px ui-monospace, "SFMono-Regular", Menlo, monospace';
    x.fillText(r.intlPretty || r.intl, W / 2, 470);

    /* badge */
    var ok = r.kind === "ok";
    var bw = 460, bh = 108, bx = (W - bw) / 2, by = 545;
    var grad = x.createLinearGradient(0, by, 0, by + bh);
    if (ok) { grad.addColorStop(0, "#5cf0a3"); grad.addColorStop(1, "#17c46c"); }
    else { grad.addColorStop(0, "#ff4757"); grad.addColorStop(1, "#c00018"); }
    x.save();
    x.shadowColor = ok ? "rgba(53,224,138,0.5)" : "rgba(255,43,77,0.55)";
    x.shadowBlur = 44;
    x.fillStyle = grad;
    roundRect(x, bx, by, bw, bh, bh / 2);
    x.fill();
    x.restore();

    x.direction = "rtl";
    x.textAlign = "center";
    x.fillStyle = ok ? "#04140c" : "#ffffff";
    x.font = '800 48px "Cairo", "Tajawal", "Segoe UI", system-ui, sans-serif';
    x.fillText((ok ? "✓ " : "✗ ") + (ok ? t("valid") : t("invalid")), W / 2, by + 72);

    /* rows */
    var rows = [];
    rows.push([t("rCountry"), r.countryName || t("unknown")]);
    if (r.cc) rows.push([t("rDial"), "+" + r.cc]);
    if (ok) rows.push([t("rType"), r.typeName || t("unknown")]);
    if (ok && r.country === "EG" && r.network) rows.push([t("rNet"), r.network]);
    if (!ok && r.reason) rows.push([t("bulkHeadRes"), r.reason]);

    var ry = 760;
    var rowH = 108;
    for (var i = 0; i < rows.length; i++) {
      x.fillStyle = "rgba(0,0,0,0.38)";
      roundRect(x, 110, ry, W - 220, rowH - 18, 18);
      x.fill();
      x.strokeStyle = "rgba(255,43,77,0.16)";
      x.lineWidth = 2;
      x.stroke();

      x.direction = "rtl";
      x.textAlign = "right";
      x.fillStyle = "#a98f97";
      x.font = '600 30px "Cairo", "Tajawal", "Segoe UI", system-ui, sans-serif';
      x.fillText(rows[i][0], W - 146, ry + 58);

      x.direction = "ltr";
      x.textAlign = "left";
      x.fillStyle = "#f6e9ec";
      x.font = '700 34px "Cairo", "Tajawal", "Segoe UI", system-ui, sans-serif';
      var val = String(rows[i][1]);
      if (val.length > 26) val = val.slice(0, 25) + "…";
      x.fillText(val, 146, ry + 58);

      ry += rowH;
    }

    /* footer */
    x.strokeStyle = "rgba(255,43,77,0.28)";
    x.lineWidth = 2;
    x.beginPath();
    x.moveTo(110, H - 168);
    x.lineTo(W - 110, H - 168);
    x.stroke();

    x.direction = "rtl";
    x.textAlign = "center";
    x.fillStyle = "#8d7378";
    x.font = '400 28px "Cairo", "Tajawal", "Segoe UI", system-ui, sans-serif';
    x.fillText(t("cardFooter"), W / 2, H - 112);
    x.fillStyle = "#c0475f";
    x.font = '400 24px ui-monospace, "SFMono-Regular", Menlo, monospace';
    x.direction = "ltr";
    x.fillText("mhab19742-web.github.io/mohab-tools-bot/check", W / 2, H - 68);

    return cv;
  }

  function downloadBlob(blob, name) {
    try {
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url;
      a.download = name;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
      return true;
    } catch (e) { return false; }
  }

  function makeCard() {
    var cv = drawCard();
    if (!cv) return;
    var done = function () {
      cardNoteEl.textContent = t("cardNote");
      cardNoteEl.hidden = false;
    };
    var fallback = function (blob) {
      if (downloadBlob(blob, "mohab-joker-check.png")) done();
    };
    if (!cv.toBlob) return;
    cv.toBlob(function (blob) {
      if (!blob) return;
      var file = null;
      try { file = new File([blob], "mohab-joker-check.png", { type: "image/png" }); } catch (e) { file = null; }
      if (file && navigator.canShare && navigator.share && navigator.canShare({ files: [file] })) {
        navigator.share({ files: [file], title: t("cardTitle") }).then(done, function () { fallback(blob); });
      } else {
        fallback(blob);
      }
    }, "image/png");
  }

  /* ---------- share card (1080×1080) ---------- */
  function shareCardFont(size, weight) {
    return (weight || 700) + " " + size + 'px "Cairo", "Tajawal", "Noto Naskh Arabic", "Segoe UI", system-ui, sans-serif';
  }

  function drawShareCard(done) {
    var r = lastResult;
    if (!r || !r.intl) { done(null); return; }
    var W = 1080, H = 1080;
    var cv = document.createElement("canvas");
    cv.width = W; cv.height = H;
    var x = cv.getContext("2d");
    if (!x) { done(null); return; }

    x.fillStyle = "#000000";
    x.fillRect(0, 0, W, H);

    var glow = x.createRadialGradient(W / 2, 330, 60, W / 2, 330, 820);
    glow.addColorStop(0, "rgba(255,43,77,0.20)");
    glow.addColorStop(0.55, "rgba(110,6,24,0.10)");
    glow.addColorStop(1, "rgba(0,0,0,0)");
    x.fillStyle = glow;
    x.fillRect(0, 0, W, H);

    /* glowing red frame */
    x.save();
    x.shadowColor = "rgba(255,43,77,0.9)";
    x.shadowBlur = 36;
    x.strokeStyle = "#ff2b4d";
    x.lineWidth = 7;
    roundRect(x, 40, 40, W - 80, H - 80, 50);
    x.stroke();
    x.stroke();
    x.restore();
    x.strokeStyle = "rgba(255,43,77,0.30)";
    x.lineWidth = 2;
    roundRect(x, 64, 64, W - 128, H - 128, 38);
    x.stroke();

    /* header */
    x.direction = "rtl";
    x.textAlign = "center";
    x.textBaseline = "alphabetic";
    x.fillStyle = "#ff8a9c";
    x.font = shareCardFont(34, 700);
    x.fillText("مهاب الجوكࢪ · فاحص الأرقام", W / 2, 148);

    var item = PROFILES[profIndex] || PROFILES[0];
    var src = item ? (item.type === "video" ? item.poster : item.file) : "";
    var cx = W / 2, cy = 396, rad = 208;

    function paint(img) {
      x.save();
      x.shadowColor = "rgba(255,43,77,0.85)";
      x.shadowBlur = 30;
      x.strokeStyle = "#ff2b4d";
      x.lineWidth = 8;
      x.beginPath();
      x.arc(cx, cy, rad + 9, 0, Math.PI * 2);
      x.stroke();
      x.restore();

      if (img && img.width) {
        x.save();
        x.beginPath();
        x.arc(cx, cy, rad, 0, Math.PI * 2);
        x.closePath();
        x.clip();
        var s = Math.max((rad * 2) / img.width, (rad * 2) / img.height);
        var dw = img.width * s, dh = img.height * s;
        x.drawImage(img, cx - dw / 2, cy - dh / 2, dw, dh);
        x.restore();
      }

      /* international number */
      x.direction = "ltr";
      x.textAlign = "center";
      x.fillStyle = "#ffffff";
      x.font = shareCardFont(76, 800);
      x.save();
      x.shadowColor = "rgba(255,43,77,0.55)";
      x.shadowBlur = 22;
      x.fillText(r.intlPretty || r.intl, W / 2, 748);
      x.restore();

      /* valid + country */
      x.direction = "rtl";
      x.fillStyle = "#9df5c4";
      x.font = shareCardFont(34, 700);
      var line = "✓ " + t("valid");
      if (r.countryName) line += " · " + r.countryName;
      x.fillText(line, W / 2, 806);

      /* network / governorate */
      if (r.network) {
        x.fillStyle = "#ffb3c0";
        x.font = shareCardFont(32, 600);
        x.fillText(t("rNet") + ": " + r.network, W / 2, 856);
      }

      x.strokeStyle = "rgba(255,43,77,0.45)";
      x.lineWidth = 2;
      x.beginPath();
      x.moveTo(W / 2 - 250, 894);
      x.lineTo(W / 2 + 250, 894);
      x.stroke();

      /* brand handles */
      x.direction = "ltr";
      x.fillStyle = "#ffffff";
      x.font = shareCardFont(40, 800);
      x.fillText("@mohab_jokr", W / 2, 952);
      x.fillStyle = "#ff2b4d";
      x.font = shareCardFont(29, 600);
      x.fillText("https://t.me/mohab_jokr", W / 2, 1002);

      done(cv);
    }

    if (!src) { paint(null); return; }
    var img = new Image();
    img.onload = function () { paint(img); };
    img.onerror = function () { paint(null); };
    img.src = src;
  }

  function shareResultCard() {
    drawShareCard(function (cv) {
      if (!cv) return;
      var name = "mohab-joker-result.png";
      var done = function () {
        shareCardNoteEl.textContent = t("shareCardNote");
        shareCardNoteEl.hidden = false;
      };
      var fallback = function (blob) {
        if (downloadBlob(blob, name)) done();
      };
      if (!cv.toBlob) return;
      cv.toBlob(function (blob) {
        if (!blob) return;
        var file = null;
        try { file = new File([blob], name, { type: "image/png" }); } catch (e) { file = null; }
        if (file && navigator.canShare && navigator.share && navigator.canShare({ files: [file] })) {
          navigator.share({ files: [file], title: t("shareResBtn") }).then(done, function () { fallback(blob); });
        } else {
          fallback(blob);
        }
      }, "image/png");
    });
  }

  /* ---------- copy ---------- */
  function copyIntl() {
    if (!lastIntl) return;
    var done = function () {
      copyNoteEl.textContent = t("copied");
      copyNoteEl.hidden = false;
    };
    var fail = function () {
      copyNoteEl.textContent = t("copyFail");
      copyNoteEl.hidden = false;
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(lastIntl).then(done, function () { legacyCopy(done, fail); });
    } else {
      legacyCopy(done, fail);
    }
  }

  function legacyCopy(done, fail) {
    try {
      var ta = document.createElement("textarea");
      ta.value = lastIntl;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      var ok = document.execCommand("copy");
      document.body.removeChild(ta);
      ok ? done() : fail();
    } catch (e) { fail(); }
  }

  /* ---------- typing format ---------- */
  function formatWhileTyping() {
    var raw = phoneInput.value;
    var s = cleanNumber(raw);
    if (!s) return;
    var digits = s.replace(/\D/g, "");
    if (digits.length < 4) return;
    var country = countrySel.value || undefined;
    var formatted = "";
    try {
      var ayt = new LP.AsYouType(country);
      formatted = ayt.input(s.charAt(0) === "+" ? s : digits);
    } catch (e) { return; }
    if (!formatted || formatted === raw) return;
    if (phoneInput.selectionStart !== raw.length) return;
    phoneInput.value = formatted;
    try { phoneInput.setSelectionRange(formatted.length, formatted.length); } catch (e) {}
  }

  /* ---------- language ---------- */
  function applyLang(next) {
    lang = next;
    try { localStorage.setItem("mj-check-lang", lang); } catch (e) {}
    document.documentElement.lang = lang;
    document.documentElement.dir = T[lang].dir;
    document.body.dir = T[lang].dir;
    document.title = t("title");
    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute("data-i18n");
      if (T[lang][key]) nodes[i].textContent = T[lang][key];
    }
    var phNodes = document.querySelectorAll("[data-i18n-ph]");
    for (var j = 0; j < phNodes.length; j++) {
      var pk = phNodes[j].getAttribute("data-i18n-ph");
      if (T[lang][pk]) phNodes[j].setAttribute("placeholder", T[lang][pk]);
    }
    renderProfile();
    langBtn.textContent = lang === "ar" ? "EN" : "ع";
    fillCountries();
    fillCurrencies();
    fillTfCur();
    refreshVisits();
    renderHist();
    if (!resultBox.hidden) { skipHist = true; check(); skipHist = false; }
  }

  /* ---------- tabs ---------- */
  var tabBtns = document.querySelectorAll(".tab");
  var panes = {
    phone: $("pane-phone"),
    ip: $("pane-ip"),
    email: $("pane-email"),
    qr: $("pane-qr"),
    domain: $("pane-domain"),
    pass: $("pane-pass"),
    fancy: $("pane-fancy"),
    img: $("pane-img"),
    link: $("pane-link"),
    currency: $("pane-currency"),
    barcode: $("pane-barcode"),
    linkcheck: $("pane-linkcheck"),
    tafqit: $("pane-tafqit"),
    age: $("pane-age")
  };

  var groupBtns = document.querySelectorAll(".group");

  function groupOf(name) {
    for (var i = 0; i < tabBtns.length; i++) {
      if (tabBtns[i].getAttribute("data-tab") === name) return tabBtns[i].getAttribute("data-group") || "numbers";
    }
    return "numbers";
  }

  function showGroup(g) {
    for (var i = 0; i < groupBtns.length; i++) {
      if (groupBtns[i].getAttribute("data-group") === g) groupBtns[i].classList.add("is-active");
      else groupBtns[i].classList.remove("is-active");
    }
    for (var j = 0; j < tabBtns.length; j++) {
      tabBtns[j].hidden = tabBtns[j].getAttribute("data-group") !== g;
    }
  }

  function firstTabOf(g) {
    for (var i = 0; i < tabBtns.length; i++) {
      if (tabBtns[i].getAttribute("data-group") === g) return tabBtns[i].getAttribute("data-tab");
    }
    return "phone";
  }

  function showTab(name) {
    for (var k in panes) {
      if (!panes.hasOwnProperty(k) || !panes[k]) continue;
      panes[k].hidden = (k !== name);
    }
    showGroup(groupOf(name));
    for (var i = 0; i < tabBtns.length; i++) {
      var on = tabBtns[i].getAttribute("data-tab") === name;
      if (on) tabBtns[i].classList.add("is-active");
      else tabBtns[i].classList.remove("is-active");
    }
    if (name !== "qr" && camStream) stopCam();
    if (name === "qr" && !qrInput.value && lastIntl) qrInput.value = lastIntl;
    try { window.scrollTo({ top: 0, behavior: "smooth" }); } catch (e) { window.scrollTo(0, 0); }
  }

  function setStatus(el, text, isErr) {
    if (!el) return;
    el.textContent = text || "";
    el.className = "net-status" + (isErr ? " err" : "");
    el.hidden = !text;
  }

  function renderRowsInto(el, rows) {
    el.innerHTML = "";
    for (var i = 0; i < rows.length; i++) {
      var row = document.createElement("div");
      var dt = document.createElement("dt");
      dt.textContent = rows[i][0];
      var dd = document.createElement("dd");
      dd.textContent = rows[i][1];
      if (rows[i][2] && rows[i][2].mono) dd.className = "mono";
      else if (rows[i][2] && rows[i][2].ltr) dd.className = "ltr";
      row.appendChild(dt);
      row.appendChild(dd);
      el.appendChild(row);
    }
  }

  /* ---------- md5 (for the Gravatar hash) ---------- */
  function md5(str) {
    function add32(a, b) { return (a + b) & 0xFFFFFFFF; }
    function cmn(q, a, b, x, s, t) {
      a = add32(add32(a, q), add32(x, t));
      return add32((a << s) | (a >>> (32 - s)), b);
    }
    function ff(a, b, c, d, x, s, t) { return cmn((b & c) | (~b & d), a, b, x, s, t); }
    function gg(a, b, c, d, x, s, t) { return cmn((b & d) | (c & ~d), a, b, x, s, t); }
    function hh(a, b, c, d, x, s, t) { return cmn(b ^ c ^ d, a, b, x, s, t); }
    function ii(a, b, c, d, x, s, t) { return cmn(c ^ (b | ~d), a, b, x, s, t); }
    function md5cycle(x, k) {
      var a = x[0], b = x[1], c = x[2], d = x[3];
      a = ff(a, b, c, d, k[0], 7, -680876936);
      d = ff(d, a, b, c, k[1], 12, -389564586);
      c = ff(c, d, a, b, k[2], 17, 606105819);
      b = ff(b, c, d, a, k[3], 22, -1044525330);
      a = ff(a, b, c, d, k[4], 7, -176418897);
      d = ff(d, a, b, c, k[5], 12, 1200080426);
      c = ff(c, d, a, b, k[6], 17, -1473231341);
      b = ff(b, c, d, a, k[7], 22, -45705983);
      a = ff(a, b, c, d, k[8], 7, 1770035416);
      d = ff(d, a, b, c, k[9], 12, -1958414417);
      c = ff(c, d, a, b, k[10], 17, -42063);
      b = ff(b, c, d, a, k[11], 22, -1990404162);
      a = ff(a, b, c, d, k[12], 7, 1804603682);
      d = ff(d, a, b, c, k[13], 12, -40341101);
      c = ff(c, d, a, b, k[14], 17, -1502002290);
      b = ff(b, c, d, a, k[15], 22, 1236535329);
      a = gg(a, b, c, d, k[1], 5, -165796510);
      d = gg(d, a, b, c, k[6], 9, -1069501632);
      c = gg(c, d, a, b, k[11], 14, 643717713);
      b = gg(b, c, d, a, k[0], 20, -373897302);
      a = gg(a, b, c, d, k[5], 5, -701558691);
      d = gg(d, a, b, c, k[10], 9, 38016083);
      c = gg(c, d, a, b, k[15], 14, -660478335);
      b = gg(b, c, d, a, k[4], 20, -405537848);
      a = gg(a, b, c, d, k[9], 5, 568446438);
      d = gg(d, a, b, c, k[14], 9, -1019803690);
      c = gg(c, d, a, b, k[3], 14, -187363961);
      b = gg(b, c, d, a, k[8], 20, 1163531501);
      a = gg(a, b, c, d, k[13], 5, -1444681467);
      d = gg(d, a, b, c, k[2], 9, -51403784);
      c = gg(c, d, a, b, k[7], 14, 1735328473);
      b = gg(b, c, d, a, k[12], 20, -1926607734);
      a = hh(a, b, c, d, k[5], 4, -378558);
      d = hh(d, a, b, c, k[8], 11, -2022574463);
      c = hh(c, d, a, b, k[11], 16, 1839030562);
      b = hh(b, c, d, a, k[14], 23, -35309556);
      a = hh(a, b, c, d, k[1], 4, -1530992060);
      d = hh(d, a, b, c, k[4], 11, 1272893353);
      c = hh(c, d, a, b, k[7], 16, -155497632);
      b = hh(b, c, d, a, k[10], 23, -1094730640);
      a = hh(a, b, c, d, k[13], 4, 681279174);
      d = hh(d, a, b, c, k[0], 11, -358537222);
      c = hh(c, d, a, b, k[3], 16, -722521979);
      b = hh(b, c, d, a, k[6], 23, 76029189);
      a = hh(a, b, c, d, k[9], 4, -640364487);
      d = hh(d, a, b, c, k[12], 11, -421815835);
      c = hh(c, d, a, b, k[15], 16, 530742520);
      b = hh(b, c, d, a, k[2], 23, -995338651);
      a = ii(a, b, c, d, k[0], 6, -198630844);
      d = ii(d, a, b, c, k[7], 10, 1126891415);
      c = ii(c, d, a, b, k[14], 15, -1416354905);
      b = ii(b, c, d, a, k[5], 21, -57434055);
      a = ii(a, b, c, d, k[12], 6, 1700485571);
      d = ii(d, a, b, c, k[3], 10, -1894986606);
      c = ii(c, d, a, b, k[10], 15, -1051523);
      b = ii(b, c, d, a, k[1], 21, -2054922799);
      a = ii(a, b, c, d, k[8], 6, 1873313359);
      d = ii(d, a, b, c, k[15], 10, -30611744);
      c = ii(c, d, a, b, k[6], 15, -1560198380);
      b = ii(b, c, d, a, k[13], 21, 1309151649);
      a = ii(a, b, c, d, k[4], 6, -145523070);
      d = ii(d, a, b, c, k[11], 10, -1120210379);
      c = ii(c, d, a, b, k[2], 15, 718787259);
      b = ii(b, c, d, a, k[9], 21, -343485551);
      x[0] = add32(a, x[0]);
      x[1] = add32(b, x[1]);
      x[2] = add32(c, x[2]);
      x[3] = add32(d, x[3]);
    }
    function md5blk(s) {
      var blks = [], i;
      for (i = 0; i < 64; i += 4) {
        blks[i >> 2] = s.charCodeAt(i) + (s.charCodeAt(i + 1) << 8) +
          (s.charCodeAt(i + 2) << 16) + (s.charCodeAt(i + 3) << 24);
      }
      return blks;
    }
    function md51(str2) {
      var n = str2.length, state = [1732584193, -271733879, -1732584194, 271733878], i;
      for (i = 64; i <= n; i += 64) md5cycle(state, md5blk(str2.substring(i - 64, i)));
      str2 = str2.substring(i - 64);
      var tail = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
      for (i = 0; i < str2.length; i++) tail[i >> 2] |= str2.charCodeAt(i) << ((i % 4) << 3);
      tail[i >> 2] |= 0x80 << ((i % 4) << 3);
      if (i > 55) {
        md5cycle(state, tail);
        for (i = 0; i < 16; i++) tail[i] = 0;
      }
      tail[14] = n * 8;
      md5cycle(state, tail);
      return state;
    }
    function rhex(n) {
      var out = "", j;
      for (j = 0; j < 4; j++) out += ("0" + ((n >> (j * 8)) & 0xFF).toString(16)).slice(-2);
      return out;
    }
    var utf8 = unescape(encodeURIComponent(str));
    var x = md51(utf8), hex = "";
    for (var i = 0; i < x.length; i++) hex += rhex(x[i]);
    return hex;
  }

  /* ---------- IP check ---------- */
  var ipInput = $("ipInput");
  var ipBtn = $("ipBtn");
  var ipStatus = $("ipStatus");
  var ipRows = $("ipRows");
  var ipVerdict = $("ipVerdict");

  var VPN_WORDS = ["nordvpn", "expressvpn", "protonvpn", "proton ag", "surfshark", "cyberghost", "private internet access", "pia vpn", "mullvad", "ipvanish", "windscribe", "hide.me", "torguard", "purevpn", "vyprvpn", "atlas vpn", "tunnelbear", "azirevpn", "airvpn", "ivacy", "zoogvpn", "hola network", "opera vpn", "vpn", "proxy"];
  var HOST_WORDS = ["digitalocean", "amazon", "aws", "google llc", "google cloud", "microsoft", "azure", "hetzner", "ovh", "contabo", "linode", "akamai", "vultr", "the constant company", "leaseweb", "m247", "hostinger", "namecheap", "cloudflare", "oracle", "alibaba", "tencent", "scaleway", "upcloud", "equinix", "datacamp", "choopa", "colocrossing", "psychz", "hivelocity", "hostwinds", "hosting", "datacenter", "data center", "server", "vps", "dedicated", "colo", "cloud services", "cirrascale"];

  function classifyIp(conn) {
    var hay = [(conn.isp || ""), (conn.org || ""), (conn.domain || "")].join(" ").toLowerCase();
    for (var i = 0; i < VPN_WORDS.length; i++) {
      if (hay.indexOf(VPN_WORDS[i]) > -1) return { text: t("ipVpn"), cls: "warn" };
    }
    for (var j = 0; j < HOST_WORDS.length; j++) {
      if (hay.indexOf(HOST_WORDS[j]) > -1) return { text: t("ipHost"), cls: "warn" };
    }
    if (!hay.replace(/\s/g, "")) return { text: t("ipUnknown"), cls: "" };
    return { text: t("ipNormal"), cls: "ok" };
  }

  function validIp(v) {
    if (!v) return true;
    if (/^(\d{1,3}\.){3}\d{1,3}$/.test(v)) {
      var parts = v.split(".");
      for (var i = 0; i < parts.length; i++) {
        if (Number(parts[i]) > 255) return false;
      }
      return true;
    }
    return v.indexOf(":") > -1 && /^[0-9a-fA-F:]+$/.test(v);
  }

  function ipCheck() {
    var v = (ipInput.value || "").trim();
    if (!validIp(v)) {
      setStatus(ipStatus, t("ipErrBad"), true);
      ipRows.hidden = true;
      ipVerdict.hidden = true;
      return;
    }
    ipRows.hidden = true;
    ipVerdict.hidden = true;
    setStatus(ipStatus, t("ipLoading"));
    var url = "https://ipwho.is/" + encodeURIComponent(v);
    fetch(url, { cache: "no-store" }).then(function (r) {
      return r.json();
    }).then(function (d) {
      if (!d || d.success === false) {
        setStatus(ipStatus, t("ipErr"), true);
        return;
      }
      setStatus(ipStatus, "");
      var conn = d.connection || {};
      var rows = [
        [t("ipIp"), d.ip || v || "-", { mono: true }],
        [t("ipCountry"), (d.country || "-") + (d.flag && d.flag.emoji ? " " + d.flag.emoji : "")],
        [t("ipCity"), d.city || "-"],
        [t("ipRegion"), d.region || "-"],
        [t("ipIsp"), conn.isp || conn.org || "-"],
        [t("ipAsn"), conn.asn ? "AS" + conn.asn : "-", { mono: true }]
      ];
      renderRowsInto(ipRows, rows);
      ipRows.hidden = false;
      var verdict = classifyIp(conn);
      ipVerdict.textContent = verdict.text + " — " + t("ipVerdictNote");
      ipVerdict.className = "verdict " + verdict.cls;
      ipVerdict.hidden = false;
    }).catch(function () {
      setStatus(ipStatus, t("ipErr"), true);
    });
  }

  /* ---------- email check ---------- */
  var emailInput = $("emailInput");
  var emailBtn = $("emailBtn");
  var emailStatus = $("emailStatus");
  var emailRows = $("emailRows");
  var gravWrap = $("gravWrap");
  var gravImg = $("gravImg");
  var gravCap = $("gravCap");

  function fetchWithTimeout(url, opts, ms) {
    var o = opts || {};
    o.cache = "no-store";
    if (!window.AbortController) return fetch(url, o);
    var c = new AbortController();
    o.signal = c.signal;
    var timer = setTimeout(function () { c.abort(); }, ms || 9000);
    return fetch(url, o).then(function (r) {
      clearTimeout(timer);
      return r;
    }, function (e) {
      clearTimeout(timer);
      throw e;
    });
  }

  function dnsQuery(domain, type) {
    var q = "name=" + encodeURIComponent(domain) + "&type=" + type;
    return fetchWithTimeout("https://dns.google/resolve?" + q, {}, 9000).then(function (r) {
      return r.json();
    }).catch(function () {
      return fetchWithTimeout("https://cloudflare-dns.com/dns-query?" + q, {
        headers: { accept: "application/dns-json" }
      }, 9000).then(function (r) { return r.json(); });
    });
  }

  function emailCheck() {
    var v = (emailInput.value || "").trim();
    var re = /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/;
    var ok = re.test(v);
    var domain = ok ? v.split("@")[1].toLowerCase() : "";

    gravWrap.hidden = true;
    emailRows.hidden = true;
    setStatus(emailStatus, "");

    var rows = [
      [t("emailFormat"), ok ? t("formatOk") : t("formatBad")],
      [t("emailDomain"), domain || "-", { mono: true }]
    ];

    if (!ok) {
      renderRowsInto(emailRows, rows);
      emailRows.hidden = false;
      setStatus(emailStatus, t("formatBad"), true);
      return;
    }

    setStatus(emailStatus, t("emailLoading"));

    dnsQuery(domain, "MX").then(function (d) {
      var mxAll = [];
      var nx = d && d.Status === 3;
      if (d && d.Answer) {
        for (var i = 0; i < d.Answer.length; i++) {
          if (d.Answer[i].type === 15) mxAll.push(d.Answer[i].data);
        }
      }
      var mx = [];
      for (var m = 0; m < mxAll.length; m++) {
        var hostOnly = String(mxAll[m]).replace(/^\d+\s+/, "").trim();
        if (hostOnly && hostOnly !== ".") mx.push(hostOnly);
      }
      var mxText;
      if (nx) mxText = t("domainNoExist");
      else if (mx.length) mxText = t("mxYes").replace("{n}", mx.length);
      else if (mxAll.length) mxText = t("mxNull");
      else mxText = t("mxNo");

      rows.push([t("emailMx"), mxText]);
      renderRowsInto(emailRows, rows);
      emailRows.hidden = false;
      setStatus(emailStatus, "");

      if (mx.length) {
        rows[rows.length - 1][1] = mxText + " · " + mx.slice(0, 3).join(", ");
        renderRowsInto(emailRows, rows);
      }
    }).catch(function () {
      rows.push([t("emailMx"), t("mxErr")]);
      renderRowsInto(emailRows, rows);
      emailRows.hidden = false;
      setStatus(emailStatus, "", false);
    });

    var hash = md5(v.toLowerCase());
    var img = new Image();
    img.onload = function () {
      gravImg.src = img.src;
      gravCap.textContent = t("gravYes");
      gravWrap.hidden = false;
    };
    img.onerror = function () {
      gravImg.removeAttribute("src");
      gravCap.textContent = t("gravNo");
      gravWrap.hidden = false;
    };
    img.src = "https://secure.gravatar.com/avatar/" + hash + "?d=404&s=200";
  }

  /* ---------- QR ---------- */
  var qrInput = $("qrInput");
  var qrBtn = $("qrBtn");
  var qrDl = $("qrDl");
  var qrStatus = $("qrStatus");
  var qrBox = $("qrBox");
  var qrCanvas = $("qrCanvas");
  var qrText = "";

  function makeQr() {
    var raw = (qrInput.value || "").trim();
    if (!raw) {
      setStatus(qrStatus, t("qrEmpty"), true);
      qrBox.hidden = true;
      qrDl.hidden = true;
      return;
    }
    var cleaned = cleanNumber(raw);
    var digits = cleaned.replace(/[^\d+]/g, "");
    if (!/^\+\d{8,15}$/.test(digits)) {
      setStatus(qrStatus, t("qrBad"), true);
      qrBox.hidden = true;
      qrDl.hidden = true;
      return;
    }
    if (typeof window.qrcode !== "function") {
      setStatus(qrStatus, t("ipErr"), true);
      return;
    }
    var qr = window.qrcode(0, "M");
    qr.addData(digits);
    qr.make();
    var n = qr.getModuleCount();
    var pad = 36;
    var cell = Math.max(2, Math.floor((512 - pad * 2) / n));
    var total = cell * n + pad * 2;
    qrCanvas.width = total;
    qrCanvas.height = total;
    var ctx = qrCanvas.getContext("2d");
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, total, total);
    ctx.fillStyle = "#0a0507";
    for (var r = 0; r < n; r++) {
      for (var c = 0; c < n; c++) {
        if (qr.isDark(r, c)) ctx.fillRect(pad + c * cell, pad + r * cell, cell, cell);
      }
    }
    qrText = digits;
    qrBox.hidden = false;
    qrDl.hidden = false;
    setStatus(qrStatus, t("qrReady"));
  }

  function downloadQr() {
    if (!qrCanvas || qrBox.hidden) return;
    if (qrCanvas.toBlob) {
      qrCanvas.toBlob(function (blob) {
        if (blob) downloadBlob(blob, "mohab-joker-qr-" + qrText.replace(/\D/g, "") + ".png");
      }, "image/png");
    }
  }

  /* ---------- domain ---------- */
  var domInput = $("domInput");
  var domBtn = $("domBtn");
  var domStatus = $("domStatus");
  var domRows = $("domRows");
  var domVerdict = $("domVerdict");

  function normDomain(raw) {
    var v = String(raw || "").trim().toLowerCase();
    v = v.replace(/^[a-z][a-z0-9+.-]*:\/\//, "").replace(/^www\./, "");
    v = v.split("/")[0].split("?")[0].split("#")[0].split("@").pop();
    v = v.replace(/\.+$/, "");
    return v;
  }

  function collectRec(d, type) {
    var out = [];
    if (d && d.Answer) {
      for (var i = 0; i < d.Answer.length; i++) {
        if (d.Answer[i].type === type) out.push(String(d.Answer[i].data));
      }
    }
    return out;
  }

  function safeDns(domain, type) {
    return dnsQuery(domain, type).then(null, function () { return null; });
  }

  function rdapLookup(domain) {
    return fetchWithTimeout("https://rdap.org/domain/" + encodeURIComponent(domain), {}, 9000)
      .then(function (r) {
        if (!r.ok) return null;
        return r.json();
      })
      .then(null, function () { return undefined; });
  }

  function rdapDate(s) {
    if (!s) return "";
    var d = new Date(s);
    if (isNaN(d.getTime())) return String(s).slice(0, 10);
    var m = d.getUTCMonth() + 1, dd = d.getUTCDate();
    return d.getUTCFullYear() + "-" + (m < 10 ? "0" : "") + m + "-" + (dd < 10 ? "0" : "") + dd;
  }

  function domainCheck() {
    var d = normDomain(domInput.value);
    domRows.hidden = true;
    domVerdict.hidden = true;
    setStatus(domStatus, "");

    if (!d) {
      setStatus(domStatus, t("domainEmpty"), true);
      return;
    }
    if (!/^([a-z0-9\u00a1-\uffff]([a-z0-9\u00a1-\uffff-]*[a-z0-9\u00a1-\uffff])?\.)+[a-z\u00a1-\uffff]{2,}$/.test(d)) {
      setStatus(domStatus, t("domainBad"), true);
      return;
    }
    domInput.value = d;
    setStatus(domStatus, t("domainLoading"));

    var rows = [];
    function paint() {
      renderRowsInto(domRows, rows);
      domRows.hidden = false;
    }

    Promise.all([
      safeDns(d, "A"), safeDns(d, "AAAA"), safeDns(d, "NS"), safeDns(d, "MX")
    ]).then(function (r) {
      var A = collectRec(r[0], 1), AAAA = collectRec(r[1], 28);
      var NS = collectRec(r[2], 2), MX = collectRec(r[3], 15);
      var nx = (r[0] && r[0].Status === 3) || (r[2] && r[2].Status === 3);

      rows.push([t("domainIp"), A.length ? A.slice(0, 4).join(", ") : (nx ? t("domainNoExist") : t("domainNoResolve")), { mono: true }]);
      if (AAAA.length) rows.push([t("domainIpv6"), AAAA.slice(0, 3).join(", "), { mono: true }]);
      if (NS.length) rows.push([t("domainNs"), NS.slice(0, 4).join(", "), { mono: true }]);
      if (MX.length) {
        var hosts = [];
        for (var h = 0; h < MX.length; h++) {
          var host = MX[h].replace(/^\d+\s+/, "").trim();
          if (host && host !== ".") hosts.push(host);
        }
        rows.push([t("domainMx"), hosts.length ? hosts.slice(0, 3).join(", ") : t("mxNull"), { mono: true }]);
      }

      paint();
      setStatus(domStatus, "");

      if (nx) {
        domVerdict.textContent = t("domainFree");
        domVerdict.className = "verdict warn";
      } else if (A.length || AAAA.length) {
        domVerdict.textContent = t("domainOk");
        domVerdict.className = "verdict ok";
      } else {
        domVerdict.textContent = t("domainRegisteredNoDns");
        domVerdict.className = "verdict warn";
      }
      domVerdict.hidden = false;
    }).catch(function () {
      setStatus(domStatus, t("domainDnsErr"), true);
    });

    rdapLookup(d).then(function (info) {
      var reg = "", created = "", expires = "", statuses = [];
      if (info) {
        var ents = info.entities || [];
        for (var i = 0; i < ents.length; i++) {
          var roles = ents[i].roles || [];
          if (roles.indexOf("registrar") === -1) continue;
          var vc = ents[i].vcardArray;
          if (vc && vc[1]) {
            for (var j = 0; j < vc[1].length; j++) {
              if (vc[1][j][0] === "fn" && vc[1][j][3]) { reg = String(vc[1][j][3]); break; }
            }
          }
          if (reg) break;
        }
        var evs = info.events || [];
        for (var e = 0; e < evs.length; e++) {
          if (evs[e].eventAction === "registration") created = rdapDate(evs[e].eventDate);
          else if (evs[e].eventAction === "expiration") expires = rdapDate(evs[e].eventDate);
        }
        statuses = info.status || [];
      }

      if (reg) rows.push([t("domainRegistrar"), reg, { ltr: true }]);
      if (created) rows.push([t("domainCreated"), created, { mono: true }]);
      if (expires) rows.push([t("domainExpires"), expires, { mono: true }]);
      if (statuses.length) rows.push([t("domainStatus"), statuses.slice(0, 3).join(", "), { mono: true }]);
      if (info === null) rows.push([t("domainRegistrar"), t("domainNoRdap")]);
      if (info === undefined) rows.push([t("domainRegistrar"), t("domainRdapErr")]);
      paint();
    });
  }

  /* ---------- password ---------- */
  var passOut = $("passOut");
  var passLen = $("passLen");
  var passLenVal = $("passLenVal");
  var passUpper = $("passUpper");
  var passLower = $("passLower");
  var passDigitsEl = $("passDigits");
  var passSym = $("passSym");
  var passBtn = $("passBtn");
  var passCopyBtn = $("passCopyBtn");
  var passStatus = $("passStatus");
  var passMeter = $("passMeter");

  function randInt(n) {
    if (window.crypto && window.crypto.getRandomValues) {
      var max = Math.floor(4294967296 / n) * n;
      var a = new Uint32Array(1);
      do { window.crypto.getRandomValues(a); } while (a[0] >= max);
      return a[0] % n;
    }
    return Math.floor(Math.random() * n);
  }

  function genPassword() {
    var len = parseInt(passLen.value, 10) || 16;
    var sets = [];
    if (passUpper.checked) sets.push("ABCDEFGHIJKLMNOPQRSTUVWXYZ");
    if (passLower.checked) sets.push("abcdefghijklmnopqrstuvwxyz");
    if (passDigitsEl.checked) sets.push("0123456789");
    if (passSym.checked) sets.push("!@#$%^&*()-_=+[]{};:,.?/");
    if (!sets.length) {
      setStatus(passStatus, t("passNeedOne"), true);
      passMeter.hidden = true;
      return;
    }
    var all = sets.join("");
    var chars = [];
    for (var i = 0; i < sets.length && i < len; i++) chars.push(sets[i].charAt(randInt(sets[i].length)));
    while (chars.length < len) chars.push(all.charAt(randInt(all.length)));
    for (var k = chars.length - 1; k > 0; k--) {
      var j = randInt(k + 1);
      var tmp = chars[k];
      chars[k] = chars[j];
      chars[j] = tmp;
    }
    passOut.value = chars.join("");
    setStatus(passStatus, "");
    var bits = Math.round(len * (Math.log(all.length) / Math.LN2));
    var label = bits < 50 ? t("passWeak") : bits < 80 ? t("passMid") : bits < 120 ? t("passStrong") : t("passVstrong");
    passMeter.textContent = t("passStrength").replace("{s}", label).replace("{b}", bits);
    passMeter.className = "verdict " + (bits < 50 ? "warn" : "ok");
    passMeter.hidden = false;
  }

  function legacyCopyText(text, done, fail) {
    try {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      var ok = document.execCommand("copy");
      document.body.removeChild(ta);
      ok ? done() : fail();
    } catch (e) { fail(); }
  }

  function copyPass() {
    var v = passOut.value;
    if (!v) return;
    var done = function () { setStatus(passStatus, t("passCopied")); };
    var fail = function () { setStatus(passStatus, t("copyFail"), true); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(v).then(done, function () { legacyCopyText(v, done, fail); });
    } else {
      legacyCopyText(v, done, fail);
    }
  }

  /* ---------- install (PWA) ---------- */
  var installBtn = $("installBtn");
  var installTip = $("installTip");
  var deferredPrompt = null;

  function standalone() {
    try {
      return (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) || navigator.standalone === true;
    } catch (e) { return false; }
  }

  window.addEventListener("beforeinstallprompt", function (e) {
    e.preventDefault();
    deferredPrompt = e;
    window.__mjBip = true;
    if (installTip) installTip.hidden = true;
  });

  window.addEventListener("appinstalled", function () {
    deferredPrompt = null;
    window.__mjInstalled = true;
    if (installTip) installTip.hidden = true;
  });

  if (installBtn) {
    if (standalone()) installBtn.hidden = true;
    installBtn.addEventListener("click", function () {
      if (deferredPrompt) {
        deferredPrompt.prompt();
        deferredPrompt.userChoice.then(function (c) {
          window.__mjChoice = c && c.outcome;
          deferredPrompt = null;
        }, function () { deferredPrompt = null; });
        return;
      }
      if (installTip) installTip.hidden = !installTip.hidden;
    });
  }

  /* ---------- QR reader ---------- */
  var qrFile = $("qrFile");
  var qrCamBtn = $("qrCamBtn");
  var qrCamWrap = $("qrCamWrap");
  var qrVideo = $("qrVideo");
  var qrScan = $("qrScan");
  var qrReadStatus = $("qrReadStatus");
  var qrReadOut = $("qrReadOut");
  var qrReadText = $("qrReadText");
  var qrReadCopy = $("qrReadCopy");
  var qrReadOpen = $("qrReadOpen");
  var camStream = null;
  var camTimer = null;

  function stopCam() {
    if (camTimer) { clearInterval(camTimer); camTimer = null; }
    if (camStream) {
      var tracks = camStream.getTracks ? camStream.getTracks() : [];
      for (var i = 0; i < tracks.length; i++) {
        try { tracks[i].stop(); } catch (e) {}
      }
      camStream = null;
    }
    if (qrVideo) {
      try { qrVideo.pause(); } catch (e) {}
      try { qrVideo.srcObject = null; } catch (e2) {}
      qrVideo.hidden = true;
    }
    if (qrCamWrap) qrCamWrap.hidden = true;
    if (qrCamBtn) qrCamBtn.textContent = t("qrCamStart");
  }

  function showDecoded(text) {
    var v = String(text || "");
    qrReadText.textContent = v;
    qrReadOut.hidden = false;
    if (/^(https?:\/\/|www\.)\S+$/i.test(v)) {
      qrReadOpen.href = /^www\./i.test(v) ? "https://" + v : v;
      qrReadOpen.hidden = false;
    } else {
      qrReadOpen.removeAttribute("href");
      qrReadOpen.hidden = true;
    }
    setStatus(qrReadStatus, t("qrReadOk"));
  }

  function decodeCanvas(cv, invert) {
    if (typeof window.jsQR !== "function") return null;
    var ctx = cv.getContext("2d");
    var data = ctx.getImageData(0, 0, cv.width, cv.height);
    try {
      return window.jsQR(data.data, cv.width, cv.height, { inversionAttempts: invert || "attemptBoth" });
    } catch (e) {
      return null;
    }
  }

  function readFromFile(file) {
    if (!file) return;
    qrReadOut.hidden = true;
    setStatus(qrReadStatus, t("qrReadWorking"));
    var url = URL.createObjectURL(file);
    var img = new Image();
    img.onload = function () {
      var res = null;
      try {
        var w = img.naturalWidth || img.width;
        var h = img.naturalHeight || img.height;
        var scale = Math.min(1, 1200 / Math.max(w, h));
        var cw = Math.max(1, Math.round(w * scale));
        var ch = Math.max(1, Math.round(h * scale));
        qrScan.width = cw;
        qrScan.height = ch;
        qrScan.getContext("2d").drawImage(img, 0, 0, cw, ch);
        res = decodeCanvas(qrScan, "attemptBoth");
      } catch (e) {
        res = null;
      }
      URL.revokeObjectURL(url);
      if (res && res.data) showDecoded(res.data);
      else setStatus(qrReadStatus, t("qrReadNone"), true);
    };
    img.onerror = function () {
      URL.revokeObjectURL(url);
      setStatus(qrReadStatus, t("qrReadImgErr"), true);
    };
    img.src = url;
  }

  function camFrame() {
    if (!camStream || !qrVideo) return;
    var vw = qrVideo.videoWidth;
    var vh = qrVideo.videoHeight;
    if (!vw || !vh) return;
    qrScan.width = vw;
    qrScan.height = vh;
    qrScan.getContext("2d").drawImage(qrVideo, 0, 0, vw, vh);
    var res = decodeCanvas(qrScan, "dontInvert");
    if (res && res.data) {
      stopCam();
      showDecoded(res.data);
    }
  }

  function startCam() {
    if (camStream) { stopCam(); setStatus(qrReadStatus, ""); return; }
    qrReadOut.hidden = true;
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setStatus(qrReadStatus, t("qrCamNo"), true);
      return;
    }
    setStatus(qrReadStatus, t("qrCamAsk"));
    navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: "environment" } }, audio: false })
      .then(function (stream) {
        camStream = stream;
        qrCamWrap.hidden = false;
        qrVideo.hidden = false;
        qrVideo.srcObject = stream;
        var p = qrVideo.play();
        if (p && p.catch) p.catch(function () {});
        qrCamBtn.textContent = t("qrCamStop");
        setStatus(qrReadStatus, t("qrCamOn"));
        camTimer = setInterval(camFrame, 400);
      })
      .catch(function () {
        stopCam();
        setStatus(qrReadStatus, t("qrCamErr"), true);
      });
  }

  /* ---------- decorative text (زخرفة) ---------- */
  var fancyInput = $("fancyInput");
  var fancyList = $("fancyList");
  var fancyStatus = $("fancyStatus");

  var SCRIPT_HOLES = { 66: "\u212C", 69: "\u2130", 70: "\u2131", 72: "\u210B", 73: "\u2110", 76: "\u2112", 77: "\u2133", 82: "\u211B" };
  var SCRIPT_LOW = { 101: "\u212F", 103: "\u210A", 111: "\u2134" };
  var FRAK_HOLES = { 67: "\u212D", 72: "\u210C", 73: "\u2111", 82: "\u211C", 90: "\u2128" };
  /* U+1D455 (italic small h) is unassigned; the real letter is U+210E. */
  var ITALIC_HOLES = { 104: "\u210E" };
  var DS_HOLES = { 67: "\u2102", 72: "\u210D", 78: "\u2115", 80: "\u2119", 81: "\u211A", 82: "\u211D", 90: "\u2124" };
  var SMALL_CAPS = { a: "ᴀ", b: "ʙ", c: "ᴄ", d: "ᴅ", e: "ᴇ", f: "ꜰ", g: "ɢ", h: "ʜ", i: "ɪ", j: "ᴊ", k: "ᴋ", l: "ʟ", m: "ᴍ", n: "ɴ", o: "ᴏ", p: "ᴘ", q: "ǫ", r: "ʀ", s: "ꜱ", t: "ᴛ", u: "ᴜ", v: "ᴠ", w: "ᴡ", x: "x", y: "ʏ", z: "ᴢ" };

  function mapRange(s, up, lo, dg, holesU, holesL) {
    var out = "";
    for (var i = 0; i < s.length; i++) {
      var c = s.charCodeAt(i);
      var ch = s.charAt(i);
      if (c >= 65 && c <= 90) {
        out += (holesU && holesU[c]) ? holesU[c] : String.fromCodePoint(up + (c - 65));
      } else if (c >= 97 && c <= 122) {
        out += (holesL && holesL[c]) ? holesL[c] : String.fromCodePoint(lo + (c - 97));
      } else if (dg && c >= 48 && c <= 57) {
        out += String.fromCodePoint(dg + (c - 48));
      } else {
        out += ch;
      }
    }
    return out;
  }

  function mapCustom(s, fn) {
    var out = "";
    for (var i = 0; i < s.length; i++) out += fn(s.charAt(i), s.charCodeAt(i));
    return out;
  }

  function arabicJoin(s) {
    var chars = s.split("");
    var out = [];
    for (var i = 0; i < chars.length; i++) {
      out.push(chars[i]);
      if (i < chars.length - 1 && !/\s/.test(chars[i]) && !/\s/.test(chars[i + 1])) out.push("\u0640");
    }
    return out.join("");
  }

  function overlayLetters(s, mark) {
    return mapCustom(s, function (ch) {
      return (/\s/.test(ch) || ch === "\u0640") ? ch : ch + mark;
    });
  }

  function overlayMark(s, mark) {
    return mapCustom(s, function (ch) { return /\s/.test(ch) ? ch : ch + mark; });
  }

  var SUP_MAP = { a: "ᵃ", b: "ᵇ", c: "ᶜ", d: "ᵈ", e: "ᵉ", f: "ᶠ", g: "ᵍ", h: "ʰ", i: "ⁱ", j: "ʲ", k: "ᵏ", l: "ˡ", m: "ᵐ", n: "ⁿ", o: "ᵒ", p: "ᵖ", q: "q", r: "ʳ", s: "ˢ", t: "ᵗ", u: "ᵘ", v: "ᵛ", w: "ʷ", x: "ˣ", y: "ʸ", z: "ᶻ", "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹" };
  var SUB_MAP = { a: "ₐ", e: "ₑ", h: "ₕ", i: "ᵢ", j: "ⱼ", k: "ₖ", l: "ₗ", m: "ₘ", n: "ₙ", o: "ₒ", p: "ₚ", r: "ᵣ", s: "ₛ", t: "ₜ", u: "ᵤ", v: "ᵥ", x: "ₓ", "0": "₀", "1": "₁", "2": "₂", "3": "₃", "4": "₄", "5": "₅", "6": "₆", "7": "₇", "8": "₈", "9": "₉" };
  var FLIP_MAP = { a: "ɐ", b: "q", c: "ɔ", d: "p", e: "ǝ", f: "ɟ", g: "ƃ", h: "ɥ", i: "ᴉ", j: "ɾ", k: "ʞ", l: "l", m: "ɯ", n: "u", o: "o", p: "d", q: "b", r: "ɹ", s: "s", t: "ʇ", u: "n", v: "ʌ", w: "ʍ", x: "x", y: "ʎ", z: "z", ".": "˙", "?": "¿", "!": "¡", ",": "'", "'": ",", "(": ")", ")": "(", "[": "]", "]": "[", "{": "}", "}": "{" };
  var MIRROR_MAP = { b: "d", d: "b", p: "q", q: "p", E: "Ǝ", F: "ꟻ", G: "Ꭾ", J: "Ⴑ", L: "⅃", N: "И", R: "Я", S: "Ƨ", Z: "Ƹ", a: "ɒ", c: "ɔ", e: "ɘ", g: "ǫ", h: "ʜ", j: "ꞁ", k: "ʞ", r: "ɿ", s: "ꙅ", y: "ʏ" };

  function mapTable(s, table) {
    var out = "";
    for (var i = 0; i < s.length; i++) {
      var ch = s.charAt(i);
      out += table[ch] || table[ch.toLowerCase()] || ch;
    }
    return out;
  }

  function reverseStr(s) {
    return s.split("").reverse().join("");
  }

  function buildFancy(text) {
    var t0 = String(text || "");
    if (!t0.trim()) return [];
    var hasArabic = /[\u0600-\u06FF]/.test(t0);
    var hasLatin = /[A-Za-z]/.test(t0);
    var list = [];

    if (hasLatin || !hasArabic) {
      list.push([t("styBold"), mapRange(t0, 0x1D400, 0x1D41A, 0x1D7CE)]);
      list.push([t("styItalic"), mapRange(t0, 0x1D434, 0x1D44E, 0, 0, ITALIC_HOLES)]);
      list.push([t("styBoldItalic"), mapRange(t0, 0x1D468, 0x1D482)]);
      list.push([t("styScript"), mapRange(t0, 0x1D49C, 0x1D4B6, 0, SCRIPT_HOLES, SCRIPT_LOW)]);
      list.push([t("styBoldScript"), mapRange(t0, 0x1D4D0, 0x1D4EA)]);
      list.push([t("styFraktur"), mapRange(t0, 0x1D504, 0x1D51E, 0, FRAK_HOLES)]);
      list.push([t("styDouble"), mapRange(t0, 0x1D538, 0x1D552, 0x1D7D8, DS_HOLES)]);
      list.push([t("stySans"), mapRange(t0, 0x1D5A0, 0x1D5BA, 0x1D7E2)]);
      list.push([t("stySansBold"), mapRange(t0, 0x1D5D4, 0x1D5EE, 0x1D7EC)]);
      list.push([t("styMono"), mapRange(t0, 0x1D670, 0x1D68A, 0x1D7F6)]);
      list.push([t("styFull"), mapRange(t0, 0xFF21, 0xFF41, 0xFF10)]);
      list.push([t("styCircle"), mapCustom(t0, function (ch, c) {
        if (c >= 65 && c <= 90) return String.fromCodePoint(0x24B6 + (c - 65));
        if (c >= 97 && c <= 122) return String.fromCodePoint(0x24D0 + (c - 97));
        if (c >= 49 && c <= 57) return String.fromCodePoint(0x2460 + (c - 49));
        if (c === 48) return "\u24EA";
        return ch;
      })]);
      list.push([t("styCircleNeg"), mapCustom(t0, function (ch, c) {
        if (c >= 65 && c <= 90) return String.fromCodePoint(0x1F150 + (c - 65));
        if (c >= 97 && c <= 122) return String.fromCodePoint(0x1F150 + (c - 97));
        return ch;
      })]);
      list.push([t("stySquare"), mapCustom(t0, function (ch, c) {
        if (c >= 65 && c <= 90) return String.fromCodePoint(0x1F130 + (c - 65));
        if (c >= 97 && c <= 122) return String.fromCodePoint(0x1F130 + (c - 97));
        return ch;
      })]);
      list.push([t("styParen"), mapCustom(t0, function (ch, c) {
        if (c >= 97 && c <= 122) return String.fromCodePoint(0x249C + (c - 97));
        if (c >= 65 && c <= 90) return String.fromCodePoint(0x1F110 + (c - 65));
        if (c >= 49 && c <= 57) return String.fromCodePoint(0x2474 + (c - 49));
        return ch;
      })]);
      list.push([t("styRegion"), mapCustom(t0, function (ch, c) {
        if (c >= 65 && c <= 90) return String.fromCodePoint(0x1F1E6 + (c - 65));
        if (c >= 97 && c <= 122) return String.fromCodePoint(0x1F1E6 + (c - 97));
        return ch;
      })]);
      list.push([t("stySmall"), mapCustom(t0, function (ch, c) {
        if (c >= 65 && c <= 90) return SMALL_CAPS[ch.toLowerCase()] || ch;
        if (c >= 97 && c <= 122) return SMALL_CAPS[ch] || ch;
        return ch;
      })]);
      list.push([t("stySuper"), mapTable(t0, SUP_MAP)]);
      list.push([t("stySub"), mapTable(t0, SUB_MAP)]);
      list.push([t("styUpside"), reverseStr(mapTable(t0, FLIP_MAP))]);
      list.push([t("styMirror"), reverseStr(mapTable(t0, MIRROR_MAP))]);
      list.push([t("styStrike"), overlayMark(t0, "\u0336")]);
      list.push([t("styUnder"), overlayMark(t0, "\u0332")]);
      list.push([t("styDoubleUnder"), overlayMark(t0, "\u0333")]);
      list.push([t("styOverline"), overlayMark(t0, "\u0305")]);
      list.push([t("styWavy"), overlayMark(t0, "\u0330")]);
      list.push([t("stySlash"), overlayMark(t0, "\u0338")]);
      list.push([t("styDotted"), overlayMark(t0, "\u0307")]);
    }

    if (hasArabic) {
      list.push([t("styArabicJoin"), arabicJoin(t0)]);
      list.push([t("styArabicJoinFatha"), overlayLetters(arabicJoin(t0), "\u064E")]);
      list.push([t("styArabicFatha"), overlayMark(t0, "\u064E")]);
      list.push([t("styArabicDamma"), overlayMark(t0, "\u064F")]);
      list.push([t("styArabicKasra"), overlayMark(t0, "\u0650")]);
      list.push([t("styArabicSukun"), overlayMark(t0, "\u0652")]);
      list.push([t("styArabicTanween"), overlayMark(t0, "\u064B")]);
      list.push([t("styArabicAlef"), overlayMark(t0, "\u0670")]);
      list.push([t("styArabicDots"), overlayMark(t0, "\u0651")]);
      list.push([t("styArabicOver"), overlayMark(t0, "\u035C")]);
      list.push([t("styArabicTilde"), overlayMark(t0, "\u0334")]);
      list.push([t("styArabicLine"), overlayMark(t0, "\u0332")]);
    }

    list.push([t("styStars"), "\u2726 " + t0 + " \u2726"]);
    list.push([t("styCrown"), "\u265B " + t0 + " \u265B"]);
    list.push([t("styRoyal"), "\u2748 " + t0 + " \u2748"]);
    list.push([t("styBracket"), "\u00AB " + t0 + " \u00BB"]);
    list.push([t("styQuran"), "\uFD3F " + t0 + " \uFD3E"]);
    list.push([t("styOrnate"), "\u06DE " + t0 + " \u06DE"]);
    list.push([t("styComet"), "\u2605\u5F61 " + t0 + " \u5F61\u2605"]);
    list.push([t("styFrames"), "\u3010 " + t0 + " \u3011"]);
    list.push([t("styDots"), "\u2022\u00B0 " + t0 + " \u00B0\u2022"]);
    list.push([t("styLines"), "\u3030 " + t0 + " \u3030"]);
    list.push([t("styFleur"), "\u269C " + t0 + " \u269C"]);
    list.push([t("stySkull"), "\u2620 " + t0 + " \u2620"]);
    list.push([t("styChess"), "\u2654 " + t0 + " \u2654"]);
    list.push([t("styFlower"), "\u273F " + t0 + " \u273F"]);
    list.push([t("styBlock"), "\u25B0 " + t0 + " \u25B0"]);
    list.push([t("styDiamond"), "\u25C8 " + t0 + " \u25C8"]);
    list.push([t("styArrow"), "\u25B8 " + t0 + " \u25C2"]);
    return list;
  }

  /* Drop any style the device cannot actually draw (blank glyphs would look like an empty row). */
  var glyphCanvas = null, glyphCtx = null, blankCache = Object.create(null);
  function glyphBlank(ch) {
    if (blankCache[ch] !== undefined) return blankCache[ch];
    if (!glyphCanvas) {
      glyphCanvas = document.createElement("canvas");
      glyphCanvas.width = 48;
      glyphCanvas.height = 48;
      glyphCtx = glyphCanvas.getContext("2d");
    }
    var fam = getComputedStyle(document.body).fontFamily || "sans-serif";
    glyphCtx.clearRect(0, 0, 48, 48);
    glyphCtx.font = "24px " + fam;
    glyphCtx.textBaseline = "alphabetic";
    glyphCtx.fillText(ch, 2, 32);
    var d = glyphCtx.getImageData(0, 0, 48, 48).data;
    var ink = false;
    for (var i = 3; i < d.length; i += 4) { if (d[i] > 20) { ink = true; break; } }
    blankCache[ch] = !ink;
    return !ink;
  }
  function styleDraws(str) {
    for (var i = 0; i < str.length; i++) {
      var ch = str.charAt(i);
      if (/\s/.test(ch)) continue;
      if (glyphBlank(ch)) return false;
    }
    return true;
  }

  function renderFancy() {
    var items = buildFancy(fancyInput.value);
    fancyList.innerHTML = "";
    if (!items.length) {
      setStatus(fancyStatus, t("fancyEmpty"), true);
      return;
    }
    setStatus(fancyStatus, "");
    var frag = document.createDocumentFragment();
    for (var i = 0; i < items.length; i++) {
      (function (item) {
        if (!item[1] || !item[1].trim() || !styleDraws(item[1])) return;
        var b = document.createElement("button");
        b.type = "button";
        b.className = "fancy-item";
        var cap = document.createElement("span");
        cap.className = "fancy-cap";
        cap.textContent = item[0];
        var val = document.createElement("span");
        val.className = "fancy-val";
        val.dir = "auto";
        val.textContent = item[1];
        var hint = document.createElement("span");
        hint.className = "fancy-hint";
        hint.textContent = t("fancyCopy");
        b.appendChild(cap);
        b.appendChild(val);
        b.appendChild(hint);
        b.addEventListener("click", function () {
          var done = function () {
            hint.textContent = t("passCopied");
            hint.classList.add("done");
            setTimeout(function () { hint.textContent = t("fancyCopy"); hint.classList.remove("done"); }, 1600);
          };
          var fail = function () { setStatus(fancyStatus, t("copyFail"), true); };
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(item[1]).then(done, function () { legacyCopyText(item[1], done, fail); });
          } else {
            legacyCopyText(item[1], done, fail);
          }
        });
        frag.appendChild(b);
      })(items[i]);
    }
    fancyList.appendChild(frag);
  }

  /* ---------- password leak (Pwned Passwords, k-anonymity) ---------- */
  var leakInput = $("leakInput");
  var leakBtn = $("leakBtn");
  var leakStatus = $("leakStatus");
  var leakVerdict = $("leakVerdict");

  function sha1Hex(str) {
    var bytes = new TextEncoder().encode(str);
    return crypto.subtle.digest("SHA-1", bytes).then(function (buf) {
      var b = new Uint8Array(buf);
      var hex = "";
      for (var i = 0; i < b.length; i++) hex += ("0" + b[i].toString(16)).slice(-2);
      return hex.toUpperCase();
    });
  }

  function leakCheck() {
    var v = leakInput.value || "";
    leakVerdict.hidden = true;
    if (!v) {
      setStatus(leakStatus, t("leakEmpty"), true);
      return;
    }
    if (!(window.crypto && crypto.subtle && crypto.subtle.digest)) {
      setStatus(leakStatus, t("leakNoCrypto"), true);
      return;
    }
    setStatus(leakStatus, t("leakWorking"));
    sha1Hex(v).then(function (hex) {
      var prefix = hex.slice(0, 5);
      var suffix = hex.slice(5);
      return fetchWithTimeout("https://api.pwnedpasswords.com/range/" + prefix, { headers: { "Add-Padding": "true" } }, 12000)
        .then(function (r) {
          if (!r.ok) throw new Error("http " + r.status);
          return r.text();
        })
        .then(function (body) {
          var lines = String(body).split("\n");
          var count = 0;
          var found = false;
          for (var i = 0; i < lines.length; i++) {
            var parts = lines[i].trim().split(":");
            if (parts.length === 2 && parts[0].toUpperCase() === suffix) {
              found = true;
              count = parseInt(parts[1], 10) || 0;
              break;
            }
          }
          leakVerdict.hidden = false;
          if (found && count > 0) {
            leakVerdict.className = "verdict warn";
            leakVerdict.textContent = t("leakFound").replace("{n}", count.toLocaleString(lang === "ar" ? "ar-EG" : "en-US"));
          } else {
            leakVerdict.className = "verdict ok";
            leakVerdict.textContent = t("leakClean");
          }
          setStatus(leakStatus, "");
        });
    }).catch(function () {
      setStatus(leakStatus, t("leakErr"), true);
    });
  }

  /* ---------- image metadata (EXIF) ---------- */
  var imgFile = $("imgFile");
  var imgStatus = $("imgStatus");
  var imgRows = $("imgRows");
  var imgVerdict = $("imgVerdict");
  var imgPreviewWrap = $("imgPreviewWrap");
  var imgPreview = $("imgPreview");

  function exifFromBuffer(buf) {
    var dv = new DataView(buf);
    if (dv.byteLength < 4) return null;
    if (dv.getUint16(0, false) !== 0xFFD8) return null;
    var off = 2;
    var len = dv.byteLength;
    while (off + 4 < len) {
      if (dv.getUint8(off) !== 0xFF) { off++; continue; }
      var marker = dv.getUint8(off + 1);
      if (marker === 0xD8 || marker === 0x01 || (marker >= 0xD0 && marker <= 0xD7) || marker === 0xFF) { off += 2; continue; }
      if (marker === 0xDA) break;
      var size = dv.getUint16(off + 2, false);
      if (size < 2) break;
      if (marker === 0xE1 && off + 10 < len && dv.getUint32(off + 4, false) === 0x45786966) {
        return parseTiff(dv, off + 10);
      }
      off += 2 + size;
    }
    return null;
  }

  function parseTiff(dv, start) {
    var little = dv.getUint16(start, false) === 0x4949;
    function u16(o) { return dv.getUint16(o, little); }
    function u32(o) { return dv.getUint32(o, little); }
    if (u16(start + 2) !== 42) return null;
    var first = start + u32(start + 4);
    var out = {};

    function readVal(type, count, valOff) {
      var arr = [];
      if (type === 2) {
        var s = "";
        for (var k = 0; k < count; k++) {
          var c = dv.getUint8(valOff + k);
          if (c === 0) break;
          s += String.fromCharCode(c);
        }
        return s;
      }
      var i, o;
      for (i = 0; i < count; i++) {
        if (type === 1 || type === 7) arr.push(dv.getUint8(valOff + i));
        else if (type === 3) arr.push(u16(valOff + i * 2));
        else if (type === 4) arr.push(u32(valOff + i * 4));
        else if (type === 5) { o = valOff + i * 8; arr.push(u32(o) / (u32(o + 4) || 1)); }
        else if (type === 9) arr.push(dv.getInt32(valOff + i * 4, little));
        else if (type === 10) { o = valOff + i * 8; arr.push(dv.getInt32(o, little) / (dv.getInt32(o + 4, little) || 1)); }
        else return null;
      }
      return count === 1 ? arr[0] : arr;
    }

    function readIfd(off, into) {
      if (off + 2 > dv.byteLength) return 0;
      var n = u16(off);
      if (n > 400) return 0;
      var pointers = {};
      for (var i = 0; i < n; i++) {
        var e = off + 2 + i * 12;
        if (e + 12 > dv.byteLength) break;
        var tag = u16(e);
        var type = u16(e + 2);
        var count = u32(e + 4);
        var sizes = { 1: 1, 2: 1, 3: 2, 4: 4, 5: 8, 7: 1, 9: 4, 10: 8 };
        var total = (sizes[type] || 1) * count;
        if (total > 100000) continue;
        var valOff = total > 4 ? start + u32(e + 8) : e + 8;
        if (valOff + total > dv.byteLength) continue;
        if (tag === 0x8769 || tag === 0x8825) { pointers[tag] = start + u32(e + 8); continue; }
        var val = readVal(type, count, valOff);
        if (val !== null) into[tag] = val;
      }
      return pointers;
    }

    var p0 = readIfd(first, out);
    var exif = {};
    if (p0 && p0[0x8769]) readIfd(p0[0x8769], exif);
    var gps = {};
    if (p0 && p0[0x8825]) readIfd(p0[0x8825], gps);
    return { ifd0: out, exif: exif, gps: gps };
  }

  function dmsToDec(dms, ref) {
    if (!dms || dms.length < 3) return null;
    var v = dms[0] + dms[1] / 60 + dms[2] / 3600;
    if (ref === "S" || ref === "W") v = -v;
    return Math.round(v * 1000000) / 1000000;
  }

  function exifDate(s) {
    if (!s || typeof s !== "string") return "";
    var m = s.match(/^(\d{4}):(\d{2}):(\d{2})[ T](\d{2}):(\d{2})/);
    if (!m) return s;
    return m[1] + "-" + m[2] + "-" + m[3] + " " + m[4] + ":" + m[5];
  }

  function imgCheck(file) {
    if (!file) return;
    var fname = file.name || "";
    var isHeic = /hei[cf]/i.test(file.type || "") || /\.hei[cf]$/i.test(fname);
    imgRows.hidden = true;
    imgVerdict.hidden = true;
    setStatus(imgStatus, t("imgWorking"));
    if (imgPreview) {
      var purl = URL.createObjectURL(file);
      imgPreview.onload = function () { URL.revokeObjectURL(purl); };
      imgPreview.src = purl;
      imgPreviewWrap.hidden = false;
    }
    var reader = new FileReader();
    reader.onload = function () {
      var rows = [];
      var buf = reader.result;
      var info = null;
      try { info = exifFromBuffer(buf); } catch (e) { info = null; }

      rows.push([t("imgName"), file.name || "-", { ltr: true }]);
      rows.push([t("imgSize"), Math.max(1, Math.round(file.size / 1024)) + " KB", { ltr: true }]);
      rows.push([t("imgType"), file.type || "-", { ltr: true }]);

      var made = "", model = "", software = "", taken = "", dims = "", lens = "";
      var gpsText = "", mapUrl = "";
      if (info) {
        var a = info.ifd0 || {};
        var b = info.exif || {};
        var g = info.gps || {};
        made = a[0x010F] || "";
        model = a[0x0110] || "";
        software = a[0x0131] || "";
        taken = exifDate(b[0x9003] || b[0x9004] || a[0x0132] || "");
        lens = b[0xA434] || "";
        if (b[0xA002] && b[0xA003]) dims = b[0xA002] + " × " + b[0xA003];
        var lat = dmsToDec(g[2], g[1]);
        var lng = dmsToDec(g[4], g[3]);
        if (lat !== null && lng !== null) {
          gpsText = lat + ", " + lng;
          mapUrl = "https://www.google.com/maps?q=" + lat + "," + lng;
        }
      }

      var device = [made, model].filter(function (x) { return x; }).join(" ");
      if (device) rows.push([t("imgDevice"), device, { ltr: true }]);
      if (lens) rows.push([t("imgLens"), String(lens), { ltr: true }]);
      if (taken) rows.push([t("imgTaken"), taken, { ltr: true }]);
      if (software) rows.push([t("imgSoftware"), String(software), { ltr: true }]);
      if (dims) rows.push([t("imgDims"), dims, { ltr: true }]);
      if (gpsText) rows.push([t("imgGps"), gpsText, { ltr: true }]);
      else rows.push([t("imgGps"), isHeic ? t("imgHeicGps") : t("imgNoGps")]);

      renderRowsInto(imgRows, rows);
      imgRows.hidden = false;
      setStatus(imgStatus, "");

      imgVerdict.hidden = false;
      if (isHeic) {
        imgVerdict.className = "verdict warn";
        imgVerdict.textContent = t("imgHeic");
      } else if (!info) {
        imgVerdict.className = "verdict warn";
        imgVerdict.textContent = t("imgNoExif");
      } else if (software) {
        imgVerdict.className = "verdict warn";
        imgVerdict.textContent = t("imgHasSoftware").replace("{s}", String(software));
      } else {
        imgVerdict.className = "verdict ok";
        imgVerdict.textContent = t("imgHasExif");
      }

      var old = document.getElementById("imgMap");
      if (old && old.parentNode) old.parentNode.removeChild(old);
      if (mapUrl) {
        var a2 = document.createElement("a");
        a2.id = "imgMap";
        a2.className = "btn ghost map-link";
        a2.href = mapUrl;
        a2.target = "_blank";
        a2.rel = "noopener noreferrer";
        a2.textContent = t("imgMap");
        imgRows.parentNode.insertBefore(a2, imgVerdict);
      }
    };
    reader.onerror = function () { setStatus(imgStatus, t("imgErr"), true); };
    reader.readAsArrayBuffer(file);
  }

  /* ---------- link shortener ---------- */
  var linkInput = $("linkInput");
  var linkBtn = $("linkBtn");
  var linkStatus = $("linkStatus");
  var linkOut = $("linkOut");
  var linkText = $("linkText");
  var linkCopy = $("linkCopy");
  var linkOpen = $("linkOpen");

  function normUrl(v) {
    var s = String(v || "").trim();
    if (!s) return "";
    if (!/^[a-z][a-z0-9+.-]*:\/\//i.test(s)) s = "https://" + s;
    return s;
  }

  function copyText(v, statusEl, okKey) {
    var done = function () { setStatus(statusEl, t(okKey || "passCopied")); };
    var fail = function () { setStatus(statusEl, t("copyFail"), true); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(v).then(done, function () { legacyCopyText(v, done, fail); });
    } else {
      legacyCopyText(v, done, fail);
    }
  }

  function shortenLink() {
    var u = normUrl(linkInput.value);
    linkOut.hidden = true;
    setStatus(linkStatus, "");
    if (!u) {
      setStatus(linkStatus, t("linkEmpty"), true);
      return;
    }
    if (!/^https?:\/\/[^\s/?#]+\.[^\s/?#]{2,}/i.test(u)) {
      setStatus(linkStatus, t("linkBad"), true);
      return;
    }
    linkInput.value = u;
    setStatus(linkStatus, t("linkWorking"));
    fetchWithTimeout("https://is.gd/create.php?format=json&url=" + encodeURIComponent(u), {}, 12000)
      .then(function (r) { return r.json(); })
      .then(function (d) {
        if (!d || !d.shorturl) {
          setStatus(linkStatus, (d && d.errormessage) ? String(d.errormessage) : t("linkErr"), true);
          return;
        }
        linkText.textContent = d.shorturl;
        linkOpen.href = d.shorturl;
        linkOut.hidden = false;
        setStatus(linkStatus, "");
      })
      .catch(function () { setStatus(linkStatus, t("linkErr"), true); });
  }

  /* ---------- link inspector ---------- */
  var lcInput = $("lcInput");
  var lcBtn = $("lcBtn");
  var lcStatus = $("lcStatus");
  var lcOut = $("lcOut");
  var lcWarn = $("lcWarn");
  var lcRows = $("lcRows");
  var lcOpen = $("lcOpen");
  var lcCopy = $("lcCopy");

  var SHORTENERS = ["bit.ly", "bitly.com", "t.co", "is.gd", "v.gd", "tinyurl.com", "tiny.one", "goo.gl", "ow.ly", "buff.ly", "rb.gy", "cutt.ly", "cutt.us", "shorturl.at", "t.ly", "rebrand.ly", "lnkd.in", "s.id", "tiny.cc", "bl.ink", "short.io", "clck.ru", "u.to", "short.gy", "bit.do", "x.co", "qr.ae", "soo.gd", "snip.ly", "trib.al", "dlvr.it", "ift.tt", "fb.me", "wa.link", "shorte.st", "adf.ly", "ouo.io"];

  function hostOf(u) {
    try { return String(new URL(u).hostname || "").replace(/^www\./i, "").toLowerCase(); } catch (e) { return ""; }
  }

  function isShortener(h) {
    if (!h) return false;
    for (var i = 0; i < SHORTENERS.length; i++) {
      if (h === SHORTENERS[i]) return true;
      if (h.length > SHORTENERS[i].length && h.slice(-(SHORTENERS[i].length + 1)) === "." + SHORTENERS[i]) return true;
    }
    return false;
  }

  function resolveFinal(u, cb) {
    var done = false, timer = null;
    function finish(res) { if (done) return; done = true; if (timer) clearTimeout(timer); cb(res); }
    timer = setTimeout(function () { finish(null); }, 24000);
    fetchWithTimeout(u, { method: "HEAD", redirect: "follow", mode: "cors", cache: "no-store" }, 9000)
      .then(function (r) {
        if (r && r.url && hostOf(r.url)) finish({ final: r.url, how: "direct" });
        else throw new Error("no-url");
      })
      .catch(function () {
        fetchWithTimeout("https://api.microlink.io/?meta=false&url=" + encodeURIComponent(u), {}, 16000)
          .then(function (r) { return r.json(); })
          .then(function (d) {
            if (d && d.status === "success" && d.data && d.data.url) finish({ final: d.data.url, how: "service" });
            else finish(null);
          })
          .catch(function () { finish(null); });
      });
  }

  function checkLink() {
    var raw = String(lcInput.value || "").trim();
    lcOut.hidden = true;
    lcWarn.hidden = true;
    setStatus(lcStatus, "");
    if (!raw) { setStatus(lcStatus, t("lcEmpty"), true); return; }
    var u = normUrl(raw);
    if (!/^https?:\/\/[^\s/?#]+\.[^\s/?#]{2,}/i.test(u)) { setStatus(lcStatus, t("lcBad"), true); return; }
    lcInput.value = u;
    var fromHost = hostOf(u);
    setStatus(lcStatus, t("lcWorking"));
    resolveFinal(u, function (res) {
      if (!res || !res.final) { setStatus(lcStatus, t("lcErr"), true); return; }
      setStatus(lcStatus, "");
      var finalHost = hostOf(res.final);
      renderRowsInto(lcRows, [
        [t("lcFinal"), res.final, { ltr: true }],
        [t("lcDomain"), finalHost || "—", { ltr: true }],
        [t("lcFrom"), fromHost || "—", { ltr: true }],
        [t("lcHow"), res.how === "direct" ? t("lcHowDirect") : t("lcHowService")]
      ]);
      lcOpen.href = res.final;
      lcOut.hidden = false;
      if (isShortener(fromHost)) { lcWarn.textContent = t("lcShortWarn"); lcWarn.className = "verdict warn"; }
      else if (finalHost && fromHost && finalHost !== fromHost) { lcWarn.textContent = t("lcMoved"); lcWarn.className = "verdict"; }
      else { lcWarn.textContent = t("lcSame"); lcWarn.className = "verdict ok"; }
      lcWarn.hidden = false;
    });
  }

  /* ---------- tafqit: amount in Arabic words ---------- */
  var tfAmount = $("tfAmount");
  var tfCur = $("tfCur");
  var tfBtn = $("tfBtn");
  var tfStatus = $("tfStatus");
  var tfOut = $("tfOut");
  var tfActions = $("tfActions");
  var tfCopy = $("tfCopy");

  var TF_CURS = [["EGP", "جنيه مصري", "Egyptian pound"], ["SAR", "ريال سعودي", "Saudi riyal"], ["USD", "دولار أمريكي", "US dollar"]];

  function fillTfCur() {
    if (!tfCur) return;
    var keep = tfCur.value || "EGP";
    tfCur.innerHTML = "";
    for (var i = 0; i < TF_CURS.length; i++) {
      var o = document.createElement("option");
      o.value = TF_CURS[i][0];
      o.textContent = lang === "ar" ? TF_CURS[i][1] : TF_CURS[i][2];
      tfCur.appendChild(o);
    }
    tfCur.value = keep;
    if (!tfCur.value) tfCur.value = "EGP";
  }

  var AR_ONES = ["", "واحد", "اثنان", "ثلاثة", "أربعة", "خمسة", "ستة", "سبعة", "ثمانية", "تسعة"];
  var AR_TEENS = ["عشرة", "أحد عشر", "اثنا عشر", "ثلاثة عشر", "أربعة عشر", "خمسة عشر", "ستة عشر", "سبعة عشر", "ثمانية عشر", "تسعة عشر"];
  var AR_TENS = ["", "", "عشرون", "ثلاثون", "أربعون", "خمسون", "ستون", "سبعون", "ثمانون", "تسعون"];
  var AR_HUND = ["", "مئة", "مئتان", "ثلاثمئة", "أربعمئة", "خمسمئة", "ستمئة", "سبعمئة", "ثمانمئة", "تسعمئة"];
  var AR_SCALES = [null,
    { single: "ألف", two: "ألفان", few: "آلاف" },
    { single: "مليون", two: "مليونان", few: "ملايين" },
    { single: "مليار", two: "ملياران", few: "مليارات" }];
  var TF_MONEY = {
    EGP: { name: "جنيه", two: "جنيهان", few: "جنيهات", many: "جنيهاً", frac: "قرش", fracTwo: "قرشان", fracFew: "قروش", fracMany: "قرشاً" },
    SAR: { name: "ريال", two: "ريالان", few: "ريالات", many: "ريالاً", frac: "هللة", fracTwo: "هللتان", fracFew: "هللات", fracMany: "هللة" },
    USD: { name: "دولار", two: "دولاران", few: "دولارات", many: "دولاراً", frac: "سنت", fracTwo: "سنتان", fracFew: "سنتات", fracMany: "سنتاً" }
  };

  function arUnder100(n) {
    if (n < 10) return AR_ONES[n];
    if (n === 10) return AR_TEENS[0];
    if (n < 20) return AR_TEENS[n - 10];
    var ten = Math.floor(n / 10), one = n % 10;
    return one ? AR_ONES[one] + " و" + AR_TENS[ten] : AR_TENS[ten];
  }

  function arUnder1000(n) {
    var h = Math.floor(n / 100), r = n % 100, parts = [];
    if (h) parts.push(AR_HUND[h]);
    if (r) parts.push(arUnder100(r));
    return parts.join(" و");
  }

  function arScalePart(cnt, idx) {
    var s = AR_SCALES[idx];
    if (cnt === 1) return s.single;
    if (cnt === 2) return s.two;
    if (cnt <= 10) return arUnder1000(cnt) + " " + s.few;
    if (cnt < 100) return arUnder1000(cnt) + " " + s.single;
    return arUnder1000(cnt).replace(/مئتان$/, "مئتا") + " " + s.single;
  }

  function arInt(n) {
    if (n === 0) return "صفر";
    var parts = [], idx = 0;
    while (n > 0 && idx < AR_SCALES.length) {
      var g = n % 1000;
      if (g) parts.unshift(idx === 0 ? arUnder1000(g) : arScalePart(g, idx));
      n = Math.floor(n / 1000);
      idx++;
    }
    return parts.join(" و");
  }

  function arMoney(amount, code) {
    var c = TF_MONEY[code] || TF_MONEY.EGP;
    var whole = Math.floor(amount);
    var frac = Math.round((amount - whole) * 100);
    if (frac === 100) { whole += 1; frac = 0; }
    var out = "";
    if (whole === 1) out = c.name + " واحد";
    else if (whole === 2) out = c.two;
    else if (whole > 2) {
      var r = whole % 100;
      var uw = (r >= 3 && r <= 10) ? c.few : ((r >= 11 && r <= 99) ? c.many : c.name);
      out = arInt(whole) + " " + uw;
    }
    if (frac) {
      var fw;
      if (frac === 1) fw = c.frac + " واحد";
      else if (frac === 2) fw = c.fracTwo;
      else if (frac <= 10) fw = arInt(frac) + " " + c.fracFew;
      else fw = arInt(frac) + " " + c.fracMany;
      out = out ? out + " و" + fw : fw;
    }
    return "فقط " + out + " لا غير";
  }

  function runTafqit() {
    tfOut.hidden = true;
    tfActions.hidden = true;
    setStatus(tfStatus, "");
    var raw = String(tfAmount.value || "").replace(/[\s,٬]/g, "").replace(/٫/g, ".").replace(/[٠-٩]/g, function (d) {
      return String(d.charCodeAt(0) - 0x0660);
    });
    if (!raw) { setStatus(tfStatus, t("tfEmpty"), true); return; }
    if (!/^\d+(\.\d{0,2})?$/.test(raw)) { setStatus(tfStatus, t("tfBad"), true); return; }
    var val = parseFloat(raw);
    if (!isFinite(val) || val > 999999999999.99) { setStatus(tfStatus, t("tfBig"), true); return; }
    tfOut.textContent = arMoney(val, tfCur.value);
    tfOut.hidden = false;
    tfActions.hidden = false;
  }

  /* ---------- age calculator ---------- */
  var ageInput = $("ageInput");
  var ageBtn = $("ageBtn");
  var ageStatus = $("ageStatus");
  var ageRows = $("ageRows");
  var ageVerdict = $("ageVerdict");

  function arCount(n, forms) {
    if (n === 1) return "1 " + forms[0];
    if (n === 2) return forms[1];
    if (n >= 3 && n <= 10) return n + " " + forms[2];
    return n + " " + forms[3];
  }

  function enCount(n, word) {
    return n + " " + word + (n === 1 ? "" : "s");
  }

  function isLeap(y) { return (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0; }

  function fmtDate(d) {
    try {
      return d.toLocaleDateString(lang === "ar" ? "ar-EG-u-nu-latn" : "en-GB", { day: "numeric", month: "long", year: "numeric" });
    } catch (e) { return d.toISOString().slice(0, 10); }
  }

  function runAge() {
    setStatus(ageStatus, "");
    ageRows.hidden = true;
    ageVerdict.hidden = true;
    var v = String(ageInput.value || "").trim();
    if (!v) { setStatus(ageStatus, t("ageEmpty"), true); return; }
    var m = v.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!m) { setStatus(ageStatus, t("ageEmpty"), true); return; }
    var by = +m[1], bm = +m[2] - 1, bd = +m[3];
    var birth = new Date(by, bm, bd);
    if (isNaN(birth.getTime()) || birth.getDate() !== bd || birth.getMonth() !== bm) { setStatus(ageStatus, t("ageEmpty"), true); return; }
    var now = new Date();
    var today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    if (birth > today) { setStatus(ageStatus, t("ageFuture"), true); return; }
    var years = today.getFullYear() - birth.getFullYear();
    var months = today.getMonth() - birth.getMonth();
    var days = today.getDate() - birth.getDate();
    if (days < 0) {
      months--;
      days += new Date(today.getFullYear(), today.getMonth(), 0).getDate();
    }
    if (months < 0) { years--; months += 12; }
    var totalDays = Math.round((today - birth) / 86400000);
    function nextBirthday(year) {
      var d = new Date(year, bm, bd);
      if (bm === 1 && bd === 29 && !isLeap(year)) d = new Date(year, 2, 1);
      return d;
    }
    var nb = nextBirthday(today.getFullYear());
    if (nb < today) nb = nextBirthday(today.getFullYear() + 1);
    var until = Math.round((nb - today) / 86400000);
    var ageTxt = lang === "ar"
      ? arCount(years, ["سنة", "سنتان", "سنوات", "سنة"]) + " و" + arCount(months, ["شهر", "شهران", "أشهر", "شهر"]) + " و" + arCount(days, ["يوم", "يومان", "أيام", "يوم"])
      : enCount(years, "year") + ", " + enCount(months, "month") + ", " + enCount(days, "day");
    var leftTxt = lang === "ar" ? arCount(until, ["يوم", "يومان", "أيام", "يوم"]) : enCount(until, "day");
    var bornTxt = birth.toLocaleDateString(lang === "ar" ? "ar-EG" : "en-GB", { weekday: "long" });
    renderRowsInto(ageRows, [
      [t("ageYears"), ageTxt],
      [t("ageTotal"), (lang === "ar" ? arCount(totalDays, ["يوم", "يومان", "أيام", "يوم"]) : enCount(totalDays, "day"))],
      [t("ageBorn"), bornTxt],
      [t("ageNext"), fmtDate(nb)],
      [t("ageLeft"), leftTxt]
    ]);
    ageRows.hidden = false;
    if (until === 0) {
      ageVerdict.textContent = t("ageToday");
      ageVerdict.className = "verdict ok";
      ageVerdict.hidden = false;
    }
  }

  /* ---------- currency ---------- */
  var curAmount = $("curAmount");
  var curFrom = $("curFrom");
  var curTo = $("curTo");
  var curBtn = $("curBtn");
  var curStatus = $("curStatus");
  var curOut = $("curOut");
  var curRateNote = $("curRateNote");
  var curRateText = $("curRateText");
  var curWhen = $("curWhen");
  var curWhenText = $("curWhenText");

  var CUR_CODES = ["EGP", "USD", "SAR", "AED", "EUR", "GBP", "KWD", "QAR", "JOD", "BHD", "OMR", "IQD", "LYD", "MAD", "DZD", "TND", "SDG", "SYP", "LBP", "YER", "TRY", "RUB", "CAD", "AUD", "JPY", "CNY", "INR", "PKR", "CHF", "SEK"];

  function fillCurrencies() {
    if (!curFrom || !curTo) return;
    var fromVal = curFrom.value || "EGP";
    var toVal = curTo.value || "USD";
    curFrom.innerHTML = "";
    curTo.innerHTML = "";
    for (var i = 0; i < CUR_CODES.length; i++) {
      var code = CUR_CODES[i];
      var label = code + " · " + t("cur_" + code);
      var o1 = document.createElement("option");
      o1.value = code;
      o1.textContent = label;
      curFrom.appendChild(o1);
      var o2 = document.createElement("option");
      o2.value = code;
      o2.textContent = label;
      curTo.appendChild(o2);
    }
    curFrom.value = fromVal;
    curTo.value = toVal;
  }

  function fmtMoney(v, code) {
    try {
      var digits = v > 0 && v < 1 ? 4 : 2;
      return new Intl.NumberFormat(lang === "ar" ? "ar-EG" : "en-US", {
        minimumFractionDigits: 0, maximumFractionDigits: digits
      }).format(v);
    } catch (e) {
      return String(Math.round(v * 100) / 100);
    }
  }

  function convertCur() {
    var amt = parseFloat(String(curAmount.value).replace(/[^\d.]/g, ""));
    if (!isFinite(amt)) amt = 0;
    var from = curFrom.value;
    var to = curTo.value;
    setStatus(curStatus, t("curWorking"));
    fetchWithTimeout("https://open.er-api.com/v6/latest/" + encodeURIComponent(from), {}, 12000)
      .then(function (r) { return r.json(); })
      .then(function (d) {
        if (!d || d.result !== "success" || !d.rates || !d.rates[to]) {
          setStatus(curStatus, t("curErr"), true);
          return;
        }
        var rate = d.rates[to];
        curOut.textContent = fmtMoney(amt * rate, to) + " " + to;
        curOut.hidden = false;
        var when = String(d.time_last_update_utc || "").replace(" +0000", " UTC");
        curRateText.textContent = "1 " + from + " = " + fmtMoney(rate, to) + " " + to;
        curWhenText.textContent = when;
        curRateNote.hidden = false;
        curWhen.hidden = false;
        setStatus(curStatus, "");
      })
      .catch(function () { setStatus(curStatus, t("curErr"), true); });
  }

  /* ---------- barcode ---------- */
  var bcInput = $("bcInput");
  var bcBtn = $("bcBtn");
  var bcDl = $("bcDl");
  var bcStatus = $("bcStatus");
  var bcBox = $("bcBox");
  var bcCanvas = $("bcCanvas");
  var bcText = "";

  function makeBarcode() {
    var v = (bcInput.value || "").trim();
    bcBox.hidden = true;
    bcDl.hidden = true;
    if (!v) {
      setStatus(bcStatus, t("bcEmpty"), true);
      return;
    }
    if (typeof window.JsBarcode !== "function") {
      setStatus(bcStatus, t("bcErr"), true);
      return;
    }
    try {
      window.JsBarcode(bcCanvas, v, {
        format: "CODE128",
        displayValue: true,
        background: "#ffffff",
        lineColor: "#0a0507",
        margin: 14,
        height: 110,
        width: 2,
        fontSize: 18,
        textMargin: 6,
        font: "ui-monospace, Menlo, monospace"
      });
    } catch (e) {
      setStatus(bcStatus, t("bcBad"), true);
      return;
    }
    bcText = v;
    bcBox.hidden = false;
    bcDl.hidden = false;
    setStatus(bcStatus, "");
  }

  function downloadBarcode() {
    if (!bcCanvas || bcBox.hidden) return;
    if (bcCanvas.toBlob) {
      bcCanvas.toBlob(function (blob) {
        if (blob) downloadBlob(blob, "barcode-" + bcText.replace(/[^\w-]/g, "").slice(0, 20) + ".png");
      }, "image/png");
    }
  }

  /* ---------- events ---------- */
  document.addEventListener("submit", function (e) { e.preventDefault(); }, true);
  checkBtn.addEventListener("click", function () { check(); });
  clearBtn.addEventListener("click", function () {
    phoneInput.value = "";
    resultBox.hidden = true;
    lastIntl = "";
    lastResult = null;
    clearState();
    phoneInput.focus();
  });
  phoneInput.addEventListener("input", formatWhileTyping);
  phoneInput.addEventListener("keydown", function (e) {
    if (e.key === "Enter") { e.preventDefault(); check(); }
  });
  countrySel.addEventListener("change", function () {
    if (!resultBox.hidden) check();
  });
  copyBtn.addEventListener("click", copyIntl);
  cardBtn.addEventListener("click", makeCard);
  shareResBtn.addEventListener("click", shareResultCard);
  langBtn.addEventListener("click", function () { applyLang(lang === "ar" ? "en" : "ar"); });

  if (profVid) {
    profVid.addEventListener("click", function () {
      var pp = profVid.play();
      if (pp && pp.catch) pp.catch(function () {});
    });
  }
  for (var gb = 0; gb < groupBtns.length; gb++) {
    groupBtns[gb].addEventListener("click", function () {
      showTab(firstTabOf(this.getAttribute("data-group")));
    });
  }
  for (var tb = 0; tb < tabBtns.length; tb++) {
    tabBtns[tb].addEventListener("click", function () {
      showTab(this.getAttribute("data-tab"));
    });
  }

  ipBtn.addEventListener("click", ipCheck);
  ipInput.addEventListener("keydown", function (e) {
    if (e.key === "Enter") { e.preventDefault(); ipCheck(); }
  });
  emailBtn.addEventListener("click", emailCheck);
  emailInput.addEventListener("keydown", function (e) {
    if (e.key === "Enter") { e.preventDefault(); emailCheck(); }
  });
  qrBtn.addEventListener("click", makeQr);
  qrDl.addEventListener("click", downloadQr);
  qrInput.addEventListener("keydown", function (e) {
    if (e.key === "Enter") { e.preventDefault(); makeQr(); }
  });

  domBtn.addEventListener("click", domainCheck);
  domInput.addEventListener("keydown", function (e) {
    if (e.key === "Enter") { e.preventDefault(); domainCheck(); }
  });
  qrFile.addEventListener("change", function () {
    var f = this.files && this.files[0];
    if (f) readFromFile(f);
    this.value = "";
  });
  qrCamBtn.addEventListener("click", startCam);
  qrReadCopy.addEventListener("click", function () {
    var v = qrReadText.textContent || "";
    if (!v) return;
    var done = function () { setStatus(qrReadStatus, t("passCopied")); };
    var fail = function () { setStatus(qrReadStatus, t("copyFail"), true); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(v).then(done, function () { legacyCopyText(v, done, fail); });
    } else {
      legacyCopyText(v, done, fail);
    }
  });
  window.addEventListener("pagehide", stopCam);

  linkBtn.addEventListener("click", shortenLink);
  linkInput.addEventListener("keydown", function (e) {
    if (e.key === "Enter") { e.preventDefault(); shortenLink(); }
  });
  linkCopy.addEventListener("click", function () {
    var v = linkText.textContent || "";
    if (v) copyText(v, linkStatus, "linkCopied");
  });
  curBtn.addEventListener("click", convertCur);
  curAmount.addEventListener("keydown", function (e) {
    if (e.key === "Enter") { e.preventDefault(); convertCur(); }
  });
  curFrom.addEventListener("change", function () { if (!curOut.hidden || curOut.textContent) convertCur(); });
  curTo.addEventListener("change", function () { if (!curOut.hidden || curOut.textContent) convertCur(); });
  bcBtn.addEventListener("click", makeBarcode);

  lcBtn.addEventListener("click", checkLink);
  lcInput.addEventListener("keydown", function (e) {
    if (e.key === "Enter") { e.preventDefault(); checkLink(); }
  });
  lcCopy.addEventListener("click", function () {
    var v = lcOpen.getAttribute("href") || "";
    if (v) copyText(v, lcStatus, "lcCopied");
  });
  tfBtn.addEventListener("click", runTafqit);
  tfAmount.addEventListener("keydown", function (e) {
    if (e.key === "Enter") { e.preventDefault(); runTafqit(); }
  });
  tfCur.addEventListener("change", function () { if (!tfOut.hidden) runTafqit(); });
  tfCopy.addEventListener("click", function () {
    var v = tfOut.textContent || "";
    if (v) copyText(v, tfStatus, "lcCopied");
  });
  ageBtn.addEventListener("click", runAge);
  ageInput.addEventListener("change", runAge);
  bcDl.addEventListener("click", downloadBarcode);
  bcInput.addEventListener("keydown", function (e) {
    if (e.key === "Enter") { e.preventDefault(); makeBarcode(); }
  });

  fancyInput.addEventListener("input", renderFancy);
  leakBtn.addEventListener("click", leakCheck);
  leakInput.addEventListener("keydown", function (e) {
    if (e.key === "Enter") { e.preventDefault(); leakCheck(); }
  });
  imgFile.addEventListener("change", function () {
    var f = this.files && this.files[0];
    if (f) imgCheck(f);
    this.value = "";
  });

  passBtn.addEventListener("click", genPassword);
  passCopyBtn.addEventListener("click", copyPass);
  passLen.addEventListener("input", function () {
    passLenVal.textContent = passLen.value;
    genPassword();
  });
  var passOpts = [passUpper, passLower, passDigitsEl, passSym];
  for (var po = 0; po < passOpts.length; po++) {
    passOpts[po].addEventListener("change", genPassword);
  }

  profNext.addEventListener("click", nextProfile);
  profSh.addEventListener("click", shareProfile);

  histClear.addEventListener("click", function () {
    saveHist([]);
    renderHist();
  });

  bulkBtn.addEventListener("click", bulkCheck);
  bulkClear.addEventListener("click", function () {
    bulkInput.value = "";
    bulkSummary.hidden = true;
    bulkSummary.textContent = "";
    bulkTable.innerHTML = "";
    bulkInput.focus();
  });

  var exBtns = document.querySelectorAll(".ex");
  for (var i = 0; i < exBtns.length; i++) {
    exBtns[i].addEventListener("click", function () {
      countrySel.value = this.getAttribute("data-cc") || "";
      phoneInput.value = this.getAttribute("data-ex");
      check();
    });
  }

  /* ---------- visits counter + share ---------- */
  var visitsEl = $("visits");
  var shareBtn = $("shareBtn");
  var visitCount = 0;
  var VISIT_NS = "mhab-jokr-tools";
  var VISIT_KEY = "check-app";
  var APP_URL = "https://mhab19742-web.github.io/mohab-tools-bot/check/";

  function refreshVisits() {
    if (!visitsEl || !visitCount) return;
    visitsEl.textContent = visitCount + " " + t("visitsOne");
    visitsEl.hidden = false;
  }

  function loadVisits() {
    if (!visitsEl) return;
    var seen = false;
    try { seen = !!localStorage.getItem("mj_seen"); } catch (e) {}
    var url = "https://abacus.jasoncameron.dev/" + (seen ? "get/" : "hit/") + VISIT_NS + "/" + VISIT_KEY;
    fetchWithTimeout(url, {}, 15000)
      .then(function (r) { return r.json(); })
      .then(function (d) {
        if (d && typeof d.value === "number" && d.value > 0) {
          visitCount = d.value;
          try { localStorage.setItem("mj_seen", "1"); } catch (e) {}
          refreshVisits();
        }
      })
      .catch(function () { /* keep the counter hidden rather than show a guess */ });
  }

  function shareApp() {
    var text = t("shareText");
    if (navigator.share) {
      navigator.share({ title: t("shareTitle"), text: text, url: APP_URL }).then(function () {}, function (err) {
        if (err && err.name === "AbortError") return;
        copyShare();
      });
      return;
    }
    copyShare();
  }

  function copyShare() {
    var full = t("shareText") + "\n" + APP_URL;
    var done = function () {
      if (!shareBtn) return;
      shareBtn.textContent = t("shareCopied");
      setTimeout(function () { shareBtn.textContent = t("shareBtn"); }, 1700);
    };
    var fail = function () {
      if (!shareBtn) return;
      shareBtn.textContent = t("shareFail");
      setTimeout(function () { shareBtn.textContent = t("shareBtn"); }, 2600);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(full).then(done, function () { legacyCopyText(full, done, fail); });
    } else {
      legacyCopyText(full, done, fail);
    }
  }

  if (shareBtn) shareBtn.addEventListener("click", shareApp);

  /* ---------- boot ---------- */
  applyLang(lang);
  restoreState();
  genPassword();
  renderFancy();
  fillCurrencies();
  fillTfCur();
  loadVisits();

  var bootTab = "phone";
  try {
    var wanted = (location.search.match(/[?&]t=([a-z]+)/) || [])[1];
    if (wanted && panes[wanted]) bootTab = wanted;
  } catch (e) {}
  showTab(bootTab);

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("./sw.js", { scope: "./" }).catch(function () {});
    });
  }
})();
