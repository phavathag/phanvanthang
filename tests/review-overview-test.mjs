import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync,mkdirSync,writeFileSync,readFileSync,readdirSync,rmSync,symlinkSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {reviewOverview,reviewDeclarationCounts} from '../scripts/review-overview.mjs';

const packages={foundation:{code:'F',counts:[12,12,14]},'hsk1-l3':{code:'L',counts:[6,7,12]},'hsk2-gap':{code:'G',counts:[64,29,29]},'hsk2-evidence':{code:'E',counts:[8,15,15]}};
const keys=Object.keys(packages),marker='PRIVATE_SYNTHETIC_OVERVIEW_MARKER';
function fixture(fn){
 const dir=mkdtempSync(join(tmpdir(),'pvt-overview-test-'));
 try{
  const repo=join(dir,'repo'),root=join(dir,'private');mkdirSync(repo);mkdirSync(root);
  for(const key of keys){const child=join(root,key);mkdirSync(child);writeFileSync(join(child,'A.txt'),marker+' '+key)}
  return fn(root,repo);
 }finally{rmSync(dir,{recursive:true,force:true})}
}
function status(key,completed=0){
 const p=packages[key];return {packageCode:p.code,expectedRecords:p.counts.reduce((a,b)=>a+b,0),
  receivedRecords:p.counts.slice(0,completed).reduce((a,b)=>a+b,0),nextPhase:'ABC'[completed]??null,approved:false,privateFixture:marker};
}
function safe(output,root){const serialized=JSON.stringify(output);assert.ok(!serialized.includes(marker));assert.ok(!serialized.includes(root));assert.equal(output.approved,false);}

test('four empty validated summaries total 223 expected records without approval',()=>fixture((root,repo)=>{
 const seen=[];const out=reviewOverview(packages,root,repo,(key,dir)=>{seen.push([key,dir]);return status(key)});
 assert.equal(out.expectedRecords,223);assert.equal(out.receivedRecords,0);assert.equal(out.blockedPackages,0);assert.equal(out.completePackages,0);
 assert.deepEqual(out.packages.map(p=>p.nextPhase),['A','A','A','A']);assert.deepEqual(seen,keys.map(k=>[k,join(root,k)]));safe(out,root);
 for(const key of keys){assert.deepEqual(readdirSync(join(root,key)),['A.txt']);assert.equal(readFileSync(join(root,key,'A.txt'),'utf8'),marker+' '+key)}
}));
test('partial and complete sequences are kept separate and never approved',()=>fixture((root,repo)=>{
 const out=reviewOverview(packages,root,repo,key=>status(key,{foundation:3,'hsk1-l3':1,'hsk2-gap':2,'hsk2-evidence':0}[key]));
 assert.equal(out.receivedRecords,38+6+93);assert.equal(out.validatedReceivedRecords,137);assert.equal(out.completePackages,1);
 assert.deepEqual(out.packages.map(p=>p.nextPhase),[null,'B','C','A']);assert.equal(out.packages[0].state,'RECEIPT_SEQUENCE_COMPLETE');safe(out,root);
}));
test('blocked package has unknown count; validated subtotal is explicit',()=>fixture((root,repo)=>{
 rmSync(join(root,'hsk1-l3'),{recursive:true});
 const out=reviewOverview(packages,root,repo,key=>{if(key==='hsk2-gap')throw Error(marker);return status(key,1)});
 assert.equal(out.receivedRecords,null);assert.equal(out.validatedReceivedRecords,20);assert.equal(out.blockedPackages,2);
 assert.deepEqual(out.packages.map(p=>p.receivedRecords),[12,null,null,8]);assert.equal(out.packages[2].nextPhase,null);safe(out,root);
}));
test('wrong package, approval, impossible count or phase cannot become validated',()=>fixture((root,repo)=>{
 const mutations=[s=>s.packageCode='wrong',s=>s.approved=true,s=>s.receivedRecords=1,s=>s.nextPhase='D',s=>s.expectedRecords=0];
 for(const mutate of mutations){const out=reviewOverview(packages,root,repo,key=>{const s=status(key);mutate(s);return s});assert.equal(out.blockedPackages,4);assert.equal(out.receivedRecords,null);safe(out,root)}
}));
test('root inside checkout or non-directory is rejected; child aliases are blocked',()=>fixture((root,repo)=>{
 assert.throws(()=>reviewOverview(packages,repo,repo,()=>assert.fail('must not inspect checkout')));
 assert.throws(()=>reviewOverview(packages,join(root,'foundation','A.txt'),repo,()=>assert.fail('must not inspect file')));
 rmSync(join(root,'hsk1-l3'),{recursive:true});symlinkSync(join(root,'foundation'),join(root,'hsk1-l3'),'junction');
 const out=reviewOverview(packages,root,repo,key=>{assert.notEqual(key,'hsk1-l3');return status(key)});
 assert.equal(out.blockedPackages,1);assert.equal(out.packages[1].state,'BLOCKED');safe(out,root);
}));

