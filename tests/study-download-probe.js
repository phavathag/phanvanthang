/* Browser QA only. Preserve native behavior; expose bounded numeric/boolean metadata, never data or URLs. */
(() => {
  const counts = {
    buttonClicks: 0, trustedButtonClicks: 0,
    jsonCreateCalls: 0, jsonCreates: 0, jsonCreateErrors: 0,
    backupAnchorCalls: 0, backupAnchorReturns: 0, backupAnchorErrors: 0,
    revokeCalls: 0
  };
  const limit = 32, records = [], active = new Map();
  const now = () => Math.round(globalThis.performance?.now() ?? Date.now());
  function remember(url) {
    const row = {id: counts.jsonCreates, buttonOrdinal: counts.buttonClicks,
      createdAtMs: now(), anchorCalledAtMs: null, anchorReturnedAtMs: null,
      anchorFailedAtMs: null, anchorConnected: null, activationAtClick: null,
      revokeCalledAtMs: null, revokedAtMs: null, revokeFailedAtMs: null};
    records.push(row); active.set(url, row);
    if (records.length > limit) {
      const oldest = records.shift();
      for (const [key, value] of active) if (value === oldest) active.delete(key);
    }
  }
  document.addEventListener('click', event => {
    const button = event.target?.closest?.('button');
    if (button?.textContent.trim() === 'T\u1ea3i JSON phi\u00ean h\u1ecdc') {
      counts.buttonClicks++;
      if (event.isTrusted) counts.trustedButtonClicks++;
    }
  }, true);
  const create = URL.createObjectURL;
  const revoke = URL.revokeObjectURL;
  const click = HTMLAnchorElement.prototype.click;
  URL.createObjectURL = function (...args) {
    const json = args[0] instanceof Blob && args[0].type === 'application/json';
    if (json) counts.jsonCreateCalls++;
    let result;
    try { result = Reflect.apply(create, this, args); }
    catch (error) {
      if (json) counts.jsonCreateErrors++;
      throw error;
    }
    if (json) { counts.jsonCreates++; remember(result); }
    return result;
  };
  URL.revokeObjectURL = function (...args) {
    counts.revokeCalls++;
    const row = active.get(args[0]);
    if (row) row.revokeCalledAtMs = now();
    let result;
    try { result = Reflect.apply(revoke, this, args); }
    catch (error) {
      if (row) row.revokeFailedAtMs = now();
      throw error;
    }
    if (row) { row.revokedAtMs = now(); active.delete(args[0]); }
    return result;
  };
  HTMLAnchorElement.prototype.click = function (...args) {
    const backup = this.download === 'pvt-study-v3.json' && this.href.startsWith('blob:');
    const row = backup ? active.get(this.href) : undefined;
    if (backup) counts.backupAnchorCalls++;
    if (row) {
      row.anchorCalledAtMs = now();
      row.anchorConnected = typeof this.isConnected === 'boolean' ? this.isConnected : null;
      row.activationAtClick = globalThis.navigator?.userActivation?.isActive ?? null;
    }
    let result;
    try { result = Reflect.apply(click, this, args); }
    catch (error) {
      if (backup) counts.backupAnchorErrors++;
      if (row) row.anchorFailedAtMs = now();
      throw error;
    }
    if (backup) counts.backupAnchorReturns++;
    if (row) row.anchorReturnedAtMs = now();
    return result;
  };
  window.__pvtStudyDownloadQA = () => ({...counts});
  window.__pvtStudyDownloadLifecycleQA = () => ({activeCount: active.size, records: records.map(row => ({...row}))});
})();
