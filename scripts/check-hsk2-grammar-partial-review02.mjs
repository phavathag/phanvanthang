import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
function validate(d,inputs,source){
 const req=x=>{if(!x)throw Error("invalid partial review02")},keys=(o,k)=>o&&typeof o==="object"&&!Array.isArray(o)&&Object.keys(o).sort().join("|")===k.split(" ").sort().join("|"),txt=s=>typeof s==="string"&&s.trim()===s&&s.length>0,norm=s=>s.normalize("NFC").toLowerCase().replace(/[\p{P}\s]/gu,"");
 const [reverse,s1,s2,b1,b2,b3,transfer,partial1]=inputs;
 req(keys(d,"format status scorePolicy source items")&&d.format==="pvt-hsk2-partial-review-v1"&&d.status==="editorial-candidates-not-imported"&&d.scorePolicy==="none"&&JSON.stringify(d.source)===JSON.stringify(source));
 req(reverse.status==="text-plan-not-approved"&&reverse.items.length===101&&s1.status==="text-scope-not-approved"&&s1.items.length===66&&s2.status==="text-scope-not-approved"&&s2.items.length===75);
 const partial=reverse.items.filter(x=>x.state==="partial"),selected=partial.filter(x=>x.page!==389);
 req(partial.length===32&&selected.length===16&&Array.isArray(d.items)&&JSON.stringify(d.items.map(x=>x.id))===JSON.stringify(selected.map(x=>x.id)));
 req(partial1.status==="editorial-candidates-not-imported"&&partial1.scorePolicy==="none"&&JSON.stringify(partial1.items.map(x=>x.id))===JSON.stringify(partial.filter(x=>x.page===389).map(x=>x.id)));
 req(partial1.lexicalConflict?.referenceId===554&&partial1.lexicalConflict.referenceLevel===3&&partial1.lexicalConflict.policy==="recognition-only-if-reviewed"&&partial1.lexicalConflict.scorePolicy==="none");
 const gaps=[b1,b2,b3].flatMap(b=>b.items),old=[...gaps,...transfer.items,...partial1.items],oldIds=new Set(old.map(x=>x.id));
 const priorExamples=[...gaps.flatMap(x=>x.examples),...transfer.items.filter(x=>x.example).map(x=>x.example),...partial1.items.flatMap(x=>x.examples)],seen=new Set(priorExamples.map(e=>norm(e.hanzi)));
 req(old.length===64&&oldIds.size===64&&priorExamples.length===65&&seen.size===65&&transfer.status==="editorial-candidates-not-imported"&&transfer.scorePolicy==="none");
 req(transfer.items.find(x=>x.id==="R2-389-54")?.action==="hold-indexed-sense"&&transfer.items.find(x=>x.id==="R2-389-54").example===null);
 const holds=partial1.items.filter(x=>x.action==="hold-indexed-sense");req(holds.length===5&&holds.every(x=>x.examples.length===0)&&partial1.items.find(x=>x.id==="R2-389-57")?.action==="synthesis-only");
 const special=gaps.find(x=>x.id==="R2-389-15");req(special?.mode==="recognition-only"&&special.examples.flatMap(e=>e.referenceIds).includes(663));
 const expectedCounts={"R2-390-14":5,"R2-390-15":2,"R2-390-16":2,"R2-390-17":2,"R2-390-19":2,"R2-390-29":2,"R2-390-30":2};
 const sourceIds=new Set(),tokens=new Set(),newIds=new Set();let examples=0,occurrences=0;
 for(const [i,x] of d.items.entries()){
  const p=selected[i];
  req(keys(x,"id page refs target action evidence plan boundary examples")&&[x.target,x.evidence,x.plan,x.boundary].every(txt)&&x.page===p.page&&JSON.stringify(x.refs)===JSON.stringify(p.refs)&&!oldIds.has(x.id)&&x.action==="candidate");
  req(x.refs.length>0&&x.refs.some(id=>id.startsWith("HSK2-"))&&x.refs.every(id=>[...s1.items,...s2.items].some(y=>y.id===id)));x.refs.forEach(id=>sourceIds.add(id));newIds.add(x.id);
  req(Array.isArray(x.examples)&&x.examples.length===(expectedCounts[x.id]||1));
  for(const [j,e] of x.examples.entries()){
   req(keys(e,"id hanzi pinyinReference vi referenceIds note")&&e.id===x.id+"-P"+(j+1)&&[e.hanzi,e.pinyinReference,e.vi,e.note].every(txt)&&/[\u3400-\u9fff]/u.test(e.hanzi)&&!seen.has(norm(e.hanzi))&&Array.isArray(e.referenceIds)&&e.referenceIds.length>0&&e.referenceIds.length<=12);
   seen.add(norm(e.hanzi));examples++;for(const n of e.referenceIds){req(Number.isInteger(n)&&n>=1&&n<=500);tokens.add(n);occurrences++}
  }
 }
 req(examples===26&&occurrences===156&&tokens.size===90&&sourceIds.size===18&&seen.size===91&&newIds.size===16);
 req(partial.every(x=>oldIds.has(x.id)||newIds.has(x.id)));
 const resultRow=d.items.find(x=>x.id==="R2-390-14");
 req([326,337,71,82,448].every((id,i)=>resultRow.examples[i].referenceIds.includes(id))&&resultRow.examples[3].referenceIds.includes(367)&&!resultRow.examples.some(e=>e.hanzi.includes("学会")));
 return {partialUnitsReviewed:d.items.length,remainingPartialUnits:0,sourceIds:sourceIds.size,examples,referenceOccurrences:occurrences,distinctReferences:tokens.size,combinedEditorialUnits:oldIds.size+newIds.size,combinedCandidateExamples:seen.size,priorHoldsRetained:holds.length+1,remainingDirectUnits:reverse.items.filter(x=>x.state==="direct").length,status:"NOT IMPORTED / NOT APPROVED"};
}
function negatives(d,inputs,source){
 const clone=x=>JSON.parse(JSON.stringify(x));let count=0;const reject=f=>{let bad=false;try{f()}catch{bad=true}if(!bad)throw Error("negative control accepted");count++};
 for(const edit of [x=>x.status="approved",x=>x.scorePolicy="scored",x=>x.source.revision="latest",x=>x.items.pop(),x=>x.items[0].id=x.items[1].id,x=>x.items[0].id=inputs[7].items[0].id,x=>x.items[0].refs=["HSK2-G01"],x=>x.items[0].page=389,x=>x.items[0].action="hold-indexed-sense",x=>x.items[1].examples.pop(),x=>x.items[0].examples[0].referenceIds[0]=5089,x=>x.items[0].examples[0].officialNumber=165,x=>x.items[0].examples[0].hanzi=inputs[3].items[0].examples[0].hanzi,x=>x.items[0].examples[0].hanzi=inputs[6].items.find(y=>y.example).example.hanzi,x=>x.items[0].examples[0].hanzi=inputs[7].items[0].examples[0].hanzi+"！",x=>x.items[0].boundary="",x=>x.items[0].examples[0].id=x.items[1].examples[0].id,x=>x.items[1].examples[3].hanzi="她学会了游泳。"]){const x=clone(d);edit(x);reject(()=>validate(x,inputs,source))}
 const changes=[a=>a[0].items.find(r=>r.id===d.items[0].id).state="direct",a=>a[2].items=a[2].items.filter(r=>r.id!=="HSK2-G66"),a=>a[7].lexicalConflict.policy="mandatory",a=>a[6].items.find(r=>r.id==="R2-389-54").action="candidate",a=>a[3].items.find(r=>r.id==="R2-389-15").mode="formative-only"];
 for(const edit of changes){const a=clone(inputs);edit(a);reject(()=>validate(d,a,source))}
 return count;
}
const paths=["docs/HSK2_GRAMMAR_REVERSE.json","docs/HSK1_GRAMMAR_SCOPE.json","docs/HSK2_GRAMMAR_SCOPE.json","docs/HSK2_GRAMMAR_GAP_BATCH_01.json","docs/HSK2_GRAMMAR_GAP_BATCH_02.json","docs/HSK2_GRAMMAR_GAP_BATCH_03.json","docs/HSK2_GRAMMAR_TRANSFER_REVIEW.json","docs/HSK2_GRAMMAR_PARTIAL_REVIEW_01.json"];
const pins=["d893433038a33d73bbc91aa00240a5e6e0b37756e990b37548019f46d47becbe","63af8abbaabc2f620c618146326e868cf82da3b021e8da5b4b8d1aef0f14d1bd","945278a5f54e674c472a8950ce131d49344b1171172d78e3232e6efd9dfa7abf","7c80ce3970206a00797de577a79cd277ed51d6c0dba4d0b9076adf1b2b0eab3c","1bc6ba038a35ccf697cce4959a0aec4266d761d09bb5b864c467ec4ef610cd85","8e53fc1f696efb3f095287a2fd64bf691601e73c70f5c70e1f220d2d7e455066","3001d68d5800841d7b64dfea646117173481c9460d64b74ad32cb4e0c0140578","7f734afc8304ecd10bb308f477f150c2508a753144636976b10fe2082441151a"];
const source={"revision":"project-pdf-d8b66465","pdfSha256":"d8b6646599bc9a0c9616a4cb06d4b37461f8792f70a3171016d00fcd8eda09ad","hsk1ReferenceSha256":"909a72c19944b6d3bffa1b756d550eddace32e6d0a768b2c8a834afefc5e90b5","hsk2ReferenceSha256":"36a774da43e4e7204938be1ba7a64803733517cfcc9df195adeacffaa8a2d622","vocabSha256":"87af84023a5c1373646483a1e799bc9f35f477049654d86b64a44bb9012bb6d1","cedictSha256":"0bebc525e59022a5992b0c99c70585c75b71620ac0e3c2875fd188a21937872c","gitPins":["d893433038a33d73bbc91aa00240a5e6e0b37756e990b37548019f46d47becbe","63af8abbaabc2f620c618146326e868cf82da3b021e8da5b4b8d1aef0f14d1bd","945278a5f54e674c472a8950ce131d49344b1171172d78e3232e6efd9dfa7abf","7c80ce3970206a00797de577a79cd277ed51d6c0dba4d0b9076adf1b2b0eab3c","1bc6ba038a35ccf697cce4959a0aec4266d761d09bb5b864c467ec4ef610cd85","8e53fc1f696efb3f095287a2fd64bf691601e73c70f5c70e1f220d2d7e455066","3001d68d5800841d7b64dfea646117173481c9460d64b74ad32cb4e0c0140578","7f734afc8304ecd10bb308f477f150c2508a753144636976b10fe2082441151a"]};

