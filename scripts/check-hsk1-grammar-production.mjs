// Offline editorial QA only. No scoring, learner data, import or approval.
import {readFileSync,statSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
import {validateGapDraft} from './check-hsk1-grammar-gap-draft.mjs';
import {validateSecondDraft} from './check-hsk1-grammar-gap-batch02.mjs';
import {validateReviewLedger,canonicalJson} from './check-hsk1-grammar-review.mjs';
import {referenceProjection} from './check-hsk1-crosswalk.mjs';

export function validateProductionDraft(draft,inputs,parentRevision){
 const req=ok=>{if(!ok)throw Error("Invalid HSK1 production draft")};
 const exact=(x,k)=>x!==null&&typeof x==="object"&&!Array.isArray(x)&&Object.keys(x).sort().join("|")===[...k].sort().join("|");
 const str=x=>typeof x==="string"&&x.trim().length>0&&x.length<=1500&&x===x.normalize("NFC");
 const hash=x=>typeof x==="string"&&/^[0-9a-f]{64}$/.test(x);
 const clean=s=>s.normalize("NFC").replace(/[\p{P}\s]/gu,""),norm=s=>clean(s).toLowerCase();
 req(exact(draft,["format","status","parentRevision","referenceProjectionSha256","answerPolicy","assessmentPolicy","selfCheckStates","tasks"])&&draft.format==="pvt-hsk1-grammar-production-v1"&&draft.status==="draft-not-approved"&&hash(parentRevision)&&draft.parentRevision===parentRevision&&hash(draft.referenceProjectionSha256)&&draft.referenceProjectionSha256===inputs.crosswalk.source.referenceProjectionSha256&&draft.answerPolicy==="illustrative-not-exhaustive"&&draft.assessmentPolicy==="manual-self-check-only"&&JSON.stringify(draft.selfCheckStates)==='["met","try-again","not-checked"]');
 const units=[...inputs.batch01.units,...inputs.batch02.units],ids=new Set(),examples=new Set(),wordIds=new Map(),hanziIds=new Map(),used=new Set();
 const add=id=>{req(str(id)&&!ids.has(id));ids.add(id)};
 function remember(t){req(!wordIds.has(t.referenceId)||wordIds.get(t.referenceId)===t.hanzi+"|"+t.pinyin);req(!hanziIds.has(t.hanzi)||hanziIds.get(t.hanzi)===t.referenceId);wordIds.set(t.referenceId,t.hanzi+"|"+t.pinyin);hanziIds.set(t.hanzi,t.referenceId)}
 for(const l of inputs.catalog.lessons){add(l.id);for(const item of [...l.words,...l.questions])add(item.id)}
 req(units.length===9);
 for(const [i,u] of units.entries()){req(u.id==="hsk1-grammar-gap-"+String(i+1).padStart(2,"0"));add(u.id);for(const e of u.examples){add(e.id);examples.add(clean(e.hanzi));for(const t of e.tokens)if(!t.grammarOnly)remember(t)}for(const q of u.questions)add(q.id)}
 const map=Array.from({length:300},(_,i)=>i+1),seen=new Set();
 for(const pair of inputs.crosswalk.exceptions){req(Array.isArray(pair)&&pair.length===2&&pair.every(x=>Number.isInteger(x)&&x>=1&&x<=300)&&!seen.has(pair[0]));seen.add(pair[0]);map[pair[0]-1]=pair[1]}
 req(new Set(map).size===300&&Array.isArray(draft.tasks)&&draft.tasks.length===9);
 let sampleCount=0,criteriaCount=0,tokenCount=0,grammarOnly=0,speaking=0,writing=0;
 const modes=["speaking","speaking","speaking","writing","speaking","writing","speaking","writing","writing"];
 for(const [i,t] of draft.tasks.entries()){
  const id="hsk1-grammar-production-"+String(i+1).padStart(2,"0");
  req(exact(t,["id","unitId","mode","promptVi","hintVi","feedbackVi","pronunciationNoteVi","criteria","samples"])&&t.id===id&&t.unitId===units[i].id&&t.mode===modes[i]&&["promptVi","hintVi","feedbackVi"].every(k=>str(t[k]))&&(t.mode==="speaking"?str(t.pronunciationNoteVi):t.pronunciationNoteVi===null));
  add(id);if(t.mode==="speaking")speaking++;else writing++;
  req(Array.isArray(t.criteria)&&t.criteria.length===3&&Array.isArray(t.samples)&&t.samples.length===2);
  for(const [j,c] of t.criteria.entries()){req(exact(c,["id","descriptionVi"])&&c.id===["meaning","target","clarity"][j]&&str(c.descriptionVi));criteriaCount++}
  req(new Set(t.criteria.map(c=>c.descriptionVi)).size===3);
  for(const [j,s] of t.samples.entries()){
   req(exact(s,["id","hanzi","pinyinStandard","meaningVi","analysisVi","tokens"])&&s.id===id+"-sample-"+(j+1)&&["hanzi","pinyinStandard","meaningVi","analysisVi"].every(k=>str(s[k]))&&/^\p{Script=Han}+$/u.test(clean(s.hanzi))&&Array.isArray(s.tokens)&&s.tokens.length>=1&&s.tokens.length<=20);
   add(s.id);req(!examples.has(clean(s.hanzi)));examples.add(clean(s.hanzi));sampleCount++;
   for(const w of s.tokens){
    req(exact(w,["hanzi","referenceId","officialNumber","pinyin","grammarOnly"])&&str(w.hanzi)&&/^\p{Script=Han}+$/u.test(w.hanzi)&&str(w.pinyin)&&/^[\p{Script=Latin}\p{M}’'\s]+$/u.test(w.pinyin)&&typeof w.grammarOnly==="boolean");
    tokenCount++;
    if(w.grammarOnly){req(i===0&&w.hanzi==="杯"&&w.pinyin==="bēi"&&w.referenceId===null&&w.officialNumber===null);grammarOnly++}
    else{req(Number.isInteger(w.referenceId)&&w.referenceId>=1&&w.referenceId<=300&&w.officialNumber===map[w.referenceId-1]);remember(w);used.add(w.referenceId)}
   }
   req(clean(s.hanzi)===s.tokens.map(w=>w.hanzi).join("")&&norm(s.pinyinStandard)===norm(s.tokens.map(w=>w.pinyin).join(" ")));
   const target=["杯","有点儿","和","对","喂",null,null,"是",null][i];
   if(target)req(s.tokens.some(w=>w.hanzi===target));
   if(i===4)req(s.tokens[0].hanzi==="喂");
   if(i===5)req(s.tokens.length>=2&&!/[。！？]$/u.test(s.hanzi));
   if(i===6)req(s.tokens.length===1&&s.hanzi.endsWith("！"));
   if(i===8)req(s.hanzi.split("，").length===2&&s.hanzi.endsWith("。"));
  }
 }
 req(speaking===5&&writing===4&&sampleCount===18&&criteriaCount===27&&grammarOnly===2);
 return {integrity:"PASS",sourceCheck:"NOT_RUN",tasks:9,speaking,writing,samples:sampleCount,criteria:criteriaCount,tokenCount,referenceTokens:tokenCount-grammarOnly,grammarOnly,distinctReferenceIds:used.size,approval:"NOT IMPORTED / NOT APPROVED"};
}

export function verifyProductionReference(draft,reference,crosswalk,hashText,project){
 const rows=project(reference);
 if(hashText(JSON.stringify(rows))!==crosswalk.source.referenceProjectionSha256||draft.referenceProjectionSha256!==crosswalk.source.referenceProjectionSha256)throw Error("Stale vocabulary reference");
 for(const t of draft.tasks)for(const s of t.samples)for(const w of s.tokens){
  if(w.grammarOnly)continue;
  const r=rows[w.referenceId-1];
  if(!r||r[0]!==w.referenceId||r[1].normalize("NFC")!==w.hanzi||!r[2].normalize("NFC").split("/").includes(w.pinyin))throw Error("Reference token mismatch");
 }
 return "PINNED_REFERENCE_TOKENS_MATCH";
}

export function productionRevision(draft,hashText,canonical){
 const pins={parentRevision:draft.parentRevision,draftSha256:hashText(canonical(draft))};
 return {pins,revision:hashText(canonical(pins))};
}

export function productionRecords(draft){
 return draft.tasks.flatMap(t=>[{id:t.id,kind:"task"},...t.samples.map(s=>({id:s.id,kind:"sample"}))]);
}

export function validateProductionReview(ledger,draft,parentReport,hashText,canonical){
 const req=ok=>{if(!ok)throw Error("Invalid or stale production review ledger")};
 const exact=(x,k)=>x!==null&&typeof x==="object"&&!Array.isArray(x)&&Object.keys(x).sort().join("|")===[...k].sort().join("|");
 const fresh=productionRevision(draft,hashText,canonical);
 req(exact(ledger,["format","status","pins","revision","records","gates"])&&ledger.format==="pvt-hsk1-production-review-v1"&&ledger.status==="draft-not-approved"&&canonical(ledger.pins)===canonical(fresh.pins)&&ledger.revision===fresh.revision);
 req(parentReport?.approval==="NOT IMPORTED / NOT APPROVED"&&["BLOCKED","RECORDS COMPLETE / NOT APPROVAL"].includes(parentReport.reviewStatus));
 const records=productionRecords(draft),gates=["rights","audio","device-qa","owner"];
 req(records.length===27&&Array.isArray(ledger.records)&&ledger.records.length===27&&Array.isArray(ledger.gates)&&ledger.gates.length===4);
 const totals={pending:0,"needs-fix":0,recorded:0},ids=new Set();
 function check(r,id,kind){req(exact(r,kind?["id","kind","status","evidence","revision"]:["id","status","evidence","revision"])&&r.id===id&&!ids.has(id)&&(!kind||r.kind===kind)&&Object.prototype.hasOwnProperty.call(totals,r.status)&&Array.isArray(r.evidence)&&r.evidence.length<=10);ids.add(id);
  if(r.status==="pending")req(r.evidence.length===0&&r.revision===null);
  else req(r.revision===fresh.revision&&r.evidence.length>0&&r.evidence.every(x=>typeof x==="string"&&x.trim()===x&&x.length>=8&&x.length<=500&&!/[\u0000-\u001f\u007f]/u.test(x))&&new Set(r.evidence).size===r.evidence.length);
  totals[r.status]++;
 }
 records.forEach((r,i)=>check(ledger.records[i],r.id,r.kind));gates.forEach((id,i)=>check(ledger.gates[i],id,null));
 return {records:27,gates:4,...totals,parentReviewStatus:parentReport.reviewStatus,reviewStatus:parentReport.reviewStatus==="BLOCKED"||totals.pending+totals["needs-fix"]>0?"BLOCKED":"RECORDS COMPLETE / NOT APPROVAL",approval:"NOT IMPORTED / NOT APPROVED"};
}

if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 try{
  const args=process.argv.slice(2),isolation=args[0]==='--check-isolation',rest=isolation?args.slice(1):args;
  if(!(rest.length===0||(rest.length===2&&rest[0]==='--reference')))throw Error('Invalid arguments');
  const read=name=>JSON.parse(readFileSync(new URL('../'+name,import.meta.url),'utf8'));
  const inputs={batch01:read('docs/HSK1_GRAMMAR_GAP_BATCH_01.json'),batch02:read('docs/HSK1_GRAMMAR_GAP_BATCH_02.json'),reverse:read('docs/HSK1_GRAMMAR_REVERSE.json'),crosswalk:read('docs/HSK1_VOCAB_CROSSWALK.json'),catalog:read('content/foundation.json')};
  const parent=read('docs/HSK1_GRAMMAR_GAP.review.json'),draft=read('docs/HSK1_GRAMMAR_PRODUCTION.json'),ledger=read('docs/HSK1_GRAMMAR_PRODUCTION.review.json');
  const hash=s=>createHash('sha256').update(s,'utf8').digest('hex');
  validateGapDraft(inputs.batch01,inputs.reverse,inputs.crosswalk,inputs.catalog);
  validateSecondDraft(inputs.batch02,inputs.batch01,inputs.reverse,inputs.crosswalk,inputs.catalog);
  const parentReport=validateReviewLedger(parent,inputs,hash);
  const report=validateProductionDraft(draft,inputs,parent.revision);
  if(rest.length){
   const stat=statSync(rest[1]);if(!stat.isFile()||stat.size>8000000)throw Error('Invalid reference');
   const bytes=readFileSync(rest[1]);if(bytes.length>8000000)throw Error('Invalid reference');
   report.sourceCheck=verifyProductionReference(draft,JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes)),inputs.crosswalk,hash,referenceProjection);
  }
  const review=validateProductionReview(ledger,draft,parentReport,hash,canonicalJson);
  console.log(JSON.stringify({...report,...review},null,2));
  if(!isolation&&review.reviewStatus==='BLOCKED')process.exitCode=1;
 }catch{
  console.error('INVALID OR STALE HSK1 PRODUCTION DRAFT / NOT IMPORTED / NOT APPROVED');
  process.exitCode=2;
 }
}
