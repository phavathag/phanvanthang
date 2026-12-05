// Draft-only L3 dialogue and shared picture bank validation; no playback or scoring.
import {readFileSync,statSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
import {loadL2,validateL2} from './check-hsk1-listening-l2.mjs';
import {verifyReadingFields,verifyProjectionHash} from './check-hsk1-reading-lexical.mjs';
import {referenceProjection} from './check-hsk1-crosswalk.mjs';
const DRAFT_BLOB='6a0fe1f4d90b7fe8faabbacd837cb35323c35c2a0e1f3b6d3c058371d9964d75';
const ASSET_PINS=[["docs/hsk1-listening-l3-assets/a.svg","69dd265568018afe3092a30759640baf0b92aa445af0691cb874dcacc525591c",1115],["docs/hsk1-listening-l3-assets/b.svg","e01cdd328e0401d9c754201f5b018d108f3509b1d2177fcab08f498c8434e465",590],["docs/hsk1-listening-l3-assets/c.svg","242c7ee38cc021ee7cf5257369019a6b00042ac7505cbb9625fb9b22fa2177c7",503],["docs/hsk1-listening-l3-assets/d.svg","20e2dccd1626b456308e2d63f4ff7129eca737576ad25c7f872dcf65f0cf92e9",472],["docs/hsk1-listening-l3-assets/e.svg","0a3f735c2e67b438ea0881b5874ce68269a83ce0cfe0d55bfc41d34b5b6f7e9f",563],["docs/hsk1-listening-l3-assets/f.svg","24be6d217a44143ddd8be0fbcbf931261a82a006f23c0701239f4ad24d2ffcba",472]];
const SOURCE_PINS=["91944886f6e90781a3f3e4160fd86899385dcba14e83715b9fa7e8c27bf66774","8bcb184ef67bd09d673a826a62153facb91287aec6b4cf97e75c2804d1a46385"];
function previewProjection(d){
 return {kind:"shared-picture-dialogue-draft-preview",playable:false,scoringAllowed:false,options:d.part.options.map(o=>({id:o.id,path:o.path,label:"Phương án "+o.id})),items:[d.part.example,...d.part.items].map(x=>({id:x.id,example:!Object.hasOwn(x,"slot")}))};
}
function listeningFields(d){return [d.part.example,...d.part.items].flatMap(x=>x.turns.map(t=>t.text));}
function combinedFields(l1,l2,d){return [...[l1.part.example,...l1.part.items].map(x=>x.script),...[l2.part.example,...l2.part.items].flatMap(x=>[x.script,...x.options.map(o=>o.text)]),...listeningFields(d)];}
function validateL3(d,s,l1,l2,observed,pins,sourcePins){
 const req=(v,m)=>{if(!v)throw Error("L3 draft: "+m)};
 const exact=(v,k)=>v&&typeof v==="object"&&!Array.isArray(v)&&Object.keys(v).sort().join("|")===k.split("|").sort().join("|");
 const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 const str=(v,n)=>typeof v==="string"&&v.length>0&&v.length<=n&&v===v.trim();
 const norm=v=>v.normalize("NFC").replace(/[\s，。！？、；：,.!?;:]/gu,"");
 const root="pvt-hsk1-listening-pilot03";
 req(exact(d,"format|id|status|approval|origin|scope|snapshotBlob|priorL2Blob|sourceEvidence|audioPolicy|gates|vocabulary|part")&&d.format==="pvt-hsk1-listening-l3-v1"&&d.id===root&&d.status==="draft"&&d.approval==="NOT IMPORTED / NOT APPROVED"&&d.origin==="original-ai-draft"&&d.scope==="listening-part-3-script-only"&&eq([d.snapshotBlob,d.priorL2Blob],sourcePins),"draft boundary");
 req(s?.levels?.[0]?.level==="1"&&s.levels[0].main.reading===20&&s.levels[0].main.listening===20&&s.levels[0].oral===null,"snapshot");
 req(l1?.id==="pvt-hsk1-listening-pilot01"&&l2?.id==="pvt-hsk1-listening-pilot02"&&[l1,l2].every(x=>x.status==="draft"&&x.approval==="NOT IMPORTED / NOT APPROVED"&&x.audioPolicy.status==="script-only")&&eq([...l1.part.items,...l2.part.items].map(x=>x.slot),[1,2,3,4,5,6,7,8,9,10]),"prior L1/L2 boundary");
 const e=d.sourceEvidence;
 req(exact(e,"illustration|illustrationPdfPages|syllabus|vocabulary|fullSampleVerified|rawSourceIdentityVerified")&&e.illustration==="https://indopanda.co.id/wp-content/uploads/2026/01/HSK-3.0-HSK-1-Model-Test.pdf"&&eq(e.illustrationPdfPages,[3,4])&&e.syllabus==="新版HSK考试大纲1219.pdf"&&e.vocabulary==="hsk3_all.json"&&e.fullSampleVerified===false&&e.rawSourceIdentityVerified===false,"source boundary");
 const ap=d.audioPolicy;
 req(exact(ap,"status|renderedAudio|localVoiceVerified|remoteFallbackAllowed|playbackCount|timingVerified")&&ap.status==="script-only"&&ap.renderedAudio===false&&ap.localVoiceVerified===false&&ap.remoteFallbackAllowed===false&&ap.playbackCount===null&&ap.timingVerified===false,"audio boundary");
 req(exact(d.gates,"languageReview|pinyinReview|visualReview|accessibility|audioReview|fullSample|rights|owner")&&Object.values(d.gates).every(x=>x==="pending"),"gates");
 req(Array.isArray(d.vocabulary)&&d.vocabulary.length===27,"vocabulary");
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
 req(exact(q,"part|kind|instructionVi|options|example|items")&&q.part===3&&q.kind==="shared-picture-bank-dialogue-matching"&&str(q.instructionVi,500)&&Array.isArray(q.items)&&q.items.length===5&&Array.isArray(q.options)&&q.options.length===6,"part");
 req(Array.isArray(observed)&&eq(observed,pins)&&pins.length===6&&new Set(pins.map(p=>p[0])).size===6&&new Set(pins.map(p=>p[1])).size===6,"actual asset pins");
 const alts=new Set();
 for(const [j,o] of q.options.entries()){
  const opt="ABCDEF"[j];
  req(exact(o,"id|path|gitBlob|bytes|width|height|origin|rights|altVi")&&o.id===opt&&o.path==="docs/hsk1-listening-l3-assets/"+opt.toLowerCase()+".svg"&&eq([o.path,o.gitBlob,o.bytes],pins[j])&&o.width===240&&o.height===200&&o.origin==="original-ai-vector-code"&&o.rights==="pending-owner-review"&&str(o.altVi,350)&&!alts.has(o.altVi)&&!/[<>]|https?:/iu.test(o.altVi)&&!/\p{Script=Han}/u.test(o.altVi),"asset/provenance");alts.add(o.altVi);
 }
 const previous=[l1.part.example,...l1.part.items,l2.part.example,...l2.part.items],ids=new Set(previous.map(x=>x.id)),priorPrompts=new Set(previous.map(x=>norm(x.script.zh)));
 req(ids.size===12&&priorPrompts.size===12,"prior identities");
 const keys=new Set(),dialogues=new Set(),questions=new Set(priorPrompts);
 for(const [i,x] of [q.example,...q.items].entries()){
  const slot=10+i,suffix=i?String(slot):"example";
  req(exact(x,i?"id|slot|turns|audio|answerId|feedbackVi":"id|turns|audio|answerId|feedbackVi")&&(!i||x.slot===slot)&&x.id===root+"-l3-"+suffix&&!ids.has(x.id)&&x.audio===null&&/^[A-F]$/.test(x.answerId)&&!keys.has(x.answerId)&&str(x.feedbackVi,500)&&Array.isArray(x.turns)&&x.turns.length===2,"item/audio/key");
  keys.add(x.answerId);ids.add(x.id);
  for(const [j,t] of x.turns.entries()){req(exact(t,"speaker|text")&&t.speaker==="speaker"+(j+1),"speaker order");field(t.text);}
  const a=x.turns[0].text.zh,b=x.turns[1].text.zh,k=norm(a)+":"+norm(b);
  req(a.endsWith("？")&&b.endsWith("。")&&norm(a)!==norm(b)&&!questions.has(norm(a))&&!dialogues.has(k),"dialogue");questions.add(norm(a));dialogues.add(k);
 }
 req(used.size===27&&tokens===52&&fields===12&&ids.size===18&&keys.size===6,"coverage");
 const preview=previewProjection(d);
 req(preview.items.every(x=>exact(x,"id|example"))&&preview.options.every(o=>exact(o,"id|path|label"))&&!preview.playable&&!preview.scoringAllowed,"preview");
 return {format:"pvt-hsk1-listening-l3-check-v1",scoredDraftItems:5,examples:1,pictureAssets:6,assetBytes:pins.reduce((n,p)=>n+p[2],0),textFields:fields,referenceIds:used.size,tokenOccurrences:tokens,readingDraftItems:20,combinedListeningScriptItems:15,missingListeningParts:[4],structure:"PASS",audio:"SCRIPT_ONLY",visualReview:"pending",accessibility:"pending",fullSampleVerified:false,scoreConversionAllowed:false,integration:"BLOCKED",approval:"NOT IMPORTED / NOT APPROVED"};
}
export {previewProjection,listeningFields,combinedFields,validateL3};
export function gitBlob(bytes){return createHash('sha256').update('blob '+bytes.length+'\0').update(bytes).digest('hex');}
export function readPinnedAsset(path){
 const pin=ASSET_PINS.find(p=>p[0]===path);if(!pin)throw Error('Unknown L3 asset');
 const bytes=readFileSync(new URL('../'+pin[0],import.meta.url));
 if(bytes.length!==pin[2]||gitBlob(bytes)!==pin[1])throw Error('L3 asset pin mismatch');
 return [pin[0],gitBlob(bytes),bytes.length];
}
export function loadL3(){
 const bytes=readFileSync(new URL('../docs/HSK1_LISTENING_PILOT_03.json',import.meta.url));
 if(gitBlob(bytes)!==DRAFT_BLOB)throw Error('L3 draft pin mismatch');
 const l2=loadL2();validateL2(l2.draft,l2.snapshot,l2.prior,l2.pins);
 return {draft:JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes)),snapshot:l2.snapshot,l1:l2.prior,l2:l2.draft,observed:ASSET_PINS.map(p=>readPinnedAsset(p[0])),pins:ASSET_PINS.map(p=>p.slice()),sourcePins:SOURCE_PINS.slice()};
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 try{
  const args=process.argv.slice(2);
  if(args.length!==0&&(args.length!==2||args[0]!=='--reference'||!args[1]||args[1].startsWith('--')))throw Error('Invalid arguments');
  const {draft,snapshot,l1,l2,observed,pins,sourcePins}=loadL3();
  const report=validateL3(draft,snapshot,l1,l2,observed,pins,sourcePins);
  let sourceCheck='NOT_RUN',lexical=null;
  if(args.length){const st=statSync(args[1]);if(!st.isFile()||st.size>8000000)throw Error('Invalid local reference');const bytes=readFileSync(args[1]);if(bytes.length>8000000)throw Error('Invalid local reference size');const rows=referenceProjection(JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes)));verifyProjectionHash(rows);lexical=verifyReadingFields(combinedFields(l1,l2,draft),rows);sourceCheck='MATCH_PINNED_PROJECTION';}
  console.log(JSON.stringify({...report,sourceCheck,combinedListeningLexical:lexical},null,2));
 }catch{console.error('FAIL: invalid L3 dialogue, picture bank or local source; no approval.');process.exitCode=2;}
}