const digest=b=>createHash('sha256').update(b).digest('hex');
const blob=b=>createHash('sha256').update('blob '+b.length+'\0').update(b).digest('hex');
const norm=s=>s.normalize('NFC').toLowerCase().replace(/[\p{P}\s]/gu,'');
function* records(o,key){
 if(Array.isArray(o)){for(const x of o)yield* records(x,key)}
 else if(o&&typeof o==='object'){if(typeof o[key]==='string')yield o;for(const v of Object.values(o))yield* records(v,key)}
}
try {
 const read=p=>readFileSync(new URL('../'+p,import.meta.url)),bytes=paths.map(read);
 if(bytes.some((b,i)=>blob(b)!==pins[i]))throw Error('stale source pin');
 const inputs=bytes.map(b=>JSON.parse(b.toString('utf8'))),draft=JSON.parse(read('docs/HSK2_GRAMMAR_PARTIAL_REVIEW_02.json').toString('utf8'));
 const result=validate(draft,inputs,source),controls=negatives(draft,inputs,source),args=process.argv.slice(2);let sourceCheck='NOT_RUN';
 if(args.length){
  if(args.length!==4||args[0]!=='--references')throw Error('unknown arguments');
  const privateBytes=args.slice(1).map(p=>readFileSync(p)),expected=[source.hsk1ReferenceSha256,source.hsk2ReferenceSha256,source.vocabSha256];
  if(privateBytes.some((b,i)=>digest(b)!==expected[i]))throw Error('stale private reference');
  const [s1,s2,vocab]=privateBytes.map(b=>JSON.parse(b.toString('utf8')));
  const sourceRows=[...[...records(s1,'id')].filter(x=>/^HSK1-G\d{2}$/.test(x.id)),...[...records(s2,'id')].filter(x=>/^HSK2-G\d{2}$/.test(x.id))],sourceIds=new Set(sourceRows.map(x=>x.id));
  if(sourceRows.length!==141||sourceIds.size!==141||draft.items.some(x=>x.refs.some(id=>!sourceIds.has(id))))throw Error('source entry missing');
  const prior=new Set([s1,s2].flatMap(d=>[...records(d,'hanzi')].map(r=>norm(r.hanzi))));
  const words=vocab.words,by=new Map(words.map(w=>[w.id,w]));if(by.size!==words.length)throw Error('duplicate reference');
  if(by.get(5089)?.hanzi!=='学会'||by.get(5089)?.level!=='6'||by.get(966)?.hanzi!=='站'||by.get(966)?.level!=='3')throw Error('scope warning changed');
  for(const e of draft.items.flatMap(x=>x.examples)){
   const rows=e.referenceIds.map(id=>by.get(id));
   if(prior.has(norm(e.hanzi))||rows.some(w=>!w||!['1','2'].includes(w.level))||norm(rows.map(w=>w.hanzi).join(''))!==norm(e.hanzi)||norm(rows.map(w=>w.pinyin).join(''))!==norm(e.pinyinReference))throw Error('private projection mismatch');
  }
  sourceCheck='PINNED_REFERENCE_PROJECTION_MATCH';
 }
 if(controls!==23)throw Error('unexpected controls');
 console.log(JSON.stringify({...result,controls,sourceCheck,semanticApproval:false}));
} catch {
 console.error('BLOCKED: partial review02 integrity or private reference mismatch; NOT APPROVED');process.exitCode=2;
}
