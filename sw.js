// Service Worker v16.4.1 — Production WebApp PWA with Content-Hashed Cache (Quiet iOS)
const CACHE_NAME = 'cam-nang-kns-v16.4.1-7352c1cc';

// Tier 1: Critical App Shell (~500 KB) — atomic install so flaky mobile 4G never breaks offline install
const CRITICAL_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon-180.png',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-512.png',
  './assets/styles.min.css',
  './assets/css/app-theme.css',
  './vendor/lucide.min.js',
  './assets/js/theme-init.js',
  './assets/js/utils.js',
  './assets/js/modules/framework-data.js',
  './assets/js/modules/state-store.js',
  './assets/js/modules/idb-sync.js',
  './assets/js/modules/crypto-backup.js',
  './assets/js/modules/progress-insights.js',
  './assets/js/modules/calculators.js',
  './assets/js/modules/decision-trees.js',
  './assets/js/modules/templates-sos.js',
  './assets/js/modules/scenarios.js',
  './assets/js/modules/mobile-diagrams.js',
  './assets/js/modules/gestures.js',
  './assets/js/modules/backup-theme.js',
  './assets/js/modules/search-spotlight.js',
  './assets/js/modules/v12-enhancements.js',
  './assets/js/app.js',
  './assets/data/core.json'
];

// Tier 2: Full Offline Content Pack — warmed resiliently via Promise.allSettled in activate
const OPTIONAL_ASSETS = [
  './vendor/chart.umd.min.js',
  './assets/js/diagrams.js',
  './assets/data/templates.json',
  './assets/data/decision-trees.json',
  './assets/data/glossary.json',
  './assets/data/quizzes.json',
  './assets/data/scenarios/index.json',
  './assets/data/scenarios/eq.json',
  './assets/data/scenarios/comm.json',
  './assets/data/scenarios/think.json',
  './assets/data/scenarios/time.json',
  './assets/data/scenarios/finance.json',
  './assets/data/scenarios/health.json',
  './assets/data/scenarios/learn.json',
  './assets/data/scenarios/legal.json',
  './assets/data/pillars/eq.json',
  './assets/data/pillars/comm.json',
  './assets/data/pillars/think.json',
  './assets/data/pillars/time.json',
  './assets/data/pillars/finance.json',
  './assets/data/pillars/health.json',
  './assets/data/pillars/learn.json',
  './assets/data/pillars/legal.json',
  './assets/img/hero.webp',
  './assets/img/pillar-eq.webp',
  './assets/img/pillar-comm.webp',
  './assets/img/pillar-think.webp',
  './assets/img/pillar-time.webp',
  './assets/img/pillar-finance.webp',
  './assets/img/pillar-health.webp',
  './assets/img/pillar-learn.webp',
  './assets/img/pillar-legal.webp',
  './cam_nang_ky_nang_song_in_an_A4.pdf',
  './bo_the_hanh_dong_theo_persona_A4.pdf'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CRITICAL_ASSETS))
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
      .then(() => caches.open(CACHE_NAME).then((cache) =>
        Promise.allSettled(OPTIONAL_ASSETS.map((url) =>
          cache.match(url).then((hit) => hit || cache.add(url))
        ))
      ))
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const req = event.request;
  if (!req.url || !req.url.startsWith('http')) return;
  const isNav = req.mode === 'navigate' || (req.headers.get('accept') || '').includes('text/html');

  event.respondWith(
    caches.match(req, { ignoreSearch: isNav }).then((cached) => {
      if (cached) {
        return cached;
      }
      return fetch(req).then((networkRes) => {
        const sameOrigin = new URL(req.url).origin === self.location.origin;
        if (sameOrigin && networkRes && networkRes.status === 200) {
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
