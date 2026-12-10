// Offline support. Bump VERSION (and ?v= in index.html) on every change so iPads pick it up.
const VERSION = 'man-places-50';
const FILES = ['./', 'index.html', 'styles.css?v=50', 'config.js?v=50', 'manifest.webmanifest',
  'data/geo.js?v=50', 'data/places.js?v=50', 'data/places-states.js?v=50', 'data/places-physical.js?v=50',
  'data/places-cities.js?v=50', 'data/topics.js?v=50', 'data/us-cities.js?v=50', 'data/geo-sa.js?v=50', 'data/geo-eu.js?v=50', 'data/geo-af.js?v=50', 'data/geo-as.js?v=50', 'data/geo-an.js?v=50', 'data/geo-oc.js?v=50', 'data/sa-places.js?v=50', 'data/sa-states.js?v=50', 'data/sa-physical.js?v=50', 'data/sa-cities.js?v=50', 'data/sa-topics.js?v=50', 'data/eu.js?v=50', 'data/eu-states.js?v=50', 'data/eu-cities.js?v=50', 'data/af.js?v=50', 'data/as.js?v=50', 'data/an.js?v=50', 'data/oc.js?v=50', 'data/na-where.js?v=50', 'js/mapotaur.js?v=50', 'js/map.js?v=50', 'js/srs.js?v=50', 'js/app.js?v=50', 'js/history.js?v=50', 'js/characters.js?v=50', 'data/animals.js?v=50', 'data/animal-facts.js?v=50', 'js/cast.js?v=50', 'voices.md', 'data/history-events.js?v=50', 'data/history.js?v=50',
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
