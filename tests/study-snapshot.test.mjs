import test from 'node:test';
import assert from 'node:assert/strict';
import {readCatalog,emptyState,planSession,recordAttempt} from '../src/core/learning.ts';
import {readV3Backup,enrollWord} from '../src/review/state.ts';
import {RevisionConflict} from '../src/review/storage.ts';
import {createStudyStore,learningProjection} from '../architecture-preview/src/study-store.ts';

// Synthetic data only. No storage, scheduler invocation or real learner data.
const catalog=readCatalog({schema:1,sources:[{title:'Fixture',url:'https://example.invalid/'}],lessons:[{
  id:'fixture',title:'Fixture',objective:'Fixture',status:'source-checked',version:'fixture',passCount:1,
  words:[{id:'word-a',hanzi:'A',pinyin:'a',meaning:'A',note:'Fixture',source:[0]},
         {id:'word-b',hanzi:'B',pinyin:'b',meaning:'B',note:'Fixture',source:[0]}],
  questions:[{id:'question-a',word:'word-a',prompt:'Fixture',options:['A','B'],answer:0,explanation:'Fixture'}]
}]});
const now=1000;
const blank=()=>readV3Backup({app:'phanvanthang',state:emptyState()},catalog);
function fixture(){
  const state=enrollWord(catalog,enrollWord(catalog,blank(),'word-a',now),'word-b',now);
  // Valid synthetic history/card pair, not an FSRS scheduler result.
  state.cards['word-a']={engine:'fsrs-6',version:'5.4.2',due:2000,last_review:now,stability:1,difficulty:5,
    elapsed_days:0,scheduled_days:0,learning_steps:0,reps:1,lapses:0,state:1};
  state.reviewLog.push({wordId:'word-a',engine:'fsrs-6',version:'5.4.2',previousEngine:'legacy-v2',previousDue:now,
    rating:3,state:0,due:now,review:now,stability:0,difficulty:0,elapsed_days:0,last_elapsed_days:0,
    scheduled_days:0,learning_steps:0,nextDue:2000});
  state.attempts.push({lessonId:'fixture',time:now,score:0,total:1,mistakes:['question-a']});
  return readV3Backup({app:'phanvanthang',state},catalog);
}
function assertFrozenTree(value){
  if(value!==null&&typeof value==='object'){
    assert.ok(Object.isFrozen(value),'snapshot contains mutable object');
    for(const child of Object.values(value))assertFrozenTree(child);
  }
}

