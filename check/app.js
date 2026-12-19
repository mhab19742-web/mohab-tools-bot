(function () {
  "use strict";

  var LP = window.libphonenumber;

  /* ---------- text ---------- */
  var T = {
    ar: {
      dir: "rtl",
      title: "مهاب الجوكࢪ · فاحص الأرقام",
      tagline: "فاحص أرقام الموبايل · كل الفحص على جهازك",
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
      a1: "كل الفحص بيحصل جوه المتصفح على جهازك. التطبيق نفسه مابيبعتش أي رقم لأي سيرفر؛ بس لو دوست «افتح على واتساب» الرقم بيدخل في لينك wa.me اللي انت اللي بتفتحه بنفسك.",
      a2: "مفيش تبليغ عن أرقام، ومفيش رفع لأي مكان، ومفيش إشعارات بتتبعت لحد.",
      a3: "المكتبة اللي بتفك الأرقام (libphonenumber-js) موجودة جوه الصفحة نفسها، مش بتتحمّل من الإنترنت وقت الفحص.",
      a4: "«صحيح» معناها إن الرقم مطابق لخطة الترقيم الدولية للبلد. مش معناها إن الرقم متوثق ولا إنه لصاحبه الحالي. مفيش هنا أي توثيق.",
      a5: "الشبكة المصرية بتتحدد من البادئة الأصلية بس. مع نقل الأرقام، الرقم ممكن يكون بقى على شبكة تانية.",
      a6: "التطبيق مستقل باسم «مهاب الجوكࢪ» ومالوش أي علاقة بأي شركة أو تطبيق تاني.",
      a7: "اللي بيتحفظ في المتصفح على جهازك: اختيار اللغة، وسجل آخر ١٠ أرقام فحصتها (وتقدر تمسحه من زرار «امسح السجل»).",
      a8: "صور البروفايل في القسم ده من صورة مهاب نفسها الموجودة جوه التطبيق، ومفيش أي صور بتتحمّل من الإنترنت.",
      updated: "آخر تحديث: 19 ديسمبر 2026",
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
      profTitle: "صورة بروفايل جاهزة",
      prof1: "بإطار متوهج",
      prof2: "إضاءة حمراء",
      prof3: "بنجمة الجوكر",
      prof4: "بدون إطار",
      profDl: "نزّل الصورة",
      profShare: "شارك",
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
      tagline: "Phone number checker · everything runs on your device",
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
      a1: "All checks run inside your browser, on your device. The app itself never sends a number anywhere; if you tap \"Open in WhatsApp\" the number goes into a wa.me link that you open yourself.",
      a2: "No numbers are reported, nothing is uploaded, and nothing is sent to anyone.",
      a3: "The parsing library (libphonenumber-js) is bundled with the page, so it is not fetched from the internet when you check.",
      a4: "\"Valid\" means the number matches the country's international numbering plan. It does not mean the number is verified or that it belongs to anyone in particular. There is no verification here.",
      a5: "The Egyptian network comes from the original prefix only. With number portability, the number may now be on another network.",
      a6: "This app is independent, named \"مهاب الجوكࢪ\", and is not connected to any company or other app.",
      a7: "Saved in your browser on this device: your language choice, and the last 10 numbers you checked (you can clear that with \"Clear history\").",
      a8: "The profile pictures come from Mohab's own photo bundled inside the app; no images are loaded from the internet.",
      updated: "Last updated: December 19, 2026",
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
      profTitle: "Ready profile pictures",
      prof1: "Glowing frame",
      prof2: "Red light",
      prof3: "Joker star",
      prof4: "No frame",
      profDl: "Download",
      profShare: "Share",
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
  var waBtn = $("waBtn");
  var waNote = $("waNote");
  var cardBtn = $("cardBtn");
  var cardNoteEl = $("cardNote");
  var profilesCard = $("profilesCard");
  var profGrid = $("profGrid");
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
    cardNoteEl.hidden = true;
    cardNoteEl.textContent = "";
    copyNoteEl.hidden = true;
    copyNoteEl.textContent = "";
    resultBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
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
  var PROFILES = [
    { file: "assets/profile-1-frame.jpg", key: "prof1" },
    { file: "assets/profile-2-red.jpg", key: "prof2" },
    { file: "assets/profile-3-star.jpg", key: "prof3" },
    { file: "assets/profile-4-plain.jpg", key: "prof4" }
  ];
  var profBuilt = false;

  function buildProfiles() {
    if (profBuilt) return;
    profBuilt = true;
    for (var i = 0; i < PROFILES.length; i++) {
      (function (item) {
        var fig = document.createElement("figure");
        fig.className = "prof-item";

        var img = document.createElement("img");
        img.src = item.file;
        img.alt = t("profTitle") + " · " + t(item.key);
        img.width = 500;
        img.height = 500;
        img.loading = "lazy";
        img.decoding = "async";

        var cap = document.createElement("figcaption");
        cap.className = "prof-cap";
        cap.setAttribute("data-prof-key", item.key);
        cap.textContent = t(item.key);

        var actions = document.createElement("div");
        actions.className = "prof-actions";

        var dl = document.createElement("a");
        dl.className = "btn prof-dl";
        dl.href = item.file;
        dl.setAttribute("download", "mohab-joker-" + item.file.split("/").pop());
        dl.setAttribute("data-i18n", "profDl");
        dl.textContent = t("profDl");

        actions.appendChild(dl);

        if (navigator.share && navigator.canShare) {
          var sh = document.createElement("button");
          sh.type = "button";
          sh.className = "btn prof-sh";
          sh.setAttribute("data-i18n", "profShare");
          sh.textContent = t("profShare");
          sh.addEventListener("click", function () { shareProfile(item.file); });
          actions.appendChild(sh);
        }

        fig.appendChild(img);
        fig.appendChild(cap);
        fig.appendChild(actions);
        profGrid.appendChild(fig);
      })(PROFILES[i]);
    }
  }

  function shareProfile(src) {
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
      if (file && navigator.canShare({ files: [file] })) {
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
    var caps = document.querySelectorAll("[data-prof-key]");
    for (var c = 0; c < caps.length; c++) {
      caps[c].textContent = t(caps[c].getAttribute("data-prof-key"));
    }
    langBtn.textContent = lang === "ar" ? "EN" : "ع";
    fillCountries();
    renderHist();
    if (!resultBox.hidden) { skipHist = true; check(); skipHist = false; }
  }

  /* ---------- events ---------- */
  checkBtn.addEventListener("click", function () { check(); });
  clearBtn.addEventListener("click", function () {
    phoneInput.value = "";
    resultBox.hidden = true;
    lastIntl = "";
    lastResult = null;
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
  langBtn.addEventListener("click", function () { applyLang(lang === "ar" ? "en" : "ar"); });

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

  /* ---------- boot ---------- */
  buildProfiles();
  applyLang(lang);

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("./sw.js", { scope: "./" }).catch(function () {});
    });
  }
})();
