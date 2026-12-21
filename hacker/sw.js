// كاش خاص بتطبيق «مهاب جوكر» لوحده، عشان ميتلخبطش مع كاش الستور ولا البروفايل.
const CACHE = 'mohab-joker-hacker-v35';
const ASSETS = [
    './',
    './index.html',
    './style.css?v=34',
    './app.js?v=34',
    './vendor/libphonenumber-max.min.js?v=34',
    './vendor/qrcode.min.js?v=34',
    './manifest.webmanifest',
    './icons/icon-192.png',
    './icons/icon-512.png',
    './icons/maskable-512.png',
    './img/stories-mask.webp',
    './img/attacks-shield.webp',
    './img/train-card.webp',
    './img/quiz-terminal.webp'
];

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE)
            .then((cache) => cache.addAll(ASSETS))
            .then(() => self.skipWaiting())
    );
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys()
            .then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))))
            .then(() => self.clients.claim())
    );
});

// الشل من الكاش فورًا، وفي نفس الوقت بنجيب نسخة جديدة من الشبكة ونحدّث الكاش
// عشان التطبيق يفتح أوفلاين ويبقى محدّث أول ما النت يرجع.
self.addEventListener('fetch', (event) => {
    const request = event.request;
    if (request.method !== 'GET') return;

    const url = new URL(request.url);
    if (url.origin !== self.location.origin) return;

    if (request.mode === 'navigate') {
        // الصفحة نفسها: بنجيبها من الشبكة الأول عشان أي تحديث يبان فورًا،
        // ولو مفيش نت بنفتح من الكاش (أوفلاين).
        event.respondWith(
            fetch(request)
                .then((response) => {
                    const copy = response.clone();
                    caches.open(CACHE).then((cache) => cache.put('./index.html', copy));
                    return response;
                })
                .catch(() => caches.match('./index.html').then((cached) => cached || caches.match('./')))
        );
        return;
    }

    event.respondWith(
        caches.match(request).then((cached) => {
            const network = fetch(request)
                .then((response) => {
                    const copy = response.clone();
                    caches.open(CACHE).then((cache) => cache.put(request, copy));
                    return response;
                })
                .catch(() => cached);
            return cached || network;
        })
    );
});

// تذكير يومي: بيتبعت من الصفحة نفسها وهي مفتوحة (مفيش سيرفر push)
self.addEventListener('notificationclick', (event) => {
    event.notification.close();
    event.waitUntil(
        self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
            for (const client of list) {
                if ('focus' in client) return client.focus();
            }
            if (self.clients.openWindow) return self.clients.openWindow('./');
        })
    );
});
