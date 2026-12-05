import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
function validate(d,p){
 const fail=()=>{throw Error("invalid draft, source pin or scope")},req=x=>{if(!x)fail()},keys=(o,expected)=>o&&typeof o==="object"&&!Array.isArray(o)&&JSON.stringify(Object.keys(o).sort())===JSON.stringify(expected.split(" ").sort()),txt=s=>typeof s==="string"&&s.trim()===s&&s.length>0;
 const units=["R2-389-08","R2-389-10","R2-389-14","R2-389-15","R2-389-18","R2-389-19","R2-389-43","R2-389-45","R2-390-07","R2-391-06"];
 req(keys(d,"format status scorePolicy source items")&&d.format==="pvt-hsk2-grammar-gap-draft-v1"&&d.status==="ai-authored-draft-not-imported"&&d.scorePolicy==="none");
 req(keys(d.source,"revision pdfSha256 referenceSha256 reverseGitBlob numberPolicy")&&d.source.revision==="project-pdf-d8b66465"&&d.source.pdfSha256==="d8b6646599bc9a0c9616a4cb06d4b37461f8792f70a3171016d00fcd8eda09ad"&&d.source.referenceSha256==="87af84023a5c1373646483a1e799bc9f35f477049654d86b64a44bb9012bb6d1"&&d.source.reverseGitBlob==="d893433038a33d73bbc91aa00240a5e6e0b37756e990b37548019f46d47becbe"&&d.source.numberPolicy==="reference-id-only");
 req(p.status==="text-plan-not-approved"&&Array.isArray(p.items)&&p.items.length===101);
 req(Array.isArray(d.items)&&JSON.stringify(d.items.map(x=>x.id))===JSON.stringify(units));
 let examples=0,tokens=0,exceptions=0;const refs=new Set(),sentences=new Set(),answers=[0,0,0];
 for(const item of d.items){
  req(keys(item,"id target title rule grammarPage grammarLevel mode examples selfCheck")&&[item.target,item.title,item.rule].every(txt));
  const exception=item.id==="R2-389-15";
  req(item.grammarLevel===2&&item.mode===(exception?"recognition-only":"formative-only")&&p.items.some(x=>x.id===item.id&&x.state==="gap"&&x.page===item.grammarPage&&x.refs.length===0));
  req(Array.isArray(item.examples)&&item.examples.length===((item.id==="R2-389-10"||item.id==="R2-389-18")?2:1));
  for(const [i,e] of item.examples.entries()){
   req((keys(e,"id hanzi pinyinReference vi referenceIds")||keys(e,"id hanzi pinyinReference vi referenceIds spokenNote")&&txt(e.spokenNote))&&e.id===`${item.id}-E${i+1}`&&[e.hanzi,e.pinyinReference,e.vi].every(txt));
   req(!sentences.has(e.hanzi)&&/[\u3400-\u9fff]/u.test(e.hanzi)&&Array.isArray(e.referenceIds)&&e.referenceIds.length>0&&e.referenceIds.length<=12);
   sentences.add(e.hanzi);examples++;
   for(const id of e.referenceIds){req(Number.isInteger(id)&&id>=1&&(id<=500||exception&&id===663));if(id===663)exceptions++;tokens++;refs.add(id)}
   if(exception)req(e.referenceIds.includes(663));
  }
  const q=item.selfCheck;req(keys(q,"prompt choices answer feedback")&&txt(q.prompt)&&txt(q.feedback)&&Array.isArray(q.choices)&&q.choices.length===3&&q.choices.every(txt)&&new Set(q.choices).size===3&&Number.isInteger(q.answer)&&q.answer>=0&&q.answer<3);answers[q.answer]++;
 }
 req(examples===12&&tokens===48&&refs.size===42&&exceptions===1);
 return {units:units.length,examples,tokens,distinctReferences:refs.size,recognitionExceptions:exceptions,answers,status:"NOT IMPORTED / NOT APPROVED"};
}
function negatives(d,p){
 const edits=[x=>x.scorePolicy="scored",x=>x.source.revision="latest",x=>x.items[0].id=x.items[1].id,x=>x.items[0].grammarPage=390,x=>x.items[3].mode="formative-only",x=>x.items[0].examples[0].referenceIds[0]=663,x=>x.items[3].examples[0].referenceIds[0]=500,x=>x.items[0].examples[0].officialNumber=221,x=>x.items[0].selfCheck.answer=3,x=>x.items[0].selfCheck.choices[1]=x.items[0].selfCheck.choices[0],x=>x.items[0].examples[0].pinyinReference="",x=>x.items.pop()];
 for(const edit of edits){const a=JSON.parse(JSON.stringify(d));edit(a);let rejected=false;try{validate(a,p)}catch{rejected=true}if(!rejected)throw Error("negative control accepted")}
 return edits.length;
}

const digest = bytes => createHash('sha256').update(bytes).digest('hex');
const blob = bytes => createHash('sha256').update('blob '+bytes.length+'\0').update(bytes).digest('hex');
const norm = s => s.normalize('NFC').toLowerCase().replace(/[\p{P}\s]/gu,'');
try {
 const draft = JSON.parse(readFileSync(new URL('../docs/HSK2_GRAMMAR_GAP_BATCH_01.json',import.meta.url),'utf8'));
 const planBytes=readFileSync(new URL('../docs/HSK2_GRAMMAR_REVERSE.json',import.meta.url));
 if(blob(planBytes)!=='d893433038a33d73bbc91aa00240a5e6e0b37756e990b37548019f46d47becbe')throw Error('stale plan');
 const plan=JSON.parse(planBytes.toString('utf8'));
 const result=validate(draft,plan), controls=negatives(draft,plan);
 const args=process.argv.slice(2);
 let sourceCheck='NOT_RUN';
 if(args.length){
  if(args.length!==2||args[0]!=='--reference')throw Error('unknown arguments');
  const bytes=readFileSync(args[1]);
  if(digest(bytes)!==draft.source.referenceSha256)throw Error('stale reference');
  const words=JSON.parse(bytes.toString('utf8')).words,by=new Map(words.map(w=>[w.id,w]));
  if(by.size!==words.length)throw Error('duplicate reference');
  for(const item of draft.items)for(const e of item.examples){
   const rows=e.referenceIds.map(id=>by.get(id));
   if(rows.some(w=>!w||(!['1','2'].includes(w.level)&&!(item.mode==='recognition-only'&&w.id===663&&w.level==='3'))))throw Error('reference scope');
   if(norm(rows.map(w=>w.hanzi).join(''))!==norm(e.hanzi)||norm(rows.map(w=>w.pinyin).join(''))!==norm(e.pinyinReference))throw Error('reference mismatch');
  }
  sourceCheck='PINNED_REFERENCE_PROJECTION_MATCH';
 }
 console.log(JSON.stringify({...result,controls,sourceCheck,semanticApproval:false}));
} catch {
 console.error('BLOCKED: draft, scope or reference validation failed; NOT IMPORTED / NOT APPROVED');
 process.exitCode=2;
}
