import test from 'node:test';
import assert from 'node:assert/strict';
import {focusSpeechTerminal} from '../architecture-preview/src/speech-focus.ts';

function fixture({focused=true,disabled=false,originConnected=true,statusConnected=true,sameDocument=true,tabIndex=-1,isStatus=true,focusWorks=true}={}){
  const calls=[],doc={activeElement:null};
  const origin={ownerDocument:doc,disabled,isConnected:originConnected};
  const status={ownerDocument:sameDocument?doc:{},isConnected:statusConnected,tabIndex,
    matches(selector){return isStatus&&selector==='[role="status"]'},
    focus(options){calls.push(['focus',options]);if(focusWorks)doc.activeElement=status},
    scrollIntoView(options){calls.push(['scroll',options])}};
  doc.activeElement=focused?origin:{};
  return {origin,status,doc,calls};
}

test('terminal speech moves focused Stop to an inert status exactly once',()=>{
  const {origin,status,doc,calls}=fixture();
  assert.equal(focusSpeechTerminal(origin,status,false),true);
  assert.equal(doc.activeElement,status);
  assert.equal(focusSpeechTerminal(origin,status,false),false);
  assert.deepEqual(calls,[['focus',{preventScroll:true}],['scroll',{block:'nearest'}]]);
});

test('active notices and unrelated focus never move keyboard focus',()=>{
  for(const [options,active] of [[{},true],[{focused:false},false]]){
    const {origin,status,doc,calls}=fixture(options),before=doc.activeElement;
    assert.equal(focusSpeechTerminal(origin,status,active),false);
    assert.equal(doc.activeElement,before);assert.deepEqual(calls,[]);
  }
});

test('unavailable or invalid speech controls never receive focus',()=>{
  for(const options of [{disabled:true},{originConnected:false},{statusConnected:false},{sameDocument:false},{tabIndex:0},{isStatus:false}]){
    const {origin,status,doc,calls}=fixture(options);
    assert.equal(focusSpeechTerminal(origin,status,false),false);
    assert.equal(doc.activeElement,origin);assert.deepEqual(calls,[]);
  }
  const {origin,status,calls}=fixture();
  assert.equal(focusSpeechTerminal(null,status,false),false);
  assert.equal(focusSpeechTerminal(origin,null,false),false);
  assert.deepEqual(calls,[]);
});

test('failed status focus does not scroll',()=>{
  const {origin,status,doc,calls}=fixture({focusWorks:false});
  assert.equal(focusSpeechTerminal(origin,status,false),false);
  assert.equal(doc.activeElement,origin);
  assert.deepEqual(calls,[['focus',{preventScroll:true}]]);
});
