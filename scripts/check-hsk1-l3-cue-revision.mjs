// QA-only L3 last-mentioned-image cue diagnostic; no integration or approval.
import {readFileSync,statSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {verifyReadingFields,verifyProjectionHash} from './check-hsk1-reading-lexical.mjs';
import {referenceProjection} from './check-hsk1-crosswalk.mjs';
function validate(c,l2,l3,p){
 const req=(v,m)=>{if(!v)throw Error("L3 cue: "+m)},eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b),exact=(x,k)=>x&&typeof x==="object"&&!Array.isArray(x)&&Object.keys(x).sort().join("|")===k.split("|").sort().join("|");
 req(exact(c,"format|status|approval|sourcePins|scope|gates|changes")&&c.format==="pvt-hsk1-l3-cue-revision-v1"&&c.status==="candidate-not-applied-to-source"&&c.approval==="NOT IMPORTED / NOT APPROVED"&&c.scope==="slot11-response-order-only","boundary");
 req(eq(c.sourcePins,["8bcb184ef67bd09d673a826a62153facb91287aec6b4cf97e75c2804d1a46385","6a0fe1f4d90b7fe8faabbacd837cb35323c35c2a0e1f3b6d3c058371d9964d75","c7b0d7962c9509ad7a8f62d1364d596f304863423c620b943c7606832318badb"]),"pins");
 req(exact(c.gates,"language|pinyin|recognition|accessibility|audio|fullSample|rights|owner")&&eq(c.gates,p.gates)&&Object.values(c.gates).every(v=>v==="pending"),"gates");
 req([l2,l3].every(x=>x.status==="draft"&&x.approval===c.approval&&x.audioPolicy.status==="script-only"&&x.audioPolicy.remoteFallbackAllowed===false)&&p.status===c.status&&p.approval===c.approval&&p.sourcePins.l2===c.sourcePins[0]&&p.sourcePins.l3===c.sourcePins[1],"source boundary");
 req(eq(l3.part.options.map(x=>x.id),["A","B","C","D","E","F"])&&eq(l3.part.items.map(x=>x.slot),[11,12,13,14,15])&&eq(p.changes.map(x=>x.slot),[11,13])&&eq(c.changes.map(x=>x.slot),[11]),"coverage");
 const words=new Map();for(const w of [...l2.vocabulary,...l3.vocabulary]){req(!words.has(w.referenceId)||words.get(w.referenceId)===w.hanzi,"vocab conflict");words.set(w.referenceId,w.hanzi)}
 const item=l3.part.items[0],old=p.changes[0],x=c.changes[0],f=x.text;
 req(exact(x,"slot|itemId|sourceAnswerId|speaker|text|feedbackVi")&&x.itemId===item.id&&x.itemId===old.itemId&&x.sourceAnswerId===item.answerId&&x.sourceAnswerId===old.sourceAnswerId&&item.answerId==="D"&&x.speaker==="speaker2"&&item.audio===null,"identity");
 req(eq(old.turns.map(t=>t.speaker),["speaker1","speaker2"])&&old.turns[0].text.zh==="你想买书吗？"&&old.turns[1].text.zh==="不，我想买手机。","prior contrast");
 req(exact(f,"zh|pinyin|referenceIds")&&f.zh==="我想买手机，不想买书。"&&typeof f.pinyin==="string"&&/^[\p{Script=Latin}\p{M}\s,.]+$/u.test(f.pinyin)&&eq(f.referenceIds,[221,233,116,189,13,233,116,190])&&f.referenceIds.every(id=>words.has(id))&&f.referenceIds.map(id=>words.get(id)).join("")===f.zh.replace(/[，。]/gu,""),"affirmed then negated");
 req(typeof x.feedbackVi==="string"&&x.feedbackVi.length>0&&x.feedbackVi.length<=500,"feedback");
 const bank=new Map([[64,"A"],[190,"B"],[227,"C"],[189,"D"],[125,"E"],[54,"F"]]);
 const mentions=turns=>turns.flatMap(t=>t.text.referenceIds.filter(id=>bank.has(id)).map(id=>bank.get(id)));
 const rows=l3.part.items.map(i=>{req(i.audio===null,"audio");const prior=p.changes.find(y=>y.slot===i.slot);if(prior)req(prior.itemId===i.id&&prior.sourceAnswerId===i.answerId,"prior identity");const before=prior?prior.turns:i.turns,after=i.slot===11?[before[0],{speaker:x.speaker,text:f}]:before;return {slot:i.slot,key:i.answerId,source:mentions(i.turns),before:mentions(before),after:mentions(after)}});
 const score=stage=>rows.filter(r=>r[stage].at(-1)===r.key).length;
 req(score("source")===5&&score("before")===5&&score("after")===4&&eq(rows[0].after,["B","D","B"])&&eq(rows[2].before,rows[2].after),"cue diagnostic");
 return {candidateItems:1,changedFields:1,tokenOccurrences:f.referenceIds.length,referenceIds:new Set(f.referenceIds).size,sourceLastMentionMatches:score("source"),priorLastMentionMatches:score("before"),revisedLastMentionMatches:score("after"),rows,integration:"BLOCKED",approval:c.approval};
}
function negatives(c,l2,l3,p){const mutations=[x=>x.approval="APPROVED",x=>x.gates.audio="pass",x=>x.changes[0].sourceAnswerId="B",x=>x.changes[0].itemId="wrong",x=>x.changes[0].speaker="speaker1",x=>x.changes[0].text.referenceIds[0]=999,x=>x.changes[0].text=p.changes[0].turns[1].text,x=>x.changes[0].text.zh="我想买手机，也想买书。",x=>x.changes[0].audio="fake.mp3",x=>x.sourcePins.reverse()];for(const [i,mutate] of mutations.entries()){const x=JSON.parse(JSON.stringify(c));mutate(x);let rejected=false;try{validate(x,l2,l3,p)}catch{rejected=true}if(!rejected)throw Error("negative accepted "+i)}return mutations.length}
function readPinned(path,pin){const b=readFileSync(new URL('../'+path,import.meta.url));if(createHash('sha256').update('blob '+b.length+'\0').update(b).digest('hex')!==pin)throw Error('pin mismatch');return JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(b));}
try{
 const args=process.argv.slice(2);if(args.length!==0&&(args.length!==2||args[0]!=='--reference'||!args[1]||args[1].startsWith('--')))throw Error('invalid args');
 const c=readPinned('docs/HSK1_L3_CUE_REVISION_CANDIDATE.json','1f772fe0fae11a10ee13b3746179523a13c4070a4ca94bde252a19238aed3595');
 const [l2,l3,p]=["docs/HSK1_LISTENING_PILOT_02.json","docs/HSK1_LISTENING_PILOT_03.json","docs/HSK1_L3_DIALOGUE_REVISION_CANDIDATE.json"].map((path,i)=>readPinned(path,["8bcb184ef67bd09d673a826a62153facb91287aec6b4cf97e75c2804d1a46385","6a0fe1f4d90b7fe8faabbacd837cb35323c35c2a0e1f3b6d3c058371d9964d75","c7b0d7962c9509ad7a8f62d1364d596f304863423c620b943c7606832318badb"][i]));
 const report=validate(c,l2,l3,p),negativeControls=negatives(c,l2,l3,p);
 let lexical=null;if(args.length){const st=statSync(args[1]);if(!st.isFile()||st.size>8000000)throw Error('invalid reference');const rows=referenceProjection(JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(readFileSync(args[1]))));verifyProjectionHash(rows);lexical=verifyReadingFields(c.changes.map(x=>x.text),rows);}
 console.log(JSON.stringify({...report,negativeControls,sourceCheck:lexical?'MATCH_PINNED_PROJECTION':'NOT_RUN',lexical},null,2));
}catch{console.error('FAIL: invalid L3 cue revision or source; no approval.');process.exitCode=2;}
