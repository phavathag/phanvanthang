// QA-only referent and Pinyin letter-count audit; no integration or scoring.
import {readFileSync,statSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {verifyReadingFields,verifyProjectionHash} from './check-hsk1-reading-lexical.mjs';
import {referenceProjection} from './check-hsk1-crosswalk.mjs';
function audit(c,d,a,b,l){
 const req=(ok,msg)=>{if(!ok)throw Error("L2 referent: "+msg)},eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b),exact=(v,k)=>v&&typeof v==="object"&&Object.keys(v).sort().join("|")===k.split("|").sort().join("|");
 const han=s=>[...s.normalize("NFC")].filter(x=>/\p{Script=Han}/u.test(x)).join(""),latin=s=>[...s.normalize("NFD")].filter(x=>/[A-Za-z]/.test(x)).length;
 const lens=o=>({hanzi:o.map(x=>han(x.text.zh).length),pinyinLetters:o.map(x=>latin(x.text.pinyin))});
 const unique=(n,k,fn)=>n[k]===fn(...n)&&n.filter(x=>x===n[k]).length===1;
 req(exact(c,"format|status|approval|sourcePins|scope|gates|changes")&&c.format==="pvt-hsk1-l2-referent-audit-v1"&&c.status==="candidate-not-applied-to-source"&&c.approval==="NOT IMPORTED / NOT APPROVED"&&c.scope==="slot7-referent-wording-only","boundary");
 req(eq(c.sourcePins,["8bcb184ef67bd09d673a826a62153facb91287aec6b4cf97e75c2804d1a46385","ddd52587f7abe0e43ff375b8ea1c8bd1eacc99f89af891c28fa1404326c6c957","85d0b7bc21b3fe18f587f14ae8c7bbb902cd9d01b7d3e3ab62014e84da6baa70","815abe3412979188f5a54f02cdb2962039d9eac7b0f7c4b05bbb5ab58f8bb270"]),"pins");
 req(exact(c.gates,"language|pinyin|difficulty|accessibility|audio|fullSample|rights|owner")&&Object.values(c.gates).every(x=>x==="pending")&&[a,b,l].every(x=>eq(x.gates,c.gates)&&x.status===c.status&&x.approval===c.approval),"gates");
 req(d.status==="draft"&&d.approval===c.approval&&d.audioPolicy.status==="script-only"&&d.audioPolicy.remoteFallbackAllowed===false&&a.sourceBlob===c.sourcePins[0]&&b.sourceBlob===c.sourcePins[0]&&b.priorCandidateBlob===c.sourcePins[1]&&eq(l.sourcePins,c.sourcePins.slice(0,3)),"sources");
 const changes=[...a.changes,...b.changes],map=new Map(changes.map(x=>[x.slot,x])),vocab=new Map(d.vocabulary.map(v=>[v.referenceId,v.hanzi]));
 req(changes.length===5&&map.size===5&&eq(d.part.items.map(x=>x.slot),[6,7,8,9,10])&&eq(l.changes.map(x=>x.slot),[6,7,8,9,10])&&eq(c.changes.map(x=>x.slot),[7]),"coverage");
 const x=c.changes[0];req(exact(x,"slot|itemId|sourceAnswerId|replacements|feedbackVi")&&x.itemId===d.part.items[1].id&&x.sourceAnswerId==="A"&&eq(x.replacements.map(o=>o.id),["A","C"]),"identity");
 req(typeof x.feedbackVi==="string"&&x.feedbackVi.length>0&&x.feedbackVi.length<=500,"feedback");
 for(const [i,o] of x.replacements.entries()){const f=o.text;req(exact(o,"id|text")&&exact(f,"zh|pinyin|referenceIds")&&f.zh===["不认识这个人。","这个人有书。"][i]&&f.pinyin===["Bù rènshi zhège rén.","Zhège rén yǒu shū."][i]&&Array.isArray(f.referenceIds)&&f.referenceIds.length===4&&f.referenceIds.every(id=>vocab.has(id))&&f.referenceIds.map(id=>vocab.get(id)).join("")===han(f.zh),"wording");}
 const rows=d.part.items.map((s,i)=>{const z=map.get(s.slot),bal=l.changes[i],k="ABC".indexOf(s.answerId);
 req(s.audio===null&&k>=0&&eq(s.options.map(o=>o.id),["A","B","C"])&&z.itemId===s.id&&z.sourceAnswerId===s.answerId&&bal.itemId===s.id&&bal.answerId===s.answerId&&eq(z.replacements.map(o=>o.id),s.options.filter(o=>o.id!==s.answerId).map(o=>o.id)),"source identity");
 const dis=s.options.map(o=>z.replacements.find(t=>t.id===o.id)??o),before=dis.map(o=>o.id===s.answerId?{id:o.id,text:bal.text}:o),after=s.slot===7?before.map(o=>x.replacements.find(t=>t.id===o.id)??o):before;
 req(eq(after.map(o=>o.id),["A","B","C"])&&new Set(after.map(o=>han(o.text.zh))).size===3,"mapping");
 if(s.slot===7)req(s.answerId===x.sourceAnswerId&&after[1]===before[1]&&after.every(o=>!/[他她]/u.test(o.text.zh)),"referent");
 const n=lens(after);req(Math.max(...n.hanzi)-Math.min(...n.hanzi)<=2&&!unique(n.hanzi,k,Math.min)&&!unique(n.hanzi,k,Math.max),"hanzi balance");
 if(s.slot===7)req(!unique(n.pinyinLetters,k,Math.min)&&!unique(n.pinyinLetters,k,Math.max),"slot7 letter cue");
 return {slot:s.slot,key:s.answerId,source:lens(s.options),distractors:lens(dis),balanced:lens(before),revised:n};
 });
 const summary=Object.fromEntries(["source","distractors","balanced","revised"].map(stage=>[stage,Object.fromEntries(["hanzi","pinyinLetters"].map(metric=>[metric,{uniqueShortest:rows.filter(r=>unique(r[stage][metric],"ABC".indexOf(r.key),Math.min)).length,uniqueLongest:rows.filter(r=>unique(r[stage][metric],"ABC".indexOf(r.key),Math.max)).length}]))]));
 return {items:5,changedItems:1,changedFields:2,tokenOccurrences:8,referenceIds:6,summary,rows,integration:"BLOCKED",approval:c.approval};
}
function negatives(c,d,a,b,l){const ms=[x=>x.approval="APPROVED",x=>x.gates.audio="pass",x=>x.changes[0].sourceAnswerId="C",x=>x.changes[0].itemId="wrong",x=>x.changes[0].replacements.reverse(),x=>x.changes[0].replacements[0].text=l.changes[1].text,x=>x.changes[0].replacements[1].text=b.changes[0].replacements[1].text,x=>x.changes[0].replacements[0].text.referenceIds[0]=999,x=>x.changes[0].audio="fake.mp3",x=>x.sourcePins.reverse(),x=>x.changes[0].replacements[0].text.pinyin="wrong."];for(const [i,m] of ms.entries()){const z=JSON.parse(JSON.stringify(c));m(z);let rejected=false;try{audit(z,d,a,b,l)}catch{rejected=true}if(!rejected)throw Error("negative accepted "+i)}return ms.length}
function readPinned(path,pin){const b=readFileSync(new URL('../'+path,import.meta.url));if(createHash('sha256').update('blob '+b.length+'\0').update(b).digest('hex')!==pin)throw Error('pin mismatch');return JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(b));}
try{
 const args=process.argv.slice(2);if(args.length!==0&&(args.length!==2||args[0]!=='--reference'||!args[1]||args[1].startsWith('--')))throw Error('invalid args');
 const c=readPinned('docs/HSK1_L2_REFERENT_AUDIT_CANDIDATE.json','328f7f13e1124b40a00dbb055bf4dd355d3a240a488d6478f4952e3eef27a67f');
 const [d,a,b,l]=["docs/HSK1_LISTENING_PILOT_02.json","docs/HSK1_L2_DISTRACTOR_REVISION_CANDIDATE.json","docs/HSK1_L2_DISTRACTOR_BATCH02.json","docs/HSK1_L2_LENGTH_BALANCE_CANDIDATE.json"].map((p,i)=>readPinned(p,["8bcb184ef67bd09d673a826a62153facb91287aec6b4cf97e75c2804d1a46385","ddd52587f7abe0e43ff375b8ea1c8bd1eacc99f89af891c28fa1404326c6c957","85d0b7bc21b3fe18f587f14ae8c7bbb902cd9d01b7d3e3ab62014e84da6baa70","815abe3412979188f5a54f02cdb2962039d9eac7b0f7c4b05bbb5ab58f8bb270"][i]));
 const report=audit(c,d,a,b,l),negativeControls=negatives(c,d,a,b,l);
 let lexical=null;if(args.length){const st=statSync(args[1]);if(!st.isFile()||st.size>8000000)throw Error('invalid reference');const rows=referenceProjection(JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(readFileSync(args[1]))));verifyProjectionHash(rows);lexical=verifyReadingFields(c.changes.flatMap(x=>x.replacements.map(o=>o.text)),rows);}
 console.log(JSON.stringify({...report,negativeControls,sourceCheck:lexical?'MATCH_PINNED_PROJECTION':'NOT_RUN',lexical},null,2));
}catch{console.error('FAIL: invalid L2 referent audit or source; no approval.');process.exitCode=2;}
