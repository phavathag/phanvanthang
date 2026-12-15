'use strict';
// Keep this cache name in sync with offline.js. Do not remove older caches:
// they may be the user's only locally saved copy until a new download completes.
const CACHE = 'pvt-pinyin-offline-v1';
const ROOT = new URL(self.registration.scope);
const asset = path => new URL(path, ROOT).href;

self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));

self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== ROOT.origin ||
      !url.pathname.startsWith(ROOT.pathname) || request.headers.has('Range')) return;

  const relative = url.pathname.slice(ROOT.pathname.length);
  const isPage = relative === '' || relative === 'index.html';
  const isAudio = /^audio\/[a-z]+\.js$/.test(relative);
  const isCore = ['style.css','data.js','app.js','offline.js','sw.js'].includes(relative);
  if (!isPage && !isAudio && !isCore) return;

  event.respondWith((async () => {
    let saved;
    try {
      const cache = await caches.open(CACHE);
      saved = await cache.match(asset(isPage ? 'index.html' : relative));
    } catch (_) { /* A storage error must not prevent normal online access. */ }
    // Audio bundles are immutable for this release. Prefer the verified local copy.
    if (isAudio && saved && request.cache !== 'reload') return saved;
    try {
      const response = await fetch(request);
      if (response.ok || !saved) return response;
      return saved;
    } catch (error) {
      if (saved) return saved;
      throw error;
    }
  })());
});
