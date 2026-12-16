/* الجوكر الأبيض — service worker
   index.html: network-first (عشان التحديثات توصل على طول)
   الأيقونات والملفات الثابتة: cache-first
*/
const CACHE = "white-joker-v4";
const SCOPE = self.registration.scope;
const SHELL = [
  SCOPE,
  SCOPE + "index.html",
  SCOPE + "manifest.webmanifest",
  SCOPE + "icons/icon-joker-192.png",
  SCOPE + "icons/icon-joker-512.png",
  SCOPE + "icons/maskable-joker-512.png"
];

self.addEventListener("install", e => {
  e.waitUntil(
    caches.open(CACHE)
      .then(c => c.addAll(SHELL))
      .then(() => self.skipWaiting())
      .catch(() => self.skipWaiting())
  );
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);
  if (url.origin !== location.origin) return;

  const isDoc = req.mode === "navigate" ||
    (req.headers.get("accept") || "").indexOf("text/html") > -1;

  if (isDoc) {
    /* network-first: النسخة الجديدة دايمًا، والكاش بس لو النت قطع */
    e.respondWith(
      fetch(req).then(res => {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(SCOPE + "index.html", copy));
        return res;
      }).catch(() =>
        caches.match(SCOPE + "index.html").then(hit => hit || caches.match(SCOPE))
      )
    );
    return;
  }

  /* cache-first للأيقونات وملفات الموقع */
  e.respondWith(
    caches.match(req).then(hit => hit || fetch(req).then(res => {
      if (res && res.status === 200) {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(req, copy));
      }
      return res;
    }).catch(() => hit))
  );
});
