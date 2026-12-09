// Offline support. Bump VERSION (and ?v= in index.html) on every change so iPads pick it up.
const VERSION = 'man-places-14';
const FILES = ['./', 'index.html', 'styles.css?v=14', 'config.js?v=14', 'manifest.webmanifest',
  'data/geo.js?v=14', 'data/places.js?v=14', 'data/places-states.js?v=14', 'data/places-physical.js?v=14',
  'data/places-cities.js?v=14', 'data/topics.js?v=14', 'data/geo-sa.js?v=14', 'data/sa-places.js?v=14', 'data/sa-states.js?v=14', 'data/sa-physical.js?v=14', 'data/sa-cities.js?v=14', 'data/sa-topics.js?v=14', 'data/na-where.js?v=14', 'js/mapotaur.js?v=14', 'js/map.js?v=14', 'js/srs.js?v=14', 'js/app.js?v=14', 'js/history.js?v=14', 'js/characters.js?v=14', 'data/animals.js?v=14', 'data/animal-facts.js?v=14', 'js/cast.js?v=14', 'voices.md', 'data/history-events.js?v=14', 'data/history.js?v=14',
  'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return; // Supabase goes straight to the network
  // The page itself: network first, so a new version shows up; everything else: cache first.
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request).then(r => { const copy = r.clone(); caches.open(VERSION).then(c => c.put('index.html', copy)); return r; }).catch(() => caches.match('index.html')));
    return;
  }
  // Animal photos are kept once seen, so the card book works offline.
  e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(r => {
    if (r.ok && url.pathname.includes('/img/animals/')) { const copy = r.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); }
    return r;
  })));
});
