// QA-only display projection. Never import into learner runtime or authorize scoring.
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {pathToFileURL} from 'node:url';
function projectPreview(data,pins){
 const req=(ok,m)=>{if(!ok)throw Error("Preview QA: "+m)},eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b),exact=(x,k)=>x&&typeof x==="object"&&!Array.isArray(x)&&Object.keys(x).sort().join("|")===k.split("|").sort().join("|");
 const [listen,r24,r3,r1]=data,approval="NOT IMPORTED / NOT APPROVED";
 const pending=(g,keys)=>exact(g,keys)&&Object.values(g).every(v=>v==="pending");
 req(pins.length===4&&new Set(pins.map(p=>p.path)).size===4&&pins.every(p=>/^[0-9a-f]{64}$/.test(p.gitBlob)),"pins");
 req(listen.format==="pvt-hsk1-listening-composed-qa-v1"&&listen.status==="qa-only-not-applied-to-source"&&listen.scope==="operator-only-listening-review"&&listen.approval===approval&&pending(listen.gates,"semanticReview|pinyinReview|visualReview|accessibility|fullSample|rights|audioReview|deviceQA|timing|owner")&&eq(listen.audioPolicy,{status:"script-only",renderedAudio:false,localVoiceVerified:false,remoteFallbackAllowed:false,playbackCount:null,timingVerified:false})&&listen.diagnostic.integration==="BLOCKED","listening gate");
 for(const d of [r24,r3,r1])req(d.status==="draft"&&d.approval===approval&&d.sourceEvidence.fullSampleVerified===false&&d.sourceEvidence.rawSourceIdentityVerified===false&&pending(d.gates,d===r1?"languageReview|pinyinReview|visualReview|accessibility|fullSample|rights|owner":"languageReview|pinyinReview|fullSample|rights|owner"),"reading gates");
 req(r3.priorPilotBlob===pins[1].gitBlob&&r1.priorPilotBlob===pins[1].gitBlob&&r1.r3Blob===pins[2].gitBlob&&r24.snapshotBlob===r3.snapshotBlob&&r24.snapshotBlob===r1.snapshotBlob,"reading provenance");
 req(eq(listen.parts.map(p=>p.part),[1,2,3,4])&&eq(r24.parts.map(p=>p.part),[2,4])&&r1.part.part===1&&r3.part.part===3,"part coverage");
 const sections=[...listen.parts.map(p=>["listening",p]),...[r1.part,r24.parts[0],r3.part,r24.parts[1]].map(p=>["reading",p])];
 const kinds=["per-item-three-picture-choice","per-item-three-text-response-choice","shared-picture-bank-dialogue-matching","per-item-spoken-passage-and-question","shared-picture-bank-matching","response-matching","shared-word-bank-cloze","short-text-mcq"];
 const instructions=[
 "Nghe và chọn hình phù hợp trong ba phương án.",
 "Nghe câu hỏi và chọn lời đáp phù hợp trong ba phương án.",
 "Nghe hội thoại và chọn hình phù hợp trong sáu phương án.",
 "Nghe đoạn nói và câu hỏi, chọn một trong ba phương án phù hợp.",
 "Đọc câu và ghép với hình phù hợp.",
 "Đọc câu hỏi hoặc lời thoại, chọn câu đáp phù hợp.",
 "Chọn từ thích hợp để điền vào chỗ trống.",
 "Đọc câu hoặc đoạn ngắn, chọn đáp án phù hợp."
 ];
 const assets=[],ids=new Set(),slots=[],demoIds=[];
 function hanzi(f,cloze=false){
  req(exact(f,cloze?"zh|pinyin|referenceIds|blankAfterToken":"zh|pinyin|referenceIds")&&typeof f.zh==="string"&&f.zh.length>0&&f.zh.length<=240&&/^[\p{Script=Han}，。！？、；：□]+$/u.test(f.zh)&&typeof f.pinyin==="string"&&f.pinyin.length>0&&Array.isArray(f.referenceIds)&&f.referenceIds.length>0&&f.referenceIds.every(n=>Number.isInteger(n)&&n>=1&&n<=300),"visible Hanzi field");
  req((f.zh.match(/□/g)||[]).length===(cloze?1:0)&&(!cloze||(Number.isInteger(f.blankAfterToken)&&f.blankAfterToken>=0&&f.blankAfterToken<=f.referenceIds.length)),"blank");
  return f.zh;
 }
 function image(o,label){
  req(o&&typeof o.path==="string"&&/^docs\/(?:hsk1-listening-l1-assets|hsk1-listening-l1-revision-candidate|hsk1-listening-l3-assets|hsk1-reading-r1-assets)\/[a-z0-9-]+\.svg$/.test(o.path)&&/^[a-f0-9]{64}$/.test(o.gitBlob)&&Number.isInteger(o.bytes)&&o.bytes>0&&o.bytes<=20000&&o.width===240&&o.height===200&&o.rights==="pending-owner-review","image binding");
  req(!assets.some(a=>a.gitBlob===o.gitBlob||a.path===o.path),"duplicate image");
  const imageToken="img-"+String(assets.length+1).padStart(3,"0");
  assets.push({imageToken,path:o.path,gitBlob:o.gitBlob,bytes:o.bytes});
  return {label,kind:"image",imageToken,accessibleLabel:"Hình "+label};
 }
 function text(o,label){return {label,kind:"text",zh:hanzi(o.text)}}
 function bank(p,pic){req(Array.isArray(p)&&eq(p.map(o=>o.id),[..."ABCDEF"]),"bank identity");return p.map(o=>pic?image(o,o.id):text(o,o.id))}
 function lChoices(i,pic){
  req(Array.isArray(i.choices)&&eq(i.choices.map(c=>c.displayId),[..."ABC"])&&eq(i.choices.map(c=>c.sourceOptionId).sort(),[..."ABC"])&&i.choices.every(c=>c.option.id===c.sourceOptionId)&&i.choices.find(c=>c.displayId===i.correctDisplayId)?.sourceOptionId===i.sourceAnswerId,"display mapping");
  return i.choices.map(c=>{
   if(!pic){req(!Object.hasOwn(c,"renderAsset"),"text render asset");return text(c.option,c.displayId)}
   req(Object.hasOwn(c,"renderAsset")===(i.slot===4),"candidate scope");
   return image(c.renderAsset??c.option,c.displayId)
  });
 }
 const parts=sections.map(([section,p],n)=>{
  const isL=section==="listening",part=n%4+1,shared=[2,4,5,6].includes(n);
  req(p.part===part&&p.kind===kinds[n]&&typeof p.instructionVi==="string"&&p.items.length===5&&Boolean(p.example)===(n!==7),"part shape");
  const b=shared?bank(isL?p.bank:p.options,n===2||n===4):null;
  const mapped=[...(p.example?[p.example]:[]),...p.items].map((i,k)=>{
   const demo=Boolean(p.example)&&k===0,slot=demo?null:n*5+(p.example?k:k+1);
   req((i.slot??null)===slot&&typeof i.id==="string"&&/^pvt-hsk1-(listening|reading)-pilot0[1-4]-[lr][1-4]-(?:example|\d{2})$/.test(i.id)&&i.id.endsWith(demo?"-example":"-"+String(slot).padStart(2,"0"))&&i.id.includes(`-${isL?"l":"r"}${part}-`)&&i.id.startsWith("pvt-hsk1-"+section)&&!ids.has(i.id),"item identity");
   ids.add(i.id);if(demo)demoIds.push(i.id);else slots.push(slot);
   let choices=null,visible=[];
   if(isL){
    req(i.audio===null,"audio disabled");
    if(!shared)choices=lChoices(i,n===0);
    else req(b.some(o=>o.label===i.sourceAnswerId)&&i.correctDisplayId===i.sourceAnswerId,"shared listening key");
   }else{
    if(n===7){
     req(eq(i.options.map(o=>o.id),[..."ABC"])&&i.options.some(o=>o.id===i.answerId),"reading choices");
     choices=i.options.map(o=>text(o,o.id));
     visible=[{role:"passage",zh:hanzi(i.passage)},{role:"question",zh:hanzi(i.question)}];
    }else{
     req(b.some(o=>o.label===i.answerId),"shared reading key");
     visible=[{role:"prompt",zh:hanzi(i.prompt,n===6)}];
    }
   }
   return {itemId:i.id,slot,example:demo,visible,choices};
  });
  return {section,part,kind:p.kind,instructionVi:instructions[n],audioAvailable:false,sharedBank:b,example:p.example?mapped[0]:null,items:p.example?mapped.slice(1):mapped};
 });
 req(ids.size===47&&eq(slots,Array.from({length:40},(_,i)=>i+1))&&demoIds.length===7&&assets.length===30,"aggregate");
 const preview={format:"pvt-hsk1-preview-layout-qa-v1",status:"layout-only-not-an-exam",interactionEnabled:false,scoringEnabled:false,noticeVi:"Bản xem trước bố cục; chưa làm bài, chưa phát âm thanh. Ví dụ chưa hiển thị lời giải. Hình ảnh cần bộ kết xuất QA riêng.",parts};
 return {preview,assets};
}
function verifyPreview(preview,expected){
 if(JSON.stringify(preview)!==JSON.stringify(expected))throw Error("preview differs from whitelist projection");
 const exact=(x,k)=>x&&typeof x==="object"&&!Array.isArray(x)&&Object.keys(x).sort().join("|")===k.split("|").sort().join("|");
 const req=(v,m)=>{if(!v)throw Error("preview isolation: "+m)};
 req(exact(preview,"format|status|interactionEnabled|scoringEnabled|noticeVi|parts")&&!preview.interactionEnabled&&!preview.scoringEnabled&&preview.parts.length===8,"root");
 let items=0,choices=0,images=0,visible=0;
 function choice(c){
  req(c.kind==="image"?exact(c,"label|kind|imageToken|accessibleLabel")&&/^img-\d{3}$/.test(c.imageToken)&&c.accessibleLabel==="Hình "+c.label: c.kind==="text"&&exact(c,"label|kind|zh"),"choice");
  choices++;if(c.kind==="image")images++;
 }
 for(const p of preview.parts){
  req(exact(p,"section|part|kind|instructionVi|audioAvailable|sharedBank|example|items")&&p.audioAvailable===false,"part");
  p.sharedBank?.forEach(choice);
  for(const i of [...(p.example?[p.example]:[]),...p.items]){
   req(exact(i,"itemId|slot|example|visible|choices")&&Array.isArray(i.visible)&&i.visible.every(f=>exact(f,"role|zh"))&&(!i.choices||Array.isArray(i.choices))&&(p.section!=="listening"||i.visible.length===0),"item");
   items++;visible+=i.visible.length;i.choices?.forEach(choice);
  }
 }
 req(items===47&&images===30&&visible===28&&choices===93,"coverage");
 return {parts:8,items,scoredSlots:40,demos:7,choices,images,visibleReadingFields:visible,listeningTranscriptFields:0};
}
function controls(data,pins,result){
 const clone=x=>JSON.parse(JSON.stringify(x));let rejected=0;
 function rejects(fn){let failed=false;try{fn()}catch{failed=true}if(!failed)throw Error("invalid control "+rejected);rejected++}
 const badSource=[
 d=>d[0].approval="APPROVED",d=>d[0].gates.audioReview="pass",d=>d[0].parts.reverse(),
 d=>d[0].parts[0].items[3].choices.reverse(),d=>delete d[0].parts[0].items[3].choices[0].renderAsset,
 d=>d[0].parts[1].items[0].audio="fake.mp3",d=>d[2].priorPilotBlob="x",
 d=>d[3].part.options[0].path="https://example.com/a.svg",d=>d[3].part.options[0].rights="approved",
 d=>d[2].part.items[0].prompt.zh="没有空格。",d=>d[1].parts[1].items[0].options[0].text.zh="<script>",
 d=>d[3].part.items[0].id=d[3].part.example.id
 ];
 for(const edit of badSource){const d=clone(data);edit(d);rejects(()=>projectPreview(d,pins))}
 const badPreview=[
 p=>p.parts[0].items[0].answerId="C",p=>p.parts[2].items[0].visible=[{role:"transcript",zh:"你想买书吗？"}],
 p=>p.parts[1].items[0].choices[0].pinyin="x",p=>p.parts[0].items[0].choices[0].path="docs/source.svg",
 p=>p.parts[0].items[0].choices[0].accessibleLabel="Một chiếc tivi",
 p=>p.parts[4].sharedBank[0].gitBlob="x",p=>p.parts[7].items[0].feedbackVi="answer",
 p=>p.parts[5].example.selectedLabel="A",p=>p.scoringEnabled=true,p=>p.parts[0].audioAvailable=true,
 p=>p.parts[1].items[0].choices.reverse(),p=>p.parts[0].items.pop()
 ];
 for(const edit of badPreview){const p=clone(result.preview);edit(p);rejects(()=>verifyPreview(p,result.preview))}
 const d=clone(data);d[0].parts[0].items[0].script.zh="保密";d[0].parts[0].items[0].feedbackVi="OPERATOR SENTINEL";d[1].parts[1].items[0].feedbackVi="OPERATOR SENTINEL";d[3].part.options[0].altVi="OPERATOR SENTINEL";d[0].spokenQueue[0].segments[0].zh="保密";
 if(JSON.stringify(projectPreview(d,pins))!==JSON.stringify(result))throw Error("operator leakage");
 const fresh=projectPreview(data,pins);fresh.preview.parts[0].items[0].choices[0].accessibleLabel="changed";fresh.assets[0].path="changed";
 if(JSON.stringify(projectPreview(data,pins))!==JSON.stringify(result))throw Error("mutation leak");
 return {rejected,isolation:2};
}
const PINS=[{"path":"docs/HSK1_LISTENING_COMPOSED_QA.json","gitBlob":"66b561c53b0269e61bb0e42d7e07b087601c44d20e1fd62b0aa0bbf28ba5cbf2"},{"path":"docs/HSK1_READING_PILOT_01.json","gitBlob":"65a680f41b99ff9dd4243e65b1092cc55abb129a06b0d12ecd51ffb0fe620173"},{"path":"docs/HSK1_READING_PILOT_02.json","gitBlob":"8da94e84366a3f3b879fbb3e7648f0ea0ef07a78e4136b75ba74bf940713c468"},{"path":"docs/HSK1_READING_PILOT_03.json","gitBlob":"4fad866af7227723d50c005e4445a77f0029e094bfcb20d32934da67ecde09be"}];
function readPinned(p){const raw=readFileSync(new URL('../'+p.path,import.meta.url));if(createHash('sha256').update('blob '+raw.length+'\0').update(raw).digest('hex')!==p.gitBlob)throw Error('pin mismatch: '+p.path);return raw;}
function loadPreview(){const data=PINS.map(p=>JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(readPinned(p))));const result=projectPreview(data,PINS);for(const a of result.assets){const bytes=readPinned(a);if(bytes.length!==a.bytes)throw Error('asset length');}return {data,result};}
function loadDisplayPreview(){return loadPreview().result.preview;}
// QA renderer inputs only: never return operator data or the source registry.
function loadRenderInputs(){const {result}=loadPreview();const images=new Map(result.assets.map(a=>{const bytes=readPinned(a);if(bytes.length!==a.bytes)throw Error('asset length');return [a.imageToken,new TextDecoder('utf-8',{fatal:true}).decode(bytes)];}));return {preview:result.preview,images};}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){try{const args=process.argv.slice(2);if(args.length!==1||!['--self-test','--preview'].includes(args[0]))throw Error('usage: --self-test or --preview');const {data,result}=loadPreview();const report=verifyPreview(result.preview,result.preview);if(args[0]==='--self-test')console.log(JSON.stringify({...report,...controls(data,PINS,result),assetPins:result.assets.length,approval:'NOT IMPORTED / NOT APPROVED'},null,2));else console.log(JSON.stringify(result.preview,null,2));}catch(e){console.error('FAIL: '+e.message);process.exitCode=2;}}
export {projectPreview,verifyPreview,loadDisplayPreview,loadRenderInputs};
