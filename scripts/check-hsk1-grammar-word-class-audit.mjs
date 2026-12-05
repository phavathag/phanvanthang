// Read-only HSK1 word-class evidence; no approval or import.
import {readFileSync,statSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
import {referenceProjection} from './check-hsk1-crosswalk.mjs';
import {assertMarkdownSection} from './check-hsk1-grammar-predicate-supplement.mjs';
function inventory(rows,corpus){return {terms:rows.length,inUnit:rows.filter(x=>x.inUnitTargets).length,notInUnit:rows.filter(x=>!x.inUnitTargets).length,referenceExample:rows.filter(x=>x.sourceEvidence==="example").length,referenceExplained:rows.filter(x=>x.sourceEvidence==="explained").length,referenceNotExplicit:rows.filter(x=>x.sourceEvidence==="not-explicit").length,withExactToken:rows.filter(x=>["partialIds","predicateIds","gapIds","productionIds"].some(k=>x[k].length)).length,withoutExactToken:rows.filter(x=>["partialIds","predicateIds","gapIds","productionIds"].every(k=>!x[k].length)).length,corpus}}
function buildWordEvidence(groups,partial,predicate,gap,production){
 const corpora={partial,predicate,gap,production};const all=Object.values(corpora).flat();
 if(!all.every(e=>typeof e.id==="string"&&Array.isArray(e.tokens)&&e.tokens.every(t=>typeof t.hanzi==="string"))||new Set(all.map(e=>e.id)).size!==all.length)throw Error("Invalid corpus example IDs or tokens");
 return {rows:groups.flatMap(g=>g.terms.map(term=>({term,...Object.fromEntries(Object.entries(corpora).map(([k,examples])=>[k+"Ids",examples.filter(e=>e.tokens.some(t=>t.hanzi===term)).map(e=>e.id)]))}))),corpus:Object.fromEntries(Object.entries(corpora).map(([k,v])=>[k,v.length]))};
}
function validateWordAudit(d,base,actualPins,evidence){
 const req=(v,m)=>{if(!v)throw Error("Word class audit: "+m)};
 const exact=(x,keys)=>x!==null&&typeof x==="object"&&!Array.isArray(x)&&Object.keys(x).sort().join("|")===[...keys].sort().join("|");
 const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 const text=s=>typeof s==="string"&&s.trim().length>0&&s.length<=1000&&!/[\r\n|]/u.test(s);
 const groups=[
 {unitId:"hsk1-grammar-partial-02",category:"疑问代词",terms:"多 多少 几 哪 哪儿 哪里 哪些 什么 谁 怎么 怎么样".split(" ")},
 {unitId:"hsk1-grammar-partial-03",category:"人称代词",terms:"我 你 您 他 她 我们 你们 他们 她们 它 它们 大家".split(" ")},
 {unitId:"hsk1-grammar-partial-04",category:"指示代词",terms:"这 那 这儿 那儿 这里 那里 这些 那些 有的 这个 那个 有些".split(" ")},
 {unitId:"hsk1-grammar-partial-05",category:"专用名量词",terms:"本 个 家 口 块 件 只 元".split(" ")}];
 const paths=[...Array.from({length:7},(_,i)=>"docs/HSK1_GRAMMAR_PARTIAL_BATCH_0"+(i+1)+".json"),"docs/HSK1_GRAMMAR_PREDICATE_SUPPLEMENT.json","docs/HSK1_GRAMMAR_PARTIAL_AUDIT.json","docs/HSK1_GRAMMAR_GAP_BATCH_01.json","docs/HSK1_GRAMMAR_GAP_BATCH_02.json","docs/HSK1_GRAMMAR_PRODUCTION.json"];
 req(exact(d,["format","status","ordinalPolicy","baselineSha","baseAuditRevision","source","pins","groups","inventory","rows","approval"])&&d.format==="pvt-hsk1-word-class-audit-v1"&&d.status==="draft-not-approved"&&d.ordinalPolicy==="reference-id-only"&&d.approval==="NOT IMPORTED / NOT APPROVED","draft boundary");
 req(d.baselineSha==="967d1e0f245d4d6002116264247fbb2ff50d4ac0541237d97a628be3abd6ff73"&&d.baseAuditRevision===base.revision&&base.status==="draft-not-approved"&&base.inventory.totals.pending===288&&eq(base.inventory.reverse,{direct:30,partial:35,gap:9}),"base audit scope");
 req(eq(d.source,{pdfPage:386,printedPage:383,pdfSha256:"d8b6646599bc9a0c9616a4cb06d4b37461f8792f70a3171016d00fcd8eda09ad",grammarSha256:"909a72c19944b6d3bffa1b756d550eddace32e6d0a768b2c8a834afefc5e90b5",referenceProjectionSha256:base.source.referenceProjectionSha256}),"source pins");
 req(exact(d.pins,paths)&&exact(actualPins,paths)&&paths.every(p=>/^[a-f0-9]{64}$/.test(d.pins[p])&&d.pins[p]===actualPins[p]),"file pins");
 req(eq(d.groups,groups),"exact official groups");
 req(Array.isArray(d.rows)&&d.rows.length===43&&Array.isArray(evidence.rows)&&evidence.rows.length===43,"row inventory");
 const keys=["partialIds","predicateIds","gapIds","productionIds"],seen=new Set(),ids=new Set();let j=0;
 for(const group of groups){
  const u=base.rows.find(x=>x.unitId===group.unitId);
  req(u?.page===386&&u.classification==="focus-gap"&&eq([...u.targets,...u.focusGap].sort(),[...group.terms].sort()),"base unit group");
  for(const term of group.terms){
   const row=d.rows[j],e=evidence.rows[j++];
   req(exact(row,["unitId","category","term","inUnitTargets","referenceId","pinyin","grammarRefs","sourceEvidence","note",...keys])&&row.unitId===group.unitId&&row.category===group.category&&row.term===term&&!seen.has(term)&&row.inUnitTargets===u.targets.includes(term),"row identity");
   seen.add(term);
   req(Number.isInteger(row.referenceId)&&row.referenceId>=1&&row.referenceId<=300&&!ids.has(row.referenceId)&&text(row.pinyin),"reference identity");ids.add(row.referenceId);
   req(e.term===term&&keys.every(k=>Array.isArray(row[k])&&new Set(row[k]).size===row[k].length&&eq(row[k],e[k])),"exact token evidence");
   req(Array.isArray(row.grammarRefs)&&row.grammarRefs.length>0&&new Set(row.grammarRefs).size===row.grammarRefs.length&&row.grammarRefs.every(x=>/^HSK1-G(?:03|06|07|08|12|40|41|42|43|44|45|46|47|65)$/.test(x))&&["example","explained","not-explicit"].includes(row.sourceEvidence)&&text(row.note),"editorial fields");
  }
 }
 req(evidence.corpus.partial===109&&evidence.corpus.predicate===4&&Number.isInteger(evidence.corpus.gap)&&Number.isInteger(evidence.corpus.production),"corpus scope");
 const expected=inventory(d.rows,evidence.corpus);
 req(expected.inUnit===12&&expected.notInUnit===31&&eq(d.inventory,expected),"inventory mismatch");
 return {integrity:"PASS",...expected,approval:d.approval,sourceCheck:"NOT_RUN"};
}
function verifyWords(d,rows){
 if(!Array.isArray(rows)||rows.length!==300||!rows.every((r,i)=>Array.isArray(r)&&r[0]===i+1&&r[4]==="1"))throw Error("Source projection invalid");
 for(const x of d.rows){const w=rows[x.referenceId-1];if(w[1]!==x.term||w[2]!==x.pinyin)throw Error("Word source identity mismatch");}
 return "43/43 MATCH";
}
function renderWordAudit(d){
 const ids=x=>["partialIds","predicateIds","gapIds","productionIds"].map(k=>x[k].length).join("/");
 return ["| Nhóm | Từ / ID tham chiếu | Đích unit | Grammar tham khảo | Ví dụ P/V/G/S | Khuyến nghị |","|---|---|---|---|---|---|",...d.rows.map(x=>`| ${x.category} | ${x.term} / ${x.referenceId} | ${x.inUnitTargets?"có":"chưa"} | ${x.grammarRefs.join(", ")} (${x.sourceEvidence}) | ${ids(x)} | ${x.note} |`)].join("\n");
}
export {buildWordEvidence,validateWordAudit,verifyWords,renderWordAudit};
export function loadWordAudit(){
 const read=p=>readFileSync(new URL('../'+p,import.meta.url));
 const decode=b=>new TextDecoder('utf-8',{fatal:true}).decode(b);
 const paths=["docs/HSK1_GRAMMAR_PARTIAL_BATCH_01.json","docs/HSK1_GRAMMAR_PARTIAL_BATCH_02.json","docs/HSK1_GRAMMAR_PARTIAL_BATCH_03.json","docs/HSK1_GRAMMAR_PARTIAL_BATCH_04.json","docs/HSK1_GRAMMAR_PARTIAL_BATCH_05.json","docs/HSK1_GRAMMAR_PARTIAL_BATCH_06.json","docs/HSK1_GRAMMAR_PARTIAL_BATCH_07.json","docs/HSK1_GRAMMAR_PREDICATE_SUPPLEMENT.json","docs/HSK1_GRAMMAR_PARTIAL_AUDIT.json","docs/HSK1_GRAMMAR_GAP_BATCH_01.json","docs/HSK1_GRAMMAR_GAP_BATCH_02.json","docs/HSK1_GRAMMAR_PRODUCTION.json"];
 const snapshots=Object.fromEntries(paths.map(p=>[p,read(p)]));
 const actualPins=Object.fromEntries(paths.map(p=>{const b=snapshots[p];return [p,createHash('sha256').update('blob '+b.length+'\0','utf8').update(b).digest('hex')]}));
 const get=p=>JSON.parse(decode(snapshots[p]));
 const data=JSON.parse(decode(read('docs/HSK1_GRAMMAR_WORD_CLASS_AUDIT.json'))),base=get('docs/HSK1_GRAMMAR_PARTIAL_AUDIT.json');
 const partial=Array.from({length:7},(_,i)=>get('docs/HSK1_GRAMMAR_PARTIAL_BATCH_0'+(i+1)+'.json')).flatMap(b=>b.units.flatMap(u=>u.examples));
 const predicate=get('docs/HSK1_GRAMMAR_PREDICATE_SUPPLEMENT.json').examples;
 const gap=['01','02'].flatMap(n=>get('docs/HSK1_GRAMMAR_GAP_BATCH_'+n+'.json').units.flatMap(u=>u.examples));
 const production=get('docs/HSK1_GRAMMAR_PRODUCTION.json').tasks.flatMap(t=>t.samples);
 return {data,base,actualPins,evidence:buildWordEvidence(data.groups,partial,predicate,gap,production),markdown:decode(read('docs/HSK1_GRAMMAR_WORD_CLASS_AUDIT.md'))};
}
export function validateWordMarkdown(d,md){return assertMarkdownSection(md,"Bảng 43 mục","Kết quả và kế hoạch",renderWordAudit(d));}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const args=process.argv.slice(2);if(args.length!==0&&(args.length!==2||args[0]!=='--reference'))throw Error('Usage: node scripts/check-hsk1-grammar-word-class-audit.mjs [--reference path]');
 const {data,base,actualPins,evidence,markdown}=loadWordAudit();
 const report=validateWordAudit(data,base,actualPins,evidence);validateWordMarkdown(data,markdown);
 if(args.length){const st=statSync(args[1]);if(!st.isFile()||st.size>8000000)throw Error('Invalid source file');const rows=referenceProjection(JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(readFileSync(args[1]))));if(createHash('sha256').update(JSON.stringify(rows),'utf8').digest('hex')!==data.source.referenceProjectionSha256)throw Error('Source projection hash mismatch');report.sourceCheck=verifyWords(data,rows);}
 console.log(JSON.stringify(report,null,2));
}
