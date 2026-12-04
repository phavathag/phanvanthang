// Isolated classifier draft; no import, approval or general grammar parser.
import {readFileSync,statSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
import {loadPronouns,validatePronouns,validatePronounMarkdown} from './check-hsk1-grammar-pronoun-supplement.mjs';
import {referenceProjection} from './check-hsk1-crosswalk.mjs';
import {assertMarkdownSection} from './check-hsk1-grammar-predicate-supplement.mjs';
function validateClassifiers(d,a,pins,prior){
 const req=(b,m)=>{if(!b)throw Error("Classifier supplement: "+m)},eq=(x,y)=>JSON.stringify(x)===JSON.stringify(y),exact=(x,k)=>x!==null&&typeof x==="object"&&!Array.isArray(x)&&Object.keys(x).sort().join("|")===k.split("|").sort().join("|"),valid=s=>typeof s==="string"&&s.trim().length>0&&s.length<=1200&&!/[\r\n|]/u.test(s),clean=s=>s.normalize("NFC").replace(/[\p{P}\s]/gu,"");
 const group={unitId:"hsk1-grammar-partial-05",reverseId:"R1-386-11",category:"专用名量词",targets:["本","个","口","块","元"]};
 const kinds=[["本","book","三","书"],["个","individual","三","苹果"],["口","household","五","人"],["块","piece","一","面包"],["块","money-colloquial","六","钱"],["元","money-unit","十",null]];
 req(exact(d,"format|status|ordinalPolicy|baselineSha|wordAuditBlob|interrogativeBlob|pronounBlob|baseAuditRevision|pdfPage|referenceProjectionSha256|group|existing|examples|pendingGates")&&d.format==="pvt-hsk1-classifier-supplement-v1"&&d.status==="draft-not-approved"&&d.ordinalPolicy==="reference-id-only","draft boundary");
 req(d.baselineSha==="e646d40b4324248dfc4e7066a7a142119eda38d9a7ec4f495712d2b062a5a092"&&exact(pins,"wordAuditBlob|interrogativeBlob|pronounBlob")&&Object.keys(pins).every(k=>/^[a-f0-9]{64}$/.test(pins[k])&&d[k]===pins[k])&&d.baseAuditRevision===a.baseAuditRevision&&a.status==="draft-not-approved"&&d.referenceProjectionSha256===a.source.referenceProjectionSha256&&d.pdfPage===386,"audit pins");
 const rows=a.rows.filter(x=>x.unitId===group.unitId);req(eq(d.group,group)&&rows.length===8&&rows.every(x=>x.category===group.category)&&eq(rows.filter(x=>!x.inUnitTargets).map(x=>x.term),group.targets),"group target scope");
 const linked=rows.filter(x=>x.inUnitTargets).map(x=>({term:x.term,exampleIds:x.partialIds.filter(id=>id.startsWith(group.unitId+"-ex-"))}));req(linked.length===3&&linked.every(x=>x.exampleIds.length===1)&&eq(d.existing,linked),"existing target links");
 req(Array.isArray(prior)&&prior.length===177&&prior.every(e=>valid(e.id)&&valid(e.hanzi)&&Array.isArray(e.tokens)),"prior corpus");
 const ids=new Set(prior.map(e=>e.id)),oldMap=new Map(prior.map(e=>[e.id,e])),sentences=new Set(prior.map(e=>clean(e.hanzi)));
 req(ids.size===177&&linked.every(x=>x.exampleIds.every(id=>oldMap.get(id)?.tokens.some(t=>t.hanzi===x.term))),"prior IDs and links");
 const known=new Map(),knownHanzi=new Map(),refTerms=new Map(a.rows.map(x=>[x.referenceId,[x.term,x.pinyin]])),byId=new Map(),byHanzi=new Map();
 for(const e of prior)for(const t of e.tokens)if(Number.isInteger(t.referenceId)&&typeof t.hanzi==="string"&&typeof t.pinyin==="string"){if(!known.has(t.referenceId))known.set(t.referenceId,new Set());known.get(t.referenceId).add(JSON.stringify([t.hanzi,t.pinyin]));if(!knownHanzi.has(t.hanzi))knownHanzi.set(t.hanzi,new Set());knownHanzi.get(t.hanzi).add(t.referenceId)}
 req(Array.isArray(d.examples)&&d.examples.length===6&&eq(d.examples.map(e=>[e.target,e.kind]),kinds.map(k=>k.slice(0,2))),"exact target functions");
 const keys=[0,0,0];let tokens=0;
 for(let i=0;i<6;i++){
  const e=d.examples[i],q=e.question,id="hsk1-grammar-classifier-supplement-"+String(i+1).padStart(2,"0"),row=rows.find(x=>x.term===e.target);
  req(exact(e,"id|status|target|kind|hanzi|pinyinStandard|meaningVi|contextVi|explanationVi|tokens|targetIndex|question")&&e.id===id&&e.status==="pending"&&!ids.has(e.id),"example identity");ids.add(e.id);
  req([e.hanzi,e.pinyinStandard,e.meaningVi,e.contextVi,e.explanationVi].every(valid)&&!sentences.has(clean(e.hanzi)),"duplicate sentence or empty text");sentences.add(clean(e.hanzi));
  req(Array.isArray(e.tokens)&&e.tokens.length>=3&&e.tokens.length<=12,"token count");
  for(const t of e.tokens){req(exact(t,"referenceId|hanzi|pinyin")&&Number.isInteger(t.referenceId)&&t.referenceId>=1&&t.referenceId<=300&&valid(t.hanzi)&&valid(t.pinyin),"token identity");const p=JSON.stringify([t.hanzi,t.pinyin]);req((!known.has(t.referenceId)||known.get(t.referenceId).has(p))&&(!knownHanzi.has(t.hanzi)||knownHanzi.get(t.hanzi).has(t.referenceId))&&(!refTerms.has(t.referenceId)||eq(refTerms.get(t.referenceId),[t.hanzi,t.pinyin]))&&(!byId.has(t.referenceId)||byId.get(t.referenceId)===p)&&(!byHanzi.has(t.hanzi)||byHanzi.get(t.hanzi)===t.referenceId),"reference conflict");byId.set(t.referenceId,p);byHanzi.set(t.hanzi,t.referenceId);tokens++}
  const at=e.targetIndex;req(Number.isInteger(at)&&at>=1&&at<e.tokens.length&&e.tokens.filter(t=>t.hanzi===e.target).length===1&&eq(e.tokens[at],{referenceId:row.referenceId,hanzi:row.term,pinyin:row.pinyin}),"target token");
  // Six specific authored frames, not a general Chinese grammar parser.
  req(e.tokens[at-1].hanzi===kinds[i][2]&&(e.tokens[at+1]?.hanzi??null)===kinds[i][3],"classifier frame");
  req(e.hanzi===e.tokens.map(t=>t.hanzi).join("")+"。","Hanzi mirror");const p=e.tokens.map(t=>t.pinyin).join(" ");req(!p.includes("/")&&e.pinyinStandard.normalize("NFC")===(p[0].toUpperCase()+p.slice(1)+".").normalize("NFC"),"Pinyin mirror");
  req(exact(q,"id|status|promptVi|options|correctIndex")&&q.id===id+"-q"&&q.status==="pending"&&!ids.has(q.id)&&valid(q.promptVi),"question identity");ids.add(q.id);
  req(Array.isArray(q.options)&&q.options.length===3&&q.options.every(o=>exact(o,"kind|labelVi")&&/^[a-z-]+$/.test(o.kind)&&valid(o.labelVi))&&new Set(q.options.map(o=>o.kind)).size===3&&new Set(q.options.map(o=>o.labelVi.trim().normalize("NFC").toLowerCase())).size===3&&Number.isInteger(q.correctIndex)&&q.correctIndex>=0&&q.correctIndex<3&&q.options[q.correctIndex].kind===e.kind,"answer key");keys[q.correctIndex]++;
 }
 req(eq(keys,[2,2,2]),"balanced keys");
 req(eq(d.pendingGates,["independent-content-review","syllabus-provenance","rights","audio","device-qa","owner"].map(id=>({id,status:"pending",evidence:[]}))),"pending gates");
 return {integrity:"PASS",examples:6,questions:6,targets:5,linkedTargets:3,tokens,distinctReferenceIds:byId.size,priorExamples:177,keyPositions:keys,pendingRecords:12,pendingGates:6,approval:"NOT IMPORTED / NOT APPROVED",sourceCheck:"NOT_RUN"};
}
function verifyClassifierReference(d,rows){
 if(!Array.isArray(rows)||rows.length!==300||!rows.every((r,i)=>Array.isArray(r)&&r.length===6&&r[0]===i+1&&r[4]==="1"))throw Error("Invalid source projection");
 let count=0;for(const e of d.examples){for(const t of e.tokens){const w=rows[t.referenceId-1];if(!w||w[1]!==t.hanzi||w[2]!==t.pinyin)throw Error("Source token mismatch");count++}if(!rows[e.tokens[e.targetIndex].referenceId-1][3].includes("lượng từ"))throw Error("Source classifier POS mismatch")}return {source:"MATCH",tokens:count};
}
function renderClassifiers(d){return d.examples.map(e=>["### "+e.id+" — "+e.target+" / "+e.kind,"",`**${e.hanzi}** — ${e.pinyinStandard} — ${e.meaningVi}`,"",`Ngữ cảnh: ${e.contextVi}`,"",e.explanationVi,"",e.question.promptVi,"",...e.question.options.map((o,i)=>`${"ABC"[i]}. ${o.labelVi}`),"",`Đáp án dự kiến: ${"ABC"[e.question.correctIndex]}. ${e.question.options[e.question.correctIndex].labelVi}.`,"","Trạng thái: pending."].join("\n")).join("\n\n")}
export {validateClassifiers,verifyClassifierReference,renderClassifiers};
export function validateClassifierMarkdown(d,md){return assertMarkdownSection(md,"Bản nháp","Kiểm định và giới hạn",renderClassifiers(d));}
export function loadClassifiers(){
 const w=loadPronouns();validatePronouns(w.data,w.audit,w.actualPins,w.prior);validatePronounMarkdown(w.data,w.markdown);
 const read=p=>readFileSync(new URL('../'+p,import.meta.url)),decode=b=>new TextDecoder('utf-8',{fatal:true}).decode(b);
 const bytes=read('docs/HSK1_GRAMMAR_PRONOUN_SUPPLEMENT.json'),pronoun=JSON.parse(decode(bytes));
 if(JSON.stringify(pronoun)!==JSON.stringify(w.data))throw Error('Pronoun snapshot changed');
 const actualPins={...w.actualPins,pronounBlob:createHash('sha256').update('blob '+bytes.length+'\0','utf8').update(bytes).digest('hex')};
 return {data:JSON.parse(decode(read('docs/HSK1_GRAMMAR_CLASSIFIER_SUPPLEMENT.json'))),audit:w.audit,actualPins,prior:w.prior.concat(pronoun.examples),markdown:decode(read('docs/HSK1_GRAMMAR_CLASSIFIER_SUPPLEMENT.md'))};
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const args=process.argv.slice(2);if(args.length!==0&&(args.length!==2||args[0]!=='--reference'))throw Error('Usage: node scripts/check-hsk1-grammar-classifier-supplement.mjs [--reference path]');
 const {data,audit,actualPins,prior,markdown}=loadClassifiers(),report=validateClassifiers(data,audit,actualPins,prior);validateClassifierMarkdown(data,markdown);
 if(args.length){const st=statSync(args[1]);if(!st.isFile()||st.size>8000000)throw Error('Invalid source file');const rows=referenceProjection(JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(readFileSync(args[1]))));if(createHash('sha256').update(JSON.stringify(rows),'utf8').digest('hex')!==data.referenceProjectionSha256)throw Error('Source projection hash mismatch');report.sourceCheck=verifyClassifierReference(data,rows);}
 console.log(JSON.stringify(report,null,2));
}
