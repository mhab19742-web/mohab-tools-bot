(function () {
  "use strict";

  var LP = window.libphonenumber && (window.libphonenumber.parsePhoneNumberFromString
    ? window.libphonenumber
    : (window.libphonenumber.default || window.libphonenumber));
  if (!LP) LP = window.libphonenumber;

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
      a2: "مفيش تخزين لأرقام، ومفيش تبليغ عن أرقام، ومفيش إشعارات بتتبعت لحد.",
      a3: "المكتبة اللي بتفك الأرقام (libphonenumber-js) موجودة جوه الصفحة نفسها، مش بتتحمّل من الإنترنت وقت الفحص.",
      a4: "«صحيح» معناها إن الرقم مطابق لخطة الترقيم الدولية للبلد. مش معناها إن الرقم متوثق ولا إنه لصاحبه الحالي. مفيش هنا أي توثيق.",
      a5: "الشبكة المصرية بتتحدد من البادئة الأصلية بس. مع نقل الأرقام، الرقم ممكن يكون بقى على شبكة تانية.",
      a6: "التطبيق مستقل باسم «مهاب الجوكࢪ» ومالوش أي علاقة بأي شركة أو تطبيق تاني.",
      a7: "اللي بيتحفظ في المتصفح هو اختيار اللغة بس.",
      updated: "آخر تحديث: 19 ديسمبر 2026",
      copyBtn: "انسخ الرقم بصيغة دولية",
      waBtn: "افتح على واتساب",
      waNote: "واتساب هو اللي هيقولك لو الرقم مش متسجل.",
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
      netNote: "من البادئة الأصلية",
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
      ]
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
      a2: "No numbers are stored, none are reported, and nothing is sent to anyone.",
      a3: "The parsing library (libphonenumber-js) is bundled with the page, so it is not fetched from the internet when you check.",
      a4: "\"Valid\" means the number matches the country's international numbering plan. It does not mean the number is verified or that it belongs to anyone in particular. There is no verification here.",
      a5: "The Egyptian network comes from the original prefix only. With number portability, the number may now be on another network.",
      a6: "This app is independent, named \"مهاب الجوكࢪ\", and is not connected to any company or other app.",
      a7: "The only thing saved in your browser is your language choice.",
      updated: "Last updated: December 19, 2026",
      copyBtn: "Copy international format",
      waBtn: "Open in WhatsApp",
      waNote: "WhatsApp is the one that tells you if the number isn't registered.",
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
      netNote: "from the original prefix",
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
      ]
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
  var jokeEl = $("joke");
  var resRowsEl = $("resRows");
  var copyBtn = $("copyBtn");
  var waBtn = $("waBtn");
  var waNote = $("waNote");
  var copyNoteEl = $("copyNote");
  var lastIntl = "";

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
      var it = list[i];
      html += '<option value="' + it.code + '">' + it.name + " (+" + it.cc + ")</option>";
    }
    countrySel.innerHTML = html;
    countrySel.value = prev || "EG";
    if (!countrySel.value) countrySel.value = "EG";
  }

  /* ---------- render ---------- */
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

    copyNoteEl.hidden = true;
    copyNoteEl.textContent = "";
    resultBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  /* ---------- check ---------- */
  function check() {
    var raw = phoneInput.value;
    var country = countrySel.value || undefined;
    var s = cleanNumber(raw);
    var digits = s.replace(/\D/g, "");

    if (!digits) {
      showResult("warn", t("warn"), "", t("reasonEmpty"), [], "");
      return;
    }

    var parsed = null;
    var badCountry = false;

    if (s.charAt(0) === "+") {
      parsed = LP.parsePhoneNumberFromString(s);
      if (!parsed && s.length > 1) badCountry = true;
    } else if (country) {
      parsed = LP.parsePhoneNumberFromString(s, country);
    } else {
      showResult("warn", t("warn"), "", t("reasonNoCountry"), [], "");
      return;
    }

    if (!parsed) {
      showResult("bad", t("invalid"), s, t("reasonBadCountry"), [], "");
      return;
    }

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

    if (!valid) {
      var reason = possible ? t("reasonShape") : t("reasonLength");
      showResult("bad", t("invalid"), intlPretty, reason, [
        [t("rCountry"), regionName(cc)],
        [t("rDial"), "+" + parsed.countryCallingCode, { mono: true }]
      ], "");
      return;
    }

    var rows = [];
    rows.push([t("rCountry"), regionName(cc)]);
    rows.push([t("rDial"), "+" + parsed.countryCallingCode, { mono: true }]);
    if (type) rows.push([t("rType"), typeLabel(type)]);
    else rows.push([t("rType"), t("unknown")]);

    if (cc === "EG") {
      var carrier = null;
      if (type === "MOBILE" || type === "FIXED_LINE_OR_MOBILE") carrier = egCarrier(national);
      if (carrier) {
        rows.push([t("rNet"), carrier.name + " · " + carrier.prefix, { hi: true }]);
      } else if (type === "FIXED_LINE") {
        var area = national.charAt(0) === "2" ? "02" : national.slice(0, 2);
        rows.push([t("rNet"), t("tFIXED_LINE") + " · " + area, { hi: true }]);
      } else {
        rows.push([t("rNet"), t("unknown")]);
      }
    }

    rows.push([t("rIntl"), intlPretty, { mono: true }]);
    rows.push([t("rNat"), natPretty, { mono: true }]);

    showResult("ok", "✓ " + t("valid"), intlPretty, "", rows, intl);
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
  var lastFormatted = "";

  function formatWhileTyping() {
    var raw = phoneInput.value;
    var s = cleanNumber(raw);
    if (!s) { lastFormatted = ""; return; }
    var digits = s.replace(/\D/g, "");
    if (digits.length < 4) return;
    var country = countrySel.value || undefined;
    var formatted = "";
    try {
      var ayt = new LP.AsYouType(country);
      formatted = ayt.input(s.charAt(0) === "+" ? s : digits);
    } catch (e) { return; }
    if (!formatted || formatted === raw) return;
    var atEnd = phoneInput.selectionStart === raw.length;
    if (!atEnd) return;
    phoneInput.value = formatted;
    lastFormatted = formatted;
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
    langBtn.textContent = lang === "ar" ? "EN" : "ع";
    fillCountries();
    if (!resultBox.hidden) check();
  }

  /* ---------- events ---------- */
  checkBtn.addEventListener("click", check);
  clearBtn.addEventListener("click", function () {
    phoneInput.value = "";
    resultBox.hidden = true;
    lastIntl = "";
    phoneInput.focus();
  });
  phoneInput.addEventListener("input", formatWhileTyping);
  phoneInput.addEventListener("keydown", function (e) {
    if (e.key === "Enter") { e.preventDefault(); check(); }
  });
  countrySel.addEventListener("change", function () {
    if (resultBox.hidden === false) check();
  });
  copyBtn.addEventListener("click", copyIntl);
  langBtn.addEventListener("click", function () { applyLang(lang === "ar" ? "en" : "ar"); });

  var exBtns = document.querySelectorAll(".ex");
  for (var i = 0; i < exBtns.length; i++) {
    exBtns[i].addEventListener("click", function () {
      var v = this.getAttribute("data-ex");
      var cc = this.getAttribute("data-cc");
      countrySel.value = cc || "";
      phoneInput.value = v;
      check();
    });
  }

  /* ---------- boot ---------- */
  applyLang(lang);

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("./sw.js", { scope: "./" }).catch(function () {});
    });
  }
})();
