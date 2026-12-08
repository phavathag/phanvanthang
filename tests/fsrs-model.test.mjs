import test from 'node:test';
import assert from 'node:assert/strict';
import { preserveLegacy, readReviewCard, migrateLegacyCards, validTime } from '../src/review/model.ts';
const snapshot = () => ({engine:'fsrs-6',version:'5.4.2',due:2000,last_review:1000,stability:2.3,difficulty:5,elapsed_days:0,scheduled_days:2,learning_steps:0,reps:2,lapses:0,state:2});
test('migration keeps every original due and stage and does not change V2 source',()=>{
  const v2={'f01-nihao':{stage:4,due:123456789},'f02-wo':{stage:0,due:0}};const original=structuredClone(v2);
  const cards=migrateLegacyCards(v2);assert.deepEqual(v2,original);
  assert.deepEqual(cards['f01-nihao'],{engine:'legacy-v2',stage:4,due:123456789});
  assert.deepEqual(cards['f02-wo'],{engine:'legacy-v2',stage:0,due:0});
  assert.equal('last_review' in cards['f01-nihao'],false);
});
test('legacy data copies only defined fields, no invented reviews',()=>{
  assert.deepEqual(preserveLegacy({stage:2,due:10,stability:99,last_review:9}),{engine:'legacy-v2',stage:2,due:10});
});
test('review snapshot survives JSON round-trip',()=>{
  const c=snapshot();assert.deepEqual(readReviewCard(JSON.parse(JSON.stringify(c))),c);
});
test('wrong FSRS version, bad state, invalid counters, dates and nonfinite values rejected',()=>{
  for(const patch of [{version:'6.0.1'},{state:0},{state:4},{reps:0},{lapses:3},{due:999},{due:Infinity},{last_review:-1},{difficulty:11},{stability:0},{stability:NaN},{learning_steps:1.5}])assert.throws(()=>readReviewCard({...snapshot(),...patch}));
});
test('corrupt legacy maps and dangerous IDs rejected',()=>{
  for(const x of [null,[],{word:{stage:5,due:1}},{word:{stage:1,due:-1}},JSON.parse('{"__proto__":{"stage":1,"due":1}}'),{constructor:{stage:1,due:2}}])assert.throws(()=>migrateLegacyCards(x));
});
test('timestamp bounds are valid JavaScript date integers',()=>{
  assert.equal(validTime(0),true);assert.equal(validTime(8640000000000000),true);for(const x of [-1,1.5,8640000000000001,NaN,'123'])assert.equal(validTime(x),false);
});
