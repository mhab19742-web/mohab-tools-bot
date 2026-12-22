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
  navTermux: 'Termux commands',
  linkTermux: 'Termux commands: 40 commands, explained, with copy buttons',
  linkLinks: 'Links page: Telegram channel, WhatsApp channel and room',
  tmKicker: 'Tools page',
  tmTitle: 'Termux commands',
  tmLead: '40 commands that cover what a beginner actually needs, from the first package update to network and permissions. Every command gets a card and a copy button.',
  tmStN1: '40', tmSt1: 'commands', tmStN2: '6', tmSt2: 'sections', tmSt3: 'one-tap copy',
  tmVideoTitle: 'Walkthrough video',
  tmVideoNote: 'An Arabic walkthrough of installing Termux and the core commands. The video is not mine.',
  tmVideoLink: 'Watch it on YouTube',
  tmWarn: 'These commands are for your own device, or one you are allowed to use. Any network or account that is not yours, without written permission, is a crime, not a test.',
  tmOutro: 'These are the basics. Then continue up the security path; every command here is explained in Arabic and English.',
  footLinks: 'All links',
  updated: 'Last update: 22 December 2026',
  installBtn: 'Install page',
  navInvite: 'Invite code', navAbout: 'About the path',
  vidH: 'Explainer video', vidFrom: 'Arabic explainer from', vidOpen: 'Video not loading? Open it on YouTube',
  achTitle: 'Achievement file (PDF)', achLead: 'One file with your certificates, badges and progress - download it in one tap, print it, or send it to anyone.',
  achBtn: 'Download achievement file (PDF)', achNote: 'The file is built on your device; nothing leaves the browser.',
  inviteTitle: 'Invite code', inviteLead: 'When you finish all ten stages you get your own code. Send it to friends and the link will show you invited them.',
  inviteCopy: 'Copy code', inviteShare: 'Share invite',
  indep: 'This page is independent, under the name Mohab El Joker, and has no relation to any company or platform mentioned above. All links go to well known learning sites, and the whole path is learning and defense: no attacking tools and no exploit code.'
};
Object.assign(EN, {
  tagline: 'Security learning path · 10 stages from zero',
  heroLead: 'Ten stages in order, from how a request travels from your browser to the server, to packet analysis, cryptography, permissions and responding to an incident. All free, and all practice is on devices you own or on dedicated training platforms.',
  stN1: '10',
  stN3: '30+',
  navBadges: 'Badges',
  navReview: 'Mistake review',
  s7t: 'Packet analysis: what actually travels on the network',
  s7why: 'Everything on a network travels as small packets. Once you see them, diagnosis stops being guesswork.',
  s7l1: 'How TCP opens a connection: SYN, then SYN-ACK, then ACK, and how UDP just sends.',
  s7l2: 'Ports and services: 22 for SSH, 53 for DNS, 80 for HTTP, 443 for HTTPS.',
  s7l3: 'Capturing and filtering in Wireshark: ip.addr, tcp.port, dns and http.',
  s7l4: 'The difference between a DNS lookup, the start of TCP and the start of TLS in real traffic.',
  s7l5: 'What stays visible in encrypted traffic: addresses, the domain name and data sizes.',
  s7d1: 'Install Wireshark and start a capture on your own network interface.',
  s7d2: 'Open a site while capturing, then filter dns and read the lookups.',
  s7d3: 'Filter tcp.port == 443 and walk the start of the connection step by step.',
  s7d4: 'Save a small capture file and analyse it again a day later.',
  s7r1: 'The official download, free on Windows, Linux and macOS.',
  s7r2: 'Ready capture files to practise on without touching anyone else network.',
  s7r3: 'The official user guide: filters and analysis step by step.',
  s8t: 'The cryptography you use every day',
  s8why: 'HTTPS, WhatsApp and passwords are all cryptography. Once you know the types, you can tell what protects you from what is marketing.',
  s8l1: 'A hash is not encryption: one way only, used for passwords and file verification.',
  s8l2: 'Symmetric encryption (AES): one key locks and unlocks, and it is fast.',
  s8l3: 'Asymmetric encryption (RSA and ECDSA): a public and a private key, and much slower.',
  s8l4: 'How TLS builds a session: the certificate, the domain check, and the session key exchange.',
  s8l5: 'A digital signature proves origin and integrity, not that the key holder means well.',
  s8d1: 'Run sha256sum on a file, change one byte, and watch the hash change.',
  s8d2: 'Encrypt a file yourself with gpg or age, decrypt it, and compare.',
  s8d3: 'Open any site certificate in the browser and read the CA and the expiry date.',
  s8d4: 'Read the MDN TLS page and link it to what you saw in Wireshark in the previous stage.',
  s8r1: 'TLS explained: the certificate, the session and common errors.',
  s8r2: 'Free crypto challenges ordered from easy to hard.',
  s8r3: 'The official GnuPG manual for encrypting files and messages.',
  s9t: 'Identity and permissions',
  s9why: 'Most breaches are not broken encryption, they are an account with too much permission or a stolen session.',
  s9l1: 'The difference between authentication (who you are) and authorization (what you may do).',
  s9l2: 'Sessions and cookies: HttpOnly, Secure and SameSite, and why XSS steals sessions.',
  s9l3: 'OAuth and SSO: what exactly you hand the app, and how to read the scope before you agree.',
  s9l4: 'Least privilege and RBAC: every account gets only what it needs.',
  s9l5: 'Secret management: a key in code or on GitHub is a leaked key.',
  s9d1: 'Open DevTools, read a site cookies, and look for HttpOnly and Secure.',
  s9d2: 'Review the apps connected to your account and remove what you no longer use.',
  s9d3: 'Create an access token, use it with curl, then revoke it and try again.',
  s9d4: 'Read the OWASP authentication chapter and make a five-point checklist for your accounts.',
  s9r1: 'Common authentication mistakes and the fix for each.',
  s9r2: 'The official explanation: roles, scopes, and how it differs from SSO.',
  s9r3: 'A standard for reviewing account, session and permission security.',
  s10t: 'Monitoring, logs and response',
  s10why: 'In real work what makes the difference is finding the trace and understanding it fast, not only preventing.',
  s10l1: 'What is logged where: the server log, the sign-in log and the network log.',
  s10l2: 'How to read a log line: time, source, event and result.',
  s10l3: 'Suspicious signs: repeated failed sign-ins, an odd domain, a sudden change in volume.',
  s10l4: 'Response steps: contain, eradicate, recover, and learn.',
  s10l5: 'Why synchronised time (NTP) and log integrity are the base of any investigation.',
  s10d1: 'Open your account sign-in history and read the failed attempts and recent devices.',
  s10d2: 'Take a small log file and pull the top 10 IPs with awk, sort and uniq.',
  s10d3: 'Write a one-page response plan for a "my account was taken over" incident.',
  s10d4: 'Run a drill: cut a device off the network, change passwords, turn on 2FA as if it were real.',
  s10r1: 'The incident response guide, from preparation to lessons learned.',
  s10r2: 'A well known knowledge base of attacker tactics that monitoring teams use daily.',
  s10r3: 'What an application should log, and what it should never log.',
  tracksTitle: 'Two specialty branches after the basics',
  tracksLead: 'After the ten stages, pick one direction and stay in it: an ethical hacking branch if you want to find and describe weaknesses, and a personal protection branch if you want to secure yourself, your family and your devices.',
  tr1t: 'Ethical hacking branch',
  tr1d: 'You learn to test with permission: find the weakness, confirm it with the least impact, and describe it so someone can fix it. Always on training environments or systems you have written approval for.',
  tr1l1: 'Advanced web security: access control, authentication and business logic, with advanced PortSwigger labs.',
  tr1l2: 'Network testing basics: port and service scanning on a training environment such as Hack The Box.',
  tr1l3: 'A working method: gather information, map the attack surface, confirm, report.',
  tr1l4: 'The tools you will use: Burp, nmap and ffuf, on a training environment only.',
  tr1l5: 'The professional path: an entry certificate such as eJPT, then OSCP for professional work.',
  tr1n: 'Before any real test: a written scope and explicit approval. Without them it is not a test, it is a crime.',
  tr2t: 'Personal protection branch',
  tr2d: 'You secure yourself, your family and your devices, and you learn the defensive basics every security team looks for. This branch starts at home.',
  tr2l1: 'Account security: a password manager, 2FA, and reviewing open devices and sessions.',
  tr2l2: 'Device security: updates, disk encryption, screen lock and app permissions.',
  tr2l3: 'Privacy: sharing less data, app settings, and understanding what a VPN does and does not do.',
  tr2l4: 'Phishing: how to verify before you click, and how to teach your family the same.',
  tr2l5: 'Defence: a 3-2-1 backup, alerts, and a clear plan for when something happens.',
  tr2n: 'Nothing is perfectly secure, but there is a big difference between preparing and waiting for it to happen.',
  badgesTitle: 'Achievement badges',
  badgesLead: 'Badges collect on your profile and appear on the full path certificate, and you can share them in the channel.',
  badgeShareBtn: 'Share your badges in the channel',
  badgeNote: 'Badges live in this browser and travel with your progress code.',
  errTitle: 'Mistake review',
  errLead: 'Every question you got wrong is collected here, and you redo them until the list is empty.'
});

