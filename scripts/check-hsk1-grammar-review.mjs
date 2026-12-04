// Read-only, fail-closed editorial review ledger. Not an importer or an approval mechanism.
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
import {validateGapDraft} from './check-hsk1-grammar-gap-draft.mjs';
import {validateSecondDraft} from './check-hsk1-grammar-gap-batch02.mjs';

export function canonicalJson(value) {
 if(value===null||typeof value!=="object")return JSON.stringify(value);
 if(Array.isArray(value))return "["+value.map(canonicalJson).join(",")+"]";
 return "{"+Object.keys(value).sort().map(k=>JSON.stringify(k)+":"+canonicalJson(value[k])).join(",")+"}";
}

export function computeRevision(inputs,hashText){
 const keys=["batch01","batch02","reverse","crosswalk","catalog"],pins={};
 if(!inputs||Object.keys(inputs).sort().join("|")!==[...keys].sort().join("|"))throw Error("Invalid review input");
 for(const k of keys){pins[k]=hashText(canonicalJson(inputs[k]));if(typeof pins[k]!=="string"||!/^[0-9a-f]{64}$/.test(pins[k]))throw Error("Invalid hash");}
 return {pins,revision:hashText(canonicalJson(pins))};
}

export function expectedRecords(inputs){
 const records=[];
 for(const batch of [inputs.batch01,inputs.batch02]){
  for(const unit of batch.units){
   records.push({id:unit.id,kind:"unit"});
   for(const e of unit.examples)records.push({id:e.id,kind:"example"});
   for(const q of unit.questions)records.push({id:q.id,kind:"question"});
  }
 }
 if(records.length!==45||new Set(records.map(x=>x.id)).size!==45)throw Error("Unexpected draft coverage");
 return records;
}

export function validateReviewLedger(ledger,inputs,hashText){
 const req=ok=>{if(!ok)throw Error("Invalid or stale HSK1 grammar review ledger");};
 const exact=(x,k)=>x!==null&&typeof x==="object"&&!Array.isArray(x)&&Object.keys(x).sort().join("|")===[...k].sort().join("|");
 req(exact(ledger,["format","releaseState","pins","revision","records","gates"])&&ledger.format==="pvt-hsk1-grammar-review-v1"&&ledger.releaseState==="draft-not-approved");
 const fresh=computeRevision(inputs,hashText);
 req(canonicalJson(ledger.pins)===canonicalJson(fresh.pins)&&ledger.revision===fresh.revision);
 const records=expectedRecords(inputs),gates=["rights","audio","device-qa","owner"];
 req(Array.isArray(ledger.records)&&ledger.records.length===records.length&&Array.isArray(ledger.gates)&&ledger.gates.length===gates.length);
 const totals={pending:0,"needs-fix":0,recorded:0};
 const seen=new Set();
 function entry(row,expectedId,kind){
  req(exact(row,kind===null?["id","status","evidence","revision"]:["id","kind","status","evidence","revision"])&&row.id===expectedId&&!seen.has(row.id)&&(kind===null||row.kind===kind)&&Object.prototype.hasOwnProperty.call(totals,row.status)&&Array.isArray(row.evidence)&&row.evidence.length<=10);
  seen.add(row.id);
  if(row.status==="pending")req(row.evidence.length===0&&row.revision===null);
  else req(row.revision===fresh.revision&&row.evidence.length>0&&row.evidence.every(x=>typeof x==="string"&&x.trim()===x&&x.length>=8&&x.length<=500&&!/[\u0000-\u001f\u007f]/u.test(x))&&new Set(row.evidence).size===row.evidence.length);
  totals[row.status]++;
 }
 for(const [i,x] of records.entries())entry(ledger.records[i],x.id,x.kind);
 for(const [i,id] of gates.entries())entry(ledger.gates[i],id,null);
 return {format:ledger.format,integrity:"PASS",recordCount:records.length,gateCount:gates.length,...totals,reviewStatus:totals.pending+totals["needs-fix"]>0?"BLOCKED":"RECORDS COMPLETE / NOT APPROVAL",approval:"NOT IMPORTED / NOT APPROVED"};
}

if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 try{
  const args=process.argv.slice(2);
  if(!(args.length===0||(args.length===1&&args[0]==='--check-isolation')))throw Error('Invalid arguments');
  const read=name=>JSON.parse(readFileSync(new URL('../'+name,import.meta.url),'utf8'));
  const inputs={batch01:read('docs/HSK1_GRAMMAR_GAP_BATCH_01.json'),batch02:read('docs/HSK1_GRAMMAR_GAP_BATCH_02.json'),reverse:read('docs/HSK1_GRAMMAR_REVERSE.json'),crosswalk:read('docs/HSK1_VOCAB_CROSSWALK.json'),catalog:read('content/foundation.json')};
  validateGapDraft(inputs.batch01,inputs.reverse,inputs.crosswalk,inputs.catalog);
  validateSecondDraft(inputs.batch02,inputs.batch01,inputs.reverse,inputs.crosswalk,inputs.catalog);
  const ledger=read('docs/HSK1_GRAMMAR_GAP.review.json');
  const report=validateReviewLedger(ledger,inputs,s=>createHash('sha256').update(s,'utf8').digest('hex'));
  console.log(JSON.stringify(report,null,2));
  if(args.length===0&&report.reviewStatus==='BLOCKED')process.exitCode=1;
 }catch{
  console.error('INVALID OR STALE GRAMMAR REVIEW LEDGER / NOT IMPORTED / NOT APPROVED');
  process.exitCode=2;
 }
}
