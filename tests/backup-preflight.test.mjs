import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,writeFileSync,mkdtempSync,rmSync,readdirSync,symlinkSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
import {readCatalog} from '../src/core/learning.ts';
import {readV3Backup,enrollWord,applyDueReview} from '../src/review/state.ts';
import {inspectBackup,parseStrict} from '../scripts/backup-preflight.mjs';

const load=name=>readCatalog(JSON.parse(readFileSync(new URL(name,import.meta.url),'utf8')));
const catalog=load('../content/foundation.json'),earlier=load('./fixtures/foundation-dev19.2.json');
const first=catalog.lessons[0],id=first.words[0].id,now=1000;
const env=state=>({app:'phanvanthang',state});
const v1=()=>({app:'phanvanthang',exportedAt:'2026-12-03T00:00:00.000Z',state:{schema:1,
  seen:first.words.map(w=>w.id),cards:{[id]:{stage:2,due:now}},completed:true,
  attempts:[{time:now,score:5}],pinyin:false,minutes:20}});
const v2=()=>({schema:2,seen:[id],cards:{[id]:{stage:3,due:now}},
  completed:[],attempts:[{lessonId:first.id,time:now,score:5,total:6,mistakes:[first.questions[0].id]}],
  pinyin:true,minutes:10});
const completedFour=()=>({schema:2,seen:earlier.lessons.flatMap(l=>l.words.map(w=>w.id)),
  cards:{},completed:earlier.lessons.map(l=>l.id),
  attempts:earlier.lessons.map(l=>({lessonId:l.id,time:now,score:6,total:6,mistakes:[]})),
  pinyin:true,minutes:15});

test('V1 preserves progress and schedule without mutating input or fabricating reviews',()=>{
  const input=v1(),before=structuredClone(input);
  const report=inspectBackup(input,catalog,earlier);
  assert.deepEqual(input,before);
  assert.deepEqual([report.sourceSchema,report.seen,report.completed,report.attempts,report.cards,report.legacyCards,report.fsrsCards,report.reviews],[1,6,1,1,1,1,0,0]);
  assert.equal(report.earlierCatalog,'compatible');assert.equal(report.activationApproved,false);
  assert.equal(report.roundTrip,'preserved');
});
test('V2 keeps mistake history and leaves source unchanged',()=>{
  const input=env(v2()),before=structuredClone(input);
  assert.equal(inspectBackup(input,catalog).earlierCatalog,'not-checked');
  assert.deepEqual(input,before);
  assert.equal(inspectBackup(input,catalog,earlier).sourceSchema,2);
});
test('V3 synthetic review-history structure and round-trip, no downgrade',()=>{
  // Artificial scheduler fixture for structure only, not a test of FSRS mathematics.
  const initial=readV3Backup(env(v2()),catalog);
  const s=applyDueReview(catalog,initial,id,3,now,old=>({
    card:{engine:'fsrs-6',version:'5.4.2',due:now+60000,last_review:now,stability:2,difficulty:5,
      elapsed_days:0,scheduled_days:0,learning_steps:0,reps:1,lapses:0,state:1},
    log:{engine:'fsrs-6',version:'5.4.2',previousEngine:old.engine,previousDue:old.due,rating:3,
      state:0,due:now,review:now,stability:0,difficulty:0,elapsed_days:0,last_elapsed_days:0,
      scheduled_days:0,learning_steps:0}
  }));
  const input=env(s),before=structuredClone(input),report=inspectBackup(input,catalog,earlier);
  assert.equal(report.fsrsCards,1);assert.equal(report.reviews,1);assert.equal(report.legacyCards,0);
  assert.equal(report.downGrade,'not-performed');assert.deepEqual(input,before);
  const broken=structuredClone(input);broken.state.reviewLog=[];
  assert.throws(()=>inspectBackup(broken,catalog));
  const extra=structuredClone(input);extra.state.reviewLog[0].unknown=42;
  assert.throws(()=>inspectBackup(extra,catalog));
});
test('expanded catalog state is not compatible with earlier catalog',()=>{
  const old=readV3Backup(env(completedFour()),earlier);
  const next=enrollWord(catalog,old,catalog.lessons[4].words[0].id,now);
  assert.equal(inspectBackup(env(old),catalog,earlier).earlierCatalog,'compatible');
  assert.equal(inspectBackup(env(next),catalog,earlier).earlierCatalog,'blocked');
  assert.equal(inspectBackup(env(next),catalog,earlier).originalRequiredForRollback,true);
});
test('invalid inputs and silently dropped fields fail closed',()=>{
  for(const mutate of [
    b=>b.unrecognized='private',b=>b.state.extra=42,b=>b.state.cards[id].other=3,
    b=>b.state.attempts[0].extra=true,b=>b.state.cards.unknown={stage:1,due:now},
    b=>b.state.schema=99,b=>b.state.completed=true,b=>b.state.minutes=99,
    b=>b.state.cards[id].due=8640000000000001
  ]){
    const b=env(v2());mutate(b);assert.throws(()=>inspectBackup(b,catalog));
  }
  const b=env(readV3Backup(env(v2()),catalog));b.state.cards[id].extra=1;
  assert.throws(()=>inspectBackup(b,catalog));
});
test('strict JSON detects duplicate keys including escaped equivalents and invalid UTF-8',()=>{
  assert.deepEqual(parseStrict(Buffer.from('{"a":[{"x":1},{"x":2}],"s":"{[]}:x"}')),{a:[{x:1},{x:2}],s:'{[]}:x'});
  for(const s of ['{"a":1,"a":2}','{"x":{"a":1,"\\u0061":2}}','{"x":[{"y":1,"y":2}]}','{']){
    assert.throws(()=>parseStrict(Buffer.from(s)));
  }
  assert.throws(()=>parseStrict(Buffer.from([0xff])));
  assert.throws(()=>parseStrict(Buffer.alloc(5*1024*1024+1)));
});
test('CLI exit codes, bounded reads, no private data or file writes',()=>{
  const dir=mkdtempSync(join(tmpdir(),'pvt-preflight-'));
  try{
    const backup=join(dir,'private-backup.json'),earlierPath=fileURLToPath(new URL('./fixtures/foundation-dev19.2.json',import.meta.url));
    const cli=fileURLToPath(new URL('../scripts/backup-preflight.mjs',import.meta.url));
    const call=(...args)=>spawnSync(process.execPath,['--experimental-strip-types',cli,'--backup',backup,...args],{encoding:'utf8',timeout:10000});
    const source=JSON.stringify(v1());writeFileSync(backup,source);
    let r=call('--earlier-catalog',earlierPath,'--require-earlier');
    assert.equal(r.status,0,r.stderr);const report=JSON.parse(r.stdout);
    assert.match(report.backupSha256,/^[a-f0-9]{64}$/);assert.equal(report.earlierCatalog,'compatible');
    assert.equal(readFileSync(backup,'utf8'),source);assert.deepEqual(readdirSync(dir),['private-backup.json']);
    assert.ok(!r.stdout.includes(id)&&!r.stdout.includes('private-backup'));
    const next=env(enrollWord(catalog,readV3Backup(env(completedFour()),catalog),catalog.lessons[4].words[0].id,now));
    writeFileSync(backup,JSON.stringify(next));r=call('--earlier-catalog',earlierPath,'--require-earlier');
    assert.equal(r.status,1,r.stderr);assert.equal(JSON.parse(r.stdout).earlierCatalog,'blocked');
    writeFileSync(backup,'{"private-secret":1,"private-secret":2}');r=call();
    assert.equal(r.status,2);assert.equal(r.stdout,'');assert.ok(!r.stderr.includes('private-secret'));
    writeFileSync(backup,Buffer.alloc(5*1024*1024+1));assert.equal(call().status,2);
    rmSync(backup);symlinkSync(earlierPath,backup);assert.equal(call().status,2);
  }finally{rmSync(dir,{recursive:true,force:true});}
});

