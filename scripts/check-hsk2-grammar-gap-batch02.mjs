import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
function validate(d,p,previous){
 const req=x=>{if(!x)throw Error("invalid batch, reference or plan")},keys=(o,k)=>o&&typeof o==="object"&&!Array.isArray(o)&&JSON.stringify(Object.keys(o).sort())===JSON.stringify(k.split(" ").sort()),txt=s=>typeof s==="string"&&s.trim()===s&&s.length>0;
 const units=["R2-390-02","R2-390-04","R2-390-05","R2-390-06","R2-390-08","R2-390-10","R2-390-11","R2-390-12","R2-390-21","R2-391-02"];
 req(keys(d,"format status scorePolicy source items")&&d.format==="pvt-hsk2-grammar-gap-draft-v1"&&d.status==="ai-authored-draft-not-imported"&&d.scorePolicy==="none");
 req(keys(d.source,"revision pdfSha256 referenceSha256 reverseGitBlob numberPolicy previousBatchGitBlob")&&d.source.revision==="project-pdf-d8b66465"&&d.source.pdfSha256==="d8b6646599bc9a0c9616a4cb06d4b37461f8792f70a3171016d00fcd8eda09ad"&&d.source.referenceSha256==="87af84023a5c1373646483a1e799bc9f35f477049654d86b64a44bb9012bb6d1"&&d.source.reverseGitBlob==="d893433038a33d73bbc91aa00240a5e6e0b37756e990b37548019f46d47becbe"&&d.source.numberPolicy==="reference-id-only"&&d.source.previousBatchGitBlob==="7c80ce3970206a00797de577a79cd277ed51d6c0dba4d0b9076adf1b2b0eab3c");
 req(p.status==="text-plan-not-approved"&&Array.isArray(p.items)&&p.items.length===101&&p.items.filter(x=>x.state==="gap").length===29);
 req(previous.status==="ai-authored-draft-not-imported"&&previous.scorePolicy==="none"&&Array.isArray(previous.items)&&previous.items.length===10);
 const priorIds=new Set(previous.items.map(x=>x.id));req(priorIds.size===10&&previous.items.every(x=>p.items.some(y=>y.id===x.id&&y.state==="gap")));
 req(Array.isArray(d.items)&&JSON.stringify(d.items.map(x=>x.id))===JSON.stringify(units)&&units.every(x=>!priorIds.has(x)));
 let examples=0,tokens=0;const refs=new Set(),sentences=new Set(previous.items.flatMap(x=>x.examples.map(e=>e.hanzi))),answers=[0,0,0];
 for(const item of d.items){
  req(keys(item,"id target title rule grammarPage grammarLevel mode examples selfCheck")&&[item.target,item.title,item.rule].every(txt));
  req(item.grammarLevel===2&&item.mode==="formative-only"&&p.items.some(x=>x.id===item.id&&x.state==="gap"&&x.page===item.grammarPage&&x.refs.length===0));
  req(Array.isArray(item.examples)&&item.examples.length===((item.id==="R2-390-02"||item.id==="R2-390-04")?2:1));
  for(const [i,e] of item.examples.entries()){
   req((keys(e,"id hanzi pinyinReference vi referenceIds")||keys(e,"id hanzi pinyinReference vi referenceIds spokenNote")&&txt(e.spokenNote))&&e.id===`${item.id}-E${i+1}`&&[e.hanzi,e.pinyinReference,e.vi].every(txt));
   req(!sentences.has(e.hanzi)&&/[\u3400-\u9fff]/u.test(e.hanzi)&&Array.isArray(e.referenceIds)&&e.referenceIds.length>0&&e.referenceIds.length<=12);sentences.add(e.hanzi);examples++;
   for(const id of e.referenceIds){req(Number.isInteger(id)&&id>=1&&id<=500);tokens++;refs.add(id)}
  }
  const q=item.selfCheck;req(keys(q,"prompt choices answer feedback")&&txt(q.prompt)&&txt(q.feedback)&&Array.isArray(q.choices)&&q.choices.length===3&&q.choices.every(txt)&&new Set(q.choices).size===3&&Number.isInteger(q.answer)&&q.answer>=0&&q.answer<3);answers[q.answer]++;
 }
 req(examples===12&&tokens===53&&refs.size===41);
 return {units:units.length,examples,tokens,distinctReferences:refs.size,answers,combinedDraftUnits:priorIds.size+units.length,remainingHistoricalGaps:29-priorIds.size-units.length,status:"NOT IMPORTED / NOT APPROVED"};
}
function negatives(d,p,previous){
 const edits=[x=>x.scorePolicy="scored",x=>x.source.revision="latest",x=>x.source.previousBatchGitBlob="stale",x=>x.items[0].id=previous.items[0].id,x=>x.items[0].id=x.items[1].id,x=>x.items[0].grammarPage=389,x=>x.items[0].mode="recognition-only",x=>x.items[0].examples[0].referenceIds[0]=663,x=>x.items[0].examples[0].officialNumber=167,x=>x.items[0].selfCheck.answer=3,x=>x.items[0].selfCheck.choices[1]=x.items[0].selfCheck.choices[0],x=>x.items[0].examples[0].pinyinReference="",x=>x.items[0].examples[0].hanzi=previous.items[0].examples[0].hanzi,x=>x.items.pop(),x=>x.items[0].examples[0].id=x.items[0].examples[1].id];
 for(const edit of edits){const a=JSON.parse(JSON.stringify(d));edit(a);let rejected=false;try{validate(a,p,previous)}catch{rejected=true}if(!rejected)throw Error("negative control accepted")}
 let altered=JSON.parse(JSON.stringify(p));altered.items.find(x=>x.id===d.items[0].id).state="direct";let rejected=false;try{validate(d,altered,previous)}catch{rejected=true}if(!rejected)throw Error("non-gap accepted");
 return edits.length+1;
}

