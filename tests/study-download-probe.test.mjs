import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

const source=readFileSync(new URL('./study-download-probe.js',import.meta.url),'utf8');
function harness(){
  const calls=[],listeners=[],window={};
  const failure=new Error('synthetic failure');
  let failCreate=false,failClick=false;
  class Anchor {
    constructor(download,href){this.download=download;this.href=href;}
    click(...args){calls.push(['click',this,args]);if(failClick)throw failure;return 'clicked';}
  }
  const URL={
    createObjectURL(...args){calls.push(['create',this,args]);if(failCreate)throw failure;return 'blob:synthetic';},
    revokeObjectURL(...args){calls.push(['revoke',this,args]);return 'revoked';}
  };
  const document={addEventListener(...args){listeners.push(args);}};
  runInNewContext(source,{window,document,URL,Blob,HTMLAnchorElement:Anchor});
  assert.equal(listeners.length,1);
  assert.equal(listeners[0][0],'click');assert.equal(listeners[0][2],true);
  const press=(text,trusted=true)=>listeners[0][1]({target:{closest:selector=>selector==='button'?{textContent:text}:null},isTrusted:trusted});
  const snapshot=()=>({...window.__pvtStudyDownloadQA()});
  return {calls,URL,Anchor,press,snapshot,window,failure,fail:()=>{failCreate=failClick=true;}};
}

test('study download probe forwards native calls and records only expected successful events',()=>{
  const h=harness(),blob=new Blob(['synthetic private body'],{type:'application/json'});
  h.press('  T\u1ea3i JSON phi\u00ean h\u1ecdc  ');
  const url=h.URL.createObjectURL(blob);
  const anchor=new h.Anchor('pvt-study-v3.json',url);
  assert.equal(anchor.click(),'clicked');assert.equal(h.URL.revokeObjectURL(url),'revoked');
  assert.deepEqual(h.calls,[['create',h.URL,[blob]],['click',anchor,[]],['revoke',h.URL,[url]]]);
  assert.deepEqual(h.snapshot(),{buttonClicks:1,trustedButtonClicks:1,jsonCreateCalls:1,jsonCreates:1,jsonCreateErrors:0,backupAnchorCalls:1,backupAnchorReturns:1,backupAnchorErrors:0,revokeCalls:1});
  const copy=h.window.__pvtStudyDownloadQA();copy.jsonCreates=99;
  assert.equal(h.snapshot().jsonCreates,1);
  assert.ok(Object.values(h.snapshot()).every(Number.isInteger));
  assert.ok(!JSON.stringify(h.snapshot()).includes('synthetic'));
});

test('unrelated actions are forwarded but do not count as backup exports',()=>{
  const h=harness();
  h.press('Nghe m\u1eabu');
  h.press('T\u1ea3i JSON phi\u00ean h\u1ecdc',false);
  h.URL.createObjectURL(new Blob(['irrelevant'],{type:'text/plain'}));
  new h.Anchor('other.json','blob:synthetic').click();
  new h.Anchor('pvt-study-v3.json','https://example.invalid/').click();
  assert.equal(h.calls.length,3);
  assert.deepEqual(h.snapshot(),{buttonClicks:1,trustedButtonClicks:0,jsonCreateCalls:0,jsonCreates:0,jsonCreateErrors:0,backupAnchorCalls:0,backupAnchorReturns:0,backupAnchorErrors:0,revokeCalls:0});
});

test('native failures propagate unchanged and are counted separately from success',()=>{
  const h=harness();h.fail();
  assert.throws(()=>h.URL.createObjectURL(new Blob(['fixture'],{type:'application/json'})),error=>error===h.failure);
  assert.throws(()=>new h.Anchor('pvt-study-v3.json','blob:synthetic').click(),error=>error===h.failure);
  assert.deepEqual(h.snapshot(),{buttonClicks:0,trustedButtonClicks:0,jsonCreateCalls:1,jsonCreates:0,jsonCreateErrors:1,backupAnchorCalls:1,backupAnchorReturns:0,backupAnchorErrors:1,revokeCalls:0});
});
