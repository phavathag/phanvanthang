// Draft-only HSK1 partial04: phrase spans. Never imports, migrates or approves.
import {readFileSync,statSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
import {referenceProjection} from './check-hsk1-crosswalk.mjs';
import {readInputs} from './check-hsk1-grammar-partial.mjs';
import {validatePinyinBoundaries} from './check-hsk1-grammar-partial-review.mjs';
import {verifyPartial02Reference} from './check-hsk1-grammar-partial02.mjs';
import {validatePartial03} from './check-hsk1-grammar-partial03.mjs';

export function validatePartial04(draft,inputs,prior,prior02,prior03,check03=validatePartial03,boundaries=validatePinyinBoundaries){
 const req=ok=>{if(!ok)throw Error('Invalid or stale HSK1 partial04 draft')};
 const exact=(x,k)=>x!==null&&typeof x==='object'&&!Array.isArray(x)&&Object.keys(x).sort().join('|')===[...k].sort().join('|');
 const str=x=>typeof x==='string'&&x.trim().length>0&&x.length<=2000&&x===x.normalize('NFC');
 const clean=s=>s.normalize('NFC').replace(/[\p{P}\s]/gu,'');
 const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 req(check03(prior03,inputs,prior,prior02).integrity==='PASS');
 req(exact(draft,['format','batch','status','ordinalPolicy','source','units'])&&draft.format==='pvt-hsk1-grammar-partial-batch-v1'&&draft.batch==='04'&&draft.status==='draft-not-approved'&&draft.ordinalPolicy==='reference-id-only');
 const src=draft.source;
 req(exact(src,['pdfPage','grammarReferenceSha256','referenceProjectionSha256'])&&src.pdfPage===387&&src.grammarReferenceSha256===inputs.reverse.source.referenceSha256&&src.referenceProjectionSha256===inputs.crosswalk.source.referenceProjectionSha256&&/^[a-f0-9]{64}$/.test(src.grammarReferenceSha256)&&/^[a-f0-9]{64}$/.test(src.referenceProjectionSha256));
 const expected=[["R1-387-01","联合短语",[["coordinate-subject",0,3,"妈妈和姐姐"],["coordinate-object",3,6,"鸡蛋和面包"]]],["R1-387-02","偏正短语",[["attributive",0,2,"新衣服"],["attributive",0,3,"她的手机"],["adverbial",1,3,"非常高兴"]]],["R1-387-03","动宾短语",[["verb-object",2,4,"看电影"],["verb-object",2,4,"喝牛奶"]]],["R1-387-05","数量短语",[["number-classifier",2,4,"三件"],["number-classifier",3,5,"两本"]]],["R1-387-06","介宾短语",[["preposition-place",1,3,"在学校"],["preposition-companion",2,4,"和妈妈"],["preposition-target",1,3,"对学生"]]]];
 const covered=new Set([...prior.units,...prior02.units,...prior03.units].map(u=>u.reverseId));
 req(covered.size===15&&inputs.reverse.items.filter(r=>r.state==='partial').length===35&&expected.every(([id])=>!covered.has(id)&&inputs.reverse.items.filter(x=>x.id===id&&x.page===387&&x.state==='partial'&&Array.isArray(x.refs)&&x.refs.length>0).length===1));
 const ids=new Set(),sentences=new Set(),wordIds=new Map(),hanziIds=new Map(),used=new Set(),keys=[0,0,0];
 function add(id){req(str(id)&&!ids.has(id));ids.add(id)}
 function remember(t){req(Number.isInteger(t.referenceId)&&t.referenceId>=1&&t.referenceId<=300&&str(t.hanzi)&&str(t.pinyin)&&(!wordIds.has(t.referenceId)||wordIds.get(t.referenceId)===t.hanzi+'|'+t.pinyin)&&(!hanziIds.has(t.hanzi)||hanziIds.get(t.hanzi)===t.referenceId));wordIds.set(t.referenceId,t.hanzi+'|'+t.pinyin);hanziIds.set(t.hanzi,t.referenceId)}
 for(const l of inputs.catalog.lessons){add(l.id);for(const item of [...l.words,...l.questions])add(item.id)}
 for(const batch of [inputs.batch01,inputs.batch02,inputs.production,prior,prior02,prior03]){
  req(batch.status==='draft-not-approved');
  for(const u of batch.units??batch.tasks){add(u.id);for(const e of u.examples??u.samples){add(e.id);req(!sentences.has(clean(e.hanzi)));sentences.add(clean(e.hanzi));for(const t of e.tokens)if(!t.grammarOnly)remember(t)}for(const q of u.questions??[])add(q.id)}
 }
 const priorExamples=sentences.size;
 req(Array.isArray(draft.units)&&draft.units.length===5);
 let examples=0,questions=0,tokens=0;
 for(const [i,u] of draft.units.entries()){
  const id='hsk1-grammar-partial-'+(i+16),[reverseId,target,spans]=expected[i];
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
   req(exact(e.span,['start','end','hanzi'])&&e.span.start===start&&e.span.end===end&&start>=0&&end<=e.tokens.length&&end-start>=2&&e.span.hanzi===phrase&&e.tokens.slice(start,end).map(t=>t.hanzi).join('')===phrase);
   const q=u.questions[j];req(exact(q,['id','exampleId','promptVi','optionsVi','correctIndex','explanationVi'])&&q.id===id+'-q-'+(j+1)&&q.exampleId===e.id&&str(q.promptVi)&&str(q.explanationVi)&&Array.isArray(q.optionsVi)&&q.optionsVi.length===3&&q.optionsVi.every(str)&&new Set(q.optionsVi.map(x=>x.trim().toLowerCase())).size===3&&Number.isInteger(q.correctIndex)&&q.correctIndex>=0&&q.correctIndex<3);
   add(q.id);keys[q.correctIndex]++;questions++;
  }
 }
 req(examples===12&&questions===12&&eq(keys,[4,4,4])&&boundaries(draft)===12);
 return {integrity:'PASS',sourceCheck:'NOT_RUN',ordinalPolicy:'reference-id-only',partialUnitsDraftedThisBatch:5,partialUnitsWithDrafts:20,remainingPartialUnitsWithoutDrafts:15,examples,questions,tokens,distinctReferenceIds:used.size,phraseSpans:12,priorExamples,pinyinBoundaries:12,keyPositions:keys,reviewStatus:'PENDING',approval:'NOT IMPORTED / NOT APPROVED'};
}

