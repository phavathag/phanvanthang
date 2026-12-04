// Read-only partial02 editorial ledger and Markdown mirror. Never imports or approves.
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
import {canonicalJson} from './check-hsk1-grammar-review.mjs';
import {readInputs,validatePartialDraft} from './check-hsk1-grammar-partial.mjs';

import {validatePinyinBoundaries,computePartialRevision} from './check-hsk1-grammar-partial-review.mjs';
import {validatePartial02} from './check-hsk1-grammar-partial02.mjs';

export function lessonLines(draft){
 const lines=[];
 for(const u of draft.units){
  lines.push('### '+u.id+' — '+u.title+' ('+u.reverseId+')','**Mục tiêu:** '+u.goal,'**Mẫu:** '+u.pattern,u.explanation,'**Lưu ý:** '+u.pitfall,'**Phần còn thiếu:** '+u.remaining);
  for(const [i,e] of u.examples.entries()){
   const q=u.questions[i];
   lines.push('**Ví dụ '+(i+1)+':** '+e.hanzi+' — '+e.pinyinStandard+' — '+e.meaningVi,e.analysisVi+(e.split?' (Span token 4–6: 看 + 了 + 病.)':''),q.promptVi,...q.optionsVi.map((v,j)=>'- '+'ABC'[j]+'. '+v),'Đáp án dự kiến: '+'ABC'[q.correctIndex]+'. '+q.explanationVi);
  }
 }
 return lines;
}
export function validatePartial02Markdown(draft,md){
 const body=md.split('\n## Bài giảng dự thảo\n');
 if(body.length!==2)throw Error('Missing lesson section');
 const end=body[1].split('\n## Rà soát biên tập\n');
 if(end.length!==2)throw Error('Missing editorial section');
 const lines=end[0].split('\n').map(x=>x.trimEnd()).filter(Boolean);
 if(JSON.stringify(lines)!==JSON.stringify(lessonLines(draft)))throw Error('Lesson Markdown differs from draft');
 return draft.units.reduce((n,u)=>n+u.examples.length,0);
}

export function computePartial02Revision(draft,md,inputs,prior,hashText,canonical){
 const {pins}=computePartialRevision(draft,md,inputs,hashText,canonical);
 pins.priorPartial=hashText(canonical(prior));
 if(!/^[a-f0-9]{64}$/.test(pins.priorPartial))throw Error('Invalid prior pin');
 return {pins,revision:hashText(canonical(pins))};
}

export function partial02ReviewRecords(draft){
 const records=draft.units.flatMap(u=>[{id:u.id,kind:"unit"},...u.examples.map(e=>({id:e.id,kind:"example"})),...u.questions.map(q=>({id:q.id,kind:"question"}))]);
 if(records.length!==45||new Set(records.map(r=>r.id)).size!==45)throw Error("Unexpected partial coverage");
 return records;
}

export function validatePartial02Review(ledger,draft,lessonMd,inputs,prior,hashText,canonical){
 const req=ok=>{if(!ok)throw Error("Invalid or stale partial review ledger")};
 const exact=(x,k)=>x!==null&&typeof x==="object"&&!Array.isArray(x)&&Object.keys(x).sort().join("|")===[...k].sort().join("|");
 const base=validatePartial02(draft,inputs,prior,validatePartialDraft,validatePinyinBoundaries);
 const mirror=validatePartial02Markdown(draft,lessonMd);
 const rev=computePartial02Revision(draft,lessonMd,inputs,prior,hashText,canonical);
 req(exact(ledger,["format","releaseState","pins","revision","records","gates"])&&ledger.format==="pvt-hsk1-partial02-review-v1"&&ledger.releaseState==="draft-not-approved"&&draft.status==="draft-not-approved"&&canonical(ledger.pins)===canonical(rev.pins)&&ledger.revision===rev.revision);
 const records=partial02ReviewRecords(draft),gates=["syllabus-provenance","rights","audio","device-qa","owner"],totals={pending:0,"needs-fix":0,recorded:0},seen=new Set();
 req(Array.isArray(ledger.records)&&ledger.records.length===records.length&&Array.isArray(ledger.gates)&&ledger.gates.length===gates.length);
 function check(r,id,kind){
  req(exact(r,kind?["id","kind","status","evidence","revision"]:["id","status","evidence","revision"])&&r.id===id&&!seen.has(id)&&(!kind||r.kind===kind)&&Object.prototype.hasOwnProperty.call(totals,r.status)&&Array.isArray(r.evidence)&&r.evidence.length<=10);seen.add(id);
  if(r.status==="pending")req(r.evidence.length===0&&r.revision===null);
  else req(r.revision===rev.revision&&r.evidence.length>0&&r.evidence.every(x=>typeof x==="string"&&x.trim()===x&&x.length>=8&&x.length<=500&&!/[\u0000-\u001f\u007f]/u.test(x))&&new Set(r.evidence).size===r.evidence.length);
  totals[r.status]++;
 }
 records.forEach((r,i)=>check(ledger.records[i],r.id,r.kind));gates.forEach((id,i)=>check(ledger.gates[i],id,null));
 return {integrity:"PASS",sourceCheck:"NOT_RUN",records:45,gates:5,...totals,pinyinBoundaries:base.pinyinBoundaries,markdownExamples:mirror,reviewStatus:totals.pending+totals["needs-fix"]?"BLOCKED":"RECORDS COMPLETE / NOT APPROVAL",approval:"NOT IMPORTED / NOT APPROVED"};
}

if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 try{
  const args=process.argv.slice(2);
  if(!(args.length===0||(args.length===1&&args[0]==='--check-isolation')))throw Error('Invalid arguments');
  const readText=p=>new TextDecoder('utf-8',{fatal:true}).decode(readFileSync(new URL('../'+p,import.meta.url)));
  const read=p=>JSON.parse(readText(p));
  const draft=read('docs/HSK1_GRAMMAR_PARTIAL_BATCH_02.json'),md=readText('docs/HSK1_GRAMMAR_PARTIAL_BATCH_02.md'),inputs=readInputs(read),prior=read('docs/HSK1_GRAMMAR_PARTIAL_BATCH_01.json');
  const ledger=read('docs/HSK1_GRAMMAR_PARTIAL_BATCH_02.review.json'),hash=s=>createHash('sha256').update(s,'utf8').digest('hex');
  const report=validatePartial02Review(ledger,draft,md,inputs,prior,hash,canonicalJson);
  console.log(JSON.stringify(report,null,2));
  if(!args.length&&report.reviewStatus==='BLOCKED')process.exitCode=1;
 }catch{
  console.error('INVALID OR STALE HSK1 PARTIAL02 REVIEW / NOT IMPORTED / NOT APPROVED');
  process.exitCode=2;
 }
}
