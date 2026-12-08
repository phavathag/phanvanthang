// Read-only partial02 draft QA. No disputed official ordinal or learner ID.
import {readFileSync,statSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
import {referenceProjection} from './check-hsk1-crosswalk.mjs';
import {readInputs,validatePartialDraft} from './check-hsk1-grammar-partial.mjs';
import {validatePinyinBoundaries} from './check-hsk1-grammar-partial-review.mjs';

export function validatePartial02(draft,inputs,prior,checkPrior,boundaries){
 const req=ok=>{if(!ok)throw Error("Invalid or stale HSK1 partial02 draft")};
 const exact=(x,k)=>x!==null&&typeof x==="object"&&!Array.isArray(x)&&Object.keys(x).sort().join("|")===[...k].sort().join("|");
 const str=x=>typeof x==="string"&&x.trim().length>0&&x.length<=2000&&x===x.normalize("NFC");
 const clean=s=>s.normalize("NFC").replace(/[\p{P}\s]/gu,"");
 const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 req(checkPrior(prior,inputs).integrity==="PASS"&&boundaries(prior)===14);
 req(exact(draft,["format","batch","status","ordinalPolicy","source","units"])&&draft.format==="pvt-hsk1-grammar-partial-batch-v1"&&draft.batch==="02"&&draft.status==="draft-not-approved"&&draft.ordinalPolicy==="reference-id-only");
 const {reverse,crosswalk,batch01,batch02,production,catalog}=inputs,src=draft.source;
 req(exact(src,["pdfPage","grammarReferenceSha256","referenceProjectionSha256"])&&src.pdfPage===386&&src.grammarReferenceSha256===reverse.source.referenceSha256&&src.referenceProjectionSha256===crosswalk.source.referenceProjectionSha256&&/^[a-f0-9]{64}$/.test(src.grammarReferenceSha256)&&/^[a-f0-9]{64}$/.test(src.referenceProjectionSha256));
 const expected=[["R1-386-06",["看病","睡觉","说话","上课","下课","上班","下班","生病"],6],["R1-386-13",["日","号","岁","点","分","年","天"],6],["R1-386-14",["很","太","真","非常"],4],["R1-386-17",["在","正在"],2],["R1-386-18",["再"],2]];
 const covered=new Set(prior.units.map(u=>u.reverseId));
 req(reverse.items.filter(r=>r.state==="partial").length===35&&expected.every(([id])=>!covered.has(id)&&reverse.items.filter(x=>x.id===id&&x.page===386&&x.state==="partial"&&Array.isArray(x.refs)&&x.refs.length>0).length===1));
 const ids=new Set(),sentences=new Set(),wordIds=new Map(),hanziIds=new Map(),used=new Set(),keys=[0,0,0];
 function add(id){req(str(id)&&!ids.has(id));ids.add(id)}
 function remember(t){req(Number.isInteger(t.referenceId)&&t.referenceId>=1&&t.referenceId<=300&&str(t.hanzi)&&str(t.pinyin)&&(!wordIds.has(t.referenceId)||wordIds.get(t.referenceId)===t.hanzi+"|"+t.pinyin)&&(!hanziIds.has(t.hanzi)||hanziIds.get(t.hanzi)===t.referenceId));wordIds.set(t.referenceId,t.hanzi+"|"+t.pinyin);hanziIds.set(t.hanzi,t.referenceId)}
 for(const l of catalog.lessons){add(l.id);for(const item of [...l.words,...l.questions])add(item.id)}
 for(const batch of [batch01,batch02,production,prior]){
  req(batch.status==="draft-not-approved");
  for(const u of batch.units??batch.tasks){add(u.id);for(const e of u.examples??u.samples){add(e.id);req(!sentences.has(clean(e.hanzi)));sentences.add(clean(e.hanzi));for(const t of e.tokens)if(!t.grammarOnly)remember(t)}for(const q of u.questions??[])add(q.id)}
 }
 req(Array.isArray(draft.units)&&draft.units.length===5);
 let exampleCount=0,questionCount=0,tokens=0,splitCount=0;
 for(const [i,u] of draft.units.entries()){
  const id="hsk1-grammar-partial-"+String(i+6).padStart(2,"0"),[reverseId,targets,count]=expected[i];
  req(exact(u,["id","reverseId","status","title","focus","targets","goal","pattern","explanation","pitfall","remaining","examples","questions"])&&u.id===id&&u.reverseId===reverseId&&u.status==="draft"&&eq(u.targets,targets)&&["title","focus","goal","pattern","explanation","pitfall","remaining"].every(k=>str(u[k])));
  add(id);req(Array.isArray(u.examples)&&u.examples.length===count&&Array.isArray(u.questions)&&u.questions.length===count);const hit=new Set();
  for(const [j,e] of u.examples.entries()){
   req(exact(e,["id","hanzi","pinyinStandard","meaningVi","analysisVi","tokens","split"])&&e.id===id+"-ex-"+(j+1)&&["hanzi","pinyinStandard","meaningVi","analysisVi"].every(k=>str(e[k]))&&/^\p{Script=Han}+$/u.test(clean(e.hanzi))&&Array.isArray(e.tokens)&&e.tokens.length>=2&&e.tokens.length<=20);
   add(e.id);req(!sentences.has(clean(e.hanzi)));sentences.add(clean(e.hanzi));exampleCount++;
   for(const t of e.tokens){req(exact(t,["hanzi","referenceId","pinyin"])&&/^\p{Script=Han}+$/u.test(t.hanzi)&&/^[\p{Script=Latin}\p{M}’'\s]+$/u.test(t.pinyin));remember(t);used.add(t.referenceId);tokens++;if(targets.includes(t.hanzi))hit.add(t.hanzi)}
   req(clean(e.hanzi)===e.tokens.map(t=>t.hanzi).join(""));
   if(i===0&&j===1){req(exact(e.split,["target","start","end"])&&e.split.target==="看病"&&e.split.start===4&&e.split.end===7&&eq(e.tokens.slice(4,7).map(t=>t.hanzi),["看","了","病"])&&e.hanzi.includes("看了病"));splitCount++}
   else req(e.split===null&&e.tokens.some(t=>targets.includes(t.hanzi)));
   const q=u.questions[j];req(exact(q,["id","exampleId","promptVi","optionsVi","correctIndex","explanationVi"])&&q.id===id+"-q-"+(j+1)&&q.exampleId===e.id&&str(q.promptVi)&&str(q.explanationVi)&&Array.isArray(q.optionsVi)&&q.optionsVi.length===3&&q.optionsVi.every(str)&&new Set(q.optionsVi.map(x=>x.trim().toLowerCase())).size===3&&Number.isInteger(q.correctIndex)&&q.correctIndex>=0&&q.correctIndex<3);
   add(q.id);keys[q.correctIndex]++;questionCount++;
  }
  // All targets must appear as actual intact lexical tokens; the split example is additional.
  req(targets.every(t=>hit.has(t)));
 }
 req(exampleCount===20&&questionCount===20&&splitCount===1&&eq(keys,[7,7,6])&&boundaries(draft)===20);
 return {integrity:"PASS",sourceCheck:"NOT_RUN",ordinalPolicy:"reference-id-only",partialUnitsDraftedThisBatch:5,partialUnitsWithDrafts:10,remainingPartialUnitsWithoutDrafts:25,targets:22,examples:exampleCount,questions:questionCount,tokens,distinctReferenceIds:used.size,splitExamples:splitCount,pinyinBoundaries:20,keyPositions:keys,reviewStatus:"PENDING",approval:"NOT IMPORTED / NOT APPROVED"};
}

export function verifyPartial02Reference(draft,reference,hashText,project){
 const rows=project(reference);if(hashText(JSON.stringify(rows))!==draft.source.referenceProjectionSha256)throw Error("Stale reference");
 for(const u of draft.units)for(const e of u.examples)for(const t of e.tokens){const r=rows[t.referenceId-1];if(!r||r[0]!==t.referenceId||r[1].normalize("NFC")!==t.hanzi||!r[2].normalize("NFC").split("/").includes(t.pinyin))throw Error("Reference token mismatch")}
 return "PINNED_REFERENCE_TOKENS_MATCH";
}

if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 try{
  const args=process.argv.slice(2);
  if(!(args.length===0||(args.length===2&&args[0]==='--reference')))throw Error('Invalid arguments');
  const read=p=>JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(readFileSync(new URL('../'+p,import.meta.url))));
  const draft=read('docs/HSK1_GRAMMAR_PARTIAL_BATCH_02.json'),prior=read('docs/HSK1_GRAMMAR_PARTIAL_BATCH_01.json'),inputs=readInputs(read);
  const report=validatePartial02(draft,inputs,prior,validatePartialDraft,validatePinyinBoundaries);
  if(args.length){
   const stat=statSync(args[1]);if(!stat.isFile()||stat.size>8000000)throw Error('Invalid reference');
   const bytes=readFileSync(args[1]);if(bytes.length>8000000)throw Error('Invalid reference');
   report.sourceCheck=verifyPartial02Reference(draft,JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes)),s=>createHash('sha256').update(s,'utf8').digest('hex'),referenceProjection);
  }
  console.log(JSON.stringify(report,null,2));
 }catch{
  console.error('INVALID OR STALE HSK1 PARTIAL02 DRAFT / NOT IMPORTED / NOT APPROVED');
  process.exitCode=2;
 }
}
