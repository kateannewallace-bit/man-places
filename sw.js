// Offline support. Bump VERSION (and ?v= in index.html) on every change so iPads pick it up.
const VERSION = 'man-places-159';
const FILES = ['./', 'index.html', 'styles.css?v=159', 'config.js?v=159', 'manifest.webmanifest',
  'data/geo.js?v=159', 'data/places.js?v=159', 'data/places-states.js?v=159', 'data/places-physical.js?v=159',
  'data/places-cities.js?v=159', 'data/topics.js?v=159', 'data/us-cities.js?v=159', 'data/geo-sa.js?v=159', 'data/geo-eu.js?v=159', 'data/geo-af.js?v=159', 'data/geo-as.js?v=159', 'data/geo-an.js?v=159', 'data/geo-oc.js?v=159', 'data/sa-places.js?v=159', 'data/sa-states.js?v=159', 'data/sa-physical.js?v=159', 'data/sa-cities.js?v=159', 'data/sa-topics.js?v=159', 'data/eu.js?v=159', 'data/eu-states.js?v=159', 'data/eu-cities.js?v=159', 'data/af.js?v=159', 'data/af-states.js?v=159', 'data/as.js?v=159', 'data/as-states.js?v=159', 'data/an.js?v=159', 'data/oc.js?v=159', 'data/cal.js?v=159', 'data/geo-cal.js?v=159', 'data/na-where.js?v=159', 'js/mapotaur.js?v=159', 'js/map.js?v=159', 'js/srs.js?v=159', 'js/app.js?v=159', 'js/history.js?v=159', 'data/ancient.js?v=159', 'data/hist-world.js?v=159', 'data/hist-cards.js?v=159', 'data/hist-rulers.js?v=159', 'data/place-sources.js?v=159', 'js/hist-world.js?v=159', 'data/hist-eras.js?v=159', 'js/hist-eras.js?v=159', 'data/hist-index.js?v=159', 'data/hist-quiz.js?v=159', 'data/hist-quiz-reg.js?v=159', 'js/characters.js?v=159', 'data/animals.js?v=159', 'data/animal-facts.js?v=159', 'js/cast.js?v=159', 'data/artifacts.js?v=159', 'js/artifacts.js?v=159', 'voices.md', 'data/history-events.js?v=159', 'data/history.js?v=159',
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
    if (r.ok && (url.pathname.includes('/img/animals/') || url.pathname.includes('/img/artifacts/') || url.pathname.includes('/data/hist/') || url.pathname.includes('/data/hd/'))) { const copy = r.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); }
    return r;
  })));
});
