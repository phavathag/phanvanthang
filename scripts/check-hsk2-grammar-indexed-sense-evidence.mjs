import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
const files=[["HSK2_GRAMMAR_REVERSE","d893433038a33d73bbc91aa00240a5e6e0b37756e990b37548019f46d47becbe"],["HSK2_GRAMMAR_GAP_BATCH_01","7c80ce3970206a00797de577a79cd277ed51d6c0dba4d0b9076adf1b2b0eab3c"],["HSK2_GRAMMAR_GAP_BATCH_02","1bc6ba038a35ccf697cce4959a0aec4266d761d09bb5b864c467ec4ef610cd85"],["HSK2_GRAMMAR_GAP_BATCH_03","8e53fc1f696efb3f095287a2fd64bf691601e73c70f5c70e1f220d2d7e455066"],["HSK2_GRAMMAR_TRANSFER_REVIEW","3001d68d5800841d7b64dfea646117173481c9460d64b74ad32cb4e0c0140578"],["HSK2_GRAMMAR_PARTIAL_REVIEW_01","7f734afc8304ecd10bb308f477f150c2508a753144636976b10fe2082441151a"],["HSK2_GRAMMAR_PARTIAL_REVIEW_02","9c0a801fe2aca2e1e07d161915dff16904b844065f4fc99c6e8bfbcd46147aa3"],["HSK2_GRAMMAR_DIRECT_REVIEW_01","fe9887d55594c55c1279a2c69fb66673c001a5452307ca265826cd9b3a87662f"],["HSK2_GRAMMAR_DIRECT_REVIEW_02","670922ba7db6f2202c9847987ce758cdc49bb9a1aea17ea16da5b16764259071"],["HSK2_GRAMMAR_AABB_EVIDENCE","8f7bb937d68547a246582cc1c77d2c57e1cd0e1060d7eb489df2528af902b380"]],source={"revision":"project-pdf-d8b66465","pdfSha256":"d8b6646599bc9a0c9616a4cb06d4b37461f8792f70a3171016d00fcd8eda09ad","hsk1ReferenceSha256":"909a72c19944b6d3bffa1b756d550eddace32e6d0a768b2c8a834afefc5e90b5","hsk2ReferenceSha256":"36a774da43e4e7204938be1ba7a64803733517cfcc9df195adeacffaa8a2d622","vocabSha256":"87af84023a5c1373646483a1e799bc9f35f477049654d86b64a44bb9012bb6d1","cedictSha256":"0bebc525e59022a5992b0c99c70585c75b71620ac0e3c2875fd188a21937872c","gitPins":["d893433038a33d73bbc91aa00240a5e6e0b37756e990b37548019f46d47becbe","7c80ce3970206a00797de577a79cd277ed51d6c0dba4d0b9076adf1b2b0eab3c","1bc6ba038a35ccf697cce4959a0aec4266d761d09bb5b864c467ec4ef610cd85","8e53fc1f696efb3f095287a2fd64bf691601e73c70f5c70e1f220d2d7e455066","3001d68d5800841d7b64dfea646117173481c9460d64b74ad32cb4e0c0140578","7f734afc8304ecd10bb308f477f150c2508a753144636976b10fe2082441151a","9c0a801fe2aca2e1e07d161915dff16904b844065f4fc99c6e8bfbcd46147aa3","fe9887d55594c55c1279a2c69fb66673c001a5452307ca265826cd9b3a87662f","670922ba7db6f2202c9847987ce758cdc49bb9a1aea17ea16da5b16764259071","8f7bb937d68547a246582cc1c77d2c57e1cd0e1060d7eb489df2528af902b380"]},config=[["R2-389-24","还²","时间副词",["HSK2-G21","HSK2-G25"],67,["mai112","zhang2020"]],["R2-389-31","再²","关联副词",["HSK1-G26","HSK2-G20"],270,["mai236","zhang2020"]],["R2-389-32","就¹","关联副词",["HSK2-G23"],376,["mai120","zhang2020"]],["R2-389-34","就²","语气副词",["HSK2-G23"],376,["mai129","zhang2020"]],["R2-389-53","呢⁴","语气助词",["HSK2-G21"],144,["mai53"]],["R2-389-54","吧²","语气助词",["HSK1-G39"],4,["mai201","mai50"]]],vocabulary={"4":["吧","ba"],"10":["本","běn"],"21":["吃","chī"],"24":["打电话","dǎ diànhuà"],"29":["到","dào"],"30":["的","de"],"33":["点","diǎn"],"50":["饭","fàn"],"61":["给","gěi"],"67":["还","hái"],"94":["今天","jīntiān"],"99":["看","kàn"],"106":["来","lái"],"107":["老师","lǎoshī"],"108":["了","le"],"114":["妈妈","māma"],"122":["没有","méiyǒu"],"144":["呢","ne"],"146":["你","nǐ"],"160":["七","qī"],"178":["上午","shàngwǔ"],"184":["十","shí"],"188":["是","shì"],"190":["书","shū"],"217":["晚上","wǎnshang"],"221":["我","wǒ"],"222":["我们","wǒmen"],"242":["新","xīn"],"250":["学校","xuéxiào"],"254":["一","yī"],"270":["再","zài"],"271":["在","zài"],"279":["这","zhè"],"376":["就","jiù"],"448":["完","wán"]},expectedIds=[[217,184,33,108,114,67,271,99,190],[146,21,448,50,270,61,221,24],[146,254,106,222,376,21,50],[94,178,160,33,221,376,29,250,108],[221,67,122,99,448,279,10,190,144],[146,188,242,106,30,107,4]],expectedUsage=[["mai112","https://www.mandarinai.com/zh/grammar/detail/112","search-excerpt-open-failed","还²",2],["mai236","https://www.mandarinai.com/zh/grammar/detail/236","search-excerpt-open-failed","再²",3],["mai120","https://www.mandarinai.com/zh/grammar/detail/120","search-excerpt-open-failed","就¹",2],["mai129","https://www.mandarinai.com/zh/grammar/detail/129","search-excerpt-open-failed","就²",2],["mai53","https://www.mandarinai.com/grammar/detail/53","search-excerpt-open-failed","呢 (unindexed)",1],["mai201","https://www.mandarinai.com/zh/grammar/detail/201","search-excerpt-open-failed","用吧提问 (unindexed)",2],["mai50","https://www.mandarinai.com/grammar/detail/50","search-excerpt","吧¹",1],["zhang2020","https://www.shnu.edu.cn/_t12/f7/a5/c26244a718757/page.psp","opened-html","张谊生：现代汉语副词的性质、范围与分类",null]];
function validate(d,inputs,source,config,vocabulary,expectedIds,expectedUsage){
 const req=(ok,msg)=>{if(!ok)throw Error(msg)},eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b),keys=(o,k)=>o&&typeof o==="object"&&!Array.isArray(o)&&Object.keys(o).sort().join("|")===k.split(" ").sort().join("|"),txt=s=>typeof s==="string"&&s.trim()===s&&s.length>0,norm=s=>s.normalize("NFC").toLowerCase().replace(/[\p{P}\s]/gu,"");
 req(keys(d,"format status scorePolicy approved source usage items pending")&&d.format==="pvt-hsk2-indexed-sense-evidence-v1"&&d.status==="evidence-candidate-not-imported"&&d.scorePolicy==="none"&&d.approved===false&&eq(d.source,source),"status/pins");
 req(Array.isArray(d.usage)&&eq(d.usage.map(x=>[x.key,x.url,x.access,x.label,x.level]),expectedUsage)&&d.usage.every(x=>keys(x,"key url access label level finding")&&txt(x.finding)),"external evidence boundary");
 req(Array.isArray(d.pending)&&d.pending.length===4&&d.pending.every(txt),"pending gates");
 req(inputs.length===10&&inputs[0].status==="text-plan-not-approved"&&inputs[0].items.length===101,"historical reverse");
 const prior=new Set(),eids=new Set(),historical=new Map(),holds=[];
 for(let i=1;i<=8;i++){
  const b=inputs[i];req(b.scorePolicy==="none"&&b.status===(i<=3?"ai-authored-draft-not-imported":"editorial-candidates-not-imported"),"historical status");
  for(const x of b.items){
   req(!historical.has(x.id),"historical duplicate");historical.set(x.id,x);
   if(x.action?.startsWith("hold-"))holds.push(x.id);
   const es=i===4?(x.example?[x.example]:[]):x.examples;
   for(const e of es){req(!prior.has(norm(e.hanzi))&&!eids.has(e.id),"historical example duplicate");prior.add(norm(e.hanzi));eids.add(e.id)}
  }
 }
 req(historical.size===101&&inputs[0].items.every(x=>historical.has(x.id))&&prior.size===124&&eq(holds.sort(),["R2-389-13","R2-389-24","R2-389-31","R2-389-32","R2-389-34","R2-389-53","R2-389-54"]),"historical totals/holds");
 const aabb=inputs[9];req(aabb.approved===false&&aabb.scorePolicy==="none"&&aabb.status==="evidence-candidate-not-imported"&&aabb.examples.length===2&&aabb.historicalDisposition==="hold-derived-form-review","AABB status");
 for(const e of aabb.examples){req(!prior.has(norm(e.hanzi))&&!eids.has(e.id),"AABB example collision");prior.add(norm(e.hanzi));eids.add(e.id)}
 req(prior.size===126&&Array.isArray(d.items)&&d.items.length===6,"count");
 let n=0;const distinct=new Set();let l2=0;
 for(const [i,x] of d.items.entries()){
  const [id,label,category,refs,lex,usageSources]=config[i],r=inputs[0].items.find(y=>y.id===id),h=historical.get(id);
  req(keys(x,"id label category pdfPage printedPage refs lexicalReferenceId historicalDisposition indexAuthority usageSources scope candidate boundary example")&&x.id===id&&x.label===label&&x.category===category&&x.pdfPage===389&&x.printedPage===386&&eq(x.refs,refs)&&x.lexicalReferenceId===lex&&x.historicalDisposition==="hold-indexed-sense"&&x.indexAuthority==="UNRESOLVED"&&eq(x.usageSources,usageSources)&&[x.scope,x.candidate,x.boundary].every(txt),"row identity/authority");
  req(r?.page===389&&eq(r.refs,refs)&&r.state===(id==="R2-389-54"?"transfer":"partial")&&h.action==="hold-indexed-sense"&&(id==="R2-389-54"?h.example===null:h.examples.length===0),"historical hold");
  const e=x.example;
  req(keys(e,"id senseIndex mode contextVi hanzi pinyinReference vi referenceIds")&&e.id===id+"-U1"&&e.senseIndex===null&&e.mode==="unindexed-usage-review-only"&&[e.contextVi,e.hanzi,e.pinyinReference,e.vi].every(txt)&&!prior.has(norm(e.hanzi))&&!eids.has(e.id),"unindexed example");
  req(eq(e.referenceIds,expectedIds[i])&&e.referenceIds.includes(lex)&&e.referenceIds.every(t=>Number.isInteger(t)&&t>=1&&t<=500&&Object.hasOwn(vocabulary,t)),"reference boundary");
  const rows=e.referenceIds.map(t=>vocabulary[t]);
  req(norm(rows.map(r=>r[0]).join(""))===norm(e.hanzi)&&norm(rows.map(r=>r[1]).join(""))===norm(e.pinyinReference),"projection");
  n+=e.referenceIds.length;for(const t of e.referenceIds){distinct.add(t);if(t>300)l2++}
  prior.add(norm(e.hanzi));eids.add(e.id)
 }
 req(n===49&&l2===4&&distinct.size===35&&prior.size===132,"totals");
 return {historicalUnits:101,historicalExamples:124,priorAabbEvidenceExamples:2,additionalUnindexedExamples:6,referenceOccurrences:49,distinctReferences:35,level1Occurrences:45,level2Occurrences:4,officialIndexMappingsConfirmed:0,historicalHoldsRetained:7,approved:false};
}
function negatives(d,inputs,source,config,vocabulary,expectedIds,expectedUsage){
 const clone=x=>JSON.parse(JSON.stringify(x));let n=0;
 const reject=(a,b)=>{let failed=false;try{validate(a,b,source,config,vocabulary,expectedIds,expectedUsage)}catch{failed=true}if(!failed)throw Error("invalid control accepted "+n);n++};
 for(const edit of [x=>x.approved=true,x=>x.status="published",x=>x.scorePolicy="scored",x=>x.source.revision="latest",x=>x.items.pop(),x=>x.items[0].indexAuthority="VERIFIED",x=>x.items[0].category="程度副词",x=>x.items[1].pdfPage=394,x=>x.items[0].refs=["HSK2-G99"],x=>x.items[0].lexicalReferenceId=678,x=>x.items[0].example.senseIndex=2,x=>x.items[0].example.mode="graded",x=>x.items[1].example.referenceIds[4]=949,x=>x.items[0].example.referenceIds[2]=336,x=>x.items[0].example.pinyinReference="huán",x=>x.items[1].example.hanzi=x.items[0].example.hanzi,x=>x.usage[1].level=2,x=>x.usage[4].label="呢⁴",x=>x.usage[0].access="opened-html",x=>x.pending.pop()]){const a=clone(d);edit(a);reject(a,inputs)}
 for(const edit of [a=>a[5].items.find(x=>x.id==="R2-389-24").action="candidate",a=>a[4].items.find(x=>x.id==="R2-389-54").example={id:"fabricated",hanzi:"吧"},a=>a[9].examples[0].hanzi=d.items[0].example.hanzi,a=>a[1].items[0].examples[0].hanzi=d.items[0].example.hanzi]){const b=clone(inputs);edit(b);reject(d,b)}
 return n;
}
const norm=s=>s.normalize("NFC").toLowerCase().replace(/[\p{P}\s]/gu,"");
function* records(o,key){if(Array.isArray(o)){for(const x of o)yield* records(x,key)}else if(o&&typeof o==="object"){if(typeof o[key]==="string")yield o;for(const x of Object.values(o))yield* records(x,key)}}
try{
 const read=p=>readFileSync(new URL("../"+p,import.meta.url)),digest=b=>createHash("sha256").update(b).digest("hex");
 const inputs=files.map(([name,pin])=>{const b=read("docs/"+name+".json");if(createHash("sha256").update("blob "+b.length+"\0").update(b).digest("hex")!==pin)throw Error("source pin mismatch");return JSON.parse(b.toString("utf8"))});
 const draft=JSON.parse(read("docs/HSK2_GRAMMAR_INDEXED_SENSE_EVIDENCE.json").toString("utf8")),result=validate(draft,inputs,source,config,vocabulary,expectedIds,expectedUsage),controls=negatives(draft,inputs,source,config,vocabulary,expectedIds,expectedUsage);if(controls!==24)throw Error("control count");
 const args=process.argv.slice(2);let privateCheck="NOT_RUN";
 if(args.length){
  if(args.length!==6||args[0]!=="--references")throw Error("unknown arguments");
  const bytes=args.slice(1).map(p=>readFileSync(p)),pins=[source.pdfSha256,source.hsk1ReferenceSha256,source.hsk2ReferenceSha256,source.vocabSha256,source.cedictSha256];if(bytes.some((b,i)=>digest(b)!==pins[i]))throw Error("private source mismatch");
  const [s1,s2,vocab]=bytes.slice(1,4).map(b=>JSON.parse(b.toString("utf8"))),words=vocab.words,by=new Map(words.map(w=>[w.id,w]));if(by.size!==words.length)throw Error("duplicate private ID");
  const ids=new Set([s1,s2].flatMap(d=>[...records(d,"id")].map(x=>x.id))),prior=new Set([s1,s2].flatMap(d=>[...records(d,"hanzi")].map(x=>norm(x.hanzi))));if(prior.size!==291)throw Error("private source strings");
  const lines=bytes[4].toString("utf8").split(/\r?\n/);for(const [line,prefix] of [[12366,"再 再 [zai4]"],[20560,"吧 吧 [ba5]"],[20957,"呢 呢 [ne5]"],[35134,"就 就 [jiu4]"],[109704,"還 还 [hai2]"],[109705,"還 还 [huan2]"]])if(!lines[line-1]?.startsWith(prefix))throw Error("CEDICT prefix mismatch");
  for(const x of draft.items){if(x.refs.some(id=>!ids.has(id)))throw Error("private grammar reference");const e=x.example,rs=e.referenceIds.map(i=>by.get(i));if(prior.has(norm(e.hanzi))||rs.some(w=>!w||!["1","2"].includes(w.level))||norm(rs.map(w=>w.hanzi).join(""))!==norm(e.hanzi)||norm(rs.map(w=>w.pinyin).join(""))!==norm(e.pinyinReference))throw Error("private example projection");}
  privateCheck="PINNED_BYTES_AND_SIX_EXAMPLE_PROJECTIONS_MATCH";
 }
 console.log(JSON.stringify({...result,controls,privateCheck,status:"NOT IMPORTED / NOT APPROVED"}));
}catch(e){console.error("BLOCKED: "+e.message);process.exitCode=2;}
