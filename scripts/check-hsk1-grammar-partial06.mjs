// Draft-only HSK1 partial06: parallel clauses and progressive markers. Never imports, migrates or approves.
import {readFileSync,statSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
import {referenceProjection} from './check-hsk1-crosswalk.mjs';
import {readInputs} from './check-hsk1-grammar-partial.mjs';
import {validatePinyinBoundaries} from './check-hsk1-grammar-partial-review.mjs';
import {verifyPartial02Reference} from './check-hsk1-grammar-partial02.mjs';
import {validatePartial05} from './check-hsk1-grammar-partial05.mjs';

export function validatePartial06(draft,inputs,prior,prior02,prior03,prior04,prior05,check05=validatePartial05,boundaries=validatePinyinBoundaries){
 const req=ok=>{if(!ok)throw Error('Invalid or stale HSK1 partial06 draft')};
 const exact=(x,k)=>x!==null&&typeof x==='object'&&!Array.isArray(x)&&Object.keys(x).sort().join('|')===[...k].sort().join('|');
 const str=x=>typeof x==='string'&&x.trim().length>0&&x.length<=2000&&x===x.normalize('NFC');
 const clean=s=>s.normalize('NFC').replace(/[\p{P}\s]/gu,'');
 const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 req(check05(prior05,inputs,prior,prior02,prior03,prior04).integrity==='PASS');
 req(exact(draft,['format','batch','status','ordinalPolicy','source','units'])&&draft.format==='pvt-hsk1-grammar-partial-batch-v1'&&draft.batch==='06'&&draft.status==='draft-not-approved'&&draft.ordinalPolicy==='reference-id-only');
 const src=draft.source;
 req(exact(src,['pdfPage','grammarReferenceSha256','referenceProjectionSha256'])&&src.pdfPage===388&&src.grammarReferenceSha256===inputs.reverse.source.referenceSha256&&src.referenceProjectionSha256===inputs.crosswalk.source.referenceProjectionSha256&&/^[a-f0-9]{64}$/.test(src.grammarReferenceSha256)&&/^[a-f0-9]{64}$/.test(src.referenceProjectionSha256));
 // Editorial anchors bind the question to its specific sentence, context and complete choices.
 const expected=[["R1-388-02","……，也……",[["parallel-ye",4,[{"index":5,"hanzi":"也"}],1,"Cùng sở thích","爸爸喜欢喝茶，妈妈也喜欢喝茶。","Nói về sở thích của bố và mẹ.","Hai vế có quan hệ gì?",["Nguyên nhân và kết quả","Cùng sở thích","Hai lựa chọn loại trừ nhau"]],["parallel-ye",4,[{"index":5,"hanzi":"也"}],0,"会","弟弟会写汉字，妹妹也会写汉字。","Giới thiệu khả năng viết của hai em.","Trong vế sau, 也 đứng trước thành phần nào?",["会","妹妹","汉字"]],["parallel-ye",5,[{"index":8,"hanzi":"也"}],2,"Quyển sách kia cũng đắt","这本书很贵，那本书也很贵。","So sánh giá hai quyển sách.","也很贵 cho biết gì về quyển sách thứ hai?",["Quyển sách kia rẻ hơn","Hai quyển chắc chắn có cùng giá","Quyển sách kia cũng đắt"]]]],["R1-388-03","……，还……",[["parallel-hai",4,[{"index":4,"hanzi":"还"}],2,"Muốn mua máy tính","我想买手机，还想买电脑。","Liệt kê những món muốn mua.","Câu 我想买手机，还想买电脑 bổ sung dự định nào ở vế sau?",["Đã mua thêm máy tính","Muốn trả lại máy tính","Muốn mua máy tính"]],["parallel-hai",4,[{"index":4,"hanzi":"还"}],1,"Biết viết chữ Hán","姐姐会唱歌，还会写汉字。","Nói về hai khả năng của chị gái.","Vế sau bổ sung khả năng nào của chị gái?",["Biết đọc chữ Hán","Biết viết chữ Hán","Đang viết chữ Hán"]],["parallel-hai",5,[{"index":5,"hanzi":"还"}],0,"Có thêm một thông tin về gia đình","他有一个姐姐，还有一个哥哥。","Giới thiệu anh chị em của một người.","还 ở đây biểu thị điều gì?",["Có thêm một thông tin về gia đình","Trả lại một vật","Hành động đang tiếp diễn"]]]],["R1-388-06","……在/正在+动词",[["progressive-zai",null,[{"index":1,"hanzi":"在"}],1,"Biểu thị đang thực hiện hành động","妹妹在喝水。","Nhìn thấy em gái đang uống nước.","在 trong câu này có chức năng nào?",["Nêu địa điểm","Biểu thị đang thực hiện hành động","Nối hai danh từ"]],["progressive-zhengzai",null,[{"index":1,"hanzi":"正在"}],2,"正在","我们正在学习汉语。","Trả lời về hoạt động hiện tại của nhóm.","Thành phần nào trực tiếp biểu thị tiếp diễn?",["我们","汉语","正在"]],["progressive-zhengzai",null,[{"index":1,"hanzi":"正在"}],0,"Đang gọi điện thoại","哥哥正在打电话。","Thấy anh trai đang nói qua điện thoại.","哥哥正在打电话 cho biết điều gì tại thời điểm đang nói?",["Đang gọi điện thoại","Anh trai đã gọi điện xong","Anh trai sắp gọi điện"]]]],["R1-388-07","……在/正在+动词……+呢",[["progressive-zai-ne",null,[{"index":1,"hanzi":"在"},{"index":4,"hanzi":"呢"}],0,"在 trước động từ, 呢 cuối câu","她在看电影呢。","Nói cho người hỏi biết cô ấy đang xem phim.","在 và 呢 xuất hiện ở đâu?",["在 trước động từ, 呢 cuối câu","Cả hai trước động từ","Cả hai sau tân ngữ"]],["progressive-zhengzai-ne",null,[{"index":1,"hanzi":"正在"},{"index":4,"hanzi":"呢"}],2,"Nhấn tình huống đang diễn ra","弟弟正在吃包子呢。","Báo cho người khác biết em trai đang ăn.","Khi nói 弟弟正在吃包子呢 để trả lời về hoạt động hiện tại, 呢 có vai trò gì?",["Đặt câu hỏi về món ăn","Đánh dấu việc ăn đã kết thúc","Nhấn tình huống đang diễn ra"]],["progressive-zhengzai-ne",null,[{"index":1,"hanzi":"正在"},{"index":4,"hanzi":"呢"}],1,"Tôi đang viết chữ Hán","我正在写汉字呢。","Trả lời người đang hỏi bạn làm gì.","Câu trên là lời kể về điều gì?",["Tôi không viết chữ Hán","Tôi đang viết chữ Hán","Tôi đã viết xong chữ Hán"]]]],["R1-388-08","……呢",[["progressive-ne-only",null,[{"index":3,"hanzi":"呢"}],2,"Mẹ đang xem tivi","妈妈看电视呢。","Trả lời câu hỏi mẹ đang làm gì lúc này.","Trong ngữ cảnh này, câu diễn đạt điều gì?",["Mẹ muốn mua tivi","Hỏi tivi ở đâu","Mẹ đang xem tivi"]],["progressive-ne-only",null,[{"index":2,"hanzi":"呢"}],0,"呢","爸爸打电话呢。","Trả lời câu hỏi bố đang làm gì ngay lúc nói, trong tình huống đang gọi điện.","Trong 爸爸打电话呢, từ nào là trợ từ ngữ khí đứng cuối lời kể?",["呢","爸爸","打电话"]],["progressive-ne-only",null,[{"index":3,"hanzi":"呢"}],1,"Vì lời kể hành động có 呢 và ngữ cảnh đang xảy ra","他们唱歌呢。","Nghe thấy họ đang hát và nói cho bạn biết.","Với ngữ cảnh nghe thấy họ hát ngay lúc nói, vì sao 他们唱歌呢 được hiểu là tiếp diễn?",["Vì 呢 đánh dấu hành động đã xong","Vì lời kể hành động có 呢 và ngữ cảnh đang xảy ra","Vì mọi câu có 呢 đều biểu thị tiếp diễn"]]]]];
 const covered=new Set([...prior.units,...prior02.units,...prior03.units,...prior04.units,...prior05.units].map(u=>u.reverseId));
 req(covered.size===25&&inputs.reverse.items.filter(r=>r.state==='partial').length===35&&expected.every(([id])=>!covered.has(id)&&inputs.reverse.items.filter(x=>x.id===id&&x.page===388&&x.state==='partial'&&Array.isArray(x.refs)&&x.refs.length>0).length===1));
 const ids=new Set(),sentences=new Set(),wordIds=new Map(),hanziIds=new Map(),used=new Set(),keys=[0,0,0];
 function add(id){req(str(id)&&!ids.has(id));ids.add(id)}
 function remember(t){req(Number.isInteger(t.referenceId)&&t.referenceId>=1&&t.referenceId<=300&&str(t.hanzi)&&str(t.pinyin)&&(!wordIds.has(t.referenceId)||wordIds.get(t.referenceId)===t.hanzi+'|'+t.pinyin)&&(!hanziIds.has(t.hanzi)||hanziIds.get(t.hanzi)===t.referenceId));wordIds.set(t.referenceId,t.hanzi+'|'+t.pinyin);hanziIds.set(t.hanzi,t.referenceId)}
 for(const l of inputs.catalog.lessons){add(l.id);for(const item of [...l.words,...l.questions])add(item.id)}
 for(const batch of [inputs.batch01,inputs.batch02,inputs.production,prior,prior02,prior03,prior04,prior05]){
  req(batch.status==='draft-not-approved');
  for(const u of batch.units??batch.tasks){add(u.id);for(const e of u.examples??u.samples){add(e.id);req(!sentences.has(clean(e.hanzi)));sentences.add(clean(e.hanzi));for(const t of e.tokens)if(!t.grammarOnly)remember(t)}for(const q of u.questions??[])add(q.id)}
 }
 const priorExamples=sentences.size;
 req(Array.isArray(draft.units)&&draft.units.length===5);
 let examples=0,questions=0,tokens=0,clauseBoundaries=0,markerAnchors=0;
 for(const [i,u] of draft.units.entries()){
  const id='hsk1-grammar-partial-'+(i+26),[reverseId,target,anchors]=expected[i];
  req(exact(u,['id','reverseId','status','title','focus','targets','goal','pattern','explanation','pitfall','remaining','examples','questions'])&&u.id===id&&u.reverseId===reverseId&&u.status==='draft'&&eq(u.targets,[target])&&['title','focus','goal','pattern','explanation','pitfall','remaining'].every(k=>str(u[k])));
  add(id);req(Array.isArray(u.examples)&&u.examples.length===anchors.length&&Array.isArray(u.questions)&&u.questions.length===anchors.length);
  for(const [j,e] of u.examples.entries()){
   const [role,split,markers,correctIndex,answer,sentence,context,prompt,options]=anchors[j];
   req(exact(e,['id','hanzi','pinyinStandard','contextVi','meaningVi','analysisVi','tokens','role','split','markers'])&&e.id===id+'-ex-'+(j+1)&&e.role===role&&['hanzi','pinyinStandard','contextVi','meaningVi','analysisVi'].every(k=>str(e[k]))&&/^\p{Script=Han}+$/u.test(clean(e.hanzi))&&Array.isArray(e.tokens)&&e.tokens.length>=2&&e.tokens.length<=20);
   add(e.id);req(!sentences.has(clean(e.hanzi)));sentences.add(clean(e.hanzi));examples++;
   for(const t of e.tokens){req(exact(t,['hanzi','referenceId','pinyin'])&&/^\p{Script=Han}+$/u.test(t.hanzi)&&/^[\p{Script=Latin}\p{M}’'\s]+$/u.test(t.pinyin));remember(t);used.add(t.referenceId);tokens++}
   // In this batch, the comma is pinned to the exact token boundary in both scripts.
   req(e.split===split&&(split===null||(Number.isInteger(split)&&split>=2&&split<=e.tokens.length-2)));
   const render=(parts,sep,join)=>split===null?parts.join(join):parts.slice(0,split).join(join)+sep+parts.slice(split).join(join);
   const hz=render(e.tokens.map(t=>t.hanzi),'，','')+'。';
   const py=render(e.tokens.map(t=>t.pinyin),', ',' ');
   req(e.hanzi===hz&&e.pinyinStandard===py[0].toUpperCase()+py.slice(1)+'.');
   // Editorial anchors, not a parser; disallow extra or misplaced target particles.
   const actual=e.tokens.flatMap((t,k)=>['也','还','在','正在','呢'].includes(t.hanzi)?[{index:k,hanzi:t.hanzi}]:[]);
   req(Array.isArray(e.markers)&&eq(e.markers,markers)&&eq(actual,markers));
   if(split!==null){req(actual.every(t=>t.index>=split));clauseBoundaries++}
   markerAnchors+=actual.length;
   const q=u.questions[j];req(exact(q,['id','exampleId','promptVi','optionsVi','correctIndex','explanationVi'])&&q.id===id+'-q-'+(j+1)&&q.exampleId===e.id&&str(q.promptVi)&&str(q.explanationVi)&&Array.isArray(q.optionsVi)&&q.optionsVi.length===3&&q.optionsVi.every(str)&&new Set(q.optionsVi.map(x=>x.trim().toLowerCase())).size===3&&Number.isInteger(q.correctIndex)&&q.correctIndex>=0&&q.correctIndex<3);
   // Questions are meaning/function checks, so options are not required to be token slices.
   req(q.correctIndex===correctIndex&&q.optionsVi[q.correctIndex]===answer&&e.hanzi===sentence&&e.contextVi===context&&q.promptVi===prompt&&eq(q.optionsVi,options));
   add(q.id);keys[q.correctIndex]++;questions++;
  }
 }
 req(examples===15&&questions===15&&eq(keys,[5,5,5])&&clauseBoundaries===6&&markerAnchors===18&&boundaries(draft)===15);
 return {integrity:'PASS',sourceCheck:'NOT_RUN',ordinalPolicy:'reference-id-only',partialUnitsDraftedThisBatch:5,partialUnitsWithDrafts:30,remainingPartialUnitsWithoutDrafts:5,examples,questions,tokens,distinctReferenceIds:used.size,clauseBoundaries,markerAnchors,priorExamples,pinyinBoundaries:15,keyPositions:keys,reviewStatus:'PENDING',approval:'NOT IMPORTED / NOT APPROVED'};
}

export function lessonLines(draft){
 const lines=[];
 for(const u of draft.units){
  lines.push('### '+u.id+' — '+u.title+' ('+u.reverseId+')','**Mục tiêu:** '+u.goal,'**Mẫu:** '+u.pattern,u.explanation,'**Lưu ý:** '+u.pitfall,'**Phần còn thiếu:** '+u.remaining);
  for(const [i,e] of u.examples.entries()){
   const q=u.questions[i];
   lines.push('**Ngữ cảnh '+(i+1)+':** '+e.contextVi,'**Ví dụ '+(i+1)+':** '+e.hanzi+' — '+e.pinyinStandard+' — '+e.meaningVi,'**Dấu hiệu:** '+e.markers.map(t=>t.hanzi+' @'+t.index).join(', ')+'; '+e.role+'; ngắt vế: '+(e.split===null?'không':e.split)+'.',e.analysisVi,q.promptVi,...q.optionsVi.map((v,k)=>'- '+'ABC'[k]+'. '+v),'Đáp án dự kiến: '+'ABC'[q.correctIndex]+'. '+q.explanationVi);
  }
 }
 return lines;
}
export function validatePartial06Markdown(draft,md){
 const begin=md.split('\n## Bài giảng dự thảo\n');
 if(begin.length!==2)throw Error('Missing lesson section');
 const end=begin[1].split('\n## Kiểm định và giới hạn\n');
 if(end.length!==2||JSON.stringify(end[0].split('\n').map(l=>l.trimEnd()).filter(Boolean))!==JSON.stringify(lessonLines(draft)))throw Error('Lesson Markdown differs from draft');
 return 15;
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 try{
  const args=process.argv.slice(2);
  if(!(args.length===0||(args.length===2&&args[0]==='--reference')))throw Error('Invalid arguments');
  const readText=p=>new TextDecoder('utf-8',{fatal:true}).decode(readFileSync(new URL('../'+p,import.meta.url)));
  const read=p=>JSON.parse(readText(p)),inputs=readInputs(read),draft=read('docs/HSK1_GRAMMAR_PARTIAL_BATCH_06.json'),prior=read('docs/HSK1_GRAMMAR_PARTIAL_BATCH_01.json'),prior02=read('docs/HSK1_GRAMMAR_PARTIAL_BATCH_02.json'),prior03=read('docs/HSK1_GRAMMAR_PARTIAL_BATCH_03.json'),prior04=read('docs/HSK1_GRAMMAR_PARTIAL_BATCH_04.json'),prior05=read('docs/HSK1_GRAMMAR_PARTIAL_BATCH_05.json');
  const report=validatePartial06(draft,inputs,prior,prior02,prior03,prior04,prior05);
  report.markdownExamples=validatePartial06Markdown(draft,readText('docs/HSK1_GRAMMAR_PARTIAL_BATCH_06.md'));
  if(args.length){const stat=statSync(args[1]);if(!stat.isFile()||stat.size>8000000)throw Error('Invalid reference');const bytes=readFileSync(args[1]);if(bytes.length>8000000)throw Error('Invalid reference');report.sourceCheck=verifyPartial02Reference(draft,JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes)),s=>createHash('sha256').update(s,'utf8').digest('hex'),referenceProjection)}
  console.log(JSON.stringify(report,null,2));
 }catch{console.error('INVALID OR STALE HSK1 PARTIAL06 DRAFT / NOT IMPORTED / NOT APPROVED');process.exitCode=2}
}
