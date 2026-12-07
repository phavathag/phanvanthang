import test from 'node:test';
import assert from 'node:assert/strict';
import {focusClearedChoice} from '../architecture-preview/src/choice-clear-focus.ts';

const modes=[['radio','fieldset','input[type="radio"]:not(:disabled)'],['matching','fieldset','select:not(:disabled)'],['typed','form','input.formative-input:not(:disabled)']];
function fixture(mode,flags={}){
  const [kind,scope,selector]=mode,calls=[],doc={activeElement:null},other={};
  const target={isConnected:!flags.detachedTarget,ownerDocument:flags.foreign?{}:doc,matches:s=>s===':disabled'&&!!flags.disabledTarget,focus(o){calls.push(['focus',o]);if(!flags.failed)doc.activeElement=target},scrollIntoView(o){calls.push(['scroll',o])}};
  const group={querySelector(s){calls.push(['query',s]);return s===selector&&!flags.noTarget?target:null},contains:n=>n===target&&!flags.outside};
  const origin={isConnected:!flags.detachedOrigin,disabled:!!flags.disabledOrigin,ownerDocument:doc,matches:s=>s===':disabled'&&!!flags.disabledAncestor,closest(s){calls.push(['scope',s]);return s===scope&&!flags.noGroup?group:null}};
  doc.activeElement=flags.unfocused?other:origin;
  return {kind,scope,selector,calls,doc,origin,target,other};
}

test('each clear mode restores only its focused origin to its scoped control',()=>{
  for(const mode of modes){
    const {kind,scope,selector,calls,doc,origin,target}=fixture(mode);
    assert.equal(focusClearedChoice(origin,kind),true);
    assert.equal(doc.activeElement,target);
    assert.equal(focusClearedChoice(origin,kind),false);
    assert.deepEqual(calls,[['scope',scope],['query',selector],['focus',{preventScroll:true}],['scroll',{block:'nearest'}]]);
  }
});

test('all modes preserve unrelated focus and ignore disabled or detached origin',()=>{
  for(const mode of modes)for(const flag of ['unfocused','detachedOrigin','disabledOrigin','disabledAncestor']){
    const {kind,calls,doc,origin}=fixture(mode,{[flag]:true}),before=doc.activeElement;
    assert.equal(focusClearedChoice(origin,kind),false);
    assert.equal(doc.activeElement,before);assert.deepEqual(calls,[]);
  }
});

test('all modes reject missing, disconnected, foreign, disabled or out-of-scope controls',()=>{
  for(const mode of modes)for(const flag of ['noGroup','noTarget','detachedTarget','foreign','disabledTarget','outside']){
    const {kind,calls,doc,origin}=fixture(mode,{[flag]:true});
    assert.equal(focusClearedChoice(origin,kind),false);
    assert.equal(doc.activeElement,origin);assert.ok(calls.every(([name])=>name==='scope'||name==='query'));
  }
});

test('all modes avoid scrolling when focus fails',()=>{
  for(const mode of modes){
    const {kind,calls,doc,origin}=fixture(mode,{failed:true});
    assert.equal(focusClearedChoice(origin,kind),false);
    assert.equal(doc.activeElement,origin);
    assert.deepEqual(calls.slice(-1),[['focus',{preventScroll:true}]]);
    assert.ok(calls.every(([name])=>name!=='scroll'));
  }
});

test('two notebook question groups retain independent focus and never select an answer',()=>{
  const mode=modes[0],a=fixture(mode),b=fixture(mode);
  const doc=a.doc;
  b.origin.ownerDocument=doc;
  b.target.ownerDocument=doc;
  // Rebind the second group's focus mock to the shared document.
  b.target.focus=options=>{b.calls.push(['focus',options]);doc.activeElement=b.target};
  a.target.checked=false;
  b.target.checked=true;
  doc.activeElement=b.target;
  assert.equal(focusClearedChoice(a.origin,'radio'),false);
  assert.equal(doc.activeElement,b.target);
  assert.deepEqual(a.calls,[]);
  doc.activeElement=a.origin;
  assert.equal(focusClearedChoice(a.origin,'radio'),true);
  assert.equal(doc.activeElement,a.target);
  assert.deepEqual(b.calls,[]);
  assert.equal(a.target.checked,false);
  assert.equal(b.target.checked,true);
  doc.activeElement=b.origin;
  assert.equal(focusClearedChoice(b.origin,'radio'),true);
  assert.equal(doc.activeElement,b.target);
  assert.equal(a.target.checked,false);
  assert.equal(b.target.checked,true);
});
