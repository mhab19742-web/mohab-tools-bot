/* كاش الأنمي — زوّد الرقم مع كل نشر.
   الملفات الأساسية (HTML/JS/CSS) بتيجي من الشبكة الأول عشان أي تعديل يوصل فورًا،
   والملفات الثابتة (أيقونات/صوت/فيديو) بتتقرا من الكاش عشان الأوفلاين والسرعة. */
const CACHE = 'anime-v10';
const ASSETS = [
  './', './index.html', './style.css', './app.js', './data.js', './manifest.webmanifest',
  './media/bg.mp4', './media/bg-poster.jpg', './media/ambient.mp3',
  './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png',
  './icons/apple-touch-icon-180.png', './icons/favicon-32.png', './about.html', './privacy.html'
];
/* الملفات اللي لازم تتحدّث أول ما فيه نت */
const FRESH = new Set(['', 'index.html', 'app.js', 'data.js', 'style.css', 'manifest.webmanifest', 'sw.js']);

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((c) => c.addAll(ASSETS))
      .catch(() => {})
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  if (event.data === 'skip-waiting') self.skipWaiting();
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;   // يوتيوب وغيره على النت

  const file = url.pathname.split('/').pop();
  const isShell = req.mode === 'navigate' || FRESH.has(file);

  if (isShell) {
    // الشبكة الأول، ولو مفيش نت نرجع من الكاش
    event.respondWith(
      fetch(req).then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
        return res;
      }).catch(() => caches.match(req).then((hit) => hit || caches.match('./index.html')))
    );
    return;
  }

  // الكاش الأول للصور والصوت والفيديو
  event.respondWith(
    caches.match(req).then((hit) => {
      if (hit) return hit;
      return fetch(req).then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
        return res;
      });
    })
  );
});
