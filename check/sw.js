/* مهاب الجوكر — service worker (كاش مستقل: check-v38) */
var CACHE = "check-v38";
var ASSETS = [
  "./",
  "./index.html",
  "./styles.css?v=38",
  "./app.js?v=38",
  "./manifest.webmanifest",
  "./vendor/libphonenumber-js.max.js?v=38",
  "./vendor/qrcode.js?v=38",
  "./vendor/jsqr.js?v=38",
  "./vendor/jsbarcode.js?v=38",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./assets/profile-01.jpg",
  "./assets/profile-02.jpg",
  "./assets/profile-03.jpg",
  "./assets/profile-04.jpg",
  "./assets/profile-05.jpg",
  "./assets/profile-06.jpg",
  "./assets/profile-07.jpg",
  "./assets/profile-08.jpg",
  "./assets/profile-09.jpg",
  "./assets/profile-10.jpg",
  "./assets/profile-11.mp4",
  "./assets/profile-11-poster.jpg",
  "./assets/profile-12.jpg",
  "./assets/profile-13.jpg",
  "./assets/profile-14.jpg",
  "./assets/profile-15.jpg",
  "./assets/profile-16.jpg",
  "./assets/profile-17.jpg",
  "./assets/profile-18.jpg",
  "./assets/profile-19.jpg",
  "./assets/profile-20.jpg",
  "./assets/profile-21.jpg",
  "./assets/profile-22.jpg",
  "./assets/profile-23.jpg",
  "./assets/profile-24.jpg",
  "./assets/profile-25.jpg",
  "./assets/profile-26.jpg",
  "./assets/profile-27.jpg",
  "./assets/profile-28.jpg",
  "./assets/profile-29.jpg",
  "./assets/profile-30.jpg",
  "./assets/profile-31.jpg",
  "./assets/profile-32.jpg",
  "./assets/profile-33.jpg",
  "./assets/profile-34.jpg"
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) {
      return cache.addAll(ASSETS);
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) {
        if (k.indexOf("check-") === 0 && k !== CACHE) return caches.delete(k);
        return null;
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (event) {
  var req = event.request;
  if (req.method !== "GET") return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req).catch(function () {
        return caches.match("./index.html").then(function (r) {
          return r || caches.match("./");
        });
      })
    );
    return;
  }

  event.respondWith(
    caches.match(req).then(function (hit) {
      if (hit) return hit;
      return fetch(req).then(function (res) {
        if (res && res.status === 200 && res.type === "basic") {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put(req, copy); });
        }
        return res;
      }).catch(function () { return hit; });
    })
  );
});
