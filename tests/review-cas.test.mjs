import test from 'node:test';
import assert from 'node:assert/strict';
import {readCatalog,emptyState} from '../src/core/learning.ts';
import {readV3Backup,enrollWord} from '../src/review/state.ts';
import {createReviewStore,RevisionConflict} from '../src/review/storage.ts';

// Synthetic catalog and queued atomic backend, never opens IndexedDB.
const catalog=readCatalog({schema:1,sources:[{title:'Fixture',url:'https://example.invalid/'}],lessons:[{
  id:'fixture',title:'Fixture',objective:'Fixture',status:'source-checked',version:'fixture',passCount:1,
  words:[{id:'word-a',hanzi:'A',pinyin:'a',meaning:'A',note:'Fixture',source:[0]}],
  questions:[{id:'question-a',word:'word-a',prompt:'Fixture',options:['A','B'],answer:0,explanation:'Fixture'}]
}]});
const env=state=>({app:'phanvanthang',state});
const initial=()=>enrollWord(catalog,readV3Backup(env(emptyState()),catalog),'word-a',1000);
function memory(raw){
  let value=structuredClone(raw),queue=Promise.resolve(),writes=0;
  return {read:async()=>structuredClone(value),change(update){
    const run=queue.then(()=>{const next=update(structuredClone(value));value=structuredClone(next);writes++;return structuredClone(next)});
    queue=run.catch(()=>{});return run;
  },close(){},peek:()=>structuredClone(value),writes:()=>writes};
}
const setup=raw=>{const backend=memory(raw);return {backend,store:createReviewStore(catalog,backend)}};
const stored=(revision,state=initial())=>({format:'pvt-review-v3',revision,state});

test('queued stale update cannot acquire a newer revision by mutating its base',async()=>{
  const {backend,store}=setup(stored(1));
  const a=await store.load(()=>env(initial())),b=structuredClone(a);
  const first=store.update(a,s=>({...s,minutes:25}));
  let transformed=0;const second=store.update(b,s=>{transformed++;return {...s,minutes:30}});
  b.revision=2;
  const saved=await first;
  await assert.rejects(second,RevisionConflict);
  assert.equal(transformed,0);assert.equal(backend.writes(),1);assert.deepEqual(backend.peek(),stored(2,saved.state));
});
test('queued stale restore cannot overwrite a newer saved checkpoint',async()=>{
  const {backend,store}=setup(stored(1));
  const a=await store.load(()=>env(initial())),b=structuredClone(a);
  const first=store.update(a,s=>({...s,pinyin:false}));
  const second=store.restore(b,env({...initial(),minutes:30}));b.revision=2;
  const saved=await first;
  await assert.rejects(second,RevisionConflict);
  assert.equal(backend.writes(),1);assert.deepEqual(backend.peek(),stored(2,saved.state));
});
test('first write captures detached initial state before asynchronous backend work',async()=>{
  const {backend,store}=setup();const base={revision:0,state:initial()},before=structuredClone(base.state);
  const pending=store.update(base,s=>({...s,minutes:25}));
  base.state.seen.length=0;base.state.cards['word-a'].due=9000;base.state.pinyin=false;
  const saved=await pending;
  assert.deepEqual(saved,{revision:1,state:{...before,minutes:25}});
  assert.deepEqual(backend.peek(),stored(1,saved.state));assert.equal(backend.writes(),1);
});
test('a missing stored record cannot be recreated by lowering a queued nonzero revision',async()=>{
  const {backend,store}=setup();const base={revision:1,state:initial()};let transformed=0;
  const pending=store.update(base,s=>{transformed++;return s});base.revision=0;
  await assert.rejects(pending,RevisionConflict);
  assert.equal(transformed,0);assert.equal(backend.writes(),0);assert.equal(backend.peek(),undefined);
});
test('mutating a queued base to maximum revision cannot overflow the stored revision',async()=>{
  const max=Number.MAX_SAFE_INTEGER,{backend,store}=setup(stored(max));const before=backend.peek();
  const base={revision:max-1,state:initial()};let transformed=0;
  const pending=store.update(base,s=>{transformed++;return s});base.revision=max;
  await assert.rejects(pending,RevisionConflict);
  assert.equal(transformed,0);assert.equal(backend.writes(),0);assert.deepEqual(backend.peek(),before);
});
test('valid sequential update and explicit restore preserve expected revision semantics',async()=>{
  const {backend,store}=setup();const base={revision:0,state:initial()};
  const a=await store.update(base,s=>({...s,minutes:25}));
  const b=await store.restore(a,env(initial()));
  assert.deepEqual(b,{revision:2,state:initial()});assert.deepEqual(backend.peek(),stored(2,b.state));assert.equal(backend.writes(),2);
});

