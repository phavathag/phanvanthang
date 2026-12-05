import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
function validate(d,inputs,source) {
 const req=x=>{if(!x)throw Error("invalid transfer candidate or scope")},keys=(o,k)=>o&&typeof o==="object"&&!Array.isArray(o)&&Object.keys(o).sort().join("|")===k.split(" ").sort().join("|"),txt=s=>typeof s==="string"&&s.trim()===s&&s.length>0,norm=s=>s.normalize("NFC").toLowerCase().replace(/[\p{P}\s]/gu,"");
 const [reverse,s1,s2,...gapBatches]=inputs;
 req(keys(d,"format status scorePolicy source items")&&d.format==="pvt-hsk2-transfer-review-v1"&&d.status==="editorial-candidates-not-imported"&&d.scorePolicy==="none"&&JSON.stringify(d.source)===JSON.stringify(source));
 req(reverse.status==="text-plan-not-approved"&&reverse.items.length===101&&s1.status==="text-scope-not-approved"&&s1.items.length===66&&s2.status==="text-scope-not-approved"&&s2.items.length===75);
 const transfer=reverse.items.filter(x=>x.state==="transfer");req(transfer.length===19&&new Set(transfer.map(x=>x.id)).size===19&&Array.isArray(d.items)&&JSON.stringify(d.items.map(x=>x.id))===JSON.stringify(transfer.map(x=>x.id)));
 const gaps=gapBatches.flatMap(x=>x.items),gapIds=new Set(gaps.map(x=>x.id)),seen=new Set(gaps.flatMap(x=>x.examples.map(e=>norm(e.hanzi))));req(gapIds.size===29&&seen.size===35);
 const actions={"split-rewrite":0,"rewrite-hsk2":0,"hold-indexed-sense":0},refs=new Set(),tokens=new Set();let examples=0,occurrences=0;
 for(const [i,row] of d.items.entries()){
  const t=transfer[i],s=s1.items.find(x=>x.id===row.sourceRef),hold=row.id==="R2-389-54";
  req(keys(row,"id sourceRef page target action evidence plan boundary relatedHsk2 example")&&[row.target,row.evidence,row.plan,row.boundary].every(txt)&&!gapIds.has(row.id)&&row.page===t.page&&t.refs.length===1&&row.sourceRef===t.refs[0]&&s&&s.pdfPages.includes(row.page)&&["split-required","extension-only"].includes(s.disposition));
  req(row.action===(hold?"hold-indexed-sense":s.disposition==="split-required"?"split-rewrite":"rewrite-hsk2"));actions[row.action]++;refs.add(row.sourceRef);
  req(Array.isArray(row.relatedHsk2)&&new Set(row.relatedHsk2).size===row.relatedHsk2.length&&row.relatedHsk2.every(id=>s2.items.some(x=>x.id===id)));
  if(hold){req(row.example===null);continue}
  const e=row.example;req(keys(e,"id hanzi pinyinReference vi referenceIds note")&&e.id===row.id+"-T1"&&[e.hanzi,e.pinyinReference,e.vi,e.note].every(txt)&&/[\u3400-\u9fff]/u.test(e.hanzi)&&!seen.has(norm(e.hanzi))&&Array.isArray(e.referenceIds)&&e.referenceIds.length>=1&&e.referenceIds.length<=12);
  seen.add(norm(e.hanzi));examples++;
  for(const n of e.referenceIds){req(Number.isInteger(n)&&n>=1&&n<=500);tokens.add(n);occurrences++}
 }
 req(refs.size===13&&examples===18&&occurrences===90&&tokens.size===56&&JSON.stringify(actions)==='{"split-rewrite":7,"rewrite-hsk2":11,"hold-indexed-sense":1}');
 return {transferUnits:d.items.length,sourceHsk1Ids:refs.size,actions,examples,referenceOccurrences:occurrences,distinctReferences:tokens.size,remainingUnreviewedTransferUnits:0,status:"NOT IMPORTED / NOT APPROVED"};
}
function negatives(d,inputs,source){
 const clone=x=>JSON.parse(JSON.stringify(x));let count=0;const reject=f=>{let bad=false;try{f()}catch{bad=true}if(!bad)throw Error("invalid control accepted");count++};
 for(const edit of [x=>x.status="approved",x=>x.scorePolicy="scored",x=>x.source.revision="latest",x=>x.items.pop(),x=>x.items[0].id=x.items[1].id,x=>x.items[0].sourceRef="HSK1-G01",x=>x.items[0].page=390,x=>x.items[0].action="rewrite-hsk2",x=>x.items.find(r=>r.id==="R2-389-54").example=clone(x.items[0].example),x=>x.items[0].example=null,x=>x.items[0].example.referenceIds[0]=686,x=>x.items[0].example.officialNumber=174,x=>x.items[0].example.hanzi=inputs[3].items[0].examples[0].hanzi.replace("。","！"),x=>x.items[0].relatedHsk2=["HSK2-G99"],x=>x.items[0].boundary="",x=>x.items[0].example.id=x.items[1].example.id]){
  const x=clone(d);edit(x);reject(()=>validate(x,inputs,source))
 }
 const altered=clone(inputs);altered[0].items.find(r=>r.id===d.items[0].id).state="direct";reject(()=>validate(d,altered,source));
 const s=clone(inputs);s[1].items.find(r=>r.id===d.items[0].sourceRef).pdfPages=[386];reject(()=>validate(d,s,source));return count;
}
const paths=["docs/HSK2_GRAMMAR_REVERSE.json","docs/HSK1_GRAMMAR_SCOPE.json","docs/HSK2_GRAMMAR_SCOPE.json","docs/HSK2_GRAMMAR_GAP_BATCH_01.json","docs/HSK2_GRAMMAR_GAP_BATCH_02.json","docs/HSK2_GRAMMAR_GAP_BATCH_03.json"];
const pins=["d893433038a33d73bbc91aa00240a5e6e0b37756e990b37548019f46d47becbe","63af8abbaabc2f620c618146326e868cf82da3b021e8da5b4b8d1aef0f14d1bd","945278a5f54e674c472a8950ce131d49344b1171172d78e3232e6efd9dfa7abf","7c80ce3970206a00797de577a79cd277ed51d6c0dba4d0b9076adf1b2b0eab3c","1bc6ba038a35ccf697cce4959a0aec4266d761d09bb5b864c467ec4ef610cd85","8e53fc1f696efb3f095287a2fd64bf691601e73c70f5c70e1f220d2d7e455066"];
const source={"revision":"project-pdf-d8b66465","pdfSha256":"d8b6646599bc9a0c9616a4cb06d4b37461f8792f70a3171016d00fcd8eda09ad","hsk1ReferenceSha256":"909a72c19944b6d3bffa1b756d550eddace32e6d0a768b2c8a834afefc5e90b5","hsk2ReferenceSha256":"36a774da43e4e7204938be1ba7a64803733517cfcc9df195adeacffaa8a2d622","vocabSha256":"87af84023a5c1373646483a1e799bc9f35f477049654d86b64a44bb9012bb6d1","cedictSha256":"0bebc525e59022a5992b0c99c70585c75b71620ac0e3c2875fd188a21937872c","gitPins":["d893433038a33d73bbc91aa00240a5e6e0b37756e990b37548019f46d47becbe","63af8abbaabc2f620c618146326e868cf82da3b021e8da5b4b8d1aef0f14d1bd","945278a5f54e674c472a8950ce131d49344b1171172d78e3232e6efd9dfa7abf","7c80ce3970206a00797de577a79cd277ed51d6c0dba4d0b9076adf1b2b0eab3c","1bc6ba038a35ccf697cce4959a0aec4266d761d09bb5b864c467ec4ef610cd85","8e53fc1f696efb3f095287a2fd64bf691601e73c70f5c70e1f220d2d7e455066"]};

