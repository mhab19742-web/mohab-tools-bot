/* ==================== منصة مهاب للأنمي ==================== */
const PASSCODE = '2026';
const SITE = 'https://mhab19742-web.github.io/mohab-tools-bot/anime/';
const LS = { lang:'anime:lang', theme:'anime:theme', fav:'anime:fav', later:'anime:later',
             watched:'anime:watched', unlocked:'anime:unlocked', views:'anime:views', last:'anime:last', guest:'anime:guest',
             ratings:'anime:ratings', days:'anime:days' };
const LINKS = {
  tg: 'https://t.me/mohab_jokr',
  waCh: 'https://whatsapp.com/channel/0029VbEN8xv4o7qJ10PGQd02',
  waGrp: 'https://chat.whatsapp.com/HIFB3yyVH3r2IhnDPOG073'
};
const GENRE_EN = {'أكشن':'Action','مغامرة':'Adventure','خيال':'Fantasy','غموض':'Mystery','دراما':'Drama',
  'إثارة نفسية':'Psychological thriller','خارق':'Supernatural','رعب':'Horror','كوميدي':'Comedy','شونين':'Shonen',
  'مدرسي':'School','بطل خارق':'Superhero','ميكا':'Mecha','خيال علمي':'Sci-Fi','جريمة':'Crime','رومانسي':'Romance',
  'موسيقى':'Music','عائلي':'Family','كوميدي أسود':'Dark comedy','سفر بالزمن':'Time travel','تعليمي':'Educational',
  'إيسيكاي':'Isekai','رياضة':'Sports','تاريخي':'Historical','تاريخية':'Historical','ساموراي':'Samurai','جاز':'Jazz',
  'هيب هوب':'Hip-hop','شريحة من الحياة':'Slice of life','نفسي':'Psychological','إثارة':'Thriller','دراما تاريخية':'Historical drama'};

const T = {
  ar: {
    brand:'منصة مهاب للأنمي', sections:'أقسام', lists:'قوائمي', install:'تثبيت', search:'ابحث عن أنمي…',
    heroTitle:'منصة مهاب للأنمي', heroSub:'50 أنمي — ترتيب المشاهدة الصح والتريلر الرسمي', random:'اختار لي أنمي عشوائي',
    carousel:'اختيارات الجمهور', all:'كل الأنمي', cont:'كمّل من حيث وقفت',
    tabRec:'الموصى به لك', tabViews:'الأكثر مشاهدة', tabRate:'الأعلى تقييمًا', tabNew:'جديد',
    fGenre:'التصنيف', fYear:'السنة', fStatus:'الحالة', fSort:'الترتيب', all2:'الكل',
    sAlpha:'أبجدي', sNew:'الأحدث', sRate:'الأعلى تقييمًا', stDone:'مكتمل', stOn:'مستمر',
    episodes:'حلقة', back:'رجوع', about:'عن الأنمي', order:'ترتيب المشاهدة', seasons:'المواسم والأجزاء',
    trailer:'شوف التريلر', noTrailer:'التريلر على يوتيوب', watch:'اتفرج رسمي', similar:'أنمي مشابه',
    favAdd:'ضيف للمفضلة', favDel:'شيل من المفضلة', laterAdd:'هشوفه بعدين', laterDel:'شيل من بعدين',
    epWatched:'شوفت', epNot:'شوفت الحلقة', resume:'كمّل من هنا', minutes:'≈ 24 دقيقة',
    progressBar:'اتفرجت {a} من {b}', emptySearch:'مفيش نتايج — جرّب اسم تاني',
    emptyFav:'لسه مضفتش حاجة للمفضلة', emptyLater:'لسه مفيش حاجة في «هشوفه بعدين»', emptyProgress:'لسه مفتحتش أي حلقة — ابدأ من أي أنمي',
    listFav:'المفضلة', listLater:'هشوفه بعدين', listProgress:'تقدّمي',
    lockSub:'مكتبتك الخاصة — اكتب الباسورد', lockWrong:'الباسورد غلط', lockRight:'أهلاً بيك 👋',
    guest:'شوف من غير باسورد →', devLabel:'كلم المطور:', devName:'مهاب جوكر',
    follow:'تابعني', tg:'قناة تليجرام', waCh:'قناة واتساب', waGrp:'جروب واتساب',
    rights:'© 2026 منصة مهاب للأنمي — كل الحقوق محفوظة',
    note:'التريلرات واللينكات بتودّي على المنصات الرسمية، ومفيش أي حلقات أو صور محمية هنا.',
    share:'ابعته لصاحبك', shared:'اتنسخ اللينك ✅',
    home:'الرئيسية', fav:'المفضلة', later:'بعدين', progress:'تقدّمي', sideTitle:'الأقسام',
    sideAbout:'عن المنصة', sidePrivacy:'سياسة الخصوصية', trailerNote:'تريلر رسمي من يوتيوب — محتاج نت',
    animeCount:'أنمي', epCount:'حلقة', watchedCount:'حلقة اتفرجت',
    shareCard:'شارك كارت', yourRate:'تقييمك', rateIt:'قيّم بالنجوم', dailyTag:'اختيار اليوم', newTitle:'جديد على المنصة',
    statsTitle:'إحصائياتك', stEps:'حلقة اتفرجت', stDone2:'أنمي خلّصته', stMinutes:'دقيقة مشاهدة', stStreak:'أطول streak (أيام)',
    badgesTitle:'إنجازاتك', bFirst:'أول حلقة', bTen:'10 حلقات', bHundred:'100 حلقة', bDone:'أول أنمي خلّصته', bFav:'5 مفضلة', bStreak:'3 أيام ورا بعض',
    cardSaved:'الكارت اتحمّل ✅', sectionsShort:'الأقسام',
  },
  en: {
    brand:'Mohab Anime Platform', sections:'Sections', lists:'My lists', install:'Install', search:'Search anime…',
    heroTitle:'Mohab Anime Platform', heroSub:'50 anime — watch order and official trailers', random:'Pick a random anime',
    carousel:'Audience picks', all:'All anime', cont:'Continue where you left off',
    tabRec:'Recommended', tabViews:'Most viewed', tabRate:'Top rated', tabNew:'Newest',
    fGenre:'Genre', fYear:'Year', fStatus:'Status', fSort:'Sort', all2:'All',
    sAlpha:'A-Z', sNew:'Newest', sRate:'Top rated', stDone:'Completed', stOn:'Ongoing',
    episodes:'episodes', back:'Back', about:'About', order:'Watch order', seasons:'Seasons & parts',
    trailer:'Watch trailer', noTrailer:'Trailer on YouTube', watch:'Watch officially', similar:'Similar anime',
    favAdd:'Add to favorites', favDel:'Remove favorite', laterAdd:'Watch later', laterDel:'Remove from later',
    epWatched:'Watched', epNot:'Mark watched', resume:'Resume here', minutes:'≈ 24 min',
    progressBar:'{a} of {b} watched', emptySearch:'No results — try another name',
    emptyFav:'Nothing in favorites yet', emptyLater:'Nothing in watch later yet', emptyProgress:'No episodes marked yet',
    listFav:'Favorites', listLater:'Watch later', listProgress:'My progress',
    lockSub:'Your private library — enter the passcode', lockWrong:'Wrong passcode', lockRight:'Welcome back 👋',
    guest:'Browse without passcode →', devLabel:'Contact dev:', devName:'Mohab Joker',
    follow:'Follow me', tg:'Telegram', waCh:'WhatsApp channel', waGrp:'WhatsApp group',
    rights:'© 2026 Mohab Anime Platform — All rights reserved',
    note:'Trailers and links point to official platforms. No copyrighted episodes or artwork here.',
    share:'Share with a friend', shared:'Link copied ✅',
    home:'Home', fav:'Favorites', later:'Later', progress:'Progress', sideTitle:'Sections',
    sideAbout:'About', sidePrivacy:'Privacy', trailerNote:'Official YouTube trailer — needs internet',
    animeCount:'anime', epCount:'episodes', watchedCount:'episodes watched',
    shareCard:'Share card', yourRate:'Your rating', rateIt:'Rate with stars', dailyTag:'Pick of the day', newTitle:'New on the platform',
    statsTitle:'Your stats', stEps:'episodes watched', stDone2:'anime completed', stMinutes:'minutes watched', stStreak:'longest streak (days)',
    badgesTitle:'Achievements', bFirst:'First episode', bTen:'10 episodes', bHundred:'100 episodes', bDone:'First completed', bFav:'5 favorites', bStreak:'3-day streak',
    cardSaved:'Card downloaded ✅', sectionsShort:'Sections',
  }
};

