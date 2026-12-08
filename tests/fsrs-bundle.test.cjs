const test=require('node:test');
const assert=require('node:assert/strict');
const {readFileSync}=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=process.env.PVT_FSRS_BUILD;
if(!root)throw Error('Run node scripts/test-fsrs.mjs');
const upstream=require(path.join(root,'vendor/ts-fsrs/src/index.js'));
const {reviewDue,FSRS_SETTINGS}=require(path.join(root,'src/review/fsrs-adapter.js'));
const source=readFileSync(path.join(root,'review-runtime.js'),'utf8');
const runtime=()=>{const context=vm.createContext({structuredClone,TextDecoder,TextEncoder});vm.runInContext(source,context,{timeout:5000});return context.PVTReviewRuntime;};
const plain=value=>JSON.parse(JSON.stringify(value));
const now=Date.parse('2026-12-03T00:00:00Z');
test('browser bundle runs without Node, require, fetch or network access',()=>{
  const api=runtime();assert.equal(api.version,'5.4.2');assert.ok(Object.isFrozen(api));
  const old={engine:'legacy-v2',stage:3,due:now};const preview=plain(api.previewDue(old,now));
  const official=upstream.fsrs(FSRS_SETTINGS).repeat(upstream.createEmptyCard(new Date(now)),new Date(now));
  assert.deepEqual(preview,[1,2,3,4].map(rating=>({rating,due:official[rating].card.due.getTime()})));
});
test('bundled review workflow restores V3 data with actual FSRS across successive reviews',()=>{
  const api=runtime(),catalog=api.readCatalog(require('../content/foundation.json'));
  const id=catalog.lessons[0].words[0].id;
  let state=api.readV3Backup({app:'phanvanthang',state:{schema:2,seen:[id],cards:{[id]:{stage:4,due:now}},completed:[],attempts:[],pinyin:true,minutes:15}},catalog);
  let at=now;
  for(const rating of [1,2,3,3,4,1,3]){
    const expected=reviewDue(plain(state.cards[id]),rating,at);
    state=api.applyDueReview(catalog,state,id,rating,at);
    assert.deepEqual(plain(state.cards[id]),expected.card);
    assert.deepEqual(plain(api.readV3Backup(plain({app:'phanvanthang',state}),catalog)),plain(state));
    at=state.cards[id].due;
  }
  assert.equal(state.reviewLog.length,7);assert.equal(api.reviewStats(state,at).fsrs,1);
});

test('bundled strict backup boundary rejects duplicate keys and unsupported fields',()=>{
  const api=runtime(),catalog=api.readCatalog(require('../content/foundation.json'));
  const input={app:'phanvanthang',state:{schema:2,seen:[],cards:{},completed:[],attempts:[],pinyin:true,minutes:15}};
  const raw=JSON.stringify(input),parsed=api.parseStrict(Buffer.from(raw));
  assert.equal(api.MAX_BACKUP_BYTES,5*1024*1024);
  assert.deepEqual(plain(api.validatePreserved(parsed,catalog)),plain(api.readV3Backup(input,catalog)));
  assert.throws(()=>api.parseStrict(Buffer.from(raw.replace('"schema":2','"schema":2,"schema":2'))),/Duplicate JSON key/);
  assert.throws(()=>api.validatePreserved(api.parseStrict(Buffer.from(JSON.stringify({...input,futureField:true}))),catalog));
  assert.throws(()=>api.parseStrict(Buffer.from([0xff])));
});

test('bundled strict text parser protects localStorage input before conversion',()=>{
  const api=runtime(),catalog=api.readCatalog(require('../content/foundation.json'));
  const state={schema:2,seen:[],cards:{},completed:[],attempts:[],pinyin:true,minutes:15};
  const raw=JSON.stringify({app:'phanvanthang',state});
  assert.deepEqual(plain(api.validatePreserved(api.parseStrictText(raw),catalog)),plain(api.readV3Backup({app:'phanvanthang',state},catalog)));
  assert.throws(()=>api.parseStrictText(raw.replace('"minutes":15','"minutes":30,"minutes":15')),/Duplicate JSON key/);
  assert.throws(()=>api.parseStrictText(raw+' '.repeat(api.MAX_BACKUP_BYTES)),/5 MiB/);
});
