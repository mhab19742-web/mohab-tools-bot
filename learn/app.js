/* مسار تعليم الأمان — سكربت الصفحة: تبديل اللغة، التقدّم، القالب، التثبيت */
const EN = {
  tagline: 'Security learning path · 6 stages from zero',
  shareBtn: 'Share',
  heroTitle: 'Security Learning Path',
  heroLead: 'Six stages in order, from how a request travels from your browser to the server, to writing a vulnerability report and fixing it. All free, and all practice is on devices you own or on dedicated training platforms.',
  stStages: 'stages', stCost: 'EGP', stRes: 'free resources',
  stN1: '6', stN2: '0', stN3: '20+',
  progLabel: 'Your progress',
  rulesTitle: 'Path rules',
  rule1: 'Go in order. Starting with web security before networking and Linux means memorizing without understanding.',
  rule2: 'Nothing here to download for attacking, no exploit code, nothing to use against anyone. This path is learning and defense only.',
  rule3: 'All practice is on your own machine, a dedicated training box or a training platform. Someone else is device or account without written permission is a crime.',
  rule4: 'Every resource is a well known free learning site. If one turns paid, the same stage has a free alternative.',
  learnH: 'What you learn', doH: 'What you do', resH: 'Free resources',
  doneBtn: 'Stage done',
  law: 'All practice here is on devices or servers you are allowed to use, or on dedicated training platforms. Someone else is device or account without written permission is a crime, and Egypt is anti-cybercrime law punishes it.',
  s1t: 'Networking basics: IP, DNS, HTTP',
  s1why: 'Before anything else: how a request travels from the browser to the server and back. Without it, everything later is memorizing.',
  s1l1: 'Public vs private IP, and what happens when you open a site.',
  s1l2: 'DNS: how a name becomes a number, and what happens when the name is wrong.',
  s1l3: 'HTTP: request and response, headers, and status codes (200, 301, 404, 500).',
  s1l4: 'HTTPS and TLS certificates, and why the browser padlock does not mean the site is honest.',
  s1d1: 'Open any site, press F12 then Network, and read the requests: URL, status, size.',
  s1d2: 'From the terminal try ping and nslookup on a known site and read the reply.',
  s1d3: 'Pick any request in Network, open Headers, and compare request with response.',
  s1r1: 'Full walkthrough: how the browser asks the server and gets the page back.',
  s1r2: 'Request, response, headers and status codes in detail.',
  s1r3: 'What DNS is, simply, plus lookup vs reverse lookup.',
  s2t: 'Linux and the command line',
  s2why: 'Most of the work in this field is on the command line. If the terminal is uncomfortable, everything else gets harder.',
  s2l1: 'Moving around: pwd, cd, ls -la.',
  s2l2: 'Files: cp, mv, rm, mkdir, cat, less.',
  s2l3: 'Permissions: chmod, chown, and what rwx means.',
  s2l4: 'Networking: ip a, ss -tulpn, curl, ping.',
  s2l5: 'Search and pipes: grep, find, the pipe | and redirect >.',
  s2d1: 'Run Linux on your machine (WSL on Windows, or a virtual machine).',
  s2d2: 'Every day: make a folder, copy a file, search inside a file with grep.',
  s2d3: 'Start OverTheWire Bandit at level 0 and finish the first 10 levels.',
  s2r1: 'A complete free command line book, from zero to scripting.',
  s2r2: 'Step by step lessons with examples, good for week one.',
  s2r3: 'Hands on practice on a dedicated training server, 34 graded levels.',
  s3t: 'Web security',
  s3why: 'The heart of the field: how a site breaks from the inside, and how it gets closed.',
  s3l1: 'Common weakness types: SQL injection, XSS, IDOR, CSRF, SSRF.',
  s3l2: 'Authentication vs authorization, and why most weaknesses sit in the second.',
  s3l3: 'How to read a request in Burp, change it, and resend it with Repeater.',
  s3l4: 'The OWASP Top 10 as a reference for the ten most common risks.',
  s3d1: 'Make a free PortSwigger Academy account and finish the first 10 Apprentice labs.',
  s3d2: 'Install Burp Community, set the browser proxy, and intercept your first request.',
  s3d3: 'Read the OWASP Top 10 and map each type to a lab you did yourself.',
  s3r1: 'Completely free: explanations plus ready labs on their training servers.',
  s3r2: 'The free edition of the tool you will use in the labs.',
  s3r3: 'The reference for the ten most common web application weaknesses.',
  s4t: 'Legal practice',
  s4why: 'Here understanding becomes skill, on platforms built for training, not on other people is sites.',
  s4l1: 'How to solve a challenge: read the facts, hypothesize, test, verify.',
  s4l2: 'How to document every step in notes, which you will need for the report later.',
  s4l3: 'How CTF works: flags, time, and hints.',
  s4d1: 'Make a TryHackMe account and finish the first two free beginner rooms.',
  s4d2: 'Sign up at CyLab Security Academy (the new picoCTF) and solve two beginner challenges.',
  s4d3: 'Write in a note: what you tried, what worked, where you got stuck.',
  s4r1: 'Beginner rooms on their machines, with free learning paths.',
  s4r2: 'Carnegie Mellon free platform, picoCTF now lives inside it.',
  s4r3: 'A free video course plus practice challenges tied to bug bounty programs.',
  s5t: 'Protect yourself',
  s5why: 'Anyone learning security who is not secured themselves gets hit first.',
  s5l1: 'Strong passwords and a password manager, and why reuse is worse than a weak password.',
  s5l2: 'Two factor authentication: what is stronger (app or key) and what is weaker (SMS).',
  s5l3: 'Home router: admin password, updates, guest network, WPA2/WPA3.',
  s5l4: 'Backups with the 3-2-1 rule, and how to prove a backup restores.',
  s5d1: 'Check your email on Have I Been Pwned and change any password that showed up in a breach.',
  s5d2: 'Turn on two factor authentication on your main email and important accounts.',
  s5d3: 'Install a free password manager and move 5 important accounts into it.',
  s5d4: 'Back up your photos and documents to two different places.',
  s5r1: 'Check whether your email appeared in a known data breach.',
  s5r2: 'A list of services that support two factor, and how to turn it on.',
  s5r3: 'A free open source password manager for phone and computer.',
  s5r4n: 'Our hacker/ app',
  s5r4: 'The safety and check sections: breach check, password generator, link checker, all on your device.',
  s6t: 'Write a vulnerability report and fix it',
  s6why: 'The real value is not that you found the weakness, it is that you describe it so someone can fix it.',
  s6l1: 'Report shape: title, summary, reproduction steps, impact, fix, references.',
  s6l2: 'How to score severity with CVSS without inflating it.',
  s6l3: 'The difference between an observation, a weakness, a risk and an impact.',
  s6d1: 'Take the template below and write a full report on a PortSwigger lab.',
  s6d2: 'Score it with the CVSS calculator and write the reason for the score.',
  s6d3: 'Write the fix in developer language: what changes in the code or the config.',
  s6d4: 'Found a weakness on a real site? Report it via security.txt or a bounty program, and do not exploit it.',
  s6r1: 'The official severity calculator, gives you the score and the reasoning.',
  s6r2: 'The reporting chapter of the web security testing guide: what a report must contain.',
  s6r3: 'Free courses on writing reports and working with security teams.',
  tplTitle: 'Ready report template', copyBtn: 'Copy',
  outroTitle: 'After the six stages',
  outroText: 'If you finish all six you have a real foundation. Next: pick one direction (web, networks, or mobile), keep doing labs and reports in that direction, and join a CTF every month.',
  linkHacker: 'hacker/ app: stories, attacks and defense',
  linkCheck: 'check/ toolbox: phone, email and domain checks',
  updated: 'Last update: 21 December 2026',
  installBtn: 'Install page',
  indep: 'This page is independent, under the name Mohab El Joker, and has no relation to any company or platform mentioned above. All links go to well known learning sites, and the whole path is learning and defense: no attacking tools and no exploit code.'
};

