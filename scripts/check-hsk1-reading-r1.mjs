// Draft-only R1 validator and combined reading lexical audit. No import, scoring or approval.
import {readFileSync,statSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
import {loadR3,validateR3} from './check-hsk1-reading-r3.mjs';
import {collectReadingFields,verifyReadingFields,verifyProjectionHash} from './check-hsk1-reading-lexical.mjs';
import {referenceProjection} from './check-hsk1-crosswalk.mjs';
const DRAFT_BLOB='4fad866af7227723d50c005e4445a77f0029e094bfcb20d32934da67ecde09be';
const ASSET_PINS=[["A","7ba1c033fa5b94c2dab992c73794f951630912036aaf33f9cc8919261f8108a6",1178],["B","602e4079e798d5683391a19068048e22b63f8689e7fdd45b401d0cd7cd0d8eba",964],["C","3e96c9dea62aaa29858f1b8f9a4918f0ae162cb25d8b77c6b12d5524422da614",1229],["D","f97c4a08eea2270cb66e33f4ea9916d25bd81e61ec2a8c347bf421108ef98b5f",839],["E","976c651c08e0897004f23c286b8e44a1b41610310de21226f0ed31f2137e6388",1079],["F","4ede430b592f22f987764119f81f1558b247de19ac5355b7b0ed57fa35feb22e",963]];
const SOURCE_PINS=["91944886f6e90781a3f3e4160fd86899385dcba14e83715b9fa7e8c27bf66774","65a680f41b99ff9dd4243e65b1092cc55abb129a06b0d12ecd51ffb0fe620173","8da94e84366a3f3b879fbb3e7648f0ea0ef07a78e4136b75ba74bf940713c468"];
function validateR1(d,s,p,r,observed,pins,sourcePins){
 const req=(v,m)=>{if(!v)throw Error("R1 draft: "+m)};
 const exact=(v,k)=>v&&typeof v==="object"&&!Array.isArray(v)&&Object.keys(v).sort().join("|")===k.split("|").sort().join("|");
 const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 const str=(v,n)=>typeof v==="string"&&v.length>0&&v.length<=n&&v===v.trim();
 const norm=v=>v.normalize("NFC").replace(/[\s，。！？、；：,.!?;:]/gu,"");
 const root="pvt-hsk1-reading-pilot03";
 req(exact(d,"format|id|status|approval|origin|scope|pinyinMode|snapshotBlob|priorPilotBlob|r3Blob|sourceEvidence|gates|vocabulary|part")&&d.format==="pvt-hsk1-reading-r1-v1"&&d.id===root&&d.status==="draft"&&d.approval==="NOT IMPORTED / NOT APPROVED"&&d.origin==="original-ai-draft"&&d.scope==="reading-part-1-only"&&d.pinyinMode==="lexical-tones-with-neutral-syllables-not-audio"&&eq([d.snapshotBlob,d.priorPilotBlob,d.r3Blob],sourcePins),"draft boundary");
 req(s?.levels?.[0]?.level==="1"&&s.levels[0].main.reading===20&&s.levels[0].main.listening===20&&s.levels[0].oral===null,"snapshot");
 req(p?.id==="pvt-hsk1-reading-pilot01"&&r?.id==="pvt-hsk1-reading-pilot02"&&p.status==="draft"&&r.status==="draft"&&p.approval==="NOT IMPORTED / NOT APPROVED"&&r.approval==="NOT IMPORTED / NOT APPROVED","prior drafts");
 const old=[...p.parts.flatMap(x=>x.items),...r.part.items];req(eq(old.map(x=>x.slot).sort((a,b)=>a-b),Array.from({length:15},(_,i)=>26+i)),"prior slots");
 const ids=new Set([...old.map(x=>x.id),p.parts[0].example.id,r.part.example.id]);req(ids.size===17,"prior IDs");
 const e=d.sourceEvidence;
 req(exact(e,"illustration|illustrationPdfPage|syllabus|vocabulary|fullSampleVerified|rawSourceIdentityVerified")&&e.illustration==="https://indopanda.co.id/wp-content/uploads/2026/01/HSK-3.0-HSK-1-Model-Test.pdf"&&e.illustrationPdfPage===5&&e.syllabus==="新版HSK考试大纲1219.pdf"&&e.vocabulary==="hsk3_all.json"&&e.fullSampleVerified===false&&e.rawSourceIdentityVerified===false,"source boundary");
 req(exact(d.gates,"languageReview|pinyinReview|visualReview|accessibility|fullSample|rights|owner")&&Object.values(d.gates).every(x=>x==="pending"),"gates");
 req(Array.isArray(d.vocabulary)&&d.vocabulary.length===19,"inventory");
 const vocab=new Map(),words=new Set(),used=new Set();let tokens=0;
 for(const [i,v] of d.vocabulary.entries()){req(exact(v,"referenceId|hanzi|syllabusPdfPage")&&Number.isInteger(v.referenceId)&&v.referenceId>=1&&v.referenceId<=300&&(!i||d.vocabulary[i-1].referenceId<v.referenceId)&&/^\p{Script=Han}+$/u.test(v.hanzi)&&!words.has(v.hanzi)&&Number.isInteger(v.syllabusPdfPage)&&v.syllabusPdfPage>=80&&v.syllabusPdfPage<=87,"inventory row");vocab.set(v.referenceId,v.hanzi);words.add(v.hanzi)}
 const q=d.part;
 req(exact(q,"part|kind|instructionVi|options|example|items")&&q.part===1&&q.kind==="shared-picture-bank-matching"&&str(q.instructionVi,500)&&Array.isArray(q.options)&&q.options.length===6&&Array.isArray(q.items)&&q.items.length===5,"part");
 req(Array.isArray(observed)&&eq(observed,pins),"actual asset pins");
 const alts=new Set(),keys=new Set(),prompts=new Set();
 for(const [i,o] of q.options.entries()){
  req(exact(o,"id|path|gitBlob|bytes|width|height|origin|rights|altVi")&&o.id==="ABCDEF"[i]&&o.path==="docs/hsk1-reading-r1-assets/"+o.id.toLowerCase()+".svg"&&eq([o.id,o.gitBlob,o.bytes],pins[i])&&o.width===240&&o.height===200&&o.origin==="original-ai-vector-code"&&o.rights==="pending-owner-review"&&str(o.altVi,350)&&!alts.has(o.altVi)&&!/[<>]|https?:/iu.test(o.altVi)&&!/^\p{Script=Han}/u.test(o.altVi),"option or provenance");alts.add(o.altVi);
 }
 for(const [i,x] of [q.example,...q.items].entries()){
  req(exact(x,i?"id|slot|prompt|answerId|feedbackVi":"id|prompt|answerId|feedbackVi")&&(!i||x.slot===20+i)&&x.id===root+"-r1-"+(i?20+i:"example")&&!ids.has(x.id)&&/^[A-F]$/.test(x.answerId)&&!keys.has(x.answerId)&&str(x.feedbackVi,500),"item or key");
  ids.add(x.id);keys.add(x.answerId);const f=x.prompt;
  req(exact(f,"zh|pinyin|referenceIds")&&str(f.zh,200)&&/^[\p{Script=Han}，。！？、；：]+$/u.test(f.zh)&&str(f.pinyin,500)&&/^[\p{Script=Latin}\p{M}\s,.!?;:'’]+$/u.test(f.pinyin)&&/\p{Script=Latin}/u.test(f.pinyin)&&Array.isArray(f.referenceIds)&&f.referenceIds.length>0&&f.referenceIds.length<=100&&f.referenceIds.every(id=>Number.isInteger(id)&&vocab.has(id))&&f.referenceIds.map(id=>vocab.get(id)).join("")===norm(f.zh)&&!prompts.has(norm(f.zh)),"prompt");
  prompts.add(norm(f.zh));f.referenceIds.forEach(id=>used.add(id));tokens+=f.referenceIds.length;
 }
 req(keys.size===6&&used.size===19&&tokens===32&&ids.size===23,"coverage");
 return {format:"pvt-hsk1-reading-r1-check-v1",scoredItems:5,examples:1,pictureAssets:6,assetBytes:pins.reduce((n,p)=>n+p[2],0),textFields:6,tokenOccurrences:tokens,referenceIds:used.size,combinedReadingItems:20,missingReadingParts:[],missingListeningParts:[1,2,3,4],structure:"PASS",assetIdentity:"MATCH_PINNED_BYTES",visualReview:"pending",accessibility:"pending",semanticReview:"pending",pinyinReview:"pending",fullSampleVerified:false,scoreConversionAllowed:false,integration:"BLOCKED",approval:"NOT IMPORTED / NOT APPROVED"};
}
export {validateR1};
export function gitBlob(bytes){return createHash('sha256').update('blob '+bytes.length+'\0').update(bytes).digest('hex');}
export function readPinnedAsset(id){
 if(!/^[A-F]$/.test(id))throw Error('Invalid asset id');
 const bytes=readFileSync(new URL('../docs/hsk1-reading-r1-assets/'+id.toLowerCase()+'.svg',import.meta.url));
 const pin=ASSET_PINS.find(p=>p[0]===id);
 if(bytes.length!==pin[2]||gitBlob(bytes)!==pin[1])throw Error('Asset pin mismatch');
 return [id,gitBlob(bytes),bytes.length];
}
export function loadR1(){
 const bytes=readFileSync(new URL('../docs/HSK1_READING_PILOT_03.json',import.meta.url));
 if(gitBlob(bytes)!==DRAFT_BLOB)throw Error('R1 draft pin mismatch');
 const {draft:r3,snapshot,prior}=loadR3();validateR3(r3,snapshot,prior);
 const observed=ASSET_PINS.map(p=>readPinnedAsset(p[0]));
 return {draft:JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes)),snapshot,prior,r3,observed,pins:ASSET_PINS.map(p=>p.slice()),sourcePins:SOURCE_PINS.slice()};
}
export function combinedFields(prior,r3,d){return [...collectReadingFields(prior,r3),d.part.example.prompt,...d.part.items.map(x=>x.prompt)];}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 try{
  const args=process.argv.slice(2);
  if(args.length!==0&&(args.length!==2||args[0]!=='--reference'||!args[1]||args[1].startsWith('--')))throw Error('Invalid arguments');
  const {draft,snapshot,prior,r3,observed,pins,sourcePins}=loadR1();
  const report=validateR1(draft,snapshot,prior,r3,observed,pins,sourcePins);
  const fields=combinedFields(prior,r3,draft);if(fields.length!==55)throw Error('Combined field count');
  let sourceCheck='NOT_RUN',lexical=null;
  if(args.length){const st=statSync(args[1]);if(!st.isFile()||st.size>8000000)throw Error('Invalid local reference');const bytes=readFileSync(args[1]);if(bytes.length>8000000)throw Error('Invalid local reference size');const rows=referenceProjection(JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes)));verifyProjectionHash(rows);lexical=verifyReadingFields(fields,rows);sourceCheck='MATCH_PINNED_PROJECTION';}
  console.log(JSON.stringify({...report,combinedTextFields:fields.length,sourceCheck,lexical},null,2));
 }catch{console.error('FAIL: invalid R1 draft, asset or local source; no approval.');process.exitCode=2;}
}
