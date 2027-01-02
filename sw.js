// Offline support. Bump VERSION (and ?v= in index.html) on every change so iPads pick it up.
const VERSION = 'man-places-190';
const FILES = ['./', 'index.html', 'styles.css?v=190', 'config.js?v=190', 'manifest.webmanifest',
  'data/geo.js?v=190', 'data/places.js?v=190', 'data/places-states.js?v=190', 'data/places-physical.js?v=190',
  'data/places-cities.js?v=190', 'data/topics.js?v=190', 'data/us-cities.js?v=190', 'data/geo-sa.js?v=190', 'data/geo-eu.js?v=190', 'data/geo-af.js?v=190', 'data/geo-as.js?v=190', 'data/geo-an.js?v=190', 'data/geo-oc.js?v=190', 'data/sa-places.js?v=190', 'data/sa-states.js?v=190', 'data/sa-physical.js?v=190', 'data/sa-cities.js?v=190', 'data/sa-topics.js?v=190', 'data/eu.js?v=190', 'data/eu-states.js?v=190', 'data/eu-cities.js?v=190', 'data/af.js?v=190', 'data/af-states.js?v=190', 'data/as.js?v=190', 'data/as-states.js?v=190', 'data/an.js?v=190', 'data/oc.js?v=190', 'data/names.js?v=190', 'data/quotes.js?v=190', 'data/say.js?v=190', 'data/neighbors.js?v=190', 'data/land.js?v=190', 'data/cal.js?v=190', 'data/geo-cal.js?v=190', 'data/grc.js?v=190', 'data/geo-grc.js?v=190', 'data/river-arrows.js?v=190', 'data/river-ways.js?v=190', 'data/na-where.js?v=190', 'js/mapotaur.js?v=190', 'js/map.js?v=190', 'js/srs.js?v=190', 'js/app.js?v=190', 'js/history.js?v=190', 'data/ancient.js?v=190', 'data/hist-world.js?v=190', 'data/hist-cards.js?v=190', 'data/hist-rulers.js?v=190', 'data/place-sources.js?v=190', 'data/city-pop.js?v=190', 'js/hist-world.js?v=190', 'data/hist-eras.js?v=190', 'js/hist-eras.js?v=190', 'data/hist-index.js?v=190', 'data/hist-quiz.js?v=190', 'data/hist-quiz-reg.js?v=190', 'js/characters.js?v=190', 'data/animals.js?v=190', 'data/animal-facts.js?v=190', 'js/cast.js?v=190', 'data/artifacts.js?v=190', 'js/artifacts.js?v=190', 'voices.md', 'data/history-events.js?v=190', 'data/history.js?v=190',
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
