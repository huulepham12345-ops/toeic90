/* TOEIC 90 – Service Worker (offline-first PWA) */
const CACHE = 'toeic90-v3';
const FILES = [
  './',
  './index.html',
  './style.css',
  './app.js',
  './manifest.webmanifest',
  './icon.svg',
  './data-vocab.js',
  './data-grammar.js',
  './data-listening.js',
  './data-reading.js',
  './data-speaking.js',
  './data-plan.js'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  /* Giọng đọc dự phòng trực tuyến: proxy cùng origin tới Google TTS (không gửi Referer) */
  if (url.pathname.endsWith('/tts')) {
    const q = url.searchParams.get('q') || '';
    const tl = (url.searchParams.get('tl') || 'en').replace(/[^a-zA-Z-]/g, '') || 'en';
    if (!q || q.length > 400) { e.respondWith(new Response('bad request', { status: 400 })); return; }
    const target = 'https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=' + tl + '&q=' + encodeURIComponent(q);
    e.respondWith(fetch(target, { mode: 'no-cors', referrerPolicy: 'no-referrer', headers: { 'Accept': '*/*' } }).catch(() => new Response('offline', { status: 502 })));
    return;
  }
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req).then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put('./index.html', copy)).catch(() => {});
        return res;
      }).catch(() => caches.match('./index.html'))
    );
    return;
  }
  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then((cached) => {
      const net = fetch(req).then((res) => {
        if (res && res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
        }
        return res;
      }).catch(() => cached || caches.match('./index.html'));
      return cached || net;
    })
  );
});
