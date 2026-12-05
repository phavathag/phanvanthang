// Read-only editorial QA. Never imports drafts or reads learner data.
import {readFileSync,statSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
import {referenceProjection} from './check-hsk1-crosswalk.mjs';

export function validateGapDraft(draft,reverse,crosswalk,catalog){
 const require=ok=>{if(!ok)throw Error("Invalid HSK1 grammar gap draft")};
 const exact=(x,k)=>x!==null&&typeof x==="object"&&!Array.isArray(x)&&Object.keys(x).sort().join("|")===[...k].sort().join("|");
 const str=x=>typeof x==="string"&&x.trim().length>0&&x.length<=2000&&x===x.normalize("NFC");
 const norm=s=>s.normalize("NFC").toLowerCase().replace(/[\p{P}\s]/gu,"");
 const clean=s=>s.normalize("NFC").replace(/[\p{P}\s]/gu,"");
 require(exact(draft,["format","batch","status","source","units"])&&draft.format==="pvt-hsk1-grammar-gap-batch-v1"&&draft.batch==="01"&&draft.status==="draft-not-approved");
 const src=draft.source;
 require(exact(src,["pdfPages","referenceProjectionSha256","grammarReferenceSha256"])&&JSON.stringify(src.pdfPages)==="[386]"&&reverse?.format==="pvt-hsk1-reverse-grammar-v1"&&reverse.status==="text-plan-not-approved"&&crosswalk?.format==="pvt-hsk1-crosswalk-v1"&&crosswalk.status==="text-crosswalk-not-approved"&&typeof src.referenceProjectionSha256==="string"&&/^[a-f0-9]{64}$/.test(src.referenceProjectionSha256)&&src.referenceProjectionSha256===crosswalk.source?.referenceProjectionSha256&&typeof src.grammarReferenceSha256==="string"&&/^[a-f0-9]{64}$/.test(src.grammarReferenceSha256)&&src.grammarReferenceSha256===reverse.source?.referenceSha256);
 const gapIds=["R1-386-12","R1-386-15","R1-386-23","R1-386-24","R1-386-32"],focus=["杯","有点儿","和","对","喂"];
 require(Array.isArray(reverse.items)&&gapIds.every(id=>reverse.items.filter(r=>r.id===id&&r.page===386&&r.state==="gap"&&Array.isArray(r.refs)&&r.refs.length===0).length===1));
 require(Array.isArray(crosswalk.exceptions));
 const mapping=Array.from({length:300},(_,i)=>i+1),mapped=new Set();
 for(const pair of crosswalk.exceptions){require(Array.isArray(pair)&&pair.length===2&&pair.every(n=>Number.isInteger(n)&&n>=1&&n<=300)&&!mapped.has(pair[0]));mapped.add(pair[0]);mapping[pair[0]-1]=pair[1];}
 require(new Set(mapping).size===300);
 require(Array.isArray(catalog?.lessons)&&catalog.lessons.length>0);
 const existing=new Set();
 for(const lesson of catalog.lessons){require(typeof lesson?.id==="string"&&Array.isArray(lesson.words)&&Array.isArray(lesson.questions));existing.add(lesson.id);for(const item of [...lesson.words,...lesson.questions]){require(typeof item?.id==="string");existing.add(item.id)}}
 const ids=new Set(),wordIds=new Map(),hanziIds=new Map(),keys=[0,0,0];
 const addId=id=>{require(!ids.has(id)&&!existing.has(id));ids.add(id)};
 let exampleCount=0,questionCount=0,tokenCount=0,grammarOnlyCount=0;
 require(Array.isArray(draft.units)&&draft.units.length===5);
 for(const [i,u] of draft.units.entries()){
  const id="hsk1-grammar-gap-"+String(i+1).padStart(2,"0");
  require(exact(u,["id","reverseId","page","status","title","focus","goal","pattern","explanation","pitfall","examples","questions"])&&u.id===id&&u.reverseId===gapIds[i]&&u.page===386&&u.status==="draft"&&u.focus===focus[i]&&["title","goal","pattern","explanation","pitfall"].every(k=>str(u[k])));
  addId(id);require(Array.isArray(u.examples)&&u.examples.length===2&&Array.isArray(u.questions)&&u.questions.length===2);
  for(const [j,e] of u.examples.entries()){
   require(exact(e,["id","hanzi","pinyinStandard","pinyinSpoken","meaningVi","spokenNote","tokens"])&&e.id===id+"-ex-"+(j+1)&&["hanzi","pinyinStandard","pinyinSpoken","meaningVi","spokenNote"].every(k=>str(e[k]))&&/^[\p{Script=Han}]+$/u.test(clean(e.hanzi))&&Array.isArray(e.tokens)&&e.tokens.length>=2&&e.tokens.length<=20);
   addId(e.id);exampleCount++;
   require(e.tokens.some(t=>t?.hanzi===u.focus));
   for(const t of e.tokens){
    require(exact(t,["hanzi","referenceId","officialNumber","pinyin","grammarOnly"])&&str(t.hanzi)&&/^\p{Script=Han}+$/u.test(t.hanzi)&&str(t.pinyin)&&/^[\p{Script=Latin}\p{M}’'\s]+$/u.test(t.pinyin)&&typeof t.grammarOnly==="boolean");
    tokenCount++;
    if(t.grammarOnly){require(i===0&&t.hanzi==="杯"&&t.referenceId===null&&t.officialNumber===null&&t.pinyin==="bēi");grammarOnlyCount++;}
    else{
     require(Number.isInteger(t.referenceId)&&t.referenceId>=1&&t.referenceId<=300&&t.officialNumber===mapping[t.referenceId-1]);
     require(!wordIds.has(t.referenceId)||wordIds.get(t.referenceId)===t.hanzi+"|"+t.pinyin);
     require(!hanziIds.has(t.hanzi)||hanziIds.get(t.hanzi)===t.referenceId);
     if(t.hanzi==="喂")require(t.referenceId===218&&t.pinyin==="wèi"&&i===4);
     wordIds.set(t.referenceId,t.hanzi+"|"+t.pinyin);hanziIds.set(t.hanzi,t.referenceId);
    }
   }
   require(clean(e.hanzi)===e.tokens.map(t=>t.hanzi).join("")&&norm(e.pinyinStandard)===norm(e.tokens.map(t=>t.pinyin).join(" ")));
   require(/^[\p{Script=Latin}\p{M}\p{P}\s]+$/u.test(e.pinyinSpoken));
   // Check only base-letter correspondence, never claim sandhi correctness.
   const base=s=>norm(s).normalize("NFD").replace(/[\u0300\u0301\u0304\u030c]/g,"").normalize("NFC");
   require(base(e.pinyinStandard)===base(e.pinyinSpoken));
   const q=u.questions[j];
   require(exact(q,["id","exampleId","promptVi","optionsVi","correctIndex","explanationVi"])&&q.id===id+"-q-"+(j+1)&&q.exampleId===e.id&&str(q.promptVi)&&str(q.explanationVi)&&Array.isArray(q.optionsVi)&&q.optionsVi.length===3&&q.optionsVi.every(x=>str(x)&&!/\p{Script=Han}/u.test(x))&&new Set(q.optionsVi.map(x=>x.toLowerCase().trim())).size===3&&Number.isInteger(q.correctIndex)&&q.correctIndex>=0&&q.correctIndex<3);
   addId(q.id);keys[q.correctIndex]++;questionCount++;
  }
 }
 require(exampleCount===10&&questionCount===10&&grammarOnlyCount===2&&Math.max(...keys)-Math.min(...keys)<=1);
 return {format:draft.format,integrity:"PASS",sourceCheck:"NOT_RUN",units:draft.units.length,examples:exampleCount,questions:questionCount,tokenCount,referenceTokenCount:tokenCount-grammarOnlyCount,distinctReferenceIds:wordIds.size,grammarOnlyCount,keyPositions:keys,reviewStatus:"PENDING",approval:"NOT IMPORTED / NOT APPROVED"};
}

export function verifyPrivateReference(draft,reference,crosswalk,hashText,project){
 const projection=project(reference);
 if(hashText(JSON.stringify(projection))!==crosswalk.source.referenceProjectionSha256)throw Error("Stale private reference");
 for(const u of draft.units)for(const e of u.examples)for(const t of e.tokens){
  if(t.grammarOnly)continue;
  const r=projection[t.referenceId-1];
  if(!r||r[0]!==t.referenceId||r[1].normalize("NFC")!==t.hanzi||!r[2].normalize("NFC").split("/").includes(t.pinyin))throw Error("Reference token mismatch");
 }
 return "PINNED_REFERENCE_TOKENS_MATCH";
}

if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 try{
  const args=process.argv.slice(2);
  if(!(args.length===0||(args.length===2&&args[0]==='--reference')))throw Error('Invalid arguments');
  const read=name=>JSON.parse(readFileSync(new URL('../'+name,import.meta.url),'utf8'));
  const draft=read('docs/HSK1_GRAMMAR_GAP_BATCH_01.json'),reverse=read('docs/HSK1_GRAMMAR_REVERSE.json'),crosswalk=read('docs/HSK1_VOCAB_CROSSWALK.json'),catalog=read('content/foundation.json');
  const report=validateGapDraft(draft,reverse,crosswalk,catalog);
  if(args.length){
   const stat=statSync(args[1]);if(!stat.isFile()||stat.size>8000000)throw Error('Invalid source');
   const bytes=readFileSync(args[1]);if(bytes.length>8000000)throw Error('Invalid source');
   const reference=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes));
   report.sourceCheck=verifyPrivateReference(draft,reference,crosswalk,s=>createHash('sha256').update(s,'utf8').digest('hex'),referenceProjection);
  }
  console.log(JSON.stringify(report,null,2));
 }catch{
  console.error('INVALID OR STALE HSK1 GRAMMAR GAP DRAFT / NOT IMPORTED / NOT APPROVED');
  process.exitCode=2;
 }
}
