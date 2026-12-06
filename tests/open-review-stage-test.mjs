import test from 'node:test';
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {mkdtempSync,mkdirSync,writeFileSync,readFileSync,readdirSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {PACKAGES,nextReviewPhase,selectReviewPhase} from '../scripts/open-review-stage.mjs';

const root=fileURLToPath(new URL('../',import.meta.url));
const cli=join(root,'scripts/open-review-stage.mjs');
const marker='SYNTHETIC_STAGE_DISPATCH_PRIVATE_MARKER';
function temporary(fn){
 const dir=mkdtempSync(join(tmpdir(),'pvt-stage-dispatch-'));
 try{return fn(dir)}finally{rmSync(dir,{recursive:true,force:true})}
}
function invoke(path,args,expected=0){
 const r=spawnSync(process.execPath,[path,...args],{timeout:60000,maxBuffer:1024*1024,windowsHide:true});
 assert.equal(r.error,undefined);
 assert.equal(r.status,expected,r.stderr?.toString());
 assert.ok(!(r.stdout.toString()+r.stderr.toString()).includes(marker),'private response leaked');
 if(expected===2){assert.equal(r.stdout.length,0);assert.match(r.stderr.toString(),/^BLOCKED:/);}
 else assert.equal(r.stderr.length,0);
 return r.stdout;
}
const run=(args,expected)=>invoke(cli,args,expected);
function synthetic(pack,completed){
 return {packageCode:pack.code,approved:false,phases:pack.counts.map((n,i)=>({
  phase:'ABC'[i],expected:n,records:i<completed?n:0,state:i<completed?'RECEIPT_INTEGRITY_ONLY':'MISSING'
 })),totalRecords:pack.counts.slice(0,completed).reduce((a,b)=>a+b,0),sequenceComplete:completed===3};
}
function state(key,dir){return JSON.parse(run(['--status',key,dir]));}
function emit(key,phase,dir,expected=0){
 const bytes=run(['--phase',key,phase,dir],expected);
 if(expected===0)assert.deepEqual(bytes,readFileSync(join(root,PACKAGES[key].packets['ABC'.indexOf(phase)].path)));
}
function receipt(key,phase,dir){
 writeFileSync(join(dir,phase+'.txt'),marker+' '+phase+'\n');
 const validator=join(root,PACKAGES[key].validator);
 const r=JSON.parse(invoke(validator,['--template',phase,dir]));
 r.reviewType='same-session-ai';r.priorExposure='yes';
 for(const row of r.records){
  row.assessment='unresolved';row.sourceAccess='unavailable';row.finding='Synthetic unresolved control only.';
 }
 writeFileSync(join(dir,phase+'.json'),JSON.stringify(r));
}
function snapshot(dir){return readdirSync(dir).sort().map(name=>[name,readFileSync(join(dir,name))]);}

for(const [key,pack] of Object.entries(PACKAGES)){
 test(key+' stage selection follows only a contiguous validated prefix',()=>{
  for(let n=0;n<4;n++){
   const result=synthetic(pack,n),expected='ABC'[n]??null;
   assert.equal(nextReviewPhase(result,pack).nextPhase,expected);
   for(const phase of 'ABC'){
    if(phase===expected)assert.deepEqual(selectReviewPhase(result,pack,phase),pack.packets[n]);
    else assert.throws(()=>selectReviewPhase(result,pack,phase));
   }
  }
 });
 test(key+' real empty-directory validator permits exact A only',()=>temporary(dir=>{
  const r=state(key,dir);
  assert.equal(r.packageCode,pack.code);assert.equal(r.nextPhase,'A');
  assert.equal(r.expectedRecords,pack.counts.reduce((a,b)=>a+b,0));assert.equal(r.receivedRecords,0);assert.equal(r.approved,false);
  emit(key,'A',dir);emit(key,'B',dir,2);emit(key,'C',dir,2);
  assert.deepEqual(readdirSync(dir),[]);
 }));
}

test('malformed or wrongly bound receipt summaries fail closed',()=>{
 const pack=PACKAGES.foundation;
 const mutations=[
  x=>x.approved=true,x=>x.packageCode='wrong',x=>x.phases[1].records=1,
  x=>x.phases[1].state='RECEIPT_INTEGRITY_ONLY',x=>x.phases[0].expected=13,
  x=>x.phases[2].phase='B',x=>x.totalRecords=12,x=>x.sequenceComplete=true
 ];
 for(const mutate of mutations){const r=synthetic(pack,0);mutate(r);assert.throws(()=>nextReviewPhase(r,pack));}
 assert.throws(()=>selectReviewPhase(synthetic(pack,0),pack,'D'));
});

test('actual Foundation receipt chain enables B then C but never approval',()=>temporary(dir=>{
 const key='foundation';
 for(const [phase,total,next] of [['A',12,'B'],['B',24,'C'],['C',38,null]]){
  emit(key,phase,dir);
  receipt(key,phase,dir);
  const before=snapshot(dir),r=state(key,dir);
  assert.equal(r.receivedRecords,total);assert.equal(r.nextPhase,next);assert.equal(r.approved,false);
  emit(key,phase,dir,2);
  if(next)emit(key,next,dir);
  else for(const p of 'ABC')emit(key,p,dir,2);
  assert.deepEqual(snapshot(dir),before);
 }
}));

test('incomplete, changed and wrong-package receipts reveal no packet',()=>temporary(dir=>{
 writeFileSync(join(dir,'A.txt'),marker);
 emit('foundation','A',dir,2);emit('foundation','B',dir,2);
 run(['--status','foundation',dir],2);
 receipt('foundation','A',dir);
 emit('hsk2-gap','B',dir,2);run(['--status','hsk2-gap',dir],2);
 writeFileSync(join(dir,'A.txt'),marker+' changed');
 const before=snapshot(dir);
 emit('foundation','B',dir,2);
 assert.deepEqual(snapshot(dir),before);
}));

test('invalid arguments and repository directory fail closed',()=>temporary(dir=>{
 for(const args of [[],['--status','unknown',dir],['--phase','foundation','D',dir],['--status','foundation',root],['--phase','foundation','A'],['--phase','foundation','A',dir,'extra']])run(args,2);
}));

test('overview runs four real receipt validators and reports separate next phases',()=>temporary(dir=>{
 const keys=Object.keys(PACKAGES);
 for(const key of keys)mkdirSync(join(dir,key));
 const empty=JSON.parse(run(['--overview',dir]));
 assert.equal(empty.expectedRecords,223);assert.equal(empty.receivedRecords,0);assert.equal(empty.blockedPackages,0);
 assert.deepEqual(empty.packages.map(p=>p.key),keys);
 assert.deepEqual(empty.packages.map(p=>p.nextPhase),['A','A','A','A']);
 receipt('foundation','A',join(dir,'foundation'));
 receipt('hsk1-l3','A',join(dir,'hsk1-l3'));
 receipt('hsk1-l3','B',join(dir,'hsk1-l3'));
 const before=keys.map(key=>snapshot(join(dir,key)));
 const bytes=run(['--overview',dir]),result=JSON.parse(bytes);
 assert.equal(result.receivedRecords,25);assert.equal(result.validatedReceivedRecords,25);
 assert.equal(result.approved,false);assert.equal(result.completePackages,0);
 assert.deepEqual(result.packages.map(p=>p.nextPhase),['B','C','A','A']);
 assert.ok(!bytes.toString().includes(dir),'private path leaked');
 assert.deepEqual(keys.map(key=>snapshot(join(dir,key))),before);
}));
test('overview reports blocked packages without inventing a total or revealing receipts',()=>temporary(dir=>{
 const keys=Object.keys(PACKAGES);
 for(const key of keys)mkdirSync(join(dir,key));
 const foundation=join(dir,'foundation'),gap=join(dir,'hsk2-gap');
 receipt('foundation','A',foundation);
 for(const name of ['A.txt','A.json'])writeFileSync(join(gap,name),readFileSync(join(foundation,name)));
 rmSync(join(dir,'hsk2-evidence'),{recursive:true});
 const before=[snapshot(foundation),snapshot(gap)];
 const r=spawnSync(process.execPath,[cli,'--overview',dir],{encoding:'utf8',timeout:60000,maxBuffer:1024*1024,windowsHide:true});
 assert.equal(r.error,undefined);assert.equal(r.status,2);assert.equal(r.stderr,'');
 assert.ok(!r.stdout.includes(marker));assert.ok(!r.stdout.includes(dir));
 const result=JSON.parse(r.stdout);
 assert.equal(result.expectedRecords,223);assert.equal(result.receivedRecords,null);
 assert.equal(result.validatedReceivedRecords,12);assert.equal(result.blockedPackages,2);assert.equal(result.approved,false);
 assert.deepEqual(result.packages.map(p=>p.receivedRecords),[12,0,null,null]);
 assert.deepEqual(result.packages.map(p=>p.nextPhase),['B','A',null,null]);
 assert.deepEqual(result.packages.map(p=>p.state),['AWAITING_STAGE','AWAITING_STAGE','BLOCKED','BLOCKED']);
 assert.deepEqual([snapshot(foundation),snapshot(gap)],before);
 for(const args of [['--overview'],['--overview',root],['--overview',dir,'extra'],['--overview',join(dir,'absent')]])run(args,2);
}));

test('detailed overview uses real validators and preserves blocked totals and legacy output',()=>temporary(dir=>{
 const keys=Object.keys(PACKAGES);
 for(const key of keys)mkdirSync(join(dir,key));
 const foundation=join(dir,'foundation'),evidence=join(dir,'hsk2-evidence');
 receipt('foundation','A',foundation);receipt('hsk2-evidence','A',evidence);
 const path=join(foundation,'A.json'),r=JSON.parse(readFileSync(path,'utf8'));
 Object.assign(r.records[0],{assessment:'issue-noted',sourceAccess:'consulted',evidence:['synthetic locator']});
 r.records[1].assessment='no-issue-noted';
 writeFileSync(path,JSON.stringify(r));
 const before=keys.map(key=>snapshot(join(dir,key)));
 const legacy=run(['--overview',dir]);
 const out=JSON.parse(run(['--overview',dir,'--details']));
 assert.equal(out.expectedRecords,223);assert.equal(out.receivedRecords,20);assert.equal(out.approved,false);
 assert.deepEqual(out.declarations,{issues:1,unresolved:18,noIssueNoted:1,sourceConsulted:1,sourceNotConsulted:19});
 assert.deepEqual(out.validatedDeclarations,out.declarations);
 const {declarations,validatedDeclarations,...base}=out;
 assert.equal(JSON.stringify({...base,packages:base.packages.map(({declarations,...row})=>row)})+'\n',legacy.toString());
 assert.deepEqual(keys.map(key=>snapshot(join(dir,key))),before);
 rmSync(join(dir,'hsk1-l3'),{recursive:true});
 const blocked=spawnSync(process.execPath,[cli,'--overview',dir,'--details'],{encoding:'utf8',timeout:60000,maxBuffer:1024*1024,windowsHide:true});
 assert.equal(blocked.error,undefined);assert.equal(blocked.status,2);assert.equal(blocked.stderr,'');
 assert.ok(!blocked.stdout.includes(marker));assert.ok(!blocked.stdout.includes(dir));
 const result=JSON.parse(blocked.stdout);assert.equal(result.receivedRecords,null);assert.equal(result.declarations,null);assert.equal(result.blockedPackages,1);
 assert.deepEqual(result.validatedDeclarations,out.declarations);assert.equal(result.packages[1].declarations,null);
 for(const args of [['--overview',dir,'--detail'],['--overview','--details',dir],['--overview',dir,'--details','extra']])run(args,2);
}));
