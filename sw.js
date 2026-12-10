// Offline support. Bump VERSION (and ?v= in index.html) on every change so iPads pick it up.
const VERSION = 'man-places-122';
const FILES = ['./', 'index.html', 'styles.css?v=122', 'config.js?v=122', 'manifest.webmanifest',
  'data/geo.js?v=122', 'data/places.js?v=122', 'data/places-states.js?v=122', 'data/places-physical.js?v=122',
  'data/places-cities.js?v=122', 'data/topics.js?v=122', 'data/us-cities.js?v=122', 'data/geo-sa.js?v=122', 'data/geo-eu.js?v=122', 'data/geo-af.js?v=122', 'data/geo-as.js?v=122', 'data/geo-an.js?v=122', 'data/geo-oc.js?v=122', 'data/sa-places.js?v=122', 'data/sa-states.js?v=122', 'data/sa-physical.js?v=122', 'data/sa-cities.js?v=122', 'data/sa-topics.js?v=122', 'data/eu.js?v=122', 'data/eu-states.js?v=122', 'data/eu-cities.js?v=122', 'data/af.js?v=122', 'data/af-states.js?v=122', 'data/as.js?v=122', 'data/as-states.js?v=122', 'data/an.js?v=122', 'data/oc.js?v=122', 'data/na-where.js?v=122', 'js/mapotaur.js?v=122', 'js/map.js?v=122', 'js/srs.js?v=122', 'js/app.js?v=122', 'js/history.js?v=122', 'data/ancient.js?v=122', 'data/hist-world.js?v=122', 'data/hist-cards.js?v=122', 'data/hist-rulers.js?v=122', 'data/place-sources.js?v=122', 'js/hist-world.js?v=122', 'data/hist-index.js?v=122', 'data/hist-quiz.js?v=122', 'data/hist-quiz-reg.js?v=122', 'js/characters.js?v=122', 'data/animals.js?v=122', 'data/animal-facts.js?v=122', 'js/cast.js?v=122', 'data/artifacts.js?v=122', 'js/artifacts.js?v=122', 'voices.md', 'data/history-events.js?v=122', 'data/history.js?v=122',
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
  // Animal photos and history dates are kept once seen, so they work offline.
  e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(r => {
    if (r.ok && (url.pathname.includes('/img/animals/') || url.pathname.includes('/img/artifacts/') || url.pathname.includes('/data/hist/'))) { const copy = r.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); }
    return r;
  })));
});
