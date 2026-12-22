/* مسار تعليم الأمان — كاش مستقل تمامًا: learn-v27 */
var CACHE = 'mohab-joker-learn-v27';
var ASSETS = [
  './',
  './index.html',
  './styles.css?v=15',
  './app.js?v=15',
  '../termux/?embed=learn&v=4',
  '../termux/styles.css?v=3',
  '../termux/app.js?v=3',
  '../termux/img/termux-head.webp',
  './quiz-data.js?v=2',
  './glossary-data.js?v=1',
  './extra-data.js?v=1',
  './more-data.js?v=1',
  './verify/index.html',
  './links/index.html',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png'
];

self.addEventListener('install', function (event) {
  event.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(ASSETS); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (event) {
  event.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE && k.indexOf('mohab-joker-learn') === 0; })
      .map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener('fetch', function (event) {
  var req = event.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.indexOf('/audio/') !== -1) return; /* الملفات الصوتية تتسيب للمتصفح */
  if (req.mode === 'navigate') {
    event.respondWith(fetch(req, { cache: 'no-store' }).then(function (res) {
      var copy = res.clone();
      caches.open(CACHE).then(function (c) { c.put('./index.html', copy); });
      return res;
    }).catch(function () { return caches.match('./index.html'); }));
    return;
  }
  event.respondWith(caches.match(req).then(function (hit) {
    var net = fetch(req).then(function (res) {
      var copy = res.clone();
      caches.open(CACHE).then(function (c) { c.put(req, copy); });
      return res;
    }).catch(function () { return hit; });
    return hit || net;
  }));
});
