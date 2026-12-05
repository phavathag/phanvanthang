'use strict';
const scope = new URL(self.registration.scope);
const prefix = 'pvt-alpha:' + scope.pathname + ':';
const cacheName = prefix + 'v0.2.0-dev.4-content.2';
const app = new URL('index.html', scope).href;
const files = ['', 'index.html', 'manifest.webmanifest', 'assets/app-icon.svg'].map(p => new URL(p, scope).href);
self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName).then(cache => cache.addAll(files.map(url => new Request(url, {cache:'reload'})))));
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith(prefix) && key !== cacheName).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  const key = url.origin + url.pathname;
  if (url.origin !== scope.origin || !files.includes(key)) return;
  event.respondWith((async () => {
    const cache = await caches.open(cacheName);
    if (request.mode === 'navigate') {
      try {
        const response = await fetch(request);
        if (response.ok) return response;
        return (await cache.match(app)) || response;
      } catch (error) {
        const saved = await cache.match(app);
        if (saved) return saved;
        throw error;
      }
    }
    return (await cache.match(key)) || fetch(request);
  })());
});
