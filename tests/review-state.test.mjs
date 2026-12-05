import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { readCatalog } from '../src/core/learning.ts';
import { readV3Backup,enrollWord,applyDueReview,reviewStats } from '../src/review/state.ts';
const catalog=readCatalog(JSON.parse(readFileSync(new URL('../content/foundation.json',import.meta.url),'utf8')));
const id='f01-nihao', other='f01-xiexie', now=1000000;
const envelope=state=>({app:'phanvanthang',state});
const v2=()=>({schema:2,seen:[id,other],cards:{[id]:{stage:4,due:now},[other]:{stage:1,due:now+500}},completed:[],attempts:[],pinyin:true,minutes:15});
const initial=()=>readV3Backup(envelope(v2()),catalog);
// A deliberately artificial scheduler fixture: tests transaction/validation, NOT FSRS math.
function fixture(old,rating,at){
  const prior=old.engine==='fsrs-6';
  return {card:{engine:'fsrs-6',version:'5.4.2',due:at+60000,last_review:at,stability:2,difficulty:5,elapsed_days:0,scheduled_days:0,learning_steps:0,reps:prior?old.reps+1:1,lapses:0,state:1},log:{engine:'fsrs-6',version:'5.4.2',previousEngine:old.engine,previousDue:old.due,rating,state:prior?old.state:0,due:prior?old.last_review:at,review:at,stability:prior?old.stability:0,difficulty:prior?old.difficulty:0,elapsed_days:0,last_elapsed_days:0,scheduled_days:0,learning_steps:0}};
}
const review=(s,at=now,rate=3)=>applyDueReview(catalog,s,id,rate,at,fixture);
test('V2 migration preserves all progress, due dates and stages, no fake log',()=>{
  const old=v2(), before=structuredClone(old),s=readV3Backup(envelope(old),catalog);
  assert.deepEqual(old,before);assert.equal(s.schema,3);assert.deepEqual(s.seen,old.seen);assert.equal(s.minutes,15);assert.deepEqual(s.completed,[]);assert.deepEqual(s.reviewLog,[]);
  assert.deepEqual(s.cards[id],{engine:'legacy-v2',due:now,stage:4});assert.equal(s.cards[other].due,now+500);
});
test('V1 migration delegates to existing validated progress migration',()=>{
  const old={...v2(),schema:1,completed:false};const s=readV3Backup(envelope(old),catalog);
  assert.equal(s.schema,3);assert.deepEqual(s.seen,old.seen);assert.equal(s.cards[id].stage,4);assert.equal(s.reviewLog.length,0);
});
test('four real rating inputs are forwarded exactly once to injected scheduler',()=>{
  for(const rating of [1,2,3,4]){let calls=0;const s=applyDueReview(catalog,initial(),id,rating,now,(old,grade,at)=>{calls++;assert.equal(grade,rating);assert.equal(at,now);return fixture(old,grade,at);});assert.equal(calls,1);assert.equal(s.reviewLog[0].rating,rating);assert.equal(s.cards[id].reps,1);}
});
test('card and history change together, original state and other card unchanged',()=>{
  const old=initial(), before=structuredClone(old),s=review(old);
  assert.deepEqual(old,before);assert.deepEqual(s.cards[other],old.cards[other]);assert.equal(s.cards[id].engine,'fsrs-6');assert.equal(s.reviewLog.length,1);assert.equal(s.reviewLog[0].previousDue,now);assert.equal(s.reviewLog[0].nextDue,s.cards[id].due);
});
test('two successive reviews and full JSON backup round-trip',()=>{
  let s=review(initial());s=review(s,s.cards[id].due,4);
  assert.equal(s.cards[id].reps,2);assert.equal(s.reviewLog.length,2);assert.equal(s.reviewLog[1].previousEngine,'fsrs-6');assert.equal(s.reviewLog[1].previousDue,s.reviewLog[0].nextDue);assert.equal(s.reviewLog[1].due,s.reviewLog[0].review);
  const bad=structuredClone(s);bad.reviewLog[1].due=bad.reviewLog[1].previousDue;assert.throws(()=>readV3Backup(envelope(bad),catalog));
  assert.deepEqual(readV3Backup(JSON.parse(JSON.stringify(envelope(s))),catalog),s);
});
test('early/free review and invalid rating never call scheduler',()=>{
  let calls=0;for(const [at,rating] of [[now-1,3],[now,0],[now,5],[NaN,3]])assert.throws(()=>applyDueReview(catalog,initial(),id,rating,at,()=>{calls++;throw Error('unexpected');}));assert.equal(calls,0);
});
test('scheduler throw or invalid result does not modify original',()=>{
  const old=initial(),before=structuredClone(old);
  assert.throws(()=>applyDueReview(catalog,old,id,3,now,c=>{c.due=0;throw Error('failed');}));
  assert.throws(()=>applyDueReview(catalog,old,id,3,now,(c,r,t)=>{const x=fixture(c,r,t);x.card.reps=4;return x;}));
  assert.throws(()=>applyDueReview(catalog,old,id,3,now,(c,r,t)=>{const x=fixture(c,r,t);x.log.rating=4;return x;}));
  assert.deepEqual(old,before);
});
test('restore rejects malformed history, unknown cards and mismatched snapshots',()=>{
  const s=review(initial());
  for(const mutate of [x=>x.reviewLog.pop(),x=>x.reviewLog[0].wordId='missing',x=>x.reviewLog[0].previousEngine='fsrs-6',x=>x.reviewLog[0].stability=5,x=>x.cards[id].due++,x=>x.cards[id].reps++,x=>x.cards.unknown={engine:'legacy-v2',stage:0,due:now}]){const bad=structuredClone(s);mutate(bad);assert.throws(()=>readV3Backup(envelope(bad),catalog));}
});
test('restore rejects broken chain and orphan logs',()=>{
  let s=review(initial());s=review(s,s.cards[id].due);const bad=structuredClone(s);bad.reviewLog[1].previousDue--;assert.throws(()=>readV3Backup(envelope(bad),catalog));
  const orphan=structuredClone(s);delete orphan.cards[id];assert.throws(()=>readV3Backup(envelope(orphan),catalog));
});
test('enroll preserves existing card, prevents locked and unknown words',()=>{
  const s=initial();assert.equal(enrollWord(catalog,s,id,now+1),s);
  const w=catalog.lessons[0].words.find(w=>!s.seen.includes(w.id)).id;
  const next=enrollWord(catalog,s,w,now);assert.deepEqual(next.cards[w],{engine:'legacy-v2',stage:0,due:now});assert.ok(next.seen.includes(w));
  assert.throws(()=>enrollWord(catalog,s,catalog.lessons[1].words[0].id,now));assert.throws(()=>enrollWord(catalog,s,'unknown',now));
});
test('review statistics are actual counts, and due ordering is deterministic',()=>{
  const s=initial();assert.deepEqual(reviewStats(s,now),{total:2,dueIds:[id],nextDue:now+500,legacy:2,fsrs:0,reviews:0});
  const next=review(s);assert.deepEqual(reviewStats(next,now+500),{total:2,dueIds:[other],nextDue:now+60000,legacy:1,fsrs:1,reviews:1});
});
test('locked and unseen words cannot be reviewed even if backup contained a card',()=>{
  const locked=catalog.lessons[1].words[0].id, s=initial();
  s.seen.push(locked);s.cards[locked]={engine:'legacy-v2',stage:0,due:now};
  assert.throws(()=>applyDueReview(catalog,s,locked,3,now,fixture));
  const unseen=catalog.lessons[0].words.find(w=>!s.seen.includes(w.id)).id;
  s.cards[unseen]={engine:'legacy-v2',stage:0,due:now};
  assert.throws(()=>applyDueReview(catalog,s,unseen,3,now,fixture));
});