(function () {
  /* ===== إعدادات ===== */
  const CHANNEL_URL = 'https://t.me/mohab_jokr';
  const ROOM_URL = ''; /* لينك روم الواتساب — يتحط هنا لما يوصل، والزرار بيتغير لوحده */
  const FINAL_KEY = 'learn-final';
  const BIGCERT_KEY = 'learn-bigcert-name';
  const BIGCERT_SAVED = 'learn-bigcert';
  const VERIFY_PATH = './verify/';

  const AR = {};
  const nodes = Array.prototype.slice.call(document.querySelectorAll('[data-i18n]'));
  nodes.forEach(function (el) { AR[el.dataset.i18n] = el.textContent; });

  const AR_TITLE = document.title;
  const EN_TITLE = 'Security Learning Path · Mohab El Joker';
  const AR_META = document.querySelector('meta[name="description"]').content;
  const EN_META = 'An Arabic security learning path in 6 stages: networking, Linux, web security, legal practice, protecting yourself, and writing a vulnerability report. Free, no signup.';

  let lang = localStorage.getItem('learn-lang') === 'en' ? 'en' : 'ar';

  function applyLang(next) {
    lang = next === 'en' ? 'en' : 'ar';
    localStorage.setItem('learn-lang', lang);
    const html = document.documentElement;
    html.lang = lang === 'en' ? 'en' : 'ar';
    html.dir = lang === 'en' ? 'ltr' : 'rtl';
    document.body.dir = html.dir;
    document.title = lang === 'en' ? EN_TITLE : AR_TITLE;
    document.querySelector('meta[name="description"]').content = lang === 'en' ? EN_META : AR_META;
    nodes.forEach(function (el) {
      const key = el.dataset.i18n;
      if (lang === 'en' && EN[key]) el.textContent = EN[key];
      else if (AR[key] != null) el.textContent = AR[key];
    });
    document.getElementById('langBtn').textContent = lang === 'en' ? 'ع' : 'EN';
    document.getElementById('langBtn').setAttribute('aria-label', lang === 'en' ? 'التبديل للعربية' : 'Switch to English');
    paintProgress();
    if (typeof renderDynamic === 'function') renderDynamic();
  }

  /* ===== التقدّم ===== */
  const STAGES = ['s1', 's2', 's3', 's4', 's5', 's6'];
  const KEY = 'learn-progress';
  function readDone() {
    try {
      const raw = JSON.parse(localStorage.getItem(KEY) || '[]');
      return Array.isArray(raw) ? raw.filter(function (s) { return STAGES.indexOf(s) >= 0; }) : [];
    } catch (e) { return []; }
  }
  function saveDone(list) {
    try { localStorage.setItem(KEY, JSON.stringify(list)); } catch (e) {}
  }
  function digits(n) {
    if (lang === 'en') return String(n);
    return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; });
  }
  function paintProgress() {
    const done = readDone();
    const text = document.getElementById('progText');
    const bar = document.getElementById('progBar');
    if (text) text.textContent = lang === 'en' ? done.length + ' of 6' : digits(done.length) + ' من ٦';
    if (bar) bar.style.width = (done.length / STAGES.length * 100) + '%';
    document.querySelectorAll('.done').forEach(function (btn) {
      const on = done.indexOf(btn.dataset.stage) >= 0;
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }
  document.querySelectorAll('.done').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const id = btn.dataset.stage;
      const done = readDone();
      const i = done.indexOf(id);
      if (i >= 0) done.splice(i, 1); else done.push(id);
      saveDone(done);
      paintProgress();
    });
  });

  /* ===== التبديل ===== */
  document.getElementById('langBtn').addEventListener('click', function () {
    applyLang(lang === 'en' ? 'ar' : 'en');
  });

  /* ===== توست ===== */
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.setAttribute('role', 'status');
  document.body.appendChild(toast);
  let toastTimer = null;
  function say(msg) {
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('show'); }, 2200);
  }

  /* ===== نسخ القالب ===== */
  const copyBtn = document.getElementById('copyTpl');
  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      const txt = document.getElementById('tplText').textContent;
      const okMsg = lang === 'en' ? 'Template copied' : 'القالب اتنسخ';
      const failMsg = lang === 'en' ? 'Select the text and copy it manually' : 'حدد النص وانسخه بإيدك';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(function () { say(okMsg); }, function () { say(failMsg); });
      } else { say(failMsg); }
    });
  }

  /* ===== مشاركة ===== */
  const shareBtn = document.getElementById('shareBtn');
  if (shareBtn) {
    shareBtn.addEventListener('click', function () {
      const url = location.href;
      const title = document.title;
      if (navigator.share) {
        navigator.share({ title: title, url: url }).catch(function () {});
      } else if (navigator.clipboard) {
        navigator.clipboard.writeText(url).then(function () {
          say(lang === 'en' ? 'Link copied' : 'اللينك اتنسخ');
        }, function () {});
      }
    });
  }

  /* ===== تثبيت ===== */
  let deferred = null;
  const installBtn = document.getElementById('installBtn');
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferred = e;
  });
  if (installBtn) {
    installBtn.addEventListener('click', function () {
      if (deferred) {
        deferred.prompt();
        deferred = null;
      } else {
        say(lang === 'en' ? 'From the browser menu choose Add to Home screen' : 'من قائمة المتصفح اختار «إضافة إلى الشاشة الرئيسية»');
      }
    });
  }

  /* ===== قاموس النصوص الجديدة ===== */
  const QUIZ = window.LEARN_QUIZ || {};
  const GLO = window.LEARN_GLOSSARY || [];
  const QUIZ_KEY = 'learn-quiz';
  const CERT_KEY = 'learn-cert-name';
  const L = {
    quizTitle: { ar: 'اختبر نفسك — ١٠ أسئلة', en: 'Test yourself: 10 questions' },
    quizIntro: { ar: 'جاوب ٨ من ١٠ صح عشان المرحلة تتحسب خلصت وتفتح اللي بعدها. ولو غلطت في سؤال، هيظهرلك الصح وليه صح وليه إجابتك غلط.', en: 'Get 8 of 10 right to complete this stage and unlock the next one. Every wrong answer shows the right one with the reason.' },
    quizSubmit: { ar: 'صحّح إجاباتي', en: 'Check my answers' },
    quizRetry: { ar: 'حاول تاني', en: 'Try again' },
    quizPass: { ar: 'نجحت ✓ المرحلة اتقفلت، واللي بعدها اتفتحت.', en: 'Passed. Stage complete and the next one unlocked.' },
    quizFail: { ar: 'جاوبت {n} من ١٠، ومحتاج ٨. شوف الغلط تحت وجرب تاني.', en: 'You scored {n} of 10 and need 8. See what went wrong below and try again.' },
    quizDone: { ar: 'خلصت المرحلة دي ✓', en: 'Stage complete' },
    quizTodo: { ar: 'لسه ما خلصتهاش', en: 'Not complete yet' },
    quizLocked: { ar: 'الاختبار بيتفتح بعد ما تخلص المرحلة اللي قبلها.', en: 'This quiz opens after you complete the previous stage.' },
    correct: { ar: 'الإجابة الصح:', en: 'Correct answer:' },
    whyRight: { ar: 'ليه هي صح:', en: 'Why it is right:' },
    whyWrong: { ar: 'ليه إجابتك غلط:', en: 'Why yours is wrong:' },
    yourPick: { ar: 'إجابتك:', en: 'Your answer:' },
    yourAnswer: { ar: 'إجابتك:', en: 'Your answer:' },
    locked: { ar: 'المرحلة دي مقفولة لحد ما تخلص اللي قبلها.', en: 'This stage is locked until you complete the previous one.' },
    goPrev: { ar: 'روح لاختبار المرحلة اللي قبلها', en: 'Go to the previous stage quiz' },
    pickFirst: { ar: 'جاوب العشرة أسئلة الأول.', en: 'Answer all ten questions first.' },
    glossTitle: { ar: 'قاموس المصطلحات الأمنية', en: 'Security terms glossary' },
    glossLead: { ar: '٣٠ مصطلح بالعربي والإنجليزي، كل واحد بشرح سطر واحد. دوّر أو فلتر بالفئة.', en: '30 terms in Arabic and English, one line each. Search or filter by category.' },
    glossSearchPh: { ar: 'دوّر على مصطلح...', en: 'Search a term...' },
    glossAll: { ar: 'الكل', en: 'All' },
    glossNone: { ar: 'مفيش مصطلح بالاسم ده. جرّب كلمة تانية.', en: 'No term matches that. Try another word.' },
    glossCount: { ar: '{n} مصطلح', en: '{n} terms' },
    certTitle: { ar: 'شهادة إتمام المسار', en: 'Path completion certificate' },
    certLead: { ar: 'لما تخلص الست مراحل، اكتب اسمك وهنعمل لك شهادة بتاريخ النهاردة تنزّلها صورة.', en: 'Once all six stages are complete, type your name to get a dated certificate you can download as an image.' },
    certLock: { ar: 'كمّلت {n} من ٦ مراحل. فاضل {m} والشهادة بتتفتح.', en: 'You completed {n} of 6 stages. {m} to go before the certificate opens.' },
    certReady: { ar: 'كل المراحل خلصت ✓ اكتب اسمك واعمل الشهادة.', en: 'All stages complete. Type your name and make the certificate.' },
    certNamePh: { ar: 'اسمك زي ما تحب يظهر', en: 'Your name as you want it shown' },
    certBtn: { ar: 'اعمل الشهادة', en: 'Make the certificate' },
    certDownload: { ar: 'نزّل الشهادة', en: 'Download certificate' },
    certNeedName: { ar: 'اكتب اسمك الأول.', en: 'Type your name first.' },
    certTitleOnCard: { ar: 'شهادة إتمام', en: 'Certificate of completion' },
    certLine: { ar: 'أكمل مسار تعليم الأمان — ٦ مراحل', en: 'Completed the Security Learning Path, all 6 stages' },
    certAwarded: { ar: 'بتاريخ', en: 'Awarded on' },
    catBasics: { ar: 'أساسيات', en: 'Basics' },
    catAccounts: { ar: 'حسابات', en: 'Accounts' },
    catNet: { ar: 'شبكات', en: 'Networks' },
    catAttacks: { ar: 'هجمات', en: 'Attacks' },
    catProtect: { ar: 'حماية', en: 'Protection' },
    navQuiz: { ar: 'الاختبارات', en: 'Quizzes' },
    navGloss: { ar: 'القاموس', en: 'Glossary' },
    navCert: { ar: 'الشهادة', en: 'Certificate' },
    navFinal: { ar: 'الاختبار النهائي', en: 'Final exam' },

    restoreTitle: { ar: 'كود التقدم', en: 'Your progress code' },
    restoreLead: { ar: 'تقدمك محفوظ في المتصفح بس. خد الكود ده واحفظه عندك، ولو فتحت الصفحة من جهاز تاني الصقه هنا وترجع تكمّل من نفس المكان.', en: 'Your progress lives in this browser only. Copy this code and keep it, then paste it on another device to carry on from the same place.' },
    restoreSub: { ar: 'عندك كود قديم؟ الصقه في الخانة اللي تحت واسترجع تقدمك.', en: 'Have an older code? Paste it below to restore your progress.' },
    restoreBtn: { ar: 'استرجع', en: 'Restore' },
    restoreOk: { ar: 'اتسترجع ✓ كمّل من المكان اللي وقفت فيه.', en: 'Restored. Pick up where you left off.' },
    restoreBad: { ar: 'الكود مش سليم. اتأكد إنك ناسخه كامل وجرب تاني.', en: 'That code is not valid. Make sure you copied all of it and try again.' },
    restoreEmpty: { ar: 'لسه مفيش تقدم محفوظ. الكود بيظهر أول ما تخلص أول مرحلة.', en: 'No progress yet. The code appears once you finish the first stage.' },
    codeCopied: { ar: 'الكود اتنسخ', en: 'Code copied' },
    selectManual: { ar: 'حدد النص وانسخه بإيدك', en: 'Select the text and copy it yourself' },

    scenarioTitle: { ar: 'سيناريو عملي', en: 'Practical scenario' },
    scenarioWhy: { ar: 'ليه ده مهم:', en: 'Why this matters:' },
    reviewTitle: { ar: 'بطاقات مراجعة قبل الاختبار', en: 'Review cards before the quiz' },
    reviewHint: { ar: 'دوس على البطاقة تقلبها.', en: 'Tap a card to flip it.' },
    joinChannel: { ar: 'انضم للقناة', en: 'Join the channel' },
    joinRoom: { ar: 'انضم للروم', en: 'Join the room' },
    joinRoomSoon: { ar: 'الروم — قريب', en: 'Room — soon' },

    finalTitle: { ar: 'الاختبار النهائي الشامل', en: 'Final exam, all six stages' },
    finalLead: { ar: '٢٠ سؤال من الست مراحل مع بعض. جاوب ١٦ صح عشان تفتح شهادة المسار الكاملة، ولو غلطت هيظهرلك الصح وليه صح وإجابتك وليه غلط.', en: '20 questions from all six stages together. Get 16 right to open the full path certificate; every wrong answer shows the right one with the reason.' },
    finalIntro: { ar: '٢٠ سؤال، والنجاح ١٦. خد وقتك.', en: '20 questions, 16 to pass. Take your time.' },
    finalLock: { ar: 'الاختبار بيتفتح بعد ما تخلص الست مراحل. كمّلت {n} من ٦ لحد دلوقتي.', en: 'The exam opens after all six stages are done. You have finished {n} of 6 so far.' },
    finalReady: { ar: 'الست مراحل خلصت ✓ الاختبار مفتوح.', en: 'All six stages done. The exam is open.' },
    finalPass: { ar: 'نجحت في الاختبار النهائي ✓ شهادة المسار الكاملة اتفتحت تحت.', en: 'You passed the final exam. The full path certificate is open below.' },
    finalFail: { ar: 'جاوبت {n} من ٢٠، ومحتاج ١٦. شوف الغلط تحت وجرب تاني.', en: 'You scored {n} of 20 and need 16. See what went wrong below and try again.' },
    finalDone: { ar: 'نجحت ✓', en: 'Passed' },
    finalTodo: { ar: 'لسه ما نجحتش', en: 'Not passed yet' },

    bigCertTitle: { ar: 'شهادة المسار الكاملة', en: 'Full path certificate' },
    bigCertLead: { ar: 'نجحت في الاختبار النهائي. اكتب اسمك، وهنطلعلك شهادة كبيرة بتاريخ النهاردة ومعاها رابط تحقق تقدر تبعته لأي حد يتأكد منه.', en: 'You passed the final exam. Type your name for a large dated certificate with a verification link you can send to anyone.' },
    bigCertBtn: { ar: 'اعمل الشهادة الكبيرة', en: 'Make the certificate' },
    bigCertNeedName: { ar: 'اكتب اسمك الأول.', en: 'Type your name first.' },
    bigCertOnCard: { ar: 'شهادة إتمام مسار تعليم الأمان', en: 'Security Learning Path — Certificate of Completion' },
    bigCertLine: { ar: 'أكمل الست مراحل واجتاز الاختبار النهائي الشامل', en: 'Completed all six stages and passed the final exam' },
    bigCertScore: { ar: 'النتيجة النهائية {n} من ٢٠', en: 'Final score {n} of 20' },
    bigCertCodeLabel: { ar: 'كود التحقق', en: 'Verification code' },
    bigVerifyOpen: { ar: 'افتح صفحة التحقق', en: 'Open the verification page' },
    bigVerifyCopy: { ar: 'انسخ رابط التحقق', en: 'Copy the verification link' },
    bigVerifyCopied: { ar: 'رابط التحقق اتنسخ', en: 'Verification link copied' }
  };
  function t(k, rep) {
    var s = (L[k] && (L[k][lang] || L[k].ar)) || '';
    if (rep) Object.keys(rep).forEach(function (r) { s = s.replace('{' + r + '}', rep[r]); });
    return s;
  }
  function catLabel(c) { return t('cat' + c.charAt(0).toUpperCase() + c.slice(1)); }

  /* ===== حفظ نتائج الاختبارات ===== */
  function readScores() {
    try {
      var raw = JSON.parse(localStorage.getItem(QUIZ_KEY) || '{}');
      return raw && typeof raw === 'object' ? raw : {};
    } catch (e) { return {}; }
  }
  function saveScore(id, n) {
    var s = readScores(); s[id] = Math.max(s[id] || 0, n);
    try { localStorage.setItem(QUIZ_KEY, JSON.stringify(s)); } catch (e) {}
  }
  function markDone(id) {
    var done = readDone();
    if (done.indexOf(id) < 0) { done.push(id); saveDone(done); }
  }

  /* ===== بناء الاختبارات ===== */
  var quizState = {};
  STAGES.forEach(function (id) {
    quizState[id] = { answers: {}, submitted: false, score: 0 };
  });

  function buildQuizzes() {
    STAGES.forEach(function (id) {
      var stage = document.getElementById(id);
      if (!stage || !QUIZ[id]) return;
      var box = document.createElement('div');
      box.className = 'quiz';
      box.id = 'quiz-' + id;
      box.innerHTML = '<div class="quiz-head"><h3 class="quiz-title"></h3><span class="quiz-badge"></span></div>' +
        '<p class="quiz-intro"></p>' +
        '<div class="quiz-body"></div>' +
        '<div class="quiz-actions"><button type="button" class="quiz-submit"></button></div>' +
        '<div class="quiz-result" role="status"></div>';
      stage.appendChild(box);
      box.querySelector('.quiz-submit').addEventListener('click', function () { gradeQuiz(id); });
    });
  }

  function renderQuizzes() {
    STAGES.forEach(function (id) {
      var box = document.getElementById('quiz-' + id);
      if (!box) return;
      var qs = QUIZ[id] || [];
      var st = quizState[id];
      var passed = readDone().indexOf(id) >= 0;
      box.querySelector('.quiz-title').textContent = t('quizTitle');
      box.querySelector('.quiz-intro').textContent = t('quizIntro');
      var badge = box.querySelector('.quiz-badge');
      badge.textContent = passed ? t('quizDone') : t('quizTodo');
      badge.className = 'quiz-badge' + (passed ? ' ok' : '');
      var body = box.querySelector('.quiz-body');
      body.innerHTML = '';
      qs.forEach(function (q, qi) {
        var wrap = document.createElement('div');
        wrap.className = 'q';
        var h = document.createElement('p');
        h.className = 'q-text';
        h.textContent = digits(qi + 1) + '. ' + q.q[lang];
        wrap.appendChild(h);
        var opts = document.createElement('div');
        opts.className = 'q-opts';
        q.o.forEach(function (o, oi) {
          var lab = document.createElement('label');
          lab.className = 'q-opt';
          var input = document.createElement('input');
          input.type = 'radio';
          input.name = id + '-q' + qi;
          input.value = oi;
          input.checked = st.answers[qi] === oi;
          input.addEventListener('change', function () { st.answers[qi] = oi; });
          var span = document.createElement('span');
          span.textContent = o[lang];
          lab.appendChild(input);
          lab.appendChild(span);
          opts.appendChild(lab);
        });
        wrap.appendChild(opts);
        body.appendChild(wrap);
      });
      var sub = box.querySelector('.quiz-submit');
      sub.textContent = t('quizSubmit');
      sub.hidden = passed;
      box.querySelector('.quiz-result').textContent = '';
      box.classList.toggle('passed', passed);
    });
  }

  function gradeQuiz(id) {
    var qs = QUIZ[id] || [];
    var st = quizState[id];
    var answered = Object.keys(st.answers).length;
    var res = document.getElementById('quiz-' + id).querySelector('.quiz-result');
    if (answered < qs.length) { res.className = 'quiz-result warn'; res.textContent = t('pickFirst'); return; }
    var PASS = Math.ceil(qs.length * 0.8);
    var score = 0;
    var wrong = [];
    qs.forEach(function (q, qi) {
      if (st.answers[qi] === q.c) score++;
      else wrong.push(qi);
    });
    st.score = score;
    st.submitted = true;
    saveScore(id, score);
    var box = document.getElementById('quiz-' + id);
    if (score >= PASS) {
      markDone(id);
      res.className = 'quiz-result ok';
      res.textContent = t('quizPass');
      box.classList.add('passed');
      box.querySelector('.quiz-submit').hidden = true;
      var bd = box.querySelector('.quiz-badge');
      bd.textContent = t('quizDone'); bd.className = 'quiz-badge ok';
      refreshAll();
    } else {
      res.className = 'quiz-result bad';
      var html = '<p>' + t('quizFail', { n: digits(score) }) + '</p>' +
        '<button type="button" class="quiz-retry">' + t('quizRetry') + '</button><ul class="wrong">';
      wrong.forEach(function (qi) {
        var q = qs[qi];
        var ai = st.answers[qi];
        html += '<li><p class="w-q">' + digits(qi + 1) + '. ' + q.q[lang] + '</p>';
        if (ai != null) {
          html += '<p class="w-line w-bad">✗ ' + t('yourPick') + ' <b>' + q.o[ai][lang] + '</b>';
          if (q.x && q.x[ai]) html += '<br><span class="w-why">' + t('whyWrong') + ' ' + q.x[ai][lang] + '</span>';
          html += '</p>';
        }
        html += '<p class="w-line w-ok">✓ ' + t('correct') + ' <b>' + q.o[q.c][lang] + '</b>';
        if (q.e) html += '<br><span class="w-why">' + t('whyRight') + ' ' + q.e[lang] + '</span>';
        html += '</p></li>';
      });
      html += '</ul>';
      res.innerHTML = html;
      res.querySelector('.quiz-retry').addEventListener('click', function () {
        st.answers = {}; st.submitted = false;
        renderQuizzes();
        document.getElementById('quiz-' + id).scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  }

  /* ===== القفل ===== */
  function applyLocks() {
    var done = readDone();
    STAGES.forEach(function (id, i) {
      var stage = document.getElementById(id);
      if (!stage) return;
      var locked = i > 0 && done.indexOf(STAGES[i - 1]) < 0;
      stage.classList.toggle('locked', locked);
      var note = stage.querySelector('.stage-lock');
      if (locked) {
        if (!note) {
          note = document.createElement('div');
          note.className = 'stage-lock';
          var cols = stage.querySelector('.cols');
          if (cols) stage.insertBefore(note, cols); else stage.appendChild(note);
        }
        note.innerHTML = '<span>' + t('locked') + '</span><button type="button" class="lock-go">' + t('goPrev') + '</button>';
        var go = note.querySelector('.lock-go');
        if (go && !go.dataset.bound) {
          go.dataset.bound = '1';
          go.addEventListener('click', function () {
            var prev = document.getElementById('quiz-' + STAGES[i - 1]);
            if (prev) prev.scrollIntoView({ behavior: 'smooth', block: 'start' });
          });
        }
      } else if (note) { note.remove(); }
      var quiz = document.getElementById('quiz-' + id);
      if (quiz) quiz.classList.toggle('quiz-locked', locked);
    });
  }

  /* ===== الشهادة ===== */
  function certStageText() {
    var n = readDone().length;
    return n >= 6 ? t('certReady') : t('certLock', { n: digits(n), m: digits(6 - n) });
  }
  function refreshCert() {
    var lock = document.getElementById('certLock');
    if (lock) lock.textContent = certStageText();
    var btn = document.getElementById('certBtn');
    var name = document.getElementById('certName');
    var ready = readDone().length >= 6;
    if (btn) btn.disabled = !ready;
    if (name) name.disabled = !ready;
  }
  function drawCert(name) {
    var cv = document.getElementById('certCanvas');
    if (!cv) return;
    var g = cv.getContext('2d');
    var W = cv.width, H = cv.height;
    var bg = g.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, '#12030a'); bg.addColorStop(.5, '#0a0307'); bg.addColorStop(1, '#1a040c');
    g.fillStyle = bg; g.fillRect(0, 0, W, H);
    var glow = g.createRadialGradient(W / 2, -120, 40, W / 2, -120, 720);
    glow.addColorStop(0, 'rgba(255,43,77,.42)'); glow.addColorStop(1, 'rgba(255,43,77,0)');
    g.fillStyle = glow; g.fillRect(0, 0, W, H);
    g.strokeStyle = 'rgba(255,43,77,.55)'; g.lineWidth = 3;
    g.strokeRect(34, 34, W - 68, H - 68);
    g.strokeStyle = 'rgba(255,107,131,.28)'; g.lineWidth = 1;
    g.strokeRect(48, 48, W - 96, H - 96);
    g.textAlign = 'center'; g.direction = 'rtl';
    g.fillStyle = '#ff8fa1'; g.font = '600 30px Cairo, Tahoma, sans-serif';
    g.fillText(lang === 'en' ? 'Mohab El Joker' : 'مهاب الجوكࢪ', W / 2, 132);
    g.fillStyle = '#fff'; g.font = '700 54px Cairo, Tahoma, sans-serif';
    g.fillText(t('certTitleOnCard'), W / 2, 226);
    g.fillStyle = 'rgba(255,255,255,.55)'; g.font = '400 24px Cairo, Tahoma, sans-serif';
    g.fillText(t('certLine'), W / 2, 288);
    g.fillStyle = '#ffe3e8';
    var nSize = 76;
    do { g.font = '700 ' + nSize + 'px Cairo, Tahoma, sans-serif'; nSize -= 4; }
    while (g.measureText(name).width > W - 260 && nSize > 30);
    g.fillText(name, W / 2, 430);
    g.strokeStyle = 'rgba(255,43,77,.45)'; g.lineWidth = 2;
    g.beginPath(); g.moveTo(W / 2 - 300, 470); g.lineTo(W / 2 + 300, 470); g.stroke();
    g.fillStyle = 'rgba(255,255,255,.72)'; g.font = '400 26px Cairo, Tahoma, sans-serif';
    g.fillText(t('certAwarded') + ' ' + new Date().toLocaleDateString(lang === 'en' ? 'en-GB' : 'ar-EG'), W / 2, 528);
    var stagesAr = ['أساسيات الشبكة', 'لينكس والأوامر', 'أمن الويب', 'تدريب قانوني', 'تحمي نفسك', 'تقرير الضعف'];
    var stagesEn = ['Networking', 'Linux', 'Web security', 'Legal practice', 'Protect yourself', 'Report'];
    var names = lang === 'en' ? stagesEn : stagesAr;
    g.font = '600 20px Cairo, Tahoma, sans-serif';
    names.forEach(function (nm, i) {
      var x = W / 2 + (2.5 - i) * 168;
      g.fillStyle = 'rgba(53,224,138,.14)';
      g.beginPath(); g.arc(x, 612, 44, 0, Math.PI * 2); g.fill();
      g.strokeStyle = 'rgba(53,224,138,.55)'; g.lineWidth = 2; g.stroke();
      g.fillStyle = '#a8f5c9';
      g.fillText(digits(i + 1), x, 621);
      g.fillStyle = 'rgba(255,255,255,.6)'; g.font = '400 18px Cairo, Tahoma, sans-serif';
      g.fillText(nm, x, 684);
      g.font = '600 20px Cairo, Tahoma, sans-serif';
    });
    g.fillStyle = 'rgba(255,255,255,.4)'; g.font = '400 18px Cairo, Tahoma, sans-serif';
    g.fillText('mhab19742-web.github.io/mohab-tools-bot/learn', W / 2, H - 58);
  }
  function wireCert() {
    var btn = document.getElementById('certBtn');
    var input = document.getElementById('certName');
    if (!btn || !input) return;
    try { input.value = localStorage.getItem(CERT_KEY) || ''; } catch (e) {}
    btn.addEventListener('click', function () {
      var name = (input.value || '').trim();
      if (!name) { say(t('certNeedName')); input.focus(); return; }
      try { localStorage.setItem(CERT_KEY, name); } catch (e) {}
      drawCert(name);
      var wrap = document.getElementById('certWrap');
      wrap.hidden = false;
      var dl = document.getElementById('certDownload');
      dl.href = document.getElementById('certCanvas').toDataURL('image/png');
      wrap.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  /* ===== القاموس ===== */
  var glossCat = 'all';
  var glossQuery = '';
  function renderGloss() {
    var list = document.getElementById('glossList');
    if (!list) return;
    var cats = ['all', 'basics', 'accounts', 'net', 'attacks', 'protect'];
    var chips = document.getElementById('glossCats');
    chips.innerHTML = '';
    cats.forEach(function (c) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'chip' + (glossCat === c ? ' on' : '');
      b.textContent = c === 'all' ? t('glossAll') : catLabel(c);
      b.addEventListener('click', function () { glossCat = c; renderGloss(); });
      chips.appendChild(b);
    });
    var q = glossQuery.trim().toLowerCase();
    var shown = GLO.filter(function (g) {
      if (glossCat !== 'all' && g.cat !== glossCat) return false;
      if (!q) return true;
      return (g.t + ' ' + g.ar + ' ' + g.d.ar + ' ' + g.d.en).toLowerCase().indexOf(q) >= 0;
    });
    var head = document.getElementById('glossTitle');
    if (head) head.textContent = t('glossTitle');
    var lead = document.getElementById('glossLead');
    if (lead) lead.textContent = t('glossLead');
    var si = document.getElementById('glossSearch');
    if (si) si.placeholder = t('glossSearchPh');
    document.getElementById('glossCount').textContent = t('glossCount', { n: digits(shown.length) });
    list.innerHTML = '';
    if (!shown.length) {
      var p = document.createElement('p');
      p.className = 'gloss-empty';
      p.textContent = t('glossNone');
      list.appendChild(p);
      return;
    }
    shown.forEach(function (g) {
      var item = document.createElement('div');
      item.className = 'gloss-item';
      item.innerHTML = '<div class="gloss-top"><b class="gloss-en" dir="ltr"></b><span class="gloss-ar"></span><span class="gloss-cat"></span></div><p class="gloss-def"></p>';
      item.querySelector('.gloss-en').textContent = g.t;
      item.querySelector('.gloss-ar').textContent = g.ar;
      item.querySelector('.gloss-cat').textContent = catLabel(g.cat);
      item.querySelector('.gloss-def').textContent = g.d[lang] || g.d.ar;
      list.appendChild(item);
    });
  }
  function wireGloss() {
    var si = document.getElementById('glossSearch');
    if (!si) return;
    si.addEventListener('input', function () { glossQuery = si.value || ''; renderGloss(); });
  }

  /* ===== السيناريو العملي لكل مرحلة ===== */
  function renderScenarios() {
    var data = window.LEARN_SCENARIO || {};
    STAGES.forEach(function (id) {
      var stage = document.getElementById(id);
      if (!stage || !data[id]) return;
      var box = stage.querySelector('.scenario');
      if (!box) {
        box = document.createElement('div');
        box.className = 'scenario';
        var law = stage.querySelector('.law');
        if (law) stage.insertBefore(box, law); else stage.appendChild(box);
      }
      box.innerHTML = '';
      var head = document.createElement('div');
      head.className = 'sc-head';
      var tag = document.createElement('span');
      tag.className = 'sc-tag';
      tag.textContent = t('scenarioTitle');
      var title = document.createElement('b');
      title.className = 'sc-title';
      title.textContent = data[id].t[lang] || data[id].t.ar;
      head.appendChild(tag); head.appendChild(title);
      box.appendChild(head);
      var ol = document.createElement('ol');
      ol.className = 'sc-steps';
      data[id].steps.forEach(function (st) {
        var li = document.createElement('li');
        li.textContent = st[lang] || st.ar;
        ol.appendChild(li);
      });
      box.appendChild(ol);
      var why = document.createElement('p');
      why.className = 'sc-why';
      var wl = document.createElement('b');
      wl.textContent = t('scenarioWhy');
      why.appendChild(wl);
      why.appendChild(document.createTextNode(' ' + (data[id].why[lang] || data[id].why.ar)));
      box.appendChild(why);
    });
  }

  /* ===== بطاقات المراجعة قبل الاختبار ===== */
  function renderReview() {
    var data = window.LEARN_REVIEW || {};
    STAGES.forEach(function (id) {
      var stage = document.getElementById(id);
      if (!stage || !data[id]) return;
      var box = stage.querySelector('.review');
      if (!box) {
        box = document.createElement('div');
        box.className = 'review';
        var quiz = document.getElementById('quiz-' + id);
        if (quiz) stage.insertBefore(box, quiz); else stage.appendChild(box);
      }
      box.innerHTML = '';
      var head = document.createElement('div');
      head.className = 'rev-head';
      var h = document.createElement('b');
      h.className = 'rev-title';
      h.textContent = t('reviewTitle');
      var hint = document.createElement('span');
      hint.className = 'rev-hint';
      hint.textContent = t('reviewHint');
      head.appendChild(h); head.appendChild(hint);
      box.appendChild(head);
      var grid = document.createElement('div');
      grid.className = 'rev-grid';
      data[id].forEach(function (c) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'rev-card';
        btn.setAttribute('aria-pressed', 'false');
        var f = document.createElement('span');
        f.className = 'rev-f';
        f.textContent = c.f[lang] || c.f.ar;
        var b = document.createElement('span');
        b.className = 'rev-b';
        b.textContent = c.b[lang] || c.b.ar;
        btn.appendChild(f); btn.appendChild(b);
        btn.addEventListener('click', function () {
          var on = btn.classList.toggle('flip');
          btn.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
        grid.appendChild(btn);
      });
      box.appendChild(grid);
    });
  }

  /* ===== أزرار القناة والروم تحت كل مرحلة ===== */
  function renderJoin() {
    STAGES.forEach(function (id) {
      var stage = document.getElementById(id);
      if (!stage) return;
      var row = stage.querySelector('.join');
      if (!row) { row = document.createElement('div'); row.className = 'join'; stage.appendChild(row); }
      row.innerHTML = '';
      var ch = document.createElement('a');
      ch.className = 'join-btn tg';
      ch.href = CHANNEL_URL;
      ch.target = '_blank';
      ch.rel = 'noopener noreferrer';
      ch.textContent = t('joinChannel');
      row.appendChild(ch);
      if (ROOM_URL) {
        var rm = document.createElement('a');
        rm.className = 'join-btn room';
        rm.href = ROOM_URL;
        rm.target = '_blank';
        rm.rel = 'noopener noreferrer';
        rm.textContent = t('joinRoom');
        row.appendChild(rm);
      } else {
        var soon = document.createElement('span');
        soon.className = 'join-btn room soon';
        soon.setAttribute('aria-disabled', 'true');
        soon.textContent = t('joinRoomSoon');
        row.appendChild(soon);
      }
    });
  }

  /* ===== أكواد التقدم والشهادة ===== */
  function b64urlFromBytes(bytes) {
    var bin = '';
    for (var i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  function bytesFromB64url(s) {
    var b = s.replace(/-/g, '+').replace(/_/g, '/');
    while (b.length % 4) b += '=';
    var bin = atob(b);
    var out = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }
  function encodeCode(obj) {
    var bytes = new TextEncoder().encode(JSON.stringify(obj));
    var p = b64urlFromBytes(bytes);
    return 'MJ1.' + p + '.' + checksum(p);
  }
  function decodeCode(text) {
    var m = /^MJ1\.([A-Za-z0-9_-]+)\.([a-z0-9]+)$/.exec((text || '').trim());
    if (!m) return null;
    var p = m[1];
    if (checksum(p) !== m[2]) return null;
    try { return JSON.parse(new TextDecoder().decode(bytesFromB64url(p))); } catch (e) { return null; }
  }
  function checksum(str) {
    var h = 5381;
    for (var i = 0; i < str.length; i++) h = ((h * 33) ^ str.charCodeAt(i)) >>> 0;
    return h.toString(36).slice(0, 5);
  }
  function shortId(code) {
    var a = 0, b = 5381;
    for (var i = 0; i < code.length; i++) {
      a = ((a * 31) + code.charCodeAt(i)) >>> 0;
      b = ((b * 33) ^ code.charCodeAt(i)) >>> 0;
    }
    var pad = function (h) { var s = h.toString(16).toUpperCase(); while (s.length < 4) s = '0' + s; return s.slice(-4); };
    return pad(a) + '-' + pad(b);
  }

  function progressPayload() {
    var f = readFinal();
    var name = '';
    try { name = localStorage.getItem(CERT_KEY) || ''; } catch (e) {}
    var bigName = '';
    try { bigName = localStorage.getItem(BIGCERT_KEY) || ''; } catch (e) {}
    return { v: 1, k: 'p', d: readDone(), q: readScores(), f: f.passed ? 1 : 0, fs: f.score || 0, n: name, bn: bigName };
  }
  function refreshCode() {
    var out = document.getElementById('codeOut');
    if (!out) return;
    var note = document.getElementById('codeNote');
    if (!readDone().length) {
      out.value = '';
      if (note && !note.dataset.keep) note.textContent = t('restoreEmpty');
      return;
    }
    out.value = encodeCode(progressPayload());
    if (note && !note.dataset.keep) note.textContent = '';
  }
  function applyCode(text) {
    var note = document.getElementById('codeNote');
    var data = decodeCode(text);
    if (!data || data.k !== 'p') {
      if (note) { note.dataset.keep = '1'; note.className = 'restore-note bad'; note.textContent = t('restoreBad'); }
      return;
    }
    var done = Array.isArray(data.d) ? data.d.filter(function (s) { return STAGES.indexOf(s) >= 0; }) : [];
    saveDone(done);
    try { localStorage.setItem(QUIZ_KEY, JSON.stringify(data.q && typeof data.q === 'object' ? data.q : {})); } catch (e) {}
    try {
      localStorage.setItem(FINAL_KEY, JSON.stringify({ passed: !!data.f, score: data.fs || 0 }));
      if (data.n) localStorage.setItem(CERT_KEY, data.n);
      if (data.bn) localStorage.setItem(BIGCERT_KEY, data.bn);
    } catch (e) {}
    STAGES.forEach(function (id) { quizState[id] = { answers: {}, submitted: false, score: 0 }; });
    finalState = { answers: {}, submitted: false, score: 0 };
    var nameInput = document.getElementById('certName');
    if (nameInput && data.n) nameInput.value = data.n;
    if (note) { note.dataset.keep = '1'; note.className = 'restore-note ok'; note.textContent = t('restoreOk'); }
    renderDynamic();
    say(t('restoreOk'));
  }
  function wireRestore() {
    var copy = document.getElementById('codeCopy');
    var out = document.getElementById('codeOut');
    var apply = document.getElementById('codeApply');
    var input = document.getElementById('codeIn');
    if (copy && out) {
      copy.addEventListener('click', function () {
        if (!out.value) { say(t('restoreEmpty')); return; }
        copyText(out.value, t('codeCopied'));
      });
    }
    if (apply && input) {
      apply.addEventListener('click', function () {
        var v = (input.value || '').trim();
        if (!v) { input.focus(); return; }
        applyCode(v);
      });
      input.addEventListener('keydown', function (e) { if (e.key === 'Enter') apply.click(); });
    }
  }
  function copyText(txt, okMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(function () { say(okMsg); }, function () { say(t('selectManual')); });
    } else { say(t('selectManual')); }
  }

  /* ===== الاختبار النهائي الشامل ===== */
  var finalState = { answers: {}, submitted: false, score: 0 };
  function readFinal() {
    try {
      var r = JSON.parse(localStorage.getItem(FINAL_KEY) || '{}');
      return r && typeof r === 'object' ? r : {};
    } catch (e) { return {}; }
  }
  function finalPassed() { return !!readFinal().passed; }
  function saveFinal(o) { try { localStorage.setItem(FINAL_KEY, JSON.stringify(o)); } catch (e) {} }

  function finalWrongHtml(qs, wrong) {
    var html = '<ul class="wrong">';
    wrong.forEach(function (qi) {
      var q = qs[qi];
      var ai = finalState.answers[qi];
      html += '<li><p class="w-q">' + digits(qi + 1) + '. ' + q.q[lang] + '</p>';
      if (ai != null) {
        html += '<p class="w-line w-bad">✗ ' + t('yourPick') + ' <b>' + q.o[ai][lang] + '</b>';
        if (q.x && q.x[ai]) html += '<br><span class="w-why">' + t('whyWrong') + ' ' + q.x[ai][lang] + '</span>';
        html += '</p>';
      }
      html += '<p class="w-line w-ok">✓ ' + t('correct') + ' <b>' + q.o[q.c][lang] + '</b>';
      if (q.e) html += '<br><span class="w-why">' + t('whyRight') + ' ' + q.e[lang] + '</span>';
      html += '</p></li>';
    });
    return html + '</ul>';
  }

  function renderFinal() {
    var box = document.getElementById('finalQuiz');
    if (!box) return;
    var qs = window.LEARN_FINAL || [];
    var done = readDone().length >= STAGES.length;
    var passed = finalPassed();
    var lock = document.getElementById('finalLock');
    if (lock) {
      lock.textContent = done ? t('finalReady') : t('finalLock', { n: digits(readDone().length) });
      lock.className = 'final-lock' + (done ? ' ok' : '');
    }
    box.querySelector('.quiz-title').textContent = t('finalTitle');
    box.querySelector('.quiz-intro').textContent = t('finalIntro');
    var badge = box.querySelector('.quiz-badge');
    badge.textContent = passed ? t('finalDone') : t('finalTodo');
    badge.className = 'quiz-badge' + (passed ? ' ok' : '');
    var body = box.querySelector('.quiz-body');
    body.innerHTML = '';
    qs.forEach(function (q, qi) {
      var wrap = document.createElement('div');
      wrap.className = 'q';
      var h = document.createElement('p');
      h.className = 'q-text';
      h.textContent = digits(qi + 1) + '. ' + q.q[lang];
      wrap.appendChild(h);
      var opts = document.createElement('div');
      opts.className = 'q-opts';
      q.o.forEach(function (o, oi) {
        var lab = document.createElement('label');
        lab.className = 'q-opt';
        var input = document.createElement('input');
        input.type = 'radio';
        input.name = 'final-q' + qi;
        input.value = oi;
        input.checked = finalState.answers[qi] === oi;
        input.addEventListener('change', function () { finalState.answers[qi] = oi; });
        var span = document.createElement('span');
        span.textContent = o[lang];
        lab.appendChild(input); lab.appendChild(span); opts.appendChild(lab);
      });
      wrap.appendChild(opts);
      body.appendChild(wrap);
    });
    var sub = box.querySelector('.quiz-submit');
    sub.textContent = t('quizSubmit');
    sub.hidden = passed || !done;
    box.classList.toggle('passed', passed);
    box.classList.toggle('quiz-locked', !done);
    var res = box.querySelector('.quiz-result');
    if (!(finalState.submitted && !passed)) { res.className = 'quiz-result'; res.innerHTML = ''; }
    else {
      var wrong = [];
      qs.forEach(function (q, qi) { if (finalState.answers[qi] !== q.c) wrong.push(qi); });
      res.className = 'quiz-result bad';
      res.innerHTML = '<p>' + t('finalFail', { n: digits(finalState.score) }) + '</p>' +
        '<button type="button" class="quiz-retry">' + t('quizRetry') + '</button>' + finalWrongHtml(qs, wrong);
      res.querySelector('.quiz-retry').addEventListener('click', function () {
        finalState.answers = {}; finalState.submitted = false;
        renderFinal();
        document.getElementById('final').scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
    var big = document.getElementById('bigCert');
    if (big) big.hidden = !passed;
  }

  function gradeFinal() {
    var qs = window.LEARN_FINAL || [];
    var box = document.getElementById('finalQuiz');
    var res = box.querySelector('.quiz-result');
    if (Object.keys(finalState.answers).length < qs.length) {
      res.className = 'quiz-result warn';
      res.textContent = t('pickFirst');
      return;
    }
    var PASS = Math.ceil(qs.length * 0.8);
    var score = 0, wrong = [];
    qs.forEach(function (q, qi) {
      if (finalState.answers[qi] === q.c) score++; else wrong.push(qi);
    });
    finalState.score = score;
    finalState.submitted = true;
    var prev = readFinal();
    if (score >= PASS) {
      saveFinal({ passed: true, score: Math.max(score, prev.score || 0) });
      res.className = 'quiz-result ok';
      res.textContent = t('finalPass');
      box.classList.add('passed');
      box.querySelector('.quiz-submit').hidden = true;
      var bd = box.querySelector('.quiz-badge');
      bd.textContent = t('finalDone'); bd.className = 'quiz-badge ok';
      var big = document.getElementById('bigCert');
      if (big) big.hidden = false;
      refreshBigCert();
      refreshCode();
    } else {
      saveFinal({ passed: !!prev.passed, score: prev.score || 0 });
      res.className = 'quiz-result bad';
      res.innerHTML = '<p>' + t('finalFail', { n: digits(score) }) + '</p>' +
        '<button type="button" class="quiz-retry">' + t('quizRetry') + '</button>' + finalWrongHtml(qs, wrong);
      res.querySelector('.quiz-retry').addEventListener('click', function () {
        finalState.answers = {}; finalState.submitted = false;
        renderFinal();
        document.getElementById('final').scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  }

  /* ===== الشهادة الكبيرة ===== */
  function todayISO() {
    var d = new Date();
    var p = function (n) { return (n < 10 ? '0' : '') + n; };
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
  }
  function prettyDate(iso) {
    var parts = (iso || '').split('-');
    if (parts.length !== 3) return iso || '';
    return parts[2] + '/' + parts[1] + '/' + parts[0];
  }
  function readBigSaved() {
    try {
      var r = JSON.parse(localStorage.getItem(BIGCERT_SAVED) || 'null');
      return r && r.c ? r : null;
    } catch (e) { return null; }
  }
  function verifyUrl(code) {
    return location.origin + location.pathname.replace(/index\.html$/, '') + 'verify/#c=' + code;
  }
  function drawBigCert(name, score, dateStr, code) {
    var cv = document.getElementById('bigCanvas');
    if (!cv) return;
    var g = cv.getContext('2d');
    var W = cv.width, H = cv.height;
    var bg = g.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, '#16040c'); bg.addColorStop(.5, '#0a0307'); bg.addColorStop(1, '#1d0510');
    g.fillStyle = bg; g.fillRect(0, 0, W, H);
    var glow = g.createRadialGradient(W / 2, -180, 60, W / 2, -180, 1000);
    glow.addColorStop(0, 'rgba(255,43,77,.45)'); glow.addColorStop(1, 'rgba(255,43,77,0)');
    g.fillStyle = glow; g.fillRect(0, 0, W, H);
    g.strokeStyle = 'rgba(255,43,77,.6)'; g.lineWidth = 4;
    g.strokeRect(40, 40, W - 80, H - 80);
    g.strokeStyle = 'rgba(255,107,131,.3)'; g.lineWidth = 1.5;
    g.strokeRect(58, 58, W - 116, H - 116);
    g.textAlign = 'center';
    g.direction = 'rtl';
    g.fillStyle = '#ff8fa1';
    g.font = '600 34px Cairo, Tahoma, sans-serif';
    g.fillText(lang === 'en' ? 'Mohab El Joker' : 'مهاب الجوكࢪ', W / 2, 146);
    g.fillStyle = '#fff';
    g.font = '700 60px Cairo, Tahoma, sans-serif';
    g.fillText(t('bigCertOnCard'), W / 2, 236);
    g.fillStyle = 'rgba(255,255,255,.6)';
    g.font = '400 26px Cairo, Tahoma, sans-serif';
    g.fillText(t('bigCertLine'), W / 2, 296);
    g.fillStyle = '#ffe3e8';
    var nSize = 96;
    do { g.font = '700 ' + nSize + 'px Cairo, Tahoma, sans-serif'; nSize -= 4; }
    while (g.measureText(name).width > W - 320 && nSize > 34);
    g.fillText(name, W / 2, 424);
    g.strokeStyle = 'rgba(255,43,77,.45)'; g.lineWidth = 2;
    g.beginPath(); g.moveTo(W / 2 - 380, 468); g.lineTo(W / 2 + 380, 468); g.stroke();
    g.fillStyle = 'rgba(255,255,255,.8)';
    g.font = '600 28px Cairo, Tahoma, sans-serif';
    g.fillText(t('bigCertScore', { n: digits(score) }), W / 2, 524);
    g.fillStyle = 'rgba(255,255,255,.65)';
    g.font = '400 26px Cairo, Tahoma, sans-serif';
    g.fillText(t('certAwarded') + ' ' + prettyDate(dateStr), W / 2, 574);
    var stagesAr = ['أساسيات الشبكة', 'لينكس والأوامر', 'أمن الويب', 'تدريب قانوني', 'تحمي نفسك', 'تقرير الضعف'];
    var stagesEn = ['Networking', 'Linux', 'Web security', 'Legal practice', 'Protect yourself', 'Report'];
    var names = lang === 'en' ? stagesEn : stagesAr;
    names.forEach(function (nm, i) {
      var x = W / 2 + (2.5 - i) * 210;
      g.fillStyle = 'rgba(53,224,138,.13)';
      g.beginPath(); g.arc(x, 680, 50, 0, Math.PI * 2); g.fill();
      g.strokeStyle = 'rgba(53,224,138,.55)'; g.lineWidth = 2; g.stroke();
      g.fillStyle = '#a8f5c9';
      g.font = '600 26px Cairo, Tahoma, sans-serif';
      g.fillText(digits(i + 1), x, 690);
      g.fillStyle = 'rgba(255,255,255,.62)';
      g.font = '400 20px Cairo, Tahoma, sans-serif';
      g.fillText(nm, x, 762);
    });
    g.fillStyle = 'rgba(255,255,255,.5)';
    g.font = '400 22px Cairo, Tahoma, sans-serif';
    g.fillText(t('bigCertCodeLabel') + ': ' + shortId(code), W / 2, 848);
    g.fillStyle = 'rgba(255,255,255,.42)';
    g.font = '400 20px Cairo, Tahoma, sans-serif';
    g.direction = 'ltr';
    g.fillText('mhab19742-web.github.io/mohab-tools-bot/learn/verify', W / 2, 892);
    g.fillStyle = 'rgba(255,255,255,.3)';
    g.font = '400 18px Cairo, Tahoma, sans-serif';
    g.fillText('mohab-tools-bot/learn', W / 2, H - 78);
    var wrap = document.getElementById('bigWrap');
    if (wrap) wrap.hidden = false;
    var dl = document.getElementById('bigDownload');
    if (dl) dl.href = cv.toDataURL('image/png');
    var open = document.getElementById('bigVerifyOpen');
    if (open) open.href = verifyUrl(code);
    var codeEl = document.getElementById('bigCode');
    if (codeEl) codeEl.textContent = t('bigCertCodeLabel') + ': ' + shortId(code) + ' · ' + verifyUrl(code);
  }
  function refreshBigCert() {
    var block = document.getElementById('bigCert');
    if (!block) return;
    var passed = finalPassed();
    block.hidden = !passed;
    var btn = document.getElementById('bigBtn');
    if (btn) btn.textContent = t('bigCertBtn');
    var open = document.getElementById('bigVerifyOpen');
    if (open) open.textContent = t('bigVerifyOpen');
    var cp = document.getElementById('bigCopy');
    if (cp) cp.textContent = t('bigVerifyCopy');
    var nameInput = document.getElementById('bigName');
    if (nameInput && !nameInput.value) {
      try { nameInput.value = localStorage.getItem(BIGCERT_KEY) || ''; } catch (e) {}
    }
    var saved = readBigSaved();
    if (saved && passed) drawBigCert(saved.n, saved.s, saved.d, saved.c);
  }
  function wireBigCert() {
    var btn = document.getElementById('bigBtn');
    var input = document.getElementById('bigName');
    if (!btn || !input) return;
    btn.addEventListener('click', function () {
      var name = (input.value || '').trim();
      if (!name) { say(t('bigCertNeedName')); input.focus(); return; }
      try { localStorage.setItem(BIGCERT_KEY, name); } catch (e) {}
      var f = readFinal();
      var payload = { v: 1, k: 'cert', n: name, d: todayISO(), s: f.score || 0, t: (window.LEARN_FINAL || []).length };
      var code = encodeCode(payload);
      try { localStorage.setItem(BIGCERT_SAVED, JSON.stringify({ n: name, s: payload.s, d: payload.d, c: code })); } catch (e) {}
      drawBigCert(name, payload.s, payload.d, code);
      document.getElementById('bigWrap').scrollIntoView({ behavior: 'smooth', block: 'start' });
      refreshCode();
    });
    var cp = document.getElementById('bigCopy');
    if (cp) {
      cp.addEventListener('click', function () {
        var saved = readBigSaved();
        if (!saved) { say(t('bigCertNeedName')); return; }
        copyText(verifyUrl(saved.c), t('bigVerifyCopied'));
      });
    }
  }

  /* ===== التحديث الكامل ===== */
  function refreshAll() {
    paintProgress();
    applyLocks();
    refreshCert();
    refreshCode();
  }
  function renderDynamic() {
    renderScenarios();
    renderReview();
    renderQuizzes();
    renderFinal();
    renderJoin();
    renderGloss();
    applyLocks();
    refreshCert();
    refreshBigCert();
    refreshCode();
    var navQ = document.getElementById('navQuiz');
    if (navQ) navQ.textContent = t('navQuiz');
    var navG = document.getElementById('navGloss');
    if (navG) navG.textContent = t('navGloss');
    var navC = document.getElementById('navCert');
    if (navC) navC.textContent = t('navCert');
    var navF = document.getElementById('navFinal');
    if (navF) navF.textContent = t('navFinal');
  }

  buildQuizzes();
  wireCert();
  wireGloss();
  wireRestore();
  wireBigCert();
  var finalSubmit = document.querySelector('#finalQuiz .quiz-submit');
  if (finalSubmit) finalSubmit.addEventListener('click', gradeFinal);
  renderDynamic();

  /* ===== service worker ===== */
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('./sw.js').catch(function () {});
    });
  }

  applyLang(lang);
})();
