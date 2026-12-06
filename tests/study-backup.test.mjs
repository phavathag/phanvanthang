import test from 'node:test';
import assert from 'node:assert/strict';
import {resolveObjectURL} from 'node:buffer';
import {requestStudyBackup} from '../architecture-preview/src/study-backup.ts';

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
  assert.equal(requestStudyBackup(state,h.api),'requested');
  assert.equal(h.anchor.href,'blob:synthetic');assert.equal(h.anchor.download,'pvt-study-v3.json');
  assert.equal(h.blob().type,'application/json');
  assert.equal(await h.blob().text(),JSON.stringify({app:'phanvanthang',state},null,2));
  assert.deepEqual(h.events,['url','anchor','append','click','remove','schedule']);
  assert.equal(h.timers.length,1);h.timers[0]();
  assert.equal(h.events.at(-1),'revoke');assert.equal(JSON.stringify(state),before);
});

test('serialization and URL failures stop before anchor creation',()=>{
  const cyclic={};cyclic.self=cyclic;
  let h=platform();assert.equal(requestStudyBackup(cyclic,h.api),'failed');assert.deepEqual(h.events,[]);
  h=platform('url');assert.equal(requestStudyBackup(state,h.api),'failed');assert.deepEqual(h.events,['url']);
});

test('anchor creation, attachment and click failures release allocated resources without retry',()=>{
  for(const [failure,expected] of [
    ['anchor',['url','anchor','revoke']],
    ['append',['url','anchor','append','remove','revoke']],
    ['click',['url','anchor','append','click','remove','revoke']]
  ]){
    const h=platform(failure);assert.equal(requestStudyBackup(state,h.api),'failed');
    assert.deepEqual(h.events,expected);assert.equal(h.timers.length,0);
  }
});

test('cleanup failures do not throw or misrepresent a returned click as a confirmed save',()=>{
  for(const failure of ['remove','schedule','revoke']){
    const h=platform(failure);assert.equal(requestStudyBackup(state,h.api),'requested');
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
        assert.equal(requestStudyBackup(draft,h.api),'requested');requests++;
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
    assert.equal(requestStudyBackup(draft,h.api),'requested');
    const first=JSON.stringify({app:'phanvanthang',state:draft},null,2);
    draft.minutes=20;h.setFailure('click');
    assert.equal(requestStudyBackup(draft,h.api),'failed');
    assert.equal(resolveObjectURL(h.urls[1]),undefined);
    assert.equal(await resolveObjectURL(h.urls[0]).text(),first);
    draft.minutes=25;h.setFailure('schedule');
    assert.equal(requestStudyBackup(draft,h.api),'requested');
    assert.equal(resolveObjectURL(h.urls[2]),undefined);
    assert.equal(await resolveObjectURL(h.urls[0]).text(),first);
    draft.minutes=30;h.setFailure('');
    const last=JSON.stringify({app:'phanvanthang',state:draft},null,2);
    assert.equal(requestStudyBackup(draft,h.api),'requested');
    assert.equal(new Set(h.urls).size,4);assert.equal(h.attached.size,0);
    assert.equal(h.timers.length,2);assert.deepEqual(h.releases,[h.urls[1],h.urls[2]]);
    h.timers[0]();assert.equal(resolveObjectURL(h.urls[0]),undefined);
    assert.equal(await resolveObjectURL(h.urls[3]).text(),last);
    h.timers[1]();assert.equal(resolveObjectURL(h.urls[3]),undefined);
    assert.deepEqual(h.releases,[h.urls[1],h.urls[2],h.urls[0],h.urls[3]]);
  }finally{h.dispose();}
});
