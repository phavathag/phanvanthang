// Read-only partial05 editorial ledger. Never imports or approves.
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
import {canonicalJson} from './check-hsk1-grammar-review.mjs';
import {readInputs} from './check-hsk1-grammar-partial.mjs';


import {computePartial04Revision} from './check-hsk1-grammar-partial04-review.mjs';
import {validatePartial05,validatePartial05Markdown} from './check-hsk1-grammar-partial05.mjs';

export function computePartial05Revision(draft,md,inputs,prior,prior02,prior03,prior04,hashText,canonical){
 const {pins}=computePartial04Revision(draft,md,inputs,prior,prior02,prior03,hashText,canonical);
 pins.priorPartial04=hashText(canonical(prior04));
 if(!/^[a-f0-9]{64}$/.test(pins.priorPartial04))throw Error('Invalid prior04 pin');
 return {pins,revision:hashText(canonical(pins))};
}

export function partial05ReviewRecords(draft){
 const records=draft.units.flatMap(u=>[{id:u.id,kind:"unit"},...u.examples.map(e=>({id:e.id,kind:"example"})),...u.questions.map(q=>({id:q.id,kind:"question"}))]);
 if(records.length!==41||new Set(records.map(r=>r.id)).size!==41)throw Error("Unexpected partial coverage");
 return records;
}

export function validatePartial05Review(ledger,draft,lessonMd,inputs,prior,prior02,prior03,prior04,hashText,canonical){
 const req=ok=>{if(!ok)throw Error("Invalid or stale partial review ledger")};
 const exact=(x,k)=>x!==null&&typeof x==="object"&&!Array.isArray(x)&&Object.keys(x).sort().join("|")===[...k].sort().join("|");
 const base=validatePartial05(draft,inputs,prior,prior02,prior03,prior04);
 const mirror=validatePartial05Markdown(draft,lessonMd);
 const rev=computePartial05Revision(draft,lessonMd,inputs,prior,prior02,prior03,prior04,hashText,canonical);
 req(exact(ledger,["format","releaseState","pins","revision","records","gates"])&&ledger.format==="pvt-hsk1-partial05-review-v1"&&ledger.releaseState==="draft-not-approved"&&draft.status==="draft-not-approved"&&canonical(ledger.pins)===canonical(rev.pins)&&ledger.revision===rev.revision);
 const records=partial05ReviewRecords(draft),gates=["syllabus-provenance","rights","audio","device-qa","owner"],totals={pending:0,"needs-fix":0,recorded:0},seen=new Set();
 req(Array.isArray(ledger.records)&&ledger.records.length===records.length&&Array.isArray(ledger.gates)&&ledger.gates.length===gates.length);
 function check(r,id,kind){
  req(exact(r,kind?["id","kind","status","evidence","revision"]:["id","status","evidence","revision"])&&r.id===id&&!seen.has(id)&&(!kind||r.kind===kind)&&Object.prototype.hasOwnProperty.call(totals,r.status)&&Array.isArray(r.evidence)&&r.evidence.length<=10);seen.add(id);
  if(r.status==="pending")req(r.evidence.length===0&&r.revision===null);
  else req(r.revision===rev.revision&&r.evidence.length>0&&r.evidence.every(x=>typeof x==="string"&&x.trim()===x&&x.length>=8&&x.length<=500&&!/[\u0000-\u001f\u007f]/u.test(x))&&new Set(r.evidence).size===r.evidence.length);
  totals[r.status]++;
 }
 records.forEach((r,i)=>check(ledger.records[i],r.id,r.kind));gates.forEach((id,i)=>check(ledger.gates[i],id,null));
 return {integrity:"PASS",sourceCheck:"NOT_RUN",records:41,gates:5,...totals,pinyinBoundaries:base.pinyinBoundaries,componentSpans:base.componentSpans,markdownExamples:mirror,reviewStatus:totals.pending+totals["needs-fix"]?"BLOCKED":"RECORDS COMPLETE / NOT APPROVAL",approval:"NOT IMPORTED / NOT APPROVED"};
}

if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 try{
  const args=process.argv.slice(2);
  if(!(args.length===0||(args.length===1&&args[0]==='--check-isolation')))throw Error('Invalid arguments');
  const readText=p=>new TextDecoder('utf-8',{fatal:true}).decode(readFileSync(new URL('../'+p,import.meta.url)));
  const read=p=>JSON.parse(readText(p));
  const draft=read('docs/HSK1_GRAMMAR_PARTIAL_BATCH_05.json'),md=readText('docs/HSK1_GRAMMAR_PARTIAL_BATCH_05.md'),inputs=readInputs(read),prior=read('docs/HSK1_GRAMMAR_PARTIAL_BATCH_01.json'),prior02=read('docs/HSK1_GRAMMAR_PARTIAL_BATCH_02.json'),prior03=read('docs/HSK1_GRAMMAR_PARTIAL_BATCH_03.json'),prior04=read('docs/HSK1_GRAMMAR_PARTIAL_BATCH_04.json');
  const ledger=read('docs/HSK1_GRAMMAR_PARTIAL_BATCH_05.review.json'),hash=s=>createHash('sha256').update(s,'utf8').digest('hex');
  const report=validatePartial05Review(ledger,draft,md,inputs,prior,prior02,prior03,prior04,hash,canonicalJson);
  console.log(JSON.stringify(report,null,2));
  if(!args.length&&report.reviewStatus==='BLOCKED')process.exitCode=1;
 }catch{
  console.error('INVALID OR STALE HSK1 PARTIAL05 REVIEW / NOT IMPORTED / NOT APPROVED');
  process.exitCode=2;
 }
}