const zero={issues:0,unresolved:0,noIssueNoted:0,sourceConsulted:0,sourceNotConsulted:0};
function detailed(key,completed=0,issues=0,unresolved=0,sourceConsulted=0){
 const base=status(key,completed);
 return {...base,declarations:{issues,unresolved,noIssueNoted:base.receivedRecords-issues-unresolved,sourceConsulted,privateFixture:marker}};
}
test('declarations aggregate only validated phases and reject invalid counters',()=>{
 const phase={state:'RECEIPT_INTEGRITY_ONLY',records:12,issues:2,unresolved:3,noIssueNoted:7,sourceConsulted:4,privateFixture:marker};
 assert.deepEqual(reviewDeclarationCounts([{state:'MISSING',records:0}]),zero);
 assert.deepEqual(reviewDeclarationCounts([phase,{...phase,records:6,issues:1,unresolved:1,noIssueNoted:4,sourceConsulted:2},{state:'MISSING',records:0}]),{issues:3,unresolved:4,noIssueNoted:11,sourceConsulted:6,sourceNotConsulted:12});
 for(const patch of [{issues:-1},{unresolved:1.5},{noIssueNoted:6},{sourceConsulted:13},{sourceConsulted:'4'},{records:NaN},{records:12.5},{state:'MISSING'},{state:'APPROVED'}])assert.throws(()=>reviewDeclarationCounts([{...phase,...patch}]));
});
test('detail mode separates declared findings from source access and preserves legacy output',()=>fixture((root,repo)=>{
 const states={foundation:detailed('foundation',3,2,3,10),'hsk1-l3':detailed('hsk1-l3',1,1,2,4),'hsk2-gap':detailed('hsk2-gap',2,4,20,30),'hsk2-evidence':detailed('hsk2-evidence')};
 const legacy=reviewOverview(packages,root,repo,key=>states[key]);
 const out=reviewOverview(packages,root,repo,key=>states[key],true);
 assert.equal(out.receivedRecords,137);assert.deepEqual(out.declarations,{issues:7,unresolved:25,noIssueNoted:105,sourceConsulted:44,sourceNotConsulted:93});
 assert.deepEqual(out.validatedDeclarations,out.declarations);assert.deepEqual(out.packages[3].declarations,zero);
 const {declarations,validatedDeclarations,...base}=out;
 assert.equal(JSON.stringify({...base,packages:base.packages.map(({declarations,...row})=>row)}),JSON.stringify(legacy));
 assert.ok(legacy.packages.every(row=>!Object.hasOwn(row,'declarations')));safe(out,root);
}));
test('blocked and unvalidated details remain unknown; only valid declaration subtotal is reported',()=>fixture((root,repo)=>{
 rmSync(join(root,'hsk1-l3'),{recursive:true});
 const out=reviewOverview(packages,root,repo,key=>key==='hsk2-gap'?{...status(key,1),declarations:{issues:1,unresolved:1,noIssueNoted:1,sourceConsulted:0}}:detailed(key,1,1,2,3),true);
 assert.equal(out.receivedRecords,null);assert.equal(out.declarations,null);assert.equal(out.validatedReceivedRecords,20);assert.equal(out.blockedPackages,2);
 assert.deepEqual(out.validatedDeclarations,{issues:2,unresolved:4,noIssueNoted:14,sourceConsulted:6,sourceNotConsulted:14});
 assert.equal(out.packages[1].declarations,null);assert.equal(out.packages[2].declarations,null);safe(out,root);
}));
test('all valid receipt prefixes keep expected totals and declaration arithmetic',()=>fixture((root,repo)=>{
 let combinations=0;
 for(let n=0;n<256;n++){
  const states=Object.fromEntries(keys.map((key,i)=>{const prefix=(n>>(2*i))&3;const count=status(key,prefix).receivedRecords;return [key,detailed(key,prefix,0,count,0)];}));
  const out=reviewOverview(packages,root,repo,key=>states[key],true);
  const count=Object.values(states).reduce((sum,row)=>sum+row.receivedRecords,0);
  assert.equal(out.expectedRecords,223);assert.equal(out.receivedRecords,count);assert.equal(out.blockedPackages,0);
  assert.deepEqual(out.declarations,{issues:0,unresolved:count,noIssueNoted:0,sourceConsulted:0,sourceNotConsulted:count});
  assert.equal(out.approved,false);combinations++;
 }
 assert.equal(combinations,256);console.log(`Checked ${combinations} four-package receipt prefix combinations.`);
}));
