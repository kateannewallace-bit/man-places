// Offline support. Bump VERSION (and ?v= in index.html) on every change so iPads pick it up.
const VERSION = 'man-places-92';
const FILES = ['./', 'index.html', 'styles.css?v=92', 'config.js?v=92', 'manifest.webmanifest',
  'data/geo.js?v=92', 'data/places.js?v=92', 'data/places-states.js?v=92', 'data/places-physical.js?v=92',
  'data/places-cities.js?v=92', 'data/topics.js?v=92', 'data/us-cities.js?v=92', 'data/geo-sa.js?v=92', 'data/geo-eu.js?v=92', 'data/geo-af.js?v=92', 'data/geo-as.js?v=92', 'data/geo-an.js?v=92', 'data/geo-oc.js?v=92', 'data/sa-places.js?v=92', 'data/sa-states.js?v=92', 'data/sa-physical.js?v=92', 'data/sa-cities.js?v=92', 'data/sa-topics.js?v=92', 'data/eu.js?v=92', 'data/eu-states.js?v=92', 'data/eu-cities.js?v=92', 'data/af.js?v=92', 'data/as.js?v=92', 'data/an.js?v=92', 'data/oc.js?v=92', 'data/na-where.js?v=92', 'js/mapotaur.js?v=92', 'js/map.js?v=92', 'js/srs.js?v=92', 'js/app.js?v=92', 'js/history.js?v=92', 'data/ancient.js?v=92', 'data/hist-world.js?v=92', 'data/hist-cards.js?v=92', 'data/hist-rulers.js?v=92', 'data/place-sources.js?v=92', 'js/hist-world.js?v=92', 'data/hist-index.js?v=92', 'data/hist-quiz.js?v=92', 'data/hist-quiz-reg.js?v=92', 'js/characters.js?v=92', 'data/animals.js?v=92', 'data/animal-facts.js?v=92', 'js/cast.js?v=92', 'voices.md', 'data/history-events.js?v=92', 'data/history.js?v=92',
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
    if (r.ok && (url.pathname.includes('/img/animals/') || url.pathname.includes('/data/hist/'))) { const copy = r.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); }
    return r;
  })));
});
