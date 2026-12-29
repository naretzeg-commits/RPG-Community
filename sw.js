// RPG Community çevrimdışı önbellek servisi (otomatik sürümlü: rpg-community-20261229).
const CACHE = 'rpg-community-20261229';
const ONBELLEK = ['./', './page.css', './araclar/', './bestiyer/', './kulupler/', './duyurular/', './data/arama-indeks.json'];
const BULTEN = [
  "./bulten/",
  "./assets/system.css",
  "./assets/ui/cards.css",
  "./assets/motion/motion.css",
  "./assets/backgrounds/backgrounds.css",
  "./assets/layout/layout.css",
  "./assets/icons/icon.css",
  "./assets/ui/base.css",
  "./page.css",
  "./assets/tools/bulten-sayfa.js?v=22",
  "./assets/tools/kulup-illeri.js",
  "./assets/tools/etkinlik.js",
  "./data/bulten.json?v=13",
  "./data/gunun-varliklari.json",
  "./data/bulten-etkinlikler.json"
];

self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await Promise.all([
      c.addAll(BULTEN),
      ...ONBELLEK.map(yol => c.add(yol).catch(() => {})),
    ]);
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (e) => {
  e.waitUntil(Promise.all([self.clients.claim(), caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('rpg-community-') && k !== CACHE).map((k) => caches.delete(k))))]));
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin) return;
  if (url.pathname.endsWith('.wasm') || url.pathname.endsWith('.pck') || url.pathname.includes('/araclar/ilk-oyun/ucuncu-tabak/')) return;

  // Filtreler tarayıcıda uygulanır. Her arama için aynı sayfayı tekrar saklama.
  const bulten = req.mode === 'navigate' && url.pathname === new URL('./bulten/', self.registration.scope).pathname;
  const anahtar = bulten ? url.origin + url.pathname : req;
  const duyuru = url.pathname === new URL('./data/bulten-etkinlikler.json', self.registration.scope).pathname;

  e.respondWith((async () => {
    let yanit = null;
    try {
      yanit = await fetch(req);
      if (yanit.ok && yanit.type === 'basic') {
        const kopya = yanit.clone();
        e.waitUntil(caches.open(CACHE).then((c) => c.put(anahtar, kopya)).catch(() => {}));
      }
      if (yanit.status < 500) return yanit;
      if (!bulten && !duyuru && !BULTEN.some((yol) => new URL(yol, self.registration.scope).href === url.href)) return yanit;
    } catch {
      yanit = null;
    }
    const c = await caches.open(CACHE);
    const kayit = await c.match(anahtar);
    if (kayit && duyuru) {
      const headers = new Headers(kayit.headers);
      headers.set('X-RPG-Cache', 'offline');
      return new Response(kayit.body, { headers });
    }
    if (kayit) return kayit;
    if (req.mode === 'navigate') {
      const anaSayfa = await c.match('./');
      if (anaSayfa) return anaSayfa;
    }
    return yanit || Response.error();
  })());
});
