// Draft-only L4 validation and full HSK1 draft-slot coverage. No playback/scoring.
import {readFileSync,statSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
import {loadL3,validateL3,combinedFields as priorListeningFields} from './check-hsk1-listening-l3.mjs';
import {loadR1,validateR1,combinedFields as readingFields} from './check-hsk1-reading-r1.mjs';
import {verifyReadingFields,verifyProjectionHash} from './check-hsk1-reading-lexical.mjs';
import {referenceProjection} from './check-hsk1-crosswalk.mjs';
const DRAFT_BLOB='1988f5bbaba102e9332be0d66f827e6908df214609cebd9028be6f5136cb7333';
const SOURCE_PINS=["91944886f6e90781a3f3e4160fd86899385dcba14e83715b9fa7e8c27bf66774","6a0fe1f4d90b7fe8faabbacd837cb35323c35c2a0e1f3b6d3c058371d9964d75"];
function previewProjection(d){
 return {kind:"spoken-passage-draft-preview",playable:false,scoringAllowed:false,items:[d.part.example,...d.part.items].map(x=>({id:x.id,example:!Object.hasOwn(x,"slot"),options:x.options.map(o=>({id:o.id,zh:o.text.zh,pinyin:o.text.pinyin}))}))};
}
function listeningFields(d){return [d.part.example,...d.part.items].flatMap(x=>[x.passage,x.question,...x.options.map(o=>o.text)]);}
function validateL4(d,s,l1,l2,l3,pins){
 const req=(v,m)=>{if(!v)throw Error("L4 draft: "+m)};
 const exact=(v,k)=>v&&typeof v==="object"&&!Array.isArray(v)&&Object.keys(v).sort().join("|")===k.split("|").sort().join("|");
 const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 const str=(v,n)=>typeof v==="string"&&v.length>0&&v.length<=n&&v===v.trim();
 const norm=v=>v.normalize("NFC").replace(/[\s，。！？、；：,.!?;:]/gu,"");
 const root="pvt-hsk1-listening-pilot04";
 req(exact(d,"format|id|status|approval|origin|scope|snapshotBlob|priorL3Blob|sourceEvidence|audioPolicy|gates|vocabulary|part")&&d.format==="pvt-hsk1-listening-l4-v1"&&d.id===root&&d.status==="draft"&&d.approval==="NOT IMPORTED / NOT APPROVED"&&d.origin==="original-ai-draft"&&d.scope==="listening-part-4-script-only"&&eq([d.snapshotBlob,d.priorL3Blob],pins),"draft boundary");
 req(s?.levels?.[0]?.level==="1"&&s.levels[0].main.reading===20&&s.levels[0].main.listening===20&&s.levels[0].oral===null,"snapshot");
 req([l1,l2,l3].every((x,i)=>x?.id==="pvt-hsk1-listening-pilot0"+(i+1)&&x.status==="draft"&&x.approval==="NOT IMPORTED / NOT APPROVED"&&x.audioPolicy.status==="script-only")&&eq([l1,l2,l3].flatMap(x=>x.part.items.map(y=>y.slot)),Array.from({length:15},(_,i)=>i+1)),"prior boundary");
 const e=d.sourceEvidence;
 req(exact(e,"illustration|illustrationPdfPage|syllabus|vocabulary|fullSampleVerified|rawSourceIdentityVerified")&&e.illustration==="https://indopanda.co.id/wp-content/uploads/2026/01/HSK-3.0-HSK-1-Model-Test.pdf"&&e.illustrationPdfPage===4&&e.syllabus==="新版HSK考试大纲1219.pdf"&&e.vocabulary==="hsk3_all.json"&&e.fullSampleVerified===false&&e.rawSourceIdentityVerified===false,"source boundary");
 const ap=d.audioPolicy;
 req(exact(ap,"status|renderedAudio|localVoiceVerified|remoteFallbackAllowed|playbackCount|timingVerified")&&ap.status==="script-only"&&ap.renderedAudio===false&&ap.localVoiceVerified===false&&ap.remoteFallbackAllowed===false&&ap.playbackCount===null&&ap.timingVerified===false,"audio boundary");
 req(exact(d.gates,"languageReview|pinyinReview|accessibility|audioReview|fullSample|rights|owner")&&Object.values(d.gates).every(x=>x==="pending"),"gates");
 req(Array.isArray(d.vocabulary)&&d.vocabulary.length===53,"vocabulary");
 const vocab=new Map(),words=new Set(),used=new Set();let tokens=0,fields=0;
 for(const [i,v] of d.vocabulary.entries()){
  req(exact(v,"referenceId|hanzi|syllabusPdfPage")&&Number.isInteger(v.referenceId)&&v.referenceId>=1&&v.referenceId<=300&&(!i||d.vocabulary[i-1].referenceId<v.referenceId)&&/^\p{Script=Han}+$/u.test(v.hanzi)&&!words.has(v.hanzi)&&Number.isInteger(v.syllabusPdfPage)&&v.syllabusPdfPage>=80&&v.syllabusPdfPage<=87,"vocabulary row");
  vocab.set(v.referenceId,v.hanzi);words.add(v.hanzi);
 }
 function field(f){
  req(exact(f,"zh|pinyin|referenceIds")&&str(f.zh,200)&&/^[\p{Script=Han}，。！？、；：]+$/u.test(f.zh)&&str(f.pinyin,500)&&/^[\p{Script=Latin}\p{M}\s,.!?;:'’]+$/u.test(f.pinyin)&&/\p{Script=Latin}/u.test(f.pinyin)&&Array.isArray(f.referenceIds)&&f.referenceIds.length>0&&f.referenceIds.length<=100&&f.referenceIds.every(id=>Number.isInteger(id)&&vocab.has(id))&&f.referenceIds.map(id=>vocab.get(id)).join("")===norm(f.zh),"text field");
  fields++;tokens+=f.referenceIds.length;f.referenceIds.forEach(id=>used.add(id));
 }
 const q=d.part;
 req(exact(q,"part|kind|instructionVi|example|items")&&q.part===4&&q.kind==="per-item-spoken-passage-and-question"&&str(q.instructionVi,500)&&Array.isArray(q.items)&&q.items.length===5,"part");
 const prior=[l1,l2,l3].flatMap(x=>[x.part.example,...x.part.items]),ids=new Set(prior.map(x=>x.id)),spoken=new Set(prior.flatMap(x=>x.script?[norm(x.script.zh)]:x.turns.map(t=>norm(t.text.zh))));
 req(ids.size===18,"prior identities");
 const passages=new Set(),questions=new Set();
 for(const [i,x] of [q.example,...q.items].entries()){
  const slot=15+i,suffix=i?String(slot):"example";
  req(exact(x,i?"id|slot|passage|question|audio|options|answerId|feedbackVi":"id|passage|question|audio|options|answerId|feedbackVi")&&(!i||x.slot===slot)&&x.id===root+"-l4-"+suffix&&!ids.has(x.id)&&x.audio===null&&/^[A-C]$/.test(x.answerId)&&str(x.feedbackVi,500)&&Array.isArray(x.options)&&x.options.length===3,"item/audio/key");
  ids.add(x.id);field(x.passage);field(x.question);
  const a=norm(x.passage.zh),b=norm(x.question.zh);
  req(x.passage.zh.endsWith("。")&&!x.passage.zh.includes("？")&&x.question.zh.endsWith("？")&&x.question.zh.startsWith("说话人")&&a!==b&&!spoken.has(a)&&!spoken.has(b)&&!passages.has(a)&&!questions.has(b)&&!passages.has(b)&&!questions.has(a),"passage/question boundary");passages.add(a);questions.add(b);
  const choices=new Set();
  for(const [j,o] of x.options.entries()){req(exact(o,"id|text")&&o.id==="ABC"[j],"option");field(o.text);const n=norm(o.text.zh);req(!choices.has(n)&&n!==a&&n!==b,"duplicate or echoed option");choices.add(n);}
 }
 req(used.size===53&&tokens===135&&fields===30&&ids.size===24,"coverage");
 const preview=previewProjection(d);
 req(!preview.playable&&!preview.scoringAllowed&&preview.items.every(x=>exact(x,"id|example|options")&&x.options.every(o=>exact(o,"id|zh|pinyin"))),"preview");
 return {format:"pvt-hsk1-listening-l4-check-v1",scoredDraftItems:5,examples:1,options:18,textFields:fields,referenceIds:used.size,tokenOccurrences:tokens,combinedListeningScriptItems:20,missingListeningParts:[],structure:"PASS",audio:"SCRIPT_ONLY",fullSampleVerified:false,scoreConversionAllowed:false,integration:"BLOCKED",approval:"NOT IMPORTED / NOT APPROVED"};
}
function validateCoverage(r1,r24,r3,l1,l2,l3,l4){
 const req=(v,m)=>{if(!v)throw Error("HSK1 draft coverage: "+m)};
 const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 const documents=[r1,r24,r3,l1,l2,l3,l4];
 req(documents.every(x=>x?.status==="draft"&&x.approval==="NOT IMPORTED / NOT APPROVED"&&Object.values(x.gates).every(v=>v==="pending")),"draft boundary");
 const listening=[l1,l2,l3,l4].map(x=>x.part),reading=[r1.part,r24.parts[0],r3.part,r24.parts[1]];
 req(eq(listening.map(x=>x.part),[1,2,3,4])&&eq(reading.map(x=>x.part),[1,2,3,4]),"part order");
 const parts=[...listening,...reading],ids=new Set();let examples=0;
 for(const [i,p] of parts.entries()){
  req(Array.isArray(p.items)&&eq(p.items.map(x=>x.slot),Array.from({length:5},(_,j)=>i*5+j+1)),"slot coverage");
  req(Object.hasOwn(p,"example")===(i!==7),"example shape");
  for(const x of p.items){req(typeof x.id==="string"&&x.id.length>0&&!ids.has(x.id),"duplicate item identity");ids.add(x.id);if(i<4)req(x.audio===null,"unexpected audio");}
  if(i!==7){const x=p.example;req(x&&typeof x.id==="string"&&x.id.length>0&&!ids.has(x.id)&&!Object.hasOwn(x,"slot"),"example identity or scored slot");ids.add(x.id);examples++;if(i<4)req(x.audio===null,"unexpected example audio");}
 }
 req(ids.size===47&&examples===7&&[l1,l2,l3,l4].every(x=>x.audioPolicy.status==="script-only"&&x.audioPolicy.renderedAudio===false&&x.audioPolicy.localVoiceVerified===false&&x.audioPolicy.remoteFallbackAllowed===false&&x.audioPolicy.playbackCount===null&&x.audioPolicy.timingVerified===false),"audio/example boundary");
 return {listeningScriptSlots:20,readingDraftSlots:20,totalDraftSlots:40,examples,uniqueItemIds:ids.size,missingSlots:[],renderedAudioFiles:0,acceptedListeningItems:0,fullSampleVerified:false,scoringAllowed:false,integration:"BLOCKED",approval:"NOT IMPORTED / NOT APPROVED"};
}
export {previewProjection,listeningFields,validateL4,validateCoverage};
export function loadL4(){
 const bytes=readFileSync(new URL('../docs/HSK1_LISTENING_PILOT_04.json',import.meta.url));
 if(createHash('sha256').update('blob '+bytes.length+'\0').update(bytes).digest('hex')!==DRAFT_BLOB)throw Error('L4 draft pin mismatch');
 const l3=loadL3();validateL3(l3.draft,l3.snapshot,l3.l1,l3.l2,l3.observed,l3.pins,l3.sourcePins);
 const r=loadR1();validateR1(r.draft,r.snapshot,r.prior,r.r3,r.observed,r.pins,r.sourcePins);
 return {draft:JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes)),snapshot:l3.snapshot,l1:l3.l1,l2:l3.l2,l3:l3.draft,pins:SOURCE_PINS.slice(),r1:r.draft,r24:r.prior,r3:r.r3};
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 try{
  const args=process.argv.slice(2);
  if(args.length!==0&&(args.length!==2||args[0]!=='--reference'||!args[1]||args[1].startsWith('--')))throw Error('Invalid arguments');
  const {draft,snapshot,l1,l2,l3,pins,r1,r24,r3}=loadL4();
  const report=validateL4(draft,snapshot,l1,l2,l3,pins),coverage=validateCoverage(r1,r24,r3,l1,l2,l3,draft);
  let sourceCheck='NOT_RUN',lexical=null;
  if(args.length){const st=statSync(args[1]);if(!st.isFile()||st.size>8000000)throw Error('Invalid local reference');const bytes=readFileSync(args[1]);if(bytes.length>8000000)throw Error('Invalid local reference size');const rows=referenceProjection(JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes)));verifyProjectionHash(rows);
  const reading=readingFields(r24,r3,r1),listening=[...priorListeningFields(l1,l2,l3),...listeningFields(draft)];
  lexical={reading:verifyReadingFields(reading,rows),listening:verifyReadingFields(listening,rows),unionReferenceIds:new Set([...reading,...listening].flatMap(x=>x.referenceIds)).size};sourceCheck='MATCH_PINNED_PROJECTION';}
  console.log(JSON.stringify({...report,coverage,sourceCheck,lexical},null,2));
 }catch{console.error('FAIL: invalid L4, draft coverage or local source; no approval.');process.exitCode=2;}
}