const state = {
  lang: localStorage.getItem(LS.lang) || 'ar',
  theme: localStorage.getItem(LS.theme) || 'dark',
  view: 'home', current: null, season: 0,
  query: '', genre: '', year: '', status: '', sort: 'alpha', tab: 'views', layout: 'grid'
};
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const t = (k) => (T[state.lang][k] ?? k);
const gname = (g) => (state.lang === 'ar' ? g : (GENRE_EN[g] || g));
const store = { get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
                set(k, v) { localStorage.setItem(k, JSON.stringify(v)); } };
let favs = store.get(LS.fav, []);
let later = store.get(LS.later, []);
let watched = store.get(LS.watched, {});
let views = store.get(LS.views, {});
let lastSeen = store.get(LS.last, {});
let myRatings = store.get(LS.ratings, {});
let watchDays = store.get(LS.days, {});

const byId = (id) => ANIME.find((a) => a.id === id);
const title = (a) => (state.lang === 'ar' ? a.ar : a.en);
const subTitle = (a) => (state.lang === 'ar' ? a.en : a.ar);
const initial = (a) => (state.lang === 'ar' ? a.ar.trim()[0] : a.en.trim()[0]);
const totalEps = (a) => a.seasons.reduce((s, x) => s + x[1], 0);
const wKey = (a, si) => a.id + ':' + si;
const watchedIn = (a, si) => (watched[wKey(a, si)] || []).length;
const totalWatched = (a) => a.seasons.reduce((s, _, i) => s + watchedIn(a, i), 0);
const pct = (a) => { const tot = totalEps(a); return tot ? Math.round((totalWatched(a) / tot) * 100) : 0; };
const detailUrl = (a) => SITE + '?id=' + a.id;

function applyLang() {
  const ar = state.lang === 'ar';
  document.documentElement.lang = ar ? 'ar' : 'en';
  document.documentElement.dir = ar ? 'rtl' : 'ltr';
  const map = {
    'brand-txt': 'brand', 'lbl-sections': 'sections', 'lbl-lists': 'lists', 'lbl-install': 'install',
    'hero-title': 'heroTitle', 'hero-sub': 'heroSub', 'lbl-random': 'random', 'carousel-title': 'carousel',
    'all-title': 'all', 'continue-title': 'cont', 'nav-home': 'home', 'nav-fav': 'fav', 'nav-later': 'later',
    'nav-progress': 'progress', 'lock-sub': 'lockSub', 'btn-guest': 'guest', 'dev-label': 'devLabel',
    'dev-link': 'devName', 'foot-follow': 'follow', 'foot-rights': 'rights', 'foot-note': 'note',
    'side-title': 'sideTitle', 'side-home': 'home', 'side-fav': 'fav', 'side-later': 'later',
    'side-progress': 'progress', 'side-about': 'sideAbout', 'side-privacy': 'sidePrivacy',
    'side-tg': 'tg', 'side-wach': 'waCh', 'side-wagrp': 'waGrp', 'lbl-back': 'back'
  };
  Object.keys(map).forEach((id) => { const el = document.getElementById(id); if (el) el.textContent = t(map[id]); });
  $('#search').placeholder = t('search');
  $('#btn-lang').textContent = ar ? 'EN' : 'ع';
  const ff = $('#follow-foot'); if (ff) ff.innerHTML = followHTML();
  renderAll();
  if (state.current) renderAnime(state.current, true);
}

