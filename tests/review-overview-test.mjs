import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync,mkdirSync,writeFileSync,readFileSync,readdirSync,rmSync,symlinkSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {reviewOverview} from '../scripts/review-overview.mjs';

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
