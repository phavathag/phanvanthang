import test from 'node:test';
import assert from 'node:assert/strict';
import {reviewStartBlocked,reviewRoundStale} from '../architecture-preview/src/review-controls.ts';

test('initial and completed rounds permit starting either mode',()=>{
  assert.equal(reviewStartBlocked(null,false,false),false);
  assert.equal(reviewStartBlocked({done:true},false,false),false);
});
test('active due and free rounds cannot be replaced before explicit stop',()=>{
  for(const mode of ['due','free'])for(const revealed of [false,true])for(const conflict of [false,true]){
    const view={done:false,mode,revealed,conflict};
    const before=structuredClone(view);
    assert.equal(reviewStartBlocked(view,false,false),true);
    assert.equal(reviewStartBlocked(view,true,false),false);
    assert.deepEqual(view,before);
  }
});
test('pending writes block starts even when the round appears finished or stopped',()=>{
  for(const view of [null,{done:false},{done:true}])for(const stopped of [false,true]){
    assert.equal(reviewStartBlocked(view,stopped,true),true);
  }
});
test('tab navigation with an unchanged RAM revision preserves an active round',()=>{
  for(const mode of ['due','free'])for(const revealed of [false,true]){
    const view={done:false,mode,revealed};
    assert.equal(reviewRoundStale(view,false,false,5,5),false);
    assert.equal(reviewRoundStale(view,false,false,5,6),true);
    assert.equal(reviewRoundStale(view,false,false,null,6),true);
    assert.equal(reviewRoundStale(view,false,false,6,5),true);
  }
});
test('an own successful rating updates its bound revision; other writes remain stale',()=>{
  const view={done:false};
  assert.equal(reviewRoundStale(view,false,true,5,6),false);
  assert.equal(reviewRoundStale(view,false,false,6,6),false);
  assert.equal(reviewRoundStale(view,false,false,6,7),true);
});
test('initial, stopped and completed rounds are not blocked by an old revision',()=>{
  assert.equal(reviewRoundStale(null,false,false,null,7),false);
  assert.equal(reviewRoundStale({done:false},true,false,5,7),false);
  assert.equal(reviewRoundStale({done:true},false,false,5,7),false);
});
