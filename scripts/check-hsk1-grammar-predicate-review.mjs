// Read-only successor overlay; not approval or a new official grammar inventory.
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
import {load,validate,validateMarkdown,assertMarkdownSection} from './check-hsk1-grammar-predicate-supplement.mjs';
function validateReview(v,a,d,actualPins){
 const req=(b,m)=>{if(!b)throw Error("Predicate review: "+m)};
 const eq=(x,y)=>JSON.stringify(x)===JSON.stringify(y);
 const exact=(x,k)=>x!==null&&typeof x==="object"&&!Array.isArray(x)&&Object.keys(x).sort().join("|")===k.split("|").sort().join("|");
 const text=s=>typeof s==="string"&&s.trim().length>0&&s.length<=1000&&!/[\r\n|]/u.test(s);
 req(exact(v,"format|status|reviewMode|baselineSha|baseAuditRevision|unitId|reverseId|ordinalPolicy|pins|inventory|rows|gates")&&v.format==="pvt-hsk1-partial-audit-overlay-v2"&&v.status==="draft-not-approved"&&v.reviewMode==="same-session-ai-editorial"&&v.ordinalPolicy==="reference-id-only","review boundary");
 req(v.baselineSha==="cf5d4c94c7f5c1f6333eee1fc370705e84d75919f20d8e6e60998bc39fd1c778"&&v.baseAuditRevision===a.revision&&a.revision===d.auditRevision&&a.status==="draft-not-approved"&&d.status==="draft-not-approved","baseline revision");
 req(exact(v.pins,"audit|draft|markdown")&&exact(actualPins,"audit|draft|markdown")&&Object.keys(v.pins).every(k=>/^[a-f0-9]{64}$/.test(v.pins[k])&&v.pins[k]===actualPins[k]),"file pin mismatch");
 const row=a.rows.find(x=>x.unitId===v.unitId);
 req(row?.reverseId===v.reverseId&&v.unitId===d.unitId&&v.reverseId===d.reverseId&&row.classification==="focus-gap"&&eq(row.focusGap,d.examples.map(e=>e.gap)),"focus-gap retained");
 req(eq(a.inventory.reverse,{direct:30,partial:35,gap:9})&&eq(a.inventory.classifications,{"focus-gap":5,"sense-index":5,"sample-only":25}),"base scope");
 const x=a.inventory.totals;
 const inv={baseUnits:x.units,baseExamples:x.examples,baseQuestions:x.questions,basePending:x.pending,overlayExamples:d.examples.length,overlayQuestions:d.examples.length,overlayPendingRecords:d.examples.length*2,overlayPendingGates:d.pendingGates.length,coverageState:"focus-gap-retained"};
 req(eq(inv,{baseUnits:35,baseExamples:109,baseQuestions:109,basePending:288,overlayExamples:4,overlayQuestions:4,overlayPendingRecords:8,overlayPendingGates:6,coverageState:"focus-gap-retained"})&&exact(v.inventory,Object.keys(inv).join("|"))&&Object.keys(inv).every(k=>v.inventory[k]===inv[k]),"separate inventory");
 req(Array.isArray(v.rows)&&v.rows.length===4,"row count");
 for(let i=0;i<4;i++){const y=v.rows[i],e=d.examples[i];req(exact(y,"gap|exampleId|questionId|exampleStatus|questionStatus|finding")&&y.gap===e.gap&&y.exampleId===e.id&&y.questionId===e.question.id&&e.status==="pending"&&e.question.status==="pending"&&y.exampleStatus==="pending"&&y.questionStatus==="pending"&&text(y.finding),"row pending and identity")}
 const gates=["independent-content-review","syllabus-provenance","rights","audio","device-qa","owner"].map(id=>({id,status:"pending",evidence:[]}));
 req(eq(v.gates,gates)&&eq(d.pendingGates,gates),"gates pending");
 return {integrity:"PASS",basePending:288,overlayPending:14,rows:4,coverage:"focus-gap retained",approval:"NOT IMPORTED / NOT APPROVED"};
}
function renderReview(v){return ["| Tiểu dạng | Ví dụ / câu hỏi | Phát hiện biên tập | Trạng thái |","|---|---|---|---|",...v.rows.map(x=>`| ${x.gap} | ${x.exampleId} / ${x.questionId} | ${x.finding} | pending / pending |`)].join("\n")}
function validateReviewMarkdown(review,markdown){return assertMarkdownSection(markdown,"Rà soát theo ID","Biên giới kiểm duyệt",renderReview(review));}
export {validateReview,renderReview,validateReviewMarkdown};
export function loadReview(){
 const {data:draft,audit,prior,markdown}=load();
 validate(draft,audit,prior);
 validateMarkdown(draft,markdown);
 const files={"audit":"docs/HSK1_GRAMMAR_PARTIAL_AUDIT.json","draft":"docs/HSK1_GRAMMAR_PREDICATE_SUPPLEMENT.json","markdown":"docs/HSK1_GRAMMAR_PREDICATE_SUPPLEMENT.md"};
 const read=p=>readFileSync(new URL('../'+p,import.meta.url));
 const gitBlob=bytes=>createHash('sha256').update('blob '+bytes.length+'\0','utf8').update(bytes).digest('hex');
 const actualPins=Object.fromEntries(Object.entries(files).map(([k,p])=>[k,gitBlob(read(p))]));
 const decode=p=>new TextDecoder('utf-8',{fatal:true}).decode(read(p));
 return {review:JSON.parse(decode('docs/HSK1_GRAMMAR_PREDICATE_REVIEW.json')),audit,draft,actualPins,reviewMarkdown:decode('docs/HSK1_GRAMMAR_PREDICATE_REVIEW.md')};
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 if(process.argv.length!==2)throw Error('No arguments accepted');
 const {review,audit,draft,actualPins,reviewMarkdown}=loadReview();
 const result=validateReview(review,audit,draft,actualPins);
 validateReviewMarkdown(review,reviewMarkdown);
 console.log(JSON.stringify(result,null,2));
}
