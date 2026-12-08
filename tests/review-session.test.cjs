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
async function fixture(otherDue=now+3600000){
 let raw,writes=0,fail=false,queue=Promise.resolve();
 const backend={read:async()=>structuredClone(raw),change(fn){const task=queue.then(()=>{const next=fn(structuredClone(raw));if(fail){fail=false;throw Error('quota');}raw=structuredClone(next);writes++;return structuredClone(raw);});queue=task.catch(()=>{});return task;},close(){}};
 const store=createReviewStore(catalog,backend);
 const legacy=async()=>({app:'phanvanthang',state:{schema:2,seen:[id,other],cards:{[id]:{stage:0,due:now},[other]:{stage:2,due:otherDue}},completed:[],attempts:[],pinyin:true,minutes:15}});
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

// Use the actual session, scheduler and CAS store; only the atomic backend and clock are synthetic.
for(const engine of ['legacy-v2','fsrs-6']){
 test(`${engine}: failed clock and storage operations preserve the revealed card for every rating`,async()=>{
  let clockRejects=0,writeRejects=0,recoveries=0;
  for(const rating of [1,2,3,4]){
   const f=await fixture(now+366*86400000);
   let base=f.base;
   if(engine==='fsrs-6'){
    const seed=createReviewSession(catalog,base,f.store,'due',()=>now);
    seed.reveal();await seed.rate(1);base=seed.snapshot();
   }
   const previous=base.state.cards[id],at=previous.due;
   assert.equal(previous.engine,engine);
   let clock=at;
   const s=createReviewSession(catalog,base,f.store,'due',()=>clock);
   assert.equal(s.view().total,1);assert.equal(s.view().word.id,id);
   const revealed=s.reveal(),before=s.snapshot(),raw=f.raw(),writes=f.writes();
   const predictions=s.preview();
   assert.deepEqual(predictions.map(x=>x.rating),[1,2,3,4]);
   const unchanged=()=>{
    assert.deepEqual(s.view(),revealed);assert.deepEqual(s.snapshot(),before);
    assert.deepEqual(f.raw(),raw);assert.equal(f.writes(),writes);
   };
   for(const invalid of [at-1,-1,NaN,Infinity,-Infinity,at+0.5,8640000000000001]){
    clock=invalid;
    assert.throws(()=>s.preview());unchanged();
    await assert.rejects(s.rate(rating));unchanged();clockRejects++;
    clock=at;assert.deepEqual(s.preview(),predictions);unchanged();
   }
   f.fail();await assert.rejects(s.rate(rating),/quota/);unchanged();writeRejects++;
   assert.deepEqual(s.preview(),predictions);unchanged();
   const result=await s.rate(rating),saved=await f.store.load(f.legacy);
   assert.equal(result.done,true);assert.equal(result.busy,false);assert.equal(result.conflict,false);
   assert.deepEqual(result.results,[{wordId:id,rating,nextDue:predictions.find(x=>x.rating===rating).due}]);
   assert.equal(f.writes(),writes+1);assert.equal(saved.revision,before.revision+1);
   assert.deepEqual(s.snapshot(),saved);
   const state=saved.state,card=state.cards[id],event=state.reviewLog.at(-1);
   assert.equal(card.engine,'fsrs-6');assert.equal(card.due,result.results[0].nextDue);
   assert.equal(card.reps,engine==='fsrs-6'?previous.reps+1:1);
   assert.equal(card.last_review,at);assert.equal(event.wordId,id);assert.equal(event.rating,rating);
   assert.equal(event.previousEngine,engine);assert.equal(event.previousDue,previous.due);assert.equal(event.review,at);
   assert.equal(event.nextDue,card.due);assert.equal(state.reviewLog.length,before.state.reviewLog.length+1);
   assert.deepEqual(state.reviewLog.slice(0,-1),before.state.reviewLog);
   assert.deepEqual(state,{...before.state,cards:{...before.state.cards,[id]:card},reviewLog:[...before.state.reviewLog,event]});
   const finishedRaw=f.raw();assert.throws(()=>s.preview());await assert.rejects(s.rate(rating));
   assert.deepEqual(s.view(),result);assert.deepEqual(s.snapshot(),saved);
   assert.deepEqual(f.raw(),finishedRaw);assert.equal(f.writes(),writes+1);recoveries++;
  }
  assert.equal(clockRejects,28);assert.equal(writeRejects,4);assert.equal(recoveries,4);
  console.log(`session failure recovery ${engine}: ${clockRejects} preview/rating failure pairs, ${writeRejects} quota failures, ${recoveries} successful single writes`);
 });
}
