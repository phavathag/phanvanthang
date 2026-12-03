import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {readCatalog} from '../src/core/learning.ts';
import {readV3Backup} from '../src/review/state.ts';
import {createReviewStore} from '../src/review/storage.ts';
import {guardPreviewBackend} from '../architecture-preview/src/checkpoint-validation.ts';

const catalog=readCatalog(JSON.parse(readFileSync(new URL('../content/foundation.json',import.meta.url),'utf8')));
const first=catalog.lessons[0],id=first.words[0].id;
const env=state=>({app:'phanvanthang',state});
const v2=()=>({schema:2,seen:[id],cards:{[id]:{stage:2,due:123}},completed:[],
  attempts:[{lessonId:first.id,time:100,score:5,total:6,mistakes:[first.questions[0].id]}],pinyin:true,minutes:15});
const v3=()=>readV3Backup(env(v2()),catalog);
const fixture=()=>({format:'pvt-review-v3',revision:1,state:v3()});
function memory(value){
  let raw=structuredClone(value),writes=0,closes=0;
  return {
    peek:()=>structuredClone(raw),writes:()=>writes,closes:()=>closes,
    inject(next){raw=structuredClone(next)},
    async read(){return structuredClone(raw)},
    async change(update){const next=update(structuredClone(raw));raw=structuredClone(next);writes++;return structuredClone(next)},
    close(){closes++}
  };
}
const storeFor=backend=>createReviewStore(catalog,guardPreviewBackend(catalog,backend));
const noFallback=()=>{throw Error('Unexpected legacy read')};

test('valid checkpoint read and CAS save preserve every field',async()=>{
  const before=fixture(),backend=memory(before),store=storeFor(backend);
  const opened=await store.load(noFallback);
  assert.deepEqual(opened,{revision:1,state:before.state});
  assert.equal(backend.writes(),0);
  const next=await store.update(opened,s=>({...s,minutes:25}));
  assert.deepEqual(backend.peek(),{format:before.format,revision:2,state:{...before.state,minutes:25}});
  assert.deepEqual(await store.load(noFallback),next);
  await assert.rejects(store.update(opened,s=>({...s,minutes:30})),{name:'RevisionConflict'});
  assert.equal(backend.writes(),1);store.close();assert.equal(backend.closes(),1);
});

test('empty checkpoint remains empty until explicit write',async()=>{
  const backend=memory(undefined),store=storeFor(backend);
  const opened=await store.load(async()=>env(v2()));
  assert.equal(opened.revision,0);assert.equal(backend.peek(),undefined);
  assert.equal(backend.writes(),0);
  const next=await store.restore(opened,env(opened.state));
  assert.deepEqual(backend.peek(),{format:'pvt-review-v3',...next});
  assert.equal(next.revision,1);assert.equal(backend.writes(),1);
});

test('unsupported stored fields fail without falling back or altering bytes',async()=>{
  for(const mutate of [
    r=>r.unknown=true,r=>r.state.unknown=42,r=>r.state.cards[id].unknown=42,
    r=>r.state.attempts[0].unknown=42,r=>r.state.schema=2,r=>r.revision=0,
    r=>r.state.cards=new Map(),r=>r.state.seen.extra=1,r=>r.state.reviewLog.extra=true
  ]){
    const raw=fixture();mutate(raw);
    const backend=memory(raw),store=storeFor(backend);let fallback=0;
    await assert.rejects(store.load(async()=>{fallback++;return env(v2())}));
    assert.equal(fallback,0);assert.equal(backend.writes(),0);assert.deepEqual(backend.peek(),raw);
  }
});

test('revalidate existing record within CAS even when its revision still matches',async()=>{
  const backend=memory(fixture()),store=storeFor(backend),opened=await store.load(noFallback);
  const changed=fixture();changed.state.cards[id].futureField='retain me';backend.inject(changed);
  let transformed=0;
  await assert.rejects(store.update(opened,s=>{transformed++;return {...s,minutes:30}}));
  assert.equal(transformed,0);assert.equal(backend.writes(),0);assert.deepEqual(backend.peek(),changed);
  await assert.rejects(store.restore(opened,env(v3())));
  assert.equal(backend.writes(),0);assert.deepEqual(backend.peek(),changed);
});

test('guard refuses unsupported output before backend write',async()=>{
  const before=fixture(),backend=memory(before),guard=guardPreviewBackend(catalog,backend);
  await assert.rejects(guard.change(current=>({...current,revision:2,unknown:1})));
  await assert.rejects(guard.change(current=>({...current,revision:2,state:{...current.state,minutes:999}})));
  await assert.rejects(guard.change(current=>({...current,revision:2,state:{...current.state,cards:{[id]:{...current.state.cards[id],other:1}}}})));
  assert.equal(backend.writes(),0);assert.deepEqual(backend.peek(),before);
});
