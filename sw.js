// Service Worker — Offline-First PWA Bundle (Auto-versioned by cms/build_from_cms.js)
const CACHE_NAME = 'cam-nang-kns-v7.0.2-74b883e8';
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon-180.png',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-512.png',
  './assets/styles.min.css',
  './assets/js/utils.js',
  './assets/js/diagrams.js',
  './assets/data/core.json',
  './assets/data/scenarios.json',
  './assets/data/quizzes.json',
  './assets/data/pillars/eq.json',
  './assets/data/pillars/comm.json',
  './assets/data/pillars/think.json',
  './assets/data/pillars/time.json',
  './assets/data/pillars/finance.json',
  './assets/data/pillars/health.json',
  './assets/data/pillars/learn.json',
  './assets/data/pillars/legal.json',
  './cam_nang_ky_nang_song_in_an_A4.pdf',
  './bo_the_hanh_dong_theo_persona_A4.pdf',
  './assets/img/hero.webp',
  './assets/img/pillar-eq.webp',
  './assets/img/pillar-comm.webp',
  './assets/img/pillar-think.webp',
  './assets/img/pillar-time.webp',
  './assets/img/pillar-finance.webp',
  './assets/img/pillar-health.webp',
  './assets/img/pillar-learn.webp',
  './assets/img/pillar-legal.webp',
  './vendor/chart.umd.min.js',
  './vendor/lucide.min.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS))
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const req = event.request;
  const isNav = req.mode === 'navigate' || (req.headers.get('accept') || '').includes('text/html');

  event.respondWith(
    caches.match(req).then((cached) => {
      if (cached) {
        return cached;
      }
      return fetch(req).then((networkRes) => {
        if (networkRes && (networkRes.status === 200 || networkRes.type === 'opaque')) {
          const copy = networkRes.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
        }
        return networkRes;
      }).catch(() => {
        if (isNav) return caches.match('./index.html');
        return new Response('', { status: 504, statusText: 'Offline' });
      });
    })
  );
});