function applyTheme() {
  document.documentElement.dataset.theme = state.theme;
  $('#btn-theme').textContent = state.theme === 'dark' ? '☾' : '☀';
}

function followHTML() {
  return `
    <a class="tg" href="${LINKS.tg}" target="_blank" rel="noopener">✈ ${t('tg')}</a>
    <a class="wa" href="${LINKS.waCh}" target="_blank" rel="noopener">✆ ${t('waCh')}</a>
    <a class="wa" href="${LINKS.waGrp}" target="_blank" rel="noopener">👥 ${t('waGrp')}</a>`;
}

function cardHTML(a) {
  return `<article class="card" data-open="${a.id}">
    <div class="cover" style="--c1:${a.c1};--c2:${a.c2}">
      <span class="cover-initial">${initial(a)}</span>
      <span class="cover-rating">★ ${scoreOf(a).toFixed(1)}</span>
      ${isNew(a) ? '<span class="cover-new">جديد</span>' : ''}
      <div class="cover-body">
        <div class="cover-en">${subTitle(a)}</div>
        <div class="cover-ar">${title(a)}</div>
      </div>
    </div>
    <div class="card-meta">
      <small>${a.y} · ${totalEps(a)} ${t('episodes')}</small>
      <span class="card-fav ${favs.includes(a.id) ? 'on' : ''}" data-fav="${a.id}" role="button" aria-label="favorite">★</span>
    </div>
    <div class="stars-mini">${starsHTML(a)}</div>
    <div class="card-bar"><i style="width:${pct(a)}%"></i></div>
    <button class="card-share" type="button" data-share="${a.id}">🎁 ${t('share')}</button>
  </article>`;
}

function renderCards(el, list, emptyEl, emptyKey) {
  el.className = state.layout === 'rows' ? 'grid rows' : 'grid';
  el.innerHTML = list.map(cardHTML).join('');
  if (emptyEl) { emptyEl.hidden = list.length > 0; emptyEl.textContent = t(emptyKey); }
}

function filtered() {
  const q = state.query.trim().toLowerCase();
  let list = ANIME.filter((a) => {
    if (state.genre && !a.genres.includes(state.genre)) return false;
    if (state.year && String(a.y) !== state.year) return false;
    if (state.status && a.status !== state.status) return false;
    if (!q) return true;
    return (a.ar + ' ' + a.en + ' ' + a.studio + ' ' + a.genres.join(' ')).toLowerCase().includes(q);
  });
  if (state.sort === 'new') list = list.slice().sort((x, y) => y.y - x.y);
  else if (state.sort === 'rate') list = list.slice().sort((x, y) => scoreOf(y) - scoreOf(x));
  else list = list.slice().sort((x, y) => title(x).localeCompare(title(y), 'ar'));
  return list;
}

function carouselList() {
  const arr = ANIME.slice();
  if (state.tab === 'rate') return arr.sort((a, b) => scoreOf(b) - scoreOf(a)).slice(0, 12);
  if (state.tab === 'new') return arr.sort((a, b) => b.y - a.y).slice(0, 12);
  if (state.tab === 'rec') return arr.filter((a) => totalWatched(a) === 0).sort((a, b) => scoreOf(b) - scoreOf(a)).slice(0, 12);
  return arr.sort((a, b) => (views[b.id] || 0) - (views[a.id] || 0) || b.rating - a.rating).slice(0, 12);
}

function renderTabs() {
  const tabs = [['rec', 'tabRec'], ['views', 'tabViews'], ['rate', 'tabRate'], ['new', 'tabNew']];
  $('#tabs').innerHTML = tabs.map(([k, l]) =>
    `<button type="button" data-tab="${k}" class="${state.tab === k ? 'on' : ''}">${t(l)}</button>`).join('');
}

function renderFilters() {
  const genres = []; ANIME.forEach((a) => a.genres.forEach((g) => { if (!genres.includes(g)) genres.push(g); }));
  const years = Array.from(new Set(ANIME.map((a) => a.y))).sort((a, b) => b - a);
  const sel = (id, label, opts, val) => `<label class="fld"><span>${label}</span>
    <select data-f="${id}"><option value="">${t('all2')}</option>
    ${opts.map((o) => `<option value="${o.v}" ${val === o.v ? 'selected' : ''}>${o.n}</option>`).join('')}</select></label>`;
  $('#filters').innerHTML =
    sel('genre', t('fGenre'), genres.map((g) => ({ v: g, n: gname(g) })), state.genre) +
    sel('year', t('fYear'), years.map((y) => ({ v: String(y), n: String(y) })), state.year) +
    sel('status', t('fStatus'), [{ v: 'مكتمل', n: t('stDone') }, { v: 'مستمر', n: t('stOn') }], state.status) +
    `<label class="fld"><span>${t('fSort')}</span><select data-f="sort">
      <option value="alpha" ${state.sort === 'alpha' ? 'selected' : ''}>${t('sAlpha')}</option>
      <option value="new" ${state.sort === 'new' ? 'selected' : ''}>${t('sNew')}</option>
      <option value="rate" ${state.sort === 'rate' ? 'selected' : ''}>${t('sRate')}</option></select></label>`;
}

function renderStats() {
  const eps = ANIME.reduce((s, a) => s + totalEps(a), 0);
  const w = ANIME.reduce((s, a) => s + totalWatched(a), 0);
  $('#hero-stats').innerHTML = `
    <div class="stat"><b>${ANIME.length}</b>${t('animeCount')}</div>
    <div class="stat"><b>${eps}</b>${t('epCount')}</div>
    <div class="stat"><b>${w}</b>${t('watchedCount')}</div>`;
}

