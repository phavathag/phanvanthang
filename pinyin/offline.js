'use strict';
(() => {
  const CACHE = 'pvt-pinyin-offline-v1';
  const button = document.getElementById('downloadOffline');
  const progress = document.getElementById('offlineProgress');
  const status = document.getElementById('offlineStatus');
  const source = document.getElementById('source');
  const groups = Object.values(window.PINYIN_DATA.groups);
  const paths = ['index.html','style.css','data.js','app.js','offline.js','sw.js',
    ...groups.map(group => 'audio/' + group + '.js')];
  const urls = paths.map(path => new URL(path, location.href).href);
  let busy = false;
  let ready = false;

  function report(message) { status.textContent = message; }
  function setProgress(count) {
    progress.max = urls.length;
    progress.value = count;
    progress.setAttribute('aria-valuetext', count + '/' + urls.length + ' tệp');
  }
  async function countSaved(cache) {
    const found = await Promise.all(urls.map(url => cache.match(url)));
    return found.filter(Boolean).length;
  }
  function chooseOffline() {
    if (source.value !== 'offline') {
      source.value = 'offline';
      source.dispatchEvent(new Event('change'));
    }
  }
  function showComplete() {
    setProgress(urls.length);
    button.textContent = '✓ Đã tải đủ âm thanh offline';
    button.disabled = true;
    report('100% · Đã lưu đủ 24 tệp âm thanh (1.636 mẫu) và giao diện. Có thể mở lại trang này khi mất mạng trên cùng trình duyệt.');
    chooseOffline();
  }

  async function initialise() {
    if (location.protocol === 'file:') {
      button.disabled = true;
      report('Bạn đang mở bản tải về máy. Giữ nguyên thư mục audio/ và chọn Giọng máy offline để nghe không cần mạng.');
      chooseOffline();
      return;
    }
    if (!('serviceWorker' in navigator) || !('caches' in window)) {
      report('Trình duyệt không hỗ trợ lưu offline. Hãy tải bản ZIP ở bên cạnh và giải nén.');
      return;
    }
    try {
      const existing = await navigator.serviceWorker.getRegistration(location.href);
      if (!existing || !existing.active || navigator.onLine !== false) {
        try { await navigator.serviceWorker.register('./sw.js', {scope:'./', updateViaCache:'none'}); }
        catch (error) { if (!existing || !existing.active) throw error; }
      }
      await navigator.serviceWorker.ready;
      const cache = await caches.open(CACHE);
      const count = await countSaved(cache);
      ready = true;
      setProgress(count);
      if (count === urls.length) showComplete();
      else {
        button.disabled = false;
        report(count ? 'Đã lưu ' + count + '/' + urls.length + ' tệp. Bấm để tải tiếp.'
          : 'Tải một lần khi có mạng để lưu đủ 1.636 mẫu và giao diện trên trình duyệt này.');
        if (navigator.onLine === false) chooseOffline();
      }
    } catch (error) {
      report('Không thể bật chế độ lưu offline. Hãy mở trang qua HTTPS hoặc tải bản ZIP.');
    }
  }

  button.addEventListener('click', async () => {
    if (!ready || busy) return;
    busy = true;
    button.disabled = true;
    button.textContent = 'Đang tải dữ liệu…';
    let cache;
    let count = 0;
    // Ask for persistent storage when supported. Browsers may deny the request.
    try { if (navigator.storage && navigator.storage.persist) await navigator.storage.persist(); }
    catch (_) {}
    try {
      cache = await caches.open(CACHE);
      count = await countSaved(cache);
      setProgress(count);
      for (let i = 0; i < urls.length; i++) {
        const url = urls[i];
        if (await cache.match(url)) continue;
        const response = await fetch(url, {cache:'reload', credentials:'same-origin'});
        if (!response.ok || response.type === 'opaque') throw new Error(paths[i]);
        // GitHub Pages can serve an HTML error page for a missing script.
        if (paths[i].endsWith('.js') && (response.headers.get('Content-Type') || '').includes('text/html')) {
          throw new Error(paths[i]);
        }
        await cache.put(url, response);
        count++;
        setProgress(count);
        report('Đang tải ' + count + '/' + urls.length + ' tệp · ' + Math.floor(count * 100 / urls.length) + '%');
      }
      const verified = await countSaved(cache);
      if (verified !== urls.length) throw new Error('Thiếu dữ liệu');
      showComplete();
    } catch (error) {
      if (cache) {
        try { count = await countSaved(cache); } catch (_) {}
      }
      setProgress(count);
      report('Chưa tải xong (' + count + '/' + urls.length + ' tệp). Kiểm tra mạng và dung lượng rồi bấm tải tiếp; phần đã lưu vẫn được giữ.');
      button.textContent = 'Tải tiếp âm thanh offline';
      button.disabled = false;
    } finally { busy = false; }
  });
  window.addEventListener('offline', chooseOffline);
  initialise();
})();
