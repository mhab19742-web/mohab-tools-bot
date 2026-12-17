/* ==================== أنمي — منطق التطبيق ==================== */
const PASSCODE = '2026';   // ← الباسورد من هنا
const LS = {
  lang: 'anime:lang', theme: 'anime:theme', fav: 'anime:fav', later: 'anime:later',
  watched: 'anime:watched', unlocked: 'anime:unlocked'
};

const T = {
  ar: {
    lockSub: 'مكتبتك الخاصة — اكتب الباسورد',
    lockWrong: 'الباسورد غلط', lockRight: 'أهلاً بيك 👋',
    devLabel: 'كلم المطور:', devName: 'مهاب جوكر',
    followTitle: 'تابعني', tg: 'قناة تليجرام', waCh: 'قناة واتساب', waGrp: 'جروب واتساب',
    heroTitle: 'مكتبة الأنمي', heroSub: '50 أنمي — بترتيب المشاهدة والتريلر الرسمي',
    search: 'دوّر على أنمي…', navHome: 'الرئيسية', navFav: 'المفضلة', navLater: 'بعدين', navProgress: 'تقدّمي',
    fav: 'المفضلة', later: 'هشوفه بعدين', progress: 'تقدّمي',
    statAnime: 'أنمي', statEps: 'حلقة', statWatched: 'حلقة اتفرجت',
    emptySearch: 'مفيش نتايج — جرّب اسم تاني', emptyFav: 'لسه مضفتش حاجة للمفضلة',
    emptyLater: 'لسه مفيش حاجة في «هشوفه بعدين»', emptyProgress: 'لسه مفتحتش أي حلقة — ابدأ من أي أنمي',
    back: 'رجوع', eps: 'حلقة', seasons: 'المواسم والأجزاء', about: 'عن الأنمي',
    order: 'ترتيب المشاهدة', watch: 'اتفرج رسمي', trailer: 'شوف التريلر', noTrailer: 'التريلر على يوتيوب',
    favAdd: 'ضيف للمفضلة', favDel: 'شيل من المفضلة', laterAdd: 'هشوفه بعدين', laterDel: 'شيل من بعدين',
    epWatched: 'شوفت', epNot: 'شوفت الحلقة', minutes: '≈ 24 دقيقة',
    progressBar: 'اتفرجت {a} من {b}', trailerNote: 'تريلر رسمي من يوتيوب — محتاج نت',
    langBtn: 'EN', total: 'إجمالي', filterAll: 'الكل',
  },
  en: {
    lockSub: 'Your private library — enter the passcode',
    lockWrong: 'Wrong passcode', lockRight: 'Welcome back 👋',
    devLabel: 'Contact dev:', devName: 'Mohab Joker',
    followTitle: 'Follow me', tg: 'Telegram', waCh: 'WhatsApp channel', waGrp: 'WhatsApp group',
    heroTitle: 'Anime Library', heroSub: '50 anime — watch order and official trailers',
    search: 'Search anime…', navHome: 'Home', navFav: 'Favorites', navLater: 'Later', navProgress: 'Progress',
    fav: 'Favorites', later: 'Watch later', progress: 'My progress',
    statAnime: 'anime', statEps: 'episodes', statWatched: 'episodes watched',
    emptySearch: 'No results — try another name', emptyFav: 'Nothing in favorites yet',
    emptyLater: 'Nothing in watch later yet', emptyProgress: 'No episodes marked yet — start with any anime',
    back: 'Back', eps: 'episodes', seasons: 'Seasons & parts', about: 'About',
    order: 'Watch order', watch: 'Watch officially', trailer: 'Watch trailer', noTrailer: 'Trailer on YouTube',
    favAdd: 'Add to favorites', favDel: 'Remove favorite', laterAdd: 'Watch later', laterDel: 'Remove from later',
    epWatched: 'Watched', epNot: 'Mark watched', minutes: '≈ 24 min',
    progressBar: '{a} of {b} watched', trailerNote: 'Official trailer on YouTube — needs internet',
    langBtn: 'ع', total: 'Total', filterAll: 'All',
  }
};

