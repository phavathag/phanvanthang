import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
function validate(d,p,prior){
 const req=x=>{if(!x)throw Error("invalid draft, source or historical plan")},keys=(o,k)=>o&&typeof o==="object"&&!Array.isArray(o)&&JSON.stringify(Object.keys(o).sort())===JSON.stringify(k.split(" ").sort()),txt=s=>typeof s==="string"&&s.trim()===s&&s.length>0;
 const ids=["R2-389-21","R2-389-33","R2-389-35","R2-389-42","R2-389-55","R2-389-56","R2-390-24","R2-390-25","R2-391-10"];
 const expectedPins=["7c80ce3970206a00797de577a79cd277ed51d6c0dba4d0b9076adf1b2b0eab3c","1bc6ba038a35ccf697cce4959a0aec4266d761d09bb5b864c467ec4ef610cd85"];
 const norm=s=>s.normalize("NFC").toLowerCase().replace(/[\p{P}\s]/gu,"");
 req(keys(d,"format status scorePolicy source items")&&d.format==="pvt-hsk2-grammar-gap-draft-v1"&&d.status==="ai-authored-draft-not-imported"&&d.scorePolicy==="none");
 req(keys(d.source,"revision pdfSha256 referenceSha256 reverseGitBlob numberPolicy previousBatchGitBlobs")&&d.source.revision==="project-pdf-d8b66465"&&d.source.pdfSha256==="d8b6646599bc9a0c9616a4cb06d4b37461f8792f70a3171016d00fcd8eda09ad"&&d.source.referenceSha256==="87af84023a5c1373646483a1e799bc9f35f477049654d86b64a44bb9012bb6d1"&&d.source.reverseGitBlob==="d893433038a33d73bbc91aa00240a5e6e0b37756e990b37548019f46d47becbe"&&d.source.numberPolicy==="reference-id-only"&&JSON.stringify(d.source.previousBatchGitBlobs)===JSON.stringify(expectedPins));
 req(p.status==="text-plan-not-approved"&&Array.isArray(p.items)&&p.items.length===101);
 const gaps=p.items.filter(x=>x.state==="gap");req(gaps.length===29&&new Set(gaps.map(x=>x.id)).size===29);
 req(Array.isArray(prior)&&prior.length===2&&prior.every(x=>x.status==="ai-authored-draft-not-imported"&&x.scorePolicy==="none"&&Array.isArray(x.items)&&x.items.length===10));
 const priorItems=prior.flatMap(x=>x.items),all=[...priorItems,...d.items];
 req(Array.isArray(d.items)&&JSON.stringify(d.items.map(x=>x.id))===JSON.stringify(ids)&&new Set(all.map(x=>x.id)).size===29&&all.every(x=>gaps.some(y=>y.id===x.id&&y.page===x.grammarPage&&y.refs.length===0)));
 const sentences=new Set(),allExampleIds=new Set();let combinedTokens=0,combinedExamples=0,exceptions=0;
 for(const item of all){
  const special=item.id==="R2-389-15";req(item.grammarLevel===2&&item.mode===(special?"recognition-only":"formative-only"));
  for(const e of item.examples){const s=norm(e.hanzi);req(s&&!sentences.has(s)&&!allExampleIds.has(e.id));sentences.add(s);allExampleIds.add(e.id);combinedExamples++;for(const n of e.referenceIds){req(Number.isInteger(n)&&n>=1&&(n<=500||special&&n===663));combinedTokens++;if(n===663)exceptions++;}}
 }
 req(combinedExamples===35&&combinedTokens===154&&exceptions===1);
 let examples=0,tokens=0;const refs=new Set(),answers=[0,0,0];
 for(const item of d.items){
  req(keys(item,"id target title rule scopeNote grammarPage grammarLevel mode interpretationStatus examples selfCheck")&&[item.target,item.title,item.rule,item.scopeNote].every(txt)&&item.mode==="formative-only"&&item.interpretationStatus==="candidate-not-approved"&&item.grammarLevel===2);
  req(Array.isArray(item.examples)&&item.examples.length===(["R2-389-21","R2-391-10"].includes(item.id)?2:1));
  for(const [i,e] of item.examples.entries()){
   req((keys(e,"id hanzi pinyinReference vi referenceIds")||keys(e,"id hanzi pinyinReference vi referenceIds spokenNote")&&txt(e.spokenNote))&&e.id===`${item.id}-E${i+1}`&&[e.hanzi,e.pinyinReference,e.vi].every(txt)&&/[\u3400-\u9fff]/u.test(e.hanzi)&&Array.isArray(e.referenceIds)&&e.referenceIds.length>0&&e.referenceIds.length<=12);examples++;
   for(const n of e.referenceIds){req(Number.isInteger(n)&&n>=1&&n<=500);tokens++;refs.add(n)}
  }
  const q=item.selfCheck;req(keys(q,"prompt choices answer feedback")&&txt(q.prompt)&&txt(q.feedback)&&Array.isArray(q.choices)&&q.choices.length===3&&q.choices.every(txt)&&new Set(q.choices).size===3&&Number.isInteger(q.answer)&&q.answer>=0&&q.answer<3);answers[q.answer]++;
 }
 req(examples===11&&tokens===53&&refs.size===40&&JSON.stringify(answers)==="[3,3,3]");
 return {units:ids.length,examples,tokens,distinctReferences:refs.size,answers,combinedDraftUnits:all.length,combinedExamples,combinedTokens,recognitionExceptions:exceptions,remainingHistoricalGaps:0,status:"NOT IMPORTED / NOT APPROVED"};
}
function negatives(d,p,prior){
 const edits=[x=>x.scorePolicy="scored",x=>x.status="approved",x=>x.source.revision="latest",x=>x.source.previousBatchGitBlobs.reverse(),x=>x.items[0].id=prior[0].items[0].id,x=>x.items[0].id=x.items[1].id,x=>x.items[0].grammarPage=391,x=>x.items[0].mode="recognition-only",x=>x.items[0].interpretationStatus="verified",x=>x.items[0].scopeNote="",x=>x.items[0].examples[0].referenceIds[0]=663,x=>x.items[0].examples[0].officialNumber=94,x=>x.items[0].selfCheck.answer=3,x=>x.items[0].selfCheck.choices[1]=x.items[0].selfCheck.choices[0],x=>x.items[0].examples[0].pinyinReference="",x=>x.items[0].examples[0].hanzi=prior[0].items[0].examples[0].hanzi.replace("。","！"),x=>x.items.pop(),x=>x.items[0].examples[0].id=x.items[0].examples[1].id];
 let rejected=0;const reject=f=>{let ok=false;try{f()}catch{ok=true}if(!ok)throw Error("invalid case accepted");rejected++};
 for(const edit of edits){const x=JSON.parse(JSON.stringify(d));edit(x);reject(()=>validate(x,p,prior))}
 const altered=JSON.parse(JSON.stringify(p));altered.items.find(x=>x.id===d.items[0].id).state="direct";reject(()=>validate(d,altered,prior));
 const badPrior=JSON.parse(JSON.stringify(prior));badPrior[0].items.find(x=>x.id==="R2-389-15").mode="formative-only";reject(()=>validate(d,p,badPrior));
 return rejected;
}

