import test from 'node:test';
import assert from 'node:assert/strict';
import {reviewRatingSummary} from '../architecture-preview/src/review-rating-summary.ts';

const result=(rating,nextDue)=>Object.freeze({rating,nextDue});
const round=(mode,results)=>Object.freeze({mode,results:Object.freeze(results)});

test('empty and free rounds never show a rated summary',()=>{
  assert.equal(reviewRatingSummary(round('due',[])),null);
  assert.equal(reviewRatingSummary(round('free',[])),null);
  assert.equal(reviewRatingSummary(round('free',[result(4,100)])),null);
});

test('partial round reports only committed ratings and their earliest recorded due',()=>{
  const view=Object.freeze({...round('due',[result(3,900),result(1,100)]),index:2,total:6,revealed:true});
  const before=structuredClone(view);
  assert.deepEqual(reviewRatingSummary(view),{counts:{1:1,2:0,3:1,4:0},earliestDue:100});
  assert.deepEqual(view,before);
});

test('complete mixed round retains all four categories, including zero counts',()=>{
  const view=round('due',[result(1,800),result(2,900),result(3,500),result(4,1200),result(3,600),result(4,700)]);
  assert.deepEqual(reviewRatingSummary(view),{counts:{1:1,2:1,3:2,4:2},earliestDue:500});
  assert.deepEqual(reviewRatingSummary(round('due',[result(4,0)])),{counts:{1:0,2:0,3:0,4:1},earliestDue:0});
});

test('exhaustive six-rating sequences preserve counts and minimum due independent of order',()=>{
  let cases=0;
  for(let mask=0;mask<4**6;mask++){
    let n=mask;
    const results=Array.from({length:6},(_,i)=>{const rating=n%4+1;n=Math.floor(n/4);return result(rating,(6-i)*100+rating)});
    const view=round('due',results);
    const expected=Object.fromEntries([1,2,3,4].map(r=>[r,results.filter(x=>x.rating===r).length]));
    const actual=reviewRatingSummary(view);
    assert.deepEqual(actual,{counts:expected,earliestDue:Math.min(...results.map(x=>x.nextDue))});
    assert.deepEqual(reviewRatingSummary(round('due',[...results].reverse())),actual);
    cases++;
  }
  assert.equal(cases,4096);
});
