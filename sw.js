// Caches all the apps (scoreboard, killer, ladder) so it opens with no signal in the sports hall.
const CACHE = 'scoreboards-v7';
const FILES = ['./', 'index.html', 'manifest.json', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'fonts/bc-600.woff2', 'fonts/bc-800.woff2',
  'killer/', 'killer/index.html', 'killer/manifest.json', 'killer/icon-180.png', 'killer/icon-192.png', 'killer/icon-512.png',
  'ladder/', 'ladder/index.html', 'ladder/manifest.json', 'ladder/icon-180.png', 'ladder/icon-192.png', 'ladder/icon-512.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// Network first so updates arrive; fall back to the cache when offline.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request).then(r => {
      const copy = r.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy));
      return r;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
