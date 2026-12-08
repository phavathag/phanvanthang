import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { readCatalog } from '../src/core/learning.ts';
import { createReviewStore, RevisionConflict, V3_DATABASE, openReviewBackend } from '../src/review/storage.ts';
const catalog=readCatalog(JSON.parse(readFileSync(new URL('../content/foundation.json',import.meta.url),'utf8')));
const id=catalog.lessons[0].words[0].id;
const legacy=()=>({app:'phanvanthang',state:{schema:2,seen:[id],cards:{[id]:{stage:3,due:123}},completed:[],attempts:[],pinyin:true,minutes:15}});
// Simulates atomic backend serialization and failures; not a browser IndexedDB test.
function memory(initial){let data=initial,queue=Promise.resolve(),writes=0,fail=false,closed=false;
 return {read:async()=>structuredClone(data),change(update){const run=queue.then(()=>{const next=update(structuredClone(data));if(fail){fail=false;throw Error('quota');}data=structuredClone(next);writes++;return structuredClone(next)});queue=run.catch(()=>{});return run},close(){closed=true},raw:()=>structuredClone(data),writes:()=>writes,fail:()=>{fail=true},closed:()=>closed};}
const setup=()=>{const backend=memory();return {backend,store:createReviewStore(catalog,backend)}};
test('V3 uses its own database and migration is read-only until commit',async()=>{
 const {backend,store}=setup(),old=legacy(),before=structuredClone(old);const s=await store.load(async()=>old);
 assert.equal(V3_DATABASE,'pvt-learning-v3');assert.equal(s.revision,0);assert.equal(s.state.schema,3);assert.equal(s.state.cards[id].due,123);assert.equal(backend.writes(),0);assert.deepEqual(old,before);
 const saved=await store.update(s,x=>({...x,minutes:20}));assert.equal(saved.revision,1);assert.equal(backend.writes(),1);assert.deepEqual(old,before);
});
test('existing V3 wins and legacy reader is not called',async()=>{
 const {backend,store}=setup(),s=await store.load(async()=>legacy()),saved=await store.update(s,x=>({...x,minutes:25}));
 assert.deepEqual(await store.load(async()=>{throw Error('legacy inaccessible')}),saved);assert.equal(backend.writes(),1);
});
test('two tabs with same base: one wins; stale write fails without overwriting',async()=>{
 const {backend,store}=setup(),other=createReviewStore(catalog,backend);const [a,b]=await Promise.all([store.load(async()=>legacy()),other.load(async()=>legacy())]);
 const r=await Promise.allSettled([store.update(a,x=>({...x,minutes:20})),other.update(b,x=>({...x,minutes:30}))]);
 assert.equal(r[0].status,'fulfilled');assert.equal(r[1].status,'rejected');assert.ok(r[1].reason instanceof RevisionConflict);assert.equal(backend.writes(),1);assert.equal((await other.load(async()=>legacy())).state.minutes,20);
});
test('stale restore is rejected; a refreshed explicit restore imports old backup',async()=>{
 const {backend,store}=setup();const base=await store.load(async()=>legacy()),saved=await store.update(base,x=>({...x,minutes:30}));
 await assert.rejects(store.restore(base,legacy()),RevisionConflict);assert.equal(backend.raw().state.minutes,30);const restored=await store.restore(saved,legacy());assert.equal(restored.revision,2);assert.equal(restored.state.minutes,15);assert.equal(restored.state.cards[id].due,123);
});
test('corrupt stored state never falls back or gets overwritten',async()=>{
 const bad={format:'pvt-review-v3',revision:1,state:{schema:3}},backend=memory(bad),store=createReviewStore(catalog,backend);
 let reads=0;await assert.rejects(store.load(async()=>{reads++;return legacy()}));assert.equal(reads,0);
 const clean=await setup().store.load(async()=>legacy());await assert.rejects(store.update(clean,x=>x));assert.deepEqual(backend.raw(),bad);assert.equal(backend.writes(),0);
});
test('invalid candidate, failed write and thrown transform leave prior snapshot intact',async()=>{
 const {backend,store}=setup(),base=await store.load(async()=>legacy()),saved=await store.update(base,x=>x),before=backend.raw();
 await assert.rejects(store.update(saved,x=>({...x,minutes:999})));await assert.rejects(store.update(saved,x=>{x.minutes=30;throw Error('cancel')}));backend.fail();await assert.rejects(store.update(saved,x=>({...x,minutes:25})),/quota/);
 assert.deepEqual(backend.raw(),before);assert.equal(backend.writes(),1);assert.deepEqual(saved.state.minutes,15);
});
test('restore rejects damaged backup before a write',async()=>{
 const {backend,store}=setup(),s=await store.load(async()=>legacy());await assert.rejects(store.restore(s,{app:'wrong',state:{}}));assert.equal(backend.writes(),0);
});
test('malformed revision and wrong schema are rejected',async()=>{
 const {backend,store}=setup(),s=await store.load(async()=>legacy());for(const revision of [-1,NaN,1.5,Number.MAX_SAFE_INTEGER])await assert.rejects(store.update({...s,revision},x=>x));await assert.rejects(store.update(s,x=>({...x,schema:2})));assert.equal(backend.writes(),0);
});
test('reload returns validated independent state; close reaches backend',async()=>{
 const {backend,store}=setup(),base=await store.load(async()=>legacy()),saved=await store.update(base,x=>x);saved.state.minutes=30;
 const loaded=await store.load(async()=>legacy());assert.equal(loaded.state.minutes,15);store.close();assert.ok(backend.closed());
});
test('unavailable or blocked IndexedDB rejects explicitly',async()=>{
 await assert.rejects(openReviewBackend(null),/unavailable/);
 const request={};const fake={open(){queueMicrotask(()=>request.onblocked());return request}};
 await assert.rejects(openReviewBackend(fake),/blocked/);
});
