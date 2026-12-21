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
    navCert: { ar: 'الشهادة', en: 'Certificate' }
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

  /* ===== التحديث الكامل ===== */
  function refreshAll() {
    paintProgress();
    applyLocks();
    refreshCert();
  }
  function renderDynamic() {
    renderQuizzes();
    renderGloss();
    applyLocks();
    refreshCert();
    var navQ = document.getElementById('navQuiz');
    if (navQ) navQ.textContent = t('navQuiz');
    var navG = document.getElementById('navGloss');
    if (navG) navG.textContent = t('navGloss');
    var navC = document.getElementById('navCert');
    if (navC) navC.textContent = t('navCert');
  }

  buildQuizzes();
  wireCert();
  wireGloss();
  renderDynamic();

  /* ===== service worker ===== */
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('./sw.js').catch(function () {});
    });
  }

  applyLang(lang);
})();
