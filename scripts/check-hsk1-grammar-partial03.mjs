// Draft-only HSK1 partial03. Never imports, migrates or approves.
import {readFileSync,statSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
import {referenceProjection} from './check-hsk1-crosswalk.mjs';
import {readInputs,validatePartialDraft} from './check-hsk1-grammar-partial.mjs';
import {validatePinyinBoundaries} from './check-hsk1-grammar-partial-review.mjs';
import {validatePartial02,verifyPartial02Reference} from './check-hsk1-grammar-partial02.mjs';

export function validatePartial03(draft,inputs,prior,prior02,check02=validatePartial02,check01=validatePartialDraft,boundaries=validatePinyinBoundaries){
 const req=ok=>{if(!ok)throw Error('Invalid or stale HSK1 partial03 draft')};
 const exact=(x,k)=>x!==null&&typeof x==='object'&&!Array.isArray(x)&&Object.keys(x).sort().join('|')===[...k].sort().join('|');
 const str=x=>typeof x==='string'&&x.trim().length>0&&x.length<=2000&&x===x.normalize('NFC');
 const clean=s=>s.normalize('NFC').replace(/[\p{P}\s]/gu,'');
 const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 req(check02(prior02,inputs,prior,check01,boundaries).integrity==='PASS');
 req(exact(draft,['format','batch','status','ordinalPolicy','source','units'])&&draft.format==='pvt-hsk1-grammar-partial-batch-v1'&&draft.batch==='03'&&draft.status==='draft-not-approved'&&draft.ordinalPolicy==='reference-id-only');
 const src=draft.source;
 req(exact(src,['pdfPage','grammarReferenceSha256','referenceProjectionSha256'])&&src.pdfPage===386&&src.grammarReferenceSha256===inputs.reverse.source.referenceSha256&&src.referenceProjectionSha256===inputs.crosswalk.source.referenceProjectionSha256&&/^[a-f0-9]{64}$/.test(src.grammarReferenceSha256)&&/^[a-f0-9]{64}$/.test(src.referenceProjectionSha256));
 const expected=[['R1-386-19','还',['addition','addition']],['R1-386-22','在',['time','place']],['R1-386-26','的',['possession','relation','attribute']],['R1-386-28','吧',['invitation','advice']],['R1-386-31','呢',['followup','where','ongoing']]];
 const covered=new Set([...prior.units,...prior02.units].map(u=>u.reverseId));
 req(covered.size===10&&inputs.reverse.items.filter(r=>r.state==='partial').length===35&&expected.every(([id])=>!covered.has(id)&&inputs.reverse.items.filter(x=>x.id===id&&x.page===386&&x.state==='partial'&&Array.isArray(x.refs)&&x.refs.length>0).length===1));
 const ids=new Set(),sentences=new Set(),wordIds=new Map(),hanziIds=new Map(),used=new Set(),keys=[0,0,0];
 function add(id){req(str(id)&&!ids.has(id));ids.add(id)}
 function remember(t){req(Number.isInteger(t.referenceId)&&t.referenceId>=1&&t.referenceId<=300&&str(t.hanzi)&&str(t.pinyin)&&(!wordIds.has(t.referenceId)||wordIds.get(t.referenceId)===t.hanzi+'|'+t.pinyin)&&(!hanziIds.has(t.hanzi)||hanziIds.get(t.hanzi)===t.referenceId));wordIds.set(t.referenceId,t.hanzi+'|'+t.pinyin);hanziIds.set(t.hanzi,t.referenceId)}
 for(const l of inputs.catalog.lessons){add(l.id);for(const item of [...l.words,...l.questions])add(item.id)}
 for(const batch of [inputs.batch01,inputs.batch02,inputs.production,prior,prior02]){
  req(batch.status==='draft-not-approved');
  for(const u of batch.units??batch.tasks){add(u.id);for(const e of u.examples??u.samples){add(e.id);req(!sentences.has(clean(e.hanzi)));sentences.add(clean(e.hanzi));for(const t of e.tokens)if(!t.grammarOnly)remember(t)}for(const q of u.questions??[])add(q.id)}
 }
 req(Array.isArray(draft.units)&&draft.units.length===5);
 let examples=0,questions=0,tokens=0;
 for(const [i,u] of draft.units.entries()){
  const id='hsk1-grammar-partial-'+(i+11),[reverseId,target,roles]=expected[i];
  req(exact(u,['id','reverseId','status','title','focus','targets','goal','pattern','explanation','pitfall','remaining','examples','questions'])&&u.id===id&&u.reverseId===reverseId&&u.status==='draft'&&eq(u.targets,[target])&&['title','focus','goal','pattern','explanation','pitfall','remaining'].every(k=>str(u[k])));
  add(id);req(Array.isArray(u.examples)&&u.examples.length===roles.length&&Array.isArray(u.questions)&&u.questions.length===roles.length);
  for(const [j,e] of u.examples.entries()){
   req(exact(e,['id','hanzi','pinyinStandard','meaningVi','analysisVi','tokens','role'])&&e.id===id+'-ex-'+(j+1)&&e.role===roles[j]&&['hanzi','pinyinStandard','meaningVi','analysisVi'].every(k=>str(e[k]))&&/^\p{Script=Han}+$/u.test(clean(e.hanzi))&&Array.isArray(e.tokens)&&e.tokens.length>=2&&e.tokens.length<=20);
   add(e.id);req(!sentences.has(clean(e.hanzi)));sentences.add(clean(e.hanzi));examples++;
   for(const t of e.tokens){req(exact(t,['hanzi','referenceId','pinyin'])&&/^\p{Script=Han}+$/u.test(t.hanzi)&&/^[\p{Script=Latin}\p{M}’'\s]+$/u.test(t.pinyin));remember(t);used.add(t.referenceId);tokens++}
   req(clean(e.hanzi)===e.tokens.map(t=>t.hanzi).join('')&&e.tokens.filter(t=>t.hanzi===target).length===1);
   const k=e.tokens.findIndex(t=>t.hanzi===target);
   // Batch-specific lexical anchors, not a general syntactic parser.
   if(i===0)req(k>0&&k<e.tokens.length-1&&e.hanzi.includes('，还'));
   if(i===1)req(e.tokens[k+1]?.hanzi===(j===0?'下午':'家'));
   if(i===2)req(k>0&&e.tokens[k+1]?.hanzi===['电脑','老师','衣服'][j]);
   if(i===3||i===4)req(k===e.tokens.length-1);
   if(e.role==='ongoing')req(e.tokens.some(t=>t.hanzi==='正在')&&e.hanzi.endsWith('。'));
   if(e.role==='where'||e.role==='followup')req(e.hanzi.endsWith('？'));
   const q=u.questions[j];req(exact(q,['id','exampleId','promptVi','optionsVi','correctIndex','explanationVi'])&&q.id===id+'-q-'+(j+1)&&q.exampleId===e.id&&str(q.promptVi)&&str(q.explanationVi)&&Array.isArray(q.optionsVi)&&q.optionsVi.length===3&&q.optionsVi.every(str)&&new Set(q.optionsVi.map(x=>x.trim().toLowerCase())).size===3&&Number.isInteger(q.correctIndex)&&q.correctIndex>=0&&q.correctIndex<3);
   add(q.id);keys[q.correctIndex]++;questions++;
  }
 }
 req(examples===12&&questions===12&&eq(keys,[4,4,4])&&boundaries(draft)===12);
 return {integrity:'PASS',sourceCheck:'NOT_RUN',ordinalPolicy:'reference-id-only',partialUnitsDraftedThisBatch:5,partialUnitsWithDrafts:15,remainingPartialUnitsWithoutDrafts:20,examples,questions,tokens,distinctReferenceIds:used.size,pinyinBoundaries:12,keyPositions:keys,reviewStatus:'PENDING',approval:'NOT IMPORTED / NOT APPROVED'};
}
export function validatePartial03Markdown(draft,md){
 const begin=md.split('\n## Bài giảng dự thảo\n');
 if(begin.length!==2)throw Error('Missing lesson section');
 const end=begin[1].split('\n## Kiểm định và giới hạn\n');
 if(end.length!==2)throw Error('Missing end section');
 const expected=[];
 for(const u of draft.units){
  expected.push('### '+u.id+' — '+u.title+' ('+u.reverseId+')','**Mục tiêu:** '+u.goal,'**Mẫu:** '+u.pattern,u.explanation,'**Lưu ý:** '+u.pitfall,'**Phần còn thiếu:** '+u.remaining);
  for(const [i,e] of u.examples.entries()){const q=u.questions[i];expected.push('**Ví dụ '+(i+1)+':** '+e.hanzi+' — '+e.pinyinStandard+' — '+e.meaningVi,e.analysisVi,q.promptVi,...q.optionsVi.map((v,k)=>'- '+'ABC'[k]+'. '+v),'Đáp án dự kiến: '+'ABC'[q.correctIndex]+'. '+q.explanationVi)}
 }
 if(JSON.stringify(end[0].split('\n').map(l=>l.trimEnd()).filter(Boolean))!==JSON.stringify(expected))throw Error('Lesson Markdown differs from draft');
 return 12;
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 try{
  const args=process.argv.slice(2);
  if(!(args.length===0||(args.length===2&&args[0]==='--reference')))throw Error('Invalid arguments');
  const readText=p=>new TextDecoder('utf-8',{fatal:true}).decode(readFileSync(new URL('../'+p,import.meta.url)));
  const read=p=>JSON.parse(readText(p)),inputs=readInputs(read),draft=read('docs/HSK1_GRAMMAR_PARTIAL_BATCH_03.json'),prior=read('docs/HSK1_GRAMMAR_PARTIAL_BATCH_01.json'),prior02=read('docs/HSK1_GRAMMAR_PARTIAL_BATCH_02.json');
  const report=validatePartial03(draft,inputs,prior,prior02);
  report.markdownExamples=validatePartial03Markdown(draft,readText('docs/HSK1_GRAMMAR_PARTIAL_BATCH_03.md'));
  if(args.length){const stat=statSync(args[1]);if(!stat.isFile()||stat.size>8000000)throw Error('Invalid reference');const bytes=readFileSync(args[1]);if(bytes.length>8000000)throw Error('Invalid reference');report.sourceCheck=verifyPartial02Reference(draft,JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes)),s=>createHash('sha256').update(s,'utf8').digest('hex'),referenceProjection)}
  console.log(JSON.stringify(report,null,2));
 }catch{console.error('INVALID OR STALE HSK1 PARTIAL03 DRAFT / NOT IMPORTED / NOT APPROVED');process.exitCode=2}
}
