const test=require('node:test');
const assert=require('node:assert/strict');
const path=require('node:path');
const root=process.env.PVT_FSRS_BUILD;
if(!root)throw Error('Run node scripts/test-fsrs.mjs');
const upstream=require(path.join(root,'vendor/ts-fsrs/src/index.js'));
const {reviewDue,previewDue,FSRS_SETTINGS}=require(path.join(root,'src/review/fsrs-adapter.js'));
const {preserveLegacy,readReviewCard}=require(path.join(root,'src/review/model.js'));
const now=Date.parse('2026-12-03T00:00:00Z');
const scheduler=upstream.fsrs(FSRS_SETTINGS);
const grades=[upstream.Rating.Again,upstream.Rating.Hard,upstream.Rating.Good,upstream.Rating.Easy];
test('official upstream version and four ratings',()=>{
  assert.match(upstream.FSRSVersion,/v5\.4\.2 using FSRS-6/);
  assert.deepEqual(grades,[1,2,3,4]);
});
test('first legacy review matches official scheduler without inventing history',()=>{
  for(const grade of grades){
    const old=preserveLegacy({stage:4,due:now-86400000}), before=structuredClone(old);
    const expected=scheduler.next(upstream.createEmptyCard(new Date(now)),new Date(now),grade);
    const {card,log}=reviewDue(old,grade,now);
    assert.deepEqual(old,before);assert.equal(card.due,expected.card.due.getTime());
    assert.equal(card.stability,expected.card.stability);assert.equal(card.difficulty,expected.card.difficulty);
    assert.equal(card.reps,1);assert.equal(card.last_review,now);assert.equal(log.review,now);
    assert.equal(log.previousEngine,'legacy-v2');assert.equal(log.previousDue,old.due);
    assert.deepEqual(readReviewCard(JSON.parse(JSON.stringify(card))),card);
  }
});
test('successive reviews persist complete FSRS state and match upstream',()=>{
  let pvt=preserveLegacy({stage:0,due:now});
  let direct=upstream.createEmptyCard(new Date(now));let at=now;
  for(const grade of [3,3,4,1,2,3,3]){
    const p=reviewDue(pvt,grade,at);const u=scheduler.next(direct,new Date(at),grade);
    assert.equal(p.card.due,u.card.due.getTime());assert.equal(p.card.stability,u.card.stability);
    assert.equal(p.card.difficulty,u.card.difficulty);assert.equal(p.card.reps,u.card.reps);
    assert.equal(p.card.lapses,u.card.lapses);assert.equal(p.card.state,u.card.state);
    pvt=JSON.parse(JSON.stringify(p.card));direct=u.card;at=pvt.due;
  }
});
test('preview matches all four upstream results and does not mutate input',()=>{
  const old=preserveLegacy({stage:2,due:now}), before=structuredClone(old);
  const preview=previewDue(old,now);const expected=scheduler.repeat(upstream.createEmptyCard(new Date(now)),new Date(now));
  assert.deepEqual(preview,grades.map(rating=>({rating,due:expected[rating].card.due.getTime()})));
  assert.deepEqual(old,before);
});
test('reject early review, invalid rating and invalid time',()=>{
  const old=preserveLegacy({stage:1,due:now+60000});
  assert.throws(()=>reviewDue(old,3,now));assert.throws(()=>previewDue(old,now));
  assert.throws(()=>reviewDue(old,0,old.due));assert.throws(()=>reviewDue(old,5,old.due));assert.throws(()=>reviewDue(old,3,NaN));
  const valid=reviewDue(old,3,old.due).card;assert.throws(()=>reviewDue(valid,3,valid.last_review-1));
});

test('V3 review transactions and JSON restore match actual upstream for repeated reviews',()=>{
  const {readV3Backup,applyDueReview}=require(path.join(root,'src/review/state.js'));
  const {readCatalog}=require(path.join(root,'src/core/learning.js'));
  const catalog=readCatalog(require('../content/foundation.json'));
  const id=catalog.lessons[0].words[0].id;
  let s=readV3Backup({app:'phanvanthang',state:{schema:2,seen:[id],cards:{[id]:{stage:4,due:now}},completed:[],attempts:[],pinyin:true,minutes:15}},catalog);
  let at=now;
  for(const grade of [1,2,3,3,4,1,3]){
    const expected=reviewDue(s.cards[id],grade,at);
    s=applyDueReview(catalog,s,id,grade,at,reviewDue);
    assert.deepEqual(s.cards[id],expected.card);
    assert.deepEqual(readV3Backup(JSON.parse(JSON.stringify({app:'phanvanthang',state:s})),catalog),s);
    at=s.cards[id].due;
  }
  assert.equal(s.reviewLog.length,7);
});
