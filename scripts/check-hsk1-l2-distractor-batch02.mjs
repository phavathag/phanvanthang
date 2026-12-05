// QA-only pinned L2 batch02; never modifies source or enables scoring.
import {readFileSync,statSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {verifyReadingFields,verifyProjectionHash} from './check-hsk1-reading-lexical.mjs';
import {referenceProjection} from './check-hsk1-crosswalk.mjs';
function validate(c,d,prior){
 const req=(v,m)=>{if(!v)throw Error("L2 batch02: "+m)};
 const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b),exact=(x,k)=>x&&typeof x==="object"&&!Array.isArray(x)&&Object.keys(x).sort().join("|")===k.split("|").sort().join("|");
 const norm=s=>s.normalize("NFC").replace(/[\s，。！？、；：,.!?;:]/gu,"");
 req(exact(c,"format|status|approval|sourceBlob|priorCandidateBlob|scope|gates|changes")&&c.format==="pvt-hsk1-l2-distractor-batch02-v1"&&c.status==="candidate-not-applied-to-source"&&c.approval==="NOT IMPORTED / NOT APPROVED"&&c.scope==="three-items-distractors-only"&&c.sourceBlob==="8bcb184ef67bd09d673a826a62153facb91287aec6b4cf97e75c2804d1a46385"&&c.priorCandidateBlob==="ddd52587f7abe0e43ff375b8ea1c8bd1eacc99f89af891c28fa1404326c6c957","boundary");
 req(exact(c.gates,"language|pinyin|difficulty|accessibility|audio|fullSample|rights|owner")&&Object.values(c.gates).every(x=>x==="pending")&&eq(c.gates,prior.gates),"gates");
 req(d.status==="draft"&&d.approval===c.approval&&d.audioPolicy.status==="script-only"&&d.audioPolicy.remoteFallbackAllowed===false&&prior.status===c.status&&prior.approval===c.approval&&prior.sourceBlob===c.sourceBlob,"source boundary");
 req(eq(d.part.items.map(x=>x.slot),[6,7,8,9,10])&&eq(prior.changes.map(x=>x.slot),[6,10])&&eq(c.changes.map(x=>x.slot),[7,8,9]),"coverage");
 const v=new Map(d.vocabulary.map(x=>[x.referenceId,x.hanzi])),fields=[],ids=new Set();
 for(const [i,x] of c.changes.entries()){
  const s=d.part.items.find(y=>y.slot===x.slot);
  req(exact(x,"slot|itemId|sourceAnswerId|replacements|feedbackVi")&&x.itemId===s.id&&x.sourceAnswerId===s.answerId&&s.answerId===["A","C","A"][i]&&s.audio===null,"identity");
  req(eq(s.options.map(o=>o.id),["A","B","C"])&&eq(x.replacements.map(o=>o.id),s.options.filter(o=>o.id!==s.answerId).map(o=>o.id)),"distractors only");
  req(typeof x.feedbackVi==="string"&&x.feedbackVi.length>0&&x.feedbackVi.length<=500,"feedback");
  for(const [j,o] of x.replacements.entries()){
   const f=o.text;
   req(exact(o,"id|text")&&exact(f,"zh|pinyin|referenceIds")&&typeof f.zh==="string"&&/^\p{Script=Han}+。$/u.test(f.zh)&&typeof f.pinyin==="string"&&/^[\p{Script=Latin}\p{M}\s.]+$/u.test(f.pinyin)&&Array.isArray(f.referenceIds)&&f.referenceIds.length===[[4,4],[4,6],[4,5]][i][j]&&f.referenceIds.every(id=>v.has(id))&&f.referenceIds.map(id=>v.get(id)).join("")===norm(f.zh),"field");
   req(!s.options.some(y=>norm(y.text.zh)===norm(f.zh))&&norm(s.script.zh)!==norm(f.zh),"new choice");
   fields.push(f);f.referenceIds.forEach(id=>ids.add(id));
  }
  const mapped=s.options.map(o=>x.replacements.find(y=>y.id===o.id)??o);
  req(eq(mapped.map(o=>o.id),["A","B","C"])&&mapped.find(o=>o.id===s.answerId)===s.options.find(o=>o.id===s.answerId)&&new Set(mapped.map(o=>norm(o.text.zh))).size===3,"mapping");
 }
 req(fields.length===6&&fields.reduce((n,f)=>n+f.referenceIds.length,0)===27,"field coverage");
 return {candidateItems:3,combinedCandidateItems:5,replacementFields:6,tokenOccurrences:27,referenceIds:ids.size,sourceKeysPreserved:true,scoringAllowed:false,integration:"BLOCKED",approval:c.approval};
}
function negative(c,d,prior){
 const mutations=[x=>x.approval="APPROVED",x=>x.gates.audio="pass",x=>x.changes[0].sourceAnswerId="B",x=>x.changes[0].itemId=x.changes[1].itemId,x=>x.changes[0].replacements[0].id="A",x=>x.changes[0].replacements[0].text.referenceIds[0]=999,x=>x.changes[1].replacements[0].text=x.changes[1].replacements[1].text,x=>x.changes[1].audio="fake.mp3",x=>x.changes.reverse(),x=>x.priorCandidateBlob=x.sourceBlob];
 for(const mutate of mutations){const x=JSON.parse(JSON.stringify(c));mutate(x);let rejected=false;try{validate(x,d,prior)}catch{rejected=true}if(!rejected)throw Error("negative control passed")}
 return mutations.length;
}
function readPinned(path,pin){const b=readFileSync(new URL('../'+path,import.meta.url));if(createHash('sha256').update('blob '+b.length+'\0').update(b).digest('hex')!==pin)throw Error('pin mismatch');return JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(b));}
try{
 const args=process.argv.slice(2);if(args.length!==0&&(args.length!==2||args[0]!=='--reference'||!args[1]||args[1].startsWith('--')))throw Error('invalid arguments');
 const c=readPinned('docs/HSK1_L2_DISTRACTOR_BATCH02.json','85d0b7bc21b3fe18f587f14ae8c7bbb902cd9d01b7d3e3ab62014e84da6baa70');
 const d=readPinned('docs/HSK1_LISTENING_PILOT_02.json','8bcb184ef67bd09d673a826a62153facb91287aec6b4cf97e75c2804d1a46385');
 const prior=readPinned('docs/HSK1_L2_DISTRACTOR_REVISION_CANDIDATE.json','ddd52587f7abe0e43ff375b8ea1c8bd1eacc99f89af891c28fa1404326c6c957');
 const report=validate(c,d,prior),negativeControls=negative(c,d,prior);
 let lexical=null;if(args.length){const st=statSync(args[1]);if(!st.isFile()||st.size>8000000)throw Error('invalid reference');const rows=referenceProjection(JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(readFileSync(args[1]))));verifyProjectionHash(rows);lexical=verifyReadingFields(c.changes.flatMap(x=>x.replacements.map(o=>o.text)),rows);}
 console.log(JSON.stringify({...report,negativeControls,sourceCheck:lexical?'MATCH_PINNED_PROJECTION':'NOT_RUN',lexical},null,2));
}catch{console.error('FAIL: invalid L2 batch02 or reference; no approval.');process.exitCode=2;}