test('shared browser boundary accepts reordered object keys but rejects invalid envelope data',()=>{
  const input=env(v2());
  const reordered={state:{minutes:10,pinyin:true,attempts:input.state.attempts,completed:[],cards:input.state.cards,seen:[id],schema:2},app:'phanvanthang'};
  assert.deepEqual(inspectBackup(reordered,catalog),inspectBackup(input,catalog));
  assert.throws(()=>inspectBackup({...input,exportedAt:'not-a-date'},catalog));
  assert.throws(()=>inspectBackup({...input,exportedAt:123},catalog));
  assert.throws(()=>inspectBackup({...input,metadata:{private:1}},catalog));
});
test('strict input rejects duplicate decoded keys even when both values match',()=>{
  for(const source of ['{"app":"phanvanthang","app":"phanvanthang"}',
    '{"state":{"schema":3,"\\u0073chema":3}}','{"a":{"b":true,"b":true}}']){
    assert.throws(()=>parseStrict(Buffer.from(source)),/Duplicate JSON key/);
  }
  assert.deepEqual(parseStrict(Buffer.from('{"a":{"x":1},"b":{"x":1},"s":"quoted \\\" key: {}"}')),
    {a:{x:1},b:{x:1},s:'quoted " key: {}'});
});

test('manual device QA fixtures agree with the strict input boundary',()=>{
  const root=new URL('./fixtures/device-qa/',import.meta.url);
  const loadRaw=name=>readFileSync(new URL(name,root));
  const cases=[
    ['synthetic-v1.json',[1,6,1,1,1,1,0,0]],
    ['synthetic-v2.json',[2,6,1,1,2,2,0,0]],
    ['synthetic-v3.json',[3,6,1,1,2,1,1,1]]
  ];
  for(const [name,expected] of cases){
    const raw=loadRaw(name),input=parseStrict(raw),before=structuredClone(input);
    const r=inspectBackup(input,catalog,earlier);
    assert.deepEqual([r.sourceSchema,r.seen,r.completed,r.attempts,r.cards,r.legacyCards,r.fsrsCards,r.reviews],expected,name);
    assert.equal(r.earlierCatalog,'compatible',name);
    assert.equal(r.activationApproved,false);
    assert.deepEqual(input,before,name);
    assert.deepEqual(loadRaw(name),raw,name);
  }
  for(const name of ['reject-unknown-field.json','reject-unknown-id.json','reject-duplicate-key.json']){
    const raw=loadRaw(name);
    assert.throws(()=>inspectBackup(parseStrict(raw),catalog),undefined,name);
    assert.deepEqual(loadRaw(name),raw,name);
  }
});
