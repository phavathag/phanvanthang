// QA-only deterministic composition; never writes to learner runtime or approves content.
import {readFileSync,statSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {verifyReadingFields,verifyProjectionHash} from './check-hsk1-reading-lexical.mjs';
import {referenceProjection} from './check-hsk1-crosswalk.mjs';
function compose(l2,l3,contrast,cue,context,pins){
 const req=(ok,msg)=>{if(!ok)throw Error("L3 final QA: "+msg)},eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b),exact=(o,keys)=>o&&typeof o==="object"&&!Array.isArray(o)&&Object.keys(o).sort().join("|")===keys.split("|").sort().join("|");
 const approval="NOT IMPORTED / NOT APPROVED", status="candidate-not-applied-to-source", pending="language|pinyin|recognition|accessibility|audio|fullSample|rights|owner";
 req(pins.length===5&&new Set(pins).size===5&&pins.every(x=>/^[a-f0-9]{64}$/.test(x)),"pins");
 req([l2,l3].every(d=>d.status==="draft"&&d.approval===approval&&d.audioPolicy.status==="script-only"&&d.audioPolicy.renderedAudio===false&&d.audioPolicy.localVoiceVerified===false&&d.audioPolicy.remoteFallbackAllowed===false&&d.audioPolicy.timingVerified===false&&d.audioPolicy.playbackCount===null),"draft boundary");
 req(Object.values(l3.gates).every(x=>x==="pending")&&Object.keys(l3.gates).length===8,"source gates");
 for(const c of [contrast,cue,context])req(c.status===status&&c.approval===approval&&exact(c.gates,pending)&&Object.values(c.gates).every(v=>v==="pending"),"candidate gates");
 req(contrast.format==="pvt-hsk1-l3-dialogue-revision-v1"&&contrast.scope==="two-dialogue-contrast-revision-only"&&cue.format==="pvt-hsk1-l3-cue-revision-v1"&&cue.scope==="slot11-response-order-only"&&context.format==="pvt-hsk1-l3-context-revision-v1"&&context.scope==="slots12-14-15-dialogue-context-only","overlay scope");
 req(eq(contrast.sourcePins,{l2:pins[0],l3:pins[1]})&&eq(cue.sourcePins,pins.slice(0,3))&&eq(context.sourcePins,pins.slice(0,4)),"pin chain");
 const part=l3.part,items=part.items,demo=part.example;
 req(part.part===3&&part.kind==="shared-picture-bank-dialogue-matching"&&eq(part.options.map(o=>o.id),[..."ABCDEF"])&&part.options.every(o=>o.rights==="pending-owner-review"&&o.width===240&&o.height===200&&/^[a-f0-9]{64}$/.test(o.gitBlob)),"picture bank");
 req(eq(items.map(x=>x.slot),[11,12,13,14,15])&&eq(items.map(x=>x.answerId),["D","A","B","F","C"])&&demo.answerId==="E"&&new Set([demo,...items].map(x=>x.id)).size===6&&[demo,...items].every(x=>x.audio===null),"keys/audio");
 req(eq(contrast.changes.map(x=>x.slot),[11,13])&&eq(cue.changes.map(x=>x.slot),[11])&&eq(context.changes.map(x=>x.slot),[12,14,15])&&eq(context.additionalReferences,[{referenceId:208,hanzi:"天气"},{referenceId:277,hanzi:"怎么样"}]),"overlay coverage");
 const vocab=new Map();
 for(const w of [...l2.vocabulary,...l3.vocabulary,...context.additionalReferences]){
  req(!vocab.has(w.referenceId)||vocab.get(w.referenceId)===w.hanzi,"reference conflict");vocab.set(w.referenceId,w.hanzi);
 }
 const full=new Map();
 for(const c of [...contrast.changes,...context.changes]){
  const i=items.find(x=>x.slot===c.slot);
  req(exact(c,"slot|itemId|sourceAnswerId|turns|feedbackVi")&&c.itemId===i.id&&c.sourceAnswerId===i.answerId&&!full.has(c.slot),"full overlay identity");
  full.set(c.slot,c);
 }
 const order=cue.changes[0],old=full.get(11);
 req(exact(order,"slot|itemId|sourceAnswerId|speaker|text|feedbackVi")&&order.slot===11&&order.itemId===old.itemId&&order.sourceAnswerId===old.sourceAnswerId&&order.speaker==="speaker2","cue identity");
 const out=items.map(i=>{
  const c=full.get(i.slot);req(c,"missing overlay");
  const turns=i.slot===11?[c.turns[0],{speaker:order.speaker,text:order.text}]:c.turns;
  const feedbackVi=i.slot===11?order.feedbackVi:c.feedbackVi;
  return {id:i.id,slot:i.slot,answerId:i.answerId,audio:null,turns,feedbackVi};
 });
 const example={id:demo.id,answerId:demo.answerId,audio:null,turns:demo.turns,feedbackVi:demo.feedbackVi};
 const fields=[example,...out].flatMap(i=>{
  req(eq(i.turns.map(t=>t.speaker),["speaker1","speaker2"])&&typeof i.feedbackVi==="string"&&i.feedbackVi.length>0&&i.feedbackVi.length<=600,"turn/feedback coverage");
  for(const t of i.turns){
   const f=t.text;
   req(exact(t,"speaker|text")&&exact(f,"zh|pinyin|referenceIds")&&typeof f.zh==="string"&&f.zh.length>0&&typeof f.pinyin==="string"&&/^[\p{Script=Latin}\p{M}\s,.!?;:'’]+$/u.test(f.pinyin)&&Array.isArray(f.referenceIds)&&f.referenceIds.length>0&&f.referenceIds.every(id=>Number.isInteger(id)&&vocab.has(id))&&f.referenceIds.map(id=>vocab.get(id)).join("")===f.zh.replace(/[，。？！、；：\s]/gu,""),"text fields");
  }
  return i.turns.map(t=>t.text);
 });
 const used=[...new Set(fields.flatMap(f=>f.referenceIds))].sort((a,b)=>a-b);
 const tokenCount=fields.reduce((n,f)=>n+f.referenceIds.length,0);
 const changedTurns=out.reduce((n,i,j)=>n+i.turns.filter((t,k)=>!eq(t,items[j].turns[k])).length,0);
 req(fields.length===12&&tokenCount===59&&changedTurns===9&&out.every((i,j)=>i.feedbackVi!==items[j].feedbackVi)&&eq(out[4].turns[1],items[4].turns[1]),"changed fields");
 const bank=new Map([[64,"A"],[190,"B"],[227,"C"],[189,"D"],[125,"E"],[54,"F"]]);
 const mentions=out.map(i=>i.turns.flatMap(t=>t.text.referenceIds.filter(x=>bank.has(x)).map(x=>bank.get(x))));
 req(eq(mentions,[["B","D","B"],["A"],["D","B"],["F"],["C"]]),"whole-bank cue");
 const eligible=mentions.map(a=>[...new Set(a)].filter(k=>k!=="E"));
 const assignments=[];function visit(n,seq){if(n===eligible.length){assignments.push(seq);return;}for(const k of eligible[n])if(!seq.includes(k))visit(n+1,[...seq,k]);}visit(0,[]);
 const forced=out.filter((i,n)=>assignments.every(a=>a[n]===i.answerId)).map(x=>x.slot);
 req(assignments.length===2&&assignments.some(a=>eq(a,out.map(i=>i.answerId)))&&eq(forced,[12,14,15]),"matching feasibility");
 return {format:"pvt-hsk1-l3-composed-review-v1",status:"qa-only-not-applied-to-source",approval,sourcePins:pins,scope:"operator-only-script-and-feedback-review",gates:{...context.gates},audioPolicy:{...l3.audioPolicy},sourcePart:part.part,sourceInstructionVi:part.instructionVi,assets:part.options.map(o=>({id:o.id,gitBlob:o.gitBlob})),example,items:out,diagnostic:{textFields:fields.length,tokenOccurrences:tokenCount,referenceIds:used.length,changedTurns,changedFeedback:5,forcedSlots:forced,feasibleAssignments:assignments.length,recognition:"NOT RUN",integration:"BLOCKED"}};
}
function verifyPacket(packet,data,pins){
 const expected=compose(...data,pins);
 if(JSON.stringify(packet)!==JSON.stringify(expected))throw Error("L3 final QA: packet differs from deterministic composition");
 return expected.diagnostic;
}
function controls(packet,data,pins){
 const clone=x=>JSON.parse(JSON.stringify(x));
 const packetEdits=[
  p=>p.approval="APPROVED",p=>p.gates.audio="pass",p=>p.sourcePins.reverse(),p=>p.assets.reverse(),
  p=>p.example.answerId="A",p=>p.example.turns[0].text.zh="你好。",
  p=>p.items[0].feedbackVi=data[2].changes[0].feedbackVi,
  p=>p.items[0].turns[1]=data[2].changes[0].turns[1],p=>p.items[1].answerId="B",
  p=>p.items[2].turns[0].text.pinyin="wrong",p=>p.items[3].audio="fake.mp3",
  p=>p.items[4].turns.reverse(),p=>p.items.pop(),p=>p.items[0].score=1
 ];
 const sourceEdits=[
  d=>d[2].changes[0].itemId="other",d=>d[3].changes[0].speaker="speaker1",
  d=>d[4].changes.reverse(),d=>d[4].additionalReferences[0].referenceId=999,
  d=>d[1].audioPolicy.remoteFallbackAllowed=true,d=>d[1].part.options[0].rights="approved"
 ];
 let count=0;
 const reject=fn=>{let rejected=false;try{fn()}catch{rejected=true}if(!rejected)throw Error("negative accepted "+count);count++;};
 for(const edit of packetEdits){const p=clone(packet);edit(p);reject(()=>verifyPacket(p,data,pins));}
 for(const edit of sourceEdits){const d=clone(data);edit(d);reject(()=>verifyPacket(packet,d,pins));}
 return count;
}
function readPinned(path,pin){const b=readFileSync(new URL('../'+path,import.meta.url));if(createHash('sha256').update('blob '+b.length+'\0').update(b).digest('hex')!==pin)throw Error('pin mismatch');return JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(b));}
try{
 const args=process.argv.slice(2);if(args.length!==0&&(args.length!==2||args[0]!=='--reference'||!args[1]||args[1].startsWith('--')))throw Error('invalid args');
 const paths=["docs/HSK1_LISTENING_PILOT_02.json","docs/HSK1_LISTENING_PILOT_03.json","docs/HSK1_L3_DIALOGUE_REVISION_CANDIDATE.json","docs/HSK1_L3_CUE_REVISION_CANDIDATE.json","docs/HSK1_L3_CONTEXT_REVISION_CANDIDATE.json"],pins=["8bcb184ef67bd09d673a826a62153facb91287aec6b4cf97e75c2804d1a46385","6a0fe1f4d90b7fe8faabbacd837cb35323c35c2a0e1f3b6d3c058371d9964d75","c7b0d7962c9509ad7a8f62d1364d596f304863423c620b943c7606832318badb","1f772fe0fae11a10ee13b3746179523a13c4070a4ca94bde252a19238aed3595","29170c70ffe239b0089d771660110e8fe9a9603aee005a1bf8efa116c56639f8"];
 const data=paths.map((p,i)=>readPinned(p,pins[i]));
 const packet=readPinned('docs/HSK1_L3_COMPOSED_REVIEW.json','4773477d882ff3ffeba3b8f923167199444c09c432ea301d88f7046ff9e9cf39');
 const diagnostic=verifyPacket(packet,data,pins),negativeControls=controls(packet,data,pins);let lexical=null;
 if(args.length){const st=statSync(args[1]);if(!st.isFile()||st.size>8000000)throw Error('invalid reference');const bytes=readFileSync(args[1]);if(bytes.length>8000000)throw Error('invalid reference size');const rows=referenceProjection(JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes)));verifyProjectionHash(rows);lexical=verifyReadingFields([packet.example,...packet.items].flatMap(i=>i.turns.map(t=>t.text)),rows);}
 console.log(JSON.stringify({...diagnostic,negativeControls,sourceCheck:lexical?'MATCH_PINNED_PROJECTION':'NOT_RUN',lexical,approval:packet.approval},null,2));
}catch(e){console.error('FAIL: '+e.message+'; no approval.');process.exitCode=2;}