test('snapshot rejects direct mutations of revision, settings, words, cards, quiz history and review history',()=>{
  const store=createStudyStore(catalog,fixture());
  const base=store.getSnapshot(),before=structuredClone(base);
  let notifications=0;store.subscribe(()=>notifications++);
  for(const mutate of [s=>s.revision=9,s=>s.state.minutes=999,s=>s.state.seen.push('unknown'),
    s=>s.state.completed.push('fixture'),s=>s.state.cards['word-a'].due=0,s=>delete s.state.cards['word-b'],
    s=>s.state.attempts[0].score=1,s=>s.state.attempts[0].mistakes.pop(),s=>s.state.reviewLog[0].rating=1,
    s=>s.state.reviewLog.pop()])assert.throws(()=>mutate(base),TypeError);
  assertFrozenTree(base);assert.equal(store.getSnapshot(),base);assert.deepEqual(base,before);assert.equal(notifications,0);
});
test('every committed snapshot is frozen, stable until next valid commit, and old snapshots stay intact',()=>{
  const store=createStudyStore(catalog,fixture()),initial=store.getSnapshot(),before=structuredClone(initial);
  let notifications=0;store.subscribe(()=>{notifications++;assertFrozenTree(store.getSnapshot())});
  const saved=store.commit(initial,s=>({...s,minutes:25}));const next=store.getSnapshot();
  assertFrozenTree(next);assert.equal(next.revision,1);assert.equal(next.state.minutes,25);assert.equal(store.getSnapshot(),next);
  assert.notEqual(next,initial);assert.deepEqual(initial,before);assert.equal(notifications,1);
  assert.throws(()=>next.state.cards['word-a'].due=0,TypeError);
  saved.state.minutes=10;saved.state.cards['word-a'].due=9999;
  assert.equal(next.state.minutes,25);assert.equal(next.state.cards['word-a'].due,2000);
});
test('transaction receives a mutable detached copy and preserves assessment data through validation',()=>{
  const store=createStudyStore(catalog,fixture()),base=store.getSnapshot();
  let candidate;
  store.commit(base,s=>{
    assert.ok(!Object.isFrozen(s));assert.ok(!Object.isFrozen(s.attempts[0].mistakes));
    const next=recordAttempt(catalog,learningProjection(catalog,s),'fixture',[0],now+1,true).state;
    candidate={...s,attempts:next.attempts,completed:next.completed};return candidate;
  });
  const saved=store.getSnapshot();assert.deepEqual(saved.state.completed,['fixture']);assert.equal(saved.state.attempts.length,2);
  candidate.completed.length=0;candidate.attempts[0].mistakes.length=0;
  assert.deepEqual(saved.state.completed,['fixture']);assert.deepEqual(saved.state.attempts[0].mistakes,['question-a']);
  assertFrozenTree(saved);
});
test('invalid and stale commits fail without changing snapshot or notifying',async()=>{
  const store=createStudyStore(catalog),base=store.getSnapshot();let notifications=0;store.subscribe(()=>notifications++);
  assert.throws(()=>store.commit(base,s=>({...s,minutes:999})),/Invalid v2 state/);
  assert.equal(store.getSnapshot(),base);assert.equal(notifications,0);
  await store.update(base,s=>({...s,pinyin:false}));const next=store.getSnapshot();
  await assert.rejects(store.update(base,s=>s),RevisionConflict);
  assert.equal(store.getSnapshot(),next);assert.equal(notifications,1);assertFrozenTree(next);
});
test('source input stays mutable and detached; projection and backup serialization preserve state',()=>{
  const source=fixture(),store=createStudyStore(catalog,source),base=store.getSnapshot();
  source.seen.length=0;source.cards['word-a'].due=9000;source.reviewLog[0].rating=1;
  const projection=learningProjection(catalog,base.state);
  assert.deepEqual(planSession(catalog,projection,now).reviewIds,['word-b']);
  const backup=JSON.parse(JSON.stringify({app:'phanvanthang',state:base.state}));
  assert.deepEqual(readV3Backup(backup,catalog),base.state);
  assert.equal(base.state.cards['word-a'].due,2000);assert.equal(base.state.reviewLog[0].rating,3);assertFrozenTree(base);
});

test('a nested commit cannot overwrite another transaction or leave a partial write',()=>{
  const store=createStudyStore(catalog,fixture()),base=store.getSnapshot();
  let notifications=0,innerRan=false;store.subscribe(()=>notifications++);
  assert.throws(()=>store.commit(base,s=>{
    store.commit(base,t=>{innerRan=true;return {...t,pinyin:false}});
    return {...s,minutes:25};
  }),RevisionConflict);
  assert.equal(innerRan,false);assert.equal(store.getSnapshot(),base);assert.equal(notifications,0);
  const saved=store.commit(base,s=>({...s,minutes:25}));
  assert.equal(saved.revision,1);assert.equal(saved.state.pinyin,true);assert.equal(notifications,1);
  assert.deepEqual(saved.state.reviewLog,base.state.reviewLog);
  assert.deepEqual(saved.state.attempts,base.state.attempts);
});
test('a caught nested conflict and rejected async update leave exactly one valid outer revision',async()=>{
  const store=createStudyStore(catalog),base=store.getSnapshot();
  let notifications=0,pending,innerRan=false;store.subscribe(()=>notifications++);
  const saved=store.commit(base,s=>{
    assert.throws(()=>store.commit(base,()=>{innerRan=true;return s}),RevisionConflict);
    pending=store.update(base,()=>{innerRan=true;return {...s,pinyin:false}});
    return {...s,minutes:20};
  });
  await assert.rejects(pending,RevisionConflict);
  assert.equal(innerRan,false);assert.equal(notifications,1);assert.equal(saved.revision,1);
  assert.deepEqual(saved,store.getSnapshot());assert.equal(saved.state.minutes,20);assert.equal(saved.state.pinyin,true);
});
test('closing during a transform aborts the pending commit and future writes',async()=>{
  const store=createStudyStore(catalog,fixture()),base=store.getSnapshot();
  let notifications=0;store.subscribe(()=>notifications++);
  assert.throws(()=>store.commit(base,s=>{store.close();return {...s,minutes:25}}),RevisionConflict);
  assert.equal(store.getSnapshot(),base);assert.equal(notifications,0);
  await assert.rejects(store.update(base,s=>s),RevisionConflict);
});
test('a subscriber follow-up commit cannot change the first commit return value',()=>{
  const store=createStudyStore(catalog),base=store.getSnapshot();
  let followup,notifications=0;
  store.subscribe(()=>{
    notifications++;
    if(notifications===1)followup=store.commit(store.getSnapshot(),s=>({...s,pinyin:false}));
  });
  const first=store.commit(base,s=>({...s,minutes:25}));
  assert.equal(notifications,2);assert.equal(first.revision,1);assert.equal(first.state.pinyin,true);
  assert.equal(followup.revision,2);assert.equal(followup.state.pinyin,false);
  assert.equal(store.getSnapshot().revision,2);assert.equal(store.getSnapshot().state.minutes,25);
  first.state.minutes=10;assert.equal(store.getSnapshot().state.minutes,25);
});

