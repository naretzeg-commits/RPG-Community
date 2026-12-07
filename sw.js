// RPG Community çevrimdışı önbellek servisi (otomatik sürümlü: rpg-community-20261207).
const CACHE = 'rpg-community-20261207-2';
const ONBELLEK = [
  './',
  './page.css',
  './assets/system.css',
  './assets/system.js',
  './assets/motion/motion.css',
  './assets/motion/motion.js',
  './araclar/',
  './bestiyer/',
  './kulupler/',
  './duyurular/',
  './profil/',
  './data/arama-indeks.json',
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ONBELLEK)).catch(() => {}));
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))));
  self.clients.claim();
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || !req.url.startsWith(self.location.origin)) return;
  e.respondWith(
    fetch(req)
      .then((res) => {
        if (res.ok && res.type === 'basic') {
          const kopya = res.clone();
          caches.open(CACHE).then((c) => c.put(req, kopya)).catch(() => {});
        }
        return res;
      })
      .catch(() => caches.match(req).then((r) => r || (req.mode === 'navigate' ? caches.match('./') : undefined)))
  );
});
