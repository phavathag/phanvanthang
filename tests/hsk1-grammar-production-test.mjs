import {test} from 'node:test';
import {equal} from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {validateReviewLedger,canonicalJson} from '../scripts/check-hsk1-grammar-review.mjs';
import {validateProductionDraft,validateProductionReview,productionRevision,verifyProductionReference} from '../scripts/check-hsk1-grammar-production.mjs';
const read=name=>JSON.parse(readFileSync(new URL('../'+name,import.meta.url),'utf8'));
const inputs={batch01:read('docs/HSK1_GRAMMAR_GAP_BATCH_01.json'),batch02:read('docs/HSK1_GRAMMAR_GAP_BATCH_02.json'),reverse:read('docs/HSK1_GRAMMAR_REVERSE.json'),crosswalk:read('docs/HSK1_VOCAB_CROSSWALK.json'),catalog:read('content/foundation.json')};
const parent=read('docs/HSK1_GRAMMAR_GAP.review.json'),draft=read('docs/HSK1_GRAMMAR_PRODUCTION.json'),ledger=read('docs/HSK1_GRAMMAR_PRODUCTION.review.json'),hash=s=>createHash('sha256').update(s,'utf8').digest('hex');

function cases(draft,ledger,inputs,parentRevision,parentReport,hashText,canonical,check,checkReview,revisionOf,verify){
 const cp=x=>JSON.parse(JSON.stringify(x));let n=0;const assert=ok=>{if(!ok)throw Error("production assertion "+n);n++};const rejects=f=>{let bad=false;try{f()}catch{bad=true}assert(bad)};
 const r=check(draft,inputs,parentRevision);assert(r.tasks===9&&r.speaking===5&&r.writing===4&&r.samples===18&&r.criteria===27&&r.grammarOnly===2);
 assert(r.sourceCheck==="NOT_RUN"&&r.approval==="NOT IMPORTED / NOT APPROVED");
 let x=cp(draft);x.tasks.pop();rejects(()=>check(x,inputs,parentRevision));
 x=cp(draft);x.status="approved";rejects(()=>check(x,inputs,parentRevision));
 x=cp(draft);x.answerPolicy="exact-match";rejects(()=>check(x,inputs,parentRevision));
 x=cp(draft);x.assessmentPolicy="automatic-score";rejects(()=>check(x,inputs,parentRevision));
 x=cp(draft);x.selfCheckStates=["pass"];rejects(()=>check(x,inputs,parentRevision));
 x=cp(draft);x.parentRevision="f".repeat(64);rejects(()=>check(x,inputs,parentRevision));
 x=cp(draft);x.tasks[0].unitId=x.tasks[1].unitId;rejects(()=>check(x,inputs,parentRevision));
 x=cp(draft);x.tasks[0].mode="writing";rejects(()=>check(x,inputs,parentRevision));
 x=cp(draft);x.tasks[0].pronunciationNoteVi=null;rejects(()=>check(x,inputs,parentRevision));
 x=cp(draft);x.tasks[0].criteria.pop();rejects(()=>check(x,inputs,parentRevision));
 x=cp(draft);x.tasks[0].criteria[0].score=2;rejects(()=>check(x,inputs,parentRevision));
 x=cp(draft);x.tasks[0].samples.pop();rejects(()=>check(x,inputs,parentRevision));
 x=cp(draft);x.tasks[0].samples[0].correct=true;rejects(()=>check(x,inputs,parentRevision));
 x=cp(draft);x.tasks[0].samples[0].tokens[3].grammarOnly=false;rejects(()=>check(x,inputs,parentRevision));
 x=cp(draft);x.tasks[0].samples[0].tokens[0].officialNumber=1;rejects(()=>check(x,inputs,parentRevision));
 x=cp(draft);x.tasks[0].samples[0].hanzi+="好";rejects(()=>check(x,inputs,parentRevision));
 x=cp(draft);x.tasks[0].samples[0].pinyinStandard="wǒ hē chá";rejects(()=>check(x,inputs,parentRevision));
 x=cp(draft);Object.assign(x.tasks[0].samples[0],cp(inputs.batch01.units[0].examples[0]),{id:x.tasks[0].samples[0].id});rejects(()=>check(x,inputs,parentRevision));
 let y=cp(inputs);y.catalog.lessons[0].id=draft.tasks[0].id;rejects(()=>check(draft,y,parentRevision));
 const pending=cp(ledger);for(const e of [...pending.records,...pending.gates])Object.assign(e,{status:"pending",evidence:[],revision:null});
 assert(checkReview(pending,draft,parentReport,hashText,canonical).pending===31&&checkReview(pending,draft,parentReport,hashText,canonical).reviewStatus==="BLOCKED");
 x=cp(pending);x.records.pop();rejects(()=>checkReview(x,draft,parentReport,hashText,canonical));
 x=cp(pending);x.gates[0].status="recorded";rejects(()=>checkReview(x,draft,parentReport,hashText,canonical));
 x=cp(pending);Object.assign(x.records[0],{status:"recorded",evidence:["synthetic evidence"],revision:"f".repeat(64)});rejects(()=>checkReview(x,draft,parentReport,hashText,canonical));
 x=cp(draft);x.tasks[0].promptVi+=" changed";rejects(()=>checkReview(pending,x,parentReport,hashText,canonical));
 const l=cp(pending);Object.assign(l.records[0],{status:"recorded",evidence:["synthetic evidence"],revision:l.revision});Object.assign(l,revisionOf(x,hashText,canonical));rejects(()=>checkReview(l,x,parentReport,hashText,canonical));
 x=cp(pending);for(const e of [...x.records,...x.gates])Object.assign(e,{status:"recorded",evidence:["synthetic evidence"],revision:x.revision});assert(checkReview(x,draft,{reviewStatus:"BLOCKED",approval:"NOT IMPORTED / NOT APPROVED"},hashText,canonical).reviewStatus==="BLOCKED");
 const complete={reviewStatus:"RECORDS COMPLETE / NOT APPROVAL",approval:"NOT IMPORTED / NOT APPROVED"};const done=checkReview(x,draft,complete,hashText,canonical);assert(done.reviewStatus==="RECORDS COMPLETE / NOT APPROVAL"&&done.approval==="NOT IMPORTED / NOT APPROVED");
 x.gates[0].status="needs-fix";assert(checkReview(x,draft,complete,hashText,canonical).reviewStatus==="BLOCKED");
 const proj=Array.from({length:300},(_,i)=>[i+1,"synthetic","ma",[],"1","synthetic"]);
 for(const t of draft.tasks)for(const s of t.samples)for(const w of s.tokens)if(!w.grammarOnly)proj[w.referenceId-1]=[w.referenceId,w.hanzi,w.pinyin,[],"1","synthetic"];
 const project=()=>proj,refHash=()=>draft.referenceProjectionSha256;assert(verify(draft,{},inputs.crosswalk,refHash,project)==="PINNED_REFERENCE_TOKENS_MATCH");
 rejects(()=>verify(draft,{},inputs.crosswalk,()=> "f".repeat(64),project));
 proj[draft.tasks[0].samples[0].tokens[0].referenceId-1][1]="甲";rejects(()=>verify(draft,{},inputs.crosswalk,refHash,project));
 return n;
}

