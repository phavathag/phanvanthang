import test from 'node:test';
import assert from 'node:assert/strict';
import {resolveObjectURL} from 'node:buffer';
import {requestStudyBackup} from '../architecture-preview/src/study-backup.ts';

const MAX_BYTES=5*1024*1024;
const state=Object.freeze({schema:3,seen:Object.freeze(['synthetic-word']),minutes:15});
function platform(fail=''){
  const events=[],timers=[];
  let blob;
  const anchor={href:'',download:'',click(){events.push('click');if(fail==='click')throw Error('synthetic private error');},remove(){events.push('remove');if(fail==='remove')throw Error('remove failed');}};
  const api={doc:{createElement(tag){assert.equal(tag,'a');events.push('anchor');if(fail==='anchor')throw Error('anchor failed');return anchor;},body:{appendChild(a){assert.equal(a,anchor);events.push('append');if(fail==='append')throw Error('append failed');}}},
    urls:{createObjectURL(value){blob=value;events.push('url');if(fail==='url')throw Error('URL failed');return 'blob:synthetic';},revokeObjectURL(url){assert.equal(url,'blob:synthetic');events.push('revoke');if(fail==='revoke')throw Error('revoke failed');}},
    schedule(callback,delay){events.push('schedule');assert.equal(delay,1000);if(fail==='schedule')throw Error('schedule failed');timers.push(callback);}};
  return {api,events,timers,anchor,blob:()=>blob};
}

test('request preserves backup filename and exact JSON; deferred revoke does not imply saved file',async()=>{
  const h=platform(),before=JSON.stringify(state);
  assert.equal(requestStudyBackup(state,MAX_BYTES,h.api),'requested');
  assert.equal(h.anchor.href,'blob:synthetic');assert.equal(h.anchor.download,'pvt-study-v3.json');
  assert.equal(h.blob().type,'application/json');
  assert.equal(await h.blob().text(),JSON.stringify({app:'phanvanthang',state},null,2));
  assert.deepEqual(h.events,['url','anchor','append','click','remove','schedule']);
  assert.equal(h.timers.length,1);h.timers[0]();
  assert.equal(h.events.at(-1),'revoke');assert.equal(JSON.stringify(state),before);
});

test('serialization and URL failures stop before anchor creation',()=>{
  const cyclic={};cyclic.self=cyclic;
  let h=platform();assert.equal(requestStudyBackup(cyclic,MAX_BYTES,h.api),'failed');assert.deepEqual(h.events,[]);
  h=platform('url');assert.equal(requestStudyBackup(state,MAX_BYTES,h.api),'failed');assert.deepEqual(h.events,['url']);
});

test('anchor creation, attachment and click failures release allocated resources without retry',()=>{
  for(const [failure,expected] of [
    ['anchor',['url','anchor','revoke']],
    ['append',['url','anchor','append','remove','revoke']],
    ['click',['url','anchor','append','click','remove','revoke']]
  ]){
    const h=platform(failure);assert.equal(requestStudyBackup(state,MAX_BYTES,h.api),'failed');
    assert.deepEqual(h.events,expected);assert.equal(h.timers.length,0);
  }
});

test('cleanup failures do not throw or misrepresent a returned click as a confirmed save',()=>{
  for(const failure of ['remove','schedule','revoke']){
    const h=platform(failure);assert.equal(requestStudyBackup(state,MAX_BYTES,h.api),'requested');
    assert.equal(h.events.filter(x=>x==='click').length,1);
    if(failure==='schedule')assert.equal(h.events.at(-1),'revoke');
    else{assert.equal(h.timers.length,1);assert.doesNotThrow(()=>h.timers[0]());assert.equal(h.events.at(-1),'revoke');}
  }
});

