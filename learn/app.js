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
  pinNote: 'The hacker/ page opens with a 4 digit code, and the code is 2244 (the lock there is decorative).',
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

  /* ===== service worker ===== */
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('./sw.js').catch(function () {});
    });
  }

  applyLang(lang);
})();
