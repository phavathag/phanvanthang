import test from 'node:test';
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {mkdtempSync,writeFileSync,readFileSync,rmSync,symlinkSync,unlinkSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';

const cli=fileURLToPath(new URL('../scripts/check-hsk2-gap-review-responses.mjs',import.meta.url));
const root=fileURLToPath(new URL('../',import.meta.url));
const marker='SYNTHETIC_PRIVATE_RESPONSE_MARKER';
function temporary(fn){
 const dir=mkdtempSync(join(tmpdir(),'pvt-hsk2-gap-review-'));
 try{return fn(dir)}finally{rmSync(dir,{recursive:true,force:true})}
}
function invoke(args,exit=0){
 const r=spawnSync(process.execPath,[cli,...args],{encoding:'utf8',timeout:30000});
 assert.equal(r.error,undefined);assert.equal(r.status,exit);
 assert.ok(!((r.stdout||'')+(r.stderr||'')).includes(marker),'raw response leaked');
 if(exit===2){assert.equal(r.stdout,'');assert.match(r.stderr,/^BLOCKED:/);return}
 assert.equal(r.stderr,'');return JSON.parse(r.stdout);
}
function writeRaw(dir,phase){writeFileSync(join(dir,phase+'.txt'),marker+' '+phase+'\n')}
function receipt(dir,phase){
 writeRaw(dir,phase);
 const r=invoke(['--template',phase,dir]);
 assert.equal(r.phase,phase);assert.equal(r.reviewType,'');assert.equal(r.priorExposure,'');
 r.reviewType='same-session-ai';r.priorExposure='yes';
 for(const row of r.records){row.assessment='unresolved';row.sourceAccess='unavailable';row.finding='Synthetic unresolved control.'}
 writeFileSync(join(dir,phase+'.json'),JSON.stringify(r));
 return r;
}
function check(dir,records,complete=false){
 const r=invoke(['--check',dir]);assert.equal(r.totalRecords,records);assert.equal(r.sequenceComplete,complete);assert.equal(r.approved,false);return r;
}

test('exact pinned package and synthetic controls',()=>{
 const r=invoke([]);assert.deepEqual(r.phaseRecordCounts,[64,29,29]);assert.equal(r.realResponsesChecked,0);
 assert.equal(r.receiptPositiveControls,6);assert.equal(r.receiptNegativeControls,29);assert.equal(r.packetNegativeControls,10);
});
test('empty private directory stays missing and unapproved',()=>temporary(dir=>{
 const r=check(dir,0);assert.ok(r.phases.every(p=>p.state==='MISSING'));
}));
test('complete staged synthetic chain, correct C coverage and byte preservation',()=>temporary(dir=>{
 for(const [phase,records] of [['A',64],['B',93],['C',122]]){
  const r=receipt(dir,phase);
  if(phase==='A'){assert.equal(r.records.length,64);assert.ok(r.records.some(x=>x.id==='R2-389-08-E1'))}
  if(phase==='C'){assert.equal(r.records.length,29);assert.ok(r.records.some(x=>x.id==='R2-389-15'))}
  const paths=['A','B','C'].slice(0,['A','B','C'].indexOf(phase)+1).flatMap(p=>[join(dir,p+'.txt'),join(dir,p+'.json')]);
  const before=paths.map(p=>readFileSync(p));
  check(dir,records,phase==='C');
  invoke(['--template',phase,dir],2);
  for(let i=0;i<paths.length;i++)assert.deepEqual(readFileSync(paths[i]),before[i]);
 }
}));
test('orphan phase and opening later phase before prior receipt fail closed',()=>temporary(dir=>{
 writeRaw(dir,'B');invoke(['--check',dir],2);invoke(['--template','B',dir],2);
 writeRaw(dir,'A');invoke(['--template','A',dir],2);
}));
test('unfilled template and duplicate JSON keys fail without exposing raw response',()=>temporary(dir=>{
 writeRaw(dir,'A');const path=join(dir,'A.json');const blank=invoke(['--template','A',dir]);
 writeFileSync(path,JSON.stringify(blank));invoke(['--check',dir],2);unlinkSync(path);
 const filled=receipt(dir,'A');const duplicate=JSON.stringify(filled).replace('"phase":"A"','"phase":"B","phase":"A"');
 assert.notEqual(duplicate,JSON.stringify(filled));writeFileSync(path,duplicate);invoke(['--check',dir],2);
 assert.equal(readFileSync(path,'utf8'),duplicate);
}));
test('changed response and changed predecessor receipt are rejected',()=>temporary(dir=>{
 const a=receipt(dir,'A');receipt(dir,'B');check(dir,93);
 const raw=join(dir,'A.txt');const original=readFileSync(raw);writeFileSync(raw,marker+' changed');invoke(['--check',dir],2);writeFileSync(raw,original);
 a.records[0].finding='Synthetic changed receipt.';writeFileSync(join(dir,'A.json'),JSON.stringify(a));invoke(['--check',dir],2);
}));
test('invalid CLI, checkout path and invalid UTF-8 are blocked',()=>temporary(dir=>{
 invoke(['--check'],2);invoke(['--check',root],2);
 writeFileSync(join(dir,'A.txt'),Buffer.from([255]));invoke(['--template','A',dir],2);
}));
test('symlink response is rejected',{skip:process.platform==='win32'},()=>temporary(dir=>{
 const target=join(dir,'target');writeFileSync(target,marker);symlinkSync(target,join(dir,'A.txt'));
 invoke(['--template','A',dir],2);assert.equal(readFileSync(target,'utf8'),marker);
}));

test('B preserves no-match, multiple and missing choices without scoring',()=>temporary(dir=>{
 receipt(dir,'A');const b=receipt(dir,'B');const path=join(dir,'B.json');
 assert.equal(b.records.length,29);
 b.records[0].plausibleChoices=['B','A'];b.records[1].plausibleChoices=[];
 b.records[2].plausibleChoices=['C'];b.records[2].assessment='no-issue-noted';
 b.records[3].plausibleChoices=['A','B','C'];
 writeFileSync(path,JSON.stringify(b));const original=readFileSync(path);
 const report=check(dir,93);
 assert.deepEqual(report.phases[1].choiceDiagnostics,{missing:25,noMatch:1,single:1,multiple:2});
 assert.equal(report.recognitionOnlyPolicy,'unchanged-unscored');
 assert.equal(report.officialIndexMappingsConfirmed,0);
 assert.deepEqual(readFileSync(path),original);
 b.records[0].assessment='no-issue-noted';writeFileSync(path,JSON.stringify(b));invoke(['--check',dir],2);
 b.records[0].assessment='unresolved';b.records[0].plausibleChoices=['A','A'];writeFileSync(path,JSON.stringify(b));invoke(['--check',dir],2);
}));
