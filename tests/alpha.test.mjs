import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import vm from 'node:vm';
const read = p => readFileSync(new URL('../' + p, import.meta.url), 'utf8');
const html = read('index.html');
const script = html.match(/<script type="module">([\s\S]*?)<\/script>/)[1];
const core = script.split('\nconst $=s=>')[0];
const ctx = vm.createContext({structuredClone});
vm.runInContext(core + '\nObject.assign(globalThis,{lesson,questions,fresh,validateState,validateContent,schedule,dueWords,learningCore,catalogData});',ctx);
const plain = value => JSON.parse(JSON.stringify(value));
const day = 86400000;

test('app module parses and points to the offline resources', () => {
  execFileSync(process.execPath,['--input-type=module','--check'],{input:script});
  assert.match(html,/href="\.\/manifest\.webmanifest"/);
  assert.match(script,/register\('\.\/sw\.js'\)/);
  const manifest = JSON.parse(read('manifest.webmanifest'));
  assert.equal(manifest.scope,'./'); assert.equal(manifest.start_url,'./#/home');
  assert.match(read(manifest.icons[0].src),/<svg/);
});
test('original educational data keeps its six identifiers and valid references', () => {
  assert.equal(ctx.validateContent(),true);
  assert.deepEqual(plain(ctx.lesson.words.map(w=>w.id)),['f01-nihao','f01-xiexie','f01-bukeqi','f01-duibuqi','f01-meiguanxi','f01-zaijian']);
  assert.equal(ctx.questions.length,6);
});
test('schema v2 state validation and invalid backups', () => {
  const s = ctx.fresh();
  s.seen.push('f01-nihao'); s.cards['f01-nihao']={stage:0,due:600000};
  assert.equal(ctx.validateState(plain(s)),true);
  assert.equal(ctx.validateState({...plain(s),schema:1}),false);
  assert.equal(ctx.validateState({...plain(s),seen:['unknown']}),false);
  assert.equal(ctx.validateState({...plain(s),completed:true}),false);
});
test('review intervals and saturation preserve the existing scheduler', () => {
  assert.deepEqual(plain(ctx.schedule(null,false,0)),{stage:0,due:600000});
  let previous = {stage:0,due:0};
  for (const [stage,days] of [[1,1],[2,3],[3,7],[4,14],[4,14]]) {
    previous = ctx.schedule(previous,true,0);
    assert.deepEqual(plain(previous),{stage,due:days*day});
  }
  assert.deepEqual(plain(ctx.schedule(previous,false,0)),{stage:0,due:600000});
});
test('only due cards are offered for review', () => {
  const s=ctx.fresh(); s.cards={'f01-nihao':{stage:0,due:10},'f01-xiexie':{stage:0,due:11}};
  assert.deepEqual(plain(ctx.dueWords(s,10).map(w=>w.id)),['f01-nihao']);
});
function worker() {
  const events = {}; const calls = {added:[],removed:[],claimed:0,fetched:[]};
  const origin='https://example.test/phanvanthang/'; let online=true;
  const cache = {addAll:async requests=>{calls.added=requests.map(r=>r.url);},match:async key=>key===origin+'index.html'?new Response('cached html'):key===origin+'manifest.webmanifest'?new Response('cached manifest'):undefined};
  const mock={URL,Request,Response,caches:{open:async()=>cache,keys:async()=>['pvt-alpha:/phanvanthang/:old','pvt-alpha:/phanvanthang/:v0.2.0-dev.4-content.2','unrelated','pvt-alpha:/another/:old'],delete:async key=>{calls.removed.push(key);return true;}},self:{registration:{scope:origin},clients:{claim:async()=>{calls.claimed++;}},addEventListener:(name,handler)=>{events[name]=handler;}},fetch:async request=>{calls.fetched.push(request.url);if(!online)throw Error('offline');return new Response('online html');}};
  vm.runInNewContext(read('sw.js'),mock);
  return {origin,calls,offline:()=>{online=false;},event:async name=>{let work;events[name]({waitUntil:p=>{work=p;}});await work;},request:(url,mode='navigate',method='GET')=>{let response;events.fetch({request:{url,mode,method},respondWith:p=>{response=p;}});return response;}};
}
test('service worker precaches only its scoped files',async()=>{
  const w=worker();await w.event('install');
  assert.deepEqual(plain(w.calls.added),['','index.html','manifest.webmanifest','assets/app-icon.svg'].map(p=>w.origin+p));
});
test('service worker removes only old caches of this project',async()=>{
  const w=worker();await w.event('activate');assert.deepEqual(w.calls.removed,['pvt-alpha:/phanvanthang/:old']);assert.equal(w.calls.claimed,1);
});
test('online navigation and offline fallback',async()=>{
  const w=worker();assert.equal(await (await w.request(w.origin)).text(),'online html');w.offline();assert.equal(await (await w.request(w.origin+'?r=1')).text(),'cached html');
});
test('cached manifest; other websites, unknown paths and writes untouched',async()=>{
  const w=worker();w.offline();assert.equal(await (await w.request(w.origin+'manifest.webmanifest','cors')).text(),'cached manifest');assert.equal(w.calls.fetched.length,0);
  assert.equal(w.request('https://elsewhere.test/'),undefined);assert.equal(w.request(w.origin+'missing.html'),undefined);assert.equal(w.request(w.origin,'navigate','POST'),undefined);
});

