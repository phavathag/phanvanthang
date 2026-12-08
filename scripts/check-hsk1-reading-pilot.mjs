// Draft only. Structural checks, not semantic or official scoring verification.
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
import {loadSnapshot,compareSnapshot} from './check-hsk3-exam-format.mjs';
const PILOT_BLOB='65a680f41b99ff9dd4243e65b1092cc55abb129a06b0d12ecd51ffb0fe620173';
function validatePilot(p,s){
 const req=(v,m)=>{if(!v)throw Error("Reading pilot: "+m)},obj=v=>v!==null&&typeof v==="object"&&!Array.isArray(v),exact=(v,keys)=>obj(v)&&Object.keys(v).sort().join("|")===keys.split("|").sort().join("|"),eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b),str=(v,n)=>typeof v==="string"&&v.trim().length>0&&v.length<=n&&v===v.trim(),norm=v=>v.normalize("NFC").replace(/[\s，。！？、；：,.!?;:]/gu,"");
 const prefix="pvt-hsk1-reading-pilot01";
 req(exact(p,"format|id|status|approval|origin|snapshotBlob|scope|pinyinMode|sourceEvidence|gates|vocabulary|parts")&&p.format==="pvt-hsk1-reading-pilot-v1"&&p.id===prefix&&p.status==="draft"&&p.approval==="NOT IMPORTED / NOT APPROVED"&&p.origin==="original-ai-draft"&&p.snapshotBlob==="91944886f6e90781a3f3e4160fd86899385dcba14e83715b9fa7e8c27bf66774"&&p.scope==="reading-parts-2-and-4-only"&&p.pinyinMode==="lexical-tones-with-neutral-syllables-not-audio","draft boundary");
 req(s?.levels?.[0]?.level==="1"&&s.levels[0].main.reading===20&&s.levels[0].main.listening===20&&s.levels[0].oral===null,"snapshot scope");
 const e=p.sourceEvidence;
 req(exact(e,"website|illustration|illustrationPdfPages|syllabus|syllabusPdfPages|vocabulary|fullSampleVerified|rawSourceIdentityVerified")&&e.website==="https://www.chinesetest.cn/HSK/1"&&e.illustration==="https://indopanda.co.id/wp-content/uploads/2026/01/HSK-3.0-HSK-1-Model-Test.pdf"&&eq(e.illustrationPdfPages,[2,6,7])&&e.syllabus==="新版HSK考试大纲1219.pdf"&&eq(e.syllabusPdfPages,[80,81,82,83,84,85,86,87])&&e.vocabulary==="hsk3_all.json"&&e.fullSampleVerified===false&&e.rawSourceIdentityVerified===false,"source boundary");
 req(exact(p.gates,"languageReview|pinyinReview|fullSample|rights|owner")&&Object.values(p.gates).every(x=>x==="pending"),"gates");
 req(Array.isArray(p.vocabulary)&&p.vocabulary.length===66,"vocabulary inventory");
 const vocab=new Map(),words=new Set(),used=new Set(),ids=new Set(),prompts=new Set();let fields=0;
 for(const [i,v] of p.vocabulary.entries()){
  req(exact(v,"referenceId|hanzi|syllabusPdfPage")&&Number.isInteger(v.referenceId)&&v.referenceId>=1&&v.referenceId<=300&&(!i||p.vocabulary[i-1].referenceId<v.referenceId)&&/^\p{Script=Han}+$/u.test(v.hanzi)&&!words.has(v.hanzi)&&Number.isInteger(v.syllabusPdfPage)&&v.syllabusPdfPage>=80&&v.syllabusPdfPage<=87,"vocabulary row");
  vocab.set(v.referenceId,v.hanzi);words.add(v.hanzi);
 }
 function field(f){
  req(exact(f,"zh|pinyin|referenceIds")&&str(f.zh,200)&&str(f.pinyin,500)&&/^[\p{Script=Han}，。！？、；：]+$/u.test(f.zh)&&/\p{Script=Latin}/u.test(f.pinyin)&&!/\p{Script=Han}/u.test(f.pinyin)&&Array.isArray(f.referenceIds)&&f.referenceIds.length>0&&f.referenceIds.length<=100,"text field");
  req(f.referenceIds.every(id=>Number.isInteger(id)&&vocab.has(id))&&f.referenceIds.map(id=>vocab.get(id)).join("")===norm(f.zh),"token reconstruction");
  f.referenceIds.forEach(id=>used.add(id));fields++;return norm(f.zh);
 }
 function id(v,expected){req(v===expected&&!ids.has(v),"item ID");ids.add(v);}
 function prompt(v){const t=field(v);req(!prompts.has(t),"duplicate prompt");prompts.add(t);}
 function options(arr,keys){req(Array.isArray(arr)&&arr.length===keys.length,"option count");const seen=new Set();for(const [i,o] of arr.entries()){req(exact(o,"id|text")&&o.id===keys[i],"option ID");const t=field(o.text);req(!seen.has(t),"duplicate option");seen.add(t);}}
 req(Array.isArray(p.parts)&&p.parts.length===2,"part count");
 const [m,c]=p.parts;
 req(exact(m,"part|kind|instructionVi|example|options|items")&&m.part===2&&m.kind==="response-matching"&&str(m.instructionVi,500)&&exact(m.example,"id|prompt|answerId")&&typeof m.example.answerId==="string"&&"ABCDEF".includes(m.example.answerId)&&m.example.answerId.length===1,"matching format");
 id(m.example.id,prefix+"-r2-example");prompt(m.example.prompt);options(m.options,"ABCDEF");
 req(Array.isArray(m.items)&&m.items.length===5,"matching count");
 const keys=new Set([m.example.answerId]);
 for(const [i,r] of m.items.entries()){req(exact(r,"id|slot|prompt|answerId|feedbackVi")&&r.slot===26+i&&typeof r.answerId==="string"&&r.answerId.length===1&&"ABCDEF".includes(r.answerId)&&!keys.has(r.answerId)&&str(r.feedbackVi,500),"matching item");id(r.id,prefix+"-r2-"+r.slot);prompt(r.prompt);keys.add(r.answerId);}
 req(keys.size===6,"matching assignment");
 req(exact(c,"part|kind|instructionVi|items")&&c.part===4&&c.kind==="short-text-mcq"&&str(c.instructionVi,500)&&Array.isArray(c.items)&&c.items.length===5,"MCQ format");
 const mcqKeys=new Set();
 for(const [i,r] of c.items.entries()){req(exact(r,"id|slot|passage|question|options|answerId|feedbackVi")&&r.slot===36+i&&typeof r.answerId==="string"&&r.answerId.length===1&&"ABC".includes(r.answerId)&&str(r.feedbackVi,500),"MCQ item");id(r.id,prefix+"-r4-"+r.slot);prompt(r.passage);prompt(r.question);options(r.options,"ABC");mcqKeys.add(r.answerId);}
 req(mcqKeys.size>=2&&used.size===vocab.size,"key diversity or unused inventory");
 return {format:"pvt-hsk1-reading-pilot-check-v1",scoredItems:10,examples:1,matching:5,mcq:5,textFields:fields,referenceIds:used.size,missingReadingParts:[1,3],missingListeningParts:[1,2,3,4],structure:"PASS",semanticReview:"pending",pinyinReview:"pending",fullSampleVerified:false,scoreConversionAllowed:false,integration:"BLOCKED",approval:"NOT IMPORTED / NOT APPROVED"};
}
export {validatePilot};
export function loadPilot(){
 const bytes=readFileSync(new URL('../docs/HSK1_READING_PILOT_01.json',import.meta.url));
 if(createHash('sha256').update('blob '+bytes.length+'\0').update(bytes).digest('hex')!==PILOT_BLOB)throw Error('Pilot blob mismatch');
 const snapshot=loadSnapshot();compareSnapshot(snapshot);
 return {pilot:JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes)),snapshot};
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 try{if(process.argv.length!==2)throw Error('No arguments');const {pilot,snapshot}=loadPilot();console.log(JSON.stringify(validatePilot(pilot,snapshot),null,2));}
 catch{console.error('FAIL: invalid draft or snapshot; no approval.');process.exitCode=2;}
}