const GENRE_EN = {
  'أكشن':'Action','مغامرة':'Adventure','خيال':'Fantasy','غموض':'Mystery','دراما':'Drama',
  'إثارة نفسية':'Psychological thriller','خارق':'Supernatural','رعب':'Horror','كوميدي':'Comedy',
  'شونين':'Shonen','مدرسي':'School','بطل خارق':'Superhero','ميكا':'Mecha','خيال علمي':'Sci-Fi',
  'جريمة':'Crime','رومانسي':'Romance','موسيقى':'Music','عائلي':'Family','كوميدي أسود':'Dark comedy',
  'سفر بالزمن':'Time travel','تعليمي':'Educational','إيسيكاي':'Isekai','رياضة':'Sports',
  'تاريخي':'Historical','تاريخية':'Historical','ساموراي':'Samurai','جاز':'Jazz','هيب هوب':'Hip-hop',
  'شريحة من الحياة':'Slice of life','نفسي':'Psychological','إثارة':'Thriller','دراما تاريخية':'Historical drama'
};
const gname = (g) => (state.lang === 'ar' ? g : (GENRE_EN[g] || g));

const state = {
  lang: localStorage.getItem(LS.lang) || 'ar',
  theme: localStorage.getItem(LS.theme) || 'dark',
  view: 'home',
  current: null,
  season: 0,
  filter: '',
  query: ''
};

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const t = (k) => (T[state.lang][k] ?? k);
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set(k, v) { localStorage.setItem(k, JSON.stringify(v)); }
};
let favs = store.get(LS.fav, []);
let later = store.get(LS.later, []);
let watched = store.get(LS.watched, {});

const LINKS = {
  tg: 'https://t.me/mohab_jokr',
  waCh: 'https://whatsapp.com/channel/0029VbEN8xv4o7qJ10PGQd02',
  waGrp: 'https://chat.whatsapp.com/HIFB3yyVH3r2IhnDPOG073'
};

function followHTML() {
  return `
    <a class="tg" href="${LINKS.tg}" target="_blank" rel="noopener">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21.9 4.3 18.6 20c-.2 1-.9 1.3-1.7.8l-4.7-3.5-2.3 2.2c-.3.3-.5.5-1 .5l.3-4.8 8.8-8c.4-.3-.1-.5-.6-.2L6.6 13.2 1.9 11.7c-1-.3-1-1 .2-1.5l18.4-7.1c.9-.3 1.6.2 1.4 1.2z"/></svg>
      ${t('tg')}
    </a>
    <a class="wa" href="${LINKS.waCh}" target="_blank" rel="noopener">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 20zm4.5-5.9c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.6.1l-.6.7c-.1.1-.2.2-.4.1a6.5 6.5 0 0 1-3.2-2.8c-.1-.2 0-.3.1-.4l.5-.6c.1-.2.1-.3 0-.5l-.7-1.6c-.1-.3-.3-.3-.5-.3h-.5c-.2 0-.5.1-.7.4-.3.3-.9.9-.9 2s.9 2.2 1 2.4c.1.1 1.7 2.7 4.2 3.7 1.5.6 2.1.7 2.9.6.5-.1 1.4-.6 1.6-1.2.2-.6.2-1.1.1-1.2 0-.1-.1-.2-.3-.2z"/></svg>
      ${t('waCh')}
    </a>
    <a class="wa" href="${LINKS.waGrp}" target="_blank" rel="noopener">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm0-6a2 2 0 1 1 0 4 2 2 0 0 1 0-4zm7.5 6.5a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm0-4a1 1 0 1 1 0 2 1 1 0 0 1 0-2zM9 13c-3.3 0-6 1.8-6 4v3h12v-3c0-2.2-2.7-4-6-4zm4 5H5v-1c0-1.1 1.8-2 4-2s4 .9 4 2v1zm4.5-5c-.6 0-1.2.1-1.7.2 1.1.9 1.7 2 1.7 2.8v3h4v-2.5c0-2-1.8-3.5-4-3.5z"/></svg>
      ${t('waGrp')}
    </a>`;
}

const byId = (id) => ANIME.find((a) => a.id === id);
const title = (a) => (state.lang === 'ar' ? a.ar : a.en);
const subTitle = (a) => (state.lang === 'ar' ? a.en : a.ar);
const initial = (a) => (state.lang === 'ar' ? a.ar.trim()[0] : a.en.trim()[0]);