test('embedded core plans actual v1 progress without mutating it',()=>{
  const s={schema:1,completed:false,seen:[],cards:{},attempts:[],pinyin:true,minutes:15}; s.seen=['f01-nihao']; s.cards['f01-nihao']={stage:0,due:100};
  const before=plain(s);const core=ctx.learningCore;const migrated=core.migrateV1Backup({app:'phanvanthang',state:s},ctx.catalogData);
  assert.deepEqual(plain(core.planSession(ctx.catalogData,migrated,100)).reviewIds,['f01-nihao']);
  assert.equal(core.planSession(ctx.catalogData,migrated,100).newIds.length,5);assert.deepEqual(plain(s),before);
});
test('embedded grading reports correct score and mistakes',()=>{
  const g=ctx.learningCore.gradeLesson(ctx.catalogData.lessons[0],[0,0,2,0,1,2]);
  assert.deepEqual(plain(g),{score:5,total:6,passed:true,mistakes:['q1']});
});

function mockLocalStorage(values={}) {
  const map=new Map(Object.entries(values));
  const localStorage={getItem:key=>map.get(key)??null,setItem:(key,value)=>map.set(key,String(value))};
  const sandbox=vm.createContext({structuredClone,localStorage});
  vm.runInContext(core+'\nObject.assign(globalThis,{load,save,storageMode});',sandbox);
  return {map,sandbox};
}
test('localStorage fallback migrates legacy data to separate V2 key without changing V1',async()=>{
  const legacy=JSON.stringify({schema:1,completed:false,seen:['f01-nihao'],cards:{'f01-nihao':{stage:0,due:10}},attempts:[],pinyin:false,minutes:20});
  const {map,sandbox}=mockLocalStorage({'pvt-learning-alpha-v1':legacy});
  const s=await sandbox.load();assert.equal(s.schema,2);assert.deepEqual(plain(s.seen),['f01-nihao']);assert.equal(s.minutes,20);
  assert.equal(map.has('pvt-learning-v2'),false);
  s.minutes=30;await sandbox.save(s);
  assert.equal(map.get('pvt-learning-alpha-v1'),legacy);
  assert.equal(JSON.parse(map.get('pvt-learning-v2')).minutes,30);
  assert.equal((await sandbox.load()).minutes,30);
});
test('invalid V2 storage is preserved and persistent writes are disabled',async()=>{
  const {map,sandbox}=mockLocalStorage({'pvt-learning-v2':'not-json'});
  const s=await sandbox.load();assert.equal(sandbox.storageMode(),'memory');assert.equal(s.schema,2);
  await assert.rejects(()=>sandbox.save(s));assert.equal(map.get('pvt-learning-v2'),'not-json');
});
