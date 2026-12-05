// Read-only editorial proposals and formative preview; no runtime integration or approval.
import {readFileSync,statSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
import {referenceProjection} from './check-hsk1-crosswalk.mjs';
import {assertMarkdownSection} from './check-hsk1-grammar-predicate-supplement.mjs';
function validateEditorial(d,drafts,sense,pins){
 const req=(b,m)=>{if(!b)throw Error("Editorial review: "+m)},eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b),exact=(x,k)=>x!==null&&typeof x==="object"&&!Array.isArray(x)&&Object.keys(x).sort().join("|")===k.split("|").sort().join("|"),valid=s=>typeof s==="string"&&s.trim().length>0&&s.length<=2000&&!/[\r\n|]/u.test(s),clone=x=>JSON.parse(JSON.stringify(x)),label=o=>typeof o==="string"?o:o.labelVi,get=(o,k)=>k.split(".").reduce((v,p)=>v[p],o);
 const names=["PREDICATE","INTERROGATIVE","PRONOUN","CLASSIFIER"],paths=names.map(n=>"docs/HSK1_GRAMMAR_"+n+"_SUPPLEMENT.json").concat("docs/HSK1_GRAMMAR_SENSE_INDEX_AUDIT.json");
 const expectedKeys=[[1,0,2,1],[1,0,2,2,1,0,1,2,0,0,2,1],[1,0,2,1,0,2,0,1,2,0,1,2,0,1,2,0],[1,0,2,0,2,1]];
 const patchFields={"PREDICATE-02":"contextVi","INTERROGATIVE-03":"question.options","INTERROGATIVE-10":"question.options","PRONOUN-06":"question.options","PRONOUN-07":"question.options","PRONOUN-11":"explanationVi","PRONOUN-12":"explanationVi","PRONOUN-14":"explanationVi","CLASSIFIER-05":"meaningVi"};
 req(exact(d,"format|status|reviewMode|baselineSha|ordinalPolicy|pins|source|assessmentPolicy|rows|pendingGates|approval")&&d.format==="pvt-hsk1-supplement-editorial-review-v1"&&d.status==="draft-not-approved"&&d.reviewMode==="same-conversation-ai-editorial"&&d.baselineSha==="c972afd82b67afbab36d5f354a781c1a08a78f149a83efa9c46bf47e061a8f27"&&d.ordinalPolicy==="reference-id-only"&&d.approval==="NOT IMPORTED / NOT APPROVED","draft boundary");
 req(exact(d.pins,paths.join("|"))&&exact(pins,paths.join("|"))&&paths.every(p=>/^[a-f0-9]{64}$/.test(pins[p])&&d.pins[p]===pins[p]),"snapshot pins");
 req(sense.status==="draft-not-approved"&&sense.inventory.verifiedDefinitions===0&&sense.inventory.unmappedLabels===3&&eq(d.source,{referenceProjectionSha256:sense.source.referenceProjectionSha256,level:1,wordCount:300,pinyinPolicy:"source-reading-preserved",numberedSenseDefinitions:"pending"}),"source boundary");
 req(eq(d.assessmentPolicy,{purpose:"formative-text-recognition-only",beforeAnswer:["hanzi","contextVi","promptVi","options"],afterAnswer:["meaningVi","explanationVi","pinyin"],audio:"pending",score:"not-hsk-exam"}),"assessment boundary");
 req(exact(drafts,names.join("|"))&&names.every((n,i)=>drafts[n].status==="draft-not-approved"&&drafts[n].examples.length===expectedKeys[i].length),"draft inventory");
 req(Array.isArray(d.rows)&&d.rows.length===38,"review inventory");
 const preview=[],ids=new Set(),sourceIds=new Set();let i=0,patches=0,tokens=0;
 for(let g=0;g<names.length;g++){const n=names[g];for(let j=0;j<expectedKeys[g].length;j++){
  const e=drafts[n].examples[j],row=d.rows[i++],q=e.question,key=n+"-"+String(j+1).padStart(2,"0"),expected=expectedKeys[g][j],field=patchFields[key];
  req(exact(row,"group|exampleId|questionId|status|decision|answerIndex|answerLabel|noteVi|patches")&&row.group===n&&row.exampleId===e.id&&row.questionId===q.id&&row.status==="pending"&&e.status==="pending"&&q.status==="pending"&&!ids.has(e.id)&&!ids.has(q.id),"row identity");ids.add(e.id);ids.add(q.id);
  req(Array.isArray(q.options)&&q.options.length===3&&q.correctIndex===expected&&row.answerIndex===expected&&row.answerLabel===label(q.options[expected])&&valid(row.noteVi),"answer evidence");
  req(row.decision===(field?"revise-draft":"retain-draft")&&Array.isArray(row.patches)&&row.patches.length===(field?1:0),"patch inventory");
  const revised=clone(e);
  if(field){const p=row.patches[0];req(exact(p,"field|before|after")&&p.field===field&&eq(p.before,get(e,field))&&!eq(p.before,p.after),"patch scope or stale original");
   if(field==="question.options"){
    req(Array.isArray(p.after)&&p.after.length===3&&p.after.every((o,k)=>typeof q.options[k]==="string"?valid(o):exact(o,"kind|labelVi")&&/^[a-z-]+$/.test(o.kind)&&valid(o.labelVi))&&new Set(p.after.map(o=>label(o).trim().normalize("NFC").toLowerCase())).size===3,"revised options");
    if(typeof q.options[expected]==="object")req(eq(p.after[expected],q.options[expected])&&new Set(p.after.map(o=>o.kind)).size===3,"correct option kind changed");
    else if(key!=="PRONOUN-07")req(p.after[expected]===q.options[expected],"correct label changed");
    else req(p.after[expected]==="Nhóm người đang nghe người nói","revised correct label");
    revised.question.options=clone(p.after);
   }else{req(valid(p.after),"revised text");revised[field]=p.after;}
   patches++;
  }
  req(revised.id===e.id&&revised.hanzi===e.hanzi&&eq(revised.tokens,e.tokens)&&revised.question.id===q.id&&revised.question.correctIndex===q.correctIndex&&revised.status==="pending"&&revised.question.status==="pending","immutable identity");
  for(const t of e.tokens){req(Number.isInteger(t.referenceId)&&t.referenceId>=1&&t.referenceId<=300,"token range");sourceIds.add(t.referenceId);tokens++}
  preview.push({exampleId:e.id,questionId:q.id,hanzi:e.hanzi,contextVi:revised.contextVi,promptVi:q.promptVi,options:revised.question.options.map(label)});
 }}
 req(patches===9&&ids.size===76&&tokens===178&&sourceIds.size===87,"inventory");
 req(eq(d.pendingGates,["independent-content-review","syllabus-provenance","rights","audio","device-qa","owner"].map(id=>({id,status:"pending",evidence:[]}))),"pending gates");
 return {report:{integrity:"PASS",examples:38,questions:38,proposedRevisions:9,retainedDrafts:29,tokens,distinctReferenceIds:sourceIds.size,sourceCheck:"NOT_RUN",approval:d.approval},preview};
}
function verifyEditorialReference(drafts,rows){
 if(!Array.isArray(rows)||rows.length!==300||!rows.every((r,i)=>Array.isArray(r)&&r.length===6&&r[0]===i+1&&r[4]==="1"))throw Error("Invalid source projection");
 let count=0;for(const d of Object.values(drafts))for(const e of d.examples)for(const t of e.tokens){const w=rows[t.referenceId-1];if(w[1]!==t.hanzi||w[2]!==t.pinyin)throw Error("Source token mismatch");count++}return {source:"MATCH",tokens:count};
}
function renderEditorial(d){
 const short=r=>r.group+"-"+r.exampleId.slice(-2);
 const val=v=>Array.isArray(v)?v.map(x=>typeof x==="string"?x:x.kind+": "+x.labelVi).join(" / "):v;
 return ["| ID | Khóa hiện tại | Nhận xét | Đề xuất |","|---|---|---|---|",...d.rows.map(r=>`| ${short(r)} | ${"ABC"[r.answerIndex]}: ${r.answerLabel} | ${r.noteVi} | ${r.decision} |`),"","### Thay đổi đề xuất (chưa áp dụng vào nguồn)","",...d.rows.flatMap(r=>r.patches.map(p=>`- ${short(r)} · ${p.field}: ${val(p.before)} → ${val(p.after)}`))].join("\n");
}
export {validateEditorial,verifyEditorialReference,renderEditorial};
export function validateEditorialMarkdown(d,md){return assertMarkdownSection(md,"Rà soát theo ID","Kiểm định và giới hạn",renderEditorial(d));}
export function loadEditorial(){
 const read=p=>readFileSync(new URL('../'+p,import.meta.url)),decode=b=>new TextDecoder('utf-8',{fatal:true}).decode(b);
 const names=['PREDICATE','INTERROGATIVE','PRONOUN','CLASSIFIER'],paths=names.map(n=>'docs/HSK1_GRAMMAR_'+n+'_SUPPLEMENT.json').concat('docs/HSK1_GRAMMAR_SENSE_INDEX_AUDIT.json');
 const bytes=Object.fromEntries(paths.map(p=>[p,read(p)])),pins=Object.fromEntries(paths.map(p=>[p,createHash('sha256').update('blob '+bytes[p].length+'\0','utf8').update(bytes[p]).digest('hex')]));
 const drafts=Object.fromEntries(names.map((n,i)=>[n,JSON.parse(decode(bytes[paths[i]]))])),sense=JSON.parse(decode(bytes[paths[4]]));
 return {data:JSON.parse(decode(read('docs/HSK1_GRAMMAR_SUPPLEMENT_EDITORIAL_REVIEW.json'))),drafts,sense,pins,markdown:decode(read('docs/HSK1_GRAMMAR_SUPPLEMENT_EDITORIAL_REVIEW.md'))};
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const args=process.argv.slice(2);if(args.length!==0&&!(args.length===1&&args[0]==='--preview')&&!(args.length===2&&args[0]==='--reference'))throw Error('Usage: node scripts/check-hsk1-grammar-supplement-editorial-review.mjs [--preview | --reference path]');
 const {data,drafts,sense,pins,markdown}=loadEditorial(),{report,preview}=validateEditorial(data,drafts,sense,pins);validateEditorialMarkdown(data,markdown);
 if(args[0]==='--reference'){const st=statSync(args[1]);if(!st.isFile()||st.size>8000000)throw Error('Invalid source file');const rows=referenceProjection(JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(readFileSync(args[1]))));if(createHash('sha256').update(JSON.stringify(rows),'utf8').digest('hex')!==data.source.referenceProjectionSha256)throw Error('Source projection hash mismatch');report.sourceCheck=verifyEditorialReference(drafts,rows);}
 console.log(JSON.stringify(args[0]==='--preview'?preview:report,null,2));
}
