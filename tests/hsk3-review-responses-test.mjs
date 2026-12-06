import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync,writeFileSync,readFileSync,rmSync,symlinkSync,readdirSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {ids,makeTemplate,checkChain} from '../scripts/check-hsk3-review-responses.mjs';
const root=fileURLToPath(new URL('../',import.meta.url));
const script=join(root,'scripts/check-hsk3-review-responses.mjs');
const marker='PRIVATE_SYNTHETIC_HSK3_RESPONSE';
const digest=b=>createHash('sha256').update(b).digest('hex');
const hex=c=>c.repeat(64);
function fill(r){
 r.receivedDate='2026-12-06';r.reviewType='same-session-ai';r.priorExposure='yes';
 for(const row of r.records){row.decision='HOLD';row.sourceAccess='unavailable';row.finding=marker;}
 return r;
}
function synthetic(phase,previous){
 const rawSha=hex(phase==='A'?'1':'2');
 return {receipt:fill(makeTemplate(phase,rawSha,previous)),rawSha,receiptSha:hex(phase==='A'?'a':'b')};
}
const chain=()=>[synthetic('A',null),synthetic('B',hex('a'))];
function fixture(fn){
 const dir=mkdtempSync(join(tmpdir(),'pvt-hsk3-receipt-test-'));
 try{return fn(dir)}finally{rmSync(dir,{recursive:true,force:true})}
}
function cli(...args){
 const r=spawnSync(process.execPath,[script,...args],{encoding:'utf8',timeout:10000,maxBuffer:1024*1024});
 assert.ifError(r.error);assert.equal(r.signal,null);
 return r;
}
function pass(...args){const r=cli(...args);assert.equal(r.status,0,r.stderr);assert.equal(r.stderr,'');return r.stdout;}
function blocked(...args){const r=cli(...args);assert.equal(r.status,2);assert.equal(r.stdout,'');assert.match(r.stderr,/^BLOCKED:/);assert.ok(!r.stderr.includes(marker));assert.ok(!r.stderr.includes(args.at(-1)));}
function receive(dir,phase){writeFileSync(join(dir,phase+'.txt'),marker+' '+phase+'\n');}
function seal(dir,phase){
 const template=JSON.parse(pass('--template',phase,dir));
 assert.equal(template.responseSha256,digest(readFileSync(join(dir,phase+'.txt'))));
 assert.deepEqual(template.records.map(row=>row.id),ids);
 assert.ok(template.records.every(row=>row.decision===''&&row.finding===''));
 const r=fill(template);writeFileSync(join(dir,phase+'.json'),JSON.stringify(r)+'\n');return r;
}
function snapshot(dir){return readdirSync(dir).sort().map(name=>[name,digest(readFileSync(join(dir,name)))]);}
function packet(phase){return readFileSync(join(root,'docs/hsk3-multiple-reading-independent-review',phase==='A'?'01-lexical.md':'02-comparison.md'),'utf8');}

