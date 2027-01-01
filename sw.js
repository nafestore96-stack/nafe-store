// Self-destructing service worker: the old catalogue moved to /store/.
self.addEventListener('install', function () { self.skipWaiting(); });

self.addEventListener('activate', function (event) {
  event.waitUntil((async function () {
    try { await self.clients.claim(); } catch (e) {}
    try {
      const keys = await caches.keys();
      await Promise.all(keys.map(function (k) { return caches.delete(k); }));
    } catch (e) {}
    try { await self.registration.unregister(); } catch (e) {}
    try {
      const list = await self.clients.matchAll({ type: 'window' });
      list.forEach(function (c) { c.navigate('https://nafestore96-stack.github.io/store/'); });
    } catch (e) {}
  })());
});

self.addEventListener('fetch', function () { /* network only: no cached responses */ });