function renderContinue() {
  const list = ANIME.filter((a) => totalWatched(a) > 0 && pct(a) < 100)
    .sort((a, b) => (lastSeen[b.id] || 0) - (lastSeen[a.id] || 0)).slice(0, 6);
  $('#continue-box').hidden = list.length === 0;
  $('#continue-list').innerHTML = list.map((a) => {
    let si = a.seasons.findIndex((_, i) => watchedIn(a, i) < a.seasons[i][1]);
    if (si < 0) si = 0;
    const next = watchedIn(a, si) + 1;
    return `<button class="cont-item" type="button" data-open="${a.id}" data-season="${si}">
      <span class="cont-cover" style="--c1:${a.c1};--c2:${a.c2}">${initial(a)}</span>
      <span class="cont-main"><b>${title(a)}</b><small>${t('resume')} · ${t('episodes')} ${next}</small>
      <span class="cont-bar"><i style="width:${pct(a)}%"></i></span></span></button>`;
  }).join('');
}

function renderAll() {
  renderTabs();
  $('#row').innerHTML = carouselList().map(cardHTML).join('');
  renderFilters();
  renderCards($('#grid'), filtered(), $('#grid-empty'), 'emptySearch');
  renderStats();
  renderContinue();
  renderDaily();
  renderNewStrip();
  renderSections();
}

/* ==================== صفحة الأنمي ==================== */
function similarList(a) {
  return ANIME.filter((x) => x.id !== a.id && x.genres.some((g) => a.genres.includes(g)))
    .sort((x, y) => y.rating - x.rating).slice(0, 6);
}

