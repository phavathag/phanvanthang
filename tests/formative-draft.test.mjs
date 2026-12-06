import test from 'node:test';
import assert from 'node:assert/strict';
import {emptyFormativeDraft,resumeFormativeDraft,parkFormativeDraft,clearFormativePinyinChoice} from '../architecture-preview/src/formative-draft.ts';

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

const pinyinRound=()=>Object.freeze({seed:42,index:1,correct:1,skipped:0,tasks:Object.freeze([{kind:'match'},{kind:'pinyin'},{kind:'type'},{kind:'order'}].map(Object.freeze)),feedback:null});
const draftFor=(round,choice=0)=>Object.freeze({...resumeFormativeDraft(emptyFormativeDraft()),round,choice,matching:Object.freeze([2,-1,0]),ordering:Object.freeze([1,0]),typed:'confirmed',error:'retry'});

test('clear Pinyin choice including index zero preserves the round and all unrelated draft fields',()=>{
  for(const choice of [0,1,2]){
    const round=pinyinRound(),state=draftFor(round,choice);
    const cleared=clearFormativePinyinChoice(state,round);
    assert.deepEqual(cleared,{...state,choice:null,error:''});
    assert.equal(cleared.round,round);assert.equal(cleared.matching,state.matching);assert.equal(cleared.ordering,state.ordering);
    assert.equal(state.choice,choice);assert.equal(state.error,'retry');
    assert.equal(clearFormativePinyinChoice(cleared,round),null);
  }
});
test('clear Pinyin rejects stale, terminal, wrong-kind, graded, skipped, and composing drafts',()=>{
  const round=pinyinRound(),state=draftFor(round);
  assert.equal(clearFormativePinyinChoice(state,pinyinRound()),null);
  assert.equal(clearFormativePinyinChoice({...state,round:null},round),null);
  assert.equal(clearFormativePinyinChoice({...state,compositionBase:''},round),null);
  for(const bad of [{...round,index:0},{...round,index:2},{...round,index:3},{...round,index:4},{...round,feedback:{correct:false}},{...round,feedback:{skipped:true}},{...round,feedback:{skipped:true,reference:'sample'}}]){
    assert.equal(clearFormativePinyinChoice(draftFor(bad),bad),null);
  }
});
test('cleared Pinyin draft survives park/resume, can be reselected and does not restore old choice',()=>{
  const round=pinyinRound(),state=draftFor(round,2);
  const resumed=resumeFormativeDraft(parkFormativeDraft(clearFormativePinyinChoice(state,round)));
  assert.equal(resumed.choice,null);assert.equal(resumed.round,round);
  const reselected={...resumed,choice:0};
  assert.equal(reselected.choice,0);assert.equal(clearFormativePinyinChoice(reselected,round).choice,null);
  assert.equal(state.choice,2);
});
