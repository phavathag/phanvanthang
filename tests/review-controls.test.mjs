import test from 'node:test';
import assert from 'node:assert/strict';
import {reviewStartBlocked} from '../architecture-preview/src/review-controls.ts';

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