test('production coverage, no auto score, source pins, sample tokens and review state',()=>{
 const parentReport=validateReviewLedger(parent,inputs,hash);
 equal(cases(draft,ledger,inputs,parent.revision,parentReport,hash,canonicalJson,validateProductionDraft,validateProductionReview,productionRevision,verifyProductionReference),33);
});
test('production CLI distinguishes isolation, review and optional private source',()=>{
 const path=fileURLToPath(new URL('../scripts/check-hsk1-grammar-production.mjs',import.meta.url));
 const parentReport=validateReviewLedger(parent,inputs,hash);
 const expected=validateProductionReview(ledger,draft,parentReport,hash,canonicalJson).reviewStatus;
 const normal=spawnSync(process.execPath,[path],{encoding:'utf8'});
 equal(normal.status,expected==='BLOCKED'?1:0);
 equal(JSON.parse(normal.stdout).approval,'NOT IMPORTED / NOT APPROVED');
 const isolated=spawnSync(process.execPath,[path,'--check-isolation'],{encoding:'utf8'});
 equal(isolated.status,0);equal(JSON.parse(isolated.stdout).reviewStatus,expected);equal(JSON.parse(isolated.stdout).sourceCheck,'NOT_RUN');
 const bad=spawnSync(process.execPath,[path,'--check-isolation','--reference','private-test-path'],{encoding:'utf8'});
 equal(bad.status,2);equal((bad.stdout+bad.stderr).includes('private-test-path'),false);
});