test('stored envelope with an unsupported field cannot be loaded or overwritten',async()=>{
  const raw={...stored(1),futureMetadata:{keep:true}},before=structuredClone(raw);
  const {backend,store}=setup(raw);let fallback=0,transformed=0;
  await assert.rejects(store.load(()=>{fallback++;return env(initial())}));
  await assert.rejects(store.update({revision:1,state:initial()},s=>{transformed++;return s}));
  assert.equal(fallback,0);assert.equal(transformed,0);assert.equal(backend.writes(),0);assert.deepEqual(backend.peek(),before);
});
test('unsupported stored state or nested card fields fail before the transform',async()=>{
  for(const mutate of [s=>s.futureProgress=true,s=>s.cards['word-a'].futureSchedule=42]){
    const raw=stored(1);mutate(raw.state);const {backend,store}=setup(raw);let transformed=0;
    await assert.rejects(store.load(()=>env(initial())));
    await assert.rejects(store.update({revision:1,state:initial()},s=>{transformed++;return s}));
    assert.equal(transformed,0);assert.equal(backend.writes(),0);assert.deepEqual(backend.peek(),raw);
  }
});
test('unsupported legacy input and first-write state cannot be silently normalized',async()=>{
  const {backend,store}=setup();const legacy={...emptyState(),futureProgress:true};
  await assert.rejects(store.load(()=>env(legacy)));
  const base={revision:0,state:{...initial(),futureProgress:true}};let transformed=0;
  await assert.rejects(store.update(base,s=>{transformed++;return s}));
  assert.equal(transformed,0);assert.equal(backend.writes(),0);assert.equal(backend.peek(),undefined);
});
test('unsupported transform output fails before a backend write',async()=>{
  const raw=stored(1),{backend,store}=setup(raw),base=await store.load(()=>env(initial()));
  await assert.rejects(store.update(base,s=>({...s,futureProgress:true})));
  await assert.rejects(store.update(base,s=>{s.cards['word-a'].futureSchedule=42;return s}));
  assert.equal(backend.writes(),0);assert.deepEqual(backend.peek(),raw);
});
test('explicit restore rejects unknown backup or state fields without overwriting',async()=>{
  const raw=stored(1),{backend,store}=setup(raw),base=await store.load(()=>env(initial()));
  await assert.rejects(store.restore(base,{...env(initial()),futureMetadata:true}));
  await assert.rejects(store.restore(base,env({...initial(),futureProgress:true})));
  assert.equal(backend.writes(),0);assert.deepEqual(backend.peek(),raw);
});
test('documented V2 conversion, V3 update and dated explicit restore remain lossless',async()=>{
  const {backend,store}=setup();const legacy={...emptyState(),seen:['word-a'],cards:{'word-a':{stage:2,due:1000}}};
  const backup={...env(legacy),exportedAt:'2026-12-06T00:00:00.000Z'},before=structuredClone(backup);
  const base=await store.load(()=>backup);assert.equal(base.revision,0);assert.deepEqual(base.state,readV3Backup(backup,catalog));
  const a=await store.update(base,s=>({...s,minutes:25}));assert.equal(a.revision,1);
  const b=await store.restore(a,backup);assert.equal(b.revision,2);assert.deepEqual(b.state,base.state);
  assert.deepEqual(backend.peek(),stored(2,b.state));assert.deepEqual(backup,before);assert.equal(backend.writes(),2);
});