function watchedKey(a, si) { return a.id + ':' + si; }
function watchedIn(a, si) { return (watched[watchedKey(a, si)] || []).length; }
function totalWatched(a) { return a.seasons.reduce((s, _, i) => s + watchedIn(a, i), 0); }
function pct(a) { const tot = a.seasons.reduce((s, x) => s + x[1], 0); return tot ? Math.round((totalWatched(a) / tot) * 100) : 0; }

/* ==================== اللغة والثيم ==================== */
function applyLang() {
  const ar = state.lang === 'ar';
  document.documentElement.lang = ar ? 'ar' : 'en';
  document.documentElement.dir = ar ? 'rtl' : 'ltr';
  $('#lock-sub').textContent = t('lockSub');
  $('#dev-label').textContent = t('devLabel');
  $('#dev-link').textContent = t('devName');
  $('#hero-title').textContent = t('heroTitle');
  $('#hero-sub').textContent = t('heroSub');
  $('#search').placeholder = t('search');
  $('#nav-home').textContent = t('navHome');
  $('#nav-fav').textContent = t('navFav');
  $('#nav-later').textContent = t('navLater');
  $('#nav-progress').textContent = t('navProgress');
  $('#title-fav').textContent = t('fav');
  $('#title-later').textContent = t('later');
  $('#title-progress').textContent = t('progress');
  $('#btn-lang').textContent = t('langBtn');
  const fh = $('#follow-home');
  if (fh) fh.innerHTML = followHTML();
  $('#grid-empty').textContent = t('emptySearch');
  $('#empty-fav').textContent = t('emptyFav');
  $('#empty-later').textContent = t('emptyLater');
  renderAll();
}

function applyTheme() {
  document.documentElement.dataset.theme = state.theme;
  $('#btn-theme').textContent = state.theme === 'dark' ? '☾' : '☀';
}

/* ==================== الكروت ==================== */
function cardHTML(a) {
  const p = pct(a);
  return `<button class="card" type="button" data-open="${a.id}">
    <div class="cover" style="--c1:${a.c1};--c2:${a.c2}">
      <span class="cover-initial">${initial(a)}</span>
      <div class="cover-body">
        <div class="cover-en">${subTitle(a)}</div>
        <div class="cover-ar">${title(a)}</div>
      </div>
    </div>
    <div class="card-meta">
      <small>${a.y} · ${a.seasons.reduce((s, x) => s + x[1], 0)} ${t('eps')}</small>
      <span class="card-fav ${favs.includes(a.id) ? 'on' : ''}" data-fav="${a.id}">★</span>
    </div>
    <div class="card-bar"><i style="width:${p}%"></i></div>
  </button>`;
}

function renderGrid(el, list, emptyEl) {
  el.innerHTML = list.map(cardHTML).join('');
  if (emptyEl) emptyEl.hidden = list.length > 0;
}

function renderFilters() {
  const genres = [];
  ANIME.forEach((a) => a.genres.forEach((g) => { if (!genres.includes(g)) genres.push(g); }));
  $('#filters').innerHTML = ['', ...genres]
    .map((g) => `<button type="button" data-genre="${g}" class="${state.filter === g ? 'on' : ''}">${g ? gname(g) : t('filterAll')}</button>`)
    .join('');
}

function filtered() {
  const q = state.query.trim().toLowerCase();
  return ANIME.filter((a) => {
    const okG = !state.filter || a.genres.includes(state.filter);
    if (!okG) return false;
    if (!q) return true;
    return (a.ar + ' ' + a.en + ' ' + a.studio + ' ' + a.genres.join(' ')).toLowerCase().includes(q);
  });
}

function renderStats() {
  const eps = ANIME.reduce((s, a) => s + a.seasons.reduce((x, y) => x + y[1], 0), 0);
  const w = ANIME.reduce((s, a) => s + totalWatched(a), 0);
  $('#hero-stats').innerHTML = `
    <div class="stat"><b>${ANIME.length}</b>${t('statAnime')}</div>
    <div class="stat"><b>${eps}</b>${t('statEps')}</div>
    <div class="stat"><b>${w}</b>${t('statWatched')}</div>`;
}

