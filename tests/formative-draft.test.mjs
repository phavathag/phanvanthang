import test from 'node:test';
import assert from 'node:assert/strict';
import {emptyFormativeDraft,resumeFormativeDraft,parkFormativeDraft} from '../architecture-preview/src/formative-draft.ts';

test('fresh drafts are independent and contain no IME state',()=>{
  const a=emptyFormativeDraft(),b=emptyFormativeDraft();
  assert.deepEqual(a,b);assert.notEqual(a,b);assert.notEqual(a.matching,b.matching);assert.notEqual(a.ordering,b.ordering);
  assert.equal(Object.hasOwn(a,'compositionBase'),false);
});
test('park and resume keep the round, choices, feedback and finalized text without mutation',()=>{
  const round={seed:42,index:2,correct:1,feedback:{correct:true}};
  const draft={round,choice:1,matching:[2,-1,0],ordering:[1,0],typed:'confirmed',error:''};
  const state=resumeFormativeDraft(draft),copy=structuredClone(state),parked=parkFormativeDraft(state);
  assert.deepEqual(parked,draft);assert.equal(parked.round,round);assert.deepEqual(state,copy);assert.equal(resumeFormativeDraft(parked).compositionBase,null);
});
test('open composition is discarded, including a composition beginning with empty text',()=>{
  for(const base of ['', 'confirmed']){
    const state={...resumeFormativeDraft(emptyFormativeDraft()),typed:'unfinished',compositionBase:base};
    const parked=parkFormativeDraft(state);
    assert.equal(parked.typed,base);assert.equal(Object.hasOwn(parked,'compositionBase'),false);
    assert.equal(state.typed,'unfinished');assert.equal(state.compositionBase,base);
    assert.equal(resumeFormativeDraft(parked).compositionBase,null);
  }
});
