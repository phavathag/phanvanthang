import {test} from 'node:test';
import {equal} from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {validateReviewLedger,computeRevision} from '../scripts/check-hsk1-grammar-review.mjs';
const read=name=>JSON.parse(readFileSync(new URL('../'+name,import.meta.url),'utf8'));
const inputs={batch01:read('docs/HSK1_GRAMMAR_GAP_BATCH_01.json'),batch02:read('docs/HSK1_GRAMMAR_GAP_BATCH_02.json'),reverse:read('docs/HSK1_GRAMMAR_REVERSE.json'),crosswalk:read('docs/HSK1_VOCAB_CROSSWALK.json'),catalog:read('content/foundation.json')};
const ledger=read('docs/HSK1_GRAMMAR_GAP.review.json'),hash=s=>createHash('sha256').update(s,'utf8').digest('hex');

function reviewCases(ledger,inputs,hashText,check,revisionOf){
 const cp=x=>JSON.parse(JSON.stringify(x));let n=0;
 const assert=ok=>{if(!ok)throw Error("review assertion "+n);n++};
 const rejects=f=>{let bad=false;try{f()}catch{bad=true}assert(bad)};
 let r=check(ledger,inputs,hashText);assert(r.recordCount===45&&r.gateCount===4&&r.pending===49&&r.reviewStatus==="BLOCKED");
 assert(r.approval==="NOT IMPORTED / NOT APPROVED");
 let x=cp(ledger);x.releaseState="approved";rejects(()=>check(x,inputs,hashText));
 x=cp(ledger);x.records.pop();rejects(()=>check(x,inputs,hashText));
 x=cp(ledger);x.records[1].id=x.records[0].id;rejects(()=>check(x,inputs,hashText));
 x=cp(ledger);x.records[0].kind="example";rejects(()=>check(x,inputs,hashText));
 x=cp(ledger);x.gates.pop();rejects(()=>check(x,inputs,hashText));
 x=cp(ledger);x.gates[0].id="owner";rejects(()=>check(x,inputs,hashText));
 x=cp(ledger);x.records[0].status="recorded";rejects(()=>check(x,inputs,hashText));
 x=cp(ledger);x.records[0].evidence=["synthetic evidence"];rejects(()=>check(x,inputs,hashText));
 x=cp(ledger);x.records[0].revision=x.revision;rejects(()=>check(x,inputs,hashText));
 x=cp(ledger);Object.assign(x.records[0],{status:"recorded",evidence:["synthetic evidence"],revision:"f".repeat(64)});rejects(()=>check(x,inputs,hashText));
 x=cp(ledger);Object.assign(x.records[0],{status:"recorded",evidence:["synthetic evidence"],revision:x.revision});assert(check(x,inputs,hashText).recorded===1&&check(x,inputs,hashText).reviewStatus==="BLOCKED");
 x.records[0].evidence=["synthetic evidence","synthetic evidence"];rejects(()=>check(x,inputs,hashText));
 x=cp(ledger);Object.assign(x.records[0],{status:"needs-fix",evidence:["synthetic evidence"],revision:x.revision});assert(check(x,inputs,hashText)["needs-fix"]===1&&check(x,inputs,hashText).reviewStatus==="BLOCKED");
 const y=cp(inputs);y.batch01.units[0].goal+=" changed";rejects(()=>check(ledger,y,hashText));
 const z=cp(inputs);z.catalog.lessons[0].id+=" changed";rejects(()=>check(ledger,z,hashText));
 const w=cp(inputs);w.crosswalk.exceptions=[];rejects(()=>check(ledger,w,hashText));
 x=cp(ledger);Object.assign(x.records[0],{status:"recorded",evidence:["synthetic evidence"],revision:x.revision});Object.assign(x,revisionOf(y,hashText));rejects(()=>check(x,y,hashText));
 x=cp(ledger);for(const row of [...x.records,...x.gates])Object.assign(row,{status:"recorded",evidence:["synthetic evidence"],revision:x.revision});
 r=check(x,inputs,hashText);assert(r.recorded===49&&r.reviewStatus==="RECORDS COMPLETE / NOT APPROVAL"&&r.approval==="NOT IMPORTED / NOT APPROVED");
 x.gates[0].status="needs-fix";assert(check(x,inputs,hashText).reviewStatus==="BLOCKED");
 x=cp(ledger);x.records[0].extra="unexpected";rejects(()=>check(x,inputs,hashText));
 assert(revisionOf({catalog:inputs.catalog,crosswalk:inputs.crosswalk,reverse:inputs.reverse,batch02:inputs.batch02,batch01:inputs.batch01},hashText).revision===ledger.revision);
 return n;
}

test('review ledger rejects stale evidence and cannot approve an import',()=>{
 const pending=JSON.parse(JSON.stringify(ledger));
 for(const row of [...pending.records,...pending.gates])Object.assign(row,{status:'pending',evidence:[],revision:null});
 equal(reviewCases(pending,inputs,hash,validateReviewLedger,computeRevision),23);
});
test('CLI distinguishes isolation from recorded review and never grants approval',()=>{
 const path=fileURLToPath(new URL('../scripts/check-hsk1-grammar-review.mjs',import.meta.url));
 const report=validateReviewLedger(ledger,inputs,hash);
 const result=spawnSync(process.execPath,[path],{encoding:'utf8'});
 equal(result.status,report.reviewStatus==='BLOCKED'?1:0);
 equal(JSON.parse(result.stdout).approval,'NOT IMPORTED / NOT APPROVED');
 const isolated=spawnSync(process.execPath,[path,'--check-isolation'],{encoding:'utf8'});
 equal(isolated.status,0);
 equal(JSON.parse(isolated.stdout).reviewStatus,report.reviewStatus);
 const invalid=spawnSync(process.execPath,[path,'private-test-path'],{encoding:'utf8'});
 equal(invalid.status,2);equal((invalid.stdout+invalid.stderr).includes('private-test-path'),false);
});
