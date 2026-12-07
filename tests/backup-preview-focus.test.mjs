import test from 'node:test';
import assert from 'node:assert/strict';
import {captureBackupDismissFocus,restoreBackupDismissFocus} from '../architecture-preview/src/backup-preview-focus.ts';

function fixture(){
  const calls=[],doc={activeElement:null,body:{}},other={};
  const field={ownerDocument:doc,isConnected:true,disabled:true,
    matches(selector){return selector==='input[type="file"]'||(selector==='input[type="file"]:enabled'&&!this.disabled)},
    focus(options){calls.push(['focus',options]);doc.activeElement=this},scrollIntoView(options){calls.push(['scroll',options])}};
  const section={contains:n=>n===field};
  const origin={ownerDocument:doc,isConnected:true,disabled:false,matches:()=>false,closest:s=>s==='section'?section:null};
  doc.activeElement=origin;
  function dismiss(){origin.isConnected=false;field.disabled=false;doc.activeElement=doc.body;}
  return {calls,doc,other,field,origin,section,dismiss};
}

test('focused cancel or clear recovers the original input only after removal',()=>{
  for(const busy of [false,true]){
    const {calls,doc,field,origin,dismiss}=fixture();field.disabled=busy;
    const request=captureBackupDismissFocus(origin,field);
    assert.deepEqual(request,{origin,field});
    assert.equal(restoreBackupDismissFocus(field,request),false);
    assert.deepEqual(calls,[]);
    dismiss();
    assert.equal(restoreBackupDismissFocus(field,request),true);
    assert.equal(doc.activeElement,field);
    assert.deepEqual(calls,[['focus',{preventScroll:true}],['scroll',{block:'nearest'}]]);
    assert.equal(restoreBackupDismissFocus(field,request),false);
    assert.equal(calls.length,2);
  }
});
test('capture rejects unfocused, disconnected, foreign and ineligible controls',()=>{
  for(const kind of ['unfocused','body','disabled-origin','inherited-disabled','detached-origin','detached-field','foreign-field','outside','no-section','wrong-input','missing-input']){
    const {calls,doc,other,field,origin,section}=fixture();
    if(kind==='unfocused')doc.activeElement=other;
    if(kind==='body')doc.activeElement=doc.body;
    if(kind==='disabled-origin')origin.disabled=true;
    if(kind==='inherited-disabled')origin.matches=s=>s===':disabled';
    if(kind==='detached-origin')origin.isConnected=false;
    if(kind==='detached-field')field.isConnected=false;
    if(kind==='foreign-field')field.ownerDocument={};
    if(kind==='outside')section.contains=()=>false;
    if(kind==='no-section')origin.closest=()=>null;
    if(kind==='wrong-input')field.matches=()=>false;
    const before=doc.activeElement;
    assert.equal(captureBackupDismissFocus(origin,kind==='missing-input'?null:field),null,kind);
    assert.equal(doc.activeElement,before);assert.deepEqual(calls,[]);
  }
});
test('restore rejects later focus, live origins and unavailable or replaced inputs',()=>{
  for(const kind of ['later-focus','still-connected','detached-field','disabled-field','wrong-input','foreign-origin','replaced-input','missing-input','missing-request']){
    const {calls,doc,other,field,origin,dismiss}=fixture();
    const request=captureBackupDismissFocus(origin,field);dismiss();
    if(kind==='later-focus')doc.activeElement=other;
    if(kind==='still-connected')origin.isConnected=true;
    if(kind==='detached-field')field.isConnected=false;
    if(kind==='disabled-field')field.disabled=true;
    if(kind==='wrong-input')field.matches=()=>false;
    if(kind==='foreign-origin')origin.ownerDocument={};
    const target=kind==='missing-input'?null:kind==='replaced-input'?{...field}:field;
    const before=doc.activeElement;
    assert.equal(restoreBackupDismissFocus(target,kind==='missing-request'?null:request),false,kind);
    assert.equal(doc.activeElement,before);assert.deepEqual(calls,[]);
  }
});
test('failed input focus never scrolls',()=>{
  const {calls,doc,field,origin,dismiss}=fixture();
  const request=captureBackupDismissFocus(origin,field);dismiss();
  field.focus=options=>calls.push(['focus',options]);
  assert.equal(restoreBackupDismissFocus(field,request),false);
  assert.equal(doc.activeElement,doc.body);assert.deepEqual(calls,[['focus',{preventScroll:true}]]);
});
