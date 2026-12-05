/** Memory-only workspace. Never opens IndexedDB or localStorage. */
import {emptyState,isUnlocked,type Catalog,type State} from '../../src/core/learning.ts';
import {readV3Backup,type StateV3} from '../../src/review/state.ts';
import {RevisionConflict,type Snapshot} from '../../src/review/storage.ts';

export function learningProjection(catalog:Catalog,state:StateV3):State {
  const seen=new Set(state.seen);
  const ids=new Set(catalog.lessons.filter(l=>isUnlocked(catalog,{...state,schema:2,cards:{}},l.id)).flatMap(l=>l.words.map(w=>w.id)));
  // The old planner only uses due dates. This projection is never stored.
  const cards:State['cards']={};
  for(const [id,card] of Object.entries(state.cards)){
    if(seen.has(id)&&ids.has(id))cards[id]={due:card.due,stage:card.engine==='legacy-v2'?card.stage:0};
  }
  return {...state,schema:2,cards};
}
// Validated snapshots contain only plain JSON data. Freeze once per revision
// rather than cloning on every getSnapshot() (React needs stable identity).
function freezeSnapshot<T>(value:T):T {
  if(value!==null&&typeof value==='object'){
    for(const child of Object.values(value))freezeSnapshot(child);
    Object.freeze(value);
  }
  return value;
}
export function createStudyStore(catalog:Catalog,source?:StateV3) {
  const validated=(state:unknown)=>readV3Backup({app:'phanvanthang',state},catalog);
  let current:Snapshot=freezeSnapshot({revision:0,state:validated(source??emptyState())});
  let closed=false;
  const listeners=new Set<()=>void>();
  function commit(base:Snapshot,transform:(state:StateV3)=>StateV3):Snapshot {
    if(closed||base.revision!==current.revision)throw new RevisionConflict();
    const candidate=transform(structuredClone(current.state));
    if(candidate.schema!==3)throw Error('Expected V3 state');
    const next=validated(candidate);
    current=freezeSnapshot({revision:current.revision+1,state:next});
    for(const notify of listeners)notify();
    return structuredClone(current);
  }
  return {
    getSnapshot:()=>current,
    subscribe(listener:()=>void){listeners.add(listener);return ()=>{listeners.delete(listener)}},
    commit,
    async update(base:Snapshot,transform:(state:StateV3)=>StateV3){return commit(base,transform)},
    close(){closed=true;listeners.clear()}
  };
}
export type StudyStore=ReturnType<typeof createStudyStore>;
