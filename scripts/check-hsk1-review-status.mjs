// Read-only status of local HSK1 review responses. Never imports, approves or stores review data.
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
import {readLocalReviewJson,runReviewCli} from './local-review-input.mjs';
import {checkGlossResponse} from './check-hsk1-gloss-review.mjs';
import {loadGlossOverlay,buildAdjudication,checkAdjudication} from './check-hsk1-gloss-editorial-overlay.mjs';
import {loadReviewPacket,packetFromLoaded,checkReviewResponse} from './check-hsk1-grammar-supplement-review-packet.mjs';
function summarizeReviewStatus(loaded,inputs={}){
 const req=(ok,msg)=>{if(!ok)throw Error("Review status: "+msg)},exact=(x,keys)=>x!==null&&typeof x==="object"&&!Array.isArray(x)&&Object.keys(x).every(k=>keys.includes(k));
 req(exact(inputs,["ab","c","supplement"]),"unknown input");
 const {packet,data,overlayRevision,supplement}=loaded;
 // A missing input is different from a submitted blank template.
 const hasAB=Object.hasOwn(inputs,"ab"),hasC=Object.hasOwn(inputs,"c"),hasSupplement=Object.hasOwn(inputs,"supplement");
 const ab=hasAB?inputs.ab.data:packet.template,abChecked=checkGlossResponse(ab,packet);
 const phaseA={expected:16,recorded:abChecked.phaseARecorded,pendingIds:ab.records.filter(r=>r.phaseA.proposedGlossVi==="").map(r=>r.senseId)};
 const phaseB={expected:16,recorded:abChecked.phaseBRecorded,pendingIds:ab.records.filter(r=>r.phaseB.verdict==="pending").map(r=>r.senseId),needsFixIds:abChecked.needsFix,uncertainIds:abChecked.uncertain};
 req(!hasC||(hasAB&&phaseA.recorded===16&&phaseB.recorded===16),"C requires complete A/B");
 const fieldIds=data.rows.flatMap(r=>r.patches.map(p=>r.senseId+":"+p.field));
 req(fieldIds.length===10&&new Set(fieldIds).size===10,"C inventory");
 let phaseC={inputState:phaseA.recorded===16&&phaseB.recorded===16?"NOT PROVIDED":"WAITING FOR A/B",expected:10,recorded:0,pendingIds:fieldIds,needsRewriteIds:[],uncertainIds:[]};
 if(hasC){
  const c=buildAdjudication(data,packet,ab,overlayRevision,inputs.ab.digest),checked=checkAdjudication(inputs.c.data,c),records=inputs.c.data.records;
  phaseC={inputState:checked.recordState,expected:10,recorded:checked.recorded,pendingIds:records.filter(r=>r.verdict==="pending").map(r=>r.fieldId),needsRewriteIds:records.filter(r=>r.verdict==="needs-rewrite").map(r=>r.fieldId),uncertainIds:records.filter(r=>r.verdict==="uncertain").map(r=>r.fieldId)};
 }
 const sr=hasSupplement?inputs.supplement.data:supplement.template,sChecked=checkReviewResponse(sr,supplement);
 const byKind=(kind,id)=>({expected:38,recorded:sr.rows.filter(r=>r[kind].verdict!=="pending").length,pendingIds:sr.rows.filter(r=>r[kind].verdict==="pending").map(r=>r[id]),needsFixIds:sr.rows.filter(r=>r[kind].verdict==="needs-fix").map(r=>r[id]),uncertainIds:sr.rows.filter(r=>r[kind].verdict==="uncertain").map(r=>r[id])});
 const language=byKind("example","exampleId"),questions={...byKind("question","questionId"),disagreementIds:sChecked.disagreementQuestionIds};
 req(language.recorded+questions.recorded===sChecked.recorded&&phaseA.recorded+phaseA.pendingIds.length===16&&phaseB.recorded+phaseB.pendingIds.length===16,"count mismatch");
 const anyIssue=phaseB.needsFixIds.length+phaseB.uncertainIds.length+phaseC.needsRewriteIds.length+phaseC.uncertainIds.length+language.needsFixIds.length+language.uncertainIds.length+questions.needsFixIds.length+questions.uncertainIds.length+questions.disagreementIds.length>0;
 const complete=phaseA.recorded===16&&phaseB.recorded===16&&phaseC.recorded===10&&language.recorded===38&&questions.recorded===38;
 const next=phaseA.recorded<16?"GLOSS_A":phaseB.recorded<16?"GLOSS_B":phaseC.recorded<10?"GLOSS_C":questions.recorded<38?"SUPPLEMENT_QUESTIONS":language.recorded<38?"SUPPLEMENT_LANGUAGE":anyIssue?"RESOLVE_REVIEW_FINDINGS":"VERIFY_EXTERNAL_GATES";
 return {format:"pvt-hsk1-local-review-status-v1",scope:"record-status-only-not-approval",gloss:{inputState:hasAB?abChecked.recordState:"NOT PROVIDED",phaseA,phaseB,phaseC},supplement:{inputState:hasSupplement?sChecked.recordState:"NOT PROVIDED",language,questions},allRecordsPresent:complete,findingsPresent:anyIssue,nextSuggestedStep:next,gates:["independent-content-review","syllabus-provenance","rights","audio","device-qa","owner"].map(id=>({id,status:"pending"})),independenceVerified:false,evidenceVerified:false,phaseOrderVerified:false,migration:"BLOCKED",approval:"NOT IMPORTED / NOT APPROVED"};
}
function parseStatusArgs(args){
 const out={},names={"--ab":"ab","--c":"c","--supplement":"supplement"};
 if(!Array.isArray(args)||args.length%2!==0)throw Error("Expected option and path pairs");
 for(let i=0;i<args.length;i+=2){const key=names[args[i]],value=args[i+1];if(!Object.hasOwn(names,args[i])||Object.hasOwn(out,key)||typeof value!=="string"||!value||value.startsWith("--"))throw Error("Invalid argument");out[key]=value}
 if(Object.hasOwn(out,"c")&&!Object.hasOwn(out,"ab"))throw Error("C requires A/B");
 return out;
}
export {summarizeReviewStatus,parseStatusArgs};
export function loadStatusInputs(){
 const loaded=loadGlossOverlay();
 return {...loaded,supplement:packetFromLoaded(loadReviewPacket())};
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 process.exitCode=runReviewCli(()=>{
  const paths=parseStatusArgs(process.argv.slice(2)),loaded=loadStatusInputs(),inputs={};
  for(const [key,path] of Object.entries(paths))inputs[key]=readLocalReviewJson(path);
  console.log(JSON.stringify(summarizeReviewStatus(loaded,inputs),null,2));
 });
}
