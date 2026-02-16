const CACHE_NAME = 'mrno-cache-v1';
const ASSETS = [
  '/',
  'index.html',
  'mrno.html',
  'http://maxmusiclab.free.fr/bureau.jpg',
  'http://maxmusiclab.free.fr/mrno.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS)));
});

self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then(response => response || fetch(e.request))
  );
});