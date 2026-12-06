/* Browser QA only. Preserve native download behavior; record counts, never data or URLs. */
(() => {
  const counts = {
    buttonClicks: 0, trustedButtonClicks: 0,
    jsonCreateCalls: 0, jsonCreates: 0, jsonCreateErrors: 0,
    backupAnchorCalls: 0, backupAnchorReturns: 0, backupAnchorErrors: 0,
    revokeCalls: 0
  };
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
    try {
      const result = Reflect.apply(create, this, args);
      if (json) counts.jsonCreates++;
      return result;
    } catch (error) {
      if (json) counts.jsonCreateErrors++;
      throw error;
    }
  };
  URL.revokeObjectURL = function (...args) {
    counts.revokeCalls++;
    return Reflect.apply(revoke, this, args);
  };
  HTMLAnchorElement.prototype.click = function (...args) {
    const backup = this.download === 'pvt-study-v3.json' && this.href.startsWith('blob:');
    if (backup) counts.backupAnchorCalls++;
    try {
      const result = Reflect.apply(click, this, args);
      if (backup) counts.backupAnchorReturns++;
      return result;
    } catch (error) {
      if (backup) counts.backupAnchorErrors++;
      throw error;
    }
  };
  window.__pvtStudyDownloadQA = () => ({...counts});
})();
