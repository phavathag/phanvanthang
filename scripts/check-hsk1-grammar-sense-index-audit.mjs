// Evidence audit, not a numbered dictionary or approval.
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
import {assertMarkdownSection} from './check-hsk1-grammar-predicate-supplement.mjs';
function validateSenseAudit(d,base,units,prior,pins){
 const req=(b,m)=>{if(!b)throw Error("Sense-index audit: "+m)},eq=(x,y)=>JSON.stringify(x)===JSON.stringify(y),exact=(x,k)=>x!==null&&typeof x==="object"&&!Array.isArray(x)&&Object.keys(x).sort().join("|")===k.split("|").sort().join("|");
 const expected=[["10","R1-386-18","再",["再1"],"频率副词","category-aligned",["repeat-request","repeat-return"],[],["再2：HSK2 关联副词（PDF389）"]],["11","R1-386-19","还",["还1"],"关联副词","category-aligned",["addition-intention","addition-ability"],["27"],["还2：HSK2 时间副词（PDF389）"]],["13","R1-386-26","的",["的1"],"结构助词","category-aligned",["possessive-attribute","relational-attribute","adjective-attribute"],["15","17","24"],["的2：HSK2 语气助词（PDF389）"]],["14","R1-386-28","吧",["吧1"],"语气助词","candidate-only",["invitation","suggestion"],["33"],["吧2：HSK2 语气助词（PDF389）"]],["15","R1-386-31","呢",["呢1","呢2","呢3"],"语气助词","group-unmapped",["followup","where","ongoing"],["29","30"],["呢4：HSK2 语气助词（PDF389）"]]];
 const paths=["docs/HSK1_GRAMMAR_PARTIAL_AUDIT.json",...Array.from({length:7},(_,i)=>"docs/HSK1_GRAMMAR_PARTIAL_BATCH_0"+(i+1)+".json"),"docs/HSK1_GRAMMAR_PREDICATE_SUPPLEMENT.json","docs/HSK1_GRAMMAR_GAP_BATCH_01.json","docs/HSK1_GRAMMAR_GAP_BATCH_02.json","docs/HSK1_GRAMMAR_PRODUCTION.json","docs/HSK1_GRAMMAR_INTERROGATIVE_SUPPLEMENT.json","docs/HSK1_GRAMMAR_PRONOUN_SUPPLEMENT.json","docs/HSK1_GRAMMAR_CLASSIFIER_SUPPLEMENT.json"];
 req(exact(d,"format|status|baselineSha|baseAuditRevision|ordinalPolicy|source|pins|groups|inventory|approval")&&d.format==="pvt-hsk1-sense-index-audit-v1"&&d.status==="draft-not-approved"&&d.approval==="NOT IMPORTED / NOT APPROVED"&&d.ordinalPolicy==="reference-id-only","draft boundary");
 req(d.baselineSha==="64cdc710c5f0183cddaf52268918956d01dabb3d7ca5281e39451e6744dec7d9"&&d.baseAuditRevision===base.revision&&base.status==="draft-not-approved"&&base.inventory.totals.pending===288&&eq(base.inventory.reverse,{direct:30,partial:35,gap:9}),"base scope");
 req(eq(d.source,{pdfSha256:"d8b6646599bc9a0c9616a4cb06d4b37461f8792f70a3171016d00fcd8eda09ad",grammarSha256:"909a72c19944b6d3bffa1b756d550eddace32e6d0a768b2c8a834afefc5e90b5",referenceProjectionSha256:base.source.referenceProjectionSha256,pdfPages:[386,387,388,389],printedPages:[383,384,385,386],definitionTable:"NOT_FOUND_IN_CHECKED_SOURCES"}),"source scope");
 req(exact(d.pins,paths.join("|"))&&exact(pins,paths.join("|"))&&paths.every(p=>/^[a-f0-9]{64}$/.test(pins[p])&&d.pins[p]===pins[p]),"snapshot pins");
 req(Array.isArray(units)&&units.length===35&&units.flatMap(u=>u.examples).length===109&&Array.isArray(prior)&&prior.length===183&&new Set(prior.map(e=>e.id)).size===183&&prior.every(e=>Array.isArray(e.tokens)),"corpus scope");
 req(Array.isArray(d.groups)&&d.groups.length===5&&base.rows.filter(x=>x.classification==="sense-index").length===5,"group inventory");
 let primary=0,labels=0;const all=new Set(prior.map(e=>e.id));
 for(let i=0;i<expected.length;i++){
  const [n,reverse,term,syms,category,mapping,functions,related,later]=expected[i],g=d.groups[i],uid="hsk1-grammar-partial-"+n,u=units.find(x=>x.id===uid),b=base.rows.find(x=>x.unitId===uid);
  req(exact(g,"unitId|reverseId|term|labels|category|mapping|officialDefinitionVerified|examples|relatedIds|tokenIds|later|note")&&g.unitId===uid&&g.reverseId===reverse&&g.term===term&&eq(g.labels,syms)&&g.category===category&&g.mapping===mapping&&g.officialDefinitionVerified===false&&eq(g.later,later),"sense mapping boundary");
  req(b?.classification==="sense-index"&&b.reverseId===reverse&&b.page===386&&eq(b.targets,[term])&&u?.reverseId===reverse&&u.status==="draft","audit unit");
  req(u.examples.length===functions.length&&u.questions.length===functions.length&&eq(u.examples.map(e=>e.id),b.exampleIds)&&eq(u.questions.map(q=>q.id),b.questionIds),"primary inventory");
  const ex=u.examples.map((e,j)=>{const q=u.questions.filter(q=>q.exampleId===e.id);req(q.length===1&&e.tokens.some(t=>t.hanzi===term)&&all.has(e.id),"primary evidence");return {exampleId:e.id,questionId:q[0].id,function:functions[j]}});
  const rel=units.filter(x=>related.includes(x.id.split("-").at(-1))).flatMap(x=>x.examples.filter(e=>e.tokens.some(t=>t.hanzi===term)).map(e=>e.id));
  const hits=prior.filter(e=>e.tokens.some(t=>t.hanzi===term)).map(e=>e.id);
  req(eq(g.examples,ex)&&eq(g.relatedIds,rel)&&eq(g.tokenIds,hits)&&typeof g.note==="string"&&g.note.trim().length>0&&!/[\r\n|]/u.test(g.note),"evidence or note mismatch");
  primary+=ex.length;labels+=syms.length;
 }
 req(primary===12&&labels===7&&eq(d.inventory,{groups:5,labels:7,primaryExamples:12,primaryQuestions:12,categoryAlignedLabels:3,candidateOnlyLabels:1,unmappedLabels:3,verifiedDefinitions:0,corpusExamples:183}),"inventory");
 return {integrity:"PASS",...d.inventory,approval:d.approval};
}
function renderSenseAudit(d){return ["| Ký hiệu | Nhóm chính thức | Mức căn cứ | Mẫu chính | Liên kết | Token trong corpus | Ghi chú |","|---|---|---|---:|---:|---:|---|",...d.groups.map(g=>`| ${g.labels.join(", ")} | ${g.category} | ${g.mapping} | ${g.examples.length} | ${g.relatedIds.length} | ${g.tokenIds.length} | ${g.note} |`)].join("\n")}
export {validateSenseAudit,renderSenseAudit};
export function validateSenseMarkdown(d,md){return assertMarkdownSection(md,"Đối chiếu 5 nhóm","Giới hạn và kế hoạch",renderSenseAudit(d));}
export function loadSenseAudit(){
 const read=p=>readFileSync(new URL('../'+p,import.meta.url)),decode=b=>new TextDecoder('utf-8',{fatal:true}).decode(b);
 const paths=["docs/HSK1_GRAMMAR_PARTIAL_AUDIT.json","docs/HSK1_GRAMMAR_PARTIAL_BATCH_01.json","docs/HSK1_GRAMMAR_PARTIAL_BATCH_02.json","docs/HSK1_GRAMMAR_PARTIAL_BATCH_03.json","docs/HSK1_GRAMMAR_PARTIAL_BATCH_04.json","docs/HSK1_GRAMMAR_PARTIAL_BATCH_05.json","docs/HSK1_GRAMMAR_PARTIAL_BATCH_06.json","docs/HSK1_GRAMMAR_PARTIAL_BATCH_07.json","docs/HSK1_GRAMMAR_PREDICATE_SUPPLEMENT.json","docs/HSK1_GRAMMAR_GAP_BATCH_01.json","docs/HSK1_GRAMMAR_GAP_BATCH_02.json","docs/HSK1_GRAMMAR_PRODUCTION.json","docs/HSK1_GRAMMAR_INTERROGATIVE_SUPPLEMENT.json","docs/HSK1_GRAMMAR_PRONOUN_SUPPLEMENT.json","docs/HSK1_GRAMMAR_CLASSIFIER_SUPPLEMENT.json"];
 const bytes=Object.fromEntries(paths.map(p=>[p,read(p)])),pins=Object.fromEntries(paths.map(p=>[p,createHash('sha256').update('blob '+bytes[p].length+'\0','utf8').update(bytes[p]).digest('hex')]));
 const get=p=>JSON.parse(decode(bytes[p]));
 const base=get('docs/HSK1_GRAMMAR_PARTIAL_AUDIT.json'),units=Array.from({length:7},(_,i)=>get('docs/HSK1_GRAMMAR_PARTIAL_BATCH_0'+(i+1)+'.json')).flatMap(b=>b.units);
 const prior=units.flatMap(u=>u.examples).concat(get('docs/HSK1_GRAMMAR_PREDICATE_SUPPLEMENT.json').examples,['01','02'].flatMap(n=>get('docs/HSK1_GRAMMAR_GAP_BATCH_'+n+'.json').units.flatMap(u=>u.examples)),get('docs/HSK1_GRAMMAR_PRODUCTION.json').tasks.flatMap(t=>t.samples),...['INTERROGATIVE','PRONOUN','CLASSIFIER'].map(n=>get('docs/HSK1_GRAMMAR_'+n+'_SUPPLEMENT.json').examples));
 return {data:JSON.parse(decode(read('docs/HSK1_GRAMMAR_SENSE_INDEX_AUDIT.json'))),base,units,prior,pins,markdown:decode(read('docs/HSK1_GRAMMAR_SENSE_INDEX_AUDIT.md'))};
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 if(process.argv.length!==2)throw Error('No arguments accepted');
 const {data,base,units,prior,pins,markdown}=loadSenseAudit(),report=validateSenseAudit(data,base,units,prior,pins);validateSenseMarkdown(data,markdown);console.log(JSON.stringify(report,null,2));
}
