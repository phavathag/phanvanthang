// Draft overlay integrity; never approval or a grammar parser.
import {readFileSync,statSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
import {referenceProjection} from './check-hsk1-crosswalk.mjs';
import {canonicalJson} from './check-hsk1-grammar-review.mjs';
function validate(d,a,prior){
 const req=(b,m)=>{if(!b)throw Error("Predicate supplement: "+m)};
 const equal=(x,y)=>JSON.stringify(x)===JSON.stringify(y);
 const clean=s=>s.normalize("NFC").replace(/[\p{P}\s]/gu,"").toLowerCase();
 const valid=s=>typeof s==="string"&&s.trim().length>0&&!/[\r\n|]/u.test(s);
 const exact=(x,k)=>x!==null&&typeof x==="object"&&!Array.isArray(x)&&Object.keys(x).sort().join("|")===k.split("|").sort().join("|");
 const gaps=["代词","数词","动词（单独）","形容词（单独）"];
 req(exact(d,"format|status|ordinalPolicy|baselineSha|auditRevision|unitId|reverseId|pdfPage|referenceProjectionSha256|examples|pendingGates")&&d.format==="pvt-hsk1-predicate-supplement-v1"&&d.status==="draft-not-approved"&&d.ordinalPolicy==="reference-id-only","draft boundary");
 req(d.baselineSha==="14465a0540f32daf495b9a9507eb0f85870b349cf52cf9552ee0f78823495a4b"&&d.auditRevision===a.revision&&d.referenceProjectionSha256===a.source.referenceProjectionSha256&&a.status==="draft-not-approved","stale baseline");
 const ar=a.rows.find(x=>x.unitId===d.unitId);
 req(ar?.reverseId==="R1-387-09"&&d.reverseId===ar.reverseId&&d.pdfPage===387&&d.pdfPage===ar.page&&ar.classification==="focus-gap"&&equal(ar.focusGap,gaps),"audit row");
 req(Array.isArray(prior)&&prior.length===7,"prior batches");
 const units=prior.flatMap(b=>b.units),old=units.flatMap(u=>u.examples);
 const ids=new Set(a.rows.flatMap(u=>[u.unitId,...u.exampleIds,...u.questionIds]));
 req(ids.size===253&&a.rows.length===35&&units.length===35&&old.length===109,"audit IDs and prior inventory");
 const unitMap=new Map(units.map(u=>[u.id,u]));
 req(unitMap.size===35&&a.rows.every(row=>{const u=unitMap.get(row.unitId);return u&&equal(u.examples.map(e=>e.id),row.exampleIds)&&equal(u.questions.map(q=>q.id),row.questionIds)}),"prior ID inventory");
 const sentences=new Set(old.map(e=>clean(e.hanzi))),triples=new Map(),reverseTokens=new Map();
 req(sentences.size===109,"duplicate sentence in prior");
 for(const e of old)for(const t of e.tokens){
  const pair=[t.hanzi,t.pinyin];
  req((!triples.has(t.referenceId)||equal(triples.get(t.referenceId),pair))&&(!reverseTokens.has(t.hanzi)||reverseTokens.get(t.hanzi)===t.referenceId),"prior reference conflict");
  triples.set(t.referenceId,pair);reverseTokens.set(t.hanzi,t.referenceId);
 }
 req(Array.isArray(d.examples)&&d.examples.length===4&&equal(d.examples.map(e=>e.gap),gaps),"four exact gaps");
 let tokens=0,spans=0;
 for(let i=0;i<4;i++){
  const e=d.examples[i],q=e.question,wanted="hsk1-grammar-predicate-supplement-"+String(i+1).padStart(2,"0");
  req(exact(e,"id|gap|status|hanzi|pinyin|meaningVi|contextVi|tokens|spans|explanationVi|question")&&exact(q,"id|status|promptVi|options|correctIndex|targetClause")&&e.id===wanted&&q.id===wanted+"-q"&&!ids.has(e.id)&&!ids.has(q.id)&&e.status==="pending"&&q.status==="pending","pending IDs");
  ids.add(e.id);ids.add(q.id);
  req([e.hanzi,e.pinyin,e.meaningVi,e.contextVi,e.explanationVi,q.promptVi].every(valid),"text");
  req(!sentences.has(clean(e.hanzi)),"duplicate sentence");sentences.add(clean(e.hanzi));
  req(Array.isArray(e.tokens)&&e.tokens.length>=2,"tokens");
  for(const t of e.tokens){
   req(exact(t,"hanzi|pinyin|referenceId")&&Number.isInteger(t.referenceId)&&t.referenceId>=1&&t.referenceId<=300&&valid(t.hanzi)&&valid(t.pinyin),"reference token");
   const pair=[t.hanzi,t.pinyin];req((!triples.has(t.referenceId)||equal(triples.get(t.referenceId),pair))&&(!reverseTokens.has(t.hanzi)||reverseTokens.get(t.hanzi)===t.referenceId),"reference ID conflict");
   triples.set(t.referenceId,pair);reverseTokens.set(t.hanzi,t.referenceId);tokens++;
  }
  req(clean(e.hanzi)===clean(e.tokens.map(t=>t.hanzi).join("")),"Hanzi mirror");
  req(Array.isArray(e.spans)&&e.spans.length>=1,"spans");
  let next=0;const clauses=[],pinyinClauses=[];
  for(const s of e.spans){
   req(Array.isArray(s)&&s.length===4&&s.every(Number.isInteger),"span shape");
   const [start,end,ps,pe]=s;req(start===next&&end<=e.tokens.length&&ps>start&&ps===end-1&&pe===end,"single-token predicate");
   clauses.push(e.tokens.slice(start,end).map(t=>t.hanzi).join(""));pinyinClauses.push(e.tokens.slice(start,end).map(t=>t.pinyin).join(" "));next=end;spans++;
  }
  req(next===e.tokens.length&&/^[。？]$/u.test(e.hanzi.slice(-1))&&e.hanzi===clauses.join("，")+e.hanzi.slice(-1),"clause boundaries");
  // This overlay uses four known sentences with source-token word boundaries, not a general Pinyin parser.
  const pinyin=pinyinClauses.join(", ");
  const expected=pinyin[0].toUpperCase()+pinyin.slice(1)+(e.hanzi.endsWith("？")?"?":".");
  req(e.pinyin.normalize("NFC")===expected.normalize("NFC"),"Pinyin token and clause mirror");
  req(Number.isInteger(q.targetClause)&&q.targetClause>=0&&q.targetClause<e.spans.length,"target clause");
  req(Array.isArray(q.options)&&q.options.length===3&&q.options.every(valid)&&new Set(q.options.map(clean)).size===3&&Number.isInteger(q.correctIndex)&&q.correctIndex>=0&&q.correctIndex<3,"options");
  req(q.options[q.correctIndex]===e.tokens[e.spans[q.targetClause][2]].hanzi,"answer span");
 }
 const gates=["independent-content-review","syllabus-provenance","rights","audio","device-qa","owner"];
 req(equal(d.pendingGates,gates.map(id=>({id,status:"pending",evidence:[]}))),"pending gates");
 return {integrity:"PASS",examples:4,questions:4,tokens,spans,priorExamples:old.length,reviewPending:8,gatesPending:6,approval:"NOT IMPORTED / NOT APPROVED"};
}
function verifyReference(d,rows){
 if(!Array.isArray(rows)||rows.length!==300||!rows.every((r,i)=>Array.isArray(r)&&r.length===6&&r[0]===i+1&&r[4]==="1"&&Array.isArray(r[3])))throw Error("Invalid source projection");
 const pos=["đại từ","số từ","động từ","tính từ"];let count=0;
 for(let i=0;i<d.examples.length;i++){
  const e=d.examples[i];for(const t of e.tokens){const r=rows[t.referenceId-1];if(r[1]!==t.hanzi||r[2]!==t.pinyin)throw Error("Source token mismatch");count++}
  for(const s of e.spans){const r=rows[e.tokens[s[2]].referenceId-1];if(!r[3].includes(pos[i]))throw Error("Source target POS mismatch")}
 }
 return {source:"MATCH",tokens:count};
}
function render(d){return d.examples.map(e=>[
 "### "+e.id+" — "+e.gap,"",`**${e.hanzi}** — ${e.pinyin} — ${e.meaningVi}`,"",e.contextVi,"",e.explanationVi,"",e.question.promptVi,"",...e.question.options.map((v,i)=>`${"ABC"[i]}. ${v}`),"",`Đáp án dự kiến: ${"ABC"[e.question.correctIndex]}. ${e.question.options[e.question.correctIndex]}.`,"","Trạng thái: pending."
].join("\n")).join("\n\n")}
function assertMarkdownSection(markdown,heading,nextHeading,body){
 if(typeof markdown!=="string")throw Error("Markdown section mismatch");
 const start="\n## "+heading+"\n",end="\n## "+nextHeading+"\n";
 const first=markdown.split(start),last=markdown.split(end);
 if(first.length!==2||last.length!==2)throw Error("Markdown section boundary mismatch");
 const tail=first[1].split(end);
 if(tail.length!==2||tail[0]!==body+"\n")throw Error("Markdown section content mismatch");
 return true;
}
function validateMarkdown(data,markdown){
 assertMarkdownSection(markdown,"Bản nháp","Rà soát biên tập 2026-12-04",render(data));
 const review="\n## Rà soát biên tập 2026-12-04\n",verification="\n## Kiểm định\n";
 const sections=markdown.split(review);
 if(sections.length!==2||markdown.split(verification).length!==2||!sections[1].includes(verification))throw Error("Markdown review section order mismatch");
 return true;
}
export {validate,verifyReference,render,assertMarkdownSection,validateMarkdown};
export function load(){
 const readText=p=>new TextDecoder('utf-8',{fatal:true}).decode(readFileSync(new URL('../'+p,import.meta.url)));
 const read=p=>JSON.parse(readText(p));
 const audit=read('docs/HSK1_GRAMMAR_PARTIAL_AUDIT.json'),prior=Array.from({length:7},(_,i)=>read('docs/HSK1_GRAMMAR_PARTIAL_BATCH_0'+(i+1)+'.json'));
 for(let i=0;i<7;i++)if(createHash('sha256').update(canonicalJson(prior[i]),'utf8').digest('hex')!==audit.pins['draft0'+(i+1)])throw Error('Prior draft pin mismatch');
 return {data:read('docs/HSK1_GRAMMAR_PREDICATE_SUPPLEMENT.json'),audit,prior,markdown:readText('docs/HSK1_GRAMMAR_PREDICATE_SUPPLEMENT.md')};
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const args=process.argv.slice(2);if(args.length!==0&&(args.length!==2||args[0]!=='--reference'))throw Error('Usage: node scripts/check-hsk1-grammar-predicate-supplement.mjs [--reference path]');
 const {data,audit,prior,markdown}=load(),report=validate(data,audit,prior);
 if(report.priorExamples!==109)throw Error('Prior inventory mismatch');
 validateMarkdown(data,markdown);
 report.sourceCheck='NOT_RUN';
 if(args.length){
  const st=statSync(args[1]);if(!st.isFile()||st.size>8000000)throw Error('Invalid source file');
  const rows=referenceProjection(JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(readFileSync(args[1]))));
  if(createHash('sha256').update(JSON.stringify(rows),'utf8').digest('hex')!==data.referenceProjectionSha256)throw Error('Source projection hash mismatch');
  report.sourceCheck=verifyReference(data,rows);
 }
 console.log(JSON.stringify(report,null,2));
}