export function lessonLines(draft){
 const lines=[];
 for(const u of draft.units){
  lines.push('### '+u.id+' — '+u.title+' ('+u.reverseId+')','**Mục tiêu:** '+u.goal,'**Mẫu:** '+u.pattern,u.explanation,'**Lưu ý:** '+u.pitfall,'**Phần còn thiếu:** '+u.remaining);
  for(const [i,e] of u.examples.entries()){
   const q=u.questions[i];
   lines.push('**Ví dụ '+(i+1)+':** '+e.hanzi+' — '+e.pinyinStandard+' — '+e.meaningVi,'**Cụm phân tích:** '+e.span.hanzi+' (token ['+e.span.start+', '+e.span.end+'); '+e.role+').',e.analysisVi,q.promptVi,...q.optionsVi.map((v,k)=>'- '+'ABC'[k]+'. '+v),'Đáp án dự kiến: '+'ABC'[q.correctIndex]+'. '+q.explanationVi);
  }
 }
 return lines;
}
export function validatePartial04Markdown(draft,md){
 const begin=md.split('\n## Bài giảng dự thảo\n');
 if(begin.length!==2)throw Error('Missing lesson section');
 const end=begin[1].split('\n## Kiểm định và giới hạn\n');
 if(end.length!==2||JSON.stringify(end[0].split('\n').map(l=>l.trimEnd()).filter(Boolean))!==JSON.stringify(lessonLines(draft)))throw Error('Lesson Markdown differs from draft');
 return 12;
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 try{
  const args=process.argv.slice(2);
  if(!(args.length===0||(args.length===2&&args[0]==='--reference')))throw Error('Invalid arguments');
  const readText=p=>new TextDecoder('utf-8',{fatal:true}).decode(readFileSync(new URL('../'+p,import.meta.url)));
  const read=p=>JSON.parse(readText(p)),inputs=readInputs(read),draft=read('docs/HSK1_GRAMMAR_PARTIAL_BATCH_04.json'),prior=read('docs/HSK1_GRAMMAR_PARTIAL_BATCH_01.json'),prior02=read('docs/HSK1_GRAMMAR_PARTIAL_BATCH_02.json'),prior03=read('docs/HSK1_GRAMMAR_PARTIAL_BATCH_03.json');
  const report=validatePartial04(draft,inputs,prior,prior02,prior03);
  report.markdownExamples=validatePartial04Markdown(draft,readText('docs/HSK1_GRAMMAR_PARTIAL_BATCH_04.md'));
  if(args.length){const stat=statSync(args[1]);if(!stat.isFile()||stat.size>8000000)throw Error('Invalid reference');const bytes=readFileSync(args[1]);if(bytes.length>8000000)throw Error('Invalid reference');report.sourceCheck=verifyPartial02Reference(draft,JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes)),s=>createHash('sha256').update(s,'utf8').digest('hex'),referenceProjection)}
  console.log(JSON.stringify(report,null,2));
 }catch{console.error('INVALID OR STALE HSK1 PARTIAL04 DRAFT / NOT IMPORTED / NOT APPROVED');process.exitCode=2}
}
