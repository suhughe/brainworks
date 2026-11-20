// Brainworks offline support (service worker).
// With internet: loads the newest index.html, waiting up to 2.5 seconds for it.
// In airplane mode or with a weak connection: opens the copy saved on the device right away.
const CACHE = 'brainworks-v2';
const PAGE = './index.html';
const EXTRAS = ['./manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png'];

// Download a file completely and return a maker of clean copies (never a redirected or half-finished response).
async function grab(url, fallbackType) {
  const res = await fetch(url, { cache: 'no-cache' });
  if (!res.ok) throw new Error(url + ' ' + res.status);
  const body = await res.blob();
  const type = res.headers.get('Content-Type') || fallbackType || '';
  return () => new Response(body, { status: 200, headers: type ? { 'Content-Type': type } : {} });
}
async function refreshPage() {
  const make = await grab(PAGE, 'text/html; charset=utf-8');
  const cache = await caches.open(CACHE);
  await cache.put(PAGE, make());
  return make();
}

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    await refreshPage();                                   // the app itself must be saved, or the install is retried later
    const cache = await caches.open(CACHE);
    await Promise.all(EXTRAS.map(u => grab(u).then(make => cache.put(u, make())).catch(() => null)));   // icons are optional
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k.indexOf('brainworks-') === 0 && k !== CACHE).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  const scope = new URL('./', self.location.href).pathname;
  const isPage = url.pathname === scope || url.pathname === scope + 'index.html';

  if (isPage) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      const saved = await cache.match(PAGE);
      const fresh = refreshPage();
      event.waitUntil(fresh.catch(() => {}));              // keep downloading the new version even if we answer from the saved copy
      if (!saved) {
        try { return await fresh; }
        catch (err) { return new Response('<meta charset="utf-8"><h1>Brainworks</h1><p>Connect to the internet once so the app can save itself.</p>', { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } }); }
      }
      const wait = new Promise(resolve => setTimeout(() => resolve(null), 2500));
      const winner = await Promise.race([fresh.catch(() => null), wait]);
      return winner || saved;
    })());
    return;
  }

  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const hit = await cache.match(req, { ignoreSearch: true });
    if (hit) return hit;
    try {
      const res = await fetch(req);
      if (res && res.ok) cache.put(req, res.clone()).catch(() => {});
      return res;
    } catch (err) {
      return new Response('', { status: 504 });
    }
  })());
});