// Real Node Blob URL registry, simulated anchor/timer only. No browser or disk download.
function registryPlatform(){
  const urls=[],releases=[],timers=[],anchors=[],attached=new Set();
  let failure='';
  const api={doc:{createElement(tag){
    assert.equal(tag,'a');
    const anchor={href:'',download:'',click(){assert.ok(attached.has(anchor));if(failure==='click')throw Error('synthetic click failure');},remove(){attached.delete(anchor);}};
    anchors.push(anchor);return anchor;
  },body:{appendChild(anchor){attached.add(anchor);}}},urls:{
    createObjectURL(blob){const url=URL.createObjectURL(blob);urls.push(url);return url;},
    revokeObjectURL(url){releases.push(url);URL.revokeObjectURL(url);}
  },schedule(callback,delay){assert.equal(delay,1000);if(failure==='schedule')throw Error('synthetic timer failure');timers.push(callback);}};
  return {api,urls,releases,timers,anchors,attached,setFailure(value){failure=value;},dispose(){for(const url of urls)URL.revokeObjectURL(url);}};
}

const releaseOrders=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
test('three overlapping requests preserve each serialized snapshot through every timer release order',async()=>{
  let requests=0,verified=0,released=0;
  for(const order of releaseOrders){
    const h=registryPlatform(),draft={schema:3,minutes:15,seen:[],reviewLog:[]},expected=[];
    try{
      for(let i=0;i<3;i++){
        draft.minutes=10+5*i;draft.seen.push('synthetic-'+i);draft.reviewLog.push({rating:i+1});
        expected.push(JSON.stringify({app:'phanvanthang',state:draft},null,2));
        assert.equal(requestStudyBackup(draft,MAX_BYTES,h.api),'requested');requests++;
        assert.equal(h.attached.size,0);
        assert.equal(h.anchors[i].download,'pvt-study-v3.json');
        assert.equal(h.anchors[i].href,h.urls[i]);
      }
      draft.seen.length=0;draft.reviewLog[0].rating=4;draft.minutes=30;
      assert.equal(new Set(h.urls).size,3);assert.equal(h.timers.length,3);
      assert.deepEqual(h.releases,[]);
      const active=new Set([0,1,2]);
      for(const index of order){
        for(const pending of active){
          const blob=resolveObjectURL(h.urls[pending]);assert.ok(blob instanceof Blob);
          assert.equal(blob.type,'application/json');assert.equal(await blob.text(),expected[pending]);verified++;
        }
        h.timers[index]();active.delete(index);released++;
        assert.equal(resolveObjectURL(h.urls[index]),undefined);
        for(const pending of active)assert.ok(resolveObjectURL(h.urls[pending]));
      }
      assert.deepEqual(h.releases,order.map(index=>h.urls[index]));
      assert.ok(h.urls.every(url=>resolveObjectURL(url)===undefined));
    }finally{h.dispose();}
  }
  assert.equal(requests,18);assert.equal(verified,36);assert.equal(released,18);
  console.log(`Checked native Blob lifecycle: ${releaseOrders.length} release orders, ${requests} requests, ${verified} live snapshot reads, ${released} releases.`);
});

test('failed click and timer fallback release only their own native Blob URLs',async()=>{
  const h=registryPlatform(),draft={schema:3,minutes:15,seen:['synthetic']};
  try{
    assert.equal(requestStudyBackup(draft,MAX_BYTES,h.api),'requested');
    const first=JSON.stringify({app:'phanvanthang',state:draft},null,2);
    draft.minutes=20;h.setFailure('click');
    assert.equal(requestStudyBackup(draft,MAX_BYTES,h.api),'failed');
    assert.equal(resolveObjectURL(h.urls[1]),undefined);
    assert.equal(await resolveObjectURL(h.urls[0]).text(),first);
    draft.minutes=25;h.setFailure('schedule');
    assert.equal(requestStudyBackup(draft,MAX_BYTES,h.api),'requested');
    assert.equal(resolveObjectURL(h.urls[2]),undefined);
    assert.equal(await resolveObjectURL(h.urls[0]).text(),first);
    draft.minutes=30;h.setFailure('');
    const last=JSON.stringify({app:'phanvanthang',state:draft},null,2);
    assert.equal(requestStudyBackup(draft,MAX_BYTES,h.api),'requested');
    assert.equal(new Set(h.urls).size,4);assert.equal(h.attached.size,0);
    assert.equal(h.timers.length,2);assert.deepEqual(h.releases,[h.urls[1],h.urls[2]]);
    h.timers[0]();assert.equal(resolveObjectURL(h.urls[0]),undefined);
    assert.equal(await resolveObjectURL(h.urls[3]).text(),last);
    h.timers[1]();assert.equal(resolveObjectURL(h.urls[3]),undefined);
    assert.deepEqual(h.releases,[h.urls[1],h.urls[2],h.urls[0],h.urls[3]]);
  }finally{h.dispose();}
});

