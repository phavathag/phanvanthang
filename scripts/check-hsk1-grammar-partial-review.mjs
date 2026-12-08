// Read-only editorial ledger and Pinyin boundary QA. Never imports or approves.
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
import {canonicalJson} from './check-hsk1-grammar-review.mjs';
import {readInputs,validatePartialDraft} from './check-hsk1-grammar-partial.mjs';

export function validatePinyinBoundaries(draft){
 const punctuation={"，":",","。":".","！":"!","？":"?"};
 const norm=s=>s.normalize("NFC").toLowerCase().replace(/[,.!?]/g," ").replace(/\s+/gu," ").trim();
 let examples=0;
 for(const u of draft.units)for(const e of u.examples){
  const p=e.pinyinStandard;
  if(!/^[\p{Script=Latin}\p{M}’' ,.?!]+$/u.test(p)||norm(p)!==norm(e.tokens.map(t=>t.pinyin).join(" "))||(e.hanzi.match(/[，。！？]/gu)??[]).map(c=>punctuation[c]).join("")!==(p.match(/[,.!?]/gu)??[]).join("")||/[,.!?][,.!?]/u.test(p)||/[,.!?](?=\p{L})/u.test(p))throw Error("Pinyin token boundary or punctuation mismatch");
  examples++;
 }
 return examples;
}

export function computePartialRevision(draft,lessonMd,inputs,hashText,canonical){
 const keys=["reverse","crosswalk","batch01","batch02","production","catalog"];
 if(typeof lessonMd!=="string"||!lessonMd.length||Object.keys(inputs).sort().join("|")!==[...keys].sort().join("|"))throw Error("Invalid partial review inputs");
 const pins={draft:hashText(canonical(draft)),lessonMarkdown:hashText(lessonMd)};
 for(const k of keys)pins[k]=hashText(canonical(inputs[k]));
 if(!Object.values(pins).every(h=>typeof h==="string"&&/^[a-f0-9]{64}$/.test(h)))throw Error("Invalid revision pin");
 return {pins,revision:hashText(canonical(pins))};
}

export function partialReviewRecords(draft){
 const records=draft.units.flatMap(u=>[{id:u.id,kind:"unit"},...u.examples.map(e=>({id:e.id,kind:"example"})),...u.questions.map(q=>({id:q.id,kind:"question"}))]);
 if(records.length!==33||new Set(records.map(r=>r.id)).size!==33)throw Error("Unexpected partial coverage");
 return records;
}

export function validatePartialReview(ledger,draft,lessonMd,inputs,hashText,canonical){
 const req=ok=>{if(!ok)throw Error("Invalid or stale partial review ledger")};
 const exact=(x,k)=>x!==null&&typeof x==="object"&&!Array.isArray(x)&&Object.keys(x).sort().join("|")===[...k].sort().join("|");
 const rev=computePartialRevision(draft,lessonMd,inputs,hashText,canonical);
 req(exact(ledger,["format","releaseState","pins","revision","records","gates"])&&ledger.format==="pvt-hsk1-partial-review-v1"&&ledger.releaseState==="draft-not-approved"&&draft.status==="draft-not-approved"&&canonical(ledger.pins)===canonical(rev.pins)&&ledger.revision===rev.revision);
 const records=partialReviewRecords(draft),gates=["syllabus-provenance","rights","audio","device-qa","owner"],totals={pending:0,"needs-fix":0,recorded:0},seen=new Set();
 req(Array.isArray(ledger.records)&&ledger.records.length===records.length&&Array.isArray(ledger.gates)&&ledger.gates.length===gates.length);
 function check(r,id,kind){
  req(exact(r,kind?["id","kind","status","evidence","revision"]:["id","status","evidence","revision"])&&r.id===id&&!seen.has(id)&&(!kind||r.kind===kind)&&Object.prototype.hasOwnProperty.call(totals,r.status)&&Array.isArray(r.evidence)&&r.evidence.length<=10);seen.add(id);
  if(r.status==="pending")req(r.evidence.length===0&&r.revision===null);
  else req(r.revision===rev.revision&&r.evidence.length>0&&r.evidence.every(x=>typeof x==="string"&&x.trim()===x&&x.length>=8&&x.length<=500&&!/[\u0000-\u001f\u007f]/u.test(x))&&new Set(r.evidence).size===r.evidence.length);
  totals[r.status]++;
 }
 records.forEach((r,i)=>check(ledger.records[i],r.id,r.kind));gates.forEach((id,i)=>check(ledger.gates[i],id,null));
 return {integrity:"PASS",sourceCheck:"NOT_RUN",records:33,gates:5,...totals,pinyinBoundaries:validatePinyinBoundaries(draft),reviewStatus:totals.pending+totals["needs-fix"]?"BLOCKED":"RECORDS COMPLETE / NOT APPROVAL",approval:"NOT IMPORTED / NOT APPROVED"};
}

if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 try{
  const args=process.argv.slice(2);
  if(!(args.length===0||(args.length===1&&args[0]==='--check-isolation')))throw Error('Invalid arguments');
  const readText=p=>new TextDecoder('utf-8',{fatal:true}).decode(readFileSync(new URL('../'+p,import.meta.url)));
  const read=p=>JSON.parse(readText(p));
  const draft=read('docs/HSK1_GRAMMAR_PARTIAL_BATCH_01.json'),md=readText('docs/HSK1_GRAMMAR_PARTIAL_BATCH_01.md'),inputs=readInputs(read);
  const ledger=read('docs/HSK1_GRAMMAR_PARTIAL_BATCH_01.review.json'),hash=s=>createHash('sha256').update(s,'utf8').digest('hex');
  validatePartialDraft(draft,inputs);
  const report=validatePartialReview(ledger,draft,md,inputs,hash,canonicalJson);
  console.log(JSON.stringify(report,null,2));
  if(!args.length&&report.reviewStatus==='BLOCKED')process.exitCode=1;
 }catch{
  console.error('INVALID OR STALE HSK1 PARTIAL REVIEW / NOT IMPORTED / NOT APPROVED');
  process.exitCode=2;
 }
}
