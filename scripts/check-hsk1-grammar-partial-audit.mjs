// Read-only cross-batch audit of the 35 partial units. Not a grammar parser or approval.
import {readFileSync,statSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
import {canonicalJson} from './check-hsk1-grammar-review.mjs';
import {referenceProjection} from './check-hsk1-crosswalk.mjs';

const req=ok=>{if(!ok)throw Error('Invalid or stale HSK1 partial audit')};
const exact=(x,keys)=>x!==null&&typeof x==='object'&&!Array.isArray(x)&&Object.keys(x).sort().join('|')===[...keys].sort().join('|');
const str=x=>typeof x==='string'&&x.trim().length>0&&x.length<=4000&&!/[\r\n|]/u.test(x);
const clean=s=>s.normalize('NFC').replace(/[\p{P}\s]/gu,'');
const hex=s=>typeof s==='string'&&/^[a-f0-9]{64}$/.test(s);
const ns=Array.from({length:7},(_,i)=>String(i+1).padStart(2,'0'));
const uid=n=>'hsk1-grammar-partial-'+String(n).padStart(2,'0');
const kinds=['unit','example','question'];
const gates=['syllabus-provenance','rights','audio','device-qa','owner'];
// Editorial focus checks refer to what this particular unit explicitly teaches, not the whole curriculum.
const inventories={
 '02':['多','多少','几','哪','哪儿','哪里','哪些','什么','谁','怎么','怎么样'],
 '03':['我','你','您','他','她','我们','你们','他们','她们','它','它们','大家'],
 '04':['这','那','这儿','那儿','这里','那里','这些','那些','有的','这个','那个','有些'],
 '05':['本','个','家','口','块','件','只','元']
};
const senseIds=new Set(['10','11','13','14','15']);
const predicateGap=['代词','数词','动词（单独）','形容词（单独）'];

export function buildPartialInventory(reverse,drafts,ledgers,hash,canonical){
 const equal=(a,b)=>canonical(a)===canonical(b),digest=x=>{const h=hash(canonical(x));req(hex(h));return h};
 req(reverse?.status==='draft-not-approved'||reverse?.status==='draft'||typeof reverse?.status==='string');
 req(Array.isArray(reverse.items)&&reverse.items.length===74&&new Set(reverse.items.map(r=>r.id)).size===74&&Array.isArray(drafts)&&drafts.length===7&&Array.isArray(ledgers)&&ledgers.length===7);
 const counts={direct:0,partial:0,gap:0};
 for(const r of reverse.items){req(Object.hasOwn(counts,r.state));counts[r.state]++}
 req(equal(counts,{direct:30,partial:35,gap:9}));
 const wanted=new Map(reverse.items.filter(r=>r.state==='partial').map(r=>[r.id,r]));
 const pins={reverse:digest(reverse)},ids=new Set(),covered=new Set(),sentences=new Set(),rows=[],triples=new Map(),byHanzi=new Map();
 const totals={units:0,examples:0,questions:0,tokens:0,distinctReferenceIds:0,keyPositions:[0,0,0],reviewRecords:0,reviewGates:0,pending:0,'needs-fix':0,recorded:0};
 const batches=[];
 const projection=drafts[0].source.referenceProjectionSha256;req(hex(projection));
 for(let i=0;i<7;i++){
  const n=ns[i],d=drafts[i],l=ledgers[i],b={batch:n,units:0,examples:0,questions:0,tokens:0,keyPositions:[0,0,0],records:0,gates:0,pending:0,'needs-fix':0,recorded:0};
  req(d.batch===n&&d.status==='draft-not-approved'&&d.ordinalPolicy==='reference-id-only'&&d.source.referenceProjectionSha256===projection&&Array.isArray(d.units)&&d.units.length===5);
  pins['draft'+n]=digest(d);pins['ledger'+n]=digest(l);
  const format=i===0?'pvt-hsk1-partial-review-v1':'pvt-hsk1-partial'+n+'-review-v1';
  req(l.format===format&&l.releaseState==='draft-not-approved'&&l.pins.draft===pins['draft'+n]&&l.pins.reverse===pins.reverse&&digest(l.pins)===l.revision&&Object.values(l.pins).every(hex));
  const pinKeys=['draft','lessonMarkdown','reverse','crosswalk','batch01','batch02','production','catalog'];
  for(let j=0;j<i;j++){const k=j===0?'priorPartial':'priorPartial'+ns[j];pinKeys.push(k);req(l.pins[k]===pins['draft'+ns[j]])}
  req(exact(l.pins,pinKeys));
  const expected=[];
  function add(id,kind){req(str(id)&&!ids.has(id)&&kinds.includes(kind));ids.add(id);expected.push({id,kind})}
  for(let j=0;j<5;j++){
   const u=d.units[j],num=i*5+j+1,suffix=String(num).padStart(2,'0'),r=wanted.get(u.reverseId);
   req(u.id===uid(num)&&u.status==='draft'&&r&&!covered.has(r.id)&&r.page===(u.page??d.source.pdfPage)&&Array.isArray(r.refs)&&r.refs.length>0&&str(u.focus)&&str(u.remaining)&&Array.isArray(u.targets)&&u.targets.length>0&&u.targets.every(str));
   covered.add(r.id);add(u.id,'unit');b.units++;
   req(Array.isArray(u.examples)&&u.examples.length>0&&Array.isArray(u.questions)&&u.examples.length===u.questions.length);
   for(let k=0;k<u.examples.length;k++){
    const e=u.examples[k],q=u.questions[k];req(e.id===u.id+'-ex-'+(k+1)&&q.id===u.id+'-q-'+(k+1)&&q.exampleId===e.id&&str(e.hanzi)&&!sentences.has(clean(e.hanzi))&&Array.isArray(e.tokens)&&e.tokens.length>0&&Number.isInteger(q.correctIndex)&&q.correctIndex>=0&&q.correctIndex<3);
    add(e.id,'example');sentences.add(clean(e.hanzi));b.examples++;
    for(const t of e.tokens){
     req(exact(t,['referenceId','hanzi','pinyin'])&&Number.isInteger(t.referenceId)&&t.referenceId>=1&&t.referenceId<=300&&str(t.hanzi)&&str(t.pinyin));
     const tri=[t.referenceId,t.hanzi,t.pinyin];
     req((!triples.has(t.referenceId)||equal(triples.get(t.referenceId),tri))&&(!byHanzi.has(t.hanzi)||byHanzi.get(t.hanzi)===t.referenceId));
     triples.set(t.referenceId,tri);byHanzi.set(t.hanzi,t.referenceId);b.tokens++;
    }
    b.questions++;b.keyPositions[q.correctIndex]++;
   }
   for(const q of u.questions)add(q.id,'question');
   const gap=inventories[suffix]?inventories[suffix].filter(x=>!u.targets.includes(x)):suffix==='22'?predicateGap:[];
   const classification=gap.length?'focus-gap':senseIds.has(suffix)?'sense-index':'sample-only';
   rows.push({unitId:u.id,reverseId:r.id,page:r.page,batch:n,refs:r.refs,focus:u.focus,targets:u.targets,exampleIds:u.examples.map(e=>e.id),questionIds:u.questions.map(q=>q.id),remaining:u.remaining,classification,focusGap:gap});
  }
  req(Array.isArray(l.records)&&l.records.length===expected.length&&Array.isArray(l.gates)&&l.gates.length===gates.length);
  function row(x,id,kind){
   req(x.id===id&&(!kind||x.kind===kind)&&['pending','needs-fix','recorded'].includes(x.status)&&Array.isArray(x.evidence));
   if(x.status==='pending')req(x.evidence.length===0&&x.revision===null);
   else req(x.evidence.length>0&&x.revision===l.revision);
   b[x.status]++;
  }
  expected.forEach((x,j)=>row(l.records[j],x.id,x.kind));gates.forEach((g,j)=>row(l.gates[j],g,null));
  b.records=l.records.length;b.gates=l.gates.length;
  for(const k of ['units','examples','questions','tokens','pending','needs-fix','recorded'])totals[k]+=b[k];
  totals.reviewRecords+=b.records;totals.reviewGates+=b.gates;b.keyPositions.forEach((v,j)=>totals.keyPositions[j]+=v);batches.push(b);
 }
 req(covered.size===wanted.size&&[...wanted.keys()].every(k=>covered.has(k)));
 const unique=[...triples.values()].sort((a,b)=>a[0]-b[0]);totals.distinctReferenceIds=unique.length;
 const classifications={'focus-gap':0,'sense-index':0,'sample-only':0};for(const r of rows)classifications[r.classification]++;
 return {pins,projection,rows,triples:unique,inventory:{reverse:counts,totals,batches,classifications,tokenTriplesSha256:hash(JSON.stringify(unique))}};
}

export function validatePartialAudit(audit,reverse,drafts,ledgers,hash,canonical){
 const b=buildPartialInventory(reverse,drafts,ledgers,hash,canonical),eq=(a,b)=>canonical(a)===canonical(b);
 req(exact(audit,['format','status','source','pins','revision','inventory','rows'])&&audit.format==='pvt-hsk1-partial-audit-v1'&&audit.status==='draft-not-approved');
 req(exact(audit.source,['pdfPages','referenceProjectionSha256','reviewDate','baselineSha'])&&eq(audit.source.pdfPages,[386,387,388])&&audit.source.referenceProjectionSha256===b.projection&&/^\d{4}-\d{2}-\d{2}$/.test(audit.source.reviewDate)&&hex(audit.source.baselineSha));
 req(eq(audit.pins,b.pins)&&audit.revision===hash(canonical({source:audit.source,pins:b.pins,rows:audit.rows,inventory:audit.inventory}))&&eq(audit.inventory,b.inventory)&&Array.isArray(audit.rows)&&audit.rows.length===35);
 const unitIds=new Set(b.rows.map(r=>r.unitId));
 for(let i=0;i<b.rows.length;i++){
  const {officialScope,relatedUnitIds,recommendation,...base}=audit.rows[i];
  req(eq(base,b.rows[i])&&str(officialScope)&&str(recommendation)&&Array.isArray(relatedUnitIds)&&new Set(relatedUnitIds).size===relatedUnitIds.length&&relatedUnitIds.every(x=>unitIds.has(x)&&x!==base.unitId));
 }
 return {integrity:'PASS',sourceCheck:'NOT_RUN',...b.inventory.totals,classifications:b.inventory.classifications,revision:audit.revision,reviewStatus:'BLOCKED / NOT APPROVAL',approval:'NOT IMPORTED / NOT APPROVED'};
}
export function verifyAuditReference(audit,reverse,drafts,ledgers,rows,hash,canonical){
 const b=buildPartialInventory(reverse,drafts,ledgers,hash,canonical);
 req(Array.isArray(rows)&&rows.length===300&&rows.every((r,i)=>Array.isArray(r)&&r.length===6&&r[0]===i+1&&r[4]==='1')&&hash(JSON.stringify(rows))===audit.source.referenceProjectionSha256&&audit.source.referenceProjectionSha256===b.projection);
 for(const [id,hanzi,pinyin] of b.triples){req(rows[id-1][1]===hanzi&&rows[id-1][2]===pinyin)}
 return 'PINNED_REFERENCE_TOKENS_MATCH';
}
export function auditTable(audit){
 const header='| Unit / reverse / PDF | Phạm vi đề cương (tóm tắt) | Phân loại | Cần rà trong unit | Mẫu / câu hỏi | Hướng xử lý |';
 const rule='|---|---|---|---|---|---|';
 const rows=audit.rows.map(r=>'| '+r.unitId+' / '+r.reverseId+' / '+r.page+' | '+r.officialScope+' | '+r.classification+' | '+(r.focusGap.join('、')||'—')+' | '+r.exampleIds.length+' / '+r.questionIds.length+' | '+r.recommendation+' |');
 return [header,rule,...rows].join('\n');
}
export function validateAuditMarkdown(audit,md){
 const begin=md.split('\n## Bảng 35 nhóm\n');req(begin.length===2);
 const end=begin[1].split('\n## Tiếp theo\n');req(end.length===2&&end[0].trim()===auditTable(audit));return 35;
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 try{
  const args=process.argv.slice(2);req(args.length===0||(args.length===2&&args[0]==='--reference'));
  const readText=p=>new TextDecoder('utf-8',{fatal:true}).decode(readFileSync(new URL('../'+p,import.meta.url))),read=p=>JSON.parse(readText(p)),hash=s=>createHash('sha256').update(s,'utf8').digest('hex');
  const prefix='docs/HSK1_GRAMMAR_PARTIAL_BATCH_',audit=read('docs/HSK1_GRAMMAR_PARTIAL_AUDIT.json'),reverse=read('docs/HSK1_GRAMMAR_REVERSE.json'),drafts=ns.map(n=>read(prefix+n+'.json')),ledgers=ns.map(n=>read(prefix+n+'.review.json'));
  const report=validatePartialAudit(audit,reverse,drafts,ledgers,hash,canonicalJson);
  report.markdownRows=validateAuditMarkdown(audit,readText('docs/HSK1_GRAMMAR_PARTIAL_AUDIT.md'));
  if(args.length){const st=statSync(args[1]);req(st.isFile()&&st.size<=8000000);const bytes=readFileSync(args[1]);req(bytes.length<=8000000);report.sourceCheck=verifyAuditReference(audit,reverse,drafts,ledgers,referenceProjection(JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes))),hash,canonicalJson)}
  console.log(JSON.stringify(report,null,2));
 }catch{console.error('INVALID OR STALE HSK1 PARTIAL AUDIT / NOT IMPORTED / NOT APPROVED');process.exitCode=2}
}
