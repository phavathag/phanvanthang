// Editorial-only review manifest, choice-order revision candidate and spoken-script queue.
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
import {loadL4,validateL4,validateCoverage} from './check-hsk1-listening-l4.mjs';
const MANIFEST_BLOB='f93913c4e9c722e0b7a0e7c07a471ee332a2247a1cbf8703933a1f092e01a23d';
const BASELINE='752c78810de53a7a92cae596008199c88e2e7672c0431143a7e36adf8b98b928';
const SOURCE_PINS=[{"path":"docs/HSK1_READING_PILOT_01.json","gitBlob":"65a680f41b99ff9dd4243e65b1092cc55abb129a06b0d12ecd51ffb0fe620173"},{"path":"docs/HSK1_READING_PILOT_02.json","gitBlob":"8da94e84366a3f3b879fbb3e7648f0ea0ef07a78e4136b75ba74bf940713c468"},{"path":"docs/HSK1_READING_PILOT_03.json","gitBlob":"4fad866af7227723d50c005e4445a77f0029e094bfcb20d32934da67ecde09be"},{"path":"docs/HSK1_LISTENING_PILOT_01.json","gitBlob":"5fe12fff3a1313e8ed3185868f4f9bd80c55f9d2237c9a1b929505456166fabb"},{"path":"docs/HSK1_LISTENING_PILOT_02.json","gitBlob":"8bcb184ef67bd09d673a826a62153facb91287aec6b4cf97e75c2804d1a46385"},{"path":"docs/HSK1_LISTENING_PILOT_03.json","gitBlob":"6a0fe1f4d90b7fe8faabbacd837cb35323c35c2a0e1f3b6d3c058371d9964d75"},{"path":"docs/HSK1_LISTENING_PILOT_04.json","gitBlob":"1988f5bbaba102e9332be0d66f827e6908df214609cebd9028be6f5136cb7333"},{"path":"docs/HSK1_SOURCE_PROVENANCE.json","gitBlob":"015ca86385f65a060ad2ac0ea5e17e5e1b0dd99e4e6e6f6bc050b5eedb16ba85"},{"path":"docs/HSK3_EXAM_FORMAT_SNAPSHOT.json","gitBlob":"91944886f6e90781a3f3e4160fd86899385dcba14e83715b9fa7e8c27bf66774"}];
const REVIEW_DETAILS=[["L1","docs/HSK1_LISTENING_L1_REVIEW.md",["cyclic-key-pattern","picture-recognition","unequal-object-scale","audio-not-accepted"]],["L2","docs/HSK1_LISTENING_L2_REVIEW.md",["easy-information-type-distractors","audio-not-accepted"]],["L3","docs/HSK1_LISTENING_L3_REVIEW.md",["keyword-only-matching-risk","picture-recognition","shared-bank-elimination","audio-not-accepted"]],["L4","docs/HSK1_LISTENING_PILOT_04.md",["cyclic-key-pattern","cross-skill-option-overlap","audio-not-accepted"]],["R1","docs/HSK1_READING_R1_REVIEW.md",["picture-recognition","shared-bank-elimination","accessibility-not-accepted"]],["R2","docs/HSK1_READING_PILOT_01_REVIEW.md",["easy-information-type-distractors","shared-bank-elimination"]],["R3","docs/HSK1_READING_PILOT_02.md",["shared-bank-elimination","context-dependent-cloze"]],["R4","docs/HSK1_READING_PILOT_01_REVIEW.md",["cross-skill-option-overlap","direct-retrieval-distractors"]]];
function partsOf(d){
 return [d.l1.part,d.l2.part,d.l3.part,d.l4.part,d.r1.part,d.r24.parts[0],d.r3.part,d.r24.parts[1]];
}
function reorderChoices(item,order){
 const req=(v,msg)=>{if(!v)throw Error("Choice revision: "+msg)};
 req(Array.isArray(item.options)&&item.options.length===3&&item.options.every((o,i)=>o.id==="ABC"[i])&&/^[A-C]$/.test(item.answerId),"source bank");
 req(Array.isArray(order)&&order.length===3&&order.every(x=>typeof x==="string"&&/^[A-C]$/.test(x))&&new Set(order).size===3,"permutation");
 const options=order.map((sourceOptionId,i)=>({displayId:"ABC"[i],sourceOptionId,option:JSON.parse(JSON.stringify(item.options.find(o=>o.id===sourceOptionId)))}));
 const correctDisplayId=options.find(o=>o.sourceOptionId===item.answerId).displayId;
 return {options,correctDisplayId};
}
function buildAudioReviewQueue(d){
 const items=p=>[p.example,...p.items];
 const entry=(x,segments)=>({itemId:x.id,example:!Object.hasOwn(x,"slot"),segments});
 const segment=(role,f)=>({role,zh:f.zh});
 return [
  ...items(d.l1.part).map(x=>entry(x,[segment("prompt",x.script)])),
  ...items(d.l2.part).map(x=>entry(x,[segment("prompt",x.script)])),
  ...items(d.l3.part).map(x=>entry(x,x.turns.map(t=>segment(t.speaker,t.text)))),
  ...items(d.l4.part).map(x=>entry(x,[segment("narration",x.passage),segment("question",x.question)]))
 ];
}
function cyclicThree(keys){
 return keys.length>=5&&new Set(keys.slice(0,3)).size===3&&keys.slice(3).every((k,i)=>k===keys[i%3]);
}
function validateReview(m,d,provenance,observed,pins,details,baseline){
 const req=(v,msg)=>{if(!v)throw Error("HSK1 review: "+msg)};
 const exact=(v,k)=>v&&typeof v==="object"&&!Array.isArray(v)&&Object.keys(v).sort().join("|")===k.split("|").sort().join("|");
 const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 req(exact(m,"format|reviewedOn|baselineSha|status|approval|scope|sourcePins|review|choiceOrderRevision|audioPlan|sourceBlocker|gates")&&m.format==="pvt-hsk1-draft-review-v1"&&m.reviewedOn==="2026-12-05"&&m.baselineSha===baseline&&m.status==="draft"&&m.approval==="NOT IMPORTED / NOT APPROVED"&&m.scope==="editorial-qa-only","review boundary");
 req(Array.isArray(pins)&&pins.length===9&&pins.every(p=>exact(p,"path|gitBlob")&&/^docs\/[A-Z0-9_]+\.json$/.test(p.path)&&/^[a-f0-9]{64}$/.test(p.gitBlob))&&new Set(pins.map(p=>p.path)).size===9&&eq(m.sourcePins,pins)&&eq(observed,pins),"exact source pins");
 req(exact(m.gates,"semanticReview|pinyinReview|visualReview|accessibility|fullSample|rights|audioReview|deviceQA|timing|owner")&&Object.values(m.gates).every(x=>x==="pending"),"gates");
 req(Object.values(d).every(x=>x?.status==="draft"&&x.approval==="NOT IMPORTED / NOT APPROVED"&&Object.values(x.gates).every(v=>v==="pending")),"draft states");
 const b=m.sourceBlocker;
 req(exact(b,"archive|expectedBytes|lastObservedBytes|lastObservation|recheckedThisReview|status")&&b.archive==="HSK3.0.zip"&&b.expectedBytes===395322335&&provenance?.files?.find(x=>x.id==="sample-archive")?.bytes===b.expectedBytes&&b.lastObservedBytes===213532672&&b.lastObservation==="2026-12-04"&&b.recheckedThisReview===false&&b.status==="BLOCKED","archive evidence");
 const ap=m.audioPlan;
 req(exact(ap,"status|voiceMode|renderedAudio|remoteFallbackAllowed|playbackCount|timingVerified|deviceVerified|acceptedListeningItems")&&ap.status==="script-queue-only"&&ap.voiceMode==="local-mandarin-only"&&ap.renderedAudio===false&&ap.remoteFallbackAllowed===false&&ap.playbackCount===null&&ap.timingVerified===false&&ap.deviceVerified===false&&ap.acceptedListeningItems===0,"audio plan boundary");
 const parts=partsOf(d),ids=new Set(),itemsBySlot=new Map();
 req(Array.isArray(m.review)&&m.review.length===8&&details.length===8,"review part count");
 for(const [i,p] of parts.entries()){
  const row=m.review[i],[part,evidence,riskCodes]=details[i];
  req(exact(row,"part|state|evidence|riskCodes|items")&&row.part===part&&row.state==="ai-text-alt-review-only"&&row.evidence===evidence&&eq(row.riskCodes,riskCodes)&&p.part===i%4+1,"review row");
  req(Array.isArray(p.items)&&p.items.length===5&&Object.hasOwn(p,"example")===(i!==7),"part item count");
  const expected=[...(p.example?[p.example]:[]),...p.items].map(x=>({id:x.id,slot:x.slot??null}));
  req(eq(row.items,expected)&&p.items.every((x,j)=>x.slot===i*5+j+1),"review coverage");
  if(p.example)req(!Object.hasOwn(p.example,"slot"),"scored example");
  for(const x of expected){req(typeof x.id==="string"&&x.id.length>0&&!ids.has(x.id),"duplicate identity");ids.add(x.id);}
  for(const x of p.items)itemsBySlot.set(x.slot,x);
 }
 req(ids.size===47&&itemsBySlot.size===40,"item coverage");
 const revision=m.choiceOrderRevision;
 req(exact(revision,"status|identity|changes")&&revision.status==="candidate-not-applied-to-source"&&revision.identity==="preserve-source-option-id"&&Array.isArray(revision.changes)&&eq(revision.changes.map(x=>x.slot),[4,5,17,19]),"revision boundary");
 const orders=new Map();
 for(const x of revision.changes){
  const item=itemsBySlot.get(x.slot);
  req(exact(x,"slot|itemId|order")&&item?.id===x.itemId&&!orders.has(x.slot),"revision identity");
  const mapped=reorderChoices(item,x.order);
  req(mapped.correctDisplayId!==item.answerId&&mapped.options.every(o=>eq(o.option,item.options.find(s=>s.id===o.sourceOptionId))),"semantic mapping");
  orders.set(x.slot,x.order);
 }
 const counts=keys=>Object.fromEntries(["A","B","C"].map(k=>[k,keys.filter(x=>x===k).length]));
 const keyPatternAudit=[0,1,3,7].map(i=>{
  const p=parts[i],before=p.items.map(x=>x.answerId),after=p.items.map(x=>reorderChoices(x,orders.get(x.slot)??["A","B","C"]).correctDisplayId);
  const cycleBefore=cyclicThree(before),cycleAfter=cyclicThree(after);
  req(eq(counts(before),counts(after))&&cycleBefore===(i===0||i===3)&&!cycleAfter,"pattern or distribution");
  return {part:details[i][0],distribution:counts(after),cycleBefore,cycleAfter};
 });
 const queue=buildAudioReviewQueue(d);
 req(queue.length===24&&queue.filter(x=>x.example).length===4&&queue.flatMap(x=>x.segments).length===36&&new Set(queue.map(x=>x.itemId)).size===24,"audio queue coverage");
 req(queue.every((x,i)=>exact(x,"itemId|example|segments")&&x.segments.length===(i<12?1:2)&&x.segments.every(s=>exact(s,"role|zh")&&typeof s.zh==="string"&&s.zh.length>0)),"audio segment shape");
 req([d.l1,d.l2,d.l3,d.l4].every(x=>x.audioPolicy.status==="script-only"&&x.audioPolicy.renderedAudio===false&&x.audioPolicy.localVoiceVerified===false&&x.audioPolicy.remoteFallbackAllowed===false&&x.audioPolicy.playbackCount===null&&x.audioPolicy.timingVerified===false&&[x.part.example,...x.part.items].every(y=>y.audio===null)),"audio source boundary");
 return {format:"pvt-hsk1-draft-review-check-v1",reviewedParts:8,reviewedDraftSlots:40,reviewedExamples:7,reviewedItemIdentities:47,reviewScope:"AI_TEXT_ALT_ONLY",sourcePins:9,revisedChoiceItems:4,keyPatternAudit,cyclicPartsBefore:keyPatternAudit.filter(x=>x.cycleBefore).length,cyclicPartsAfter:keyPatternAudit.filter(x=>x.cycleAfter).length,audioQueueItems:queue.length,audioQueueExamples:4,spokenSegments:36,renderedAudioFiles:0,acceptedListeningItems:0,fullSampleVerified:false,scoringAllowed:false,integration:"BLOCKED",approval:"NOT IMPORTED / NOT APPROVED"};
}
export {partsOf,reorderChoices,buildAudioReviewQueue,cyclicThree,validateReview};
function gitBlob(bytes){return createHash('sha256').update('blob '+bytes.length+'\0').update(bytes).digest('hex');}
function readJson(path,pin){
 const bytes=readFileSync(new URL('../'+path,import.meta.url));
 if(gitBlob(bytes)!==pin)throw Error('Review input pin mismatch');
 return JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes));
}
export function loadReview(){
 const manifest=readJson('docs/HSK1_DRAFT_REVIEW_MANIFEST.json',MANIFEST_BLOB);
 const observed=SOURCE_PINS.map(p=>{readJson(p.path,p.gitBlob);return {...p}});
 const provenance=readJson('docs/HSK1_SOURCE_PROVENANCE.json',SOURCE_PINS.find(p=>p.path==='docs/HSK1_SOURCE_PROVENANCE.json').gitBlob);
 const {draft,snapshot,l1,l2,l3,pins,r1,r24,r3}=loadL4();
 validateL4(draft,snapshot,l1,l2,l3,pins);validateCoverage(r1,r24,r3,l1,l2,l3,draft);
 return {manifest,drafts:{r1,r24,r3,l1,l2,l3,l4:draft},provenance,observed,pins:SOURCE_PINS.map(p=>({...p})),details:JSON.parse(JSON.stringify(REVIEW_DETAILS)),baseline:BASELINE};
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 try{
  if(process.argv.length!==2)throw Error('Unexpected arguments');
  const {manifest,drafts,provenance,observed,pins,details,baseline}=loadReview();
  console.log(JSON.stringify(validateReview(manifest,drafts,provenance,observed,pins,details,baseline),null,2));
 }catch{console.error('FAIL: invalid review manifest, pinned sources or revision candidate; no approval.');process.exitCode=2;}
}