const digest=bytes=>createHash('sha256').update(bytes).digest('hex');
const blob=bytes=>createHash('sha256').update('blob '+bytes.length+'\0').update(bytes).digest('hex');
const norm=s=>s.normalize('NFC').toLowerCase().replace(/[\p{P}\s]/gu,'');
try {
 const read=path=>readFileSync(new URL('../docs/'+path,import.meta.url));
 const draft=JSON.parse(read('HSK2_GRAMMAR_GAP_BATCH_02.json').toString('utf8'));
 const planBytes=read('HSK2_GRAMMAR_REVERSE.json'),priorBytes=read('HSK2_GRAMMAR_GAP_BATCH_01.json');
 if(blob(planBytes)!=='d893433038a33d73bbc91aa00240a5e6e0b37756e990b37548019f46d47becbe'||blob(priorBytes)!=='7c80ce3970206a00797de577a79cd277ed51d6c0dba4d0b9076adf1b2b0eab3c')throw Error('stale plan or prior');
 const plan=JSON.parse(planBytes.toString('utf8')),previous=JSON.parse(priorBytes.toString('utf8'));
 const result=validate(draft,plan,previous),controls=negatives(draft,plan,previous);
 const args=process.argv.slice(2);let sourceCheck='NOT_RUN';
 if(args.length){
  if(args.length!==2||args[0]!=='--reference')throw Error('unknown arguments');
  const bytes=readFileSync(args[1]);if(digest(bytes)!==draft.source.referenceSha256)throw Error('stale reference');
  const words=JSON.parse(bytes.toString('utf8')).words,by=new Map(words.map(w=>[w.id,w]));
  if(by.size!==words.length)throw Error('duplicate reference');
  for(const item of draft.items)for(const e of item.examples){
   const rows=e.referenceIds.map(id=>by.get(id));
   if(rows.some(w=>!w||!['1','2'].includes(w.level)))throw Error('reference scope');
   if(norm(rows.map(w=>w.hanzi).join(''))!==norm(e.hanzi)||norm(rows.map(w=>w.pinyin).join(''))!==norm(e.pinyinReference))throw Error('reference mismatch');
  }
  sourceCheck='PINNED_REFERENCE_PROJECTION_MATCH';
 }
 console.log(JSON.stringify({...result,controls,sourceCheck,semanticApproval:false}));
} catch {
 console.error('BLOCKED: draft, prior batch, scope or reference validation failed; NOT IMPORTED / NOT APPROVED');
 process.exitCode=2;
}