function renderAnime(id, keepSeason) {
  const a = byId(id);
  if (!a) return;
  state.current = id;
  if (!keepSeason) state.season = 0;
  const si = Math.min(state.season, a.seasons.length - 1);
  state.season = si;
  const [sName, sEps] = a.seasons[si];
  const tot = totalEps(a);
  const done = watchedIn(a, si);

  const eps = Array.from({ length: sEps }, (_, i) => i + 1).map((n) => {
    const on = (watched[wKey(a, si)] || []).includes(n);
    return `<div class="ep">
      <span class="ep-n">${n}</span>
      <div class="ep-main"><div class="ep-t">${state.lang === 'ar' ? 'الحلقة' : 'Episode'} ${n}</div>
      <div class="ep-d">${t('minutes')}</div></div>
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
  const nextEp = Math.min(done + 1, sEps);

  $('#anime').innerHTML = `
    <div class="detail-hero" style="--c1:${a.c1};--c2:${a.c2}">
      <p class="detail-en">${subTitle(a)}</p>
      <h2 class="detail-ar">${title(a)}</h2>
      <div class="detail-chips">
        <span>★ ${a.rating}</span><span>${a.y}</span><span>${a.studio}</span>
        <span>${tot} ${t('episodes')}</span><span>${a.status === 'مستمر' ? t('stOn') : t('stDone')}</span>
        ${a.genres.map((g) => `<span>${gname(g)}</span>`).join('')}
      </div>
      <div class="detail-actions">
        ${trailerBtn}
        <a class="btn" href="${platUrl}" target="_blank" rel="noopener">${t('watch')} · ${platName}</a>
        <button class="btn" type="button" data-fav="${a.id}">${favs.includes(a.id) ? '★ ' + t('favDel') : '☆ ' + t('favAdd')}</button>
        <button class="btn" type="button" data-later="${a.id}">${later.includes(a.id) ? '✓ ' + t('laterDel') : '⏱ ' + t('laterAdd')}</button>
        <button class="btn" type="button" data-share="${a.id}">🎁 ${t('share')}</button>
        <button class="btn" type="button" data-sharecard="${a.id}">🖼 ${t('shareCard')}</button>
      </div>
    </div>

    <div class="panel">
      <h3>${t('about')}</h3>
      <p>${state.lang === 'ar' ? a.da : a.de}</p>
      <div class="stars-row" data-starswrap="${a.id}">${starsHTML(a, true)}</div>
      <div class="note"><b>${t('order')}:</b> ${a.order}</div>
      <div class="bigbar"><i style="width:${pct(a)}%"></i></div>
      <p style="font-size:12.5px">${t('progressBar').replace('{a}', totalWatched(a)).replace('{b}', tot)} · ${pct(a)}%</p>
      <button class="btn btn-primary" type="button" data-resume="${si}">⏵ ${t('resume')} · ${t('episodes')} ${nextEp}</button>
    </div>

    <div class="panel">
      <h3>${t('seasons')}</h3>
      <div class="seasons">
        ${a.seasons.map((s, i) => `<button type="button" data-season="${i}" class="${i === si ? 'on' : ''}">${s[0]} · ${s[1]}</button>`).join('')}
      </div>
      <div class="eps">${eps}</div>
    </div>

    <div class="panel">
      <h3>${t('similar')}</h3>
      <div class="row small">${similarList(a).map(cardHTML).join('')}</div>
    </div>`;

  updateAnimeSeo(a);
}

function updateAnimeSeo(a) {
  const url = detailUrl(a);
  document.title = `${title(a)} — منصة مهاب للأنمي`;
  const setMeta = (sel, val) => { const el = document.querySelector(sel); if (el) el.setAttribute('content', val); };
  setMeta('meta[name="description"]', (state.lang === 'ar' ? a.da : a.de).slice(0, 155));
  setMeta('meta[property="og:title"]', `${title(a)} — منصة مهاب للأنمي`);
  setMeta('meta[property="og:description"]', (state.lang === 'ar' ? a.da : a.de).slice(0, 155));
  setMeta('meta[property="og:url"]', url);
  const can = document.querySelector('link[rel="canonical"]'); if (can) can.setAttribute('href', url);
  let ld = document.getElementById('ld-anime');
  if (!ld) { ld = document.createElement('script'); ld.type = 'application/ld+json'; ld.id = 'ld-anime'; document.head.appendChild(ld); }
  ld.textContent = JSON.stringify({
    '@context': 'https://schema.org', '@type': 'TVSeries', name: a.ar, alternateName: a.en,
    url, numberOfEpisodes: totalEps(a), datePublished: String(a.y), genre: a.genres,
    productionCompany: { '@type': 'Organization', name: a.studio },
    description: a.da,
    aggregateRating: { '@type': 'AggregateRating', ratingValue: a.rating, bestRating: 10, ratingCount: 1 }
  });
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
  playMusic();
}

/* ==================== الموسيقى ==================== */
const MUSIC_VOLUME = 0.35;
let musicRetryArmed = false;
let musicAllowed = true;

function playMusic() {
  const m = $('#bg-music');
  if (!m || !musicAllowed) return;
  if (!m.paused) return;
  m.volume = MUSIC_VOLUME;
  const p = m.play();
  if (p && p.catch) p.catch(() => armMusicRetry());
}
function pauseMusic() { const m = $('#bg-music'); if (m && !m.paused) m.pause(); }
function armMusicRetry() {
  if (musicRetryArmed) return;
  musicRetryArmed = true;
  const evs = ['pointerdown', 'touchstart', 'keydown', 'click'];
  const once = () => {
    const m = $('#bg-music');
    if (!m) return;
    m.volume = MUSIC_VOLUME;
    m.play().then(() => { musicRetryArmed = false; evs.forEach((e) => document.removeEventListener(e, once, true)); }).catch(() => {});
  };
  evs.forEach((e) => document.addEventListener(e, once, true));
}

/* ==================== خلفية الفيديو ==================== */
let bgStarted = false;
function startBg() {
  const v = $('#bg-video'); const poster = $('#bg-poster');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !v) { if (v) v.hidden = true; poster.hidden = false; return; }
  bgStarted = true;
  const p = v.play();
  if (p && p.catch) p.catch(() => { v.hidden = true; poster.hidden = false; });
  document.addEventListener('visibilitychange', () => {
    const m = $('#bg-music');
    if (document.hidden) { v.pause(); if (m) m.pause(); }
    else { v.play().catch(() => {}); if (musicAllowed) playMusic(); }
  });
}

/* ==================== التنقل ==================== */
function showView(name) {
  state.view = name;
  ['home', 'anime', 'list', 'sections'].forEach((v) => { const el = $('#view-' + v); if (el) el.hidden = v !== name; });
  $$('.bnav-btn').forEach((b) => b.classList.toggle('is-on',
    (name === 'home' && b.dataset.view === 'home') || (name === 'list' && b.dataset.view === state.listKind)));
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function openAnime(id, push) {
  const a = byId(id);
  if (!a) return;
  views[a.id] = (views[a.id] || 0) + 1; store.set(LS.views, views);
  renderAnime(id);
  showView('anime');
  if (push !== false) history.pushState({ id }, '', '?id=' + id);
  renderAll();
}

function openList(kind) {
  state.listKind = kind;
  const map = {
    fav: ['listFav', () => ANIME.filter((a) => favs.includes(a.id)), 'emptyFav'],
    later: ['listLater', () => ANIME.filter((a) => later.includes(a.id)), 'emptyLater'],
    progress: ['listProgress', () => ANIME.filter((a) => totalWatched(a) > 0).sort((x, y) => pct(y) - pct(x)), 'emptyProgress']
  };
  const [tk, fn, ek] = map[kind];
  $('#list-title').textContent = t(tk);
  const old = document.getElementById('list-stats'); if (old) old.remove();
  if (kind === 'progress') {
    const box = document.createElement('div');
    box.id = 'list-stats'; box.innerHTML = statsPanelHTML();
    $('#list-title').after(box);
  }
  renderCards($('#list-grid'), fn(), $('#list-empty'), ek);
  showView('list');
}

function route() {
  const params = new URLSearchParams(location.search);
  const id = params.get('id');
  const q = params.get('q');
  if (q) { state.query = q; const s = $('#search'); if (s) s.value = q; renderAll(); }
  const hash = location.hash.replace(/^#\/?/, '');
  if (id && byId(id)) { openAnime(id, false); return; }
  if (hash.startsWith('anime/')) { const hid = hash.split('/')[1]; if (byId(hid)) { openAnime(hid, false); return; } }
  if (hash === 'fav' || hash === 'later' || hash === 'progress') { openList(hash); return; }
  if (hash === 'sections') { showView('sections'); return; }
  showView('home');
}

/* ==================== المشاركة ==================== */
async function shareAnime(id) {
  const a = byId(id); if (!a) return;
  const url = detailUrl(a);
  const data = { title: `${title(a)} — منصة مهاب للأنمي`, text: (state.lang === 'ar' ? a.da : a.de).slice(0, 120), url };
  try {
    if (navigator.share) { await navigator.share(data); return; }
    await navigator.clipboard.writeText(url);
    toast(t('shared'));
  } catch (e) { toast(url); }
}
let toastTimer = null;
function toast(msg) {
  let el = document.getElementById('toast');
  if (!el) { el = document.createElement('div'); el.id = 'toast'; el.className = 'toast'; document.body.appendChild(el); }
  el.textContent = msg; el.classList.add('on');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('on'), 1800);
}

/* ==================== القفل ==================== */
let entry = '';
function paintDots() { $$('#dots span').forEach((d, i) => d.classList.toggle('on', i < entry.length)); }
function unlock() {
  $('#lock').classList.add('is-open');
  setTimeout(() => { $('#lock').hidden = true; $('#app').hidden = false; startBg(); playMusic(); route(); }, 380);
}
function tryUnlock() {
  if (entry === PASSCODE) {
    $('#lock-msg').textContent = t('lockRight');
    sessionStorage.setItem(LS.unlocked, '1');
    unlock();
  } else {
    $('#lock-msg').textContent = t('lockWrong');
    $('#lock').classList.add('shake');
    setTimeout(() => $('#lock').classList.remove('shake'), 340);
    entry = ''; paintDots();
  }
}
function bindLock() {
  $('#pad').addEventListener('click', (e) => {
    const b = e.target.closest('[data-k]'); if (!b) return;
    const k = b.dataset.k;
    if (k === 'del') entry = entry.slice(0, -1);
    else if (k === 'clear') entry = '';
    else if (entry.length < 4) entry += k;
    paintDots(); $('#lock-msg').textContent = '';
    if (entry.length === 4) setTimeout(tryUnlock, 130);
  });
  $('#btn-guest').addEventListener('click', () => {
    sessionStorage.setItem(LS.unlocked, '1');
    sessionStorage.setItem(LS.guest, '1');
    unlock();
  });
}

/* ==================== قائمة «قوائمي» ==================== */
function openListsMenu(anchor) {
  let menu = document.getElementById('lists-menu');
  if (menu) { menu.remove(); return; }
  menu = document.createElement('div');
  menu.id = 'lists-menu'; menu.className = 'menu';
  menu.innerHTML = `
    <button type="button" data-golist="fav">★ ${t('listFav')}</button>
    <button type="button" data-golist="later">⏱ ${t('listLater')}</button>
    <button type="button" data-golist="progress">▤ ${t('listProgress')}</button>`;
  document.body.appendChild(menu);
  const r = anchor.getBoundingClientRect();
  menu.style.top = (r.bottom + window.scrollY + 8) + 'px';
  menu.style.right = Math.max(8, window.innerWidth - r.right) + 'px';
  setTimeout(() => document.addEventListener('click', closeOnce, { once: true }), 0);
  function closeOnce(e) { if (!e.target.closest('#lists-menu')) { menu.remove(); } }
}

/* ==================== التثبيت ==================== */
let deferredPrompt = null;
function bindInstall() {
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault(); deferredPrompt = e;
    $('#btn-install').hidden = false;
  });
  window.addEventListener('appinstalled', () => { $('#btn-install').hidden = true; deferredPrompt = null; });
  $('#btn-install').addEventListener('click', async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    await deferredPrompt.userChoice.catch(() => {});
    deferredPrompt = null; $('#btn-install').hidden = true;
  });
  if (window.matchMedia('(display-mode: standalone)').matches || navigator.standalone) $('#btn-install').hidden = true;
}

/* ==================== الأحداث ==================== */
function bindApp() {
  $('#btn-sections').addEventListener('click', () => {
    $('#sidebar').hidden = false; $('#scrim').hidden = false;
  });
  const closeSide = () => { $('#sidebar').hidden = true; $('#scrim').hidden = true; };
  $('#side-close').addEventListener('click', closeSide);
  $('#scrim').addEventListener('click', closeSide);
  $('#sidebar').addEventListener('click', (e) => { if (e.target.closest('a')) closeSide(); });

  $('#btn-lists').addEventListener('click', (e) => { e.stopPropagation(); openListsMenu(e.currentTarget); });
  $('#btn-lang').addEventListener('click', () => {
    state.lang = state.lang === 'ar' ? 'en' : 'ar';
    localStorage.setItem(LS.lang, state.lang); applyLang();
  });
  $('#btn-theme').addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem(LS.theme, state.theme); applyTheme();
  });
  $('#btn-lock').addEventListener('click', () => { sessionStorage.removeItem(LS.unlocked); location.reload(); });

  $('#search').addEventListener('input', (e) => {
    state.query = e.target.value;
    renderCards($('#grid'), filtered(), $('#grid-empty'), 'emptySearch');
    if (state.view !== 'home') showView('home');
  });
  $('#tabs').addEventListener('click', (e) => {
    const b = e.target.closest('[data-tab]'); if (!b) return;
    state.tab = b.dataset.tab; renderTabs();
    $('#row').innerHTML = carouselList().map(cardHTML).join('');
  });
  $('#filters').addEventListener('change', (e) => {
    const f = e.target.closest('[data-f]'); if (!f) return;
    state[f.dataset.f] = f.value;
    renderCards($('#grid'), filtered(), $('#grid-empty'), 'emptySearch');
  });
  $('#btn-grid').addEventListener('click', () => {
    state.layout = 'grid'; $('#btn-grid').classList.add('on'); $('#btn-rows').classList.remove('on');
    renderCards($('#grid'), filtered(), $('#grid-empty'), 'emptySearch');
  });
  $('#btn-rows').addEventListener('click', () => {
    state.layout = 'rows'; $('#btn-rows').classList.add('on'); $('#btn-grid').classList.remove('on');
    renderCards($('#grid'), filtered(), $('#grid-empty'), 'emptySearch');
  });
  $('#btn-random').addEventListener('click', () => {
    const a = ANIME[Math.floor(Math.random() * ANIME.length)];
    openAnime(a.id);
  });
  $('#btn-back').addEventListener('click', () => { history.pushState({}, '', './'); showView('home'); });

  $('#bnav').addEventListener('click', (e) => {
    const b = e.target.closest('[data-view]'); if (!b) return;
    const v = b.dataset.view;
    if (v === 'home') { history.pushState({}, '', './'); showView('home'); }
    else openList(v);
  });

  document.addEventListener('click', (e) => {
    const golist = e.target.closest('[data-golist]');
    if (golist) { const m = document.getElementById('lists-menu'); if (m) m.remove(); openList(golist.dataset.golist); return; }

    const star = e.target.closest('[data-star]');
    if (star) {
      e.stopPropagation();
      const id = star.dataset.star, val = Number(star.dataset.val);
      myRatings[id] = myRatings[id] === val ? 0 : val;
      store.set(LS.ratings, myRatings);
      renderAll();
      if (state.current) renderAnime(state.current, true);
      return;
    }
    const sh = e.target.closest('[data-share]');
    if (sh) { e.stopPropagation(); shareAnime(sh.dataset.share); return; }
    const sc = e.target.closest('[data-sharecard]');
    if (sc) { e.stopPropagation(); shareCard(sc.dataset.sharecard); return; }
    const sec = e.target.closest('[data-genre-card]');
    if (sec) {
      state.genre = sec.dataset.genreCard; state.query = '';
      showView('home'); renderFilters();
      renderCards($('#grid'), filtered(), $('#grid-empty'), 'emptySearch');
      return;
    }

    const fav = e.target.closest('[data-fav]');
    if (fav) {
      e.stopPropagation();
      const id = fav.dataset.fav;
      favs = favs.includes(id) ? favs.filter((x) => x !== id) : [...favs, id];
      store.set(LS.fav, favs); renderAll();
      if (state.current) renderAnime(state.current, true);
      return;
    }
    const lt = e.target.closest('[data-later]');
    if (lt) {
      e.stopPropagation();
      const id = lt.dataset.later;
      later = later.includes(id) ? later.filter((x) => x !== id) : [...later, id];
      store.set(LS.later, later); renderAll();
      if (state.current) renderAnime(state.current, true);
      return;
    }
    const tr = e.target.closest('[data-trailer]');
    if (tr) { openTrailer(tr.dataset.trailer); return; }

    const se = e.target.closest('[data-season]');
    if (se) { state.season = Number(se.dataset.season); renderAnime(state.current, true); return; }

    const rs = e.target.closest('[data-resume]');
    if (rs && state.current) {
      const a = byId(state.current);
      const si = Number(rs.dataset.resume);
      const n = watchedIn(a, si) + 1;
      const k = wKey(a, si);
      const list = watched[k] || [];
      if (!list.includes(n)) { watched[k] = [...list, n].sort((x, y) => x - y); }
      lastSeen[a.id] = Date.now();
      store.set(LS.watched, watched); store.set(LS.last, lastSeen);
      markDay();
      renderAnime(state.current, true); renderAll();
      toast(t('resume') + ' ✓');
      return;
    }

    const ep = e.target.closest('[data-ep]');
    if (ep && state.current) {
      const a = byId(state.current);
      const k = wKey(a, state.season);
      const n = Number(ep.dataset.ep);
      const list = watched[k] || [];
      watched[k] = list.includes(n) ? list.filter((x) => x !== n) : [...list, n].sort((x, y) => x - y);
      lastSeen[a.id] = Date.now();
      store.set(LS.watched, watched); store.set(LS.last, lastSeen);
      markDay();
      renderAnime(state.current, true); renderAll();
      return;
    }

    const open = e.target.closest('[data-open]');
    if (open) { openAnime(open.dataset.open); return; }
  });

  $('#modal').addEventListener('click', (e) => {
    if (e.target.closest('#modal-x') || e.target.id === 'modal') closeTrailer();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!$('#modal').hidden) { closeTrailer(); return; }
      const mm = document.getElementById('lists-menu'); if (mm) { mm.remove(); return; }
      if (!$('#sidebar').hidden) { $('#sidebar').hidden = true; $('#scrim').hidden = true; return; }
      if (state.view !== 'home') { history.pushState({}, '', './'); showView('home'); }
      return;
    }
    const tag = (document.activeElement && document.activeElement.tagName) || '';
    if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(tag)) {
      e.preventDefault();
      const sEl = $('#search'); if (sEl) { sEl.focus(); sEl.select(); }
    }
  });
  window.addEventListener('popstate', route);
}


/* ==================== نجوم / تقييم المستخدم ==================== */
function scoreOf(a) {
  const mine = myRatings[a.id];
  return mine ? mine * 2 : a.rating;
}
function starsHTML(a, interactive) {
  const mine = myRatings[a.id] || 0;
  let out = '<span class="stars">';
  for (let i = 1; i <= 5; i++) {
    const on = i <= mine ? ' on' : '';
    out += interactive
      ? `<button type="button" class="star${on}" data-star="${a.id}" data-val="${i}" aria-label="${i}">★</button>`
      : `<span class="star${on}">★</span>`;
  }
  out += '</span>';
  if (interactive) out += `<small class="stars-hint">${mine ? t('yourRate') + ' ' + mine + '/5' : t('rateIt')}</small>`;
  return out;
}

/* ==================== جديد + اختيار اليوم ==================== */
function isNew(a) {
  if (!a.added) return false;
  return (Date.now() - Date.parse(a.added)) / 86400000 <= 7;
}
function todayKey() {
  const d = new Date();
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}
function dailyPick() {
  const key = todayKey();
  let h = 0;
  for (let i = 0; i < key.length; i++) h = (h * 31 + key.charCodeAt(i)) % 100000;
  return ANIME[h % ANIME.length];
}
function renderDaily() {
  const a = dailyPick();
  const box = document.getElementById('daily-body');
  if (!box) return;
  box.innerHTML = `<button class="daily-card" type="button" data-open="${a.id}" style="--c1:${a.c1};--c2:${a.c2}">
      <span class="daily-cover">${initial(a)}</span>
      <span class="daily-main"><b>${title(a)}</b><small>${subTitle(a)} · ${a.y} · ★ ${scoreOf(a).toFixed(1)}</small></span>
      <span class="daily-go">›</span></button>`;
  const tag = document.getElementById('daily-tag');
  if (tag) tag.textContent = '✨ ' + t('dailyTag');
}
function renderNewStrip() {
  const list = ANIME.filter(isNew).sort((x, y) => Date.parse(y.added) - Date.parse(x.added)).slice(0, 10);
  const sec = document.getElementById('new-strip');
  if (!sec) return;
  sec.hidden = list.length === 0;
  const h = document.getElementById('new-title');
  if (h) h.textContent = '🆕 ' + t('newTitle');
  document.getElementById('new-row').innerHTML = list.map(cardHTML).join('');
}

/* ==================== الأقسام ==================== */
function renderSections() {
  const el = document.getElementById('sections-grid');
  if (!el) return;
  const counts = {};
  ANIME.forEach((a) => a.genres.forEach((g) => { counts[g] = (counts[g] || 0) + 1; }));
  const genres = Object.keys(counts).sort((x, y) => counts[y] - counts[x]);
  el.innerHTML = genres.map((g, i) => `
    <button class="sec-card" type="button" data-genre-card="${g}" style="--c1:${['#ff2d95','#8b5cf6','#22d3ee','#f59e0b','#22c55e','#ef4444'][i % 6]};--c2:#1a0326">
      <b>${gname(g)}</b><small>${counts[g]} ${t('animeCount')}</small></button>`).join('');
  const st = document.getElementById('sections-title');
  if (st) st.textContent = t('sections');
}

/* ==================== إحصائيات وإنجازات ==================== */
function markDay() { watchDays[todayKey()] = 1; store.set(LS.days, watchDays); }
function streakDays() {
  const days = Object.keys(watchDays).sort();
  let best = 0, run = 0, prev = null;
  days.forEach((d) => {
    const ts = Date.parse(d);
    if (prev !== null && ts - prev === 86400000) run += 1; else run = 1;
    prev = ts; best = Math.max(best, run);
  });
  return best;
}
function statsData() {
  const epsWatched = ANIME.reduce((s, a) => s + totalWatched(a), 0);
  const completed = ANIME.filter((a) => pct(a) === 100).length;
  return { epsWatched, completed, minutes: epsWatched * 24, streak: streakDays() };
}
function badgesList() {
  const s = statsData();
  return [
    { id: 'first', on: s.epsWatched >= 1, label: t('bFirst'), icon: '🎬' },
    { id: 'ten', on: s.epsWatched >= 10, label: t('bTen'), icon: '🔟' },
    { id: 'hundred', on: s.epsWatched >= 100, label: t('bHundred'), icon: '💯' },
    { id: 'done1', on: s.completed >= 1, label: t('bDone'), icon: '🏁' },
    { id: 'fav5', on: favs.length >= 5, label: t('bFav'), icon: '⭐' },
    { id: 'streak3', on: s.streak >= 3, label: t('bStreak'), icon: '🔥' }
  ];
}
function statsPanelHTML() {
  const s = statsData();
  const badges = badgesList();
  return `<div class="panel stats-panel">
    <h3>${t('statsTitle')}</h3>
    <div class="stats-grid">
      <div class="stat"><b>${s.epsWatched}</b>${t('stEps')}</div>
      <div class="stat"><b>${s.completed}</b>${t('stDone2')}</div>
      <div class="stat"><b>${s.minutes}</b>${t('stMinutes')}</div>
      <div class="stat"><b>${s.streak}</b>${t('stStreak')}</div>
    </div>
    <h3 class="badges-h">${t('badgesTitle')}</h3>
    <div class="badges">${badges.map((b) => `<span class="badge ${b.on ? 'on' : ''}">${b.icon} ${b.label}</span>`).join('')}</div>
  </div>`;
}

/* ==================== كارت المشاركة ==================== */
function shareCard(id) {
  const a = byId(id);
  if (!a) return;
  const W = 1080, H = 1350;
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const x = c.getContext('2d');
  x.direction = 'rtl'; x.textAlign = 'center';
  const g = x.createLinearGradient(0, 0, W, H);
  g.addColorStop(0, a.c1); g.addColorStop(1, a.c2);
  x.fillStyle = '#0a0110'; x.fillRect(0, 0, W, H);
  x.fillStyle = g; x.globalAlpha = .55; x.fillRect(0, 0, W, H); x.globalAlpha = 1;
  x.fillStyle = 'rgba(5,0,10,.55)'; x.fillRect(0, 0, W, H);
  x.strokeStyle = 'rgba(255,255,255,.35)'; x.lineWidth = 6; x.strokeRect(40, 40, W - 80, H - 80);

  x.fillStyle = '#fff'; x.font = '900 74px system-ui, Tahoma, sans-serif';
  x.fillText(title(a), W / 2, 300);
  x.fillStyle = 'rgba(255,255,255,.75)'; x.font = '34px system-ui, Tahoma, sans-serif';
  x.fillText(subTitle(a), W / 2, 360);
  x.fillStyle = '#ffd166'; x.font = '900 56px system-ui, Tahoma, sans-serif';
  x.fillText('★ ' + scoreOf(a).toFixed(1) + ' / 10', W / 2, 480);
  x.fillStyle = '#fff'; x.font = 'bold 40px system-ui, Tahoma, sans-serif';
  x.fillText(a.y + ' · ' + a.studio, W / 2, 560);
  x.fillText(totalEps(a) + ' ' + t('episodes') + ' · ' + (a.status === 'مستمر' ? t('stOn') : t('stDone')), W / 2, 620);
  x.fillStyle = 'rgba(255,255,255,.85)'; x.font = '32px system-ui, Tahoma, sans-serif';
  wrapText(x, state.lang === 'ar' ? a.da : a.de, W / 2, 720, W - 200, 46, 4);
  x.fillStyle = '#22ff88'; x.font = '900 40px system-ui, Tahoma, sans-serif';
  x.fillText('منصة مهاب للأنمي', W / 2, H - 220);
  x.fillStyle = 'rgba(255,255,255,.85)'; x.font = '30px system-ui, Tahoma, sans-serif';
  x.fillText('mhab19742-web.github.io/mohab-tools-bot/anime', W / 2, H - 160);
  x.fillText('?id=' + a.id, W / 2, H - 110);

  c.toBlob(async (blob) => {
    if (!blob) return;
    const file = new File([blob], 'mohab-anime-' + a.id + '.png', { type: 'image/png' });
    try {
      if (navigator.canShare && navigator.canShare({ files: [file] }) && navigator.share) {
        await navigator.share({ files: [file], title: title(a) });
        return;
      }
    } catch (e) {}
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url; link.download = file.name; link.click();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    toast(t('cardSaved'));
  }, 'image/png');
}
function wrapText(ctx, text, cx, y, maxW, lineH, maxLines) {
  const words = String(text).split(' ');
  let line = '', lines = [];
  words.forEach((w) => {
    const test = line ? line + ' ' + w : w;
    if (ctx.measureText(test).width > maxW && line) { lines.push(line); line = w; } else line = test;
  });
  if (line) lines.push(line);
  lines.slice(0, maxLines).forEach((l, i) => ctx.fillText(l, cx, y + i * lineH));
}

/* ==================== بدء ==================== */
function boot() {
  state.theme = localStorage.getItem(LS.theme) || 'dark';
  applyTheme();
  bindLock();
  bindApp();
  bindInstall();
  applyLang();
  if (sessionStorage.getItem(LS.unlocked) === '1') {
    $('#lock').hidden = true;
    $('#app').hidden = false;
    startBg();
    playMusic();
    route();
  }
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
    let reloaded = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (reloaded) return; reloaded = true; location.reload();
    });
  }
}
document.addEventListener('DOMContentLoaded', boot);