test('a throwing subscriber does not fail a saved sync or async write or starve other subscribers',async()=>{
  const store=createStudyStore(catalog,fixture()),base=store.getSnapshot();
  const observed=[],diagnostics=[];const original=console.error;
  console.error=(...args)=>diagnostics.push(args);
  try{
    store.subscribe(()=>{throw Error('private-fixture-marker')});
    store.subscribe(()=>observed.push(store.getSnapshot().revision));
    const first=store.commit(base,s=>({...s,minutes:25}));
    const second=await store.update(store.getSnapshot(),s=>({...s,pinyin:false}));
    assert.equal(first.revision,1);assert.equal(second.revision,2);
    assert.deepEqual(observed,[1,2]);assert.equal(diagnostics.length,2);
    assert.ok(!JSON.stringify(diagnostics).includes('private-fixture-marker'));
    assert.deepEqual(second.state.reviewLog,base.state.reviewLog);
    assert.deepEqual(second.state.attempts,base.state.attempts);
  }finally{console.error=original;}
});
test('subscription changes during notification do not extend the current pass',()=>{
  const store=createStudyStore(catalog),events=[];let added=false,remove;
  store.subscribe(()=>{
    events.push('first');
    if(!added){added=true;remove();store.subscribe(()=>events.push('new'));}
  });
  remove=store.subscribe(()=>events.push('removed'));
  store.subscribe(()=>events.push('last'));
  store.commit(store.getSnapshot(),s=>({...s,minutes:25}));
  assert.deepEqual(events,['first','last']);
  store.commit(store.getSnapshot(),s=>({...s,pinyin:false}));
  assert.deepEqual(events,['first','last','first','last','new']);
});
test('subscriber commits request another pass without recursive notification',()=>{
  const store=createStudyStore(catalog),events=[];let depth=0,maxDepth=0,followup;
  store.subscribe(()=>{
    depth++;maxDepth=Math.max(maxDepth,depth);
    try{
      const base=store.getSnapshot();events.push('A'+base.revision);
      if(base.revision===1)followup=store.commit(base,s=>({...s,pinyin:false}));
    }finally{depth--;}
  });
  store.subscribe(()=>events.push('B'+store.getSnapshot().revision));
  const first=store.commit(store.getSnapshot(),s=>({...s,minutes:25}));
  assert.equal(maxDepth,1);assert.deepEqual(events,['A1','B2','A2','B2']);
  assert.equal(first.revision,1);assert.equal(followup.revision,2);
  assert.equal(store.getSnapshot().state.pinyin,false);
});
test('close during notification stops remaining callbacks and pending passes',()=>{
  const store=createStudyStore(catalog),events=[];
  store.subscribe(()=>{
    const base=store.getSnapshot();events.push(base.revision);
    if(base.revision===1){store.commit(base,s=>({...s,pinyin:false}));store.close();}
  });
  store.subscribe(()=>events.push('unexpected'));
  const first=store.commit(store.getSnapshot(),s=>({...s,minutes:25}));
  assert.deepEqual(events,[1]);assert.equal(first.revision,1);assert.equal(store.getSnapshot().revision,2);
  assert.throws(()=>store.commit(store.getSnapshot(),s=>s),RevisionConflict);
});
test('a failing diagnostic sink cannot convert a committed write into a failed write',()=>{
  const store=createStudyStore(catalog),original=console.error;let observed=0;
  console.error=()=>{throw Error('diagnostic unavailable')};
  try{
    store.subscribe(()=>{throw Error('subscriber unavailable')});
    store.subscribe(()=>observed++);
    const saved=store.commit(store.getSnapshot(),s=>({...s,minutes:25}));
    assert.equal(saved.revision,1);assert.equal(observed,1);assert.equal(store.getSnapshot().state.minutes,25);
  }finally{console.error=original;}
});
