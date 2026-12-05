// Isolated pronoun draft; no runtime import or approval.
import {readFileSync,statSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
import {loadInterrogatives,validateInterrogatives,validateInterrogativeMarkdown} from './check-hsk1-grammar-interrogative-supplement.mjs';
import {referenceProjection} from './check-hsk1-crosswalk.mjs';
import {assertMarkdownSection} from './check-hsk1-grammar-predicate-supplement.mjs';
function validatePronouns(d,a,actualPins,prior){
 const req=(b,m)=>{if(!b)throw Error("Pronoun supplement: "+m)},eq=(x,y)=>JSON.stringify(x)===JSON.stringify(y),exact=(x,k)=>x!==null&&typeof x==="object"&&!Array.isArray(x)&&Object.keys(x).sort().join("|")===k.split("|").sort().join("|"),valid=s=>typeof s==="string"&&s.trim().length>0&&s.length<=1200&&!/[\r\n|]/u.test(s),clean=s=>s.normalize("NFC").replace(/[\p{P}\s]/gu,"");
 const groups=[{unitId:"hsk1-grammar-partial-03",reverseId:"R1-386-08",category:"人称代词",targets:"我 你 您 他 她 我们 你们 他们".split(" ")},{unitId:"hsk1-grammar-partial-04",reverseId:"R1-386-09",category:"指示代词",targets:"这 那 这儿 那儿 这里 那里 这些 那些".split(" ")}],kinds="speaker addressee courteous third-person-object third-person-female speaker-group addressee-group third-person-group near-identification distal-identification near-place-er distal-place-er near-place distal-place near-set distal-set".split(" ");
 req(exact(d,"format|status|ordinalPolicy|baselineSha|wordAuditBlob|interrogativeBlob|baseAuditRevision|pdfPage|referenceProjectionSha256|groups|existing|examples|pendingGates")&&d.format==="pvt-hsk1-pronoun-supplement-v1"&&d.status==="draft-not-approved"&&d.ordinalPolicy==="reference-id-only","draft boundary");
 req(d.baselineSha==="c5222ebce866fc276975b88ade54b6488b86051551e9348eb8e220ec96bc5cc7"&&exact(actualPins,"wordAuditBlob|interrogativeBlob")&&Object.keys(actualPins).every(k=>/^[a-f0-9]{64}$/.test(actualPins[k])&&d[k]===actualPins[k])&&d.baseAuditRevision===a.baseAuditRevision&&a.status==="draft-not-approved"&&d.referenceProjectionSha256===a.source.referenceProjectionSha256&&d.pdfPage===386,"audit pins");
 req(eq(d.groups,groups),"group scope");
 for(const g of groups){const r=a.rows.filter(x=>x.unitId===g.unitId);req(r.length===12&&r.every(x=>x.category===g.category)&&eq(r.filter(x=>!x.inUnitTargets).map(x=>x.term),g.targets),"audit target scope")}
 const linked=groups.flatMap(g=>a.rows.filter(x=>x.unitId===g.unitId&&x.inUnitTargets).map(x=>({unitId:g.unitId,term:x.term,exampleIds:x.partialIds.filter(id=>id.startsWith(g.unitId+"-ex-"))})));
 req(linked.length===8&&linked.every(x=>x.exampleIds.length>=1)&&eq(d.existing,linked),"existing target links");
 req(Array.isArray(prior)&&prior.length===161&&prior.every(e=>valid(e.id)&&valid(e.hanzi)&&Array.isArray(e.tokens)),"prior corpus");
 const ids=new Set(prior.map(e=>e.id)),sentences=new Set(prior.map(e=>clean(e.hanzi))),oldMap=new Map(prior.map(e=>[e.id,e]));
 req(ids.size===161&&linked.every(x=>x.exampleIds.every(id=>oldMap.get(id)?.tokens.some(t=>t.hanzi===x.term))),"prior IDs and links");
 const known=new Map(),refTerms=new Map(a.rows.map(x=>[x.referenceId,[x.term,x.pinyin]])),newById=new Map(),newByHanzi=new Map();
 for(const e of prior)for(const t of e.tokens)if(Number.isInteger(t.referenceId)&&typeof t.hanzi==="string"&&typeof t.pinyin==="string"){if(!known.has(t.referenceId))known.set(t.referenceId,new Set());known.get(t.referenceId).add(JSON.stringify([t.hanzi,t.pinyin]))}
 const targets=groups.flatMap(g=>g.targets);req(Array.isArray(d.examples)&&d.examples.length===16&&eq(d.examples.map(e=>e.target),targets)&&eq(d.examples.map(e=>e.kind),kinds),"exact target functions");
 const keys=[0,0,0];let tokens=0;
 for(let i=0;i<16;i++){
  const e=d.examples[i],q=e.question,id="hsk1-grammar-pronoun-supplement-"+String(i+1).padStart(2,"0"),g=groups[i<8?0:1],row=a.rows.find(x=>x.unitId===g.unitId&&x.term===e.target);
  req(exact(e,"id|status|unitId|target|kind|hanzi|pinyinStandard|meaningVi|contextVi|explanationVi|tokens|targetIndex|question")&&e.id===id&&e.unitId===g.unitId&&e.status==="pending"&&!ids.has(e.id),"example identity");ids.add(e.id);
  req([e.hanzi,e.pinyinStandard,e.meaningVi,e.contextVi,e.explanationVi].every(valid)&&!sentences.has(clean(e.hanzi)),"duplicate sentence or empty text");sentences.add(clean(e.hanzi));
  req(Array.isArray(e.tokens)&&e.tokens.length>=3&&e.tokens.length<=12,"token count");
  for(const t of e.tokens){req(exact(t,"referenceId|hanzi|pinyin")&&Number.isInteger(t.referenceId)&&t.referenceId>=1&&t.referenceId<=300&&valid(t.hanzi)&&valid(t.pinyin),"token identity");const p=JSON.stringify([t.hanzi,t.pinyin]);req((!known.has(t.referenceId)||known.get(t.referenceId).has(p))&&(!refTerms.has(t.referenceId)||eq(refTerms.get(t.referenceId),[t.hanzi,t.pinyin]))&&(!newById.has(t.referenceId)||newById.get(t.referenceId)===p)&&(!newByHanzi.has(t.hanzi)||newByHanzi.get(t.hanzi)===t.referenceId),"reference conflict");newById.set(t.referenceId,p);newByHanzi.set(t.hanzi,t.referenceId);tokens++}
  req(Number.isInteger(e.targetIndex)&&e.targetIndex>=0&&e.targetIndex<e.tokens.length&&e.tokens.filter(t=>t.hanzi===e.target).length===1&&eq(e.tokens[e.targetIndex],{referenceId:row.referenceId,hanzi:row.term,pinyin:row.pinyin}),"target token");
  const end=e.hanzi.slice(-1);req(["。","？"].includes(end)&&e.hanzi===e.tokens.map(t=>t.hanzi).join("")+end,"Hanzi mirror");
  const p=e.tokens.map(t=>t.pinyin).join(" ");req(!p.includes("/")&&e.pinyinStandard.normalize("NFC")===(p[0].toUpperCase()+p.slice(1)+(end==="？"?"?":".")).normalize("NFC"),"Pinyin mirror");
  req(exact(q,"id|status|promptVi|options|correctIndex")&&q.id===id+"-q"&&q.status==="pending"&&!ids.has(q.id)&&valid(q.promptVi),"question identity");ids.add(q.id);
  req(Array.isArray(q.options)&&q.options.length===3&&q.options.every(valid)&&new Set(q.options.map(x=>x.trim().normalize("NFC").toLowerCase())).size===3&&Number.isInteger(q.correctIndex)&&q.correctIndex>=0&&q.correctIndex<3,"answer structure");keys[q.correctIndex]++;
 }
 req(keys.every(n=>n>=5&&n<=6),"balanced key positions");
 req(eq(d.pendingGates,["independent-content-review","syllabus-provenance","rights","audio","device-qa","owner"].map(id=>({id,status:"pending",evidence:[]}))),"pending gates");
 return {integrity:"PASS",examples:16,questions:16,targets:16,linkedTargets:8,tokens,distinctReferenceIds:newById.size,priorExamples:161,keyPositions:keys,pendingRecords:32,pendingGates:6,approval:"NOT IMPORTED / NOT APPROVED",sourceCheck:"NOT_RUN"};
}
function verifyPronounReference(d,rows){if(!Array.isArray(rows)||rows.length!==300||!rows.every((r,i)=>Array.isArray(r)&&r.length===6&&r[0]===i+1&&r[4]==="1"))throw Error("Invalid source projection");let count=0;for(const e of d.examples)for(const t of e.tokens){const w=rows[t.referenceId-1];if(w[1]!==t.hanzi||w[2]!==t.pinyin)throw Error("Source token mismatch");count++}return {source:"MATCH",tokens:count}}
function renderPronouns(d){return d.examples.map(e=>["### "+e.id+" — "+e.target+" / "+e.kind,"",`**${e.hanzi}** — ${e.pinyinStandard} — ${e.meaningVi}`,"",`Ngữ cảnh: ${e.contextVi}`,"",e.explanationVi,"",e.question.promptVi,"",...e.question.options.map((o,i)=>`${"ABC"[i]}. ${o}`),"",`Đáp án dự kiến: ${"ABC"[e.question.correctIndex]}. ${e.question.options[e.question.correctIndex]}.`,"","Trạng thái: pending."].join("\n")).join("\n\n")}
export {validatePronouns,verifyPronounReference,renderPronouns};
export function validatePronounMarkdown(d,md){return assertMarkdownSection(md,"Bản nháp","Kiểm định và giới hạn",renderPronouns(d));}
export function loadPronouns(){
 const w=loadInterrogatives();validateInterrogatives(w.data,w.audit,w.auditPin,w.prior);validateInterrogativeMarkdown(w.data,w.markdown);
 const read=p=>readFileSync(new URL('../'+p,import.meta.url)),decode=b=>new TextDecoder('utf-8',{fatal:true}).decode(b);
 const bytes=read('docs/HSK1_GRAMMAR_INTERROGATIVE_SUPPLEMENT.json'),inter=JSON.parse(decode(bytes));
 if(JSON.stringify(inter)!==JSON.stringify(w.data))throw Error('Interrogative snapshot changed');
 const actualPins={wordAuditBlob:w.auditPin,interrogativeBlob:createHash('sha256').update('blob '+bytes.length+'\0','utf8').update(bytes).digest('hex')};
 return {data:JSON.parse(decode(read('docs/HSK1_GRAMMAR_PRONOUN_SUPPLEMENT.json'))),audit:w.audit,actualPins,prior:w.prior.concat(inter.examples),markdown:decode(read('docs/HSK1_GRAMMAR_PRONOUN_SUPPLEMENT.md'))};
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const args=process.argv.slice(2);if(args.length!==0&&(args.length!==2||args[0]!=='--reference'))throw Error('Usage: node scripts/check-hsk1-grammar-pronoun-supplement.mjs [--reference path]');
 const {data,audit,actualPins,prior,markdown}=loadPronouns(),report=validatePronouns(data,audit,actualPins,prior);validatePronounMarkdown(data,markdown);
 if(args.length){const st=statSync(args[1]);if(!st.isFile()||st.size>8000000)throw Error('Invalid source file');const rows=referenceProjection(JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(readFileSync(args[1]))));if(createHash('sha256').update(JSON.stringify(rows),'utf8').digest('hex')!==data.referenceProjectionSha256)throw Error('Source projection hash mismatch');report.sourceCheck=verifyPronounReference(data,rows);}
 console.log(JSON.stringify(report,null,2));
}
