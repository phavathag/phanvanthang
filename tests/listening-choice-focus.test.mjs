import test from 'node:test';
import assert from 'node:assert/strict';
import {focusClearedListeningChoice} from '../architecture-preview/src/listening-choice-focus.ts';

function fixture({focused=true,originConnected=true,originDisabled=false,groupExists=true,targetExists=true,targetConnected=true,sameDocument=true,contained=true,targetDisabled=false,focusWorks=true}={}){
  const calls=[],doc={activeElement:null};
  const target={ownerDocument:sameDocument?doc:{},isConnected:targetConnected,matches:s=>s===':disabled'&&targetDisabled,focus(options){calls.push(['focus',options]);if(focusWorks)doc.activeElement=target},scrollIntoView(options){calls.push(['scroll',options])}};
  const group={querySelector:s=>s==='input[type="radio"]:not(:disabled)'&&targetExists?target:null,contains:n=>contained&&n===target};
  const origin={ownerDocument:doc,isConnected:originConnected,disabled:originDisabled,matches:s=>s===':disabled'&&originDisabled,closest:s=>s==='fieldset'&&groupExists?group:null};
  doc.activeElement=focused?origin:{};
  return {origin,target,doc,calls};
}

test('focused listening clear moves to enabled radio exactly once',()=>{
  const {origin,target,doc,calls}=fixture();
  assert.equal(focusClearedListeningChoice(origin),true);
  assert.equal(doc.activeElement,target);
  assert.equal(focusClearedListeningChoice(origin),false);
  assert.deepEqual(calls,[['focus',{preventScroll:true}],['scroll',{block:'nearest'}]]);
});

test('unfocused listening clear preserves unrelated focus',()=>{
  const {origin,doc,calls}=fixture({focused:false});const before=doc.activeElement;
  assert.equal(focusClearedListeningChoice(origin),false);
  assert.equal(doc.activeElement,before);assert.deepEqual(calls,[]);
});

test('invalid or unavailable listening controls are inert',()=>{
  const names=['originConnected','groupExists','targetExists','targetConnected','sameDocument','contained'];
  for(const options of [...names.map(name=>({[name]:false})),{originDisabled:true},{targetDisabled:true}]){
    const {origin,doc,calls}=fixture(options);
    assert.equal(focusClearedListeningChoice(origin),false);
    assert.equal(doc.activeElement,origin);assert.deepEqual(calls,[]);
  }
});

test('failed listening-choice focus does not scroll',()=>{
  const {origin,doc,calls}=fixture({focusWorks:false});
  assert.equal(focusClearedListeningChoice(origin),false);
  assert.equal(doc.activeElement,origin);assert.deepEqual(calls,[['focus',{preventScroll:true}]]);
});
