/* أوامر تريمكس — مكوّن أصلي جوه صفحة learn: بحث + شرايط + نسخ، من غير أي iframe */
(function () {
  "use strict";

  var SECTIONS = window.TERMUX_SECTIONS || [];
  var root = document.getElementById("termux");
  var listEl = document.getElementById("termuxCmds");
  var chipsEl = document.getElementById("termuxChips");
  var qEl = document.getElementById("termuxQ");
  var countEl = document.getElementById("termuxCount");
  if (!root || !listEl || !chipsEl || !qEl || !countEl || !SECTIONS.length) return;

  var TEXT = {
    ar: {
      label: "أوامر تريمكس",
      search: "دوّر على أمر… (ملفات، شبكة، صلاحيات)",
      all: "الكل",
      copy: "نسخ",
      copied: "اتنسخ ✓",
      secCount: function (n) { return arabicNum(n) + " أمر"; },
      count: function (n) { return arabicNum(n) + " أمر ظاهر"; },
      empty: "مفيش أمر بالاسم ده. جرّب كلمة تانية.",
      copiedToast: "الأمر اتنسخ ✓",
      copyFail: "النسخ محتاج تضغط مطوّل على الأمر وتنسخه بنفسك."
    },
    en: {
      label: "Termux commands",
      search: "Search a command… (files, network, permissions)",
      all: "All",
      copy: "Copy",
      copied: "Copied ✓",
      secCount: function (n) { return n + " cmds"; },
      count: function (n) { return n + " commands shown"; },
      empty: "No command matches that. Try another word.",
      copiedToast: "Command copied ✓",
      copyFail: "Long-press the command and copy it manually."
    }
  };

  function arabicNum(n) {
    return String(n).replace(/[0-9]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[+d]; });
  }

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  var lang = "ar";
  try {
    if (localStorage.getItem("learn-lang") === "en") lang = "en";
  } catch (e) {}

  var activeSec = "all";

  function toast(msg) {
    if (typeof window.learnSay === "function") window.learnSay(msg);
  }

  function matches(item, q) {
    if (!q) return true;
    return (item.cmd + " " + item.ar + " " + item.en).toLowerCase().indexOf(q) !== -1;
  }

  function render() {
    var t = TEXT[lang];
    var q = (qEl.value || "").trim().toLowerCase();
    var total = 0;
    var html = "";

    SECTIONS.forEach(function (sec) {
      if (activeSec !== "all" && activeSec !== sec.id) return;
      var items = sec.items.filter(function (it) { return matches(it, q); });
      if (!items.length) return;
      total += items.length;
      html += '<section class="tm-sec" id="termux-sec-' + sec.id + '">' +
        '<div class="tm-sec-head"><span class="tm-sec-ico" aria-hidden="true">' + esc(sec.icon) + "</span>" +
        '<h3 class="tm-sec-title">' + esc(sec[lang]) + "</h3>" +
        '<span class="tm-sec-count">' + esc(t.secCount(items.length)) + "</span></div>" +
        '<div class="tm-cmds">';
      items.forEach(function (it) {
        html += '<article class="tm-cmd">' +
          '<div class="tm-cmd-top"><code class="tm-code" dir="ltr">' + esc(it.cmd) + "</code>" +
          '<button class="tm-copy" type="button" data-cmd="' + esc(it.cmd) + '">' + esc(t.copy) + "</button></div>" +
          '<p class="tm-desc">' + esc(it[lang]) + "</p>" +
          "</article>";
      });
      html += "</div></section>";
    });

    if (!total) html = '<p class="tm-empty">' + esc(t.empty) + "</p>";
    listEl.innerHTML = html;
    countEl.textContent = t.count(total);
  }

  function renderChips() {
    var t = TEXT[lang];
    var out = '<button class="tm-chip" type="button" data-sec="all">' + esc(t.all) + "</button>";
    SECTIONS.forEach(function (sec) {
      out += '<button class="tm-chip" type="button" data-sec="' + sec.id + '">' + esc(sec[lang]) + "</button>";
    });
    chipsEl.innerHTML = out;
    Array.prototype.forEach.call(chipsEl.querySelectorAll(".tm-chip"), function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-sec") === activeSec ? "true" : "false");
    });
  }

  function setLang(next) {
    lang = next === "en" ? "en" : "ar";
    root.setAttribute("aria-label", TEXT[lang].label);
    qEl.placeholder = TEXT[lang].search;
    renderChips();
    render();
  }

  function legacyCopy(text) {
    return new Promise(function (resolve, reject) {
      try {
        var ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.top = "-1000px";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        ta.setSelectionRange(0, ta.value.length);
        var ok = document.execCommand("copy");
        document.body.removeChild(ta);
        ok ? resolve() : reject(new Error("copy failed"));
      } catch (err) { reject(err); }
    });
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).catch(function () { return legacyCopy(text); });
    }
    return legacyCopy(text);
  }

  listEl.addEventListener("click", function (e) {
    var btn = e.target.closest(".tm-copy");
    if (!btn) return;
    var cmd = btn.getAttribute("data-cmd");
    copyText(cmd).then(function () {
      btn.classList.add("done");
      btn.textContent = TEXT[lang].copied;
      toast(TEXT[lang].copiedToast);
      setTimeout(function () {
        btn.classList.remove("done");
        btn.textContent = TEXT[lang].copy;
      }, 1500);
    }).catch(function () {
      toast(TEXT[lang].copyFail);
    });
  });

  chipsEl.addEventListener("click", function (e) {
    var b = e.target.closest(".tm-chip");
    if (!b) return;
    activeSec = b.getAttribute("data-sec");
    renderChips();
    render();
  });

  qEl.addEventListener("input", render);

  window.TERMUX_NATIVE = { setLang: setLang };
  setLang(lang);
})();