const digest=b=>createHash('sha256').update(b).digest('hex');
const blob=b=>createHash('sha256').update('blob '+b.length+'\0').update(b).digest('hex');
const norm=s=>s.normalize('NFC').toLowerCase().replace(/[\p{P}\s]/gu,'');
function* records(o,key){
 if(Array.isArray(o)){for(const x of o)yield* records(x,key)}
 else if(o&&typeof o==='object'){if(typeof o[key]==='string')yield o;for(const v of Object.values(o))yield* records(v,key)}
}
try {
 const read=p=>readFileSync(new URL('../'+p,import.meta.url));
 const bytes=paths.map(read);if(bytes.some((b,i)=>blob(b)!==pins[i]))throw Error('stale source pin');
 const inputs=bytes.map(b=>JSON.parse(b.toString('utf8'))),draft=JSON.parse(read('docs/HSK2_GRAMMAR_TRANSFER_REVIEW.json').toString('utf8'));
 const result=validate(draft,inputs,source),controls=negatives(draft,inputs,source),args=process.argv.slice(2);let sourceCheck='NOT_RUN';
 if(args.length){
  if(args.length!==4||args[0]!=='--references')throw Error('unknown arguments');
  const privateBytes=args.slice(1).map(p=>readFileSync(p)),expected=[source.hsk1ReferenceSha256,source.hsk2ReferenceSha256,source.vocabSha256];
  if(privateBytes.some((b,i)=>digest(b)!==expected[i]))throw Error('stale private reference');
  const [s1,s2,vocab]=privateBytes.map(b=>JSON.parse(b.toString('utf8')));
  const src1=[...records(s1,'id')].filter(x=>/^HSK1-G\d{2}$/.test(x.id));
  if(src1.length!==66||new Set(src1.map(x=>x.id)).size!==66||draft.items.some(x=>!src1.some(r=>r.id===x.sourceRef)))throw Error('missing source entry');
  const prior=new Set([s1,s2].flatMap(d=>[...records(d,'hanzi')].map(r=>norm(r.hanzi))));
  const words=vocab.words,by=new Map(words.map(w=>[w.id,w]));if(by.size!==words.length)throw Error('duplicate reference');
  for(const x of draft.items.filter(x=>x.example)){
   const e=x.example,rows=e.referenceIds.map(id=>by.get(id));
   if(prior.has(norm(e.hanzi))||rows.some(w=>!w||!['1','2'].includes(w.level))||norm(rows.map(w=>w.hanzi).join(''))!==norm(e.hanzi)||norm(rows.map(w=>w.pinyin).join(''))!==norm(e.pinyinReference))throw Error('private projection mismatch');
  }
  sourceCheck='PINNED_REFERENCE_PROJECTION_MATCH';
 }
 if(controls!==18)throw Error('unexpected controls');
 console.log(JSON.stringify({...result,controls,sourceCheck,semanticApproval:false}));
} catch {
 console.error('BLOCKED: transfer review integrity or private reference mismatch; NOT APPROVED');
 process.exitCode=2;
}
