// Retires the service worker left behind by the old Jekyll (Chirpy) site.
// That worker served every request cache first and stored every response
// forever, including 404s, so returning visitors kept getting stale pages.
// Browsers check /sw.js for updates on navigation and pick up this version,
// which clears all caches, unregisters itself and reloads any open tabs.
self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.map((key) => caches.delete(key)));
    await self.registration.unregister();
    const clients = await self.clients.matchAll({ type: 'window' });
    clients.forEach((client) => client.navigate(client.url));
  })());
});
