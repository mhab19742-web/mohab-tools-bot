/* مسار تعليم الأمان — كاش مستقل تمامًا: learn-v30 */
var CACHE = 'mohab-joker-learn-v32';
var ASSETS = [
  './',
  './index.html',
  './styles.css?v=19',
  './app.js?v=18',
  './achievement.js?v=1',
  './termux-data.js?v=1',
  './termux-commands.js?v=1',
  './quiz-data.js?v=2',
  './glossary-data.js?v=1',
  './extra-data.js?v=1',
  './more-data.js?v=1',
  './start/index.html',
  './verify/index.html',
  './links/index.html',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png'
];

self.addEventListener('install', function (event) {
  event.waitUntil(caches.open(CACHE).then(function (c) {
    /* كل ملف لوحده: لو واحد فشل، الباقي يتكاش برضه */
    return Promise.all(ASSETS.map(function (url) {
      return c.add(url).catch(function () { return null; });
    }));
  }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (event) {
  event.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE && k.indexOf('mohab-joker-learn') === 0; })
      .map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

function cacheKey(url) {
  return self.location.origin + url.pathname;
}

self.addEventListener('fetch', function (event) {
  var req = event.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  /* الصوت: الكاش الأول، وبعد أول تشغيل يشتغل أوفلاين */
  if (url.pathname.indexOf('/audio/') !== -1) {
    event.respondWith(caches.match(req, { ignoreSearch: true }).then(function (hit) {
      if (hit) return hit;
      return fetch(req).then(function (res) {
        if (res && res.ok) {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put(req, copy); });
        }
        return res;
      });
    }));
    return;
  }

  /* التنقّل: الأول الشبكة، ولو مفيش نت نرجّع نفس الصفحة من الكاش، وبعدها الصفحة الرئيسية */
  if (req.mode === 'navigate') {
    event.respondWith(fetch(req, { cache: 'no-store' }).then(function (res) {
      var copy = res.clone();
      caches.open(CACHE).then(function (c) { c.put(cacheKey(url), copy); });
      return res;
    }).catch(function () {
      return caches.match(req, { ignoreSearch: true }).then(function (hit) {
        return hit || caches.match(cacheKey(url), { ignoreSearch: true });
      }).then(function (hit) {
        return hit || caches.match('./index.html');
      });
    }));
    return;
  }

  /* الملفات: الكاش الأول وبعدين الشبكة في الخلفية */
  event.respondWith(caches.match(req).then(function (hit) {
    var net = fetch(req).then(function (res) {
      if (res && res.ok) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(req, copy); });
      }
      return res;
    }).catch(function () { return hit; });
    return hit || net;
  }));
});
