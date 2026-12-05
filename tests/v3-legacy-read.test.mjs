import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import * as learningCore from '../src/core/learning.ts';
import {readV3Backup} from '../src/review/state.ts';
import {createReviewStore} from '../src/review/storage.ts';
import * as backup from '../src/backup-input.ts';

// Run the actual bootstrap in the same realm as its validators; all storage is synthetic.
const source=readFileSync(new URL('../src/preview/bootstrap.js',import.meta.url),'utf8');
const catalog=learningCore.readCatalog({schema:1,sources:[{title:'Fixture',url:'https://example.invalid/'}],lessons:[{
  id:'foundation-01',title:'Fixture',objective:'Fixture',status:'source-checked',version:'fixture',passCount:1,
  words:[{id:'word-a',hanzi:'A',pinyin:'a',meaning:'A',note:'Fixture',source:[0]}],
  questions:[{id:'question-a',word:'word-a',prompt:'Fixture',options:['A','B'],answer:0,explanation:'Fixture'}]
}]});
const V2='pvt-learning-v2',V1='pvt-learning-alpha-v1';
const legacy=()=>({...learningCore.emptyState(),seen:['word-a'],cards:{'word-a':{stage:2,due:1000}}});
const v1=()=>({...legacy(),schema:1,completed:false});
const convert=state=>readV3Backup({app:'phanvanthang',state},catalog);
const plain=state=>JSON.stringify(state);
function harness({raw={},db={},stored,deny=false}={}){
  const calls={db:[],local:[],legacyTransactions:[],legacyCloses:0,abortedCreates:0,writes:0,closes:0};
  const indexedDB={open(key){calls.db.push(key);const request={};
    queueMicrotask(()=>{
      if(!Object.hasOwn(db,key)){
        request.transaction={abort(){calls.abortedCreates++;queueMicrotask(()=>request.onerror())}};
        request.onupgradeneeded();return;
      }
      request.result={close(){calls.legacyCloses++},transaction(name,mode){
        calls.legacyTransactions.push([key,name,mode]);assert.equal(mode,'readonly');
        const tx={objectStore(){return {get(){return {result:structuredClone(db[key])}}}}};
        queueMicrotask(()=>tx.oncomplete());return tx;
      }};request.onsuccess();
    });return request;
  }};
  const localStorage={getItem(key){calls.local.push(key);if(deny)throw Error('storage denied');return raw[key]??null}};
  const backend={async read(){return structuredClone(stored)},async change(){calls.writes++;throw Error('unexpected write')},close(){calls.closes++}};
  const runtime={version:'5.4.2',readV3Backup,createReviewStore,openReviewBackend:async()=>backend,...backup};
  const app=new Function('globalThis','learningCore','catalogData','indexedDB','localStorage',source+'\nreturn {load,canWrite,warning:()=>storageWarning};')(
    {PVTReviewRuntime:runtime},learningCore,catalog,indexedDB,localStorage);
  return {...app,calls,raw};
}
async function blocked(h){
  const original={...h.raw};const state=await h.load();
  assert.equal(h.canWrite(),false);assert.ok(h.warning());assert.equal(h.calls.closes,1);
  assert.deepEqual(state,convert(learningCore.emptyState()));assert.equal(h.calls.writes,0);
  assert.deepEqual(h.raw,original);
}
test('duplicate raw localStorage keys block startup without falling back to V1',async()=>{
  const raw=plain(legacy()).replace('"minutes":15','"minutes":30,"minutes":15');
  assert.notEqual(raw,plain(legacy()));const h=harness({raw:{[V2]:raw,[V1]:plain(v1())}});
  await blocked(h);assert.deepEqual(h.calls.db,[V2]);assert.deepEqual(h.calls.local,[V2]);
});
test('escaped duplicate nested card keys are rejected before projection',async()=>{
  const raw=plain(legacy()).replace('"stage":2','"stage":3,"\\u0073tage":2');
  assert.notEqual(raw,plain(legacy()));await blocked(harness({raw:{[V2]:raw}}));
});
test('oversize raw localStorage JSON blocks startup even if its state is otherwise valid',async()=>{
  const raw=plain(legacy())+' '.repeat(backup.MAX_BACKUP_BYTES);await blocked(harness({raw:{[V2]:raw}}));
});
test('exact byte limit and valid raw V2 preserve state without writing',async()=>{
  const text=plain(legacy()),raw=text+' '.repeat(backup.MAX_BACKUP_BYTES-Buffer.byteLength(text));
  const h=harness({raw:{[V2]:raw,[V1]:plain(v1())}});assert.deepEqual(await h.load(),convert(legacy()));
  assert.equal(h.canWrite(),true);assert.equal(h.calls.writes,0);assert.equal(h.raw[V2],raw);assert.deepEqual(h.calls.local,[V2]);
});
test('valid V1 fallback is read only when V2 is absent',async()=>{
  const raw=plain(v1()),h=harness({raw:{[V1]:raw}});assert.deepEqual(await h.load(),convert(v1()));
  assert.equal(h.canWrite(),true);assert.equal(h.calls.writes,0);assert.deepEqual(h.calls.local,[V2,V1]);assert.equal(h.raw[V1],raw);
});
test('valid V2 IndexedDB keeps priority over localStorage without modifying either',async()=>{
  const state=legacy(),h=harness({db:{[V2]:state},raw:{[V2]:'invalid JSON'}});
  assert.deepEqual(await h.load(),convert(state));assert.equal(h.canWrite(),true);assert.equal(h.calls.writes,0);
  assert.deepEqual(h.calls.local,[]);assert.deepEqual(h.calls.legacyTransactions,[[V2,'data','readonly']]);assert.equal(h.calls.legacyCloses,1);
});
test('existing V3 skips legacy reads entirely',async()=>{
  const state=convert(legacy()),h=harness({stored:{format:'pvt-review-v3',revision:1,state},deny:true});
  assert.deepEqual(await h.load(),state);assert.equal(h.canWrite(),true);assert.equal(h.calls.writes,0);
  assert.deepEqual(h.calls.db,[]);assert.deepEqual(h.calls.local,[]);
});
test('malformed, unknown-field, BOM-prefixed or inaccessible legacy storage stays fail-closed',async()=>{
  for(const raw of ['{',plain({...legacy(),futureField:true}),'\ufeff'+plain(legacy())])await blocked(harness({raw:{[V2]:raw,[V1]:plain(v1())}}));
  await blocked(harness({deny:true}));
});
test('strict text API counts UTF-8 bytes without replacing the original string',()=>{
  assert.equal(backup.parseStrictText('"\ud800"'),'\ud800');
  assert.throws(()=>backup.parseStrictText('"'+'漢'.repeat(2*1024*1024)+'"'),/5 MiB/);
  assert.throws(()=>backup.parseStrictText('\ufeff{}'));
  assert.deepEqual(backup.parseStrictText('{"a":{"x":1},"b":{"x":2}}'),{a:{x:1},b:{x:2}});
});
