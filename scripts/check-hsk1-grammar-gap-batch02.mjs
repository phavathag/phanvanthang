// HSK1 grammar gap batch02, read-only. Never imports drafts or learner data.
import {readFileSync,statSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
import {validateGapDraft,verifyPrivateReference} from './check-hsk1-grammar-gap-draft.mjs';
import {referenceProjection} from './check-hsk1-crosswalk.mjs';

export function validateSecondDraft(draft,prior,reverse,crosswalk,catalog){
 const req=ok=>{if(!ok)throw Error("Invalid HSK1 grammar gap batch02")};
 const exact=(x,k)=>x!==null&&typeof x==="object"&&!Array.isArray(x)&&Object.keys(x).sort().join("|")===[...k].sort().join("|");
 const str=x=>typeof x==="string"&&x.trim().length>0&&x.length<=2000&&x===x.normalize("NFC");
 const clean=s=>s.normalize("NFC").replace(/[\p{P}\s]/gu,"");
 const norm=s=>clean(s).toLowerCase();
 const base=s=>norm(s).normalize("NFD").replace(/[\u0300\u0301\u0304\u030c]/g,"").normalize("NFC");
 const hash=x=>typeof x==="string"&&/^[a-f0-9]{64}$/.test(x);
 req(exact(draft,["format","batch","status","source","units"])&&draft.format==="pvt-hsk1-grammar-gap-batch-v2"&&draft.batch==="02"&&draft.status==="draft-not-approved");
 const src=draft.source;
 req(exact(src,["pdfPages","referenceProjectionSha256","grammarReferenceSha256"])&&JSON.stringify(src.pdfPages)==="[387,388]"&&hash(src.referenceProjectionSha256)&&hash(src.grammarReferenceSha256)&&crosswalk?.format==="pvt-hsk1-crosswalk-v1"&&crosswalk.status==="text-crosswalk-not-approved"&&src.referenceProjectionSha256===crosswalk.source?.referenceProjectionSha256&&reverse?.format==="pvt-hsk1-reverse-grammar-v1"&&reverse.status==="text-plan-not-approved"&&src.grammarReferenceSha256===reverse.source?.referenceSha256);
 req(prior?.format==="pvt-hsk1-grammar-gap-batch-v1"&&prior.batch==="01"&&prior.status==="draft-not-approved"&&prior.source?.referenceProjectionSha256===src.referenceProjectionSha256&&prior.source?.grammarReferenceSha256===src.grammarReferenceSha256&&Array.isArray(prior.units)&&prior.units.length===5);
 const expected=[["R1-387-04",387,"主谓短语",["subject","predicate"]],["R1-387-17",387,"非主谓句",["utterance"]],["R1-387-26",387,"存现句",["location","copula","entity"]],["R1-388-01",388,"不用关联词语的复句",["clause1","clause2"]]];
 const gapIds=reverse.items.filter(x=>x.state==="gap").map(x=>x.id).sort();
 const planned=[...prior.units.map(u=>u.reverseId),...expected.map(x=>x[0])].sort();
 req(gapIds.length===9&&new Set(planned).size===9&&JSON.stringify(gapIds)===JSON.stringify(planned));
 req(expected.every(([id,page])=>reverse.items.filter(x=>x.id===id&&x.page===page&&x.state==="gap"&&Array.isArray(x.refs)&&x.refs.length===0).length===1));
 req(Array.isArray(crosswalk.exceptions));
 const mapping=Array.from({length:300},(_,i)=>i+1),mapped=new Set();
 for(const pair of crosswalk.exceptions){req(Array.isArray(pair)&&pair.length===2&&pair.every(n=>Number.isInteger(n)&&n>=1&&n<=300)&&!mapped.has(pair[0]));mapped.add(pair[0]);mapping[pair[0]-1]=pair[1]}
 req(new Set(mapping).size===300);
 const ids=new Set(),examples=new Set(),wordIds=new Map(),hanziIds=new Map(),currentWordIds=new Set(),keys=[0,0,0];
 function addId(id){req(str(id)&&!ids.has(id));ids.add(id)}
 function remember(t){req(!wordIds.has(t.referenceId)||wordIds.get(t.referenceId)===t.hanzi+"|"+t.pinyin);req(!hanziIds.has(t.hanzi)||hanziIds.get(t.hanzi)===t.referenceId);wordIds.set(t.referenceId,t.hanzi+"|"+t.pinyin);hanziIds.set(t.hanzi,t.referenceId)}
 req(Array.isArray(catalog?.lessons)&&catalog.lessons.length>0);
 for(const l of catalog.lessons){addId(l.id);req(Array.isArray(l.words)&&Array.isArray(l.questions));for(const item of [...l.words,...l.questions])addId(item.id)}
 // Caller also runs the full batch01 validator; here check shared IDs, examples and token identity.
 for(const u of prior.units){addId(u.id);for(const e of u.examples){addId(e.id);req(!examples.has(clean(e.hanzi)));examples.add(clean(e.hanzi));for(const t of e.tokens)if(!t.grammarOnly)remember(t)}for(const q of u.questions)addId(q.id)}
 req(Array.isArray(draft.units)&&draft.units.length===4);
 let exampleCount=0,questionCount=0,tokenCount=0,segmentCount=0;
 for(const [i,u] of draft.units.entries()){
  const id="hsk1-grammar-gap-"+String(i+6).padStart(2,"0"),[gap,page,focus,roles]=expected[i];
  req(exact(u,["id","reverseId","page","status","title","focus","goal","pattern","explanation","pitfall","examples","questions"])&&u.id===id&&u.reverseId===gap&&u.page===page&&u.status==="draft"&&u.focus===focus&&["title","goal","pattern","explanation","pitfall"].every(k=>str(u[k])));
  addId(id);req(Array.isArray(u.examples)&&u.examples.length===2&&Array.isArray(u.questions)&&u.questions.length===2);
  for(const [j,e] of u.examples.entries()){
   req(exact(e,["id","hanzi","pinyinStandard","pinyinSpoken","meaningVi","spokenNote","tokens","segments","analysisVi"])&&e.id===id+"-ex-"+(j+1)&&["hanzi","pinyinStandard","pinyinSpoken","meaningVi","spokenNote","analysisVi"].every(k=>str(e[k]))&&/^[\p{Script=Han}]+$/u.test(clean(e.hanzi))&&Array.isArray(e.tokens)&&e.tokens.length>=1&&e.tokens.length<=20);
   addId(e.id);req(!examples.has(clean(e.hanzi)));examples.add(clean(e.hanzi));exampleCount++;
   for(const t of e.tokens){
    req(exact(t,["hanzi","referenceId","officialNumber","pinyin","grammarOnly"])&&str(t.hanzi)&&/^\p{Script=Han}+$/u.test(t.hanzi)&&str(t.pinyin)&&/^[\p{Script=Latin}\p{M}’'\s]+$/u.test(t.pinyin)&&t.grammarOnly===false&&Number.isInteger(t.referenceId)&&t.referenceId>=1&&t.referenceId<=300&&t.officialNumber===mapping[t.referenceId-1]);
    remember(t);currentWordIds.add(t.referenceId);tokenCount++;
   }
   req(clean(e.hanzi)===e.tokens.map(t=>t.hanzi).join("")&&norm(e.pinyinStandard)===norm(e.tokens.map(t=>t.pinyin).join(" "))&&/^[\p{Script=Latin}\p{M}\p{P}\s]+$/u.test(e.pinyinSpoken)&&base(e.pinyinStandard)===base(e.pinyinSpoken));
   req(Array.isArray(e.segments)&&e.segments.length===roles.length);
   let next=0;const parts=[];
   for(const [k,s] of e.segments.entries()){
    req(exact(s,["role","start","end"])&&s.role===roles[k]&&Number.isInteger(s.start)&&Number.isInteger(s.end)&&s.start===next&&s.end>s.start&&s.end<=e.tokens.length);
    parts.push(e.tokens.slice(s.start,s.end).map(t=>t.hanzi).join(""));next=s.end;segmentCount++;
   }
   req(next===e.tokens.length);
   if(i===0)req(e.hanzi===parts.join(""));
   if(i===1)req(e.tokens.length===1&&e.hanzi===parts[0]+"！");
   if(i===2)req(parts[1]==="是"&&e.segments[1].end-e.segments[1].start===1&&e.hanzi===parts.join("")+"。");
   if(i===3)req(e.hanzi===parts.join("，")+"。");
   const q=u.questions[j];
   req(exact(q,["id","exampleId","promptVi","optionsVi","correctIndex","explanationVi"])&&q.id===id+"-q-"+(j+1)&&q.exampleId===e.id&&str(q.promptVi)&&str(q.explanationVi)&&Array.isArray(q.optionsVi)&&q.optionsVi.length===3&&q.optionsVi.every(x=>str(x)&&!/\p{Script=Han}/u.test(x))&&new Set(q.optionsVi.map(x=>x.toLowerCase().trim())).size===3&&Number.isInteger(q.correctIndex)&&q.correctIndex>=0&&q.correctIndex<3);
   addId(q.id);keys[q.correctIndex]++;questionCount++;
  }
 }
 req(exampleCount===8&&questionCount===8&&Math.max(...keys)-Math.min(...keys)<=1);
 return {format:draft.format,integrity:"PASS",sourceCheck:"NOT_RUN",units:4,examples:exampleCount,questions:questionCount,tokenCount,distinctReferenceIds:currentWordIds.size,combinedDistinctReferenceIds:wordIds.size,segments:segmentCount,combinedDraftedGaps:planned.length,keyPositions:keys,reviewStatus:"PENDING",approval:"NOT IMPORTED / NOT APPROVED"};
}

if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 try{
  const args=process.argv.slice(2);
  if(!(args.length===0||(args.length===2&&args[0]==='--reference')))throw Error('Invalid arguments');
  const read=name=>JSON.parse(readFileSync(new URL('../'+name,import.meta.url),'utf8'));
  const prior=read('docs/HSK1_GRAMMAR_GAP_BATCH_01.json'),draft=read('docs/HSK1_GRAMMAR_GAP_BATCH_02.json'),reverse=read('docs/HSK1_GRAMMAR_REVERSE.json'),crosswalk=read('docs/HSK1_VOCAB_CROSSWALK.json'),catalog=read('content/foundation.json');
  validateGapDraft(prior,reverse,crosswalk,catalog);
  const report=validateSecondDraft(draft,prior,reverse,crosswalk,catalog);
  if(args.length){
   const stat=statSync(args[1]);if(!stat.isFile()||stat.size>8000000)throw Error('Invalid source');
   const bytes=readFileSync(args[1]);if(bytes.length>8000000)throw Error('Invalid source');
   const reference=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes)),hash=s=>createHash('sha256').update(s,'utf8').digest('hex');
   verifyPrivateReference(prior,reference,crosswalk,hash,referenceProjection);
   report.sourceCheck=verifyPrivateReference(draft,reference,crosswalk,hash,referenceProjection);
  }
  console.log(JSON.stringify(report,null,2));
 }catch{
  console.error('INVALID OR STALE HSK1 GRAMMAR GAP BATCH02 / NOT IMPORTED / NOT APPROVED');
  process.exitCode=2;
 }
}
