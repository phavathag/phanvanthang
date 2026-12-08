import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
import {readCatalog,emptyState} from '../src/core/learning.ts';
import {readV3Backup,enrollWord} from '../src/review/state.ts';
import {MAX_BACKUP_BYTES,parseStrict,validatePreserved} from '../src/backup-input.ts';

// Execute the actual generated-preview event source with an isolated DOM/write harness.
// No real files, database, user backups, browser or FSRS scheduler are accessed.
const source=readFileSync(new URL('../src/preview/events.js',import.meta.url),'utf8');
const catalog=readCatalog({schema:1,sources:[{title:'Fixture',url:'https://example.invalid/'}],lessons:[{
  id:'foundation-01',title:'Fixture',objective:'Fixture',status:'source-checked',version:'fixture',passCount:1,
  words:[{id:'word-a',hanzi:'A',pinyin:'a',meaning:'A',note:'Fixture',source:[0]}],
  questions:[{id:'question-a',word:'word-a',prompt:'Fixture',options:['A','B'],answer:0,explanation:'Fixture'}]
}]});
const env=state=>({app:'phanvanthang',state});
const initial=()=>enrollWord(catalog,readV3Backup(env(emptyState()),catalog),'word-a',1000);
const bytes=value=>Buffer.from(JSON.stringify(value));
function harness(accept=true){
  const events={},notices=[];let writes=0,confirmations=0,reads=0,writable=true;
  const before=initial(),input={id:'import-file',files:[],value:'fixture.json'};
  const context=vm.createContext({Uint8Array,catalogData:catalog,runtime:{MAX_BACKUP_BYTES,parseStrict,validatePreserved,readV3Backup},
    main:{addEventListener(name,fn){events[name]=fn},focus(){}},window:{addEventListener(name,fn){events[name]=fn},scrollTo(){}},location:{hash:'#/profile'},$:()=>input,
    snapshot:{revision:1,state:structuredClone(before)},session:null,review:null,practice:null,stale:false,
    canWrite:()=>writable,notify:message=>notices.push(message),render(){},
    confirm(){confirmations++;return accept},async saveChange(fn){if(!writable)return false;
      context.snapshot={revision:context.snapshot.revision+1,state:fn(context.snapshot.state)};writes++;return true;}
  });
  vm.runInContext(source,context,{timeout:1000});
  return {input,notices,context,before,counts:()=>({writes,confirmations,reads}),busy:()=>{writable=false},idle:()=>{writable=true},
    navigate(hash){context.location.hash=hash;events.hashchange()},
    async clear(){input.files=[];await events.change({target:input})},
    async select(raw,{size=raw.length,afterRead=()=>{},readGate}={}){
      const file=new Blob([raw]);input.value='fixture.json';input.files=[{size,
        async text(){reads++;if(readGate)await readGate;const result=await file.text();afterRead();return result},
        async arrayBuffer(){reads++;if(readGate)await readGate;const result=await file.arrayBuffer();afterRead();return result}}];
      await events.change({target:input});
    }};
}
function unchanged(h){assert.equal(h.counts().writes,0);assert.equal(h.counts().confirmations,0);
  assert.deepEqual(h.context.snapshot,{revision:1,state:h.before});assert.equal(h.input.value,'');}
const rejects=async raw=>{const h=harness();await h.select(raw);unchanged(h);assert.match(h.notices.at(-1),/Tệp sao lưu không hợp lệ/);};

