// QA-only literal-token cue diagnostic; not a learner score or approval.
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
function audit(l2,l3,contrast,cue,pins) {
 const req=(ok,msg)=>{if(!ok)throw Error("L3 shared bank: "+msg)};
 const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 const exact=(x,k)=>x&&typeof x==="object"&&!Array.isArray(x)&&Object.keys(x).sort().join("|")===k.split("|").sort().join("|");
 const keys=["A","B","C","D","E","F"], slots=[11,12,13,14,15], status="candidate-not-applied-to-source", approval="NOT IMPORTED / NOT APPROVED";
 req(pins.length===4&&pins.every(x=>/^[a-f0-9]{64}$/.test(x))&&new Set(pins).size===4,"pins");
 for(const d of [l2,l3])req(d.status==="draft"&&d.approval===approval&&d.audioPolicy.status==="script-only"&&d.audioPolicy.remoteFallbackAllowed===false&&d.audioPolicy.renderedAudio===false,"draft boundary");
 for(const c of [contrast,cue])req(c.status===status&&c.approval===approval&&exact(c.gates,"language|pinyin|recognition|accessibility|audio|fullSample|rights|owner")&&Object.values(c.gates).every(v=>v==="pending"),"pending gates");
 req(contrast.format==="pvt-hsk1-l3-dialogue-revision-v1"&&contrast.scope==="two-dialogue-contrast-revision-only"&&cue.format==="pvt-hsk1-l3-cue-revision-v1"&&cue.scope==="slot11-response-order-only","candidate scope");
 req(eq(contrast.sourcePins,{l2:pins[0],l3:pins[1]})&&eq(cue.sourcePins,pins.slice(0,3)),"candidate pins");
 req(l3.part.part===3&&l3.part.kind==="shared-picture-bank-dialogue-matching"&&eq(l3.part.options.map(o=>o.id),keys)&&l3.part.options.every(o=>o.rights==="pending-owner-review"),"picture bank");
 const items=l3.part.items,example=l3.part.example;
 req(eq(items.map(i=>i.slot),slots)&&example.answerId==="E"&&eq([example,...items].map(i=>i.answerId).sort(),keys)&&new Set([example,...items].map(i=>i.id)).size===6&&[example,...items].every(i=>i.audio===null),"one-use keys / audio");
 req(eq(contrast.changes.map(c=>c.slot),[11,13])&&eq(cue.changes.map(c=>c.slot),[11]),"overlay coverage");
 const vocab=new Map();for(const w of [...l2.vocabulary,...l3.vocabulary]){
   req(!vocab.has(w.referenceId)||vocab.get(w.referenceId)===w.hanzi,"vocab conflict");vocab.set(w.referenceId,w.hanzi)
 }
 const pictureWords=[[64,"狗","A"],[190,"书","B"],[227,"下雨","C"],[189,"手机","D"],[125,"米饭","E"],[54,"飞机","F"]];
 const bank=new Map();for(const [id,hanzi,key] of pictureWords){req(vocab.get(id)===hanzi,"picture token identity");bank.set(id,key)}
 function mentions(turns){
   req(eq(turns.map(t=>t.speaker),["speaker1","speaker2"]),"speaker order");
   const out=[];
   for(const t of turns){
     const f=t.text;req(exact(t,"speaker|text")&&exact(f,"zh|pinyin|referenceIds")&&typeof f.zh==="string"&&typeof f.pinyin==="string"&&f.referenceIds.length>0,"turn shape");
     req(f.referenceIds.every(id=>vocab.has(id))&&f.referenceIds.map(id=>vocab.get(id)).join("")===f.zh.replace(/[，。？！、；：\s]/gu,""),"token segmentation");
     for(const id of f.referenceIds)if(bank.has(id))out.push(bank.get(id));
   }return out
 }
 req(eq(mentions(example.turns),["E"]),"demo mention");
 const overlays=new Map();
 for(const c of contrast.changes){const i=items.find(x=>x.slot===c.slot);req(exact(c,"slot|itemId|sourceAnswerId|turns|feedbackVi")&&c.itemId===i.id&&c.sourceAnswerId===i.answerId&&typeof c.feedbackVi==="string"&&c.feedbackVi.length>0,"contrast identity");mentions(c.turns);overlays.set(c.slot,c.turns)}
 const change=cue.changes[0],i=items.find(x=>x.slot===11);
 req(exact(change,"slot|itemId|sourceAnswerId|speaker|text|feedbackVi")&&change.itemId===i.id&&change.sourceAnswerId===i.answerId&&change.speaker==="speaker2"&&typeof change.feedbackVi==="string"&&change.feedbackVi.length>0,"cue identity");
 const available=keys.filter(x=>x!==example.answerId);
 function solve(options){
   const assignments=[];
   function visit(row,used,seq){if(row===options.length){assignments.push(seq.slice());return}
     for(const k of options[row])if(!used.has(k)){used.add(k);seq.push(k);visit(row+1,used,seq);seq.pop();used.delete(k)}}
   visit(0,new Set(),[]);
   const forced=options.map((_,i)=>assignments.length&&assignments.every(a=>a[i]===assignments[0][i])?assignments[0][i]:null);
   return {assignments,forced}
 }
 function analyze(stage,turns){
   const rows=items.map((i,j)=>{
     const ms=mentions(turns[j]),distinct=available.filter(k=>ms.includes(k));
     req(ms.length>0&&distinct.includes(i.answerId),"missing true key mention");
     const counts=distinct.map(k=>[k,ms.filter(x=>x===k).length]),max=Math.max(...counts.map(x=>x[1]));
     const mode=counts.filter(x=>x[1]===max).map(x=>x[0]);
     return {slot:i.slot,key:i.answerId,mentions:ms,eligible:distinct,uniqueMode:mode.length===1?mode[0]:null}
   });
   const {assignments,forced}=solve(rows.map(r=>r.eligible));
   req(assignments.length>0&&assignments.some(a=>eq(a,items.map(i=>i.answerId))),"actual key not feasible");
   const score=(get)=>({correct:rows.filter((r,i)=>get(r,i)===r.key).length,predictions:rows.filter((r,i)=>get(r,i)!==null).length});
   return {stage,rows,first:score(r=>r.mentions[0]),last:score(r=>r.mentions.at(-1)),uniqueFrequency:score(r=>r.uniqueMode),singleEligible:score(r=>r.eligible.length===1?r.eligible[0]:null),globalForced:score((r,i)=>forced[i]),feasibleAssignments:assignments.length,assignments}
 }
 const original=items.map(i=>i.turns),prior=items.map(i=>overlays.get(i.slot)??i.turns),final=prior.map((turns,j)=>j===0?[turns[0],{speaker:change.speaker,text:change.text}]:turns);
 const stages=[analyze("source",original),analyze("contrast",prior),analyze("response-order",final)];
 const base=stages[2].rows.map(r=>r.eligible);
 const singleExtra=base.map((a,i)=>i===4?[...a,"F"]:a);
 const reciprocal=singleExtra.map((a,i)=>i===3?[...a,"C"]:a);
 const counterfactuals={singleExtraEdge:solve(singleExtra).assignments.length,reciprocalEdges:solve(reciprocal).assignments.length};
 req(eq(stages.map(s=>s.feasibleAssignments),[1,2,2])&&eq(stages.map(s=>s.globalForced.correct),[5,3,3])&&eq(stages.map(s=>s.singleEligible.correct),[5,3,3])&&eq(stages.map(s=>s.last.correct),[5,5,4])&&counterfactuals.singleExtraEdge===2&&counterfactuals.reciprocalEdges===4,"expected diagnostic");
 return {model:"literal-picture-token-edges; example E reserved; one use each",stages,counterfactuals,recognition:"NOT RUN",integration:"BLOCKED",approval}
}
function negatives(data,pins){
 const clone=x=>JSON.parse(JSON.stringify(x));
 const edits=[
  a=>a[1].approval="APPROVED",
  a=>a[3].gates.recognition="pass",
  a=>delete a[2].gates.owner,
  a=>a[1].audioPolicy.remoteFallbackAllowed=true,
  a=>a[1].part.options.reverse(),
  a=>a[1].part.example.answerId="A",
  a=>a[1].part.items[1].answerId="D",
  a=>a[1].part.items[0].audio="fake.mp3",
  a=>a[2].changes[0].itemId="wrong",
  a=>a[3].changes[0].sourceAnswerId="B",
  a=>a[3].changes[0].speaker="speaker1",
  a=>a[3].sourcePins.reverse(),
  a=>a[1].vocabulary.find(v=>v.referenceId===64).hanzi="猫",
  a=>a[3].changes[0].text.referenceIds[0]=999,
  a=>a[3].changes[0].text.zh="我想买书，不想买手机。",
  a=>a[2].changes[1].turns.reverse(),
  a=>a[1].part.items[4].turns=[{speaker:"speaker1",text:{zh:"你去吗？",pinyin:"Nǐ qù ma?",referenceIds:[146,167,115]}},{speaker:"speaker2",text:{zh:"对。",pinyin:"Duì.",referenceIds:[44]}}]
 ];
 let count=0;for(const [i,edit] of edits.entries()){const x=clone(data);edit(x);let rejected=false;try{audit(...x,pins)}catch{rejected=true}if(!rejected)throw Error("negative accepted "+i);count++}
 // Deliberately accepted: a lexical-only audit cannot detect every semantic
 // regression. Changing slot 15 reply to 'Yes' leaves its question's C edge.
 const limitation=clone(data);
 limitation[1].part.items[4].turns[1].text={zh:"对。",pinyin:"Duì.",referenceIds:[44]};
 audit(...limitation,pins);
 return {rejected:count,documentedLexicalLimitation:1};
}
function readPinned(path,pin){
 const bytes=readFileSync(new URL('../'+path,import.meta.url));
 if(createHash('sha256').update('blob '+bytes.length+'\0').update(bytes).digest('hex')!==pin)throw Error('pin mismatch');
 return JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes));
}
try{
 if(process.argv.length!==2)throw Error('no arguments expected');
 const paths=["docs/HSK1_LISTENING_PILOT_02.json","docs/HSK1_LISTENING_PILOT_03.json","docs/HSK1_L3_DIALOGUE_REVISION_CANDIDATE.json","docs/HSK1_L3_CUE_REVISION_CANDIDATE.json"];
 const pins=["8bcb184ef67bd09d673a826a62153facb91287aec6b4cf97e75c2804d1a46385","6a0fe1f4d90b7fe8faabbacd837cb35323c35c2a0e1f3b6d3c058371d9964d75","c7b0d7962c9509ad7a8f62d1364d596f304863423c620b943c7606832318badb","1f772fe0fae11a10ee13b3746179523a13c4070a4ca94bde252a19238aed3595"];
 const data=paths.map((p,i)=>readPinned(p,pins[i]));
 console.log(JSON.stringify({...audit(...data,pins),controls:negatives(data,pins)},null,2));
}catch(e){console.error('FAIL: '+e.message+'; no approval.');process.exitCode=2;}
