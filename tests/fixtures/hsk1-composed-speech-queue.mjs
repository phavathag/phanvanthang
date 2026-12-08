// QA-only projection of the latest operator packet; not a production trust boundary.
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
function projectComposedSpeechQueue(packet){
 const req=(ok,m)=>{if(!ok)throw Error("Composed speech QA: "+m)},eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b),exact=(x,k)=>x&&typeof x==="object"&&!Array.isArray(x)&&Object.keys(x).sort().join("|")===k.split("|").sort().join("|");
 req(exact(packet,"format|status|approval|scope|sourcePins|gates|audioPolicy|parts|spokenQueue|diagnostic")&&packet.format==="pvt-hsk1-listening-composed-qa-v1"&&packet.status==="qa-only-not-applied-to-source"&&packet.approval==="NOT IMPORTED / NOT APPROVED"&&packet.scope==="operator-only-listening-review","boundary");
 req(exact(packet.gates,"semanticReview|pinyinReview|visualReview|accessibility|fullSample|rights|audioReview|deviceQA|timing|owner")&&Object.values(packet.gates).every(v=>v==="pending"),"gates");
 req(eq(packet.audioPolicy,{status:"script-only",renderedAudio:false,localVoiceVerified:false,remoteFallbackAllowed:false,playbackCount:null,timingVerified:false})&&packet.diagnostic.integration==="BLOCKED"&&packet.diagnostic.recognition==="NOT RUN","audio boundary");
 req(packet.diagnostic.scoredItems===20&&packet.diagnostic.demos===4&&packet.diagnostic.uniqueIds===24&&packet.diagnostic.spokenSegments===36&&packet.sourcePins.length===14,"coverage");
 const kinds=["per-item-three-picture-choice","per-item-three-text-response-choice","shared-picture-bank-dialogue-matching","per-item-spoken-passage-and-question"];
 req(Array.isArray(packet.parts)&&packet.parts.length===4&&Array.isArray(packet.spokenQueue)&&packet.spokenQueue.length===24,"parts/queue");
 const ids=new Set(),out=[];
 for(const [j,p] of packet.parts.entries()){
  req(p.part===j+1&&p.kind===kinds[j]&&Array.isArray(p.items)&&p.items.length===5,"part order");
  for(const [k,i] of [p.example,...p.items].entries()){
   const slot=k===0?null:j*5+k;
   req(i.slot===slot&&i.audio===null&&typeof i.id==="string"&&/^pvt-hsk1-listening-pilot0[1-4]-l[1-4]-(?:example|\d{2})$/.test(i.id)&&!ids.has(i.id),"item identity");
   req(i.id===`pvt-hsk1-listening-pilot0${j+1}-l${j+1}-${slot===null?"example":String(slot).padStart(2,"0")}`,"slot identity");
   ids.add(i.id);
   function segment(role,field){
    req(exact(field,"zh|pinyin|referenceIds")&&typeof field.zh==="string"&&field.zh.length>0&&field.zh.length<=200&&/^[\p{Script=Han}，。！？、；：]+$/u.test(field.zh)&&typeof field.pinyin==="string"&&field.pinyin.length>0&&Array.isArray(field.referenceIds)&&field.referenceIds.length>0&&field.referenceIds.every(id=>Number.isInteger(id)&&id>=1&&id<=300),"speech field");
    return {role,zh:field.zh,pinyin:field.pinyin};
   }
   let expected;
   if(j===2){
    req(Array.isArray(i.turns)&&eq(i.turns.map(t=>t.speaker),["speaker1","speaker2"])&&i.turns.every(t=>exact(t,"speaker|text")),"speaker order");
    expected=i.turns.map(t=>segment(t.speaker,t.text));
   }else if(j===3)expected=[segment("narration",i.passage),segment("question",i.question)];
   else expected=[segment("narration",i.script)];
   const source=packet.spokenQueue[out.length];
   req(exact(source,"id|slot|segments")&&source.id===i.id&&source.slot===slot&&Array.isArray(source.segments)&&source.segments.every(s=>exact(s,"role|zh|pinyin"))&&eq(source.segments,expected),"queue/content drift");
   // The existing fixture deliberately accepts prompt for a single utterance.
   // Strip all operator metadata and lexical Pinyin; do not change Hanzi.
   out.push({itemId:i.id,example:slot===null,segments:expected.map(s=>({role:j<2?"prompt":s.role,zh:s.zh}))});
  }
 }
 req(ids.size===24&&out.filter(x=>x.example).length===4&&out.reduce((n,x)=>n+x.segments.length,0)===36,"output coverage");
 return out;
}
function compareQueues(oldQueue,newQueue){
 const req=(v,m)=>{if(!v)throw Error("Speech queue delta: "+m)},eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 req(oldQueue.length===24&&newQueue.length===24,"coverage");
 const changed=[],changedSegments=[];
 for(const [n,old] of oldQueue.entries()){
  const next=newQueue[n];
  req(old.itemId===next.itemId&&old.example===next.example&&old.segments.length===next.segments.length,"identity");
  req(eq(old.segments.map(s=>s.role),next.segments.map(s=>s.role)),"role order");
  const diffs=old.segments.map((s,i)=>s.zh!==next.segments[i].zh?i+1:0).filter(Boolean);
  if(diffs.length){req(!old.example&&/l3-\d{2}$/.test(old.itemId),"scope");changed.push(Number(old.itemId.slice(-2)));changedSegments.push(...diffs.map(turn=>({slot:Number(old.itemId.slice(-2)),turn})));}
 }
 req(eq(changed,[11,12,13,14,15])&&eq(changedSegments,[{slot:11,turn:1},{slot:11,turn:2},{slot:12,turn:1},{slot:12,turn:2},{slot:13,turn:1},{slot:13,turn:2},{slot:14,turn:1},{slot:14,turn:2},{slot:15,turn:1}]),"exact changed turns");
 return {items:24,segments:36,changedItems:changed.length,changedSegments:changedSegments.length,unchangedSegments:36-changedSegments.length};
}
function projectionControls(packet,oldQueue,queue){
 const clone=x=>JSON.parse(JSON.stringify(x));
 const edits=[
 p=>p.approval="APPROVED",p=>p.gates.audioReview="pass",p=>p.audioPolicy.remoteFallbackAllowed=true,
 p=>p.parts.reverse(),p=>p.parts[0].example.slot=1,p=>p.parts[0].items[0].id=p.parts[0].example.id,
 p=>p.parts[2].items[0].turns.reverse(),p=>p.parts[3].items[0].audio="fake.mp3",
 p=>p.spokenQueue[13].segments[1].zh=oldQueue[13].segments[1].zh,
 p=>p.spokenQueue[14].segments[0].pinyin="wrong",p=>p.spokenQueue[18].segments.reverse(),
 p=>p.spokenQueue[0].answerId="B",p=>p.spokenQueue[0].segments[0].feedbackVi="answer",
 p=>p.spokenQueue.pop(),p=>p.parts[1].items[0].script.referenceIds=[999],
 p=>p.spokenQueue[1].slot=99,p=>p.diagnostic.integration="APPROVED"
 ];
 let count=0;for(const edit of edits){const x=clone(packet);edit(x);let failed=false;try{projectComposedSpeechQueue(x)}catch{failed=true}if(!failed)throw Error("projection control accepted "+count);count++}
 // Output is a fresh, narrow snapshot; unrelated operator-only values never enter it.
 const x=clone(packet);x.parts[0].example.feedbackVi="UNRELATED OPERATOR SENTINEL";x.parts[0].example.correctDisplayId="Z";
 if(JSON.stringify(projectComposedSpeechQueue(x))!==JSON.stringify(queue))throw Error("operator leakage");
 const q=projectComposedSpeechQueue(packet);q[0].segments[0].zh="错误";if(JSON.stringify(projectComposedSpeechQueue(packet))!==JSON.stringify(queue))throw Error("mutation isolation");
 return {rejected:count,isolation:2};
}
function loadComposedPacket(){
 const raw=readFileSync(new URL('../../docs/HSK1_LISTENING_COMPOSED_QA.json',import.meta.url));
 if(createHash('sha256').update('blob '+raw.length+'\0').update(raw).digest('hex')!=='66b561c53b0269e61bb0e42d7e07b087601c44d20e1fd62b0aa0bbf28ba5cbf2')throw Error('operator packet pin mismatch');
 return JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(raw));
}
function loadComposedSpeechQueue(){return projectComposedSpeechQueue(loadComposedPacket());}
export {projectComposedSpeechQueue,compareQueues,projectionControls,loadComposedPacket,loadComposedSpeechQueue};
