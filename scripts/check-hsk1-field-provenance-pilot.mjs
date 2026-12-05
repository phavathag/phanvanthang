// Read-only contextual glossary pilot. No runtime IDs, importer or rights approval.
import {readFileSync,statSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
import {referenceProjection} from './check-hsk1-crosswalk.mjs';
import {assertMarkdownSection} from './check-hsk1-grammar-predicate-supplement.mjs';
function validateFieldPilot(d,inputs,pins){
 const req=(b,s)=>{if(!b)throw Error("Field pilot: "+s)},eq=(x,y)=>JSON.stringify(x)===JSON.stringify(y),exact=(x,k)=>x!==null&&typeof x==="object"&&!Array.isArray(x)&&Object.keys(x).sort().join("|")===k.split("|").sort().join("|"),valid=s=>typeof s==="string"&&s.trim().length>0&&s.length<=1200&&!/[\r\n|]/u.test(s);
 const paths=["docs/HSK1_SOURCE_PROVENANCE.json","docs/HSK1_GRAMMAR_WORD_CLASS_AUDIT.json","docs/HSK1_VOCAB_CROSSWALK.json","docs/HSK1_VOCAB_FULL_VISUAL_REVIEW.json","docs/HSK1_GRAMMAR_SUPPLEMENT_REVIEW_PACKET.json",...["PREDICATE","INTERROGATIVE","PRONOUN","CLASSIFIER"].map(n=>"docs/HSK1_GRAMMAR_"+n+"_SUPPLEMENT.json")];
 const [provenance,audit,crosswalk,visual,packet,...drafts]=inputs;
 const inv={sourceWords:300,examples:38,questions:38,tokens:178,distinctReferenceIds:87,pilotWords:12,contextualSenses:16,linkedExamples:17,remainingTokenIds:75,remainingSourceWords:288};
 const expected=[[46,"多",["degree-question","quantity-description"]],[47,"多少",["price-question","quantity-question"]],[85,"几",["count-question"]],[104,"口",["household-count"]],[105,"块",["piece-count","currency-count"]],[133,"哪里",["place-question"]],[134,"哪儿",["place-question-erhua"]],[139,"那里",["place-demonstrative"]],[150,"您",["courteous-address"]],[181,"谁",["person-question"]],[276,"怎么",["manner-question","reason-question"]],[277,"怎么样",["evaluation-question"]]];
 const exactEvidence=[[46,[27366],[["hsk1-grammar-interrogative-supplement-01"],["hsk1-grammar-pronoun-supplement-13"]]],[47,[27436],[["hsk1-grammar-interrogative-supplement-02"],["hsk1-grammar-interrogative-supplement-03"]]],[85,[38273],[["hsk1-grammar-interrogative-supplement-04"]]],[104,[18775],[["hsk1-grammar-classifier-supplement-03"]]],[105,[26303],[["hsk1-grammar-classifier-supplement-04"],["hsk1-grammar-classifier-supplement-05"]]],[133,[21871,21872],[["hsk1-grammar-interrogative-supplement-07"]]],[134,[21863],[["hsk1-grammar-interrogative-supplement-06"]]],[139,[109889,109890],[["hsk1-grammar-pronoun-supplement-14"]]],[150,[42245],[["hsk1-grammar-pronoun-supplement-03"]]],[181,[101738],[["hsk1-grammar-interrogative-supplement-09"]]],[276,[41484],[["hsk1-grammar-interrogative-supplement-10"],["hsk1-grammar-interrogative-supplement-11"]]],[277,[41489],[["hsk1-grammar-predicate-supplement-01","hsk1-grammar-interrogative-supplement-12"]]]];
 const fields=[["referenceId","reference-only"],["hanzi","source-checked-pending-rights"],["pinyin","source-reading-preserved"],["pos","contextual-authoring-only"],["meaningVi","reauthor-contextual-draft"],["token","immutable-reference"],["example-and-question","authored-review-pending"]];
 req(exact(d,"format|status|baselineSha|ordinalPolicy|pins|referenceProjectionSha256|fields|inventory|rows|gates|approval")&&d.format==="pvt-hsk1-field-provenance-pilot-v1"&&d.status==="draft-not-approved"&&d.baselineSha==="8e49160ce638fd7b61f4e668072c673dac975b98a7644877c86a9614fb9b29df"&&d.ordinalPolicy==="reference-id-only"&&d.approval==="NOT IMPORTED / NOT APPROVED","draft boundary");
 req(exact(d.pins,paths.join("|"))&&exact(pins,paths.join("|"))&&paths.every(p=>/^[a-f0-9]{64}$/.test(pins[p])&&d.pins[p]===pins[p]),"snapshot pins");
 req(provenance.status==="draft-not-approved"&&provenance.publicSyllabus.publicByteIdentity==="NOT_VERIFIED"&&Object.values(provenance.gates).every(x=>x==="pending")&&crosswalk.exceptions.length===35&&visual.posDifferences.includes(46)&&visual.source.projectBytesMatch==="NOT_VERIFIED"&&packet.policy.integration==="BLOCKED"&&[provenance.referenceProjectionSha256,audit.source.referenceProjectionSha256,crosswalk.source.referenceProjectionSha256,visual.source.referenceProjectionSha256].every(h=>h===d.referenceProjectionSha256),"source boundaries");
 req(eq(d.inventory,inv)&&Array.isArray(d.fields)&&eq(d.fields.map(f=>[f.field,f.policy]),fields)&&d.fields.every(f=>exact(f,"field|policy|noteVi")&&valid(f.noteVi)),"field policy");
 req(drafts.length===4&&drafts.every((x,i)=>x.status==="draft-not-approved"&&x.examples.length===[4,12,16,6][i]),"draft inventory");
 const examples=drafts.flatMap(x=>x.examples),map=new Map(),ids=new Set();let tokens=0;
 for(const e of examples){req(e.status==="pending"&&e.question.status==="pending"&&!ids.has(e.id)&&!ids.has(e.question.id)&&e.id!==e.question.id,"record identity");ids.add(e.id);ids.add(e.question.id);for(const t of e.tokens){req(exact(t,"referenceId|hanzi|pinyin")&&Number.isInteger(t.referenceId)&&t.referenceId>=1&&t.referenceId<=300&&valid(t.hanzi)&&valid(t.pinyin),"token shape");req(!map.has(t.referenceId)||eq(map.get(t.referenceId),t),"token identity conflict");map.set(t.referenceId,t);tokens++}}
 req(ids.size===76&&tokens===178&&map.size===87&&new Set([...map.values()].map(t=>t.hanzi)).size===87,"token inventory");
 req(Array.isArray(d.rows)&&d.rows.length===12&&eq(d.rows.map(x=>[x.referenceId,x.hanzi,x.senses.map(s=>s.kind)]),expected),"pilot scope");
 let senses=0,links=0;const usedGlosses=new Set();
 for(const row of d.rows){const t=map.get(row.referenceId),ar=audit.rows.find(x=>x.referenceId===row.referenceId&&x.term===row.hanzi);
  req(exact(row,"referenceId|hanzi|pinyin|level|status|meaningOrigin|rights|cedictLines|webUrl|readingOrPosNote|senses")&&row.level==="1"&&row.status==="pending"&&row.rights==="pending"&&row.meaningOrigin==="ai-contextual-authoring-not-independent"&&t?.hanzi===row.hanzi&&t.pinyin===row.pinyin&&ar?.pinyin===row.pinyin,"row identity");
  req(row.webUrl==="https://zdic.net/hans/"+encodeURIComponent(row.hanzi)&&Array.isArray(row.cedictLines)&&row.cedictLines.length>=1&&row.cedictLines.length<=2&&row.cedictLines.every(n=>Number.isInteger(n)&&n>0)&&new Set(row.cedictLines).size===row.cedictLines.length,"dictionary locators");
  const expectedNote=row.referenceId===46?"POS-difference-in-visual-review":[47,139,181].includes(row.referenceId)?"reading-variant-note":row.referenceId===134?"erhua-note":"context-only";req(row.readingOrPosNote===expectedNote,"reading or POS boundary");
  const linked=new Set();for(const s of row.senses){req(exact(s,"kind|glossVi|usageVi|exampleIds")&&valid(s.glossVi)&&valid(s.usageVi)&&!usedGlosses.has(s.glossVi)&&Array.isArray(s.exampleIds)&&s.exampleIds.length>0,"sense fields");usedGlosses.add(s.glossVi);for(const id of s.exampleIds){req(!linked.has(id)&&examples.some(e=>e.id===id&&e.tokens.some(t=>t.referenceId===row.referenceId&&t.hanzi===row.hanzi)),"invalid or duplicate link");linked.add(id);links++}senses++}
  req(eq([...linked].sort(),examples.filter(e=>e.tokens.some(t=>t.referenceId===row.referenceId)).map(e=>e.id).sort()),"incomplete contextual links");
 }
 req(eq(d.rows.map(x=>[x.referenceId,x.cedictLines,x.senses.map(z=>z.exampleIds)]),exactEvidence),"exact contextual evidence");
 req(senses===16&&links===17&&eq(d.gates,["independent-content-review","syllabus-provenance","rights","audio","device-qa","owner"].map(id=>({id,status:"pending"}))),"pending or sense inventory");
 return {integrity:"PASS",...inv,sourceCheck:"NOT_RUN",rights:"pending",migration:"BLOCKED",approval:d.approval};
}
function verifyFieldReference(d,inputs,rows){
 if(!Array.isArray(rows)||rows.length!==300||!rows.every((r,i)=>Array.isArray(r)&&r.length===6&&r[0]===i+1&&r[4]==="1"&&typeof r[5]==="string"))throw Error("Invalid reference projection");
 let tokens=0,exactFullGlossMatches=0;
 for(const e of inputs.slice(5).flatMap(x=>x.examples))for(const t of e.tokens){const w=rows[t.referenceId-1];if(w[1]!==t.hanzi||w[2]!==t.pinyin)throw Error("Token source mismatch");tokens++}
 const normalize=s=>s.normalize("NFC").trim().replace(/\s+/gu," ").toLowerCase();
 for(const row of d.rows)for(const s of row.senses)if(normalize(s.glossVi)===normalize(rows[row.referenceId-1][5]))exactFullGlossMatches++;
 return {source:"MATCH",tokens,exactFullGlossMatches,comparison:"full-string-only-not-rights-proof"};
}
function renderFieldPilot(d){return ["| Ref ID | Từ | Pinyin nguồn | Chức năng / nghĩa dự thảo | Cách dùng |","|---:|---|---|---|---|",...d.rows.flatMap(r=>r.senses.map(s=>`| ${r.referenceId} | ${r.hanzi} | ${r.pinyin} | ${s.kind}: ${s.glossVi} | ${s.usageVi} |`))].join("\n")}
export {validateFieldPilot,verifyFieldReference,renderFieldPilot};
export function loadFieldPilot(){
 const paths=["docs/HSK1_SOURCE_PROVENANCE.json","docs/HSK1_GRAMMAR_WORD_CLASS_AUDIT.json","docs/HSK1_VOCAB_CROSSWALK.json","docs/HSK1_VOCAB_FULL_VISUAL_REVIEW.json","docs/HSK1_GRAMMAR_SUPPLEMENT_REVIEW_PACKET.json","docs/HSK1_GRAMMAR_PREDICATE_SUPPLEMENT.json","docs/HSK1_GRAMMAR_INTERROGATIVE_SUPPLEMENT.json","docs/HSK1_GRAMMAR_PRONOUN_SUPPLEMENT.json","docs/HSK1_GRAMMAR_CLASSIFIER_SUPPLEMENT.json"],read=p=>readFileSync(new URL('../'+p,import.meta.url)),decode=b=>new TextDecoder('utf-8',{fatal:true}).decode(b),bytes=paths.map(read);
 return {data:JSON.parse(decode(read('docs/HSK1_FIELD_PROVENANCE_PILOT.json'))),inputs:bytes.map(b=>JSON.parse(decode(b))),pins:Object.fromEntries(paths.map((p,i)=>[p,createHash('sha256').update('blob '+bytes[i].length+'\0').update(bytes[i]).digest('hex')])),markdown:decode(read('docs/HSK1_FIELD_PROVENANCE_PILOT.md'))};
}
export function validateFieldMarkdown(d,md){return assertMarkdownSection(md,'Mẫu giải nghĩa theo ngữ cảnh','Kiểm định và giới hạn',renderFieldPilot(d));}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const args=process.argv.slice(2);if(args.length!==0&&(args.length!==2||args[0]!=='--reference'))throw Error('Usage: node scripts/check-hsk1-field-provenance-pilot.mjs [--reference path]');
 const {data,inputs,pins,markdown}=loadFieldPilot(),report=validateFieldPilot(data,inputs,pins);validateFieldMarkdown(data,markdown);
 if(args.length){const st=statSync(args[1]);if(!st.isFile()||st.size>8000000)throw Error('Invalid source file');const rows=referenceProjection(JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(readFileSync(args[1]))));if(createHash('sha256').update(JSON.stringify(rows),'utf8').digest('hex')!==data.referenceProjectionSha256)throw Error('Source projection hash mismatch');report.sourceCheck=verifyFieldReference(data,inputs,rows);}
 console.log(JSON.stringify(report,null,2));
}
