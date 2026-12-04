// Draft only: structural checks, no semantic approval or HSK scoring.
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
import {loadPilot,validatePilot} from './check-hsk1-reading-pilot.mjs';
const DRAFT_BLOB='8da94e84366a3f3b879fbb3e7648f0ea0ef07a78e4136b75ba74bf940713c468';
function validateR3(d,s,p){
 const req=(v,m)=>{if(!v)throw Error("R3 draft: "+m)};
 const obj=v=>v!==null&&typeof v==="object"&&!Array.isArray(v);
 const exact=(v,keys)=>obj(v)&&Object.keys(v).sort().join("|")===keys.split("|").sort().join("|");
 const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 const str=(v,n)=>typeof v==="string"&&v.length>0&&v.length<=n&&v===v.trim();
 const norm=v=>v.normalize("NFC").replace(/[\s，。！？、；：,.!?;:]/gu,"");
 const root="pvt-hsk1-reading-pilot02";
 req(exact(d,"format|id|status|approval|origin|snapshotBlob|priorPilotBlob|scope|pinyinMode|sourceEvidence|gates|vocabulary|part")&&d.format==="pvt-hsk1-reading-r3-v1"&&d.id===root&&d.status==="draft"&&d.approval==="NOT IMPORTED / NOT APPROVED"&&d.origin==="original-ai-draft"&&d.snapshotBlob==="91944886f6e90781a3f3e4160fd86899385dcba14e83715b9fa7e8c27bf66774"&&d.priorPilotBlob==="65a680f41b99ff9dd4243e65b1092cc55abb129a06b0d12ecd51ffb0fe620173"&&d.scope==="reading-part-3-only"&&d.pinyinMode==="lexical-tones-with-neutral-syllables-not-audio","draft boundary");
 req(s?.levels?.[0]?.level==="1"&&s.levels[0].main.reading===20&&s.levels[0].main.listening===20&&s.levels[0].oral===null,"snapshot scope");
 req(p?.id==="pvt-hsk1-reading-pilot01"&&p.status==="draft"&&p.approval==="NOT IMPORTED / NOT APPROVED"&&Array.isArray(p.parts)&&eq(p.parts.map(x=>x.part),[2,4]),"prior pilot");
 const previous=p.parts.flatMap(x=>x.items);
 req(eq(previous.map(x=>x.slot),[26,27,28,29,30,36,37,38,39,40]),"prior slots");
 const ids=new Set(previous.map(x=>x.id));ids.add(p.parts[0].example.id);
 req(ids.size===11,"prior IDs");
 const e=d.sourceEvidence;
 req(exact(e,"illustration|illustrationPdfPage|syllabus|vocabulary|fullSampleVerified|rawSourceIdentityVerified")&&e.illustration==="https://indopanda.co.id/wp-content/uploads/2026/01/HSK-3.0-HSK-1-Model-Test.pdf"&&e.illustrationPdfPage===7&&e.syllabus==="新版HSK考试大纲1219.pdf"&&e.vocabulary==="hsk3_all.json"&&e.fullSampleVerified===false&&e.rawSourceIdentityVerified===false,"source boundary");
 req(exact(d.gates,"languageReview|pinyinReview|fullSample|rights|owner")&&Object.values(d.gates).every(x=>x==="pending"),"gates");
 req(Array.isArray(d.vocabulary)&&d.vocabulary.length===35,"inventory count");
 const vocab=new Map(),words=new Set(),used=new Set();let tokens=0,fields=0;
 for(const [i,v] of d.vocabulary.entries()){
  req(exact(v,"referenceId|hanzi|syllabusPdfPage")&&Number.isInteger(v.referenceId)&&v.referenceId>=1&&v.referenceId<=300&&(!i||d.vocabulary[i-1].referenceId<v.referenceId)&&/^\p{Script=Han}+$/u.test(v.hanzi)&&!words.has(v.hanzi)&&Number.isInteger(v.syllabusPdfPage)&&v.syllabusPdfPage>=80&&v.syllabusPdfPage<=87,"inventory row");
  vocab.set(v.referenceId,v.hanzi);words.add(v.hanzi);
 }
 function text(f,blank){
  req(exact(f,blank?"zh|pinyin|referenceIds|blankAfterToken":"zh|pinyin|referenceIds")&&str(f.zh,200)&&str(f.pinyin,500)&&/^[\p{Script=Han}，。！？、；：□]+$/u.test(f.zh)&&/^[\p{Script=Latin}\p{M}\s,.!?;:'’□]+$/u.test(f.pinyin)&&Array.isArray(f.referenceIds)&&f.referenceIds.length>0&&f.referenceIds.length<=100&&f.referenceIds.every(id=>Number.isInteger(id)&&vocab.has(id)),"text field");
  const z=f.zh.split("□"),py=f.pinyin.split("□"),refs=f.referenceIds;
  const n=blank?2:1;
  req(z.length===n&&py.length===n&&z.every(x=>/\p{Script=Han}/u.test(x))&&py.every(x=>/\p{Script=Latin}/u.test(x)),"blank count or placement");
  if(blank){const i=f.blankAfterToken;req(Number.isInteger(i)&&i>0&&i<refs.length,"blank token boundary");req(refs.slice(0,i).map(id=>vocab.get(id)).join("")===norm(z[0])&&refs.slice(i).map(id=>vocab.get(id)).join("")===norm(z[1]),"blank reconstruction");}
  else req(refs.length===1&&vocab.get(refs[0])===f.zh,"option reconstruction");
  refs.forEach(id=>used.add(id));fields++;tokens+=refs.length;
 }
 const q=d.part;
 req(exact(q,"part|kind|instructionVi|options|example|items")&&q.part===3&&q.kind==="shared-word-bank-cloze"&&str(q.instructionVi,500)&&Array.isArray(q.options)&&q.options.length===6&&Array.isArray(q.items)&&q.items.length===5,"part shape");
 const bank=new Map(),optionWords=new Set();
 for(const [i,o] of q.options.entries()){
  req(exact(o,"id|text")&&o.id==="ABCDEF"[i],"option ID");text(o.text,false);req(!optionWords.has(o.text.zh),"duplicate option");bank.set(o.id,o.text.zh);optionWords.add(o.text.zh);
 }
 const keys=new Set(),prompts=new Set(),complete=new Set();
 for(const [i,x] of [q.example,...q.items].entries()){
  req(exact(x,i?"id|slot|prompt|answerId|feedbackVi":"id|prompt|answerId|feedbackVi")&&(!i||x.slot===30+i)&&x.id===root+"-r3-"+(i?30+i:"example")&&!ids.has(x.id)&&bank.has(x.answerId)&&!keys.has(x.answerId)&&str(x.feedbackVi,500),"item or key");
  ids.add(x.id);keys.add(x.answerId);text(x.prompt,true);
  const prompt=norm(x.prompt.zh),filled=prompt.replace("□",bank.get(x.answerId));
  req(!prompts.has(prompt)&&!complete.has(filled),"duplicate prompt or completion");prompts.add(prompt);complete.add(filled);
 }
 req(keys.size===6&&used.size===vocab.size&&fields===12&&tokens===47,"coverage");
 return {format:"pvt-hsk1-reading-r3-check-v1",scoredItems:5,examples:1,options:6,textFields:fields,tokenOccurrences:tokens,referenceIds:used.size,combinedReadingItems:previous.length+q.items.length,missingReadingParts:[1],missingListeningParts:[1,2,3,4],structure:"PASS",semanticReview:"pending",pinyinReview:"pending",fullSampleVerified:false,scoreConversionAllowed:false,integration:"BLOCKED",approval:"NOT IMPORTED / NOT APPROVED"};
}
export {validateR3};
export function loadR3(){
 const bytes=readFileSync(new URL('../docs/HSK1_READING_PILOT_02.json',import.meta.url));
 if(createHash('sha256').update('blob '+bytes.length+'\0').update(bytes).digest('hex')!==DRAFT_BLOB)throw Error('R3 blob mismatch');
 const {pilot:prior,snapshot}=loadPilot();
 validatePilot(prior,snapshot);
 return {draft:JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes)),snapshot,prior};
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 try{if(process.argv.length!==2)throw Error('No arguments');const {draft,snapshot,prior}=loadR3();console.log(JSON.stringify(validateR3(draft,snapshot,prior),null,2));}
 catch{console.error('FAIL: invalid R3 draft or pinned prior input; no approval.');process.exitCode=2;}
}
