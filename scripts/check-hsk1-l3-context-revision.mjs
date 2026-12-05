// QA-only contextual dialogue candidate; no source/runtime integration.
import {readFileSync,statSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {verifyReadingFields,verifyProjectionHash} from './check-hsk1-reading-lexical.mjs';
import {referenceProjection} from './check-hsk1-crosswalk.mjs';
function validate(c,l2,l3,contrast,cue,pins){
 const req=(v,m)=>{if(!v)throw Error("L3 context: "+m)},eq=(x,y)=>JSON.stringify(x)===JSON.stringify(y),exact=(x,k)=>x&&typeof x==="object"&&!Array.isArray(x)&&Object.keys(x).sort().join("|")===k.split("|").sort().join("|");
 req(exact(c,"format|status|approval|sourcePins|scope|gates|additionalReferences|changes")&&c.format==="pvt-hsk1-l3-context-revision-v1"&&c.status==="candidate-not-applied-to-source"&&c.approval==="NOT IMPORTED / NOT APPROVED"&&c.scope==="slots12-14-15-dialogue-context-only"&&eq(c.sourcePins,pins),"boundary");
 req(exact(c.gates,"language|pinyin|recognition|accessibility|audio|fullSample|rights|owner")&&Object.values(c.gates).every(v=>v==="pending")&&[contrast,cue].every(d=>d.status===c.status&&d.approval===c.approval&&eq(d.gates,c.gates)),"gates");
 req([l2,l3].every(d=>d.status==="draft"&&d.approval===c.approval&&d.audioPolicy.status==="script-only"&&d.audioPolicy.renderedAudio===false&&d.audioPolicy.remoteFallbackAllowed===false)&&eq(contrast.sourcePins,{l2:pins[0],l3:pins[1]})&&eq(cue.sourcePins,pins.slice(0,3)),"sources");
 const bank=l3.part.options,items=l3.part.items,example=l3.part.example;
 req(eq(bank.map(x=>x.id),["A","B","C","D","E","F"])&&bank.every(x=>x.rights==="pending-owner-review")&&eq(items.map(x=>x.slot),[11,12,13,14,15])&&eq(items.map(x=>x.answerId),["D","A","B","F","C"])&&example.answerId==="E"&&[example,...items].every(x=>x.audio===null),"bank");
 req(eq(c.additionalReferences,[{referenceId:208,hanzi:"天气"},{referenceId:277,hanzi:"怎么样"}]),"extra references");
 req(eq(contrast.changes.map(x=>x.slot),[11,13])&&eq(cue.changes.map(x=>x.slot),[11])&&eq(c.changes.map(x=>x.slot),[12,14,15]),"coverage");
 const vocab=new Map();
 for(const x of [...l2.vocabulary,...l3.vocabulary,...c.additionalReferences]){req(!vocab.has(x.referenceId)||vocab.get(x.referenceId)===x.hanzi,"vocab conflict");vocab.set(x.referenceId,x.hanzi);}
 const expected=[
  [["你家有几只狗？","Nǐ jiā yǒu jǐ zhī gǒu?",[146,86,263,85,287,64]],["我家有两只。","Wǒ jiā yǒu liǎng zhī.",[221,86,263,111,287]]],
  [["你坐车回家吗？","Nǐ zuò chē huí jiā ma?",[146,298,20,81,86,115]],["不，我坐飞机回家。","Bù, wǒ zuò fēijī huí jiā.",[13,221,298,54,81,86]]],
  [["今天天气怎么样？","Jīntiān tiānqì zěnmeyàng?",[94,208,277]],["下雨了。","Xiàyǔ le.",[227,108]]]
 ];
 const changedFields=[];
 for(const [j,x] of c.changes.entries()){
  const i=items.find(i=>i.slot===x.slot);
  req(exact(x,"slot|itemId|sourceAnswerId|turns|feedbackVi")&&i.id===x.itemId&&i.answerId===x.sourceAnswerId&&typeof x.feedbackVi==="string"&&x.feedbackVi.length>0&&x.feedbackVi.length<=600&&eq(x.turns.map(t=>t.speaker),["speaker1","speaker2"]),"identity");
  for(const [k,t] of x.turns.entries()){
   const f=t.text,e=expected[j][k];
   req(exact(t,"speaker|text")&&exact(f,"zh|pinyin|referenceIds")&&eq([f.zh,f.pinyin,f.referenceIds],e)&&f.referenceIds.map(id=>vocab.get(id)).join("")===f.zh.replace(/[，。？！\s]/gu,""),"wording/segmentation");
   if(!eq(t,i.turns[k]))changedFields.push(f);
  }
 }
 req(changedFields.length===5&&eq(c.changes[2].turns[1],items[4].turns[1]),"field scope");
 const map=new Map([[64,"A"],[190,"B"],[227,"C"],[189,"D"],[125,"E"],[54,"F"]]);
 const mentions=turns=>turns.flatMap(t=>t.text.referenceIds.filter(id=>map.has(id)).map(id=>map.get(id)));
 const prior=items.map(i=>{const p=contrast.changes.find(x=>x.slot===i.slot);if(p)req(p.itemId===i.id&&p.sourceAnswerId===i.answerId,"prior identity");const turns=p?.turns??i.turns;if(i.slot!==11)return turns;const x=cue.changes[0];req(x.itemId===i.id&&x.sourceAnswerId===i.answerId&&x.speaker==="speaker2","cue identity");return [turns[0],{speaker:x.speaker,text:x.text}];});
 const after=items.map((i,j)=>c.changes.find(x=>x.slot===i.slot)?.turns??prior[j]);
 function metrics(turns){
  const rows=turns.map((ts,j)=>({slot:items[j].slot,key:items[j].answerId,mentions:mentions(ts),question:mentions([ts[0]]),response:mentions([ts[1]])}));
  const eligible=rows.map(r=>[...new Set(r.mentions)].filter(x=>x!=="E").sort());
  let matches=[];function visit(i,used,seq){if(i===rows.length){matches.push(seq);return}for(const k of eligible[i])if(!used.has(k))visit(i+1,new Set([...used,k]),[...seq,k]);}visit(0,new Set(),[]);
  req(matches.some(a=>eq(a,items.map(i=>i.answerId))),"key feasibility");
  const forced=rows.filter((r,i)=>matches.every(a=>a[i]===r.key)).length;
  const q=rows.filter(r=>r.question.length>0),a=rows.filter(r=>r.response.length>0);
  return {rows,firstMentionCorrect:rows.filter(r=>r.mentions[0]===r.key).length,lastMentionCorrect:rows.filter(r=>r.mentions.at(-1)===r.key).length,questionLastMention:{correct:q.filter(r=>r.question.at(-1)===r.key).length,predictions:q.length},responseLastMention:{correct:a.filter(r=>r.response.at(-1)===r.key).length,predictions:a.length},globalForcedCorrect:forced,feasibleAssignments:matches.length};
 }
 const before=metrics(prior),revised=metrics(after);
 req(before.globalForcedCorrect===3&&revised.globalForcedCorrect===3&&before.feasibleAssignments===2&&revised.feasibleAssignments===2&&eq(before.questionLastMention,{correct:3,predictions:5})&&eq(revised.questionLastMention,{correct:1,predictions:3})&&before.lastMentionCorrect===4&&revised.lastMentionCorrect===4&&eq(revised.responseLastMention,{correct:3,predictions:4}),"diagnostic");
 return {changedItems:3,changedFields:changedFields.length,textFields:6,tokenOccurrences:c.changes.flatMap(x=>x.turns).reduce((n,t)=>n+t.text.referenceIds.length,0),referenceIds:new Set(c.changes.flatMap(x=>x.turns.flatMap(t=>t.text.referenceIds))).size,before,revised,integration:"BLOCKED",approval:c.approval};
}
function negativeControls(c,data,pins){
 const edits=[x=>x.approval="APPROVED",x=>x.gates.audio="pass",x=>x.sourcePins.reverse(),x=>x.additionalReferences[0].referenceId=999,x=>x.changes.reverse(),x=>x.changes[0].sourceAnswerId="B",x=>x.changes[0].itemId="other",x=>x.changes[0].turns[1].speaker="speaker1",x=>x.changes[1].turns[1].text.zh="我坐车回家。",x=>x.changes[1].turns[1].text.pinyin="wrong",x=>x.changes[2].turns[0].text.referenceIds[1]=999,x=>x.changes[2].turns[1].text.zh="不下雨。",x=>x.changes[1].audio="fake.mp3",x=>x.changes[0].feedbackVi=""];
 for(const [i,edit] of edits.entries()){const z=JSON.parse(JSON.stringify(c));edit(z);let rejected=false;try{validate(z,...data,pins)}catch{rejected=true}if(!rejected)throw Error("negative accepted "+i);}return edits.length;
}
function readPinned(path,pin){const b=readFileSync(new URL('../'+path,import.meta.url));if(createHash('sha256').update('blob '+b.length+'\0').update(b).digest('hex')!==pin)throw Error('pin mismatch');return JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(b));}
try{
 const args=process.argv.slice(2);if(args.length!==0&&(args.length!==2||args[0]!=='--reference'||!args[1]||args[1].startsWith('--')))throw Error('invalid args');
 const paths=["docs/HSK1_LISTENING_PILOT_02.json","docs/HSK1_LISTENING_PILOT_03.json","docs/HSK1_L3_DIALOGUE_REVISION_CANDIDATE.json","docs/HSK1_L3_CUE_REVISION_CANDIDATE.json"],pins=["8bcb184ef67bd09d673a826a62153facb91287aec6b4cf97e75c2804d1a46385","6a0fe1f4d90b7fe8faabbacd837cb35323c35c2a0e1f3b6d3c058371d9964d75","c7b0d7962c9509ad7a8f62d1364d596f304863423c620b943c7606832318badb","1f772fe0fae11a10ee13b3746179523a13c4070a4ca94bde252a19238aed3595"];
 const data=paths.map((p,i)=>readPinned(p,pins[i]));
 const c=readPinned('docs/HSK1_L3_CONTEXT_REVISION_CANDIDATE.json','29170c70ffe239b0089d771660110e8fe9a9603aee005a1bf8efa116c56639f8');
 const report=validate(c,...data,pins),controls=negativeControls(c,data,pins);let lexical=null;
 if(args.length){const st=statSync(args[1]);if(!st.isFile()||st.size>8000000)throw Error('invalid reference');const rows=referenceProjection(JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(readFileSync(args[1]))));verifyProjectionHash(rows);lexical=verifyReadingFields(c.changes.flatMap(x=>x.turns.map(t=>t.text)),rows);}
 console.log(JSON.stringify({...report,negativeControls:controls,sourceCheck:lexical?'MATCH_PINNED_PROJECTION':'NOT_RUN',lexical},null,2));
}catch(e){console.error('FAIL: '+e.message+'; no approval.');process.exitCode=2;}
