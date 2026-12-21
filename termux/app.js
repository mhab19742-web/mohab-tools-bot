/* صفحة أوامر تريمكس — بيانات الأوامر + اللغة + النسخ */
(function () {
  "use strict";

  var VIDEO_ID = "gegIN6BKHZk";
  var EMBED_MODE = new URLSearchParams(window.location.search).get("embed") === "learn";
  if (EMBED_MODE) document.body.classList.add("termux-embed");

  var SECTIONS = [
    {
      id: "basics", icon: "›_", ar: "أساسيات", en: "Basics",
      items: [
        { cmd: "pkg update && pkg upgrade -y",
          ar: "أول أمر بعد ما تنصّب تريمكس: بيحدّث قايمة الحزم ويطوّر المثبت، وموافق لوحده على كل الأسئلة.",
          en: "First thing after installing Termux: refreshes the package list, upgrades what is installed and answers yes to prompts." },
        { cmd: "termux-setup-storage",
          ar: "بيطلب إذن الوصول لملفات الموبايل ويعمل مجلد ~/storage، وبعدها توصل للتنزيلات والصور من الشل.",
          en: "Asks Android for storage permission and creates ~/storage, so you can reach Downloads and Pictures from the shell." },
        { cmd: "pwd",
          ar: "يقولك إنت واقف في أنهي مجلد دلوقتي بالمسار الكامل.",
          en: "Prints the full path of the folder you are standing in right now." },
        { cmd: "clear",
          ar: "ينضّف الشاشة من كل الكلام القديم ويرجّعك لسطر أوامر فاضي.",
          en: "Wipes the screen so you start again from an empty prompt." },
        { cmd: "history",
          ar: "يعرض آخر الأوامر اللي كتبتها، وتقدر تعيد تنفيذ أي واحد منهم بعلامة تعجب ورقمه.",
          en: "Lists the commands you typed recently; rerun one with an exclamation mark and its number." },
        { cmd: "exit",
          ar: "يقفل جلسة تريمكس ويرجّعك لسطح المكتب — أي سكربت شغال في الخلفية بيقف.",
          en: "Closes the Termux session and returns you home; anything running in it stops." }
      ]
    },
    {
      id: "files", icon: "▤", ar: "ملفات", en: "Files",
      items: [
        { cmd: "ls -la",
          ar: "يعرض كل الملفات والمجلدات، بما فيها المخفية، مع الصلاحيات والحجم والتاريخ.",
          en: "Lists everything in the folder, hidden files included, with permissions, size and date." },
        { cmd: "cd ~",
          ar: "يرجّعك لمجلد الهوم بتاعك من أي مكان.",
          en: "Jumps back to your home folder from anywhere." },
        { cmd: "cd ..",
          ar: "يطلعك مجلد واحد لفوق.",
          en: "Moves up one folder." },
        { cmd: "mkdir -p projects/termux",
          ar: "يعمل مجلد جديد، ولو المجلد الأب مش موجود بيعمله كمان بدل ما يرمي خطأ.",
          en: "Creates a folder, and any missing parent folders, instead of failing." },
        { cmd: "cp -r notes notes-backup",
          ar: "ينسخ مجلد كامل بكل اللي جواه. من غير -r بينسخ ملف واحد بس.",
          en: "Copies a whole folder with everything inside. Without -r it copies single files only." },
        { cmd: "mv old.txt new.txt",
          ar: "يغيّر الاسم، أو ينقل الملف لمكان تاني لو كتبت مسار كامل.",
          en: "Renames a file, or moves it when you give a path." },
        { cmd: "cat notes.txt",
          ar: "يطبع محتوى ملف نصي كامل في الشاشة — أسرع طريقة للملفات الصغيرة.",
          en: "Prints a whole text file to the screen, fastest for small files." },
        { cmd: "nano notes.txt",
          ar: "يفتح محرر نصوص بسيط. الحفظ بـ CTRL+O وبعدها Enter، والخروج بـ CTRL+X.",
          en: "Opens a simple text editor. Save with CTRL+O then Enter, quit with CTRL+X." },
        { cmd: "find . -name \"*.py\"",
          ar: "يدوّر جوه المجلد الحالي وكل اللي تحته عن أي ملف بالاسم أو الشكل ده.",
          en: "Searches this folder and everything under it for files matching that name." },
        { cmd: "rm -rf build",
          ar: "يحذف مجلد وكل اللي جواه نهائي. مفيش سلة مهملات، فراجع الاسم قبل ما تدوس Enter.",
          en: "Deletes a folder and everything in it, permanently. There is no trash, so check the name before Enter." }
      ]
    },
    {
      id: "network", icon: "⇄", ar: "شبكة", en: "Network",
      items: [
        { cmd: "ping -c 4 example.com",
          ar: "يبعت ٤ حزم ويقيس زمن الرد — أسرع طريقة تتأكد إن النت شغال من تريمكس.",
          en: "Sends four packets and times the replies, the quickest check that networking works." },
        { cmd: "curl -I https://example.com",
          ar: "يجيب هيدرات الرد بس: كود الحالة والنوع، من غير ما ينزّل الصفحة.",
          en: "Fetches only the response headers, status code and type, without downloading the page." },
        { cmd: "curl -O https://example.com/file.zip",
          ar: "ينزّل الملف في المجلد الحالي بنفس اسمه الأصلي.",
          en: "Downloads a file into the current folder under its original name." },
        { cmd: "wget -c https://example.com/file.zip",
          ar: "تحميل بيكمّل من المكان اللي وقف عنده لو النت قطع في النص.",
          en: "Downloads and resumes from where it stopped if the connection drops." },
        { cmd: "curl -s ifconfig.me",
          ar: "يقولك الـ IP العام اللي النت شايفك بيه.",
          en: "Shows the public IP address the internet sees you as." },
        { cmd: "ssh user@192.168.1.10",
          ar: "اتصال بسيرفر أو جهاز تاني على الشبكة. محتاج pkg install openssh الأول.",
          en: "Opens a shell on another machine over the network. Needs pkg install openssh first." }
      ]
    },
    {
      id: "packages", icon: "▣", ar: "حزم", en: "Packages",
      items: [
        { cmd: "pkg search python",
          ar: "يدوّر في مستودع تريمكس على حزمة بالاسم قبل ما تنصّبها.",
          en: "Searches the Termux repository by name before you install anything." },
        { cmd: "pkg install git",
          ar: "ينصّب حزمة واحدة بأمر واحد، وبيرد على سؤال التأكيد لوحده.",
          en: "Installs one package in a single command." },
        { cmd: "pkg install python nodejs",
          ar: "ينصّب أكتر من حزمة مرة واحدة — توفير وقت.",
          en: "Installs several packages in one go." },
        { cmd: "pkg list-installed",
          ar: "يعرض كل الحزم المثبتة عندك دلوقتي.",
          en: "Lists every package installed right now." },
        { cmd: "pkg uninstall nano",
          ar: "يشيل حزمة مش محتاجها ويرجّع المساحة.",
          en: "Removes a package you no longer need and frees the space." },
        { cmd: "pkg files python",
          ar: "يعرض الملفات اللي الحزمة نصّبتها — مفيد لما تدوّر على ملف إعدادات.",
          en: "Lists the files a package installed, handy for finding its config files." }
      ]
    },
    {
      id: "perms", icon: "⚿", ar: "صلاحيات", en: "Permissions",
      items: [
        { cmd: "whoami",
          ar: "اسم المستخدم اللي الشل شغال بيه. في تريمكس دايمًا حساب تطبيق زي u0_a231.",
          en: "The user the shell runs as. In Termux it is always an app account such as u0_a231." },
        { cmd: "id",
          ar: "يعرض المستخدم ورقم الـ UID والجروبات اللي هو عضو فيها.",
          en: "Shows the user, its UID and the groups it belongs to." },
        { cmd: "ls -l",
          ar: "يوريك صلاحيات كل ملف: مين يقرا (r)، مين يكتب (w)، ومين ينفّذ (x).",
          en: "Shows each file's permissions: who may read (r), write (w) and execute (x)." },
        { cmd: "chmod +x script.sh",
          ar: "يخلي السكربت قابل للتنفيذ عشان تشغّله بـ ./script.sh.",
          en: "Makes a script executable so you can run it with ./script.sh." },
        { cmd: "chmod 600 secret.txt",
          ar: "يقفل الملف على صاحبه بس: هو يقرا ويكتب، ومفيش وصول لباقي الحسابات.",
          en: "Locks a file to its owner: read and write for you, nothing for other accounts." },
        { cmd: "chmod -R 755 www",
          ar: "يظبط صلاحيات مجلد وكل اللي جواه مرة واحدة.",
          en: "Sets permissions on a folder and everything inside it in one go." }
      ]
    },
    {
      id: "tools", icon: "✧", ar: "أدوات", en: "Tools",
      items: [
        { cmd: "pkg install termux-api",
          ar: "يفتح لك حاجات الموبايل من الشل: البطارية، الكاميرا، الإشعارات، والواي فاي.",
          en: "Gives the shell access to phone features: battery, camera, notifications and Wi-Fi." },
        { cmd: "termux-battery-status",
          ar: "يعرض نسبة البطارية وحالتها (شحن ولا تفريغ) ودرجة الحرارة.",
          en: "Prints battery level, charging state and temperature." },
        { cmd: "termux-wake-lock",
          ar: "يمنع أندرويد من إنه يوقف السكربت لما الشاشة تقفل. الإلغاء بـ termux-wake-unlock.",
          en: "Stops Android from killing your script when the screen goes off. Undo with termux-wake-unlock." },
        { cmd: "tar -xzf file.tar.gz",
          ar: "يفك ضغط أرشيف tar.gz. وعكسها للضغط: tar -czf out.tar.gz folder.",
          en: "Extracts a .tar.gz archive. To pack instead: tar -czf out.tar.gz folder." },
        { cmd: "unzip file.zip",
          ar: "يفك ضغط ملف zip في المجلد الحالي.",
          en: "Extracts a .zip file into the current folder." },
        { cmd: "htop",
          ar: "شاشة حيّة للعمليات والمعالج والرام. محتاج pkg install htop الأول.",
          en: "A live view of processes, CPU and RAM. Needs pkg install htop first." }
      ]
    }
  ];

  var TEXT = {
    ar: {
      tagline: "٤٠ أمر تريمكس بالشرح",
      share: "شارك",
      kicker: "صفحة الأدوات",
      title: "أوامر تريمكس",
      lead: "٤٠ أمر بيغطّي اللي المبتدئ محتاجه فعلًا: من أول تحديث الحزم لحد الشبكة والصلاحيات. كل أمر في كارت، وجنبه زرار نسخ.",
      st1: "أمر", st2: "أقسام", st3: "نسخ بضغطة", stN1: "٤٠", stN2: "٦",
      videoTitle: "فيديو الشرح",
      videoLead: "شرح عربي لتثبيت تريمكس والأوامر الأساسية من أول مرة. الفيديو مش بتاعي.",
      videoLink: "اتفرّج عليه على يوتيوب",
      warn: "الأوامر دي للجهاز بتاعك، أو جهاز مسموح لك تستخدمه. أي شبكة أو حساب مش بتاعك ومن غير إذن مكتوب = جريمة، مش اختبار.",
      search: "دوّر على أمر… (ملفات، شبكة، صلاحيات)",
      all: "الكل",
      copy: "نسخ",
      copied: "اتنسخ ✓",
      count: function (n) { return arabicNum(n) + " أمر ظاهر"; },
      empty: "مفيش أمر بالاسم ده. جرّب كلمة تانية.",
      outroTitle: "تكمل إمتى؟",
      outroText: "دي أوامر الأساس. بعدها امشي على مسار الأمان عشان تعرف إنت بتعمل إيه وليه، وليه كل أمر مهم.",
      linkLearn: "مسار تعليم الأمان — ١٠ مراحل",
      linkHome: "الصفحة الرئيسية — سايبر تولز",
      foot: "صفحة أوامر تريمكس · مهاب الجوكࢪ",
      copiedToast: "الأمر اتنسخ ✓",
      copyFail: "النسخ محتاج تضغط مطوّل على الأمر وتنسخه بنفسك."
    },
    en: {
      tagline: "40 Termux commands, explained",
      share: "Share",
      kicker: "Tools page",
      title: "Termux commands",
      lead: "40 commands that cover what a beginner actually needs, from the first package update to network and permissions. Every command gets a card and a copy button.",
      st1: "commands", st2: "sections", st3: "one-tap copy", stN1: "40", stN2: "6",
      videoTitle: "Walkthrough video",
      videoLead: "An Arabic walkthrough of installing Termux and the core commands. The video is not mine.",
      videoLink: "Watch it on YouTube",
      warn: "These commands are for your own device, or one you are allowed to use. Any network or account that is not yours, without written permission, is a crime, not a test.",
      search: "Search a command… (files, network, permissions)",
      all: "All",
      copy: "Copy",
      copied: "Copied ✓",
      count: function (n) { return n + " commands shown"; },
      empty: "No command matches that. Try another word.",
      outroTitle: "What next?",
      outroText: "These are the basics. Then walk the security path so you know what each command does and why it matters.",
      linkLearn: "Security learning path — 10 stages",
      linkHome: "Home — Cyber Tools",
      foot: "Termux commands page · Mohab El Joker",
      copiedToast: "Command copied ✓",
      copyFail: "Long-press the command and copy it manually."
    }
  };

  function arabicNum(n) {
    return String(n).replace(/[0-9]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[+d]; });
  }

  var lang = "ar";
  try {
    var saved = localStorage.getItem(EMBED_MODE ? "learn-lang" : "termux-lang");
    if (saved === "en" || saved === "ar") lang = saved;
  } catch (e) {}

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var listEl = $("#cmds"), chipsEl = $("#chips"), qEl = $("#q"), countEl = $("#cmdCount");
  var activeSec = "all";

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  function matches(item, q) {
    if (!q) return true;
    var hay = (item.cmd + " " + item.ar + " " + item.en).toLowerCase();
    return hay.indexOf(q) !== -1;
  }

  function render() {
    var t = TEXT[lang];
    var q = (qEl.value || "").trim().toLowerCase();
    var total = 0, html = "";

    SECTIONS.forEach(function (sec) {
      if (activeSec !== "all" && activeSec !== sec.id) return;
      var items = sec.items.filter(function (it) { return matches(it, q); });
      if (!items.length) return;
      total += items.length;
      html += '<section class="sec" id="sec-' + sec.id + '">' +
        '<div class="sec-head"><span class="sec-ico" aria-hidden="true">' + esc(sec.icon) + "</span>" +
        '<h2 class="sec-title">' + esc(sec[lang]) + "</h2>" +
        '<span class="sec-count">' + esc(arabicNum(items.length)) + " " + (lang === "ar" ? "أمر" : "cmds") + "</span></div>" +
        '<div class="cmds">';
      items.forEach(function (it) {
        html += '<article class="cmd">' +
          '<div class="cmd-top"><code class="cmd-code" dir="ltr">' + esc(it.cmd) + "</code>" +
          '<button class="copy" type="button" data-cmd="' + esc(it.cmd) + '">' + esc(t.copy) + "</button></div>" +
          '<p class="cmd-desc">' + esc(it[lang]) + "</p>" +
          "</article>";
      });
      html += "</div></section>";
    });

    if (!total) {
      html = '<p class="empty">' + esc(t.empty) + "</p>";
    }
    listEl.innerHTML = html;
    countEl.textContent = t.count(total);
  }

  function renderChips() {
    var t = TEXT[lang];
    var out = '<button class="chip" type="button" data-sec="all">' + esc(t.all) + "</button>";
    SECTIONS.forEach(function (sec) {
      out += '<button class="chip" type="button" data-sec="' + sec.id + '">' + esc(sec[lang]) + "</button>";
    });
    chipsEl.innerHTML = out;
    Array.prototype.forEach.call(chipsEl.querySelectorAll(".chip"), function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-sec") === activeSec ? "true" : "false");
    });
  }

  function applyLang() {
    var t = TEXT[lang];
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.body.dir = lang === "ar" ? "rtl" : "ltr";
    Array.prototype.forEach.call(document.querySelectorAll("[data-i18n]"), function (el) {
      var v = t[el.getAttribute("data-i18n")];
      if (typeof v === "string") el.textContent = v;
    });
    $("#langBtn").textContent = lang === "ar" ? "EN" : "عربي";
    $("#langBtn").setAttribute("aria-label", lang === "ar" ? "Switch to English" : "التبديل للعربي");
    qEl.placeholder = t.search;
    renderChips();
    render();
    notifyFrameHeight();
  }

  function toast(msg) {
    if (EMBED_MODE && window.parent !== window) {
      window.parent.postMessage({ type: "termux-embed-toast", message: msg }, window.location.origin);
    }
    var el = $("#toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { el.classList.remove("show"); }, 1700);
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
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
        ok ? resolve() : reject(new Error("copy failed"));
      } catch (err) { reject(err); }
    });
  }

  listEl.addEventListener("click", function (e) {
    var btn = e.target.closest(".copy");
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
    var b = e.target.closest(".chip");
    if (!b) return;
    activeSec = b.getAttribute("data-sec");
    renderChips();
    render();
  });

  qEl.addEventListener("input", render);

  $("#langBtn").addEventListener("click", function () {
    lang = lang === "ar" ? "en" : "ar";
    if (!EMBED_MODE) {
      try { localStorage.setItem("termux-lang", lang); } catch (e) {}
    }
    applyLang();
  });

  $("#shareBtn").addEventListener("click", function () {
    var url = location.href;
    var title = document.title;
    if (navigator.share) {
      navigator.share({ title: title, url: url }).catch(function () {});
    } else {
      copyText(url).then(function () { toast(TEXT[lang].copiedToast); }).catch(function () {});
    }
  });

  var f = document.getElementById("ytFrame");
  if (f) f.src = "https://www.youtube.com/embed/" + VIDEO_ID + "?rel=0&modestbranding=1";
  var ytLink = document.getElementById("ytLink");
  if (ytLink) ytLink.href = "https://www.youtube.com/watch?v=" + VIDEO_ID;

  function notifyFrameHeight() {
    if (!EMBED_MODE || window.parent === window) return;
    window.requestAnimationFrame(function () {
      var height = Math.max(document.documentElement.scrollHeight, document.body.scrollHeight);
      window.parent.postMessage({ type: "termux-embed-height", height: height }, window.location.origin);
    });
  }

  if (EMBED_MODE) {
    window.addEventListener("message", function (event) {
      if (event.origin !== window.location.origin || event.source !== window.parent) return;
      if (!event.data || event.data.type !== "learn-language") return;
      if (event.data.language !== "ar" && event.data.language !== "en") return;
      lang = event.data.language;
      applyLang();
    });
    if ("ResizeObserver" in window) {
      var frameSizeObserver = new ResizeObserver(notifyFrameHeight);
      frameSizeObserver.observe(document.body);
    }
    window.addEventListener("load", notifyFrameHeight);
    window.addEventListener("resize", notifyFrameHeight);
  }

  applyLang();
})();
