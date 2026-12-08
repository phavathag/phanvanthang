// Editorial candidate only; never modifies source or approves audio.
import {readFileSync,statSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {verifyReadingFields,verifyProjectionHash} from './check-hsk1-reading-lexical.mjs';
import {referenceProjection} from './check-hsk1-crosswalk.mjs';
function validateCandidate(c,l2,l3){
 const req=(v,m)=>{if(!v)throw Error("L3 revision: "+m)};
 const exact=(x,ks)=>x&&typeof x==="object"&&!Array.isArray(x)&&Object.keys(x).sort().join("|")===ks.split("|").sort().join("|");
 const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 const norm=s=>s.normalize("NFC").replace(/[\s，。！？、；：,.!?;:]/gu,"");
 req(exact(c,"format|status|approval|sourcePins|scope|gates|changes")&&c.format==="pvt-hsk1-l3-dialogue-revision-v1"&&c.status==="candidate-not-applied-to-source"&&c.approval==="NOT IMPORTED / NOT APPROVED"&&c.scope==="two-dialogue-contrast-revision-only","boundary");
 req(eq(c.sourcePins,{l2:"8bcb184ef67bd09d673a826a62153facb91287aec6b4cf97e75c2804d1a46385",l3:"6a0fe1f4d90b7fe8faabbacd837cb35323c35c2a0e1f3b6d3c058371d9964d75"}),"pins");
 req(exact(c.gates,"language|pinyin|recognition|accessibility|audio|fullSample|rights|owner")&&Object.values(c.gates).every(x=>x==="pending"),"gates");
 req([l2,l3].every(d=>d.status==="draft"&&d.approval==="NOT IMPORTED / NOT APPROVED"&&d.audioPolicy.status==="script-only"),"source boundary");
 req(eq(l3.part.options.map(x=>x.id),["A","B","C","D","E","F"])&&eq(l3.part.items.map(x=>x.slot),[11,12,13,14,15]),"bank/slots");
 const words=new Map();
 for(const v of [...l2.vocabulary,...l3.vocabulary]){req(!words.has(v.referenceId)||words.get(v.referenceId)===v.hanzi,"vocab conflict");words.set(v.referenceId,v.hanzi)}
 req(Array.isArray(c.changes)&&eq(c.changes.map(x=>x.slot),[11,13]),"change slots");
 const fields=[],ids=new Set();
 for(const [i,x] of c.changes.entries()){
  const original=l3.part.items.find(y=>y.slot===x.slot);
  req(exact(x,"slot|itemId|sourceAnswerId|turns|feedbackVi")&&x.itemId===original.id&&x.sourceAnswerId===original.answerId&&x.sourceAnswerId===["D","B"][i]&&original.audio===null,"identity");
  req(typeof x.feedbackVi==="string"&&x.feedbackVi.length>0&&x.feedbackVi.length<=500,"feedback");
  req(Array.isArray(x.turns)&&x.turns.length===2&&eq(x.turns.map(t=>t.speaker),["speaker1","speaker2"]),"speaker order");
  for(const t of x.turns){
   const f=t.text;
   req(exact(t,"speaker|text")&&exact(f,"zh|pinyin|referenceIds")&&typeof f.zh==="string"&&/^[\p{Script=Han}，。！？]+$/u.test(f.zh)&&typeof f.pinyin==="string"&&/^[\p{Script=Latin}\p{M}\s,.!?]+$/u.test(f.pinyin)&&Array.isArray(f.referenceIds)&&f.referenceIds.length===5&&f.referenceIds.every(id=>words.has(id))&&f.referenceIds.map(id=>words.get(id)).join("")===norm(f.zh),"field");
   fields.push(f);f.referenceIds.forEach(id=>ids.add(id));
  }
  const [q,a]=x.turns.map(t=>t.text.zh);
  const rejected=["书","手机"][i],confirmed=["手机","书"][i];
  req(q.endsWith("？")&&q.includes(rejected)&&!q.includes(confirmed)&&a.startsWith("不，")&&a.endsWith("。")&&a.includes(confirmed)&&!a.includes(rejected),"contrast pattern");
  req(!eq(x.turns,original.turns),"no-op");
 }
 req(fields.length===4&&ids.size===10,"coverage");
 return {candidateItems:2,textFields:4,tokenOccurrences:20,referenceIds:10,sourceKeysPreserved:true,scoringAllowed:false,integration:"BLOCKED",approval:c.approval};
}
function negativeControls(c,l2,l3){
 const clone=()=>JSON.parse(JSON.stringify(c));
 const mutations=[
 x=>x.approval="APPROVED",
 x=>x.gates.audio="pass",
 x=>x.changes[0].sourceAnswerId="B",
 x=>x.changes[0].itemId=x.changes[1].itemId,
 x=>x.changes[0].turns.reverse(),
 x=>x.changes[0].turns[0].text.referenceIds[0]=999,
 x=>x.changes[0].turns[1].text.zh="我想买手机。",
 x=>x.changes[0].audio="example.mp3"
 ];
 for(const mutate of mutations){const x=clone();mutate(x);let rejected=false;try{validateCandidate(x,l2,l3)}catch{rejected=true}if(!rejected)throw Error("negative control passed")}
 return mutations.length;
}
function readPinned(path,pin){const b=readFileSync(new URL('../'+path,import.meta.url));if(createHash('sha256').update('blob '+b.length+'\0').update(b).digest('hex')!==pin)throw Error('pin mismatch');return JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(b));}
try{
 const args=process.argv.slice(2);if(args.length!==0&&(args.length!==2||args[0]!=='--reference'||!args[1]||args[1].startsWith('--')))throw Error('invalid args');
 const c=readPinned('docs/HSK1_L3_DIALOGUE_REVISION_CANDIDATE.json','c7b0d7962c9509ad7a8f62d1364d596f304863423c620b943c7606832318badb');
 const l2=readPinned('docs/HSK1_LISTENING_PILOT_02.json','8bcb184ef67bd09d673a826a62153facb91287aec6b4cf97e75c2804d1a46385');
 const l3=readPinned('docs/HSK1_LISTENING_PILOT_03.json','6a0fe1f4d90b7fe8faabbacd837cb35323c35c2a0e1f3b6d3c058371d9964d75');
 const report=validateCandidate(c,l2,l3),negative=negativeControls(c,l2,l3);
 let lexical=null;if(args.length){const st=statSync(args[1]);if(!st.isFile()||st.size>8000000)throw Error('invalid reference');const rows=referenceProjection(JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(readFileSync(args[1]))));verifyProjectionHash(rows);lexical=verifyReadingFields(c.changes.flatMap(x=>x.turns.map(t=>t.text)),rows);}
 console.log(JSON.stringify({...report,negativeControls:negative,sourceCheck:lexical?'MATCH_PINNED_PROJECTION':'NOT_RUN',lexical},null,2));
}catch{console.error('FAIL: invalid L3 dialogue revision or reference; no approval.');process.exitCode=2;}
