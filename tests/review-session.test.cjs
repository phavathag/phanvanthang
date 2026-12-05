const test=require('node:test');
const assert=require('node:assert/strict');
const path=require('node:path');
const root=process.env.PVT_FSRS_BUILD;
if(!root)throw Error('Run node scripts/test-fsrs.mjs');
const {createReviewSession}=require(path.join(root,'src/review/session.js'));
const {createReviewStore,RevisionConflict}=require(path.join(root,'src/review/storage.js'));
const {readCatalog}=require(path.join(root,'src/core/learning.js'));
const catalog=readCatalog(require('../content/foundation.json'));
const [id,other]=catalog.lessons[0].words.map(w=>w.id);
const now=Date.parse('2026-12-03T00:00:00Z');
async function fixture(){
 let raw,writes=0,fail=false,queue=Promise.resolve();
 const backend={read:async()=>structuredClone(raw),change(fn){const task=queue.then(()=>{const next=fn(structuredClone(raw));if(fail){fail=false;throw Error('quota');}raw=structuredClone(next);writes++;return structuredClone(raw);});queue=task.catch(()=>{});return task;},close(){}};
 const store=createReviewStore(catalog,backend);
 const legacy=async()=>({app:'phanvanthang',state:{schema:2,seen:[id,other],cards:{[id]:{stage:0,due:now},[other]:{stage:2,due:now+3600000}},completed:[],attempts:[],pinyin:true,minutes:15}});
 const base=await store.load(legacy);
 return {store,legacy,base,writes:()=>writes,fail:()=>{fail=true;},raw:()=>structuredClone(raw)};
}
test('due session hides answer and forbids rating until reveal',async()=>{
 const f=await fixture(),s=createReviewSession(catalog,f.base,f.store,'due',()=>now);
 assert.equal(s.view().total,1);assert.equal(s.view().word.id,id);assert.equal(s.view().word.meaning,undefined);
 assert.throws(()=>s.preview());await assert.rejects(s.rate(3));assert.equal(f.writes(),0);
 assert.ok(s.reveal().word.meaning);assert.equal(s.preview().length,4);assert.equal(f.writes(),0);
});
test('actual FSRS rating commits snapshot and log before advancing',async()=>{
 const f=await fixture(),s=createReviewSession(catalog,f.base,f.store,'due',()=>now);s.reveal();
 const due=s.preview().find(x=>x.rating===3).due;const result=await s.rate(3);
 assert.equal(result.done,true);assert.equal(result.busy,false);assert.equal(result.results[0].nextDue,due);
 const saved=await f.store.load(f.legacy);assert.equal(saved.revision,1);assert.equal(saved.state.cards[id].engine,'fsrs-6');assert.equal(saved.state.cards[id].due,due);assert.equal(saved.state.reviewLog.length,1);assert.equal(f.writes(),1);
 assert.deepEqual(saved,s.snapshot());assert.equal(saved.state.cards[other].due,now+3600000);
});
test('double tap while saving commits exactly once',async()=>{
 const f=await fixture(),s=createReviewSession(catalog,f.base,f.store,'due',()=>now);s.reveal();const first=s.rate(1);
 assert.equal(s.view().busy,true);await assert.rejects(s.rate(4));await first;assert.equal(f.writes(),1);assert.equal(s.view().results.length,1);
});
test('failed storage write leaves same revealed card; retry works',async()=>{
 const f=await fixture(),s=createReviewSession(catalog,f.base,f.store,'due',()=>now);s.reveal();f.fail();await assert.rejects(s.rate(2),/quota/);
 assert.equal(s.view().word.id,id);assert.equal(s.view().revealed,true);assert.equal(s.view().busy,false);assert.deepEqual(s.snapshot(),f.base);assert.equal(f.writes(),0);
 await s.rate(2);assert.equal(f.writes(),1);assert.equal(s.view().done,true);
});
test('two sessions conflict; stale session refuses further writes',async()=>{
 const f=await fixture(),a=createReviewSession(catalog,f.base,f.store,'due',()=>now),b=createReviewSession(catalog,f.base,f.store,'due',()=>now);
 a.reveal();b.reveal();await a.rate(4);await assert.rejects(b.rate(1),RevisionConflict);assert.equal(b.view().conflict,true);await assert.rejects(b.rate(3));assert.equal(f.writes(),1);assert.equal(b.view().index,0);
});
test('free practice includes future cards and never changes schedules',async()=>{
 const f=await fixture(),s=createReviewSession(catalog,f.base,f.store,'free',()=>now);assert.equal(s.view().total,2);assert.throws(()=>s.nextFree());
 s.reveal();assert.throws(()=>s.preview());await assert.rejects(s.rate(4));s.nextFree();s.reveal();s.nextFree();assert.equal(s.view().done,true);assert.deepEqual(s.snapshot(),f.base);assert.equal(f.writes(),0);
});
test('no eligible due cards: complete session, no writes',async()=>{
 const f=await fixture(),s=createReviewSession(catalog,f.base,f.store,'due',()=>now-1);assert.equal(s.view().done,true);assert.equal(s.view().word,null);assert.throws(()=>s.reveal());assert.equal(f.writes(),0);
});
