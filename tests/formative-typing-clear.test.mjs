import test from 'node:test';
import assert from 'node:assert/strict';
import {emptyFormativeDraft,resumeFormativeDraft,parkFormativeDraft,clearFormativeTyped} from '../architecture-preview/src/formative-draft.ts';

const roundFor=()=>Object.freeze({seed:42,index:2,correct:1,skipped:1,tasks:Object.freeze([{kind:'match'},{kind:'pinyin'},{kind:'type'},{kind:'order'}].map(Object.freeze)),feedback:null});
const stateFor=(round,typed='confirmed')=>Object.freeze({...resumeFormativeDraft(emptyFormativeDraft()),round,choice:0,matching:Object.freeze([1,0]),ordering:Object.freeze([2,0]),typed,error:'retry'});

test('clear confirmed text including whitespace and Unicode without changing round or other fields',()=>{
  const cases=['ni hao','你好','   ','\t','𠀀','ni\u030c','错'.repeat(200)];
  for(const typed of cases){
    const round=roundFor(),state=stateFor(round,typed),before=structuredClone(state);
    const cleared=Object.freeze(clearFormativeTyped(state,round));
    assert.deepEqual(cleared,{...state,typed:'',error:''});
    assert.equal(cleared.round,round);assert.equal(cleared.matching,state.matching);assert.equal(cleared.ordering,state.ordering);
    assert.deepEqual(state,before);assert.equal(clearFormativeTyped(cleared,round),null);
  }
  console.log('Checked '+cases.length+' synthetic confirmed text drafts.');
});

test('typed clear fails closed for stale, empty, wrong-kind, resolved or composing state',()=>{
  const round=roundFor(),state=stateFor(round);
  assert.equal(clearFormativeTyped(state,roundFor()),null);
  assert.equal(clearFormativeTyped({...state,round:null},round),null);
  assert.equal(clearFormativeTyped({...state,typed:''},round),null);
  for(const compositionBase of ['', 'confirmed']){
    const composing=Object.freeze({...state,compositionBase,typed:'unfinished'});
    assert.equal(clearFormativeTyped(composing,round),null);
    assert.equal(composing.typed,'unfinished');assert.equal(composing.compositionBase,compositionBase);
  }
  for(const bad of [{...round,index:0},{...round,index:1},{...round,index:3},{...round,index:4},{...round,feedback:{correct:true}},{...round,feedback:{correct:false}},{...round,feedback:{skipped:true}},{...round,feedback:{skipped:true,reference:'sample'}}]){
    assert.equal(clearFormativeTyped(stateFor(bad),bad),null);
  }
});

test('cleared draft survives repeated park/resume and allows a new confirmed answer',()=>{
  const round=roundFor(),state=stateFor(round,'旧');
  const cleared=clearFormativeTyped(state,round);
  let resumed=cleared;
  for(let i=0;i<3;i++){
    const parked=parkFormativeDraft(resumed);
    assert.equal(Object.hasOwn(parked,'compositionBase'),false);
    resumed=resumeFormativeDraft(parked);
    assert.deepEqual(resumed,cleared);assert.equal(resumed.round,round);
  }
  const typing={...resumed,typed:'新'};
  assert.deepEqual(clearFormativeTyped(typing,round),cleared);
  const composing={...resumed,typed:'xin',compositionBase:''};
  assert.equal(clearFormativeTyped(composing,round),null);
  assert.equal(resumeFormativeDraft(parkFormativeDraft(composing)).typed,'');
  assert.equal(state.typed,'旧');
});