test('duplicate root and escaped-equivalent nested keys are rejected before confirmation',async()=>{
  const valid=JSON.stringify(env(initial()));
  await rejects(Buffer.from(valid.replace('"app":','"app":"phanvanthang","app":')));
  await rejects(Buffer.from(valid.replace('"schema":3','"schema":3,"\\u0073chema":3')));
});
test('unsupported envelope and card fields cannot disappear in a preview restore',async()=>{
  await rejects(bytes({...env(initial()),futureMetadata:true}));
  const state=initial();state.cards['word-a'].futureSchedule=42;await rejects(bytes(env(state)));
});
test('invalid UTF-8 and invalid export timestamp fail closed',async()=>{
  await rejects(Buffer.concat([Buffer.from(JSON.stringify(env(initial())).slice(0,-1)+',"exportedAt":"'),Buffer.from([0xff]),Buffer.from('"}') ]));
  await rejects(bytes({...env(initial()),exportedAt:'not-a-date'}));
});
test('both declared and actual byte limits are enforced',async()=>{
  const h=harness();await h.select(bytes(env(initial())),{size:MAX_BACKUP_BYTES+1});unchanged(h);assert.equal(h.counts().reads,0);
  const huge=Buffer.concat([bytes(env(initial())),Buffer.alloc(MAX_BACKUP_BYTES,32)]);
  const second=harness();await second.select(huge,{size:1});unchanged(second);assert.equal(second.counts().reads,1);
});
test('a busy write started while reading prevents a misleading restore confirmation',async()=>{
  const h=harness();await h.select(bytes(env(initial())),{afterRead:h.busy});unchanged(h);
});
test('a changed revision during file read still prevents confirmation and write',async()=>{
  const h=harness();await h.select(bytes(env(initial())),{afterRead:()=>{h.context.snapshot={revision:2,state:{...h.before,minutes:25}}}});
  assert.equal(h.counts().writes,0);assert.equal(h.counts().confirmations,0);assert.equal(h.context.snapshot.revision,2);assert.equal(h.context.snapshot.state.minutes,25);
});
test('valid V1, V2 and V3 files require confirmation and preserve documented data',async()=>{
  const v2={...emptyState(),seen:['word-a'],cards:{'word-a':{stage:2,due:1000}}};
  for(const state of [{...v2,schema:1,completed:false},v2,initial()]){
    const h=harness(),input={...env(state),exportedAt:'2026-12-06T00:00:00.000Z'};
    await h.select(bytes(input));assert.equal(h.counts().confirmations,1);assert.equal(h.counts().writes,1);
    assert.equal(h.context.snapshot.revision,2);assert.deepEqual(JSON.parse(JSON.stringify(h.context.snapshot.state)),readV3Backup(input,catalog));assert.equal(h.input.value,'');
  }
});
test('declining a valid restore never writes progress',async()=>{
  const h=harness(false);await h.select(bytes(env(initial())));assert.equal(h.counts().confirmations,1);assert.equal(h.counts().writes,0);assert.deepEqual(h.context.snapshot.state,h.before);
});

function deferred(){let resolve,reject;const promise=new Promise((a,b)=>{resolve=a;reject=b});return {promise,resolve,reject};}
const withMinutes=minutes=>bytes(env({...initial(),minutes}));
test('older file cannot confirm even if its read finishes before the newer selection',async()=>{
  const h=harness(),a=deferred(),b=deferred();
  const first=h.select(withMinutes(20),{readGate:a.promise}),second=h.select(withMinutes(30),{readGate:b.promise});
  a.resolve();await first;unchanged(h);assert.deepEqual(h.notices,[]);
  b.resolve();await second;assert.equal(h.counts().confirmations,1);assert.equal(h.counts().writes,1);assert.equal(h.context.snapshot.state.minutes,30);
});
test('a superseded file read failure cannot replace the latest success notice',async()=>{
  const h=harness(),a=deferred();const first=h.select(withMinutes(20),{readGate:a.promise});
  await h.select(withMinutes(30));const notices=[...h.notices];a.reject(Error('private fixture read failure'));await first;
  assert.equal(h.context.snapshot.state.minutes,30);assert.equal(h.counts().confirmations,1);assert.equal(h.counts().writes,1);assert.deepEqual(h.notices,notices);
});
test('invalid latest selection must not fall back to an older pending valid file',async()=>{
  const h=harness(),a=deferred();const first=h.select(withMinutes(20),{readGate:a.promise});
  await h.select(Buffer.from('{'));assert.match(h.notices.at(-1),/Tệp sao lưu không hợp lệ/);const notices=[...h.notices];
  a.resolve();await first;unchanged(h);assert.deepEqual(h.notices,notices);
});
test('leaving the profile cancels its unconfirmed restore without writing',async()=>{
  const h=harness(),a=deferred();const pending=h.select(withMinutes(20),{readGate:a.promise});
  h.navigate('#/lesson/foundation-01');a.resolve();await pending;unchanged(h);assert.deepEqual(h.notices,[]);
});
test('empty file selection invalidates an earlier pending read',async()=>{
  const h=harness(),a=deferred();const pending=h.select(withMinutes(20),{readGate:a.promise});
  await h.clear();a.resolve();await pending;unchanged(h);assert.deepEqual(h.notices,[]);
});
test('main-content skip link does not cancel a current selection',async()=>{
  const h=harness(),a=deferred();const pending=h.select(withMinutes(25),{readGate:a.promise});
  h.navigate('#main');a.resolve();await pending;assert.equal(h.counts().confirmations,1);assert.equal(h.counts().writes,1);assert.equal(h.context.snapshot.state.minutes,25);
});
test('a changed hash cancels a pending read even before the hashchange handler runs',async()=>{
  const h=harness(),a=deferred();const pending=h.select(withMinutes(20),{readGate:a.promise});
  h.context.location.hash='#/review';a.resolve();await pending;unchanged(h);assert.deepEqual(h.notices,[]);
});
test('a newer selection while busy invalidates the older read even if the write later stops',async()=>{
  const h=harness(),a=deferred();const pending=h.select(withMinutes(20),{readGate:a.promise});
  h.busy();await h.select(withMinutes(30));h.idle();a.resolve();await pending;unchanged(h);assert.deepEqual(h.notices,[]);
});
