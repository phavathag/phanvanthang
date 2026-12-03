/** Strict validation of the isolated React checkpoint, before any CAS mutation. */
import type {Catalog} from '../../src/core/learning.ts';
import type {AtomicBackend,StoredSnapshot} from '../../src/review/storage.ts';
import {validatePreserved} from '../../src/backup-input.ts';

const record=(x:unknown):x is Record<string,unknown>=>x!==null&&typeof x==='object'&&Object.getPrototypeOf(x)===Object.prototype;

function assertStored(raw:unknown,catalog:Catalog):asserts raw is StoredSnapshot {
  if(!record(raw)||Object.keys(raw).length!==3||!Object.hasOwn(raw,'format')||
    !Object.hasOwn(raw,'revision')||!Object.hasOwn(raw,'state')||
    raw.format!=='pvt-review-v3'||typeof raw.revision!=='number'||
    !Number.isSafeInteger(raw.revision)||raw.revision<1||!record(raw.state)||raw.state.schema!==3){
    throw Error('Unsupported preview checkpoint');
  }
  validatePreserved({app:'phanvanthang',state:raw.state},catalog);
}

/** Reject unsupported data instead of passing a lossy projection to the store.
 * Existing records are validated inside the atomic change callback too, not
 * only during the initial read. This wrapper never opens a database itself.
 */
export function guardPreviewBackend(catalog:Catalog,backend:AtomicBackend):AtomicBackend {
  return {
    async read(){
      const raw=await backend.read();
      if(raw!==undefined)assertStored(raw,catalog);
      return raw;
    },
    async change(update){
      const saved=await backend.change(current=>{
        if(current!==undefined)assertStored(current,catalog);
        const next=update(current);
        assertStored(next,catalog);
        return next;
      });
      assertStored(saved,catalog);
      return saved;
    },
    close(){backend.close()}
  };
}
