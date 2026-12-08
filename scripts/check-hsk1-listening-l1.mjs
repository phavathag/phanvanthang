// Draft-only L1 script and picture validation. No runtime audio or scoring.
import {readFileSync,statSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
import {loadR1,validateR1} from './check-hsk1-reading-r1.mjs';
import {verifyReadingFields,verifyProjectionHash} from './check-hsk1-reading-lexical.mjs';
import {referenceProjection} from './check-hsk1-crosswalk.mjs';
const DRAFT_BLOB='5fe12fff3a1313e8ed3185868f4f9bd80c55f9d2237c9a1b929505456166fabb';
const ASSET_PINS=[["docs/hsk1-listening-l1-assets/example-a.svg","1c4d02223161c622813e30258955c3d82f9b3183a1c95a84d209cbf3e3237e5a",447],["docs/hsk1-listening-l1-assets/example-b.svg","a5ca7bb836af6a91760c736935176350639ddb84d48b60497f68a5f0f9df2b93",667],["docs/hsk1-listening-l1-assets/example-c.svg","4981eaf95df7e7de7f51c1f97d4c4d63ff0c72ad8257d71227618b7029e928d6",888],["docs/hsk1-listening-l1-assets/01-a.svg","8717594fe507387cd5d50653e5949bfb77697180a4117854d242e290f1cf5f37",463],["docs/hsk1-listening-l1-assets/01-b.svg","6d61a200760ababf3f0eeb759a0830fd9261d9cd947f3dbca44735a500cfc7ce",427],["docs/hsk1-listening-l1-assets/01-c.svg","3e723da4ba717312447586e38c3b03a6185fea9f29a15913d1ee919b3d5bfe72",590],["docs/hsk1-listening-l1-assets/02-a.svg","c29c30ec9c5432b5d977dc98d695ca043bf8065a56e7ca1e4c1b42dd1fbf30d8",886],["docs/hsk1-listening-l1-assets/02-b.svg","3e09d3002972c672404587e6a2b510d791db25fa67cd0bc4d27c71fdd7852cc2",723],["docs/hsk1-listening-l1-assets/02-c.svg","94561f4bac9d0a1f0f58c32ecb1592c12f1ba6d8e965c5a07f5aa991ee84d4c9",1051],["docs/hsk1-listening-l1-assets/03-a.svg","854c9a0ab0d765ba602b333d55326082646916f58f9db87d918321481f0f9fe9",1210],["docs/hsk1-listening-l1-assets/03-b.svg","ffd277a879c298ce383b26db202bc3e98ec3e73d382f1bc4aabc96b8aa2763ff",1211],["docs/hsk1-listening-l1-assets/03-c.svg","2f106f6d7aa0f695124e1c6662d73a9406f2ed90a9cc9e5238bdbf33abe04ba7",1210],["docs/hsk1-listening-l1-assets/04-a.svg","2b3bac8d29cdb2d0d14ce67b1db33683e0c1765175f43a7b7416f652c0d39c70",535],["docs/hsk1-listening-l1-assets/04-b.svg","56d57f8dee2422c7d8082096a8fa1a9a728566e2ca5327829d67cc3e534a5783",536],["docs/hsk1-listening-l1-assets/04-c.svg","744f445e5a9ca5ec74bb0a67696a07163d93e47590f4c94119416a1e04998419",536],["docs/hsk1-listening-l1-assets/05-a.svg","fe676999007b76bd342a188d3767115677d63e6fd753ac3b993612a326a4739b",484],["docs/hsk1-listening-l1-assets/05-b.svg","605011a2e7d23fd907bc27aebe5b0caf89c570cd49b795e1222d1376a3bbeb6f",536],["docs/hsk1-listening-l1-assets/05-c.svg","14e34516b666f3522b74dc41a5837af977c9bf50116c195629cff4258dda712f",880]];
const SOURCE_PINS=["91944886f6e90781a3f3e4160fd86899385dcba14e83715b9fa7e8c27bf66774","4fad866af7227723d50c005e4445a77f0029e094bfcb20d32934da67ecde09be"];
function previewProjection(d){
 return {kind:"picture-choice-draft-preview",playable:false,scoringAllowed:false,items:[d.part.example,...d.part.items].map(x=>({id:x.id,example:!Object.hasOwn(x,"slot"),options:x.options.map(o=>({id:o.id,path:o.path,label:"Phương án "+o.id}))}))};
}
function validateL1(d,s,r,observed,pins,sourcePins){
 const req=(v,m)=>{if(!v)throw Error("L1 draft: "+m)};
 const exact=(v,k)=>v&&typeof v==="object"&&!Array.isArray(v)&&Object.keys(v).sort().join("|")===k.split("|").sort().join("|");
 const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 const str=(v,n)=>typeof v==="string"&&v.length>0&&v.length<=n&&v===v.trim();
 const norm=v=>v.normalize("NFC").replace(/[\s，。！？、；：,.!?;:]/gu,"");
 const root="pvt-hsk1-listening-pilot01";
 req(exact(d,"format|id|status|approval|origin|scope|snapshotBlob|readingR1Blob|sourceEvidence|audioPolicy|gates|vocabulary|part")&&d.format==="pvt-hsk1-listening-l1-v1"&&d.id===root&&d.status==="draft"&&d.approval==="NOT IMPORTED / NOT APPROVED"&&d.origin==="original-ai-draft"&&d.scope==="listening-part-1-script-only"&&eq([d.snapshotBlob,d.readingR1Blob],sourcePins),"draft boundary");
 req(s?.levels?.[0]?.level==="1"&&s.levels[0].main.reading===20&&s.levels[0].main.listening===20&&s.levels[0].oral===null,"snapshot");
 req(r?.id==="pvt-hsk1-reading-pilot03"&&r.status==="draft"&&r.approval==="NOT IMPORTED / NOT APPROVED"&&eq(r.part.items.map(x=>x.slot),[21,22,23,24,25]),"reading boundary");
 const e=d.sourceEvidence;
 req(exact(e,"illustration|illustrationPdfPage|syllabus|vocabulary|fullSampleVerified|rawSourceIdentityVerified")&&e.illustration==="https://indopanda.co.id/wp-content/uploads/2026/01/HSK-3.0-HSK-1-Model-Test.pdf"&&e.illustrationPdfPage===3&&e.syllabus==="新版HSK考试大纲1219.pdf"&&e.vocabulary==="hsk3_all.json"&&e.fullSampleVerified===false&&e.rawSourceIdentityVerified===false,"source boundary");
 const ap=d.audioPolicy;
 req(exact(ap,"status|renderedAudio|localVoiceVerified|remoteFallbackAllowed|playbackCount|timingVerified")&&ap.status==="script-only"&&ap.renderedAudio===false&&ap.localVoiceVerified===false&&ap.remoteFallbackAllowed===false&&ap.playbackCount===null&&ap.timingVerified===false,"audio boundary");
 req(exact(d.gates,"languageReview|pinyinReview|visualReview|accessibility|audioReview|fullSample|rights|owner")&&Object.values(d.gates).every(x=>x==="pending"),"gates");
 req(Array.isArray(d.vocabulary)&&d.vocabulary.length===14,"vocabulary");
 const vocab=new Map(),words=new Set(),used=new Set();
 for(const [i,v] of d.vocabulary.entries()){req(exact(v,"referenceId|hanzi|syllabusPdfPage")&&Number.isInteger(v.referenceId)&&v.referenceId>=1&&v.referenceId<=300&&(!i||d.vocabulary[i-1].referenceId<v.referenceId)&&/^\p{Script=Han}+$/u.test(v.hanzi)&&!words.has(v.hanzi)&&Number.isInteger(v.syllabusPdfPage)&&v.syllabusPdfPage>=80&&v.syllabusPdfPage<=87,"vocabulary row");vocab.set(v.referenceId,v.hanzi);words.add(v.hanzi);}
 const q=d.part;
 req(exact(q,"part|kind|instructionVi|example|items")&&q.part===1&&q.kind==="per-item-three-picture-choice"&&str(q.instructionVi,500)&&Array.isArray(q.items)&&q.items.length===5,"part");
 req(Array.isArray(observed)&&eq(observed,pins)&&pins.length===18&&new Set(pins.map(p=>p[0])).size===18&&new Set(pins.map(p=>p[1])).size===18,"actual asset pins");
 const ids=new Set([r.part.example.id,...r.part.items.map(x=>x.id)]),prompts=new Set();let tokens=0,assetIndex=0;
 for(const [i,x] of [q.example,...q.items].entries()){
   const suffix=i?String(i).padStart(2,"0"):"example";
   req(exact(x,i?"id|slot|script|audio|options|answerId|feedbackVi":"id|script|audio|options|answerId|feedbackVi")&&(!i||x.slot===i)&&x.id===root+"-l1-"+suffix&&!ids.has(x.id)&&x.audio===null&&/^[A-C]$/.test(x.answerId)&&str(x.feedbackVi,500)&&Array.isArray(x.options)&&x.options.length===3,"item/audio/key");
   ids.add(x.id);
   const f=x.script;
   req(exact(f,"zh|pinyin|referenceIds")&&str(f.zh,200)&&/^[\p{Script=Han}，。！？、；：]+$/u.test(f.zh)&&str(f.pinyin,500)&&/^[\p{Script=Latin}\p{M}\s,.!?;:'’]+$/u.test(f.pinyin)&&/\p{Script=Latin}/u.test(f.pinyin)&&Array.isArray(f.referenceIds)&&f.referenceIds.length>0&&f.referenceIds.every(id=>Number.isInteger(id)&&vocab.has(id))&&f.referenceIds.map(id=>vocab.get(id)).join("")===norm(f.zh)&&!prompts.has(norm(f.zh)),"script");
   prompts.add(norm(f.zh));f.referenceIds.forEach(id=>used.add(id));tokens+=f.referenceIds.length;
   const alts=new Set();
   for(const [j,o] of x.options.entries()){
     const opt="ABC"[j];
     req(exact(o,"id|path|gitBlob|bytes|width|height|origin|rights|altVi")&&o.id===opt&&o.path==="docs/hsk1-listening-l1-assets/"+suffix+"-"+opt.toLowerCase()+".svg"&&eq([o.path,o.gitBlob,o.bytes],pins[assetIndex++])&&o.width===240&&o.height===200&&o.origin==="original-ai-vector-code"&&o.rights==="pending-owner-review"&&str(o.altVi,350)&&!alts.has(o.altVi)&&!/[<>]|https?:/iu.test(o.altVi)&&!/\p{Script=Han}/u.test(o.altVi),"picture/provenance");
     alts.add(o.altVi);
   }
 }
 req(used.size===14&&tokens===17&&assetIndex===18,"coverage");
 const preview=previewProjection(d);
 req(preview.items.every(x=>exact(x,"id|example|options")&&x.options.every(o=>exact(o,"id|path|label")))&&!preview.playable&&!preview.scoringAllowed,"preview");
 return {format:"pvt-hsk1-listening-l1-check-v1",scoredDraftItems:5,examples:1,pictureAssets:18,assetBytes:pins.reduce((n,p)=>n+p[2],0),scriptFields:6,referenceIds:used.size,tokenOccurrences:tokens,readingDraftItems:20,missingListeningParts:[2,3,4],structure:"PASS",audio:"SCRIPT_ONLY",visualReview:"pending",accessibility:"pending",fullSampleVerified:false,scoreConversionAllowed:false,integration:"BLOCKED",approval:"NOT IMPORTED / NOT APPROVED"};
}
export {previewProjection,validateL1};
export function gitBlob(bytes){return createHash('sha256').update('blob '+bytes.length+'\0').update(bytes).digest('hex');}
export function readPinnedAsset(path){
 const pin=ASSET_PINS.find(p=>p[0]===path);if(!pin)throw Error('Unknown L1 asset');
 const bytes=readFileSync(new URL('../'+pin[0],import.meta.url));
 if(bytes.length!==pin[2]||gitBlob(bytes)!==pin[1])throw Error('L1 asset pin mismatch');
 return [pin[0],gitBlob(bytes),bytes.length];
}
export function loadL1(){
 const bytes=readFileSync(new URL('../docs/HSK1_LISTENING_PILOT_01.json',import.meta.url));
 if(gitBlob(bytes)!==DRAFT_BLOB)throw Error('L1 draft pin mismatch');
 const r=loadR1();validateR1(r.draft,r.snapshot,r.prior,r.r3,r.observed,r.pins,r.sourcePins);
 return {draft:JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes)),snapshot:r.snapshot,reading:r.draft,observed:ASSET_PINS.map(p=>readPinnedAsset(p[0])),pins:ASSET_PINS.map(p=>p.slice()),sourcePins:SOURCE_PINS.slice()};
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 try{
  const args=process.argv.slice(2);
  if(args.length!==0&&(args.length!==2||args[0]!=='--reference'||!args[1]||args[1].startsWith('--')))throw Error('Invalid arguments');
  const {draft,snapshot,reading,observed,pins,sourcePins}=loadL1();
  const report=validateL1(draft,snapshot,reading,observed,pins,sourcePins);
  let sourceCheck='NOT_RUN',lexical=null;
  if(args.length){const st=statSync(args[1]);if(!st.isFile()||st.size>8000000)throw Error('Invalid local reference');const bytes=readFileSync(args[1]);if(bytes.length>8000000)throw Error('Invalid local reference size');const rows=referenceProjection(JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes)));verifyProjectionHash(rows);lexical=verifyReadingFields([draft.part.example,...draft.part.items].map(x=>x.script),rows);sourceCheck='MATCH_PINNED_PROJECTION';}
  console.log(JSON.stringify({...report,sourceCheck,lexical},null,2));
 }catch{console.error('FAIL: invalid L1 script, assets or local source; no approval.');process.exitCode=2;}
}
