import {test} from 'node:test';
import {equal} from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {readBundle,buildRehearsal,checkSnapshot,assertDraftDelta,validateExistingAndCandidate} from '../scripts/check-hsk1-migration-rehearsal.mjs';
const read=p=>new TextDecoder('utf-8',{fatal:true}).decode(readFileSync(new URL('../'+p,import.meta.url)));
const b=readBundle(read),snapshot=JSON.parse(read('docs/HSK1_VOCAB_MIGRATION_REHEARSAL.json')),hash=s=>createHash('sha256').update(s,'utf8').digest('hex');

function clone(x){return JSON.parse(JSON.stringify(x))}

function canonicalJson(value){if(value===null||typeof value!=="object")return JSON.stringify(value);if(Array.isArray(value))return "["+value.map(canonicalJson).join(",")+"]";return "{"+Object.keys(value).sort().map(k=>JSON.stringify(k)+":"+canonicalJson(value[k])).join(",")+"}"}

function cases(b,hash){
 let n=0;const ok=v=>{if(!v)throw Error("Migration assertion "+n);n++},bad=f=>{let x=false;try{f()}catch{ x=true }ok(x)};
 const initial=canonicalJson(b),r=buildRehearsal(b,hash),{report,candidate}=r;
 ok(report.numberCorrections.length===35&&report.tokenPlans.reduce((s,p)=>s+p.changes.length,0)===17&&report.tokenPlans.reduce((s,p)=>s+p.affectedSamples,0)===16);
 ok(report.ledgerResets.reduce((s,p)=>s+p.pendingAfter,0)===111&&report.mode==="IN_MEMORY_ONLY"&&report.migrationStatus==="BLOCKED"&&report.approval==="NOT IMPORTED / NOT APPROVED");
 ok(canonicalJson(b)===initial&&candidate.crosswalk.exceptions.length===0&&candidate.crosswalk.status==="public-visual-candidate-not-approved");
 ok(candidate.crosswalk.review.posBlank.length===6&&candidate.crosswalk.review.posDifference.length===3&&candidate.crosswalk.review.pinyin[0]===218);
 ok(candidate.production.parentRevision===candidate.gapLedger.revision&&candidate.productionLedger.pins.parentRevision===candidate.gapLedger.revision&&candidate.vocabLedger.prerequisite_draft_sha256===b.vocabLedger.prerequisite_draft_sha256);
 ok(candidate.vocabDoc.includes("| 明天 | 129 | 129 | 80 / 83 |")&&candidate.vocabDoc.includes("明年 số mục 128")&&candidate.vocabLedger.draft_sha256===hash(candidate.vocabDoc));
 ok(checkSnapshot(report,b,hash).report.integrity==="PASS");
 let x=clone(b);x.legacy.exceptions.pop();bad(()=>buildRehearsal(x,hash));
 x=clone(b);x.visual.source.projectBytesMatch="VERIFIED";bad(()=>buildRehearsal(x,hash));
 x=clone(b);x.full.posBlanks.pop();bad(()=>buildRehearsal(x,hash));
 x=clone(b);x.gapLedger.revision="f".repeat(64);bad(()=>buildRehearsal(x,hash));
 x=clone(b);x.productionLedger.pins.draftSha256="f".repeat(64);bad(()=>buildRehearsal(x,hash));
 x=clone(b);x.vocabDoc+="\nchanged";bad(()=>buildRehearsal(x,hash));
 x=clone(b);x.catalogText+=" ";bad(()=>buildRehearsal(x,hash));
 x=clone(b);x.gapLedger.records[0].evidence=["old evidence"];bad(()=>buildRehearsal(x,hash));
 x=clone(b);x.batch01.units[0].examples[0].tokens[0].officialNumber=999;bad(()=>buildRehearsal(x,hash));
 x=clone(b);x.batch01.units[0].examples[0].tokens[3].officialNumber=1;bad(()=>buildRehearsal(x,hash));
 x=clone(candidate.batch01);x.units[0].id+="changed";bad(()=>assertDraftDelta(b.batch01,x,report.tokenPlans[0]));
 x=clone(candidate.batch01);x.units[0].questions[0].correctIndex=2;bad(()=>assertDraftDelta(b.batch01,x,report.tokenPlans[0]));
 x=clone(candidate.batch01);x.units[0].examples[0].tokens[0].hanzi="甲";bad(()=>assertDraftDelta(b.batch01,x,report.tokenPlans[0]));
 x=clone(candidate.batch02);x.units[0].examples[0].pinyinStandard="changed";bad(()=>assertDraftDelta(b.batch02,x,report.tokenPlans[1]));
 x=clone(candidate.production);x.parentRevision=report.parentRevision.from;bad(()=>assertDraftDelta(b.production,x,report.tokenPlans[2],report.parentRevision));
 x=clone(candidate.production);x.tasks[0].samples[0].tokens[3].referenceId=1;bad(()=>assertDraftDelta(b.production,x,report.tokenPlans[2],report.parentRevision));
 x=clone(report);x.tokenPlans[0].changes.pop();bad(()=>checkSnapshot(x,b,hash));
 x=clone(report);x.approval="APPROVED";bad(()=>checkSnapshot(x,b,hash));
 x=clone(report);x.inputPins.catalog="f".repeat(64);bad(()=>checkSnapshot(x,b,hash));
 x=clone(b);Object.assign(x.gapLedger.records[0],{status:"recorded",evidence:["synthetic evidence"],revision:x.gapLedger.revision});
 const revised=buildRehearsal(x,hash);
 ok(revised.report.ledgerResets[0].previousNonPending===1&&revised.report.ledgerResets[0].previousEvidenceEntries===1&&revised.candidate.gapLedger.records[0].status==="pending"&&revised.candidate.gapLedger.records[0].evidence.length===0&&revised.candidate.gapLedger.records[0].revision===null&&x.gapLedger.records[0].status==="recorded");
 x.gapLedger.records[0].revision="f".repeat(64);bad(()=>buildRehearsal(x,hash));
 x=clone(b);x.vocabDoc=x.vocabDoc.replace("| 明天 | 129 | 130 |","| 明天 | 129 | 129 |");x.vocabLedger.draft_sha256=hash(x.vocabDoc);bad(()=>buildRehearsal(x,hash));
 ok(canonicalJson(b)===initial);
 return n;
}

test('read-only migration whitelist, stale pins, reset evidence and preservation',()=>equal(cases(b,hash),30));
test('snapshot and existing validators accept in-memory candidates only',()=>equal(validateExistingAndCandidate(b,checkSnapshot(snapshot,b,hash),hash),true));
test('CLI never applies a migration and defaults to blocked',()=>{
 const path=fileURLToPath(new URL('../scripts/check-hsk1-migration-rehearsal.mjs',import.meta.url));
 const before=JSON.stringify(b);
 let r=spawnSync(process.execPath,[path],{encoding:'utf8'});equal(r.status,1);equal(JSON.parse(r.stdout).migrationStatus,'BLOCKED');
 r=spawnSync(process.execPath,[path,'--check-isolation'],{encoding:'utf8'});equal(r.status,0);equal(JSON.parse(r.stdout).sourceCheck,'NOT_RUN');equal(JSON.parse(r.stdout).approval,'NOT IMPORTED / NOT APPROVED');
 r=spawnSync(process.execPath,[path,'--apply'],{encoding:'utf8'});equal(r.status,2);equal(JSON.stringify(readBundle(read)),before);
});
