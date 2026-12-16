const CACHE_PREFIX = 'maan-aqdar:';
const CACHE = CACHE_PREFIX + "53178bf4b481a1ed";
const ASSETS = ["./","./Cairo-OFL.txt","./icon-192.png","./icon-512.png","./icon-maskable.png","./index-BoPZxS2R.js","./index-DnA6s-EC.css","./index.html","./manifest.webmanifest"];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith(CACHE_PREFIX) && key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  if(event.request.method !== 'GET' || !event.request.url.startsWith(self.registration.scope)) return;
  event.respondWith(caches.open(CACHE).then(async cache => {
    if (event.request.mode === 'navigate') {
      try { return await fetch(event.request, { cache: 'no-store' }); } catch { return cache.match('./index.html'); }
    }
    return await cache.match(event.request) || fetch(event.request, { cache: 'no-store' });
  }));
});
