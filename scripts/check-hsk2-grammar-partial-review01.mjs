import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
function validate(d,inputs,source,conflict){
 const req=x=>{if(!x)throw Error("invalid partial review")},keys=(o,k)=>o&&typeof o==="object"&&!Array.isArray(o)&&Object.keys(o).sort().join("|")===k.split(" ").sort().join("|"),txt=s=>typeof s==="string"&&s.trim()===s&&s.length>0,norm=s=>s.normalize("NFC").toLowerCase().replace(/[\p{P}\s]/gu,"");
 const [reverse,s1,s2,...rest]=inputs,gapBatches=rest.slice(0,3),transfer=rest[3];
 req(keys(d,"format status scorePolicy source lexicalConflict items")&&d.format==="pvt-hsk2-partial-review-v1"&&d.status==="editorial-candidates-not-imported"&&d.scorePolicy==="none"&&JSON.stringify(d.source)===JSON.stringify(source)&&JSON.stringify(d.lexicalConflict)===JSON.stringify(conflict));
 req(reverse.status==="text-plan-not-approved"&&reverse.items.length===101&&s1.status==="text-scope-not-approved"&&s1.items.length===66&&s2.status==="text-scope-not-approved"&&s2.items.length===75);
 const partial=reverse.items.filter(x=>x.state==="partial"),selected=partial.filter(x=>x.page===389);
 req(partial.length===32&&selected.length===16&&new Set(selected.map(x=>x.id)).size===16&&Array.isArray(d.items)&&JSON.stringify(d.items.map(x=>x.id))===JSON.stringify(selected.map(x=>x.id)));
 const gaps=gapBatches.flatMap(b=>b.items),oldIds=new Set([...gaps,...transfer.items].map(x=>x.id)),seen=new Set([...gaps.flatMap(x=>x.examples),...transfer.items.filter(x=>x.example).map(x=>x.example)].map(e=>norm(e.hanzi)));
 req(oldIds.size===48&&seen.size===53&&transfer.status==="editorial-candidates-not-imported"&&transfer.scorePolicy==="none");
 const holds=new Set(["R2-389-24","R2-389-31","R2-389-32","R2-389-34","R2-389-53"]),actions={"candidate":0,"hold-indexed-sense":0,"synthesis-only":0},sourceRefs=new Set(),tokens=new Set();let examples=0,occurrences=0;
 for(const [i,x] of d.items.entries()){
  const p=selected[i];req(keys(x,"id page refs target action evidence plan boundary examples")&&[x.target,x.evidence,x.plan,x.boundary].every(txt)&&x.page===p.page&&JSON.stringify(x.refs)===JSON.stringify(p.refs)&&!oldIds.has(x.id));
  req(x.refs.length>0&&x.refs.some(id=>id.startsWith("HSK2-"))&&x.refs.every(id=>[...s1.items,...s2.items].some(y=>y.id===id)));
  x.refs.forEach(id=>sourceRefs.add(id));
  const action=holds.has(x.id)?"hold-indexed-sense":x.id==="R2-389-57"?"synthesis-only":"candidate";
  req(x.action===action&&Array.isArray(x.examples)&&x.examples.length===(action==="candidate"?["R2-389-09","R2-389-17"].includes(x.id)?2:1:0));actions[action]++;
  for(const [j,e] of x.examples.entries()){
   req(keys(e,"id hanzi pinyinReference vi referenceIds note")&&e.id===x.id+"-P"+(j+1)&&[e.hanzi,e.pinyinReference,e.vi,e.note].every(txt)&&/[\u3400-\u9fff]/u.test(e.hanzi)&&!seen.has(norm(e.hanzi))&&Array.isArray(e.referenceIds)&&e.referenceIds.length>0&&e.referenceIds.length<=12);
   seen.add(norm(e.hanzi));examples++;for(const n of e.referenceIds){req(Number.isInteger(n)&&n>=1&&n<=500);tokens.add(n);occurrences++}
  }
 }
 req(examples===12&&occurrences===65&&tokens.size===51&&JSON.stringify(actions)==='{"candidate":10,"hold-indexed-sense":5,"synthesis-only":1}'&&seen.size===65);
 return {partialUnitsReviewed:d.items.length,remainingPartialUnits:partial.length-d.items.length,actions,sourceIds:sourceRefs.size,examples,referenceOccurrences:occurrences,distinctReferences:tokens.size,priorEditorialUnits:oldIds.size,combinedEditorialUnits:oldIds.size+d.items.length,remainingDirectUnits:reverse.items.filter(x=>x.state==="direct").length,status:"NOT IMPORTED / NOT APPROVED"};
}
function negatives(d,inputs,source,conflict){
 const clone=x=>JSON.parse(JSON.stringify(x));let count=0;const reject=f=>{let bad=false;try{f()}catch{bad=true}if(!bad)throw Error("invalid control accepted");count++};
 for(const edit of [
 x=>x.status="approved",x=>x.scorePolicy="scored",x=>x.source.revision="latest",x=>x.lexicalConflict.referenceLevel=2,x=>x.lexicalConflict.policy="mandatory",x=>x.items.pop(),x=>x.items[0].id=x.items[1].id,x=>x.items[0].refs=["HSK2-G01"],x=>x.items[0].page=390,x=>x.items[0].action="hold-indexed-sense",x=>x.items.find(r=>r.id==="R2-389-24").examples=clone(x.items[0].examples),x=>x.items.find(r=>r.id==="R2-389-57").examples=clone(x.items[0].examples),x=>x.items[0].examples[0].referenceIds[0]=554,x=>x.items[0].examples[0].officialNumber=59,x=>x.items[0].examples[0].hanzi=inputs[3].items[0].examples[0].hanzi.replace("。","！"),x=>x.items[0].examples[0].hanzi=inputs[6].items.find(y=>y.example).example.hanzi,x=>x.items[0].boundary="",x=>x.items[0].examples[0].id=x.items[1].examples[0].id
 ]){const x=clone(d);edit(x);reject(()=>validate(x,inputs,source,conflict))}
 const altered=clone(inputs);altered[0].items.find(r=>r.id===d.items[0].id).state="direct";reject(()=>validate(d,altered,source,conflict));const s=clone(inputs);s[2].items=s[2].items.filter(r=>r.id!=="HSK2-G19");reject(()=>validate(d,s,source,conflict));return count;
}
const paths=["docs/HSK2_GRAMMAR_REVERSE.json","docs/HSK1_GRAMMAR_SCOPE.json","docs/HSK2_GRAMMAR_SCOPE.json","docs/HSK2_GRAMMAR_GAP_BATCH_01.json","docs/HSK2_GRAMMAR_GAP_BATCH_02.json","docs/HSK2_GRAMMAR_GAP_BATCH_03.json","docs/HSK2_GRAMMAR_TRANSFER_REVIEW.json"];
const pins=["d893433038a33d73bbc91aa00240a5e6e0b37756e990b37548019f46d47becbe","63af8abbaabc2f620c618146326e868cf82da3b021e8da5b4b8d1aef0f14d1bd","945278a5f54e674c472a8950ce131d49344b1171172d78e3232e6efd9dfa7abf","7c80ce3970206a00797de577a79cd277ed51d6c0dba4d0b9076adf1b2b0eab3c","1bc6ba038a35ccf697cce4959a0aec4266d761d09bb5b864c467ec4ef610cd85","8e53fc1f696efb3f095287a2fd64bf691601e73c70f5c70e1f220d2d7e455066","3001d68d5800841d7b64dfea646117173481c9460d64b74ad32cb4e0c0140578"];
const source={"revision":"project-pdf-d8b66465","pdfSha256":"d8b6646599bc9a0c9616a4cb06d4b37461f8792f70a3171016d00fcd8eda09ad","hsk1ReferenceSha256":"909a72c19944b6d3bffa1b756d550eddace32e6d0a768b2c8a834afefc5e90b5","hsk2ReferenceSha256":"36a774da43e4e7204938be1ba7a64803733517cfcc9df195adeacffaa8a2d622","vocabSha256":"87af84023a5c1373646483a1e799bc9f35f477049654d86b64a44bb9012bb6d1","cedictSha256":"0bebc525e59022a5992b0c99c70585c75b71620ac0e3c2875fd188a21937872c","gitPins":["d893433038a33d73bbc91aa00240a5e6e0b37756e990b37548019f46d47becbe","63af8abbaabc2f620c618146326e868cf82da3b021e8da5b4b8d1aef0f14d1bd","945278a5f54e674c472a8950ce131d49344b1171172d78e3232e6efd9dfa7abf","7c80ce3970206a00797de577a79cd277ed51d6c0dba4d0b9076adf1b2b0eab3c","1bc6ba038a35ccf697cce4959a0aec4266d761d09bb5b864c467ec4ef610cd85","8e53fc1f696efb3f095287a2fd64bf691601e73c70f5c70e1f220d2d7e455066","3001d68d5800841d7b64dfea646117173481c9460d64b74ad32cb4e0c0140578"]};
const conflict={"unit":"R2-389-29","hanzi":"常","referenceId":554,"referenceLevel":3,"projectPdfVocabularyPage":93,"projectPdfOfficialNumber":554,"projectPdfVocabularyLevel":3,"projectPdfGrammarPage":389,"projectPdfGrammarLevel":2,"policy":"recognition-only-if-reviewed","scorePolicy":"none"};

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
 const inputs=bytes.map(b=>JSON.parse(b.toString('utf8'))),draft=JSON.parse(read('docs/HSK2_GRAMMAR_PARTIAL_REVIEW_01.json').toString('utf8'));
 const result=validate(draft,inputs,source,conflict),controls=negatives(draft,inputs,source,conflict),args=process.argv.slice(2);let sourceCheck='NOT_RUN';
 if(args.length){
  if(args.length!==4||args[0]!=='--references')throw Error('unknown arguments');
  const privateBytes=args.slice(1).map(p=>readFileSync(p)),expected=[source.hsk1ReferenceSha256,source.hsk2ReferenceSha256,source.vocabSha256];
  if(privateBytes.some((b,i)=>digest(b)!==expected[i]))throw Error('stale private reference');
  const [s1,s2,vocab]=privateBytes.map(b=>JSON.parse(b.toString('utf8')));
  const sourceRows=[...[...records(s1,'id')].filter(x=>/^HSK1-G\d{2}$/.test(x.id)),...[...records(s2,'id')].filter(x=>/^HSK2-G\d{2}$/.test(x.id))],sourceIds=new Set(sourceRows.map(x=>x.id));
  if(sourceRows.length!==141||sourceIds.size!==141||draft.items.some(x=>x.refs.some(id=>!sourceIds.has(id))))throw Error('source entry missing');
  const prior=new Set([s1,s2].flatMap(d=>[...records(d,'hanzi')].map(r=>norm(r.hanzi))));
  const words=vocab.words,by=new Map(words.map(w=>[w.id,w]));if(by.size!==words.length)throw Error('duplicate reference');
  const c=by.get(conflict.referenceId);
  if(c?.hanzi!==conflict.hanzi||c.level!==String(conflict.referenceLevel)||words.some(w=>w.hanzi==='有时候'))throw Error('lexical conflict changed');
  for(const e of draft.items.flatMap(x=>x.examples)){
   const rows=e.referenceIds.map(id=>by.get(id));
   if(prior.has(norm(e.hanzi))||rows.some(w=>!w||!['1','2'].includes(w.level))||norm(rows.map(w=>w.hanzi).join(''))!==norm(e.hanzi)||norm(rows.map(w=>w.pinyin).join(''))!==norm(e.pinyinReference))throw Error('private projection mismatch');
  }
  sourceCheck='PINNED_REFERENCE_PROJECTION_MATCH';
 }
 if(controls!==20)throw Error('unexpected controls');
 console.log(JSON.stringify({...result,controls,sourceCheck,semanticApproval:false}));
} catch {
 console.error('BLOCKED: partial review integrity or private reference mismatch; NOT APPROVED');process.exitCode=2;
}
