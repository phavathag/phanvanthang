'use strict';
// Reuse previously saved audio; never delete the user's existing offline data.
const CACHE = 'pvt-pinyin-offline-v1';
const ROOT = new URL(self.registration.scope);
const asset = path => new URL(path, ROOT).href;
const CORE = ['style.css','data.js','app.js','offline.js','sw.js'];

self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));

self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== ROOT.origin ||
      !url.pathname.startsWith(ROOT.pathname) || request.headers.has('Range')) return;
  const relative = url.pathname.slice(ROOT.pathname.length);
  const isPage = relative === '' || relative === 'index.html';
  const isAudio = /^(?:audio\/[a-z]+\.js|human-audio\/cmn-[a-z0-9_-]+\.mp3)$/.test(relative);
  if (!isPage && !isAudio && !CORE.includes(relative)) return;
  const key = asset(isPage ? 'index.html' : relative);

  event.respondWith((async () => {
    let cache, saved;
    try {
      cache = await caches.open(CACHE);
      saved = await cache.match(key);
    } catch (_) { /* Storage is optional; online use must still work. */ }

    // Audio files are served from our own GitHub Pages directory.
    // Automatically cache only the groups the visitor actually plays.
    if (isAudio && saved && request.cache !== 'reload') return saved;
    try {
      const response = await fetch(request);
      if (!response.ok) return saved || response;
      if (cache && response.type !== 'opaque' &&
          (isPage || !(response.headers.get('Content-Type') || '').includes('text/html'))) {
        try { await cache.put(key, response.clone()); } catch (_) {}
      }
      return response;
    } catch (error) {
      if (saved) return saved;
      throw error;
    }
  })());
});