const digest=bytes=>createHash('sha256').update(bytes).digest('hex');
const blob=bytes=>createHash('sha256').update('blob '+bytes.length+'\0').update(bytes).digest('hex');
const norm=s=>s.normalize('NFC').toLowerCase().replace(/[\p{P}\s]/gu,'');
try {
 const read=path=>readFileSync(new URL('../docs/'+path,import.meta.url));
 const draft=JSON.parse(read('HSK2_GRAMMAR_GAP_BATCH_03.json').toString('utf8'));
 const planBytes=read('HSK2_GRAMMAR_REVERSE.json'),priorBytes=['01','02'].map(n=>read('HSK2_GRAMMAR_GAP_BATCH_'+n+'.json'));
 const pins=['7c80ce3970206a00797de577a79cd277ed51d6c0dba4d0b9076adf1b2b0eab3c','1bc6ba038a35ccf697cce4959a0aec4266d761d09bb5b864c467ec4ef610cd85'];
 if(blob(planBytes)!=='d893433038a33d73bbc91aa00240a5e6e0b37756e990b37548019f46d47becbe'||priorBytes.some((b,i)=>blob(b)!==pins[i]))throw Error('stale plan or prior');
 const plan=JSON.parse(planBytes.toString('utf8')),prior=priorBytes.map(b=>JSON.parse(b.toString('utf8')));
 const result=validate(draft,plan,prior),controls=negatives(draft,plan,prior),args=process.argv.slice(2);let sourceCheck='NOT_RUN';
 if(args.length){
  if(args.length!==2||args[0]!=='--reference')throw Error('unknown arguments');
  const bytes=readFileSync(args[1]);if(digest(bytes)!==draft.source.referenceSha256)throw Error('stale reference');
  const words=JSON.parse(bytes.toString('utf8')).words,by=new Map(words.map(w=>[w.id,w]));
  if(by.size!==words.length)throw Error('duplicate reference');
  for(const item of [...prior.flatMap(x=>x.items),...draft.items])for(const e of item.examples){
   const rows=e.referenceIds.map(id=>by.get(id));
   if(rows.some(w=>!w||(!['1','2'].includes(w.level)&&!(item.id==='R2-389-15'&&item.mode==='recognition-only'&&w.id===663&&w.level==='3'))))throw Error('reference scope');
   if(norm(rows.map(w=>w.hanzi).join(''))!==norm(e.hanzi)||norm(rows.map(w=>w.pinyin).join(''))!==norm(e.pinyinReference))throw Error('reference mismatch');
  }
  sourceCheck='PINNED_REFERENCE_PROJECTION_MATCH_ALL_THREE';
 }
 console.log(JSON.stringify({...result,controls,sourceCheck,semanticApproval:false}));
} catch {
 console.error('BLOCKED: draft, prior batches, scope or reference validation failed; NOT IMPORTED / NOT APPROVED');
 process.exitCode=2;
}
