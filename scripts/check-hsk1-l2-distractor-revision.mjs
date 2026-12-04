// QA-only: pinned distractor candidate; never mutates source or enables scoring.
import {readFileSync,statSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {verifyReadingFields,verifyProjectionHash} from './check-hsk1-reading-lexical.mjs';
import {referenceProjection} from './check-hsk1-crosswalk.mjs';
function validateCandidate(c,d){
 const req=(v,m)=>{if(!v)throw Error("L2 revision: "+m)};
 const exact=(o,ks)=>o&&typeof o==="object"&&!Array.isArray(o)&&Object.keys(o).sort().join("|")===ks.split("|").sort().join("|");
 const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 const norm=s=>s.normalize("NFC").replace(/[\s，。！？、；：,.!?;:]/gu,"");
 req(exact(c,"format|status|approval|sourceBlob|scope|gates|changes")&&c.format==="pvt-hsk1-l2-distractor-revision-v1"&&c.status==="candidate-not-applied-to-source"&&c.approval==="NOT IMPORTED / NOT APPROVED"&&c.sourceBlob==="8bcb184ef67bd09d673a826a62153facb91287aec6b4cf97e75c2804d1a46385"&&c.scope==="two-items-distractors-only","boundary");
 req(exact(c.gates,"language|pinyin|difficulty|accessibility|audio|fullSample|rights|owner")&&Object.values(c.gates).every(x=>x==="pending"),"gates");
 req(d.status==="draft"&&d.approval==="NOT IMPORTED / NOT APPROVED"&&d.audioPolicy.status==="script-only"&&d.audioPolicy.remoteFallbackAllowed===false&&eq(d.part.items.map(x=>x.slot),[6,7,8,9,10]),"source boundary");
 const vocab=new Map(d.vocabulary.map(x=>[x.referenceId,x.hanzi]));const fields=[],ids=new Set();
 req(Array.isArray(c.changes)&&eq(c.changes.map(x=>x.slot),[6,10]),"slots");
 for(const [i,x] of c.changes.entries()){
  const source=d.part.items.find(y=>y.slot===x.slot);
  req(exact(x,"slot|itemId|sourceAnswerId|replacements|feedbackVi")&&x.itemId===source.id&&x.sourceAnswerId===source.answerId&&source.answerId==="B"&&source.audio===null&&eq(source.options.map(o=>o.id),["A","B","C"]),"identity");
  req(typeof x.feedbackVi==="string"&&x.feedbackVi.length>0&&x.feedbackVi.length<=500,"feedback");
  req(Array.isArray(x.replacements)&&eq(x.replacements.map(o=>o.id),["A","C"]),"only distractors");
  for(const [j,o] of x.replacements.entries()){
   const f=o.text;
   req(exact(o,"id|text")&&exact(f,"zh|pinyin|referenceIds")&&typeof f.zh==="string"&&/^\p{Script=Han}+。$/u.test(f.zh)&&typeof f.pinyin==="string"&&/^[\p{Script=Latin}\p{M}\s.]+$/u.test(f.pinyin)&&Array.isArray(f.referenceIds)&&f.referenceIds.length===[[3,5],[4,6]][i][j]&&f.referenceIds.every(id=>vocab.has(id))&&f.referenceIds.map(id=>vocab.get(id)).join("")===norm(f.zh),"lexical shape");
   req(f.zh.includes(["医院","衣服"][i])&&norm(f.zh)!==norm(source.script.zh)&&!source.options.some(s=>norm(s.text.zh)===norm(f.zh)),"related but new");
   fields.push(f);f.referenceIds.forEach(id=>ids.add(id));
  }
  const options=source.options.map(o=>x.replacements.find(r=>r.id===o.id)??o);
  req(eq(options.map(o=>o.id),["A","B","C"])&&eq(options[1],source.options[1])&&new Set(options.map(o=>norm(o.text.zh))).size===3,"mapping");
 }
 req(fields.length===4&&fields.reduce((n,f)=>n+f.referenceIds.length,0)===18&&ids.size===14,"coverage");
 return {candidateItems:2,replacementFields:4,tokenOccurrences:18,referenceIds:14,sourceKeysPreserved:true,scoringAllowed:false,integration:"BLOCKED",approval:c.approval};
}
function negativeControls(c,d){
 const mutations=[x=>x.approval="APPROVED",x=>x.gates.audio="pass",x=>x.changes[0].sourceAnswerId="A",x=>x.changes[0].itemId=x.changes[1].itemId,x=>x.changes[0].replacements[0].id="B",x=>x.changes[0].replacements[0].text.referenceIds[0]=999,x=>x.changes[0].replacements[1].text={zh:"坐车去。",pinyin:"Zuò chē qù.",referenceIds:[298,20,167]},x=>x.changes[1].audio="fake.mp3",x=>x.changes[0].replacements.reverse()];
 for(const mutate of mutations){const x=JSON.parse(JSON.stringify(c));mutate(x);let rejected=false;try{validateCandidate(x,d)}catch{rejected=true}if(!rejected)throw Error("negative control passed")}
 return mutations.length;
}
function readPinned(path,pin){const b=readFileSync(new URL('../'+path,import.meta.url));if(createHash('sha256').update('blob '+b.length+'\0').update(b).digest('hex')!==pin)throw Error('pin mismatch');return JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(b));}
try{
 const args=process.argv.slice(2);if(args.length!==0&&(args.length!==2||args[0]!=='--reference'||!args[1]||args[1].startsWith('--')))throw Error('invalid arguments');
 const c=readPinned('docs/HSK1_L2_DISTRACTOR_REVISION_CANDIDATE.json','ddd52587f7abe0e43ff375b8ea1c8bd1eacc99f89af891c28fa1404326c6c957');
 const d=readPinned('docs/HSK1_LISTENING_PILOT_02.json','8bcb184ef67bd09d673a826a62153facb91287aec6b4cf97e75c2804d1a46385');
 const report=validateCandidate(c,d),negative=negativeControls(c,d);
 let lexical=null;if(args.length){const st=statSync(args[1]);if(!st.isFile()||st.size>8000000)throw Error('invalid reference');const rows=referenceProjection(JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(readFileSync(args[1]))));verifyProjectionHash(rows);lexical=verifyReadingFields(c.changes.flatMap(x=>x.replacements.map(o=>o.text)),rows);}
 console.log(JSON.stringify({...report,negativeControls:negative,sourceCheck:lexical?'MATCH_PINNED_PROJECTION':'NOT_RUN',lexical},null,2));
}catch{console.error('FAIL: invalid L2 distractor revision or reference; no approval.');process.exitCode=2;}
