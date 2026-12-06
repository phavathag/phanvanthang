import test from 'node:test';
import assert from 'node:assert/strict';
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