// Size decisions use actual native Blob UTF-8 bytes, not JS string length.
test('exact UTF-8 size boundary preserves pretty JSON and compacts only when needed',async()=>{
  const data=Object.freeze({schema:3,reviewLog:Object.freeze(['\u4f60\u597d','\ud83c\udf38','a b\n c'])});
  const envelope={app:'phanvanthang',state:data},pretty=JSON.stringify(envelope,null,2),compact=JSON.stringify(envelope);
  const prettyBytes=Buffer.byteLength(pretty),compactBytes=Buffer.byteLength(compact);
  assert.ok(prettyBytes>pretty.length&&compactBytes>compact.length&&prettyBytes>compactBytes);
  for(const [limit,expected,outcome] of [[prettyBytes+1,pretty,'requested'],[prettyBytes,pretty,'requested'],[prettyBytes-1,compact,'requested'],[compactBytes,compact,'requested'],[compactBytes-1,compact,'requested-oversize']]){
    const h=platform();assert.equal(requestStudyBackup(data,limit,h.api),outcome);
    assert.equal(await h.blob().text(),expected);assert.deepEqual(JSON.parse(await h.blob().text()),envelope);
    assert.equal(h.blob().size,Buffer.byteLength(expected));assert.equal(h.anchor.download,'pvt-study-v3.json');
    assert.deepEqual(h.events,['url','anchor','append','click','remove','schedule']);
    h.timers[0]();assert.equal(h.events.at(-1),'revoke');
  }
});
test('large synthetic history compacts under 5 MiB or exports every entry with explicit oversize status',async()=>{
  for(const [count,outcome] of [[40000,'requested'],[70000,'requested-oversize']]){
    const data={schema:3,reviewLog:Array.from({length:count},()=>({rating:3,time:1765000000000,wordId:'synthetic-word',previousDue:1765000000000}))};
    const envelope={app:'phanvanthang',state:data},pretty=JSON.stringify(envelope,null,2),compact=JSON.stringify(envelope);
    assert.ok(Buffer.byteLength(pretty)>MAX_BYTES);assert.equal(Buffer.byteLength(compact)>MAX_BYTES,outcome==='requested-oversize');
    const h=platform();assert.equal(requestStudyBackup(data,MAX_BYTES,h.api),outcome);
    assert.equal(h.blob().size,Buffer.byteLength(compact));assert.equal(await h.blob().text(),compact);
    assert.deepEqual(JSON.parse(await h.blob().text()),envelope);assert.equal(data.reviewLog.length,count);
    h.timers[0]();assert.equal(h.events.at(-1),'revoke');
    console.log(`Checked synthetic history ${count}: pretty ${Buffer.byteLength(pretty)} bytes, compact ${h.blob().size} bytes, ${outcome}.`);
  }
});
test('compaction uses one serialized snapshot, failed click stays failed and invalid limits do not request a download',async()=>{
  let reads=0;const data={toJSON(){reads++;return {schema:3,reviewLog:['synthetic',reads]}}};
  const h=platform();assert.equal(requestStudyBackup(data,1,h.api),'requested-oversize');assert.equal(reads,1);
  assert.deepEqual(JSON.parse(await h.blob().text()),{app:'phanvanthang',state:{schema:3,reviewLog:['synthetic',1]}});
  h.timers[0]();const failure=platform('click');assert.equal(requestStudyBackup(data,1,failure.api),'failed');assert.equal(reads,2);
  assert.deepEqual(failure.events,['url','anchor','append','click','remove','revoke']);assert.equal(failure.timers.length,0);
  for(const limit of [0,-1,1.5,NaN,Infinity,Number.MAX_SAFE_INTEGER+1,'5',undefined]){
    const invalid=platform();assert.equal(requestStudyBackup(data,limit,invalid.api),'failed');assert.deepEqual(invalid.events,[]);
  }
  assert.equal(reads,2);
});
