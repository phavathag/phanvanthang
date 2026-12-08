import test from 'node:test';
import assert from 'node:assert/strict';
import {ownsPreviewRegistration,acceptsPreviewController,canCheckPreviewUpdate,previewRegistrationStatus,focusPwaUpdateStatus} from '../architecture-preview/src/pwa-registration.ts';

const scope='http://127.0.0.1:1234/dist-pwa/';
const worker=scope+'pvt-architecture-sw.js';
const owned={scriptURL:worker};
const foreign={scriptURL:scope+'foreign.js'};
const reg=patch=>({scope,active:owned,waiting:null,installing:null,...patch});
const owns=value=>ownsPreviewRegistration(value,scope,worker);
const can=(value,controller=owned)=>canCheckPreviewUpdate(value,controller,scope,worker);

test('owned active, installing, waiting and same-script combinations are allowed',()=>{
  for(const value of [reg(),reg({active:null,installing:owned}),reg({active:null,waiting:owned}),reg({waiting:owned}),reg({installing:owned})])assert.equal(owns(value),true);
});
test('missing registration, empty worker set and different scope fail closed',()=>{
  for(const value of [undefined,null,reg({active:null}),reg({scope:'http://127.0.0.1:1234/'}),reg({scope:scope+'nested/'})])assert.equal(owns(value),false);
});
test('every occupied worker slot must match, not just one',()=>{
  for(const value of [reg({active:foreign,waiting:owned}),reg({waiting:foreign}),reg({installing:foreign}),reg({active:foreign,installing:owned}),reg({active:null,waiting:foreign,installing:owned})])assert.equal(owns(value),false);
});
test('script URL comparison is exact, including query and origin',()=>{
  for(const scriptURL of [worker+'?other=1',worker.replace('127.0.0.1','localhost'),worker.replace('1234','1235')])assert.equal(owns(reg({active:{scriptURL}})),false);
});
test('no controller is acceptable during setup; a foreign controller is never accepted',()=>{
  assert.equal(acceptsPreviewController(null,worker),true);
  assert.equal(acceptsPreviewController(owned,worker),true);
  assert.equal(acceptsPreviewController(foreign,worker),false);
});
test('manual update requires owned active controller and no waiting worker',()=>{
  assert.equal(can(reg()),true);
  assert.equal(can(reg({installing:owned})),true);
  for(const value of [null,reg({waiting:owned}),reg({installing:foreign}),reg({active:null,installing:owned})])assert.equal(can(value),false);
  assert.equal(can(reg(),null),false);
  assert.equal(can(reg(),foreign),false);
});

const statusOf=(value,controller=owned,state)=>previewRegistrationStatus(value,controller,scope,worker,state);

test('matching controller without an active registration worker is not ready',()=>{
  const installing=reg({active:null,installing:owned});
  assert.equal(statusOf(installing,owned,'installing'),'preparing');
  assert.equal(statusOf(installing,owned,'activated'),'preparing');
  assert.equal(statusOf(installing,owned,'redundant'),'error');
  assert.equal(statusOf(reg(),owned,'activated'),'ready');
});
test('readiness preserves setup, waiting, error and valid active-worker states',()=>{
  for(const value of [null,undefined])assert.equal(statusOf(value),'preparing');
  assert.equal(statusOf(reg(),null),'preparing');
  assert.equal(statusOf(reg(),null,'redundant'),'error');
  assert.equal(statusOf(reg(),foreign),'error');
  assert.equal(statusOf(null,foreign),'error');
  assert.equal(statusOf(reg({scope:scope+'nested/'})),'error');
  assert.equal(statusOf(reg({active:null})),'error');
  assert.equal(statusOf(reg({waiting:foreign})),'error');
  assert.equal(statusOf(reg({waiting:owned})),'waiting');
  assert.equal(statusOf(reg({active:null,waiting:owned}),null),'waiting');
  assert.equal(statusOf(reg({installing:owned}),owned,'redundant'),'ready');
});
test('ready and manual-update eligibility agree across registration snapshots',()=>{
  const states=[null,owned,foreign];
  for(const active of states)for(const waiting of states)for(const installing of states)for(const controller of states){
    const value=reg({active,waiting,installing});
    assert.equal(statusOf(value,controller)==='ready',can(value,controller));
  }
});

function updateFocusFixture(){
  const calls=[],doc={activeElement:null},other={};
  const status={ownerDocument:doc,isConnected:true,tabIndex:-1,matches:s=>s==='[role="status"]',
    focus(options){calls.push(['focus',options]);doc.activeElement=this},scrollIntoView(options){calls.push(['scroll',options])}};
  const panel={contains:n=>n===status};
  const button={ownerDocument:doc,isConnected:true,disabled:false,matches:()=>false,closest:s=>s==='aside'?panel:null};
  doc.activeElement=button;
  return {calls,doc,other,status,panel,button};
}
test('focused update button transfers focus to its own status before disabling',()=>{
  const {calls,doc,status,button}=updateFocusFixture();
  assert.equal(focusPwaUpdateStatus(button,status),true);
  assert.equal(doc.activeElement,status);
  assert.deepEqual(calls,[['focus',{preventScroll:true}],['scroll',{block:'nearest'}]]);
  assert.equal(focusPwaUpdateStatus(button,status),false);
  assert.equal(calls.length,2);
});
test('unfocused, disabled, detached or wrong status targets do not steal focus',()=>{
  for(const kind of ['other','disabled','inherited-disabled','detached-button','detached-status','foreign','outside','no-panel','tabindex','role','missing']){
    const {calls,doc,other,status,panel,button}=updateFocusFixture();
    if(kind==='other')doc.activeElement=other;
    if(kind==='disabled')button.disabled=true;
    if(kind==='inherited-disabled')button.matches=s=>s===':disabled';
    if(kind==='detached-button')button.isConnected=false;
    if(kind==='detached-status')status.isConnected=false;
    if(kind==='foreign')status.ownerDocument={};
    if(kind==='outside')panel.contains=()=>false;
    if(kind==='no-panel')button.closest=()=>null;
    if(kind==='tabindex')status.tabIndex=0;
    if(kind==='role')status.matches=()=>false;
    const before=doc.activeElement;
    assert.equal(focusPwaUpdateStatus(button,kind==='missing'?null:status),false,kind);
    assert.equal(doc.activeElement,before);
    assert.deepEqual(calls,[]);
  }
});
test('failed focus never scrolls the PWA status',()=>{
  const {calls,doc,status,button}=updateFocusFixture();
  status.focus=options=>calls.push(['focus',options]);
  assert.equal(focusPwaUpdateStatus(button,status),false);
  assert.equal(doc.activeElement,button);
  assert.deepEqual(calls,[['focus',{preventScroll:true}]]);
});
