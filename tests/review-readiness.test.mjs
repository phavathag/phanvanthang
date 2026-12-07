import test from 'node:test';
import assert from 'node:assert/strict';
import {reviewReadiness} from '../architecture-preview/src/review-readiness.ts';

const now=1000;
const plan=(n,remaining=0)=>Object.freeze({reviewIds:Object.freeze(Array.from({length:n},(_,i)=>'w'+i)),remainingDue:remaining});

test('empty projection and zero due with future cards are distinct',()=>{
  assert.deepEqual(reviewReadiness(plan(0),{},now),{due:0,planned:0,remaining:0,nextDue:null});
  assert.deepEqual(reviewReadiness(plan(0),{later:{due:4000},earlier:{due:2000}},now),{due:0,planned:0,remaining:0,nextDue:2000});
});

test('planner counts are retained and due-now is not a future date',()=>{
  const cards=Object.freeze({past:Object.freeze({due:999}),exact:Object.freeze({due:1000}),future:Object.freeze({due:1001})});
  const p=plan(1,1);
  const before=structuredClone({p,cards});
  assert.deepEqual(reviewReadiness(p,cards,now),{due:2,planned:1,remaining:1,nextDue:1001});
  assert.deepEqual(reviewReadiness(p,cards,1001),{due:2,planned:1,remaining:1,nextDue:null});
  assert.deepEqual({p,cards},before);
});

test('bounded planner estimates and minimum strictly future date across mixed projections',()=>{
  let cases=0;
  for(let size=0;size<=36;size++)for(let current=0;current<=40;current++){
    const cards=Object.freeze(Object.fromEntries(Array.from({length:size},(_,i)=>['w'+i,Object.freeze({due:i+1})]).reverse()));
    const count=Math.min(size,current),planned=Math.min(20,count);
    const row=reviewReadiness(plan(planned,count-planned),cards,current);
    assert.deepEqual(row,{due:count,planned,remaining:count-planned,nextDue:current<size?current+1:null});
    cases++;
  }
  assert.equal(cases,1517);
});
