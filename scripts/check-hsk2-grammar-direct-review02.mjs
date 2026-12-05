import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
function validate(d,inputs,source){
 const req=(x,msg)=>{if(!x)throw Error(msg||"invalid cumulative review")},keys=(o,k)=>o&&typeof o==="object"&&!Array.isArray(o)&&Object.keys(o).sort().join("|")===k.split(" ").sort().join("|"),txt=s=>typeof s==="string"&&s.trim()===s&&s.length>0,norm=s=>s.normalize("NFC").toLowerCase().replace(/[\p{P}\s]/gu,"");
 const [reverse,s1,s2,b1,b2,b3,transfer,p1,p2,d1]=inputs;
 req(keys(d,"format status scorePolicy source items")&&d.format==="pvt-hsk2-direct-review-v1"&&d.status==="editorial-candidates-not-imported"&&d.scorePolicy==="none"&&JSON.stringify(d.source)===JSON.stringify(source),"new status/pin");
 req(reverse.status==="text-plan-not-approved"&&reverse.items.length===101&&new Set(reverse.items.map(x=>x.id)).size===101&&s1.items.length===66&&s2.items.length===75);
 const selected=reverse.items.filter(x=>x.state==="direct"&&x.page!==389);
 req(selected.length===7&&Array.isArray(d.items)&&JSON.stringify(d.items.map(x=>x.id))===JSON.stringify(selected.map(x=>x.id)));
 const counts=[3,2,2,2,4,3,2],linked=new Set();
 for(const [i,x] of d.items.entries()){
  const r=selected[i];
  req(keys(x,"id page refs target action evidence plan boundary examples")&&[x.target,x.evidence,x.plan,x.boundary].every(txt)&&x.page===r.page&&JSON.stringify(x.refs)===JSON.stringify(r.refs)&&x.action==="candidate"&&Array.isArray(x.examples)&&x.examples.length===counts[i]);
  req(x.refs.every(id=>s2.items.some(y=>y.id===id&&y.pdfPages.includes(x.page))));x.refs.forEach(id=>linked.add(id));
  for(const [j,e] of x.examples.entries()){
   req(keys(e,"id hanzi pinyinReference vi referenceIds note")&&e.id===x.id+"-D"+(j+1)&&[e.hanzi,e.pinyinReference,e.vi,e.note].every(txt)&&/[\u3400-\u9fff]/u.test(e.hanzi)&&Array.isArray(e.referenceIds)&&e.referenceIds.length>0&&e.referenceIds.length<=12);
   if(x.id==="R2-391-09")req(e.referenceIds.includes(351)&&!e.referenceIds.includes(347));
   if(x.id==="R2-390-18")req(e.referenceIds.includes(332));
   if(x.id==="R2-390-26")req(e.referenceIds.includes(490));
  }
 }
 req(linked.size===8);
 req(p1.lexicalConflict?.referenceId===554&&p1.lexicalConflict.referenceLevel===3&&p1.lexicalConflict.policy==="recognition-only-if-reviewed"&&p1.lexicalConflict.scorePolicy==="none");
 const groups=[[b1,"gap",10],[b2,"gap",10],[b3,"gap",9],[transfer,"transfer",19],[p1,"partial",16],[p2,"partial",16],[d1,"direct",14],[d,"direct",7]],ids=new Set(),eids=new Set(),seen=new Set(),holds=[],synthesis=[],countsByState={gap:0,transfer:0,partial:0,direct:0};let tokens=0,exception=0,checks=0,unitsWithExamples=0;
 for(const [batch,state,n] of groups){
  req(batch.scorePolicy==="none"&&batch.status===(state==="gap"?"ai-authored-draft-not-imported":"editorial-candidates-not-imported")&&batch.items.length===n);
  for(const x of batch.items){
   const r=reverse.items.find(y=>y.id===x.id);req(r&&r.state===state&&!ids.has(x.id));ids.add(x.id);countsByState[state]++;
   req((x.grammarPage??x.page)===r.page);
   if(state==="gap"){req(r.refs.length===0&&x.grammarLevel===2&&x.mode===(x.id==="R2-389-15"?"recognition-only":"formative-only")&&x.selfCheck);checks++}
   else if(state==="transfer")req(JSON.stringify([x.sourceRef])===JSON.stringify(r.refs));
   else req(JSON.stringify(x.refs)===JSON.stringify(r.refs));
   const es=state==="transfer"?(x.example?[x.example]:[]):x.examples;
   req(Array.isArray(es));
   if(String(x.action).startsWith("hold-")){req(es.length===0);holds.push(x.id)}
   else if(x.action==="synthesis-only"){req(es.length===0);synthesis.push(x.id)}
   else{req(es.length>0);unitsWithExamples++}
   for(const e of es){
    req(txt(e.id)&&txt(e.hanzi)&&txt(e.pinyinReference)&&txt(e.vi)&&!eids.has(e.id)&&!seen.has(norm(e.hanzi))&&Array.isArray(e.referenceIds)&&e.referenceIds.length>0);
    eids.add(e.id);seen.add(norm(e.hanzi));
    for(const n of e.referenceIds){req(Number.isInteger(n)&&n>=1&&(n<=500||x.id==="R2-389-15"&&x.mode==="recognition-only"&&n===663));tokens++;if(n===663)exception++}
   }
  }
 }
 req(ids.size===101&&reverse.items.every(x=>ids.has(x.id))&&JSON.stringify(countsByState)==='{"gap":29,"transfer":19,"partial":32,"direct":21}');
 req(JSON.stringify(holds.sort())===JSON.stringify(["R2-389-13","R2-389-24","R2-389-31","R2-389-32","R2-389-34","R2-389-53","R2-389-54"])&&synthesis.length===1&&synthesis[0]==="R2-389-57");
 const derived=d1.items.find(x=>x.id==="R2-389-13");req(derived?.action==="hold-derived-form-review"&&derived.derivedForm?.surfaceReadingStatus==="NOT_VERIFIED");
 req(unitsWithExamples===93&&eids.size===124&&seen.size===124&&tokens===659&&exception===1&&checks===29);
 const examples=d.items.flatMap(x=>x.examples),refs=examples.flatMap(e=>e.referenceIds);
 req(examples.length===18&&refs.length===112&&new Set(refs).size===70);
 return {newDirectUnits:d.items.length,linkedSourceIds:linked.size,newExamples:examples.length,newReferenceOccurrences:refs.length,newDistinctReferences:new Set(refs).size,editorialUnits:ids.size,countsByState,unitsWithExamples,holds, synthesis,examples:seen.size,referenceOccurrences:tokens,recognitionExceptionOccurrences:exception,unscoredChecks:checks,approvedUnits:0,status:"NOT IMPORTED / NOT APPROVED"};
}
function negatives(d,inputs,source){
 const clone=x=>JSON.parse(JSON.stringify(x));let count=0;const reject=f=>{let bad=false;try{f()}catch{bad=true}if(!bad)throw Error("invalid control accepted");count++};
 for(const edit of [x=>x.status="approved",x=>x.scorePolicy="scored",x=>x.source.revision="latest",x=>x.items.pop(),x=>x.items[0].id=x.items[1].id,x=>x.items[0].refs=["HSK2-G99"],x=>x.items[0].examples.pop(),x=>x.items[0].examples[0].referenceIds[0]=624,x=>x.items[0].examples[0].officialNumber=106,x=>x.items[0].examples[0].hanzi=inputs[3].items[0].examples[0].hanzi,x=>x.items[0].examples[0].id=x.items[1].examples[0].id,x=>x.items[0].boundary="",x=>x.items[6].examples[0].referenceIds[2]=347,x=>x.items[2].examples[0].referenceIds[3]=108]){const x=clone(d);edit(x);reject(()=>validate(x,inputs,source))}
 for(const edit of [a=>a[0].items.find(x=>x.id===d.items[0].id).state="partial",a=>a[7].lexicalConflict.policy="mandatory",a=>a[3].items.find(x=>x.id==="R2-389-15").mode="formative-only",a=>a[9].items.find(x=>x.id==="R2-389-13").derivedForm.surfaceReadingStatus="VERIFIED",a=>a[6].items.find(x=>x.id==="R2-389-54").example=clone(d.items[0].examples[0]),a=>a[8].items[0].examples[0].hanzi=d.items[0].examples[0].hanzi+"！"]){const a=clone(inputs);edit(a);reject(()=>validate(d,a,source))}
 return count;
}
const paths=["docs/HSK2_GRAMMAR_REVERSE.json","docs/HSK1_GRAMMAR_SCOPE.json","docs/HSK2_GRAMMAR_SCOPE.json","docs/HSK2_GRAMMAR_GAP_BATCH_01.json","docs/HSK2_GRAMMAR_GAP_BATCH_02.json","docs/HSK2_GRAMMAR_GAP_BATCH_03.json","docs/HSK2_GRAMMAR_TRANSFER_REVIEW.json","docs/HSK2_GRAMMAR_PARTIAL_REVIEW_01.json","docs/HSK2_GRAMMAR_PARTIAL_REVIEW_02.json","docs/HSK2_GRAMMAR_DIRECT_REVIEW_01.json"];
const pins=["d893433038a33d73bbc91aa00240a5e6e0b37756e990b37548019f46d47becbe","63af8abbaabc2f620c618146326e868cf82da3b021e8da5b4b8d1aef0f14d1bd","945278a5f54e674c472a8950ce131d49344b1171172d78e3232e6efd9dfa7abf","7c80ce3970206a00797de577a79cd277ed51d6c0dba4d0b9076adf1b2b0eab3c","1bc6ba038a35ccf697cce4959a0aec4266d761d09bb5b864c467ec4ef610cd85","8e53fc1f696efb3f095287a2fd64bf691601e73c70f5c70e1f220d2d7e455066","3001d68d5800841d7b64dfea646117173481c9460d64b74ad32cb4e0c0140578","7f734afc8304ecd10bb308f477f150c2508a753144636976b10fe2082441151a","9c0a801fe2aca2e1e07d161915dff16904b844065f4fc99c6e8bfbcd46147aa3","fe9887d55594c55c1279a2c69fb66673c001a5452307ca265826cd9b3a87662f"];
const source={"revision":"project-pdf-d8b66465","pdfSha256":"d8b6646599bc9a0c9616a4cb06d4b37461f8792f70a3171016d00fcd8eda09ad","hsk1ReferenceSha256":"909a72c19944b6d3bffa1b756d550eddace32e6d0a768b2c8a834afefc5e90b5","hsk2ReferenceSha256":"36a774da43e4e7204938be1ba7a64803733517cfcc9df195adeacffaa8a2d622","vocabSha256":"87af84023a5c1373646483a1e799bc9f35f477049654d86b64a44bb9012bb6d1","cedictSha256":"0bebc525e59022a5992b0c99c70585c75b71620ac0e3c2875fd188a21937872c","gitPins":["d893433038a33d73bbc91aa00240a5e6e0b37756e990b37548019f46d47becbe","63af8abbaabc2f620c618146326e868cf82da3b021e8da5b4b8d1aef0f14d1bd","945278a5f54e674c472a8950ce131d49344b1171172d78e3232e6efd9dfa7abf","7c80ce3970206a00797de577a79cd277ed51d6c0dba4d0b9076adf1b2b0eab3c","1bc6ba038a35ccf697cce4959a0aec4266d761d09bb5b864c467ec4ef610cd85","8e53fc1f696efb3f095287a2fd64bf691601e73c70f5c70e1f220d2d7e455066","3001d68d5800841d7b64dfea646117173481c9460d64b74ad32cb4e0c0140578","7f734afc8304ecd10bb308f477f150c2508a753144636976b10fe2082441151a","9c0a801fe2aca2e1e07d161915dff16904b844065f4fc99c6e8bfbcd46147aa3","fe9887d55594c55c1279a2c69fb66673c001a5452307ca265826cd9b3a87662f"]};

