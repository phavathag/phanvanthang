// Read-only draft QA. The disputed official ordinal is deliberately absent.
import {readFileSync,statSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
import {referenceProjection} from './check-hsk1-crosswalk.mjs';

export function validatePartialDraft(draft,inputs){
 const req=ok=>{if(!ok)throw Error("Invalid or stale HSK1 partial draft")};
 const exact=(x,k)=>x!==null&&typeof x==="object"&&!Array.isArray(x)&&Object.keys(x).sort().join("|")===[...k].sort().join("|");
 const str=x=>typeof x==="string"&&x.trim().length>0&&x.length<=2000&&x===x.normalize("NFC");
 const clean=s=>s.normalize("NFC").replace(/[\p{P}\s]/gu,""),norm=s=>clean(s).toLowerCase();
 const {reverse,crosswalk,batch01,batch02,production,catalog}=inputs;
 req(exact(draft,["format","batch","status","ordinalPolicy","source","units"])&&draft.format==="pvt-hsk1-grammar-partial-batch-v1"&&draft.batch==="01"&&draft.status==="draft-not-approved"&&draft.ordinalPolicy==="reference-id-only");
 const src=draft.source;
 req(exact(src,["pdfPage","grammarReferenceSha256","referenceProjectionSha256"])&&src.pdfPage===386&&/^[a-f0-9]{64}$/.test(src.grammarReferenceSha256)&&/^[a-f0-9]{64}$/.test(src.referenceProjectionSha256)&&reverse.format==="pvt-hsk1-reverse-grammar-v1"&&reverse.status==="text-plan-not-approved"&&src.grammarReferenceSha256===reverse.source.referenceSha256&&src.referenceProjectionSha256===crosswalk.source.referenceProjectionSha256);
 const expected=[["R1-386-03",["这边","那边","外边"],2],["R1-386-07",["哪些"],2],["R1-386-08",["她们","它","它们","大家"],4],["R1-386-09",["这个","那个","有的","有些"],3],["R1-386-11",["家","件","只"],3]];
 req(reverse.items.filter(r=>r.state==="partial").length===35&&expected.every(([id])=>reverse.items.filter(x=>x.id===id&&x.page===386&&x.state==="partial"&&Array.isArray(x.refs)&&x.refs.length>0).length===1));
 const ids=new Set(),examples=new Set(),wordIds=new Map(),hanziIds=new Map(),used=new Set(),keys=[0,0,0];
 function add(id){req(str(id)&&!ids.has(id));ids.add(id)}
 function remember(t){req(Number.isInteger(t.referenceId)&&t.referenceId>=1&&t.referenceId<=300&&str(t.hanzi)&&str(t.pinyin)&&(!wordIds.has(t.referenceId)||wordIds.get(t.referenceId)===t.hanzi+"|"+t.pinyin)&&(!hanziIds.has(t.hanzi)||hanziIds.get(t.hanzi)===t.referenceId));wordIds.set(t.referenceId,t.hanzi+"|"+t.pinyin);hanziIds.set(t.hanzi,t.referenceId)}
 for(const l of catalog.lessons){add(l.id);for(const x of [...l.words,...l.questions])add(x.id)}
 for(const batch of [batch01,batch02,production]){
  req(batch.status==="draft-not-approved");
  for(const u of batch.units??batch.tasks){
   add(u.id);for(const e of u.examples??u.samples){add(e.id);req(!examples.has(clean(e.hanzi)));examples.add(clean(e.hanzi));for(const t of e.tokens)if(!t.grammarOnly)remember(t)}
   for(const q of u.questions??[])add(q.id);
  }
 }
 req(Array.isArray(draft.units)&&draft.units.length===5);
 let exampleCount=0,questionCount=0,tokens=0;
 for(const [i,u] of draft.units.entries()){
  const id="hsk1-grammar-partial-"+String(i+1).padStart(2,"0"),[reverseId,targets,count]=expected[i];
  req(exact(u,["id","reverseId","status","title","focus","targets","goal","pattern","explanation","pitfall","remaining","examples","questions"])&&u.id===id&&u.reverseId===reverseId&&u.status==="draft"&&JSON.stringify(u.targets)===JSON.stringify(targets)&&["title","focus","goal","pattern","explanation","pitfall","remaining"].every(k=>str(u[k])));
  add(id);req(Array.isArray(u.examples)&&u.examples.length===count&&Array.isArray(u.questions)&&u.questions.length===count);const hit=new Set();
  for(const [j,e] of u.examples.entries()){
   req(exact(e,["id","hanzi","pinyinStandard","meaningVi","analysisVi","tokens"])&&e.id===id+"-ex-"+(j+1)&&["hanzi","pinyinStandard","meaningVi","analysisVi"].every(k=>str(e[k]))&&/^\p{Script=Han}+$/u.test(clean(e.hanzi))&&Array.isArray(e.tokens)&&e.tokens.length>=2&&e.tokens.length<=20);
   add(e.id);req(!examples.has(clean(e.hanzi)));examples.add(clean(e.hanzi));exampleCount++;
   for(const t of e.tokens){
    req(exact(t,["hanzi","referenceId","pinyin"])&&/^\p{Script=Han}+$/u.test(t.hanzi)&&/^[\p{Script=Latin}\p{M}’'\s]+$/u.test(t.pinyin));remember(t);used.add(t.referenceId);tokens++;if(targets.includes(t.hanzi))hit.add(t.hanzi);
   }
   req(e.tokens.some(t=>targets.includes(t.hanzi))&&clean(e.hanzi)===e.tokens.map(t=>t.hanzi).join("")&&norm(e.pinyinStandard)===norm(e.tokens.map(t=>t.pinyin).join(" ")));
   const q=u.questions[j];req(exact(q,["id","exampleId","promptVi","optionsVi","correctIndex","explanationVi"])&&q.id===id+"-q-"+(j+1)&&q.exampleId===e.id&&str(q.promptVi)&&str(q.explanationVi)&&Array.isArray(q.optionsVi)&&q.optionsVi.length===3&&q.optionsVi.every(str)&&new Set(q.optionsVi.map(x=>x.trim().toLowerCase())).size===3&&Number.isInteger(q.correctIndex)&&q.correctIndex>=0&&q.correctIndex<3);
   add(q.id);keys[q.correctIndex]++;questionCount++;
  }
  req(targets.every(t=>hit.has(t)));
 }
 req(exampleCount===14&&questionCount===14&&Math.max(...keys)-Math.min(...keys)<=1);
 return {integrity:"PASS",sourceCheck:"NOT_RUN",ordinalPolicy:"reference-id-only",partialUnitsDrafted:5,remainingPartialUnits:30,examples:exampleCount,questions:questionCount,tokens,distinctReferenceIds:used.size,keyPositions:keys,reviewStatus:"PENDING",approval:"NOT IMPORTED / NOT APPROVED"};
}

export function verifyPartialReference(draft,reference,hashText,project){
 const rows=project(reference);if(hashText(JSON.stringify(rows))!==draft.source.referenceProjectionSha256)throw Error("Stale reference");
 for(const u of draft.units)for(const e of u.examples)for(const t of e.tokens){
  const r=rows[t.referenceId-1];if(!r||r[0]!==t.referenceId||r[1].normalize("NFC")!==t.hanzi||!r[2].normalize("NFC").split("/").includes(t.pinyin))throw Error("Reference token mismatch");
 }
 return "PINNED_REFERENCE_TOKENS_MATCH";
}

export function readInputs(read){return {reverse:read('docs/HSK1_GRAMMAR_REVERSE.json'),crosswalk:read('docs/HSK1_VOCAB_CROSSWALK.json'),batch01:read('docs/HSK1_GRAMMAR_GAP_BATCH_01.json'),batch02:read('docs/HSK1_GRAMMAR_GAP_BATCH_02.json'),production:read('docs/HSK1_GRAMMAR_PRODUCTION.json'),catalog:read('content/foundation.json')}}

if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 try{
  const args=process.argv.slice(2);
  if(!(args.length===0||(args.length===2&&args[0]==='--reference')))throw Error('Invalid args');
  const read=p=>JSON.parse(readFileSync(new URL('../'+p,import.meta.url),'utf8'));
  const draft=read('docs/HSK1_GRAMMAR_PARTIAL_BATCH_01.json'),inputs=readInputs(read);
  const report=validatePartialDraft(draft,inputs);
  if(args.length){
   const stat=statSync(args[1]);if(!stat.isFile()||stat.size>8000000)throw Error('Invalid reference');
   const bytes=readFileSync(args[1]);if(bytes.length>8000000)throw Error('Invalid reference');
   report.sourceCheck=verifyPartialReference(draft,JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes)),s=>createHash('sha256').update(s,'utf8').digest('hex'),referenceProjection);
  }
  console.log(JSON.stringify(report,null,2));
 }catch{
  console.error('INVALID OR STALE HSK1 PARTIAL DRAFT / NOT IMPORTED / NOT APPROVED');
  process.exitCode=2;
 }
}