function renderProgressView() {
  const rows = ANIME.filter((a) => totalWatched(a) > 0)
    .sort((a, b) => pct(b) - pct(a))
    .map((a) => {
      const tot = a.seasons.reduce((s, x) => s + x[1], 0);
      return `<div class="progress-row">
        <header><span>${title(a)}</span><small>${t('progressBar').replace('{a}', totalWatched(a)).replace('{b}', tot)}</small></header>
        <div class="bigbar"><i style="width:${pct(a)}%"></i></div>
      </div>`;
    }).join('');
  $('#progress-total').innerHTML = rows ? '' : `<p class="empty">${t('emptyProgress')}</p>`;
  $('#progress-list').innerHTML = rows;
}

function renderAll() {
  renderFilters();
  renderGrid($('#grid'), filtered(), $('#grid-empty'));
  renderGrid($('#grid-fav'), ANIME.filter((a) => favs.includes(a.id)), $('#empty-fav'));
  renderGrid($('#grid-later'), ANIME.filter((a) => later.includes(a.id)), $('#empty-later'));
  renderStats();
  renderProgressView();
  if (state.current) renderDetail(state.current, true);
}

/* ==================== صفحة الأنمي ==================== */
function renderDetail(id, keepSeason) {
  const a = byId(id);
  if (!a) return;
  state.current = id;
  if (!keepSeason) state.season = 0;
  const si = Math.min(state.season, a.seasons.length - 1);
  state.season = si;
  const [sName, sEps] = a.seasons[si];
  const w = watchedIn(a, si);
  const tot = a.seasons.reduce((s, x) => s + x[1], 0);

  const eps = Array.from({ length: sEps }, (_, i) => i + 1).map((n) => {
    const on = (watched[watchedKey(a, si)] || []).includes(n);
    return `<div class="ep">
      <span class="ep-n">${n}</span>
      <div class="ep-main">
        <div class="ep-t">${state.lang === 'ar' ? 'الحلقة' : 'Episode'} ${n}</div>
        <div class="ep-d">${t('minutes')}</div>
      </div>
      <button class="ep-btn ${on ? 'on' : ''}" type="button" data-ep="${n}">${on ? '✓ ' + t('epWatched') : t('epNot')}</button>
    </div>`;
  }).join('');

  const trailerBtn = a.tr
    ? `<button class="btn btn-primary" type="button" data-trailer="${a.id}">▶ ${t('trailer')}</button>`
    : `<a class="btn btn-primary" href="https://www.youtube.com/results?search_query=${encodeURIComponent(a.en + ' official trailer')}" target="_blank" rel="noopener">▶ ${t('noTrailer')}</a>`;

  const platUrl = a.plat === 'netflix'
    ? `https://www.netflix.com/search?q=${encodeURIComponent(a.en)}`
    : `https://www.crunchyroll.com/search?q=${encodeURIComponent(a.en)}`;
  const platName = a.plat === 'netflix' ? 'Netflix' : 'Crunchyroll';

  $('#detail').innerHTML = `
    <div class="detail-hero" style="--c1:${a.c1};--c2:${a.c2}">
      <p class="detail-en">${subTitle(a)}</p>
      <h2 class="detail-ar">${title(a)}</h2>
      <div class="detail-chips">
        <span>${a.y}</span><span>${a.studio}</span><span>${tot} ${t('eps')}</span>
        ${a.genres.map((g) => `<span>${gname(g)}</span>`).join('')}
      </div>
      <div class="detail-actions">
        ${trailerBtn}
        <a class="btn" href="${platUrl}" target="_blank" rel="noopener">${t('watch')} · ${platName}</a>
        <button class="btn" type="button" data-fav="${a.id}">${favs.includes(a.id) ? '★ ' + t('favDel') : '☆ ' + t('favAdd')}</button>
        <button class="btn" type="button" data-later="${a.id}">${later.includes(a.id) ? '✓ ' + t('laterDel') : '⏱ ' + t('laterAdd')}</button>
      </div>
    </div>

    <div class="panel">
      <h3>${t('about')}</h3>
      <p>${state.lang === 'ar' ? a.da : a.de}</p>
      <div class="note"><b>${t('order')}:</b> ${a.order}</div>
      <div class="bigbar"><i style="width:${pct(a)}%"></i></div>
      <p style="font-size:12.5px">${t('progressBar').replace('{a}', totalWatched(a)).replace('{b}', tot)} · ${pct(a)}%</p>
    </div>

    <div class="panel">
      <h3>${t('seasons')}</h3>
      <div class="seasons">
        ${a.seasons.map((s, i) => `<button type="button" data-season="${i}" class="${i === si ? 'on' : ''}">${s[0]} · ${s[1]}</button>`).join('')}
      </div>
      <div class="eps">${eps}</div>
    </div>

    <p class="follow-title">${t('followTitle')}</p>
    <div class="follow">${followHTML()}</div>`;
}