const digest=b=>createHash('sha256').update(b).digest('hex');
const blob=b=>createHash('sha256').update('blob '+b.length+'\0').update(b).digest('hex');
const norm=s=>s.normalize('NFC').toLowerCase().replace(/[\p{P}\s]/gu,'');
function* records(o,key){
 if(Array.isArray(o)){for(const x of o)yield* records(x,key)}
 else if(o&&typeof o==='object'){if(typeof o[key]==='string')yield o;for(const v of Object.values(o))yield* records(v,key)}
}
try{
 const read=p=>readFileSync(new URL('../'+p,import.meta.url)),bytes=paths.map(read);
 if(bytes.some((b,i)=>blob(b)!==pins[i]))throw Error('stale source pin');
 const inputs=bytes.map(b=>JSON.parse(b.toString('utf8'))),draft=JSON.parse(read('docs/HSK2_GRAMMAR_DIRECT_REVIEW_02.json').toString('utf8'));
 const result=validate(draft,inputs,source),controls=negatives(draft,inputs,source),args=process.argv.slice(2);let sourceCheck='NOT_RUN';
 if(args.length){
  if(args.length!==4||args[0]!=='--references')throw Error('unknown arguments');
  const privateBytes=args.slice(1).map(p=>readFileSync(p)),expected=[source.hsk1ReferenceSha256,source.hsk2ReferenceSha256,source.vocabSha256];
  if(privateBytes.some((b,i)=>digest(b)!==expected[i]))throw Error('stale private reference');
  const [s1,s2,vocab]=privateBytes.map(b=>JSON.parse(b.toString('utf8')));
  const rows=[...records(s2,'id')].filter(x=>/^HSK2-G\d{2}$/.test(x.id)),sourceIds=new Set(rows.map(x=>x.id));
  if(rows.length!==75||sourceIds.size!==75||draft.items.some(x=>x.refs.some(id=>!sourceIds.has(id))))throw Error('missing source entry');
  const prior=new Set([s1,s2].flatMap(d=>[...records(d,'hanzi')].map(r=>norm(r.hanzi))));
  const words=vocab.words,by=new Map(words.map(w=>[w.id,w]));if(by.size!==words.length)throw Error('duplicate reference');
  if(by.get(624)?.hanzi!=='放'||by.get(624)?.level!=='3'||words.some(w=>w.hanzi==='杯'))throw Error('lexical warning changed');
  for(const e of draft.items.flatMap(x=>x.examples)){
   const rs=e.referenceIds.map(id=>by.get(id));
   if(prior.has(norm(e.hanzi))||rs.some(w=>!w||!['1','2'].includes(w.level))||norm(rs.map(w=>w.hanzi).join(''))!==norm(e.hanzi)||norm(rs.map(w=>w.pinyin).join(''))!==norm(e.pinyinReference))throw Error('private projection mismatch');
  }
  sourceCheck='PINNED_NEW_EXAMPLE_PROJECTION_MATCH';
 }
 if(controls!==20)throw Error('unexpected controls');
 console.log(JSON.stringify({...result,controls,sourceCheck,semanticApproval:false}));
}catch{
 console.error('BLOCKED: cumulative inventory or private reference mismatch; NOT APPROVED');process.exitCode=2;
}
