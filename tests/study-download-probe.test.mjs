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

function lifecycleHarness(){
  const calls=[],listeners=[],window={}; let tick=0, serial=0, fail='';
  const error=new Error('private failure');
  class Anchor {
    constructor(download,href){this.download=download;this.href=href;this.isConnected=true;}
    click(){calls.push(['click',this]);if(fail==='click')throw error;return 'clicked';}
  }
  const URL={
    createObjectURL(blob){calls.push(['create',this,blob]);if(fail==='create')throw error;return 'blob:secret-'+(++serial);},
    revokeObjectURL(url){calls.push(['revoke',this,url]);if(fail==='revoke')throw error;return 'revoked';}
  };
  const document={addEventListener(...args){listeners.push(args);}};
  runInNewContext(source,{window,document,URL,Blob,HTMLAnchorElement:Anchor,performance:{now:()=>++tick},navigator:{userActivation:{isActive:true}}});
  const press=()=>listeners[0][1]({target:{closest:()=>({textContent:'T\u1ea3i JSON phi\u00ean h\u1ecdc'})},isTrusted:true});
  const state=()=>JSON.parse(JSON.stringify(window.__pvtStudyDownloadLifecycleQA()));
  const create=()=>URL.createObjectURL(new Blob(['private body'],{type:'application/json'}));
  const click=url=>new Anchor('pvt-study-v3.json',url).click();
  return {calls,URL,Anchor,press,state,create,click,window,error,fail:v=>fail=v};
}

test('lifecycle correlates out-of-order release and ignores unrelated URL revocation',()=>{
  const h=lifecycleHarness();h.press();const a=h.create();assert.equal(h.click(a),'clicked');h.press();const b=h.create();assert.equal(h.click(b),'clicked');
  h.URL.revokeObjectURL('blob:unrelated');h.URL.revokeObjectURL(b);let s=h.state();
  assert.equal(s.activeCount,1);assert.equal(s.records[0].revokedAtMs,null);assert.ok(s.records[1].revokedAtMs>=s.records[1].revokeCalledAtMs);
  h.URL.revokeObjectURL(a);s=h.state();assert.equal(s.activeCount,0);assert.deepEqual(s.records.map(r=>r.id),[1,2]);
  assert.ok(s.records[0].revokedAtMs>s.records[1].revokedAtMs);
  assert.ok(s.records.every(r=>r.anchorConnected&&r.activationAtClick&&r.createdAtMs<=r.anchorCalledAtMs&&r.anchorCalledAtMs<=r.anchorReturnedAtMs));
  assert.equal(h.window.__pvtStudyDownloadQA().revokeCalls,3);
  assert.ok(!/blob:|secret|private body/.test(JSON.stringify(s)));
  const copy=h.window.__pvtStudyDownloadLifecycleQA();copy.records[0].id=99;assert.equal(h.state().records[0].id,1);
});

test('native failures remain observable and do not masquerade as successful lifecycle events',()=>{
  const h=lifecycleHarness();h.fail('create');assert.throws(h.create,e=>e===h.error);assert.equal(h.state().records.length,0);
  h.fail('');const a=h.create();h.fail('click');assert.throws(()=>h.click(a),e=>e===h.error);
  h.fail('revoke');assert.throws(()=>h.URL.revokeObjectURL(a),e=>e===h.error);
  let s=h.state();assert.equal(s.activeCount,1);assert.equal(s.records[0].anchorReturnedAtMs,null);assert.ok(s.records[0].anchorFailedAtMs);assert.equal(s.records[0].revokedAtMs,null);assert.ok(s.records[0].revokeFailedAtMs);
  h.fail('');h.URL.revokeObjectURL(a);s=h.state();assert.equal(s.activeCount,0);assert.ok(s.records[0].revokedAtMs);assert.equal(h.window.__pvtStudyDownloadQA().jsonCreateErrors,1);
});

test('bounded metadata evicts old active references without altering native operations',()=>{
  const h=lifecycleHarness(),urls=[];for(let i=0;i<40;i++){h.press();urls.push(h.create());h.click(urls.at(-1));}
  const s=h.state();assert.equal(s.records.length,32);assert.equal(s.activeCount,32);assert.equal(s.records[0].id,9);assert.equal(s.records.at(-1).id,40);
  for(const url of urls)assert.equal(h.URL.revokeObjectURL(url),'revoked');assert.equal(h.state().activeCount,0);assert.equal(h.window.__pvtStudyDownloadQA().revokeCalls,40);
  assert.equal(h.calls.filter(v=>v[0]==='revoke').length,40);
});
