// Offline support. Bump VERSION (and ?v= in index.html) on every change so iPads pick it up.
const VERSION = 'man-places-125';
const FILES = ['./', 'index.html', 'styles.css?v=125', 'config.js?v=125', 'manifest.webmanifest',
  'data/geo.js?v=125', 'data/places.js?v=125', 'data/places-states.js?v=125', 'data/places-physical.js?v=125',
  'data/places-cities.js?v=125', 'data/topics.js?v=125', 'data/us-cities.js?v=125', 'data/geo-sa.js?v=125', 'data/geo-eu.js?v=125', 'data/geo-af.js?v=125', 'data/geo-as.js?v=125', 'data/geo-an.js?v=125', 'data/geo-oc.js?v=125', 'data/sa-places.js?v=125', 'data/sa-states.js?v=125', 'data/sa-physical.js?v=125', 'data/sa-cities.js?v=125', 'data/sa-topics.js?v=125', 'data/eu.js?v=125', 'data/eu-states.js?v=125', 'data/eu-cities.js?v=125', 'data/af.js?v=125', 'data/af-states.js?v=125', 'data/as.js?v=125', 'data/as-states.js?v=125', 'data/an.js?v=125', 'data/oc.js?v=125', 'data/na-where.js?v=125', 'js/mapotaur.js?v=125', 'js/map.js?v=125', 'js/srs.js?v=125', 'js/app.js?v=125', 'js/history.js?v=125', 'data/ancient.js?v=125', 'data/hist-world.js?v=125', 'data/hist-cards.js?v=125', 'data/hist-rulers.js?v=125', 'data/place-sources.js?v=125', 'js/hist-world.js?v=125', 'data/hist-index.js?v=125', 'data/hist-quiz.js?v=125', 'data/hist-quiz-reg.js?v=125', 'js/characters.js?v=125', 'data/animals.js?v=125', 'data/animal-facts.js?v=125', 'js/cast.js?v=125', 'data/artifacts.js?v=125', 'js/artifacts.js?v=125', 'voices.md', 'data/history-events.js?v=125', 'data/history.js?v=125',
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
