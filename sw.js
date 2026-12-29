// Offline support. Bump VERSION (and ?v= in index.html) on every change so iPads pick it up.
const VERSION = 'man-places-187';
const FILES = ['./', 'index.html', 'styles.css?v=187', 'config.js?v=187', 'manifest.webmanifest',
  'data/geo.js?v=187', 'data/places.js?v=187', 'data/places-states.js?v=187', 'data/places-physical.js?v=187',
  'data/places-cities.js?v=187', 'data/topics.js?v=187', 'data/us-cities.js?v=187', 'data/geo-sa.js?v=187', 'data/geo-eu.js?v=187', 'data/geo-af.js?v=187', 'data/geo-as.js?v=187', 'data/geo-an.js?v=187', 'data/geo-oc.js?v=187', 'data/sa-places.js?v=187', 'data/sa-states.js?v=187', 'data/sa-physical.js?v=187', 'data/sa-cities.js?v=187', 'data/sa-topics.js?v=187', 'data/eu.js?v=187', 'data/eu-states.js?v=187', 'data/eu-cities.js?v=187', 'data/af.js?v=187', 'data/af-states.js?v=187', 'data/as.js?v=187', 'data/as-states.js?v=187', 'data/an.js?v=187', 'data/oc.js?v=187', 'data/names.js?v=187', 'data/quotes.js?v=187', 'data/say.js?v=187', 'data/neighbors.js?v=187', 'data/land.js?v=187', 'data/cal.js?v=187', 'data/geo-cal.js?v=187', 'data/grc.js?v=187', 'data/geo-grc.js?v=187', 'data/river-arrows.js?v=187', 'data/na-where.js?v=187', 'js/mapotaur.js?v=187', 'js/map.js?v=187', 'js/srs.js?v=187', 'js/app.js?v=187', 'js/history.js?v=187', 'data/ancient.js?v=187', 'data/hist-world.js?v=187', 'data/hist-cards.js?v=187', 'data/hist-rulers.js?v=187', 'data/place-sources.js?v=187', 'data/city-pop.js?v=187', 'js/hist-world.js?v=187', 'data/hist-eras.js?v=187', 'js/hist-eras.js?v=187', 'data/hist-index.js?v=187', 'data/hist-quiz.js?v=187', 'data/hist-quiz-reg.js?v=187', 'js/characters.js?v=187', 'data/animals.js?v=187', 'data/animal-facts.js?v=187', 'js/cast.js?v=187', 'data/artifacts.js?v=187', 'js/artifacts.js?v=187', 'voices.md', 'data/history-events.js?v=187', 'data/history.js?v=187',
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
  // Animal photos, history dates and the zoomed-in map detail are kept once seen, so they work offline.
  e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(r => {
    if (r.ok && (url.pathname.includes('/img/animals/') || url.pathname.includes('/img/artifacts/') || url.pathname.includes('/img/sat/') || url.pathname.includes('/img/old/') || url.pathname.includes('/img/press/') || url.pathname.includes('/data/hist/') || url.pathname.includes('/data/hd/'))) { const copy = r.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); }
    return r;
  })));
});
