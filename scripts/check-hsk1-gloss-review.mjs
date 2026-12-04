// Draft-only local glossary review. Never imports or approves content.
import {readFileSync,statSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
import {loadFieldPilot,validateFieldPilot,validateFieldMarkdown,verifyFieldReference} from './check-hsk1-field-provenance-pilot.mjs';
import {referenceProjection} from './check-hsk1-crosswalk.mjs';
const REVISION='4ce09c1c41aa7ae864f0a20a5303032e3bf3a71606344e2e62f88147e8e89983';
function buildGlossReview(data,examples,revision){
 const req=(b,m)=>{if(!b)throw Error("Gloss review: "+m)};
 req(/^[a-f0-9]{64}$/.test(revision)&&data.approval==="NOT IMPORTED / NOT APPROVED"&&data.status==="draft-not-approved","draft or revision");
 const byId=new Map(examples.map(e=>[e.id,e])),a=[],b=[],records=[];
 req(byId.size===38&&examples.length===38&&data.rows.length===12,"inventory");
 for(const r of data.rows)for(const [i,s] of r.senses.entries()){
  const senseId=`${r.referenceId}:${i+1}`,linked=s.exampleIds.map(id=>byId.get(id));
  req(linked.length>0&&new Set(s.exampleIds).size===linked.length&&linked.every(e=>e&&e.tokens.some(t=>t.referenceId===r.referenceId&&t.hanzi===r.hanzi&&t.pinyin===r.pinyin)),"example link");
  const common={senseId,referenceId:r.referenceId,hanzi:r.hanzi};
  a.push({...common,examples:linked.map(e=>({exampleId:e.id,hanzi:e.hanzi}))});
  b.push({...common,pinyin:r.pinyin,kind:s.kind,glossVi:s.glossVi,usageVi:s.usageVi,readingOrPosNote:r.readingOrPosNote,cedictLines:[...r.cedictLines],webUrl:r.webUrl,examples:linked.map(e=>({exampleId:e.id,hanzi:e.hanzi,contextVi:e.contextVi,meaningVi:e.meaningVi}))});
  records.push({senseId,phaseA:{proposedGlossVi:"",noteVi:"",evidence:[]},phaseB:{verdict:"pending",noteVi:"",evidence:[]}});
 }
 req(records.length===16&&new Set(records.map(r=>r.senseId)).size===16&&a.reduce((n,r)=>n+r.examples.length,0)===17,"sense/link count");
 const wrap=(phase,items)=>({format:"pvt-hsk1-gloss-review-v1",revision,phase,items,approval:"NOT IMPORTED / NOT APPROVED"});
 return {phaseA:wrap("A-interpret-before-candidate",a),phaseB:wrap("B-context-and-candidate",b),template:{format:"pvt-hsk1-gloss-response-v1",revision,records},report:{integrity:"PASS",words:12,senses:16,links:17,phaseARecorded:0,phaseBRecorded:0,rights:"pending",independenceVerified:false,evidenceVerified:false,migration:"BLOCKED",approval:"NOT IMPORTED / NOT APPROVED"}};
}
function checkGlossResponse(response,packet){
 const req=(b,m)=>{if(!b)throw Error("Gloss response: "+m)},exact=(x,k)=>x!==null&&typeof x==="object"&&!Array.isArray(x)&&Object.keys(x).sort().join("|")===k.split("|").sort().join("|"),valid=s=>typeof s==="string"&&s.trim().length>0&&s.length<=2000&&!/[\u0000-\u001f\u007f]/u.test(s),evidence=v=>Array.isArray(v)&&v.length>=1&&v.length<=8&&v.every(valid)&&new Set(v).size===v.length;
 req(exact(response,"format|revision|records")&&response.format===packet.template.format&&response.revision===packet.template.revision&&Array.isArray(response.records)&&response.records.length===16,"revision or count");
 let phaseARecorded=0,phaseBRecorded=0;const needsFix=[],uncertain=[];
 for(let i=0;i<16;i++){
  const r=response.records[i],a=r?.phaseA,b=r?.phaseB;
  req(exact(r,"senseId|phaseA|phaseB")&&r.senseId===packet.template.records[i].senseId,"identity or order");
  req(exact(a,"proposedGlossVi|noteVi|evidence")&&exact(b,"verdict|noteVi|evidence")&&["pending","retain","needs-fix","uncertain"].includes(b.verdict),"record shape");
  const emptyA=a.proposedGlossVi===""&&a.noteVi===""&&Array.isArray(a.evidence)&&a.evidence.length===0;
  if(!emptyA){req(valid(a.proposedGlossVi)&&valid(a.noteVi)&&evidence(a.evidence),"phase A evidence");phaseARecorded++}
  if(b.verdict==="pending"){req(b.noteVi===""&&Array.isArray(b.evidence)&&b.evidence.length===0,"pending B must be empty");continue}
  req(!emptyA&&valid(b.noteVi)&&evidence(b.evidence),"phase A required or B evidence");phaseBRecorded++;
  if(b.verdict==="needs-fix")needsFix.push(r.senseId);if(b.verdict==="uncertain")uncertain.push(r.senseId);
 }
 return {...packet.report,phaseARecorded,phaseBRecorded,phaseAPending:16-phaseARecorded,phaseBPending:16-phaseBRecorded,needsFix,uncertain,phaseOrderVerified:false,recordState:phaseARecorded===0?"EMPTY":phaseBRecorded===16?"RECORDS_COMPLETE":"PARTIAL"};
}
function findExactGlossMatches(data,rows){
 const normalize=s=>s.normalize("NFC").trim().replace(/\s+/gu," ").toLowerCase(),hits=[];
 if(!Array.isArray(rows)||rows.length!==300||!rows.every((r,i)=>Array.isArray(r)&&r.length===6&&r[0]===i+1&&r[4]==="1"&&typeof r[5]==="string"))throw Error("Invalid reference projection");
 for(const r of data.rows){const w=rows[r.referenceId-1];if(w[1]!==r.hanzi||w[2]!==r.pinyin)throw Error("Gloss source mismatch");for(const [i,s] of r.senses.entries())if(normalize(s.glossVi)===normalize(w[5]))hits.push({senseId:`${r.referenceId}:${i+1}`,referenceId:r.referenceId,kind:s.kind})}
 return {comparison:"full-string-only-not-rights-proof",matches:hits.length,matchedSenseIds:hits,rights:"pending",migration:"BLOCKED"};
}
export {buildGlossReview,checkGlossResponse,findExactGlossMatches};
export function loadGlossReview(){
 const bytes=readFileSync(new URL('../docs/HSK1_FIELD_PROVENANCE_PILOT.json',import.meta.url));
 const hash=createHash('sha256').update('blob '+bytes.length+'\0').update(bytes).digest('hex');
 if(hash!==REVISION)throw Error('Gloss pilot revision mismatch');
 const w=loadFieldPilot();if(JSON.stringify(w.data)!==JSON.stringify(JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes))))throw Error('Gloss pilot snapshot changed');
 validateFieldPilot(w.data,w.inputs,w.pins);validateFieldMarkdown(w.data,w.markdown);
 return {packet:buildGlossReview(w.data,w.inputs.slice(5).flatMap(x=>x.examples),hash),data:w.data,inputs:w.inputs};
}
function readJson(path,max){const s=statSync(path);if(!s.isFile()||s.size>max)throw Error('Invalid input file');return JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(readFileSync(path)))}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const args=process.argv.slice(2);if(args.length!==0&&!(args.length===1&&['--phase-a','--phase-b','--template'].includes(args[0]))&&!(args.length===2&&['--check-response','--match-ids'].includes(args[0])))throw Error('Usage: node scripts/check-hsk1-gloss-review.mjs [--phase-a | --phase-b | --template | --check-response path | --match-ids private-source-path]');
 const {packet,data,inputs}=loadGlossReview();let out=packet.report;
 if(args[0]==='--phase-a')out=packet.phaseA;
 if(args[0]==='--phase-b')out=packet.phaseB;
 if(args[0]==='--template')out=packet.template;
 if(args[0]==='--check-response')out=checkGlossResponse(readJson(args[1],1000000),packet);
 if(args[0]==='--match-ids'){
  const rows=referenceProjection(readJson(args[1],8000000));
  if(createHash('sha256').update(JSON.stringify(rows),'utf8').digest('hex')!==data.referenceProjectionSha256)throw Error('Source projection hash mismatch');
  const checked=verifyFieldReference(data,inputs,rows);out=findExactGlossMatches(data,rows);if(out.matches!==checked.exactFullGlossMatches)throw Error('Gloss comparison count mismatch');
 }
 console.log(JSON.stringify(out,null,2));
}