(function () {
  /* ===== إعدادات ===== */
  const CHANNEL_URL = 'https://t.me/mohab_jokr';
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
  const EN_META = 'An Arabic security learning path in 10 stages: networking, Linux, web security, legal practice, protecting yourself, writing a vulnerability report, packet analysis, cryptography, identity, and incident response. Free, no signup.';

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
    if (typeof stopSpeak === 'function') stopSpeak();
    if (typeof renderDynamic === 'function') renderDynamic();
    if (window.TERMUX_NATIVE && typeof window.TERMUX_NATIVE.setLang === 'function') window.TERMUX_NATIVE.setLang(lang);
  }

  /* ===== التقدّم ===== */
  const STAGES = (window.LEARN_STAGES && window.LEARN_STAGES.length) ? window.LEARN_STAGES.slice() : ['s1', 's2', 's3', 's4', 's5', 's6'];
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
    if (text) text.textContent = lang === 'en' ? done.length + ' of ' + STAGES.length : digits(done.length) + ' من ' + digits(STAGES.length);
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
  window.learnSay = say;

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
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferred = e;
  });
  function installHint() {
    var ios = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    if (ios) {
      say(lang === 'en' ? 'On iPhone: Share button, then Add to Home Screen' : 'على الآيفون: زرار المشاركة، وبعدها «إضافة إلى الشاشة الرئيسية»');
    } else {
      say(lang === 'en' ? 'From the browser menu choose Install app / Add to Home screen' : 'من قائمة المتصفح اختار «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية»');
    }
  }
  Array.prototype.slice.call(document.querySelectorAll('#installBtn, #installBtn2')).forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (deferred) {
        deferred.prompt();
        deferred = null;
      } else {
        installHint();
      }
    });
  });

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
    certLead: { ar: 'لما تخلص العشر مراحل، اكتب اسمك وهنعمل لك شهادة بتاريخ النهاردة تنزّلها صورة.', en: 'Once all ten stages are complete, type your name to get a dated certificate you can download as an image.' },
    certLock: { ar: 'كمّلت {n} من {t} مراحل. فاضل {m} والشهادة بتتفتح.', en: 'You completed {n} of {t} stages. {m} to go before the certificate opens.' },
    certReady: { ar: 'كل المراحل خلصت ✓ اكتب اسمك واعمل الشهادة.', en: 'All stages complete. Type your name and make the certificate.' },
    certNamePh: { ar: 'اسمك زي ما تحب يظهر', en: 'Your name as you want it shown' },
    certBtn: { ar: 'اعمل الشهادة', en: 'Make the certificate' },
    certDownload: { ar: 'نزّل الشهادة', en: 'Download certificate' },
    certNeedName: { ar: 'اكتب اسمك الأول.', en: 'Type your name first.' },
    certTitleOnCard: { ar: 'شهادة إتمام', en: 'Certificate of completion' },
    certLine: { ar: 'أكمل مسار تعليم الأمان — ١٠ مراحل', en: 'Completed the Security Learning Path, all 10 stages' },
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
    navBadges: { ar: 'البادجات', en: 'Badges' },
    navReview: { ar: 'مراجعة الأخطاء', en: 'Mistake review' },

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

    finalTitle: { ar: 'الاختبار النهائي الشامل', en: 'Final exam, all ten stages' },
    finalLead: { ar: '٢٠ سؤال من العشر مراحل مع بعض. جاوب ١٦ صح عشان تفتح شهادة المسار الكاملة، ولو غلطت هيظهرلك الصح وليه صح وإجابتك وليه غلط.', en: '20 questions from all ten stages together. Get 16 right to open the full path certificate; every wrong answer shows the right one with the reason.' },
    finalIntro: { ar: '٢٠ سؤال، والنجاح ١٦. خد وقتك.', en: '20 questions, 16 to pass. Take your time.' },
    finalLock: { ar: 'الاختبار بيتفتح بعد ما تخلص العشر مراحل. كمّلت {n} من {t} لحد دلوقتي.', en: 'The exam opens after all ten stages are done. You have finished {n} of {t} so far.' },
    finalReady: { ar: 'العشر مراحل خلصت ✓ الاختبار مفتوح.', en: 'All ten stages done. The exam is open.' },
    finalPass: { ar: 'نجحت في الاختبار النهائي ✓ شهادة المسار الكاملة اتفتحت تحت.', en: 'You passed the final exam. The full path certificate is open below.' },
    finalFail: { ar: 'جاوبت {n} من ٢٠، ومحتاج ١٦. شوف الغلط تحت وجرب تاني.', en: 'You scored {n} of 20 and need 16. See what went wrong below and try again.' },
    finalDone: { ar: 'نجحت ✓', en: 'Passed' },
    finalTodo: { ar: 'لسه ما نجحتش', en: 'Not passed yet' },

    bigCertTitle: { ar: 'شهادة المسار الكاملة', en: 'Full path certificate' },
    bigCertLead: { ar: 'نجحت في الاختبار النهائي. اكتب اسمك، وهنطلعلك شهادة كبيرة بتاريخ النهاردة ومعاها رابط تحقق تقدر تبعته لأي حد يتأكد منه.', en: 'You passed the final exam. Type your name for a large dated certificate with a verification link you can send to anyone.' },
    bigCertBtn: { ar: 'اعمل الشهادة الكبيرة', en: 'Make the certificate' },
    bigCertNeedName: { ar: 'اكتب اسمك الأول.', en: 'Type your name first.' },
    bigCertOnCard: { ar: 'شهادة إتمام مسار تعليم الأمان', en: 'Security Learning Path — Certificate of Completion' },
    bigCertLine: { ar: 'أكمل العشر مراحل واجتاز الاختبار النهائي الشامل', en: 'Completed all ten stages and passed the final exam' },
    bigCertScore: { ar: 'النتيجة النهائية {n} من ٢٠', en: 'Final score {n} of 20' },
    bigCertCodeLabel: { ar: 'كود التحقق', en: 'Verification code' },
    bigVerifyOpen: { ar: 'افتح صفحة التحقق', en: 'Open the verification page' },
    bigVerifyCopy: { ar: 'انسخ رابط التحقق', en: 'Copy the verification link' },
    bigVerifyCopied: { ar: 'رابط التحقق اتنسخ', en: 'Verification link copied' }
  };

  Object.assign(L, {
    timeLabel: { ar: 'الوقت', en: 'Time' },
    bestLabel: { ar: 'أسرع وقت', en: 'Best' },
    rankLabel: { ar: 'ترتيبك', en: 'Your rank' },
    stageCertTitle: { ar: 'شهادة المرحلة', en: 'Stage certificate' },
    stageCertLead: { ar: 'خلصت المرحلة دي. اكتب اسمك وهتطلعلك شهادة للمرحلة بتاريخ النهاردة، لوحدها غير شهادة المسار الكاملة.', en: 'You finished this stage. Type your name for a dated certificate for this stage alone, separate from the full path certificate.' },
    stageCertBtn: { ar: 'اعمل شهادة المرحلة', en: 'Make the stage certificate' },
    stageCertNeedName: { ar: 'اكتب اسمك الأول.', en: 'Type your name first.' },
    stageCertOnCard: { ar: 'شهادة إتمام مرحلة', en: 'Stage completion certificate' },
    stageCertLine: { ar: 'أكمل مرحلة «{s}» من مسار تعليم الأمان', en: 'Completed the stage "{s}" of the Security Learning Path' },
    stageCertScore: { ar: 'نتيجة الاختبار {n} من ١٠', en: 'Quiz score {n} of 10' },
    stageCertTime: { ar: 'وقت الاختبار {t}', en: 'Quiz time {t}' },
    audioBtn: { ar: 'اسمع الدرس', en: 'Listen to the lesson' },
    audioStop: { ar: 'وقف الصوت', en: 'Stop audio' },
    audioReading: { ar: 'بيقرا الدرس...', en: 'Reading the lesson...' },
    audioNoVoice: { ar: 'مفيش صوت عربي على الجهاز ده، فمش هينفع يقرا. جرّب من كروم أو نزّل صوت عربي من إعدادات النظام.', en: 'This device has no Arabic voice, so it cannot read. Try Chrome or install an Arabic voice in your system settings.' },
    audioUnsupported: { ar: 'المتصفح ده مش بيدعم القراءة الصوتية.', en: 'This browser does not support speech.' },
    badgeEarned: { ar: 'اتكسبت', en: 'Earned' },
    badgeLocked: { ar: 'لسه', en: 'Locked' },
    badgeShareText: { ar: 'خلصت {n} من {t} مراحل في مسار تعليم الأمان — مهاب الجوكر', en: 'I finished {n} of {t} stages in the Security Learning Path by Mohab El Joker' },

    inviteLocked: { ar: 'الكود بيفتح لما تخلص العشر مراحل — إنت خلصت {n} من {t}.', en: 'The code unlocks when you finish all ten stages - you are at {n} of {t}.' },
    inviteReady: { ar: 'ده كودك — ابعته لأصحابك أو شارك اللينك.', en: 'This is your code - send it to friends or share the link.' },
    inviteCopied: { ar: 'الكود اتنسخ ✓', en: 'Code copied' },
    inviteShareText: { ar: 'أنا خلصت مسار تعليم الأمان بتاع مهاب الجوكر — ابدأ من هنا: {u}', en: 'I finished the Security Learning Path by Mohab El Joker - start here: {u}' },
    inviteShareCopied: { ar: 'لينك الدعوة اتنسخ ✓ ابعته لأصحابك', en: 'Invite link copied - send it to your friends' },
    inviteSomebody: { ar: 'صاحبك', en: 'a friend' },
    inviteBannerPre: { ar: 'دعوة من', en: 'An invite from' },
    inviteBannerPost: { ar: '— يلا نبدأ المسار من أوله.', en: '- let us start the path from the beginning.' },
    inviteBannerClose: { ar: 'تمام', en: 'OK' },
    achLocked: { ar: 'ابدأ أول مرحلة عشان الملف يتفتح.', en: 'Finish your first stage to unlock the file.' },
    achReady: { ar: 'جاهز: {n} من {t} مراحل، و{b} بادجة. الملف بيطلع شهادات المراحل اللي خلصتها + الشهادة الكاملة لو نجحت في الاختبار النهائي.', en: 'Ready: {n} of {t} stages, {b} badges. The file includes the stages you finished plus the full certificate if you passed the final exam.' },
    achBuilding: { ar: 'بجهّز الملف…', en: 'Building the file...' },
    achDone: { ar: 'الملف نزل ✓ ({p} صفحة)', en: 'File downloaded ({p} pages)' },
    achFail: { ar: 'الملف مش اتعمل. جرّب تاني، ولو فضل مش شغال قوللي.', en: 'The file could not be built. Try again, and tell me if it keeps failing.' },
    achNeedOne: { ar: 'خلص مرحلة واحدة على الأقل الأول.', en: 'Finish at least one stage first.' },
    badgeShareCopied: { ar: 'نص المشاركة اتنسخ — الصقه في القناة', en: 'Share text copied. Paste it in the channel.' },
    errEmpty: { ar: 'مفيش أخطاء مسجلة. أي سؤال تغلط فيه بيتجمع هنا تلقائيًا.', en: 'No mistakes recorded. Any question you get wrong collects here automatically.' },
    errCount: { ar: '{n} سؤال مستني مراجعة', en: '{n} questions waiting for review' },
    errStart: { ar: 'ابدأ مراجعة الأخطاء', en: 'Start the mistake review' },
    errDone: { ar: 'خلصت مراجعة الأخطاء ✓', en: 'Mistake review cleared' },
    errStill: { ar: 'لسه {n} سؤال غلط. شوف الشرح تحت وجرب تاني.', en: '{n} still wrong. Read the explanation below and try again.' },
    errCleared: { ar: 'كل الأخطاء اتراجعت ✓', en: 'All mistakes cleared' },
    errFrom: { ar: 'من مرحلة', en: 'From stage' },
    errFinal: { ar: 'الاختبار النهائي', en: 'Final exam' }
  });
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
          input.addEventListener('change', function () { st.answers[qi] = oi; tickOn(id); });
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
      ensureTimer(id);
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
    var secs = stopTimer(id);
    if (secs > 0) saveTime(id, secs);
    var tries = readTries();
    tries[id] = (tries[id] || 0) + 1;
    writeJSON(TRIES_KEY, tries);
    saveScore(id, score);
    var box = document.getElementById('quiz-' + id);
    if (score >= PASS) {
      markDone(id);
      if ((tries[id] || 1) === 1) {
        var ft = readFirst();
        if (ft.indexOf(id) < 0) { ft.push(id); writeJSON(FIRST_KEY, ft); }
      }
      res.className = 'quiz-result ok';
      var passTxt = t('quizPass');
      if (secs > 0) passTxt += ' · ' + t('timeLabel') + ' ' + fmtTime(secs);
      var rk = rankOf(bestTime(id));
      if (rk) passTxt += ' · ' + t('rankLabel') + ' ' + (lang === 'en' ? rk.en : rk.ar);
      res.textContent = passTxt;
      box.classList.add('passed');
      box.querySelector('.quiz-submit').hidden = true;
      var bd = box.querySelector('.quiz-badge');
      bd.textContent = t('quizDone'); bd.className = 'quiz-badge ok';
      refreshAll();
      renderStageCerts();
      renderBadges();
      renderErrors();
    } else {
      wrong.forEach(function (qi) { addWrong(id, qi); });
      renderErrors();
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
        resetTimer(id);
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
    return n >= STAGES.length ? t('certReady') : t('certLock', { n: digits(n), m: digits(STAGES.length - n), t: digits(STAGES.length) });
  }
  function refreshCert() {
    var lock = document.getElementById('certLock');
    if (lock) lock.textContent = certStageText();
    var btn = document.getElementById('certBtn');
    var name = document.getElementById('certName');
    var ready = readDone().length >= STAGES.length;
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
    var names = stageNames();
    names.forEach(function (nm, i) {
      var row = i < 5 ? 0 : 1;
      var col = i % 5;
      var x = W / 2 + (col - 2) * 196;
      var y = 588 + row * 98;
      g.fillStyle = 'rgba(53,224,138,.14)';
      g.beginPath(); g.arc(x, y, 29, 0, Math.PI * 2); g.fill();
      g.strokeStyle = 'rgba(53,224,138,.55)'; g.lineWidth = 2; g.stroke();
      g.fillStyle = '#a8f5c9';
      g.font = '600 20px Cairo, Tahoma, sans-serif';
      g.fillText(digits(i + 1), x, y + 7);
      g.fillStyle = 'rgba(255,255,255,.6)';
      g.font = '400 16px Cairo, Tahoma, sans-serif';
      g.fillText(nm[lang] || nm.ar, x, y + 50);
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
    return {
      v: 1, k: 'p', d: readDone(), q: readScores(), f: f.passed ? 1 : 0, fs: f.score || 0, n: name, bn: bigName,
      tm: readTimes(), wr: readWrong(), ft: readFirst(), rv: readJSON(REVIEW_OK_KEY, false) ? 1 : 0
    };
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
    if (data.tm && typeof data.tm === 'object') writeJSON(TIME_KEY, data.tm);
    if (Array.isArray(data.wr)) writeJSON(WRONG_KEY, data.wr);
    if (Array.isArray(data.ft)) writeJSON(FIRST_KEY, data.ft);
    writeJSON(REVIEW_OK_KEY, !!data.rv);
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
        input.addEventListener('change', function () { finalState.answers[qi] = oi; tickOn('final'); });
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
        resetTimer('final');
        renderFinal();
        document.getElementById('final').scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
    var big = document.getElementById('bigCert');
    if (big) big.hidden = !passed;
    ensureTimer('final');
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
    var fsecs = stopTimer('final');
    if (fsecs > 0) saveTime('final', fsecs);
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
      renderBadges();
    } else {
      wrong.forEach(function (qi) { addWrong('final', qi); });
      renderErrors();
      saveFinal({ passed: !!prev.passed, score: prev.score || 0 });
      renderBadges();
      renderErrors();
      res.className = 'quiz-result bad';
      res.innerHTML = '<p>' + t('finalFail', { n: digits(score) }) + '</p>' +
        '<button type="button" class="quiz-retry">' + t('quizRetry') + '</button>' + finalWrongHtml(qs, wrong);
      res.querySelector('.quiz-retry').addEventListener('click', function () {
        finalState.answers = {}; finalState.submitted = false;
        resetTimer('final');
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
    var names = stageNames();
    names.forEach(function (nm, i) {
      var x = W / 2 + (i - 4.5) * 152;
      g.fillStyle = 'rgba(53,224,138,.13)';
      g.beginPath(); g.arc(x, 662, 36, 0, Math.PI * 2); g.fill();
      g.strokeStyle = 'rgba(53,224,138,.55)'; g.lineWidth = 2; g.stroke();
      g.fillStyle = '#a8f5c9';
      g.font = '600 22px Cairo, Tahoma, sans-serif';
      g.fillText(digits(i + 1), x, 670);
      g.fillStyle = 'rgba(255,255,255,.62)';
      g.font = '400 17px Cairo, Tahoma, sans-serif';
      g.fillText(nm[lang] || nm.ar, x, 724);
    });
    drawBadgesOnCert(g, W, 790);
    g.fillStyle = 'rgba(255,255,255,.5)';
    g.font = '400 22px Cairo, Tahoma, sans-serif';
    g.fillText(t('bigCertCodeLabel') + ': ' + shortId(code), W / 2, 892);
    g.fillStyle = 'rgba(255,255,255,.42)';
    g.font = '400 20px Cairo, Tahoma, sans-serif';
    g.direction = 'ltr';
    g.fillText('mhab19742-web.github.io/mohab-tools-bot/learn/verify', W / 2, 936);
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
    paintProgress();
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
    renderAudio();
    renderStageCerts();
    renderBadges();
    renderErrors();
    wireBadgeShare();
    refreshInvite();
    refreshAchievement();
    STAGES.forEach(function (id) { ensureTimer(id); });
    ensureTimer('final');
  }

  /* ===== الوقت والترتيب ===== */
  var TIME_KEY = 'learn-times';
  var TRIES_KEY = 'learn-tries';
  var FIRST_KEY = 'learn-first';
  var WRONG_KEY = 'learn-wrong';
  var REVIEW_OK_KEY = 'learn-review-done';
  var timerState = {};

  function readJSON(key, def) {
    try { var r = JSON.parse(localStorage.getItem(key) || 'null'); return r == null ? def : r; } catch (e) { return def; }
  }
  function writeJSON(key, val) { try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {} }
  function stageNames() {
    var arr = window.LEARN_STAGE_NAMES || [];
    return arr.length ? arr : [{ ar: 'مرحلة', en: 'Stage' }];
  }
  function fmtTime(sec) {
    sec = Math.max(0, Math.round(sec || 0));
    var m = Math.floor(sec / 60), s = sec % 60;
    return digits(m + ':' + (s < 10 ? '0' : '') + s);
  }
  function readTimes() { var r = readJSON(TIME_KEY, {}); return r && typeof r === 'object' ? r : {}; }
  function bestTime(id) { var v = readTimes()[id]; return typeof v === 'number' ? v : null; }
  function saveTime(id, sec) {
    var all = readTimes();
    if (!(typeof all[id] === 'number' && all[id] <= sec)) { all[id] = sec; writeJSON(TIME_KEY, all); }
  }
  function rankOf(sec) {
    if (sec == null) return null;
    if (sec <= 120) return { ar: 'ذهبي', en: 'Gold' };
    if (sec <= 240) return { ar: 'فضي', en: 'Silver' };
    return { ar: 'برونزي', en: 'Bronze' };
  }
  function readTries() { var r = readJSON(TRIES_KEY, {}); return r && typeof r === 'object' ? r : {}; }
  function readFirst() { var r = readJSON(FIRST_KEY, []); return Array.isArray(r) ? r : []; }
  function readWrong() { var r = readJSON(WRONG_KEY, []); return Array.isArray(r) ? r : []; }
  function addWrong(stage, idx) {
    var w = readWrong();
    var has = w.some(function (x) { return x && x.s === stage && x.i === idx; });
    if (!has) { w.push({ s: stage, i: idx }); writeJSON(WRONG_KEY, w); }
  }
  function removeWrong(stage, idx) {
    writeJSON(WRONG_KEY, readWrong().filter(function (x) { return !(x && x.s === stage && x.i === idx); }));
  }

  function quizBox(id) {
    return document.getElementById('quiz-' + id) || (id === 'final' ? document.getElementById('finalQuiz') : null);
  }
  function timerFor(id) {
    if (!timerState[id]) timerState[id] = { start: 0, elapsed: 0, tick: null, done: false };
    return timerState[id];
  }
  function paintTimer(id) {
    var box = quizBox(id);
    if (!box) return;
    var el = box.querySelector('.quiz-time');
    if (!el) return;
    var st = timerFor(id);
    var secs = st.done ? st.elapsed : (st.start ? (Date.now() - st.start) / 1000 : st.elapsed);
    var txt = t('timeLabel') + ' ' + fmtTime(secs);
    var bt = bestTime(id);
    if (bt != null) {
      txt += ' · ' + t('bestLabel') + ' ' + fmtTime(bt);
      var rk = rankOf(bt);
      if (rk) txt += ' · ' + t('rankLabel') + ' ' + (lang === 'en' ? rk.en : rk.ar);
    }
    el.textContent = txt;
  }
  function ensureTimer(id) {
    var box = quizBox(id);
    if (!box) return;
    var head = box.querySelector('.quiz-head');
    if (!head) return;
    if (!head.querySelector('.quiz-time')) {
      var sp = document.createElement('span');
      sp.className = 'quiz-time';
      head.appendChild(sp);
    }
    paintTimer(id);
  }
  function tickOn(id) {
    var st = timerFor(id);
    if (st.start || st.done) return;
    st.start = Date.now();
    if (st.tick) clearInterval(st.tick);
    st.tick = setInterval(function () { paintTimer(id); }, 1000);
    paintTimer(id);
  }
  function stopTimer(id) {
    var st = timerFor(id);
    if (st.tick) { clearInterval(st.tick); st.tick = null; }
    if (st.start) { st.elapsed = (Date.now() - st.start) / 1000; st.start = 0; }
    st.done = true;
    paintTimer(id);
    return Math.round(st.elapsed || 0);
  }
  function resetTimer(id) {
    var st = timerFor(id);
    if (st.tick) clearInterval(st.tick);
    timerState[id] = { start: 0, elapsed: 0, tick: null, done: false };
    paintTimer(id);
  }

  /* ===== شهادة المرحلة ===== */
  function renderStageCerts() {
    STAGES.forEach(function (id, i) {
      var stage = document.getElementById(id);
      if (!stage) return;
      var box = document.getElementById('stagecert-' + id);
      var passed = readDone().indexOf(id) >= 0;
      if (!passed) { if (box) box.remove(); return; }
      var sig = lang + '|' + String(readScores()[id] || 0) + '|' + String(bestTime(id));
      if (!box) {
        box = document.createElement('div');
        box.className = 'stage-cert';
        box.id = 'stagecert-' + id;
        stage.appendChild(box);
      }
      if (box.dataset.sig === sig) return;
      box.dataset.sig = sig;
      box.innerHTML = '<div class="sc-head2"><b>' + t('stageCertTitle') + '</b></div>' +
        '<p class="sc-lead">' + t('stageCertLead') + '</p>' +
        '<div class="cert-form"><input class="cert-input sc-name" type="text" maxlength="40" autocomplete="off"><button class="cert-btn sc-btn" type="button">' + t('stageCertBtn') + '</button></div>' +
        '<div class="cert-wrap sc-wrap" hidden><canvas width="1000" height="700" aria-label="certificate"></canvas><a class="cert-dl sc-dl" download="mohab-stage-certificate.png">' + t('certDownload') + '</a><p class="bigcert-code sc-code"></p></div>';
      var input = box.querySelector('.sc-name');
      input.placeholder = t('certNamePh');
      try { input.value = localStorage.getItem(CERT_KEY) || ''; } catch (e) {}
      box.querySelector('.sc-btn').addEventListener('click', function () {
        var name = (input.value || '').trim();
        if (!name) { say(t('stageCertNeedName')); input.focus(); return; }
        try { localStorage.setItem(CERT_KEY, name); } catch (e) {}
        drawStageCert(id, i, name);
      });
    });
  }

  function drawStageCert(id, idx, name) {
    var box = document.getElementById('stagecert-' + id);
    if (!box) return;
    var cv = box.querySelector('canvas');
    if (!cv || !cv.getContext) return;
    var g = cv.getContext('2d');
    var W = cv.width, H = cv.height;
    var bg = g.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, '#15040b'); bg.addColorStop(.5, '#0a0307'); bg.addColorStop(1, '#1b0510');
    g.fillStyle = bg; g.fillRect(0, 0, W, H);
    var glow = g.createRadialGradient(W / 2, -140, 40, W / 2, -140, 760);
    glow.addColorStop(0, 'rgba(255,43,77,.42)'); glow.addColorStop(1, 'rgba(255,43,77,0)');
    g.fillStyle = glow; g.fillRect(0, 0, W, H);
    g.strokeStyle = 'rgba(255,43,77,.6)'; g.lineWidth = 3;
    g.strokeRect(30, 30, W - 60, H - 60);
    g.strokeStyle = 'rgba(255,107,131,.28)'; g.lineWidth = 1;
    g.strokeRect(44, 44, W - 88, H - 88);
    g.textAlign = 'center';
    g.direction = 'rtl';
    g.fillStyle = '#ff8fa1'; g.font = '600 24px Cairo, Tahoma, sans-serif';
    g.fillText(lang === 'en' ? 'Mohab El Joker' : 'مهاب الجوكࢪ', W / 2, 108);
    g.fillStyle = '#fff'; g.font = '700 40px Cairo, Tahoma, sans-serif';
    g.fillText(t('stageCertOnCard'), W / 2, 186);
    var nm = stageNames()[idx] || { ar: 'مرحلة', en: 'Stage' };
    var label = (lang === 'en' ? 'Stage ' + (idx + 1) + ': ' : 'مرحلة ' + digits(idx + 1) + ': ') + (nm[lang] || nm.ar);
    g.fillStyle = '#ffe3e8'; g.font = '600 30px Cairo, Tahoma, sans-serif';
    g.fillText(label, W / 2, 250);
    g.strokeStyle = 'rgba(255,43,77,.45)'; g.lineWidth = 2;
    g.beginPath(); g.moveTo(W / 2 - 280, 286); g.lineTo(W / 2 + 280, 286); g.stroke();
    g.fillStyle = 'rgba(255,255,255,.62)'; g.font = '400 20px Cairo, Tahoma, sans-serif';
    g.fillText(t('stageCertLine', { s: nm[lang] || nm.ar }), W / 2, 326);
    g.fillStyle = '#ffe3e8';
    var nSize = 60;
    do { g.font = '700 ' + nSize + 'px Cairo, Tahoma, sans-serif'; nSize -= 3; }
    while (g.measureText(name).width > W - 240 && nSize > 24);
    g.fillText(name, W / 2, 410);
    g.fillStyle = 'rgba(255,255,255,.8)'; g.font = '600 22px Cairo, Tahoma, sans-serif';
    var score = readScores()[id] || 0;
    g.fillText(t('stageCertScore', { n: digits(score) }), W / 2, 462);
    var bt = bestTime(id);
    g.fillStyle = 'rgba(255,255,255,.68)'; g.font = '400 20px Cairo, Tahoma, sans-serif';
    var extra = t('certAwarded') + ' ' + prettyDate(todayISO());
    if (bt != null) {
      extra = t('stageCertTime', { t: fmtTime(bt) }) + ' · ' + extra;
      var rk = rankOf(bt);
      if (rk) extra += ' · ' + t('rankLabel') + ' ' + (lang === 'en' ? rk.en : rk.ar);
    }
    g.fillText(extra, W / 2, 502);
    var payload = { v: 1, k: 'sc', s: id, n: name, d: todayISO(), q: score, t: 10, tm: bt || 0 };
    var code = encodeCode(payload);
    g.fillStyle = 'rgba(255,255,255,.5)'; g.font = '400 20px Cairo, Tahoma, sans-serif';
    g.fillText(t('bigCertCodeLabel') + ': ' + shortId(code), W / 2, 576);
    g.fillStyle = 'rgba(255,255,255,.4)'; g.font = '400 18px Cairo, Tahoma, sans-serif';
    g.direction = 'ltr';
    g.fillText('mhab19742-web.github.io/mohab-tools-bot/learn/verify', W / 2, 612);
    var wrap = box.querySelector('.sc-wrap');
    wrap.hidden = false;
    box.querySelector('.sc-dl').href = cv.toDataURL('image/png');
    box.querySelector('.sc-code').textContent = t('bigCertCodeLabel') + ': ' + shortId(code) + ' · ' + verifyUrl(code);
  }

  /* ===== سماع الدرس ===== */
  var speaking = { id: null };
  var audioEl = null;
  var AUDIO_BASE = './audio/';
  function stopSpeak() {
    if (audioEl) {
      try { audioEl.pause(); } catch (e) {}
      audioEl = null;
    }
    if (window.speechSynthesis) { try { window.speechSynthesis.cancel(); } catch (e) {} }
    document.querySelectorAll('.audio-btn.on').forEach(function (b) {
      b.classList.remove('on');
      b.textContent = t('audioBtn');
    });
    speaking.id = null;
  }
  function stageSpeakText(stage) {
    var parts = [];
    var h = stage.querySelector('.stage-head h2');
    if (h) parts.push(h.textContent.trim());
    var why = stage.querySelector('.why');
    if (why) parts.push(why.textContent.trim());
    stage.querySelectorAll('.cols .col').forEach(function (col) {
      var hh = col.querySelector('h3');
      if (hh) parts.push(hh.textContent.trim());
      col.querySelectorAll('li').forEach(function (li) { parts.push(li.textContent.trim()); });
    });
    return parts.join('. ');
  }
  function markSpeaking(id, btn) {
    speaking.id = id;
    btn.classList.add('on');
    btn.textContent = t('audioStop');
    say(t('audioReading'));
  }
  /* الملف الصوتي الجاهز: لو مش موجود أو المتصفح رفض التشغيل، نرجع لصوت الجهاز */
  function playStageFile(id, btn) {
    var a = new Audio();
    a.preload = 'auto';
    var fell = false;
    function fallback() {
      if (fell) return;
      fell = true;
      if (audioEl === a) { try { a.pause(); } catch (e) {} audioEl = null; }
      if (speaking.id === id) { speaking.id = null; btn.classList.remove('on'); btn.textContent = t('audioBtn'); }
      speakStageDevice(id, btn);
    }
    a.addEventListener('error', fallback);
    a.addEventListener('ended', function () { if (speaking.id === id) stopSpeak(); });
    a.src = AUDIO_BASE + id + '-ar.mp3';
    audioEl = a;
    markSpeaking(id, btn);
    var p = null;
    try { p = a.play(); } catch (e) { fallback(); return; }
    if (p && p.catch) p.catch(function () { fallback(); });
  }
  /* صوت الجهاز: الخطة البديلة لو الملف مش موجود، وللإنجليزي */
  function speakStageDevice(id, btn) {
    if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) { say(t('audioUnsupported')); return; }
    var stage = document.getElementById(id);
    if (!stage) return;
    var want = lang === 'en' ? 'en' : 'ar';
    var voices = [];
    try { voices = window.speechSynthesis.getVoices() || []; } catch (e) { voices = []; }
    var match = voices.filter(function (v) { return String(v.lang || '').toLowerCase().indexOf(want) === 0; });
    if (!match.length) match = voices.filter(function (v) { return String(v.lang || '').toLowerCase().indexOf('ar') === 0; });
    if (!match.length) { say(t('audioNoVoice')); return; }
    var u = new SpeechSynthesisUtterance(stageSpeakText(stage));
    u.lang = match[0].lang || (want === 'en' ? 'en-US' : 'ar-EG');
    u.voice = match[0];
    u.rate = 0.95;
    u.onend = function () { stopSpeak(); };
    u.onerror = function () { stopSpeak(); };
    markSpeaking(id, btn);
    try { window.speechSynthesis.speak(u); } catch (e) { stopSpeak(); }
  }
  function speakStage(id, btn) {
    if (speaking.id === id) { stopSpeak(); return; }
    stopSpeak();
    var stage = document.getElementById(id);
    if (!stage) return;
    if (lang === 'ar' && typeof window.Audio === 'function') { playStageFile(id, btn); return; }
    speakStageDevice(id, btn);
  }
  function renderAudio() {
    STAGES.forEach(function (id) {
      var stage = document.getElementById(id);
      if (!stage) return;
      var head = stage.querySelector('.stage-head > div');
      if (!head) return;
      var btn = head.querySelector('.audio-btn');
      if (!btn) {
        btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'audio-btn';
        (function (sid, b) {
          b.addEventListener('click', function () { speakStage(sid, b); });
        })(id, btn);
        head.appendChild(btn);
      }
      if (speaking.id !== id) btn.textContent = t('audioBtn');
    });
  }

  /* ===== البادجات ===== */
  function badgeDefs() {
    var defs = [];
    var scores = readScores();
    var done = readDone();
    var perfect = Object.keys(scores).some(function (k) { return scores[k] >= 10; });
    defs.push({ id: 'first', icon: '★', ar: 'نجحت من أول مرة', en: 'Passed first try', got: readFirst().length > 0 });
    defs.push({ id: 'perfect', icon: '✸', ar: '١٠ من ١٠', en: '10 of 10', got: perfect });
    defs.push({ id: 'path', icon: '✦', ar: 'خلصت المسار كله', en: 'Whole path done', got: done.length >= STAGES.length });
    defs.push({ id: 'final', icon: '✪', ar: 'نجحت في الاختبار النهائي', en: 'Passed the final exam', got: finalPassed() });
    defs.push({ id: 'review', icon: '✓', ar: 'خلصت مراجعة الأخطاء', en: 'Cleared the error review', got: readJSON(REVIEW_OK_KEY, false) === true });
    var names = stageNames();
    STAGES.forEach(function (id, i) {
      var nm = names[i] || { ar: 'مرحلة', en: 'Stage' };
      defs.push({
        id: 'stg-' + id, icon: digits(i + 1),
        ar: 'مرحلة ' + digits(i + 1) + ': ' + nm.ar,
        en: 'Stage ' + (i + 1) + ': ' + nm.en,
        got: done.indexOf(id) >= 0
      });
    });
    return defs;
  }
  function renderBadges() {
    var grid = document.getElementById('badgeGrid');
    if (!grid) return;
    var defs = badgeDefs();
    grid.innerHTML = '';
    defs.forEach(function (b) {
      var el = document.createElement('div');
      el.className = 'badge-chip' + (b.got ? ' on' : '');
      var ico = document.createElement('span');
      ico.className = 'b-ico';
      ico.textContent = b.icon;
      var txt = document.createElement('span');
      txt.className = 'b-txt';
      txt.textContent = lang === 'en' ? b.en : b.ar;
      var st = document.createElement('span');
      st.className = 'b-state';
      st.textContent = b.got ? t('badgeEarned') : t('badgeLocked');
      el.appendChild(ico); el.appendChild(txt); el.appendChild(st);
      grid.appendChild(el);
    });
  }
  function drawBadgesOnCert(g, W, y) {
    var got = badgeDefs().filter(function (b) { return b.got; });
    if (!got.length) return;
    var special = got.filter(function (b) { return b.id.indexOf('stg-') !== 0; });
    var stages = got.filter(function (b) { return b.id.indexOf('stg-') === 0; });
    var shown = special.concat(stages).slice(0, 9);
    var gap = 128;
    var startX = W / 2 - (shown.length - 1) * gap / 2;
    g.textAlign = 'center';
    shown.forEach(function (b, i) {
      var x = startX + i * gap;
      g.fillStyle = 'rgba(255,43,77,.16)';
      g.beginPath(); g.arc(x, y, 32, 0, Math.PI * 2); g.fill();
      g.strokeStyle = 'rgba(255,107,131,.6)'; g.lineWidth = 2; g.stroke();
      g.fillStyle = '#ffd9df';
      g.font = '600 24px Cairo, Tahoma, sans-serif';
      g.fillText(b.icon, x, y + 8);
    });
  }
  function wireBadgeShare() {
    var btn = document.getElementById('badgeShare');
    if (!btn || btn.dataset.bound) return;
    btn.dataset.bound = '1';
    btn.addEventListener('click', function () {
      var n = readDone().length;
      var txt = t('badgeShareText', { n: digits(n), t: digits(STAGES.length) }) + ' ' + CHANNEL_URL;
      if (navigator.share) {
        navigator.share({ text: txt, url: CHANNEL_URL }).catch(function () {});
      } else if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(function () { say(t('badgeShareCopied')); }, function () { say(t('selectManual')); });
      } else { say(t('selectManual')); }
    });
  }

  /* ===== مراجعة الأخطاء ===== */
  var reviewState = { answers: {} };
  function reviewItems() {
    var out = [];
    readWrong().forEach(function (x) {
      if (!x) return;
      var q = null;
      if (x.s === 'final') q = (window.LEARN_FINAL || [])[x.i];
      else q = (QUIZ[x.s] || [])[x.i];
      if (q) out.push({ s: x.s, i: x.i, q: q });
    });
    return out;
  }
  function errLabel(s) {
    if (s === 'final') return t('errFinal');
    var idx = STAGES.indexOf(s);
    var nm = stageNames()[idx];
    return t('errFrom') + ' ' + digits(idx + 1) + (nm ? ' — ' + (nm[lang] || nm.ar) : '');
  }
  function renderErrors() {
    var box = document.getElementById('errBox');
    var cnt = document.getElementById('errCount');
    if (!box || !cnt) return;
    var items = reviewItems();
    cnt.textContent = items.length ? t('errCount', { n: digits(items.length) }) : '';
    if (!items.length) {
      box.innerHTML = '';
      var p = document.createElement('p');
      p.className = 'err-empty';
      p.textContent = readJSON(REVIEW_OK_KEY, false) === true ? t('errCleared') : t('errEmpty');
      box.appendChild(p);
      return;
    }
    box.innerHTML = '';
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'quiz-submit';
    btn.textContent = t('errStart');
    btn.addEventListener('click', function () { openReview(); });
    box.appendChild(btn);
  }
  function openReview() {
    var box = document.getElementById('errBox');
    var items = reviewItems();
    if (!box || !items.length) return;
    reviewState = { answers: {} };
    box.innerHTML = '';
    var wrap = document.createElement('div');
    wrap.className = 'quiz err-quiz';
    items.forEach(function (it, qi) {
      var q = it.q;
      var div = document.createElement('div');
      div.className = 'q';
      var h = document.createElement('p');
      h.className = 'q-text';
      h.textContent = digits(qi + 1) + '. ' + q.q[lang];
      div.appendChild(h);
      var tag = document.createElement('p');
      tag.className = 'err-tag';
      tag.textContent = errLabel(it.s);
      div.appendChild(tag);
      var opts = document.createElement('div');
      opts.className = 'q-opts';
      q.o.forEach(function (o, oi) {
        var lab = document.createElement('label');
        lab.className = 'q-opt';
        var input = document.createElement('input');
        input.type = 'radio';
        input.name = 'err-q' + qi;
        input.value = oi;
        input.addEventListener('change', function () { reviewState.answers[qi] = oi; });
        var sp = document.createElement('span');
        sp.textContent = o[lang];
        lab.appendChild(input); lab.appendChild(sp); opts.appendChild(lab);
      });
      div.appendChild(opts);
      wrap.appendChild(div);
    });
    var actions = document.createElement('div');
    actions.className = 'quiz-actions';
    var sub = document.createElement('button');
    sub.type = 'button';
    sub.className = 'quiz-submit';
    sub.textContent = t('quizSubmit');
    actions.appendChild(sub);
    wrap.appendChild(actions);
    var res = document.createElement('div');
    res.className = 'quiz-result';
    res.setAttribute('role', 'status');
    wrap.appendChild(res);
    box.appendChild(wrap);
    sub.addEventListener('click', function () { gradeReview(items, res, wrap); });
  }
  function gradeReview(items, res, wrap) {
    if (Object.keys(reviewState.answers).length < items.length) { say(t('pickFirst')); return; }
    var stillWrong = [];
    items.forEach(function (it, qi) {
      if (reviewState.answers[qi] === it.q.c) removeWrong(it.s, it.i);
      else stillWrong.push(qi);
    });
    if (!readWrong().length) writeJSON(REVIEW_OK_KEY, true);
    var html = '';
    if (!stillWrong.length) {
      html = '<p class="err-ok">' + t('errDone') + '</p>';
    } else {
      html = '<p>' + t('errStill', { n: digits(stillWrong.length) }) + '</p><ul class="wrong">';
      stillWrong.forEach(function (qi) {
        var it = items[qi];
        var q = it.q;
        var ai = reviewState.answers[qi];
        html += '<li><p class="w-q">' + q.q[lang] + '</p>';
        html += '<p class="w-line w-bad">✗ ' + t('yourPick') + ' <b>' + q.o[ai][lang] + '</b>';
        if (q.x && q.x[ai]) html += '<br><span class="w-why">' + t('whyWrong') + ' ' + q.x[ai][lang] + '</span>';
        html += '</p>';
        html += '<p class="w-line w-ok">✓ ' + t('correct') + ' <b>' + q.o[q.c][lang] + '</b>';
        if (q.e) html += '<br><span class="w-why">' + t('whyRight') + ' ' + q.e[lang] + '</span>';
        html += '</p></li>';
      });
      html += '</ul>';
    }
    res.className = 'quiz-result ' + (stillWrong.length ? 'bad' : 'ok');
    res.innerHTML = html;
    var remaining = readWrong().length;
    var cnt = document.getElementById('errCount');
    if (cnt) cnt.textContent = remaining ? t('errCount', { n: digits(remaining) }) : '';
    if (stillWrong.length) {
      var again = document.createElement('button');
      again.type = 'button';
      again.className = 'quiz-retry';
      again.textContent = t('quizRetry');
      again.addEventListener('click', function () { openReview(); });
      res.appendChild(again);
    }
    renderBadges();
  }

  buildQuizzes();
  wireCert();
  wireGloss();
  wireRestore();
  wireBigCert();
  wireVideos();
  wireInvite();
  wireInviteBanner();
  wireAchievement();
  var finalSubmit = document.querySelector('#finalQuiz .quiz-submit');
  if (finalSubmit) finalSubmit.addEventListener('click', gradeFinal);
  renderDynamic();


  /* ===== فيديو الشرح لكل مرحلة ===== */
  function wireVideos() {
    var boxes = Array.prototype.slice.call(document.querySelectorAll('.vid'));
    boxes.forEach(function (box) {
      var frame = box.querySelector('.vid-frame');
      if (!frame || frame.dataset.bound) return;
      frame.dataset.bound = '1';
      var id = box.dataset.yt;
      var title = box.dataset.ytTitle || '';
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'vid-play';
      btn.setAttribute('aria-label', (lang === 'en' ? 'Play video: ' : 'شغّل الفيديو: ') + title);
      var ico = document.createElement('span');
      ico.className = 'vid-play-ico';
      ico.setAttribute('aria-hidden', 'true');
      ico.textContent = '▶';
      var cap = document.createElement('span');
      cap.className = 'vid-play-t';
      cap.textContent = title;
      btn.appendChild(ico); btn.appendChild(cap);
      btn.addEventListener('click', function () {
        var f = document.createElement('iframe');
        f.src = 'https://www.youtube-nocookie.com/embed/' + id + '?rel=0&modestbranding=1&playsinline=1&autoplay=1';
        f.title = title;
        f.loading = 'lazy';
        f.allow = 'accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen';
        f.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
        f.setAttribute('allowfullscreen', '');
        frame.innerHTML = '';
        frame.appendChild(f);
      }, { once: true });
      frame.appendChild(btn);
    });
  }

  /* ===== كود الدعوة ===== */
  function learnerName() {
    var n = '';
    try { n = localStorage.getItem(BIGCERT_KEY) || localStorage.getItem(CERT_KEY) || ''; } catch (e) {}
    return n;
  }
  function inviteCode() {
    return encodeCode({ v: 1, k: 'inv', n: learnerName(), d: todayISO(), c: readDone().length });
  }
  function inviteShort() {
    return 'MJ-' + shortId(inviteCode());
  }
  function inviteLink() {
    return location.href.split('#')[0] + '#inv=' + encodeURIComponent(inviteCode());
  }
  function refreshInvite() {
    var lock = document.getElementById('inviteLock');
    var box = document.getElementById('inviteBox');
    var codeEl = document.getElementById('inviteCode');
    if (!lock || !box || !codeEl) return;
    var done = readDone().length;
    if (done < STAGES.length) {
      box.hidden = true;
      lock.className = 'invite-lock';
      lock.textContent = t('inviteLocked', { n: digits(done), t: digits(STAGES.length) });
      return;
    }
    box.hidden = false;
    lock.className = 'invite-lock ok';
    lock.textContent = t('inviteReady');
    codeEl.textContent = inviteShort();
  }
  function wireInvite() {
    var copy = document.getElementById('inviteCopy');
    var share = document.getElementById('inviteShare');
    var note = document.getElementById('inviteNote');
    if (copy && !copy.dataset.bound) {
      copy.dataset.bound = '1';
      copy.addEventListener('click', function () {
        if (readDone().length < STAGES.length) { say(t('inviteLocked', { n: digits(readDone().length), t: digits(STAGES.length) })); return; }
        copyText(inviteShort(), t('inviteCopied'));
        if (note) note.textContent = t('inviteCopied');
      });
    }
    if (share && !share.dataset.bound) {
      share.dataset.bound = '1';
      share.addEventListener('click', function () {
        if (readDone().length < STAGES.length) { say(t('inviteLocked', { n: digits(readDone().length), t: digits(STAGES.length) })); return; }
        var url = inviteLink();
        var text = t('inviteShareText', { u: url });
        if (navigator.share) {
          navigator.share({ text: text, url: url }).catch(function () {});
        } else if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(function () {
            if (note) note.textContent = t('inviteShareCopied');
            say(t('inviteShareCopied'));
          }, function () { say(t('selectManual')); });
        } else { say(t('selectManual')); }
      });
    }
  }
  function wireInviteBanner() {
    var m = /(?:^|[#&])inv=([^&]+)/.exec(location.hash || '');
    if (!m) return;
    var data = null;
    try { data = decodeCode(decodeURIComponent(m[1])); } catch (e) { data = null; }
    if (!data || data.k !== 'inv') return;
    var main = document.querySelector('main');
    if (!main) return;
    var el = document.createElement('div');
    el.className = 'inv-banner';
    el.setAttribute('role', 'status');
    var p = document.createElement('p');
    p.style.margin = '0';
    p.appendChild(document.createTextNode(t('inviteBannerPre') + ' '));
    var b = document.createElement('b');
    b.textContent = data.n ? data.n : t('inviteSomebody');
    p.appendChild(b);
    p.appendChild(document.createTextNode(' ' + t('inviteBannerPost')));
    var close = document.createElement('button');
    close.type = 'button';
    close.textContent = t('inviteBannerClose');
    close.addEventListener('click', function () { el.remove(); });
    el.appendChild(p); el.appendChild(close);
    main.insertBefore(el, main.firstChild);
  }

  /* ===== ملف الإنجاز PDF ===== */
  function achievementData() {
    var names = stageNames();
    var scores = readScores();
    var done = readDone();
    var f = readFinal();
    var name = learnerName();
    var code = encodeCode(progressPayload());
    var badges = badgeDefs().map(function (b) {
      return { icon: b.icon, label: lang === 'en' ? b.en : b.ar, got: !!b.got };
    });
    var stages = STAGES.map(function (id, i) {
      var nm = names[i] || { ar: 'مرحلة', en: 'Stage' };
      var bt = bestTime(id);
      var payload = { v: 1, k: 'sc', s: id, n: name, d: todayISO(), q: scores[id] || 0, t: 10, tm: bt || 0 };
      return {
        id: id,
        num: digits(i + 1),
        name: nm[lang] || nm.ar,
        short: nm[lang] || nm.ar,
        score: digits(scores[id] || 0),
        total: digits(10),
        time: bt != null ? fmtTime(bt) : '',
        shortId: shortId(encodeCode(payload)),
        done: done.indexOf(id) >= 0
      };
    });
    var got = badges.filter(function (b) { return b.got; }).length;
    return {
      name: name || (lang === 'en' ? 'Path student' : 'طالب المسار'),
      date: prettyDate(todayISO()),
      stages: stages,
      stagesDone: done.length,
      stagesTotal: STAGES.length,
      badges: badges,
      badgesGot: got,
      badgesTotal: badges.length,
      finalPassed: !!f.passed,
      finalScore: f.score || 0,
      finalTotal: (window.LEARN_FINAL || []).length,
      code: shortId(code),
      shortId: shortId(code),
      verifyUrl: 'mhab19742-web.github.io/mohab-tools-bot/learn/verify/',
      site: 'mhab19742-web.github.io/mohab-tools-bot/learn',
      stageCertPages: stages.filter(function (s) { return s.done; }),
      filename: 'mohab-achievement.pdf'
    };
  }
  function refreshAchievement() {
    var status = document.getElementById('achStatus');
    var btn = document.getElementById('achBtn');
    if (!status || !btn) return;
    var done = readDone().length;
    if (!done) {
      btn.disabled = true;
      status.className = 'ach-status';
      status.textContent = t('achLocked');
      return;
    }
    btn.disabled = false;
    status.className = 'ach-status';
    status.textContent = t('achReady', {
      n: digits(done), t: digits(STAGES.length),
      b: digits(badgeDefs().filter(function (b) { return b.got; }).length)
    });
  }
  function wireAchievement() {
    var btn = document.getElementById('achBtn');
    if (!btn || btn.dataset.bound) return;
    btn.dataset.bound = '1';
    btn.addEventListener('click', function () {
      var status = document.getElementById('achStatus');
      if (!readDone().length) { say(t('achNeedOne')); return; }
      if (!window.LEARN_ACHIEVEMENT) { say(t('achFail')); return; }
      btn.disabled = true;
      if (status) { status.className = 'ach-status'; status.textContent = t('achBuilding'); }
      setTimeout(function () {
        try {
          var data = achievementData();
          var res = window.LEARN_ACHIEVEMENT.build(data);
          var url = URL.createObjectURL(res.blob);
          var a = document.createElement('a');
          a.href = url;
          a.download = data.filename;
          document.body.appendChild(a);
          a.click();
          a.remove();
          setTimeout(function () { URL.revokeObjectURL(url); }, 20000);
          if (status) { status.className = 'ach-status ok'; status.textContent = t('achDone', { p: digits(res.pages) }); }
        } catch (e) {
          if (status) { status.className = 'ach-status'; status.textContent = t('achFail'); }
        }
        btn.disabled = false;
      }, 60);
    });
  }

  /* ===== service worker ===== */
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).then(function (reg) {
        if (reg && reg.update) reg.update().catch(function () {});
      }).catch(function () {});
    });
  }

  applyLang(lang);
})();
