// Draft-only HSK1 partial05: sentence component spans. Never imports, migrates or approves.
import {readFileSync,statSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
import {referenceProjection} from './check-hsk1-crosswalk.mjs';
import {readInputs} from './check-hsk1-grammar-partial.mjs';
import {validatePinyinBoundaries} from './check-hsk1-grammar-partial-review.mjs';
import {verifyPartial02Reference} from './check-hsk1-grammar-partial02.mjs';
import {validatePartial04} from './check-hsk1-grammar-partial04.mjs';

export function validatePartial05(draft,inputs,prior,prior02,prior03,prior04,check04=validatePartial04,boundaries=validatePinyinBoundaries){
 const req=ok=>{if(!ok)throw Error('Invalid or stale HSK1 partial05 draft')};
 const exact=(x,k)=>x!==null&&typeof x==='object'&&!Array.isArray(x)&&Object.keys(x).sort().join('|')===[...k].sort().join('|');
 const str=x=>typeof x==='string'&&x.trim().length>0&&x.length<=2000&&x===x.normalize('NFC');
 const clean=s=>s.normalize('NFC').replace(/[\p{P}\s]/gu,'');
 const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 req(check04(prior04,inputs,prior,prior02,prior03).integrity==='PASS');
 req(exact(draft,['format','batch','status','ordinalPolicy','source','units'])&&draft.format==='pvt-hsk1-grammar-partial-batch-v1'&&draft.batch==='05'&&draft.status==='draft-not-approved'&&draft.ordinalPolicy==='reference-id-only');
 const src=draft.source;
 req(exact(src,['pdfPage','grammarReferenceSha256','referenceProjectionSha256'])&&src.pdfPage===387&&src.grammarReferenceSha256===inputs.reverse.source.referenceSha256&&src.referenceProjectionSha256===inputs.crosswalk.source.referenceProjectionSha256&&/^[a-f0-9]{64}$/.test(src.grammarReferenceSha256)&&/^[a-f0-9]{64}$/.test(src.referenceProjectionSha256));
 const expected=[["R1-387-08","主语",[["noun-subject",0,1,"医生"],["pronoun-subject",0,1,"你们"],["noun-phrase-subject",0,3,"两只狗"]]],["R1-387-09","谓语",[["noun-predicate",1,2,"星期天"],["quantity-predicate",1,3,"八岁"],["verb-phrase-predicate",1,3,"买水果"],["adjective-phrase-predicate",1,3,"很大"]]],["R1-387-10","宾语",[["noun-object",2,3,"饺子"],["pronoun-object",2,3,"他"],["noun-phrase-object",3,6,"三个苹果"],["noun-phrase-object",2,5,"这本书"]]],["R1-387-11","定语",[["nominal-attribute",0,1,"爸爸"],["adjective-phrase-attribute",2,4,"很漂亮"],["quantity-attribute",2,4,"两只"]]],["R1-387-12","状语",[["adverb-adverbial",1,2,"不"],["adjective-adverbial",2,3,"早"],["time-adverbial",1,2,"晚上"],["place-adverbial",1,3,"在饭店"]]]];
 const covered=new Set([...prior.units,...prior02.units,...prior03.units,...prior04.units].map(u=>u.reverseId));
 req(covered.size===20&&inputs.reverse.items.filter(r=>r.state==='partial').length===35&&expected.every(([id])=>!covered.has(id)&&inputs.reverse.items.filter(x=>x.id===id&&x.page===387&&x.state==='partial'&&Array.isArray(x.refs)&&x.refs.length>0).length===1));
 const ids=new Set(),sentences=new Set(),wordIds=new Map(),hanziIds=new Map(),used=new Set(),keys=[0,0,0];
 function add(id){req(str(id)&&!ids.has(id));ids.add(id)}
 function remember(t){req(Number.isInteger(t.referenceId)&&t.referenceId>=1&&t.referenceId<=300&&str(t.hanzi)&&str(t.pinyin)&&(!wordIds.has(t.referenceId)||wordIds.get(t.referenceId)===t.hanzi+'|'+t.pinyin)&&(!hanziIds.has(t.hanzi)||hanziIds.get(t.hanzi)===t.referenceId));wordIds.set(t.referenceId,t.hanzi+'|'+t.pinyin);hanziIds.set(t.hanzi,t.referenceId)}
 for(const l of inputs.catalog.lessons){add(l.id);for(const item of [...l.words,...l.questions])add(item.id)}
 for(const batch of [inputs.batch01,inputs.batch02,inputs.production,prior,prior02,prior03,prior04]){
  req(batch.status==='draft-not-approved');
  for(const u of batch.units??batch.tasks){add(u.id);for(const e of u.examples??u.samples){add(e.id);req(!sentences.has(clean(e.hanzi)));sentences.add(clean(e.hanzi));for(const t of e.tokens)if(!t.grammarOnly)remember(t)}for(const q of u.questions??[])add(q.id)}
 }
 const priorExamples=sentences.size;
 req(Array.isArray(draft.units)&&draft.units.length===5);
 let examples=0,questions=0,tokens=0;
 for(const [i,u] of draft.units.entries()){
  const id='hsk1-grammar-partial-'+(i+21),[reverseId,target,spans]=expected[i];
  req(exact(u,['id','reverseId','status','title','focus','targets','goal','pattern','explanation','pitfall','remaining','examples','questions'])&&u.id===id&&u.reverseId===reverseId&&u.status==='draft'&&eq(u.targets,[target])&&['title','focus','goal','pattern','explanation','pitfall','remaining'].every(k=>str(u[k])));
  add(id);req(Array.isArray(u.examples)&&u.examples.length===spans.length&&Array.isArray(u.questions)&&u.questions.length===spans.length);
  for(const [j,e] of u.examples.entries()){
   const [role,start,end,phrase]=spans[j];
   req(exact(e,['id','hanzi','pinyinStandard','meaningVi','analysisVi','tokens','role','span'])&&e.id===id+'-ex-'+(j+1)&&e.role===role&&['hanzi','pinyinStandard','meaningVi','analysisVi'].every(k=>str(e[k]))&&/^\p{Script=Han}+$/u.test(clean(e.hanzi))&&Array.isArray(e.tokens)&&e.tokens.length>=2&&e.tokens.length<=20);
   add(e.id);req(!sentences.has(clean(e.hanzi)));sentences.add(clean(e.hanzi));examples++;
   for(const t of e.tokens){req(exact(t,['hanzi','referenceId','pinyin'])&&/^\p{Script=Han}+$/u.test(t.hanzi)&&/^[\p{Script=Latin}\p{M}’'\s]+$/u.test(t.pinyin));remember(t);used.add(t.referenceId);tokens++}
   // This batch uses one unbroken sentence per example; reject punctuation/whitespace hidden by normalization.
   req(e.hanzi===e.tokens.map(t=>t.hanzi).join('')+'。');
   // These are editorial anchors, not a Chinese syntax parser.
   req(exact(e.span,['start','end','hanzi'])&&e.span.start===start&&e.span.end===end&&start>=0&&end<=e.tokens.length&&end-start>=1&&e.span.hanzi===phrase&&e.tokens.slice(start,end).map(t=>t.hanzi).join('')===phrase);
   const q=u.questions[j];req(exact(q,['id','exampleId','promptVi','optionsVi','correctIndex','explanationVi'])&&q.id===id+'-q-'+(j+1)&&q.exampleId===e.id&&str(q.promptVi)&&str(q.explanationVi)&&Array.isArray(q.optionsVi)&&q.optionsVi.length===3&&q.optionsVi.every(str)&&new Set(q.optionsVi.map(x=>x.trim().toLowerCase())).size===3&&Number.isInteger(q.correctIndex)&&q.correctIndex>=0&&q.correctIndex<3);
   // For this span-identification batch, every choice must be a contiguous token slice.
   const slices=new Set();
   for(let from=0;from<e.tokens.length;from++){
    let label='';
    for(let to=from;to<e.tokens.length;to++){label+=e.tokens[to].hanzi;slices.add(label)}
   }
   req(q.optionsVi.every(v=>slices.has(v))&&q.optionsVi[q.correctIndex]===e.span.hanzi);
   add(q.id);keys[q.correctIndex]++;questions++;
  }
 }
 req(examples===18&&questions===18&&eq(keys,[6,6,6])&&boundaries(draft)===18);
 return {integrity:'PASS',sourceCheck:'NOT_RUN',ordinalPolicy:'reference-id-only',partialUnitsDraftedThisBatch:5,partialUnitsWithDrafts:25,remainingPartialUnitsWithoutDrafts:10,examples,questions,tokens,distinctReferenceIds:used.size,componentSpans:18,priorExamples,pinyinBoundaries:18,keyPositions:keys,reviewStatus:'PENDING',approval:'NOT IMPORTED / NOT APPROVED'};
}

export function lessonLines(draft){
 const lines=[];
 for(const u of draft.units){
  lines.push('### '+u.id+' — '+u.title+' ('+u.reverseId+')','**Mục tiêu:** '+u.goal,'**Mẫu:** '+u.pattern,u.explanation,'**Lưu ý:** '+u.pitfall,'**Phần còn thiếu:** '+u.remaining);
  for(const [i,e] of u.examples.entries()){
   const q=u.questions[i];
   lines.push('**Ví dụ '+(i+1)+':** '+e.hanzi+' — '+e.pinyinStandard+' — '+e.meaningVi,'**Thành phần phân tích:** '+e.span.hanzi+' (token ['+e.span.start+', '+e.span.end+'); '+e.role+').',e.analysisVi,q.promptVi,...q.optionsVi.map((v,k)=>'- '+'ABC'[k]+'. '+v),'Đáp án dự kiến: '+'ABC'[q.correctIndex]+'. '+q.explanationVi);
  }
 }
 return lines;
}
export function validatePartial05Markdown(draft,md){
 const begin=md.split('\n## Bài giảng dự thảo\n');
 if(begin.length!==2)throw Error('Missing lesson section');
 const end=begin[1].split('\n## Kiểm định và giới hạn\n');
 if(end.length!==2||JSON.stringify(end[0].split('\n').map(l=>l.trimEnd()).filter(Boolean))!==JSON.stringify(lessonLines(draft)))throw Error('Lesson Markdown differs from draft');
 return 18;
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 try{
  const args=process.argv.slice(2);
  if(!(args.length===0||(args.length===2&&args[0]==='--reference')))throw Error('Invalid arguments');
  const readText=p=>new TextDecoder('utf-8',{fatal:true}).decode(readFileSync(new URL('../'+p,import.meta.url)));
  const read=p=>JSON.parse(readText(p)),inputs=readInputs(read),draft=read('docs/HSK1_GRAMMAR_PARTIAL_BATCH_05.json'),prior=read('docs/HSK1_GRAMMAR_PARTIAL_BATCH_01.json'),prior02=read('docs/HSK1_GRAMMAR_PARTIAL_BATCH_02.json'),prior03=read('docs/HSK1_GRAMMAR_PARTIAL_BATCH_03.json'),prior04=read('docs/HSK1_GRAMMAR_PARTIAL_BATCH_04.json');
  const report=validatePartial05(draft,inputs,prior,prior02,prior03,prior04);
  report.markdownExamples=validatePartial05Markdown(draft,readText('docs/HSK1_GRAMMAR_PARTIAL_BATCH_05.md'));
  if(args.length){const stat=statSync(args[1]);if(!stat.isFile()||stat.size>8000000)throw Error('Invalid reference');const bytes=readFileSync(args[1]);if(bytes.length>8000000)throw Error('Invalid reference');report.sourceCheck=verifyPartial02Reference(draft,JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes)),s=>createHash('sha256').update(s,'utf8').digest('hex'),referenceProjection)}
  console.log(JSON.stringify(report,null,2));
 }catch{console.error('INVALID OR STALE HSK1 PARTIAL05 DRAFT / NOT IMPORTED / NOT APPROVED');process.exitCode=2}
}
