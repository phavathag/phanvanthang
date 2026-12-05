/** V3 atomic persistence boundary. Never write to the V1/V2 databases. */
import type { Catalog } from '../core/learning.ts';
import type { StateV3 } from './state.ts';
import { validatePreserved } from '../backup-input.ts';
export const V3_DATABASE = 'pvt-learning-v3';
const STORE = 'data';
const KEY = 'state';
export type Snapshot = { revision: number; state: StateV3 };
export type StoredSnapshot = Snapshot & { format: 'pvt-review-v3' };
export interface AtomicBackend {
  read(): Promise<unknown | undefined>;
  change(update: (current: unknown | undefined) => StoredSnapshot): Promise<StoredSnapshot>;
  close(): void;
}
export class RevisionConflict extends Error {
  constructor() { super('Stored progress changed in another session. Reload before saving.'); this.name = 'RevisionConflict'; }
}
const envelope = (state: unknown) => ({app:'phanvanthang',state});
const record = (x: unknown): x is Record<string, unknown> => x!==null && typeof x==='object' && Object.getPrototypeOf(x)===Object.prototype;
// Reject unsupported fields before the schema projection can discard them.
function readStored(raw: unknown, catalog: Catalog): Snapshot {
  if(!record(raw)||Object.keys(raw).length!==3||!Object.hasOwn(raw,'format')||!Object.hasOwn(raw,'revision')||!Object.hasOwn(raw,'state')||raw.format!=='pvt-review-v3'||typeof raw.revision!=='number'||!Number.isSafeInteger(raw.revision)||raw.revision<1||!record(raw.state)||raw.state.schema!==3)throw Error('Invalid stored V3 snapshot');
  return {revision:raw.revision,state:validatePreserved(envelope(raw.state),catalog)};
}
export function createReviewStore(catalog: Catalog, backend: AtomicBackend) {
  return {
    /** Legacy is read only if V3 has never been committed. Never fall back on corrupt V3. */
    async load(readLegacy: () => Promise<unknown>): Promise<Snapshot> {
      const raw=await backend.read();
      if(raw!==undefined)return readStored(raw,catalog);
      return {revision:0,state:validatePreserved(await readLegacy(),catalog)};
    },
    /** Serialize a full-state update inside one backend transaction, rejecting stale writes. */
    async update(base: Snapshot, transform: (current: StateV3)=>StateV3): Promise<Snapshot> {
      // Capture the CAS token and first-write state before the backend can yield.
      // A caller may still hold and mutate the original snapshot while queued.
      const expectedRevision=base.revision;
      if(!Number.isSafeInteger(expectedRevision)||expectedRevision<0||expectedRevision>=Number.MAX_SAFE_INTEGER)throw Error('Invalid revision');
      const initial=expectedRevision===0?validatePreserved(envelope(base.state),catalog):undefined;
      const saved=await backend.change(raw=>{
        const current=raw===undefined?{revision:0,state:initial}:readStored(raw,catalog);
        if(current.revision!==expectedRevision||current.state===undefined)throw new RevisionConflict();
        const candidate=transform(current.state);
        if(!record(candidate)||candidate.schema!==3)throw Error('Expected V3 state');
        const state=validatePreserved(envelope(candidate),catalog);
        return {format:'pvt-review-v3',revision:current.revision+1,state};
      });
      return readStored(saved,catalog);
    },
    /** Explicit restoration is a CAS write, not an unconditional overwrite. */
    async restore(base: Snapshot, backup: unknown): Promise<Snapshot> {
      const state=validatePreserved(backup,catalog);
      return this.update(base,()=>state);
    },
    close(){backend.close();}
  };
}
/** Real IndexedDB backend: a read/modify/write transaction owns both card and review history. */
export function openReviewBackend(factory: IDBFactory = globalThis.indexedDB): Promise<AtomicBackend> {
  return new Promise((resolve,reject)=>{
    if(!factory){reject(Error('IndexedDB unavailable'));return;}
    const request=factory.open(V3_DATABASE,1);
    let settled=false;
    const fail=(error:unknown)=>{if(!settled){settled=true;reject(error);}};
    request.onblocked=()=>fail(Error('V3 database upgrade blocked; close other tabs'));
    request.onerror=()=>fail(request.error??Error('Cannot open V3 database'));
    request.onupgradeneeded=()=>{
      if(!request.result.objectStoreNames.contains(STORE))request.result.createObjectStore(STORE);
    };
    request.onsuccess=()=>{
      const db=request.result;
      if(settled){db.close();return;}
      settled=true;
      db.onversionchange=()=>db.close();
      const backend:AtomicBackend={
        read(){return new Promise((ok,err)=>{
          const tx=db.transaction(STORE,'readonly');
          const get=tx.objectStore(STORE).get(KEY);
          tx.oncomplete=()=>ok(get.result);
          tx.onabort=()=>err(tx.error??get.error??Error('Read aborted'));
          tx.onerror=()=>err(tx.error??get.error??Error('Read failed'));
        });},
        change(update){return new Promise((ok,err)=>{
          const tx=db.transaction(STORE,'readwrite');
          const store=tx.objectStore(STORE),get=store.get(KEY);
          let next:StoredSnapshot|undefined,problem:unknown;
          get.onsuccess=()=>{
            try{next=update(get.result);store.put(next,KEY);}
            catch(error){problem=error;tx.abort();}
          };
          tx.oncomplete=()=>{if(next)ok(next);else err(Error('No snapshot written'));};
          tx.onabort=()=>err(problem??tx.error??Error('Write aborted'));
          tx.onerror=()=>err(problem??tx.error??Error('Write failed'));
        });},
        close(){db.close();}
      };
      resolve(backend);
    };
  });
}
