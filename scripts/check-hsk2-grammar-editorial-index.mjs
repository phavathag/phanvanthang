import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
const files=[["HSK2_GRAMMAR_REVERSE","d893433038a33d73bbc91aa00240a5e6e0b37756e990b37548019f46d47becbe","reverse"],["HSK2_GRAMMAR_GAP_BATCH_01","7c80ce3970206a00797de577a79cd277ed51d6c0dba4d0b9076adf1b2b0eab3c","gap"],["HSK2_GRAMMAR_GAP_BATCH_02","1bc6ba038a35ccf697cce4959a0aec4266d761d09bb5b864c467ec4ef610cd85","gap"],["HSK2_GRAMMAR_GAP_BATCH_03","8e53fc1f696efb3f095287a2fd64bf691601e73c70f5c70e1f220d2d7e455066","gap"],["HSK2_GRAMMAR_TRANSFER_REVIEW","3001d68d5800841d7b64dfea646117173481c9460d64b74ad32cb4e0c0140578","transfer"],["HSK2_GRAMMAR_PARTIAL_REVIEW_01","7f734afc8304ecd10bb308f477f150c2508a753144636976b10fe2082441151a","partial"],["HSK2_GRAMMAR_PARTIAL_REVIEW_02","9c0a801fe2aca2e1e07d161915dff16904b844065f4fc99c6e8bfbcd46147aa3","partial"],["HSK2_GRAMMAR_DIRECT_REVIEW_01","fe9887d55594c55c1279a2c69fb66673c001a5452307ca265826cd9b3a87662f","direct"],["HSK2_GRAMMAR_DIRECT_REVIEW_02","670922ba7db6f2202c9847987ce758cdc49bb9a1aea17ea16da5b16764259071","direct"]];
function buildIndex(inputs,files){
 const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
 const reverse=inputs[0],byId=new Map(),rowMap=new Map(),seen=new Set(),exampleIds=new Set();
 const counts={gap:0,transfer:0,partial:0,direct:0};let checks=0,tokens=0,recognition=0;
 assert(reverse.status==="text-plan-not-approved"&&reverse.items.length===101,"reverse status/count");
 for(const r of reverse.items){assert(!byId.has(r.id)&&Object.hasOwn(counts,r.state),"reverse duplicate/state");byId.set(r.id,r);}
 const holdIDs=["R2-389-13","R2-389-24","R2-389-31","R2-389-32","R2-389-34","R2-389-53","R2-389-54"];
 for(let i=1;i<inputs.length;i++){
  const batch=inputs[i],state=files[i][2];
  assert(batch.scorePolicy==="none"&&batch.status===(state==="gap"?"ai-authored-draft-not-imported":"editorial-candidates-not-imported"),"batch status");
  for(const x of batch.items){
   const r=byId.get(x.id);
   assert(r&&r.state===state&&!rowMap.has(x.id)&&(x.grammarPage??x.page)===r.page,"ID/state/page");
   const refs=state==="gap"?[]:state==="transfer"?[x.sourceRef]:x.refs;
   assert(JSON.stringify(refs)===JSON.stringify(r.refs),"reference link");
   const es=state==="transfer"?(x.example?[x.example]:[]):x.examples;
   assert(Array.isArray(es)&&typeof x.target==="string"&&x.target.trim(),"examples/target");
   const action=state==="gap"?"gap-draft":x.action;
   const hold=holdIDs.includes(x.id),synthesis=x.id==="R2-389-57";
   assert(typeof action==="string"&&hold===action.startsWith("hold-")&&synthesis===(action==="synthesis-only")&&((hold||synthesis)?es.length===0:es.length>0),"disposition");
   if(hold)assert(action===(x.id==="R2-389-13"?"hold-derived-form-review":"hold-indexed-sense"),"hold type");
   if(x.id==="R2-389-13")assert(x.derivedForm?.surfaceReadingStatus==="NOT_VERIFIED","surface");
   if(state==="gap"){assert(x.selfCheck&&x.mode===(x.id==="R2-389-15"?"recognition-only":"formative-only"),"gap check");checks++}
   for(const e of es){
    const key=e.hanzi.normalize("NFC").toLowerCase().replace(/[\p{P}\s]/gu,"");
    assert(key&&!seen.has(key)&&!exampleIds.has(e.id)&&Array.isArray(e.referenceIds)&&e.referenceIds.length,"duplicate/example refs");
    seen.add(key);exampleIds.add(e.id);
    for(const n of e.referenceIds){assert(Number.isInteger(n)&&n>=1&&(n<=500||x.id==="R2-389-15"&&x.mode==="recognition-only"&&n===663),"lexical boundary");tokens++;if(n===663)recognition++}
   }
   counts[state]++;
   const queue=hold?(x.id==="R2-389-13"?"P0 morphology + surface reading":"P0 publisher sense-index key"):synthesis?"P1 link 390-14–20; no extra lesson":x.id==="R2-389-15"?"P1 recognition-only; context + lexical scope":x.target==="常"||x.target.startsWith("常 —")?"P1 recognition-only-if-reviewed; no scored use":state==="gap"?"P1 staged A/B/C; variants + context":"P2 variants + context + Pinyin";
   rowMap.set(x.id,{id:x.id,page:r.page,state,target:x.target,refs,action,examples:es.length,check:state==="gap",file:files[i][0],queue});
  }
 }
 assert(JSON.stringify(counts)==='{"gap":29,"transfer":19,"partial":32,"direct":21}'&&rowMap.size===101&&seen.size===124&&tokens===659&&checks===29&&recognition===1,"cumulative totals");
 assert(inputs[5].lexicalConflict?.referenceId===554&&inputs[5].lexicalConflict?.policy==="recognition-only-if-reviewed"&&inputs[5].lexicalConflict?.scorePolicy==="none","常 policy");
 const rows=reverse.items.map(r=>rowMap.get(r.id));
 assert(rows.every(Boolean)&&rows.filter(r=>r.examples>0).length===93,"coverage");
 const clean=s=>String(s).replace(/\|/g,"\\|").replace(/[\r\n]+/g," ");
 const lines=["# HSK2 grammar — editorial index and review queue","","2026-12-05 · NOT IMPORTED / NOT APPROVED · NO SCORE. Internal editorial navigation only; 101 is a historical reverse-plan decomposition, not the official count or a curriculum approval.","","## Scope and remaining evidence","","- 101/101 historical IDs linked to existing drafts/reviews; 93 with examples, 124 unique examples, 659 reference occurrences, 29 unscored checks. Seven HOLD and one synthesis-only; zero independent approval.","- P0: obtain publisher/source evidence for six indexed senses; verify AABB morphology and surface reading separately. Never invent superscript mapping, lexical IDs or approved Pinyin.","- P1: retain the 29-gap staged A/B/C process ([package](HSK2_GAP_INDEPENDENT_REVIEW.md)); inspect each variant, context and scoring ambiguity. The synthesis row only links detailed complement units, not an additional lesson. Prioritize the five result targets, six simple and thirteen compound directional forms against the original page; examples are not exhaustive.","- P2: separately review all remaining candidate variants, naturalness, reference Pinyin vs standard orthography and spoken sandhi; collect independent source/rights evidence and record actual reviewer responses. Queue labels are editorial priority choices, not source classifications.","- 好多 ref663 recognition-only; 常 ref554 recognition-only-if-reviewed (no scored use). No new lexical scope or source revision precedence; public-source authority and migration remain BLOCKED. All source boundaries remain in linked JSONs.","- The index is generated from public repository snapshots, not a fresh reading of private sources, and does not duplicate example text or keys. No audio, physical-device, content-rights, or linguistic approval is established.","","## 101-row navigation","","| Local ID | PDF page | Historical state | Target | Source ref | Editorial action | Examples / checks | Record | Next review |","|---|---:|---|---|---|---|---:|---|---|",...rows.map(r=>`| ${r.id} | ${r.page} | ${r.state} | ${clean(r.target)} | ${r.refs.join(", ")||"—"} | ${r.action} | ${r.examples} / ${Number(r.check)} | [JSON](${r.file}.json) | ${r.queue} |`),"","## Source pins (Git SHA-256 blob IDs)","",...files.map(f=>`- [${f[0]}.json](${f[0]}.json): \`${f[1]}\``),"","## Reproduce and validate","","```sh","node scripts/check-hsk2-grammar-editorial-index.mjs","```","","Read-only checker compares exact generated Markdown to the checked-in index, validates pinned Git blobs, row identity, source links, states, totals and negative controls. A PASS is structural only. Any future editorial changes require an explicit new snapshot/index, not silent pin updates.",""];
 return {markdown:lines.join("\n"),counts,rows:rows.length,examples:seen.size,tokens,checks,holds:rows.filter(r=>r.action.startsWith("hold-")).length,synthesis:rows.filter(r=>r.action==="synthesis-only").length};
}
function negativeControls(inputs,files){
 const clone=x=>JSON.parse(JSON.stringify(x));let n=0;
 for(const mutate of [a=>a[0].items.pop(),a=>a[1].status="approved",a=>a[1].items[0].id=a[1].items[1].id,a=>a[4].items[0].sourceRef="HSK1-G99",a=>a[7].items.find(x=>x.id==="R2-389-13").derivedForm.surfaceReadingStatus="VERIFIED",a=>a[5].lexicalConflict.policy="mandatory",a=>a[8].items[0].examples[0].hanzi=a[1].items[0].examples[0].hanzi,a=>a[8].items[0].examples[0].referenceIds[0]=624,a=>a[8].items[0].page=389,a=>a[8].items[0].examples.pop()]){
  const a=clone(inputs);mutate(a);let rejected=false;try{buildIndex(a,files)}catch{rejected=true}if(!rejected)throw Error("negative accepted "+n);n++;
 }return n;
}
try {
 if(process.argv.length!==2)throw Error('unexpected arguments');
 const read=p=>readFileSync(new URL('../'+p,import.meta.url));
 const inputs=files.map(([name,pin])=>{const b=read('docs/'+name+'.json');const sha=createHash('sha256').update('blob '+b.length+'\0').update(b).digest('hex');if(sha!==pin)throw Error('source pin mismatch');return JSON.parse(b.toString('utf8'))});
 const result=buildIndex(inputs,files),controls=negativeControls(inputs,files);
 if(controls!==10||read('docs/HSK2_GRAMMAR_EDITORIAL_INDEX.md').toString('utf8')!==result.markdown)throw Error('index mismatch');
 const {markdown,...summary}=result;console.log(JSON.stringify({...summary,controls,status:'NOT IMPORTED / NOT APPROVED'}));
}catch(e){console.error('BLOCKED: '+e.message);process.exitCode=2;}
