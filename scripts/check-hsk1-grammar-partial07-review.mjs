// Read-only partial07 editorial ledger. Never imports or approves.
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
import {canonicalJson} from './check-hsk1-grammar-review.mjs';
import {readInputs} from './check-hsk1-grammar-partial.mjs';
import {computePartial06Revision} from './check-hsk1-grammar-partial06-review.mjs';
import {validatePartial07,validatePartial07Markdown} from './check-hsk1-grammar-partial07.mjs';

export function computePartial07Revision(draft,md,inputs,prior,hashText,canonical){
 if(!Array.isArray(prior)||prior.length!==6)throw Error('Missing prior drafts');
 const {pins}=computePartial06Revision(draft,md,inputs,...prior.slice(0,5),hashText,canonical);
 pins.priorPartial06=hashText(canonical(prior[5]));
 if(!/^[a-f0-9]{64}$/.test(pins.priorPartial06))throw Error('Invalid prior06 pin');
 return {pins,revision:hashText(canonical(pins))};
}
export function partial07ReviewRecords(draft){
 const records=draft.units.flatMap(u=>[{id:u.id,kind:"unit"},...u.examples.map(e=>({id:e.id,kind:"example"})),...u.questions.map(q=>({id:q.id,kind:"question"}))]);
 if(records.length!==41||new Set(records.map(r=>r.id)).size!==41)throw Error("Unexpected partial coverage");
 return records;
}
export function validatePartial07Review(ledger,draft,lessonMd,inputs,prior,hashText,canonical){
 const req=ok=>{if(!ok)throw Error("Invalid or stale partial review ledger")};
 const exact=(x,k)=>x!==null&&typeof x==="object"&&!Array.isArray(x)&&Object.keys(x).sort().join("|")===[...k].sort().join("|");
 req(Array.isArray(prior)&&prior.length===6);
 const base=validatePartial07(draft,inputs,...prior);
 const mirror=validatePartial07Markdown(draft,lessonMd);
 const rev=computePartial07Revision(draft,lessonMd,inputs,prior,hashText,canonical);
 req(exact(ledger,["format","releaseState","pins","revision","records","gates"])&&ledger.format==="pvt-hsk1-partial07-review-v1"&&ledger.releaseState==="draft-not-approved"&&draft.status==="draft-not-approved"&&canonical(ledger.pins)===canonical(rev.pins)&&ledger.revision===rev.revision);
 const records=partial07ReviewRecords(draft),gates=["syllabus-provenance","rights","audio","device-qa","owner"],totals={pending:0,"needs-fix":0,recorded:0},seen=new Set();
 req(Array.isArray(ledger.records)&&ledger.records.length===records.length&&Array.isArray(ledger.gates)&&ledger.gates.length===gates.length);
 function check(r,id,kind){
  req(exact(r,kind?["id","kind","status","evidence","revision"]:["id","status","evidence","revision"])&&r.id===id&&!seen.has(id)&&(!kind||r.kind===kind)&&Object.prototype.hasOwnProperty.call(totals,r.status)&&Array.isArray(r.evidence)&&r.evidence.length<=10);seen.add(id);
  if(r.status==="pending")req(r.evidence.length===0&&r.revision===null);
  else req(r.revision===rev.revision&&r.evidence.length>0&&r.evidence.every(x=>typeof x==="string"&&x.trim()===x&&x.length>=8&&x.length<=500&&!/[\u0000-\u001f\u007f]/u.test(x))&&new Set(r.evidence).size===r.evidence.length);
  totals[r.status]++;
 }
 records.forEach((r,i)=>check(ledger.records[i],r.id,r.kind));gates.forEach((id,i)=>check(ledger.gates[i],id,null));
 return {integrity:"PASS",sourceCheck:"NOT_RUN",records:41,gates:5,...totals,pinyinBoundaries:base.pinyinBoundaries,spans:base.spans,numericChecks:base.numericChecks,markdownExamples:mirror,reviewStatus:totals.pending+totals["needs-fix"]?"BLOCKED":"RECORDS COMPLETE / NOT APPROVAL",approval:"NOT IMPORTED / NOT APPROVED"};
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 try{
  const args=process.argv.slice(2);
  if(!(args.length===0||(args.length===1&&args[0]==='--check-isolation')))throw Error('Invalid arguments');
  const readText=p=>new TextDecoder('utf-8',{fatal:true}).decode(readFileSync(new URL('../'+p,import.meta.url)));
  const read=p=>JSON.parse(readText(p)),draft=read('docs/HSK1_GRAMMAR_PARTIAL_BATCH_07.json'),md=readText('docs/HSK1_GRAMMAR_PARTIAL_BATCH_07.md'),inputs=readInputs(read),prior=Array.from({length:6},(_,i)=>read('docs/HSK1_GRAMMAR_PARTIAL_BATCH_0'+(i+1)+'.json'));
  const ledger=read('docs/HSK1_GRAMMAR_PARTIAL_BATCH_07.review.json'),hash=s=>createHash('sha256').update(s,'utf8').digest('hex');
  const report=validatePartial07Review(ledger,draft,md,inputs,prior,hash,canonicalJson);
  console.log(JSON.stringify(report,null,2));if(!args.length&&report.reviewStatus==='BLOCKED')process.exitCode=1;
 }catch{console.error('INVALID OR STALE HSK1 PARTIAL07 REVIEW / NOT IMPORTED / NOT APPROVED');process.exitCode=2}
}
