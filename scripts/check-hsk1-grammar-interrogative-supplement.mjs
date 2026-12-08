// Isolated interrogative draft; never import/approval or a grammar parser.
import {readFileSync,statSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
import {loadWordAudit,validateWordAudit,validateWordMarkdown} from './check-hsk1-grammar-word-class-audit.mjs';
import {referenceProjection} from './check-hsk1-crosswalk.mjs';
import {assertMarkdownSection} from './check-hsk1-grammar-predicate-supplement.mjs';
function validateInterrogatives(d,a,auditPin,prior){
 const req=(b,m)=>{if(!b)throw Error("Interrogative supplement: "+m)};
 const eq=(x,y)=>JSON.stringify(x)===JSON.stringify(y),exact=(x,k)=>x!==null&&typeof x==="object"&&!Array.isArray(x)&&Object.keys(x).sort().join("|")===k.split("|").sort().join("|");
 const valid=s=>typeof s==="string"&&s.trim().length>0&&s.length<=1200&&!/[\r\n|]/u.test(s),clean=s=>s.normalize("NFC").replace(/[\p{P}\s]/gu,"");
 const pairs=[["多","degree-age"],["多少","price"],["多少","quantity"],["几","small-count"],["哪","selection"],["哪儿","work-place"],["哪里","residence"],["什么","object"],["谁","identity"],["怎么","manner"],["怎么","reason"],["怎么样","evaluation"]];
 const targets=[...new Set(pairs.map(p=>p[0]))];
 req(exact(d,"format|status|ordinalPolicy|baselineSha|wordAuditBlob|baseAuditRevision|unitId|reverseId|pdfPage|referenceProjectionSha256|targets|existingTarget|sentenceReadings|examples|pendingGates")&&d.format==="pvt-hsk1-interrogative-supplement-v1"&&d.status==="draft-not-approved"&&d.ordinalPolicy==="reference-id-only","draft boundary");
 req(d.baselineSha==="0c13a273ebf117bef16e219e37905b73aa628087fea48e1621ceae5764f7bafe"&&/^[a-f0-9]{64}$/.test(auditPin)&&d.wordAuditBlob===auditPin&&d.baseAuditRevision===a.baseAuditRevision&&a.status==="draft-not-approved"&&d.referenceProjectionSha256===a.source.referenceProjectionSha256,"audit revision or pin");
 req(d.unitId==="hsk1-grammar-partial-02"&&d.reverseId==="R1-386-07"&&d.pdfPage===386&&eq(d.targets,targets),"unit scope");
 const group=a.rows.filter(x=>x.unitId===d.unitId);
 req(group.length===11&&eq(group.filter(x=>!x.inUnitTargets).map(x=>x.term),targets),"exact target gaps");
 const old=group.find(x=>x.term==="哪些");
 req(old?.inUnitTargets===true&&exact(d.existingTarget,"term|exampleIds")&&d.existingTarget.term==="哪些"&&eq(d.existingTarget.exampleIds,old.partialIds)&&old.partialIds.length===2,"existing target link");
 req(eq(d.sentenceReadings,{"谁":"shéi"}),"reading policy");
 req(Array.isArray(prior)&&prior.length===149&&prior.every(e=>typeof e.id==="string"&&typeof e.hanzi==="string"&&Array.isArray(e.tokens)),"prior corpus");
 const priorIds=new Set(prior.map(e=>e.id));req(priorIds.size===149&&d.existingTarget.exampleIds.every(id=>priorIds.has(id)),"prior IDs");
 const sentences=new Set(prior.map(e=>clean(e.hanzi))),known=new Map(),refTerms=new Map(a.rows.map(x=>[x.referenceId,[x.term,x.pinyin]])),newById=new Map(),newByHanzi=new Map();
 for(const e of prior)for(const t of e.tokens)if(Number.isInteger(t.referenceId)&&typeof t.hanzi==="string"&&typeof t.pinyin==="string"){
  const k=t.referenceId;if(!known.has(k))known.set(k,new Set());known.get(k).add(JSON.stringify([t.hanzi,t.pinyin]));
 }
 req(Array.isArray(d.examples)&&d.examples.length===12&&eq(d.examples.map(e=>[e.target,e.kind]),pairs),"exact target functions");
 const keys=[0,0,0];let tokens=0;
 for(let i=0;i<d.examples.length;i++){
  const e=d.examples[i],q=e.question,id="hsk1-grammar-interrogative-supplement-"+String(i+1).padStart(2,"0");
  req(exact(e,"id|status|target|kind|hanzi|pinyinStandard|meaningVi|contextVi|explanationVi|tokens|targetIndex|question")&&e.id===id&&e.status==="pending"&&!priorIds.has(e.id),"example ID or state");
  priorIds.add(e.id);
  req([e.hanzi,e.pinyinStandard,e.meaningVi,e.contextVi,e.explanationVi].every(valid)&&!sentences.has(clean(e.hanzi)),"duplicate sentence or empty text");sentences.add(clean(e.hanzi));
  req(Array.isArray(e.tokens)&&e.tokens.length>=3&&e.tokens.length<=12,"token count");
  for(const t of e.tokens){
   req(exact(t,"referenceId|hanzi|pinyin")&&Number.isInteger(t.referenceId)&&t.referenceId>=1&&t.referenceId<=300&&valid(t.hanzi)&&valid(t.pinyin),"token identity");
   const pair=JSON.stringify([t.hanzi,t.pinyin]);
   req((!known.has(t.referenceId)||known.get(t.referenceId).has(pair))&&(!refTerms.has(t.referenceId)||eq(refTerms.get(t.referenceId),[t.hanzi,t.pinyin]))&&(!newById.has(t.referenceId)||newById.get(t.referenceId)===pair)&&(!newByHanzi.has(t.hanzi)||newByHanzi.get(t.hanzi)===t.referenceId),"reference conflict");
   newById.set(t.referenceId,pair);newByHanzi.set(t.hanzi,t.referenceId);tokens++;
  }
  const target=group.find(x=>x.term===e.target);
  req(Number.isInteger(e.targetIndex)&&e.targetIndex>=0&&e.targetIndex<e.tokens.length&&e.tokens.filter(t=>t.hanzi===e.target).length===1&&eq(e.tokens[e.targetIndex],{referenceId:target.referenceId,hanzi:target.term,pinyin:target.pinyin}),"target token");
  req(e.hanzi===e.tokens.map(t=>t.hanzi).join("")+"？","Hanzi mirror");
  const p=e.tokens.map(t=>d.sentenceReadings[t.hanzi]??t.pinyin).join(" ");
  req(!p.includes("/")&&e.pinyinStandard.normalize("NFC")===(p[0].toUpperCase()+p.slice(1)+"?").normalize("NFC"),"Pinyin mirror");
  req(exact(q,"id|status|promptVi|options|correctIndex")&&q.id===id+"-q"&&q.status==="pending"&&!priorIds.has(q.id)&&valid(q.promptVi),"question ID or state");priorIds.add(q.id);
  req(Array.isArray(q.options)&&q.options.length===3&&q.options.every(o=>exact(o,"kind|labelVi")&&/^[a-z-]+$/.test(o.kind)&&valid(o.labelVi))&&new Set(q.options.map(o=>o.kind)).size===3&&new Set(q.options.map(o=>o.labelVi.trim().normalize("NFC").toLowerCase())).size===3&&Number.isInteger(q.correctIndex)&&q.correctIndex>=0&&q.correctIndex<3&&q.options[q.correctIndex].kind===e.kind,"answer key");
  keys[q.correctIndex]++;
 }
 req(eq(keys,[4,4,4]),"balanced keys");
 const gates=["independent-content-review","syllabus-provenance","rights","audio","device-qa","owner"].map(id=>({id,status:"pending",evidence:[]}));
 req(eq(d.pendingGates,gates),"pending gates");
 return {integrity:"PASS",examples:12,questions:12,targets:10,tokens,distinctReferenceIds:newById.size,priorExamples:149,keyPositions:keys,pendingRecords:24,pendingGates:6,approval:"NOT IMPORTED / NOT APPROVED",sourceCheck:"NOT_RUN"};
}
function verifyInterrogativeReference(d,rows){
 if(!Array.isArray(rows)||rows.length!==300||!rows.every((r,i)=>Array.isArray(r)&&r.length===6&&r[0]===i+1&&r[4]==="1"))throw Error("Invalid source projection");
 let count=0;
 for(const e of d.examples)for(const t of e.tokens){const w=rows[t.referenceId-1];if(w[1]!==t.hanzi||w[2]!==t.pinyin)throw Error("Source token mismatch");count++}
 return {source:"MATCH",tokens:count};
}
function renderInterrogatives(d){return d.examples.map(e=>["### "+e.id+" — "+e.target+" / "+e.kind,"",`**${e.hanzi}** — ${e.pinyinStandard} — ${e.meaningVi}`,"",`Ngữ cảnh: ${e.contextVi}`,"",e.explanationVi,"",e.question.promptVi,"",...e.question.options.map((o,i)=>`${"ABC"[i]}. ${o.labelVi}`),"",`Đáp án dự kiến: ${"ABC"[e.question.correctIndex]}. ${e.question.options[e.question.correctIndex].labelVi}.`,"","Trạng thái: pending."].join("\n")).join("\n\n")}
export {validateInterrogatives,verifyInterrogativeReference,renderInterrogatives};
export function validateInterrogativeMarkdown(d,md){return assertMarkdownSection(md,"Bản nháp","Kiểm định và giới hạn",renderInterrogatives(d));}
export function loadInterrogatives(){
 const w=loadWordAudit();validateWordAudit(w.data,w.base,w.actualPins,w.evidence);validateWordMarkdown(w.data,w.markdown);
 const read=p=>readFileSync(new URL('../'+p,import.meta.url)),decode=b=>new TextDecoder('utf-8',{fatal:true}).decode(b),gitBlob=b=>createHash('sha256').update('blob '+b.length+'\0','utf8').update(b).digest('hex');
 const bytes=read('docs/HSK1_GRAMMAR_WORD_CLASS_AUDIT.json'),auditPin=gitBlob(bytes),audit=JSON.parse(decode(bytes));
 if(JSON.stringify(audit)!==JSON.stringify(w.data))throw Error('Audit snapshot changed');
 const get=p=>{const b=read(p);if(gitBlob(b)!==audit.pins[p])throw Error('Prior snapshot mismatch');return JSON.parse(decode(b))};
 const prior=Array.from({length:7},(_,i)=>get('docs/HSK1_GRAMMAR_PARTIAL_BATCH_0'+(i+1)+'.json')).flatMap(b=>b.units.flatMap(u=>u.examples)).concat(get('docs/HSK1_GRAMMAR_PREDICATE_SUPPLEMENT.json').examples,['01','02'].flatMap(n=>get('docs/HSK1_GRAMMAR_GAP_BATCH_'+n+'.json').units.flatMap(u=>u.examples)),get('docs/HSK1_GRAMMAR_PRODUCTION.json').tasks.flatMap(t=>t.samples));
 return {data:JSON.parse(decode(read('docs/HSK1_GRAMMAR_INTERROGATIVE_SUPPLEMENT.json'))),audit,auditPin,prior,markdown:decode(read('docs/HSK1_GRAMMAR_INTERROGATIVE_SUPPLEMENT.md'))};
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const args=process.argv.slice(2);if(args.length!==0&&(args.length!==2||args[0]!=='--reference'))throw Error('Usage: node scripts/check-hsk1-grammar-interrogative-supplement.mjs [--reference path]');
 const {data,audit,auditPin,prior,markdown}=loadInterrogatives(),report=validateInterrogatives(data,audit,auditPin,prior);validateInterrogativeMarkdown(data,markdown);
 if(args.length){const st=statSync(args[1]);if(!st.isFile()||st.size>8000000)throw Error('Invalid source file');const rows=referenceProjection(JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(readFileSync(args[1]))));if(createHash('sha256').update(JSON.stringify(rows),'utf8').digest('hex')!==data.referenceProjectionSha256)throw Error('Source projection hash mismatch');report.sourceCheck=verifyInterrogativeReference(data,rows);}
 console.log(JSON.stringify(report,null,2));
}
