import {test} from 'node:test';
import {equal} from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {canonicalJson} from '../scripts/check-hsk1-grammar-review.mjs';
import {readInputs,validatePartialDraft} from '../scripts/check-hsk1-grammar-partial.mjs';
import {validatePartialReview,computePartialRevision,validatePinyinBoundaries} from '../scripts/check-hsk1-grammar-partial-review.mjs';
const readText=p=>new TextDecoder('utf-8',{fatal:true}).decode(readFileSync(new URL('../'+p,import.meta.url)));
const read=p=>JSON.parse(readText(p)),draft=read('docs/HSK1_GRAMMAR_PARTIAL_BATCH_01.json'),md=readText('docs/HSK1_GRAMMAR_PARTIAL_BATCH_01.md'),inputs=readInputs(read),ledger=read('docs/HSK1_GRAMMAR_PARTIAL_BATCH_01.review.json'),hash=s=>createHash('sha256').update(s,'utf8').digest('hex');

function reviewCases(ledger,draft,md,inputs,hashText,canonical,check,revisionOf,boundaries,baseCheck){
 const cp=x=>JSON.parse(JSON.stringify(x));let n=0;const yes=v=>{if(!v)throw Error("Review assertion "+n);n++};const no=f=>{let fail=false;try{f()}catch{fail=true}yes(fail)};
 const pending=cp(ledger);for(const row of [...pending.records,...pending.gates])Object.assign(row,{status:"pending",evidence:[],revision:null});
 const r=check(pending,draft,md,inputs,hashText,canonical);yes(r.pending===38&&r.records===33&&r.gates===5&&r.reviewStatus==="BLOCKED"&&r.pinyinBoundaries===14);
 yes(r.sourceCheck==="NOT_RUN"&&r.approval==="NOT IMPORTED / NOT APPROVED");
 let x=cp(pending);x.releaseState="approved";no(()=>check(x,draft,md,inputs,hashText,canonical));
 x=cp(pending);x.records.pop();no(()=>check(x,draft,md,inputs,hashText,canonical));
 x=cp(pending);x.records[1].id=x.records[0].id;no(()=>check(x,draft,md,inputs,hashText,canonical));
 x=cp(pending);x.records[0].kind="question";no(()=>check(x,draft,md,inputs,hashText,canonical));
 x=cp(pending);x.gates.shift();no(()=>check(x,draft,md,inputs,hashText,canonical));
 x=cp(pending);x.records[0].status="recorded";no(()=>check(x,draft,md,inputs,hashText,canonical));
 x=cp(pending);x.records[0].evidence=["synthetic evidence"];no(()=>check(x,draft,md,inputs,hashText,canonical));
 x=cp(pending);Object.assign(x.records[0],{status:"recorded",evidence:["synthetic evidence"],revision:"f".repeat(64)});no(()=>check(x,draft,md,inputs,hashText,canonical));
 x=cp(pending);Object.assign(x.records[0],{status:"recorded",evidence:["synthetic evidence"],revision:x.revision});yes(check(x,draft,md,inputs,hashText,canonical).recorded===1&&check(x,draft,md,inputs,hashText,canonical).reviewStatus==="BLOCKED");
 x.records[0].evidence.push("synthetic evidence");no(()=>check(x,draft,md,inputs,hashText,canonical));
 x=cp(pending);Object.assign(x.records[0],{status:"needs-fix",evidence:["synthetic evidence"],revision:x.revision});yes(check(x,draft,md,inputs,hashText,canonical)["needs-fix"]===1);
 const d=cp(draft);d.units[0].goal+=" changed";no(()=>check(pending,d,md,inputs,hashText,canonical));
 no(()=>check(pending,draft,md+"\n",inputs,hashText,canonical));
 const y=cp(inputs);y.catalog.lessons[0].id+=" changed";no(()=>check(pending,draft,md,y,hashText,canonical));
 const z=cp(inputs);z.crosswalk.exceptions=[];no(()=>check(pending,draft,md,z,hashText,canonical));
 x=cp(pending);Object.assign(x.records[0],{status:"recorded",evidence:["synthetic evidence"],revision:x.revision});Object.assign(x,revisionOf(d,md,inputs,hashText,canonical));no(()=>check(x,d,md,inputs,hashText,canonical));
 x=cp(pending);for(const row of [...x.records,...x.gates])Object.assign(row,{status:"recorded",evidence:["synthetic evidence"],revision:x.revision});
 yes(check(x,draft,md,inputs,hashText,canonical).reviewStatus==="RECORDS COMPLETE / NOT APPROVAL"&&check(x,draft,md,inputs,hashText,canonical).approval==="NOT IMPORTED / NOT APPROVED");
 x.gates[0].status="needs-fix";yes(check(x,draft,md,inputs,hashText,canonical).reviewStatus==="BLOCKED");
 x=cp(pending);x.records[0].extra=true;no(()=>check(x,draft,md,inputs,hashText,canonical));
 let t=cp(draft);t.units[0].examples[0].pinyinStandard=t.units[0].examples[0].pinyinStandard.replace("Zhèbiān yǒu","Zhèbiānyǒu");
 yes(baseCheck(t,inputs).integrity==="PASS");no(()=>boundaries(t));
 t=cp(draft);t.units[0].examples[0].pinyinStandard=t.units[0].examples[0].pinyinStandard.replace(",","");no(()=>boundaries(t));
 t=cp(draft);t.units[1].examples[0].pinyinStandard=t.units[1].examples[0].pinyinStandard.replace("?","!");no(()=>boundaries(t));
 t=cp(draft);t.units[0].examples[0].pinyinStandard=t.units[0].examples[0].pinyinStandard.replace(", ",",");no(()=>boundaries(t));
 yes(revisionOf(draft,md,Object.fromEntries(Object.entries(inputs).reverse()),hashText,canonical).revision===ledger.revision);
 return n;
}

test('partial review pins, coverage, stale evidence and Pinyin boundaries',()=>equal(reviewCases(ledger,draft,md,inputs,hash,canonicalJson,validatePartialReview,computePartialRevision,validatePinyinBoundaries,validatePartialDraft),27));
test('CLI distinguishes pending review from isolation and rejects unsupported actions',()=>{
 const path=fileURLToPath(new URL('../scripts/check-hsk1-grammar-partial-review.mjs',import.meta.url));
 const expected=validatePartialReview(ledger,draft,md,inputs,hash,canonicalJson);
 let r=spawnSync(process.execPath,[path],{encoding:'utf8'});equal(r.status,expected.reviewStatus==='BLOCKED'?1:0);equal(JSON.parse(r.stdout).approval,'NOT IMPORTED / NOT APPROVED');
 r=spawnSync(process.execPath,[path,'--check-isolation'],{encoding:'utf8'});equal(r.status,0);equal(JSON.parse(r.stdout).reviewStatus,expected.reviewStatus);equal(JSON.parse(r.stdout).sourceCheck,'NOT_RUN');
 r=spawnSync(process.execPath,[path,'--apply'],{encoding:'utf8'});equal(r.status,2);
});
