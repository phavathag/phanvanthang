// Draft-only L2 response choice validation. No runtime audio or scoring.
import {readFileSync,statSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
import {loadL1,validateL1} from './check-hsk1-listening-l1.mjs';
import {verifyReadingFields,verifyProjectionHash} from './check-hsk1-reading-lexical.mjs';
import {referenceProjection} from './check-hsk1-crosswalk.mjs';
const DRAFT_BLOB='8bcb184ef67bd09d673a826a62153facb91287aec6b4cf97e75c2804d1a46385';
const SOURCE_PINS=["91944886f6e90781a3f3e4160fd86899385dcba14e83715b9fa7e8c27bf66774","5fe12fff3a1313e8ed3185868f4f9bd80c55f9d2237c9a1b929505456166fabb"];
function previewProjection(d){
 return {kind:"text-response-draft-preview",playable:false,scoringAllowed:false,items:[d.part.example,...d.part.items].map(x=>({id:x.id,example:!Object.hasOwn(x,"slot"),options:x.options.map(o=>({id:o.id,zh:o.text.zh,pinyin:o.text.pinyin}))}))};
}
function listeningFields(d){return [d.part.example,...d.part.items].flatMap(x=>[x.script,...x.options.map(o=>o.text)]);}
function validateL2(d,s,p,pins){
 const req=(v,m)=>{if(!v)throw Error("L2 draft: "+m)};
 const exact=(v,k)=>v&&typeof v==="object"&&!Array.isArray(v)&&Object.keys(v).sort().join("|")===k.split("|").sort().join("|");
 const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 const str=(v,n)=>typeof v==="string"&&v.length>0&&v.length<=n&&v===v.trim();
 const norm=v=>v.normalize("NFC").replace(/[\s，。！？、；：,.!?;:]/gu,"");
 const root="pvt-hsk1-listening-pilot02";
 req(exact(d,"format|id|status|approval|origin|scope|snapshotBlob|priorL1Blob|sourceEvidence|audioPolicy|gates|vocabulary|part")&&d.format==="pvt-hsk1-listening-l2-v1"&&d.id===root&&d.status==="draft"&&d.approval==="NOT IMPORTED / NOT APPROVED"&&d.origin==="original-ai-draft"&&d.scope==="listening-part-2-script-only"&&eq([d.snapshotBlob,d.priorL1Blob],pins),"draft boundary");
 req(s?.levels?.[0]?.level==="1"&&s.levels[0].main.reading===20&&s.levels[0].main.listening===20&&s.levels[0].oral===null,"snapshot");
 req(p?.id==="pvt-hsk1-listening-pilot01"&&p.status==="draft"&&p.approval==="NOT IMPORTED / NOT APPROVED"&&eq(p.part.items.map(x=>x.slot),[1,2,3,4,5])&&p.audioPolicy.status==="script-only","prior L1 boundary");
 const e=d.sourceEvidence;
 req(exact(e,"illustration|illustrationPdfPage|syllabus|vocabulary|fullSampleVerified|rawSourceIdentityVerified")&&e.illustration==="https://indopanda.co.id/wp-content/uploads/2026/01/HSK-3.0-HSK-1-Model-Test.pdf"&&e.illustrationPdfPage===3&&e.syllabus==="新版HSK考试大纲1219.pdf"&&e.vocabulary==="hsk3_all.json"&&e.fullSampleVerified===false&&e.rawSourceIdentityVerified===false,"source boundary");
 const ap=d.audioPolicy;
 req(exact(ap,"status|renderedAudio|localVoiceVerified|remoteFallbackAllowed|playbackCount|timingVerified")&&ap.status==="script-only"&&ap.renderedAudio===false&&ap.localVoiceVerified===false&&ap.remoteFallbackAllowed===false&&ap.playbackCount===null&&ap.timingVerified===false,"audio boundary");
 req(exact(d.gates,"languageReview|pinyinReview|accessibility|audioReview|fullSample|rights|owner")&&Object.values(d.gates).every(x=>x==="pending"),"gates");
 req(Array.isArray(d.vocabulary)&&d.vocabulary.length===50,"vocabulary");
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
 req(exact(q,"part|kind|instructionVi|example|items")&&q.part===2&&q.kind==="per-item-three-text-response-choice"&&str(q.instructionVi,500)&&Array.isArray(q.items)&&q.items.length===5,"part");
 const old=[p.part.example,...p.part.items],ids=new Set(old.map(x=>x.id)),prompts=new Set(old.map(x=>norm(x.script.zh)));
 req(ids.size===6&&prompts.size===6,"prior L1 IDs");
 for(const [i,x] of [q.example,...q.items].entries()){
  const slot=5+i,suffix=i?String(slot).padStart(2,"0"):"example";
  req(exact(x,i?"id|slot|script|audio|options|answerId|feedbackVi":"id|script|audio|options|answerId|feedbackVi")&&(!i||x.slot===slot)&&x.id===root+"-l2-"+suffix&&!ids.has(x.id)&&x.audio===null&&/^[A-C]$/.test(x.answerId)&&str(x.feedbackVi,500)&&Array.isArray(x.options)&&x.options.length===3,"item/audio/key");
  ids.add(x.id);field(x.script);
  const prompt=norm(x.script.zh);req(x.script.zh.endsWith("？")&&!prompts.has(prompt),"prompt question/duplicate");prompts.add(prompt);
  const options=new Set();
  for(const [j,o] of x.options.entries()){
   req(exact(o,"id|text")&&o.id==="ABC"[j],"option ID");field(o.text);
   const n=norm(o.text.zh);req(n!==prompt&&!options.has(n),"duplicate or echoed choice");options.add(n);
  }
 }
 req(used.size===50&&tokens===78&&fields===24&&ids.size===12,"coverage");
 const preview=previewProjection(d);
 req(preview.items.every(x=>exact(x,"id|example|options")&&x.options.every(o=>exact(o,"id|zh|pinyin")))&&!preview.playable&&!preview.scoringAllowed,"preview");
 return {format:"pvt-hsk1-listening-l2-check-v1",scoredDraftItems:5,examples:1,options:18,textFields:fields,scriptFields:6,referenceIds:used.size,tokenOccurrences:tokens,readingDraftItems:20,combinedListeningScriptItems:10,missingListeningParts:[3,4],structure:"PASS",audio:"SCRIPT_ONLY",accessibility:"pending",semanticReview:"pending",fullSampleVerified:false,scoreConversionAllowed:false,integration:"BLOCKED",approval:"NOT IMPORTED / NOT APPROVED"};
}
export {previewProjection,listeningFields,validateL2};
export function loadL2(){
 const bytes=readFileSync(new URL('../docs/HSK1_LISTENING_PILOT_02.json',import.meta.url));
 if(createHash('sha256').update('blob '+bytes.length+'\0').update(bytes).digest('hex')!==DRAFT_BLOB)throw Error('L2 draft pin mismatch');
 const l1=loadL1();validateL1(l1.draft,l1.snapshot,l1.reading,l1.observed,l1.pins,l1.sourcePins);
 return {draft:JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes)),snapshot:l1.snapshot,prior:l1.draft,pins:SOURCE_PINS.slice()};
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 try{
  const args=process.argv.slice(2);
  if(args.length!==0&&(args.length!==2||args[0]!=='--reference'||!args[1]||args[1].startsWith('--')))throw Error('Invalid arguments');
  const {draft,snapshot,prior,pins}=loadL2();const report=validateL2(draft,snapshot,prior,pins);
  let sourceCheck='NOT_RUN',lexical=null;
  if(args.length){const st=statSync(args[1]);if(!st.isFile()||st.size>8000000)throw Error('Invalid local reference');const bytes=readFileSync(args[1]);if(bytes.length>8000000)throw Error('Invalid local reference size');const rows=referenceProjection(JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes)));verifyProjectionHash(rows);lexical=verifyReadingFields([... [prior.part.example,...prior.part.items].map(x=>x.script),...listeningFields(draft)],rows);sourceCheck='MATCH_PINNED_PROJECTION';}
  console.log(JSON.stringify({...report,sourceCheck,combinedListeningLexical:lexical},null,2));
 }catch{console.error('FAIL: invalid L2 script or local source; no approval.');process.exitCode=2;}
}