test('valid prefixes preserve exact totals, hold decisions and never approve',()=>{
 const all=chain();
 for(const n of [0,1,2]){
  const r=checkChain(all.map((v,i)=>i<n?v:null));
  assert.equal(r.totalRecords,n*11);assert.equal(r.expectedRecords,22);
  assert.equal(r.nextPhase,['A','B',null][n]);assert.equal(r.sequenceComplete,n===2);assert.equal(r.approved,false);
  assert.ok(!JSON.stringify(r).includes(marker));
 }
 const mixed=chain();mixed[0].receipt.records.reverse();
 Object.assign(mixed[0].receipt.records[0],{decision:'REVIEWED_DRAFT',sourceAccess:'consulted',evidence:['synthetic locator']});
 Object.assign(mixed[1].receipt.records[0],{decision:'REVISE_DRAFT',sourceAccess:'consulted',evidence:['synthetic locator']});
 Object.assign(mixed[1].receipt.records[1],{decision:'KEEP_AS_DRAFT',sourceAccess:'consulted',evidence:['synthetic locator']});
 const r=checkChain(mixed);assert.equal(r.phases[0].reviewedDraft,1);assert.equal(r.phases[0].hold,10);
 assert.equal(r.phases[1].reviseDraft,1);assert.equal(r.phases[1].keepAsDraft,1);assert.equal(r.approved,false);
});
test('malformed receipt chains and unsupported source decisions fail closed',()=>{
 const edits=[
  c=>c[0]=null,c=>c.pop(),c=>c[1].receipt.previousReceiptSha256=hex('c'),c=>c[0].receipt.previousReceiptSha256=hex('a'),
  c=>c[0].rawSha=hex('f'),c=>c[0].receiptSha='bad',c=>c[0].receipt.packetBlobSha256=hex('e'),c=>c[0].receipt.phase='B',c=>c[0].receipt.packageCode='other',
  c=>c[0].receipt.receivedDate='2026-02-30',c=>c[0].receipt.reviewType='',c=>c[1].receipt.priorExposure='no',c=>c[0].receipt.approved=true,
  c=>c[0].receipt.records.pop(),c=>c[0].receipt.records[0].id='876',c=>c[0].receipt.records[0].id=c[0].receipt.records[1].id,
  c=>c[0].receipt.records[0].decision='KEEP_AS_DRAFT',c=>c[1].receipt.records[0].decision='REVIEWED_DRAFT',c=>c[0].receipt.records[0].decision='REVIEWED_DRAFT',
  c=>c[0].receipt.records[0].sourceAccess='consulted',c=>c[0].receipt.records[0].evidence=['not consulted'],c=>c[0].receipt.records[0].finding=' ',
  c=>c[0].receipt.records[0].score=100,c=>c[0].receipt.records[0].finding='\u0000',c=>c[0].receipt.records[0].sourceAccess='partial'
 ];
 for(const edit of edits){const c=chain();edit(c);assert.throws(()=>checkChain(c));}
 assert.throws(()=>makeTemplate('B',hex('1'),null));
 assert.throws(()=>makeTemplate('A',hex('1'),hex('a')));
 console.log(`Rejected ${edits.length} malformed chains and 2 invalid templates.`);
});
test('CLI releases only next exact packet and never writes private files',()=>fixture(dir=>{
 const empty=JSON.parse(pass('--check',dir));assert.equal(empty.totalRecords,0);assert.equal(empty.nextPhase,'A');
 assert.equal(pass('--open','A',dir),packet('A'));blocked('--open','B',dir);
 blocked('--template','A',dir);receive(dir,'A');blocked('--check',dir);blocked('--open','B',dir);
 const a=seal(dir,'A');assert.equal(a.previousReceiptSha256,null);const before=snapshot(dir);
 assert.equal(JSON.parse(pass('--check',dir)).nextPhase,'B');assert.equal(pass('--open','B',dir),packet('B'));
 assert.deepEqual(snapshot(dir),before);blocked('--open','A',dir);blocked('--template','A',dir);
 receive(dir,'B');const b=seal(dir,'B');assert.equal(b.previousReceiptSha256,digest(readFileSync(join(dir,'A.json'))));
 const complete=JSON.parse(pass('--check',dir));assert.equal(complete.totalRecords,22);assert.equal(complete.nextPhase,null);assert.equal(complete.approved,false);
 assert.ok(!JSON.stringify(complete).includes(marker));blocked('--open','A',dir);blocked('--open','B',dir);
 const sealed=snapshot(dir);pass('--check',dir);assert.deepEqual(snapshot(dir),sealed);
}));
test('CLI rejects later-first, modified raw response and modified prior receipt',()=>fixture(dir=>{
 receive(dir,'B');blocked('--template','B',dir);blocked('--check',dir);receive(dir,'A');blocked('--template','A',dir);
 rmSync(join(dir,'B.txt'));seal(dir,'A');receive(dir,'B');seal(dir,'B');
 const a=readFileSync(join(dir,'A.txt'));writeFileSync(join(dir,'A.txt'),marker+' changed');blocked('--check',dir);
 writeFileSync(join(dir,'A.txt'),a);const prior=readFileSync(join(dir,'A.json'));writeFileSync(join(dir,'A.json'),Buffer.concat([prior,Buffer.from(' ')]));blocked('--check',dir);
 writeFileSync(join(dir,'A.json'),prior);assert.equal(JSON.parse(pass('--check',dir)).totalRecords,22);
}));
test('CLI rejects duplicate-key and invalid UTF-8 input without disclosure',()=>fixture(dir=>{
 receive(dir,'A');seal(dir,'A');const original=readFileSync(join(dir,'A.json'),'utf8');
 writeFileSync(join(dir,'A.json'),original.replace('{','{"phase":"A",'));blocked('--check',dir);
 writeFileSync(join(dir,'A.json'),original);writeFileSync(join(dir,'A.txt'),Buffer.from([0xff]));blocked('--check',dir);
}));
test('CLI blocks checkout, file aliases, non-directory and oversized responses',()=>fixture(dir=>{
 blocked('--check',root);receive(dir,'A');blocked('--check',join(dir,'A.txt'));
 symlinkSync(join(dir,'A.txt'),join(dir,'A.json'));blocked('--check',dir);rmSync(join(dir,'A.json'));
 writeFileSync(join(dir,'A.txt'),Buffer.alloc(2*1024*1024+1,65));blocked('--template','A',dir);
}));
