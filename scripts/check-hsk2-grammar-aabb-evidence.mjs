import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
const files=[["HSK2_GRAMMAR_REVERSE","d893433038a33d73bbc91aa00240a5e6e0b37756e990b37548019f46d47becbe","reverse"],["HSK2_GRAMMAR_GAP_BATCH_01","7c80ce3970206a00797de577a79cd277ed51d6c0dba4d0b9076adf1b2b0eab3c","gap"],["HSK2_GRAMMAR_GAP_BATCH_02","1bc6ba038a35ccf697cce4959a0aec4266d761d09bb5b864c467ec4ef610cd85","gap"],["HSK2_GRAMMAR_GAP_BATCH_03","8e53fc1f696efb3f095287a2fd64bf691601e73c70f5c70e1f220d2d7e455066","gap"],["HSK2_GRAMMAR_TRANSFER_REVIEW","3001d68d5800841d7b64dfea646117173481c9460d64b74ad32cb4e0c0140578","transfer"],["HSK2_GRAMMAR_PARTIAL_REVIEW_01","7f734afc8304ecd10bb308f477f150c2508a753144636976b10fe2082441151a","partial"],["HSK2_GRAMMAR_PARTIAL_REVIEW_02","9c0a801fe2aca2e1e07d161915dff16904b844065f4fc99c6e8bfbcd46147aa3","partial"],["HSK2_GRAMMAR_DIRECT_REVIEW_01","fe9887d55594c55c1279a2c69fb66673c001a5452307ca265826cd9b3a87662f","direct"],["HSK2_GRAMMAR_DIRECT_REVIEW_02","670922ba7db6f2202c9847987ce758cdc49bb9a1aea17ea16da5b16764259071","direct"]];
const source={"revision":"project-pdf-d8b66465","pdfPage":389,"printedPage":386,"pdfSha256":"d8b6646599bc9a0c9616a4cb06d4b37461f8792f70a3171016d00fcd8eda09ad","hsk1ReferenceSha256":"909a72c19944b6d3bffa1b756d550eddace32e6d0a768b2c8a834afefc5e90b5","hsk2ReferenceSha256":"36a774da43e4e7204938be1ba7a64803733517cfcc9df195adeacffaa8a2d622","vocabSha256":"87af84023a5c1373646483a1e799bc9f35f477049654d86b64a44bb9012bb6d1","cedictSha256":"0bebc525e59022a5992b0c99c70585c75b71620ac0e3c2875fd188a21937872c","gitPins":["d893433038a33d73bbc91aa00240a5e6e0b37756e990b37548019f46d47becbe","7c80ce3970206a00797de577a79cd277ed51d6c0dba4d0b9076adf1b2b0eab3c","1bc6ba038a35ccf697cce4959a0aec4266d761d09bb5b864c467ec4ef610cd85","8e53fc1f696efb3f095287a2fd64bf691601e73c70f5c70e1f220d2d7e455066","3001d68d5800841d7b64dfea646117173481c9460d64b74ad32cb4e0c0140578","7f734afc8304ecd10bb308f477f150c2508a753144636976b10fe2082441151a","9c0a801fe2aca2e1e07d161915dff16904b844065f4fc99c6e8bfbcd46147aa3","fe9887d55594c55c1279a2c69fb66673c001a5452307ca265826cd9b3a87662f","670922ba7db6f2202c9847987ce758cdc49bb9a1aea17ea16da5b16764259071"]};
function validate(d,inputs,source){
 const req=(v,m)=>{if(!v)throw Error(m)},eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b),keys=(x,k)=>x&&typeof x==="object"&&!Array.isArray(x)&&Object.keys(x).sort().join("|")===k.split(" ").sort().join("|"),norm=s=>s.normalize("NFC").toLowerCase().replace(/[\p{P}\s]/gu,"");
 req(keys(d,"format status scorePolicy source id sourceRef historicalDisposition reviewDisposition approved form evidence examples pending")&&d.format==="pvt-hsk2-derived-form-evidence-v1"&&d.status==="evidence-candidate-not-imported"&&d.scorePolicy==="none"&&d.approved===false&&eq(d.source,source),"status/pin");
 req(d.id==="R2-389-13"&&d.sourceRef==="HSK2-G05"&&d.historicalDisposition==="hold-derived-form-review"&&d.reviewDisposition==="reading-evidence-found-independent-review-pending","historical state");
 const r=inputs[0].items.find(x=>x.id===d.id),old=inputs[7].items.find(x=>x.id===d.id);
 req(inputs[0].status==="text-plan-not-approved"&&r?.state==="direct"&&r.page===389&&eq(r.refs,[d.sourceRef])&&old?.action===d.historicalDisposition&&old.examples.length===0&&old.derivedForm?.surfaceReadingStatus==="NOT_VERIFIED","historical hold");
 const f=d.form,ab=[...f.baseHanzi];
 req(keys(f,"pattern baseReferenceId baseLevel baseHanzi basePinyin surfaceHanzi surfaceLexicalId candidateOrthography attestedReadings pronunciationPolicy excludedBaseReferenceIds")&&f.pattern==="AABB"&&f.baseReferenceId===57&&f.baseLevel==="1"&&f.baseHanzi==="高兴"&&f.basePinyin==="gāoxìng"&&f.surfaceLexicalId===null,"base/derived identity");
 req(ab.length===2&&f.surfaceHanzi===ab[0]+ab[0]+ab[1]+ab[1]&&f.surfaceHanzi===old.derivedForm.surfaceHanzi&&f.candidateOrthography==="gāogāoxìngxìng"&&f.pronunciationPolicy==="keep-variants-not-audio-verified-no-mandatory-neutral-tone"&&eq(f.excludedBaseReferenceIds,[636]),"surface policy");
 req(eq(f.attestedReadings,[{syllables:["gāo","gāo","xìng","xìng"],sourceKeys:["cedict-122357","xinhua-2002"]},{syllables:["gāo","gao","xìng","xìng"],sourceKeys:["moe-tw-68830"]}]),"readings");
 req(d.evidence.length===7&&eq(d.evidence.map(x=>x.key),["project-pdf","private-grammar","cedict-122357","xinhua-2002","moe-tw-68830","gbt-2012","gbt-status"])&&d.evidence.every(x=>typeof x.locator==="string"&&x.locator.length>0&&typeof x.finding==="string"&&x.finding.length>0)&&d.evidence[3].url==="https://pinyin.info/readings/xinhua_pinxie_cidian/b05_adjectives.html"&&d.evidence[4].url==="https://dict.revised.moe.edu.tw/dictView.jsp?ID=68830&la=0&powerMode=0"&&d.evidence[5].url==="https://www.htu.edu.cn/yw/2018/1008/c14252a129573/page.htm"&&d.evidence[6].url==="https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=5645BD8DB9D8D73053AD3A2397E15E74","evidence keys");
 req(Array.isArray(d.pending)&&d.pending.length===4&&d.pending.every(x=>typeof x==="string"&&x.length>0),"remaining gates");
 const prior=new Set(),priorIds=new Set(),historicalIds=new Set();
 for(const [i,b] of inputs.entries())if(i){for(const x of b.items){req(!historicalIds.has(x.id),"duplicate historical unit");historicalIds.add(x.id);const es=i===4?(x.example?[x.example]:[]):x.examples;for(const e of es){req(!prior.has(norm(e.hanzi))&&!priorIds.has(e.id),"prior example duplication");prior.add(norm(e.hanzi));priorIds.add(e.id)}}}
 req(prior.size===124&&historicalIds.size===101&&inputs[0].items.every(x=>historicalIds.has(x.id)),"prior inventory");
 const vocabulary={68:["孩子","háizi"],333:["地","de"],167:["去","qù"],250:["学校","xuéxiào"],108:["了","le"],26:["大家","dàjiā"],41:["都","dōu"],30:["的","de"]};
 const expected=[[68,"D",333,167,250,108],[26,41,"D",30]];
 let lexical=0,derived=0;
 req(Array.isArray(d.examples)&&d.examples.length===2,"examples");
 for(const [i,e] of d.examples.entries()){
  req(keys(e,"id hanzi pinyinCandidate vi use tokens")&&e.id===d.id+"-M"+(i+1)&&typeof e.vi==="string"&&e.vi.trim()&&e.use===["adverbial with 地","descriptive predicate with 的"][i]&&!priorIds.has(e.id)&&!prior.has(norm(e.hanzi)),"example identity");
  req(Array.isArray(e.tokens)&&e.tokens.length===expected[i].length,"token count");
  const projection=e.tokens.map((t,j)=>{if(t.kind==="derived"){req(keys(t,"kind baseReferenceId pattern")&&t.baseReferenceId===57&&t.pattern==="AABB"&&expected[i][j]==="D","derived token");derived++;return [f.surfaceHanzi,f.candidateOrthography]}req(keys(t,"kind referenceId")&&t.kind==="lexical"&&t.referenceId===expected[i][j]&&Object.hasOwn(vocabulary,t.referenceId),"lexical token");lexical++;return vocabulary[t.referenceId]});
  req(norm(projection.map(x=>x[0]).join(""))===norm(e.hanzi)&&norm(projection.map(x=>x[1]).join(""))===norm(e.pinyinCandidate),"projection");prior.add(norm(e.hanzi));priorIds.add(e.id);
 }
 req(lexical===8&&derived===2&&prior.size===126,"new counts");
 return {historicalUnits:101,historicalExamples:124,additionalEvidenceExamples:2,lexicalOccurrences:lexical,derivedOccurrences:derived,historicalHoldRetained:true,approved:false};
}
function negatives(d,inputs,source){
 const clone=x=>JSON.parse(JSON.stringify(x));let n=0;
 function reject(a,b){let bad=false;try{validate(a,b,source)}catch{bad=true}if(!bad)throw Error("invalid control accepted");n++}
 for(const edit of [x=>x.approved=true,x=>x.scorePolicy="scored",x=>x.status="published",x=>x.historicalDisposition="candidate",x=>x.source.pdfPage=390,x=>x.form.surfaceLexicalId=57,x=>x.form.surfaceHanzi="高兴高兴",x=>x.form.baseReferenceId=636,x=>x.form.attestedReadings.shift(),x=>x.form.pronunciationPolicy="second-neutral-mandatory",x=>x.examples[0].tokens[1]={kind:"lexical",referenceId:57},x=>x.examples[0].tokens[1].referenceId=57,x=>x.examples[0].tokens[2].referenceId=589,x=>x.examples[0].pinyinCandidate="Háizi gāoxìnggāoxìng de qù xuéxiào le.",x=>x.examples[1].hanzi=x.examples[0].hanzi,x=>x.examples[1].id=x.examples[0].id,x=>x.evidence.pop(),x=>x.pending.pop()]){const a=clone(d);edit(a);reject(a,inputs)}
 for(const edit of [a=>a[7].items.find(x=>x.id===d.id).derivedForm.surfaceReadingStatus="VERIFIED",a=>a[0].items.find(x=>x.id===d.id).state="partial",a=>a[1].items[0].examples[0].hanzi=d.examples[0].hanzi]){const b=clone(inputs);edit(b);reject(d,b)}
 return n;
}
const norm=s=>s.normalize("NFC").toLowerCase().replace(/[\p{P}\s]/gu,"");
function* records(o,key){if(Array.isArray(o)){for(const v of o)yield* records(v,key)}else if(o&&typeof o==="object"){if(typeof o[key]==="string")yield o;for(const v of Object.values(o))yield* records(v,key)}}
try {
 const digest=b=>createHash("sha256").update(b).digest("hex"),read=p=>readFileSync(new URL("../"+p,import.meta.url));
 const inputs=files.map(([name,pin])=>{const b=read("docs/"+name+".json");if(createHash("sha256").update("blob "+b.length+"\0").update(b).digest("hex")!==pin)throw Error("source pin mismatch");return JSON.parse(b.toString("utf8"))});
 const d=JSON.parse(read("docs/HSK2_GRAMMAR_AABB_EVIDENCE.json").toString("utf8")),result=validate(d,inputs,source),controls=negatives(d,inputs,source);if(controls!==21)throw Error("unexpected control count");
 const args=process.argv.slice(2);let privateCheck="NOT_RUN";
 if(args.length){
  if(args.length!==6||args[0]!=="--references")throw Error("unknown arguments");
  const bytes=args.slice(1).map(p=>readFileSync(p)),pins=[source.pdfSha256,source.hsk1ReferenceSha256,source.hsk2ReferenceSha256,source.vocabSha256,source.cedictSha256];if(bytes.some((b,i)=>digest(b)!==pins[i]))throw Error("private source mismatch");
  const [s1,s2,vocab]=bytes.slice(1,4).map(b=>JSON.parse(b.toString("utf8"))),words=vocab.words,by=new Map(words.map(x=>[x.id,x]));
  if(by.size!==words.length||by.get(57)?.hanzi!=="高兴"||by.get(57)?.pinyin!=="gāoxìng"||by.get(57)?.level!=="1"||by.get(636)?.hanzi!=="干净"||by.get(636)?.level!=="3"||words.some(x=>x.hanzi==="高高兴兴")||by.get(333)?.pinyin!=="de"||by.get(333)?.level!=="2")throw Error("private lexical boundary");
  const g=[...records(s2,"id")].find(x=>x.id==="HSK2-G05");if(!g?.formula?.includes("高高兴兴")||!g.formula.includes("干干净净"))throw Error("missing grammar link");
  const lines=bytes[4].toString("utf8").split(/\r?\n/);if(!lines[122356]?.startsWith("高高興興 高高兴兴 [gao1 gao1 xing4 xing4]")||!lines[122261]?.startsWith("高興 高兴 [gao1 xing4]"))throw Error("CEDICT reading changed");
  const prior=new Set([s1,s2].flatMap(x=>[...records(x,"hanzi")].map(r=>norm(r.hanzi))));
  for(const e of d.examples){const rows=e.tokens.map(t=>t.kind==="derived"?{hanzi:d.form.surfaceHanzi,pinyin:d.form.candidateOrthography,level:"derived"}:by.get(t.referenceId));if(prior.has(norm(e.hanzi))||rows.some(x=>!x||!["1","2","derived"].includes(x.level))||norm(rows.map(x=>x.hanzi).join(""))!==norm(e.hanzi)||norm(rows.map(x=>x.pinyin).join(""))!==norm(e.pinyinCandidate))throw Error("private projection mismatch");}
  privateCheck="PINNED_BYTES_AND_TWO_EXAMPLE_PROJECTIONS_MATCH";
 }
 console.log(JSON.stringify({...result,controls,privateCheck,semanticApproval:false,status:"NOT IMPORTED / NOT APPROVED"}));
}catch(e){console.error("BLOCKED: "+e.message);process.exitCode=2;}
