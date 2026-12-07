import test from 'node:test';
import assert from 'node:assert/strict';
import {assessmentVocabularyRequirement} from '../architecture-preview/src/assessment-vocabulary.ts';

const words=Object.freeze(Array.from({length:6},(_,i)=>Object.freeze({id:'word-'+i})));
const ids=words.map(w=>w.id);
const select=mask=>ids.filter((_,i)=>mask&(1<<i));

test('all six-word seen masks report the exact first missing word and count',()=>{
  for(let mask=0;mask<64;mask++){
    const seen=Object.freeze([...select(mask),'outside']);
    const before=structuredClone(seen);
    const missing=ids.filter((_,i)=>!(mask&(1<<i)));
    assert.deepEqual(assessmentVocabularyRequirement(words,seen),{total:6,seen:6-missing.length,missing:missing.length,firstUnseenId:missing[0]??null});
    assert.deepEqual(seen,before);
  }
});

test('the first missing word follows this lesson order, not seen order',()=>{
  const seen=Object.freeze(['word-5','word-1','word-1','elsewhere']);
  assert.deepEqual(assessmentVocabularyRequirement([words[5],words[3],words[1],words[0]],seen),{total:4,seen:2,missing:2,firstUnseenId:'word-3'});
});

test('all seen and empty lesson projections never produce a navigation target',()=>{
  assert.deepEqual(assessmentVocabularyRequirement(words,ids),{total:6,seen:6,missing:0,firstUnseenId:null});
  assert.deepEqual(assessmentVocabularyRequirement([],ids),{total:0,seen:0,missing:0,firstUnseenId:null});
});

test('independent lessons and every seen/card mask pair use seen only, as in recordAttempt',()=>{
  const other=Object.freeze([{id:'outside'}]);
  let cases=0;
  for(let seenMask=0;seenMask<64;seenMask++)for(let cardMask=0;cardMask<64;cardMask++){
    const state=Object.freeze({seen:Object.freeze(select(seenMask)),cards:Object.freeze(Object.fromEntries(select(cardMask).map(id=>[id,{}])))});
    const before=JSON.stringify(state);
    const result=assessmentVocabularyRequirement(words,state.seen);
    assert.equal(result.missing,6-select(seenMask).length);
    assert.equal(result.firstUnseenId,ids.find(id=>!state.seen.includes(id))??null);
    assert.equal(assessmentVocabularyRequirement(other,state.seen).missing,1);
    assert.equal(JSON.stringify(state),before);
    cases++;
  }
  assert.equal(cases,4096);
});
