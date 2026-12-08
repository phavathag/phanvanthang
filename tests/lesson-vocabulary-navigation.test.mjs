import test from 'node:test';
import assert from 'node:assert/strict';
import {wordEnrolled,nextEnrollmentWord,focusWordEnrollment} from '../architecture-preview/src/lesson-vocabulary-navigation.ts';

const words=Object.freeze(['a','b','c','d','e','f'].map(id=>Object.freeze({id})));
const ids=words.map(w=>w.id);
const selected=mask=>ids.filter((_,i)=>mask&(1<<i));
test('next enrollment follows catalog order and requires both seen and own card across 4096 masks',()=>{
  let cases=0;
  for(let seenMask=0;seenMask<64;seenMask++)for(let cardMask=0;cardMask<64;cardMask++){
    const state=Object.freeze({seen:Object.freeze([...selected(seenMask),'outside']),cards:Object.freeze(Object.fromEntries([...selected(cardMask),'outside'].map(id=>[id,{due:10}])))});
    const before=structuredClone(state);
    const enrolled=seenMask&cardMask;
    assert.equal(nextEnrollmentWord(words,state),ids.find((_,i)=>!(enrolled&(1<<i)))??null);
    ids.forEach((id,i)=>assert.equal(wordEnrolled(state,id),Boolean(enrolled&(1<<i))));
    assert.deepEqual(state,before);cases++;
  }
  assert.equal(cases,4096);
});
test('empty, duplicate seen, inherited card, unseen own card, and other lesson entries',()=>{
  const state={seen:['a','a','b','outside'],cards:Object.assign(Object.create({a:{due:10}}),{b:{due:10},c:{due:10},outside:{due:10}})};
  assert.equal(nextEnrollmentWord([],state),null);
  assert.equal(nextEnrollmentWord(words,state),'a');
  assert.equal(nextEnrollmentWord(words.slice(1),state),'c');
  assert.equal(nextEnrollmentWord([{id:'b'}],state),null);
  assert.equal(nextEnrollmentWord([{id:'z'}],state),'z');
});
function fixture({contained=true,eligible=true,focusWorks=true}={}){
  const calls=[],document={activeElement:null,getElementById(id){calls.push(['lookup',id]);return id===':r1:-enroll-a'?target:null}};
  const target={matches(selector){calls.push(['matches',selector]);return eligible},focus(options){calls.push(['focus',options]);if(focusWorks)document.activeElement=target},scrollIntoView(options){calls.push(['scroll',options])}};
  return {document,target,calls,root:{ownerDocument:document,contains(node){return contained&&node===target}}};
}
test('focus resolves literal ID inside the lesson, then scrolls only after success',()=>{
  const {root,target,document,calls}=fixture();
  assert.equal(focusWordEnrollment(root,':r1:-enroll-a'),true);
  assert.equal(document.activeElement,target);
  assert.deepEqual(calls,[['lookup',':r1:-enroll-a'],['matches','button[data-word-enrollment]:enabled'],['focus',{preventScroll:true}],['scroll',{block:'center'}]]);
});
test('missing, outside, ineligible or failed focus does not activate or scroll',()=>{
  assert.equal(focusWordEnrollment(null,'missing'),false);
  const missing=fixture();assert.equal(focusWordEnrollment(missing.root,'missing'),false);
  assert.deepEqual(missing.calls,[['lookup','missing']]);
  for(const options of [{contained:false},{eligible:false},{focusWorks:false}]){
    const {root,calls}=fixture(options);
    assert.equal(focusWordEnrollment(root,':r1:-enroll-a'),false);
    assert.ok(!calls.some(([name])=>name==='scroll'));
    if(options.focusWorks!==false)assert.ok(!calls.some(([name])=>name==='focus'));
  }
});
