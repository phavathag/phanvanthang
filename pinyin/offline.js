'use strict';
(() => {
  // No download button and no mandatory bulk download.
  // Normal playback works directly from the repository even without a worker.
  const oldPanel = document.querySelector('.offline-panel');
  if (oldPanel) oldPanel.hidden = true;
  if (!('serviceWorker' in navigator) || !('caches' in window) ||
      location.protocol === 'file:') return;

  const CACHE = 'pvt-pinyin-offline-v1';
  async function initialise() {
    try {
      const existing = await navigator.serviceWorker.getRegistration(location.href);
      if (!existing || !existing.active || navigator.onLine !== false) {
        try { await navigator.serviceWorker.register('./sw.js', {scope:'./', updateViaCache:'none'}); }
        catch (error) { if (!existing || !existing.active) throw error; }
      }
      await navigator.serviceWorker.ready;
      // Save the lightweight app shell automatically. Audio is fetched as needed.
      if (navigator.onLine === false) return;
      const cache = await caches.open(CACHE);
      const files = ['index.html','style.css','data.js','app.js','offline.js','sw.js'];
      await Promise.allSettled(files.map(async path => {
        const url = new URL(path, location.href).href;
        const response = await fetch(url, {credentials:'same-origin',cache:'reload'});
        if (response.ok && response.type !== 'opaque' &&
            (path === 'index.html' || !(response.headers.get('Content-Type') || '').includes('text/html'))) {
          await cache.put(url, response);
        }
      }));
    } catch (_) { /* A cache failure must not affect the chart. */ }
  }
  initialise();
})();
