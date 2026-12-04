// Local read-only review projections; never import, approve, or verify reviewer independence.
import {readFileSync,statSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
import {loadEditorial,validateEditorial,validateEditorialMarkdown} from './check-hsk1-grammar-supplement-editorial-review.mjs';
function buildReviewPacket(m,data,drafts,sense,base,pins,editorial){
 const req=(b,s)=>{if(!b)throw Error("Review packet: "+s)},eq=(x,y)=>JSON.stringify(x)===JSON.stringify(y),exact=(x,k)=>x!==null&&typeof x==="object"&&!Array.isArray(x)&&Object.keys(x).sort().join("|")===k.split("|").sort().join("|"),clone=x=>JSON.parse(JSON.stringify(x)),label=o=>typeof o==="string"?o:o.labelVi;
 const names=["PREDICATE","INTERROGATIVE","PRONOUN","CLASSIFIER"],ep="docs/HSK1_GRAMMAR_SUPPLEMENT_EDITORIAL_REVIEW.json",paths=[ep,...names.map(n=>"docs/HSK1_GRAMMAR_"+n+"_SUPPLEMENT.json"),"docs/HSK1_GRAMMAR_SENSE_INDEX_AUDIT.json","docs/HSK1_GRAMMAR_PARTIAL_AUDIT.json"];
 const scope={examples:38,questions:38,revisions:9,retainedDrafts:29,basePending:288,overlayPending:{predicate:14,interrogative:30,pronoun:38,classifier:18},numberedDefinitionsVerified:0},gateIds=["independent-content-review","syllabus-provenance","rights","audio","device-qa","owner"];
 req(exact(m,"format|status|baselineSha|revision|pins|scope|policy|gates")&&m.format==="pvt-hsk1-supplement-review-packet-v1"&&m.status==="draft-not-approved"&&m.baselineSha==="3b68b7e5e3c72d480d89e58dbaa9d56bd336837683806aa7f1563517c5a89663","draft boundary");
 req(exact(m.pins,paths.join("|"))&&exact(pins,paths.join("|"))&&paths.every(p=>/^[a-f0-9]{64}$/.test(pins[p])&&m.pins[p]===pins[p])&&m.revision===pins[ep],"snapshot pins");
 req(eq(m.scope,scope)&&base.status==="draft-not-approved"&&base.inventory.totals.pending===288&&eq(base.inventory.reverse,{direct:30,partial:35,gap:9})&&sense.status==="draft-not-approved"&&sense.inventory.verifiedDefinitions===0,"scope");
 req(eq(m.policy,{phaseA:"answer-before-viewing-key",phaseB:"review-language-and-evidence",response:"local-only",integration:"BLOCKED",approval:"NOT IMPORTED / NOT APPROVED"}),"policy");
 req(Array.isArray(m.gates)&&m.gates.length===6&&m.gates.every((g,i)=>exact(g,"id|required|status|evidence")&&g.id===gateIds[i]&&typeof g.required==="string"&&g.required.trim().length>0&&g.status==="pending"&&Array.isArray(g.evidence)&&g.evidence.length===0),"pending gates");
 req(editorial.report.integrity==="PASS"&&editorial.report.examples===38&&editorial.report.questions===38&&editorial.report.proposedRevisions===9&&editorial.report.approval==="NOT IMPORTED / NOT APPROVED","editorial prerequisite");
 const originals=JSON.stringify(drafts),phaseA=[],phaseB=[],keys=[],rows=[];let i=0,changes=0;
 for(const n of names)for(const e of drafts[n].examples){
  const row=data.rows[i++],rev=clone(e);req(row.exampleId===e.id&&row.questionId===e.question.id,"row identity");
  for(const p of row.patches){
   if(p.field==="question.options"){req(eq(rev.question.options,p.before),"stale options");rev.question.options=clone(p.after);}
   else{req(["contextVi","explanationVi","meaningVi"].includes(p.field)&&eq(rev[p.field],p.before),"stale or unsafe patch");rev[p.field]=p.after;}
   changes++;
  }
  req(rev.id===e.id&&rev.hanzi===e.hanzi&&eq(rev.tokens,e.tokens)&&rev.question.id===e.question.id&&rev.question.correctIndex===e.question.correctIndex&&rev.status==="pending"&&rev.question.status==="pending","identity boundary");
  phaseA.push({exampleId:e.id,questionId:e.question.id,hanzi:rev.hanzi,contextVi:rev.contextVi,promptVi:rev.question.promptVi,options:rev.question.options.map(label)});
  phaseB.push({exampleId:e.id,hanzi:rev.hanzi,pinyin:rev.pinyinStandard??rev.pinyin,meaningVi:rev.meaningVi,contextVi:rev.contextVi,explanationVi:rev.explanationVi,tokens:rev.tokens});
  keys.push({questionId:e.question.id,index:rev.question.correctIndex});
  rows.push({exampleId:e.id,questionId:e.question.id,example:{verdict:"pending",noteVi:"",evidence:[]},question:{verdict:"pending",selectedIndex:null,noteVi:"",evidence:[]}});
 }
 req(i===38&&changes===9&&eq(phaseA,editorial.preview)&&JSON.stringify(drafts)===originals,"projection consistency");
 const wrap=(phase,items)=>({format:"pvt-hsk1-review-packet-v1",revision:m.revision,phase,approval:m.policy.approval,items});
 return {report:{integrity:"PASS",examples:38,questions:38,proposedRevisions:9,reviewRecords:76,submittedRecords:0,pendingGates:6,integration:"BLOCKED",approval:m.policy.approval},phaseA:wrap("A-questions",phaseA),phaseB:wrap("B-language",phaseB),template:{format:"pvt-hsk1-review-response-v1",revision:m.revision,rows},keys};
}
function checkReviewResponse(response,packet){
 const req=(b,s)=>{if(!b)throw Error("Review response: "+s)},exact=(x,k)=>x!==null&&typeof x==="object"&&!Array.isArray(x)&&Object.keys(x).sort().join("|")===k.split("|").sort().join("|"),text=s=>typeof s==="string"&&s.trim().length>0&&s.length<=2000&&!/[\u0000-\u001f\u007f]/u.test(s);
 req(exact(response,"format|revision|rows")&&response.format===packet.template.format&&response.revision===packet.template.revision&&Array.isArray(response.rows)&&response.rows.length===38,"revision or row count");
 let pending=0,recorded=0,needsFix=0,uncertain=0,selected=0;const disagreements=[],unresolved=[];
 for(let i=0;i<38;i++){
  const r=response.rows[i],t=packet.template.rows[i];
  req(exact(r,"exampleId|questionId|example|question")&&r.exampleId===t.exampleId&&r.questionId===t.questionId,"row identity or order");
  for(const kind of ["example","question"]){
   const v=r[kind],q=kind==="question";
   req(exact(v,q?"verdict|selectedIndex|noteVi|evidence":"verdict|noteVi|evidence")&&["pending","retain","needs-fix","uncertain"].includes(v.verdict)&&Array.isArray(v.evidence),"record shape");
   if(q)req(v.selectedIndex===null||(Number.isInteger(v.selectedIndex)&&v.selectedIndex>=0&&v.selectedIndex<3),"answer range");
   if(v.verdict==="pending"){req(v.noteVi===""&&v.evidence.length===0&&(!q||v.selectedIndex===null),"pending record must be empty");pending++;continue}
   req(text(v.noteVi)&&v.evidence.length>=1&&v.evidence.length<=8&&v.evidence.every(text)&&new Set(v.evidence).size===v.evidence.length,"missing or invalid evidence");
   if(q&&v.verdict==="retain")req(v.selectedIndex!==null,"retained question needs answer");
   recorded++;
   if(v.verdict==="needs-fix")needsFix++;if(v.verdict==="uncertain")uncertain++;
   if(v.verdict!=="retain")unresolved.push(q?r.questionId:r.exampleId);
   if(q&&v.selectedIndex!==null){selected++;if(v.selectedIndex!==packet.keys[i].index)disagreements.push(r.questionId);}
  }
 }
 return {integrity:"PASS",recordState:recorded===0?"EMPTY":pending?"PARTIAL":"RECORDS_COMPLETE",records:76,recorded,pending,needsFix,uncertain,selectedQuestions:selected,disagreementQuestionIds:disagreements,unresolvedRecordIds:unresolved,independenceVerified:false,evidenceVerified:false,pendingGates:6,integration:"BLOCKED",approval:"NOT IMPORTED / NOT APPROVED"};
}
export {buildReviewPacket,checkReviewResponse};
export function loadReviewPacket(){
 const w=loadEditorial(),editorial=validateEditorial(w.data,w.drafts,w.sense,w.pins);validateEditorialMarkdown(w.data,w.markdown);
 const read=p=>readFileSync(new URL('../'+p,import.meta.url)),decode=b=>new TextDecoder('utf-8',{fatal:true}).decode(b);
 const ep='docs/HSK1_GRAMMAR_SUPPLEMENT_EDITORIAL_REVIEW.json',bp='docs/HSK1_GRAMMAR_PARTIAL_AUDIT.json',e=read(ep),b=read(bp),hash=v=>createHash('sha256').update('blob '+v.length+'\0','utf8').update(v).digest('hex');
 if(JSON.stringify(JSON.parse(decode(e)))!==JSON.stringify(w.data))throw Error('Editorial snapshot changed');
 const pins={ [ep]:hash(e),...w.pins,[bp]:hash(b)};
 return {manifest:JSON.parse(decode(read('docs/HSK1_GRAMMAR_SUPPLEMENT_REVIEW_PACKET.json'))),data:w.data,drafts:w.drafts,sense:w.sense,base:JSON.parse(decode(b)),pins,editorial};
}
export function packetFromLoaded(w){return buildReviewPacket(w.manifest,w.data,w.drafts,w.sense,w.base,w.pins,w.editorial);}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const args=process.argv.slice(2);
 if(args.length!==0&&!(args.length===1&&['--phase-a','--phase-b','--template'].includes(args[0]))&&!(args.length===2&&args[0]==='--check-response'))throw Error('Usage: node scripts/check-hsk1-grammar-supplement-review-packet.mjs [--phase-a | --phase-b | --template | --check-response path]');
 const p=packetFromLoaded(loadReviewPacket());let out=p.report;
 if(args[0]==='--phase-a')out=p.phaseA;
 if(args[0]==='--phase-b')out=p.phaseB;
 if(args[0]==='--template')out=p.template;
 if(args[0]==='--check-response'){
  const st=statSync(args[1]);if(!st.isFile()||st.size>1000000)throw Error('Invalid response file');
  const raw=new TextDecoder('utf-8',{fatal:true}).decode(readFileSync(args[1]));
  out=checkReviewResponse(JSON.parse(raw),p);
 }
 console.log(JSON.stringify(out,null,2));
}