/* ==================== المشغّل ==================== */
function openTrailer(id) {
  const a = byId(id);
  if (!a || !a.tr) return;
  musicAllowed = false;
  pauseMusic();
  $('#modal-frame').innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${a.tr}?autoplay=1&rel=0&modestbranding=1"
    title="${a.en}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
    allowfullscreen></iframe>`;
  $('#modal-note').textContent = t('trailerNote');
  $('#modal').hidden = false;
}
function closeTrailer() {
  $('#modal').hidden = true;
  $('#modal-frame').innerHTML = '';
  musicAllowed = true;
  playMusic();   // تكمّل من نفس المكان اللي وقفت عنده
}

/* ==================== التنقل ==================== */
function showView(name) {
  state.view = name;
  ['home', 'fav', 'later', 'progress', 'detail'].forEach((v) => {
    const el = $('#view-' + v);
    if (el) el.hidden = v !== name;
  });
  $$('.bnav-btn').forEach((b) => b.classList.toggle('is-on', b.dataset.view === name));
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ==================== الموسيقى ==================== */
const MUSIC_VOLUME = 0.35;   // ← مستوى الصوت من هنا
let musicRetryArmed = false;

let musicAllowed = true;   // بيتقفل وقت ما في فيديو/تريلر شغال

function playMusic() {
  const m = $('#bg-music');
  if (!m || !musicAllowed) return;
  if (!m.paused) return;          // شغالة خلاص — منعملهاش restart (عشان متتقصّش)
  m.volume = MUSIC_VOLUME;
  const p = m.play();
  if (p && p.catch) p.catch(() => armMusicRetry());
}

function pauseMusic() {
  const m = $('#bg-music');
  if (m && !m.paused) m.pause();   // بيقف مكانه بالظبط ويكمّل من نفس النقطة
}

// لو المتصفح رفض التشغيل التلقائي: أول لمسة على الشاشة تشغّلها
function armMusicRetry() {
  if (musicRetryArmed) return;
  musicRetryArmed = true;
  const events = ['pointerdown', 'touchstart', 'keydown', 'click'];
  const tryOnce = () => {
    const m = $('#bg-music');
    if (!m) return;
    m.volume = MUSIC_VOLUME;
    m.play().then(() => {
      musicRetryArmed = false;
      events.forEach((ev) => document.removeEventListener(ev, tryOnce, true));
    }).catch(() => {});
  };
  events.forEach((ev) => document.addEventListener(ev, tryOnce, true));
}

/* ==================== القفل ==================== */
let entry = '';
function paintDots() {
  $$('#dots span').forEach((d, i) => d.classList.toggle('on', i < entry.length));
}
function tryUnlock() {
  if (entry === PASSCODE) {
    $('#lock-msg').textContent = t('lockRight');
    sessionStorage.setItem(LS.unlocked, '1');
    $('#lock').classList.add('is-open');
    setTimeout(() => {
      $('#lock').hidden = true; $('#app').hidden = false; startBg();
      playMusic();   // نفس ضغطة فك القفل = user gesture
    }, 420);
  } else {
    $('#lock-msg').textContent = t('lockWrong');
    $('#lock').classList.add('shake');
    setTimeout(() => $('#lock').classList.remove('shake'), 340);
    entry = '';
    paintDots();
  }
}
function bindLock() {
  $('#pad').addEventListener('click', (e) => {
    const b = e.target.closest('[data-k]');
    if (!b) return;
    const k = b.dataset.k;
    if (k === 'del') entry = entry.slice(0, -1);
    else if (k === 'clear') entry = '';
    else if (entry.length < 4) entry += k;
    paintDots();
    $('#lock-msg').textContent = '';
    if (entry.length === 4) setTimeout(tryUnlock, 140);
  });
}

/* ==================== خلفية الفيديو ==================== */
let bgStarted = false;
function startBg() {
  const v = $('#bg-video');
  const poster = $('#bg-poster');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !v) { if (v) v.hidden = true; poster.hidden = false; return; }
  bgStarted = true;
  const p = v.play();
  if (p && p.catch) p.catch(() => { v.hidden = true; poster.hidden = false; });
  document.addEventListener('visibilitychange', () => {
    const m = $('#bg-music');
    if (document.hidden) {
      v.pause();
      if (m) m.pause();
    } else {
      v.play().catch(() => {});
      if (!musicAllowed) return;
      playMusic();
    }
  });
}

/* ==================== ربط الأحداث ==================== */
function bindApp() {
  $('#btn-lang').addEventListener('click', () => {
    state.lang = state.lang === 'ar' ? 'en' : 'ar';
    localStorage.setItem(LS.lang, state.lang);
    applyLang();
  });
  $('#btn-theme').addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem(LS.theme, state.theme);
    applyTheme();
  });
  $('#btn-lock').addEventListener('click', () => {
    sessionStorage.removeItem(LS.unlocked);
    location.reload();
  });
  $('#bnav').addEventListener('click', (e) => {
    const b = e.target.closest('[data-view]');
    if (b) showView(b.dataset.view);
  });
  $('#btn-back').addEventListener('click', () => showView('home'));
  $('#search').addEventListener('input', (e) => {
    state.query = e.target.value;
    renderGrid($('#grid'), filtered(), $('#grid-empty'));
  });
  $('#filters').addEventListener('click', (e) => {
    const b = e.target.closest('[data-genre]');
    if (!b) return;
    state.filter = b.dataset.genre;
    renderFilters();
    renderGrid($('#grid'), filtered(), $('#grid-empty'));
  });
  document.addEventListener('click', (e) => {
    const open = e.target.closest('[data-open]');
    if (open) { renderDetail(open.dataset.open); showView('detail'); return; }

    const fav = e.target.closest('[data-fav]');
    if (fav) {
      e.stopPropagation();
      const id = fav.dataset.fav;
      favs = favs.includes(id) ? favs.filter((x) => x !== id) : [...favs, id];
      store.set(LS.fav, favs);
      renderAll();
      if (state.current) renderDetail(state.current, true);
      return;
    }
    const lt = e.target.closest('[data-later]');
    if (lt) {
      e.stopPropagation();
      const id = lt.dataset.later;
      later = later.includes(id) ? later.filter((x) => x !== id) : [...later, id];
      store.set(LS.later, later);
      renderAll();
      if (state.current) renderDetail(state.current, true);
      return;
    }
    const tr = e.target.closest('[data-trailer]');
    if (tr) { openTrailer(tr.dataset.trailer); return; }

    const se = e.target.closest('[data-season]');
    if (se) { state.season = Number(se.dataset.season); renderDetail(state.current, true); return; }

    const ep = e.target.closest('[data-ep]');
    if (ep && state.current) {
      const a = byId(state.current);
      const k = watchedKey(a, state.season);
      const n = Number(ep.dataset.ep);
      const list = watched[k] || [];
      watched[k] = list.includes(n) ? list.filter((x) => x !== n) : [...list, n].sort((x, y) => x - y);
      store.set(LS.watched, watched);
      renderDetail(state.current, true);
      renderStats();
      renderProgressView();
    }
  });
  $('#modal').addEventListener('click', (e) => {
    // closest عشان لو الضغط وقع على النص/الأيقونة جوه الزرار
    if (e.target.closest('#modal-x') || e.target.id === 'modal') closeTrailer();
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !$('#modal').hidden) closeTrailer(); });
}

/* ==================== بدء ==================== */
function boot() {
  state.theme = localStorage.getItem(LS.theme) || 'dark';
  applyTheme();
  bindLock();
  bindApp();
  applyLang();
  if (sessionStorage.getItem(LS.unlocked) === '1') {
    $('#lock').hidden = true;
    $('#app').hidden = false;
    startBg();
    playMusic();
  }
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
    // أول ما نسخة جديدة تاخد السيطرة، نعمل reload مرة واحدة عشان الواجهة تتحدّث
    let reloaded = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (reloaded) return;
      reloaded = true;
      location.reload();
    });
  }
}
document.addEventListener('DOMContentLoaded', boot);
