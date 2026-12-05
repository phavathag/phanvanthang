// QA-only candidate length cue diagnostic. No integration or score.
import {readFileSync,statSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {verifyReadingFields,verifyProjectionHash} from './check-hsk1-reading-lexical.mjs';
import {referenceProjection} from './check-hsk1-crosswalk.mjs';
function validate(c,d,a,b){
 const req=(v,m)=>{if(!v)throw Error("L2 length: "+m)},eq=(x,y)=>JSON.stringify(x)===JSON.stringify(y),exact=(x,k)=>x&&typeof x==="object"&&!Array.isArray(x)&&Object.keys(x).sort().join("|")===k.split("|").sort().join("|");
 const han=s=>[...s.normalize("NFC")].filter(x=>/\p{Script=Han}/u.test(x)).join(""),lens=opts=>opts.map(o=>han(o.text.zh).length),unique=(ns,k,fn)=>ns[k]===fn(...ns)&&ns.filter(n=>n===ns[k]).length===1;
 req(exact(c,"format|status|approval|sourcePins|scope|gates|changes")&&c.format==="pvt-hsk1-l2-length-balance-v1"&&c.status==="candidate-not-applied-to-source"&&c.approval==="NOT IMPORTED / NOT APPROVED"&&c.scope==="correct-response-wording-only","boundary");
 req(eq(c.sourcePins,["8bcb184ef67bd09d673a826a62153facb91287aec6b4cf97e75c2804d1a46385","ddd52587f7abe0e43ff375b8ea1c8bd1eacc99f89af891c28fa1404326c6c957","85d0b7bc21b3fe18f587f14ae8c7bbb902cd9d01b7d3e3ab62014e84da6baa70"]),"pins");
 req(exact(c.gates,"language|pinyin|difficulty|accessibility|audio|fullSample|rights|owner")&&Object.values(c.gates).every(x=>x==="pending")&&eq(c.gates,a.gates)&&eq(c.gates,b.gates),"gates");
 req(d.status==="draft"&&d.approval===c.approval&&d.audioPolicy.status==="script-only"&&d.audioPolicy.remoteFallbackAllowed===false&&[a,b].every(x=>x.status===c.status&&x.approval===c.approval&&x.sourceBlob===c.sourcePins[0])&&b.priorCandidateBlob===c.sourcePins[1],"source boundary");
 const changes=[...a.changes,...b.changes],bySlot=new Map(changes.map(x=>[x.slot,x]));
 req(changes.length===5&&bySlot.size===5&&eq(d.part.items.map(x=>x.slot),[6,7,8,9,10])&&eq(c.changes.map(x=>x.slot),[6,7,8,9,10]),"coverage");
 const vocab=new Map(d.vocabulary.map(v=>[v.referenceId,v.hanzi])),rows=[],ids=new Set();
 for(const [i,s] of d.part.items.entries()){
  const x=c.changes[i],old=bySlot.get(s.slot),k="ABC".indexOf(s.answerId);
  req(exact(x,"slot|itemId|answerId|text")&&x.itemId===s.id&&x.answerId===s.answerId&&old.itemId===s.id&&old.sourceAnswerId===s.answerId&&s.audio===null&&k>=0&&eq(s.options.map(o=>o.id),["A","B","C"]),"identity");
  req(eq(old.replacements.map(o=>o.id),s.options.filter(o=>o.id!==s.answerId).map(o=>o.id)),"prior distractors");
  const f=x.text;
  req(exact(f,"zh|pinyin|referenceIds")&&typeof f.zh==="string"&&/^\p{Script=Han}+。$/u.test(f.zh)&&typeof f.pinyin==="string"&&/^[\p{Script=Latin}\p{M}\s.]+$/u.test(f.pinyin)&&Array.isArray(f.referenceIds)&&f.referenceIds.length>0&&f.referenceIds.every(id=>vocab.has(id))&&f.referenceIds.map(id=>vocab.get(id)).join("")===han(f.zh),"field");
  req(f.zh!==s.options[k].text.zh,"no-op");
  const previous=s.options.map(o=>old.replacements.find(r=>r.id===o.id)??o),proposed=previous.map(o=>o.id===x.answerId?{id:o.id,text:f}:o);
  req(proposed.every((o,j)=>j===k||o===previous[j])&&eq(proposed.map(o=>o.id),["A","B","C"])&&new Set(proposed.map(o=>han(o.text.zh))).size===3,"projection");
  const source=lens(s.options),before=lens(previous),after=lens(proposed);
  req(unique(before,k,Math.min)&&!unique(after,k,Math.min)&&!unique(after,k,Math.max)&&Math.max(...after)-Math.min(...after)<=2,"length cue");
  rows.push({slot:s.slot,key:s.answerId,source,before,after});f.referenceIds.forEach(id=>ids.add(id));
 }
 return {items:rows.length,sourceUniqueShortest:rows.filter(r=>unique(r.source,"ABC".indexOf(r.key),Math.min)).length,beforeUniqueShortest:rows.filter(r=>unique(r.before,"ABC".indexOf(r.key),Math.min)).length,afterUniqueShortest:0,afterUniqueLongest:0,referenceIds:ids.size,rows,integration:"BLOCKED",approval:c.approval};
}
function negative(c,d,a,b){
 const mutations=[x=>x.approval="APPROVED",x=>x.gates.audio="pass",x=>x.changes[0].answerId="A",x=>x.changes[0].itemId=x.changes[1].itemId,x=>x.changes[0].text.referenceIds[0]=999,x=>x.changes[0].text=d.part.items[0].options[1].text,x=>x.changes[1].text={zh:"我不认识这个人。",pinyin:"Wǒ bù rènshi zhège rén.",referenceIds:[221,13,171,281,170]},x=>x.changes[0].text=a.changes[0].replacements[0].text,x=>x.changes.reverse(),x=>x.sourcePins.reverse()];
 for(const [i,mutate] of mutations.entries()){const x=JSON.parse(JSON.stringify(c));mutate(x);let rejected=false;try{validate(x,d,a,b)}catch{rejected=true}if(!rejected)throw Error("negative accepted "+i)}
 return mutations.length;
}
function readPinned(path,pin){const b=readFileSync(new URL('../'+path,import.meta.url));if(createHash('sha256').update('blob '+b.length+'\0').update(b).digest('hex')!==pin)throw Error('pin mismatch');return JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(b));}
try{
 const args=process.argv.slice(2);if(args.length!==0&&(args.length!==2||args[0]!=='--reference'||!args[1]||args[1].startsWith('--')))throw Error('invalid args');
 const c=readPinned('docs/HSK1_L2_LENGTH_BALANCE_CANDIDATE.json','815abe3412979188f5a54f02cdb2962039d9eac7b0f7c4b05bbb5ab58f8bb270');
 const [d,a,b]=["docs/HSK1_LISTENING_PILOT_02.json","docs/HSK1_L2_DISTRACTOR_REVISION_CANDIDATE.json","docs/HSK1_L2_DISTRACTOR_BATCH02.json"].map((p,i)=>readPinned(p,["8bcb184ef67bd09d673a826a62153facb91287aec6b4cf97e75c2804d1a46385","ddd52587f7abe0e43ff375b8ea1c8bd1eacc99f89af891c28fa1404326c6c957","85d0b7bc21b3fe18f587f14ae8c7bbb902cd9d01b7d3e3ab62014e84da6baa70"][i]));
 const report=validate(c,d,a,b),negativeControls=negative(c,d,a,b);
 let lexical=null;if(args.length){const st=statSync(args[1]);if(!st.isFile()||st.size>8000000)throw Error('invalid reference');const rows=referenceProjection(JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(readFileSync(args[1]))));verifyProjectionHash(rows);lexical=verifyReadingFields(c.changes.map(x=>x.text),rows);}
 console.log(JSON.stringify({...report,negativeControls,sourceCheck:lexical?'MATCH_PINNED_PROJECTION':'NOT_RUN',lexical},null,2));
}catch{console.error('FAIL: invalid L2 length balance candidate or source; no approval.');process.exitCode=2;}
