// Offline support. Bump VERSION (and ?v= in index.html) on every change so iPads pick it up.
const VERSION = 'man-places-5';
const FILES = ['./', 'index.html', 'styles.css?v=5', 'config.js?v=5', 'manifest.webmanifest',
  'data/geo.js?v=5', 'data/places.js?v=5', 'data/places-states.js?v=5', 'data/places-physical.js?v=5',
  'data/places-cities.js?v=5', 'data/topics.js?v=5', 'js/mapotaur.js?v=5', 'js/map.js?v=5', 'js/srs.js?v=5', 'js/app.js?v=5', 'js/history.js?v=5', 'data/history-events.js?v=5', 'data/history.js?v=5',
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
  e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request)));
});
