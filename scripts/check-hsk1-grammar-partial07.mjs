// Draft-only HSK1 partial07. Read-only; never imports, migrates or approves.
import {readFileSync,statSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
import {referenceProjection} from './check-hsk1-crosswalk.mjs';
import {readInputs} from './check-hsk1-grammar-partial.mjs';
import {validatePinyinBoundaries} from './check-hsk1-grammar-partial-review.mjs';
import {verifyPartial02Reference} from './check-hsk1-grammar-partial02.mjs';
import {validatePartial06} from './check-hsk1-grammar-partial06.mjs';

const req=ok=>{if(!ok)throw Error('Invalid or stale HSK1 partial07 draft')};
const exact=(x,k)=>x!==null&&typeof x==='object'&&!Array.isArray(x)&&Object.keys(x).sort().join('|')===[...k].sort().join('|');
const str=x=>typeof x==='string'&&x.trim().length>0&&x.length<=2000&&x===x.normalize('NFC');
const clean=s=>s.normalize('NFC').replace(/[\p{P}\s]/gu,'');
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);

// Deliberately restricted numeric reader for these eight price/clock exercises, not general Chinese numerals.
export function readSmallNumber(s){
 const digits='零一二三四五六七八九';
 if(s==='两')return 2;
 if(s==='一百')return 100;
 if(s.length===1&&digits.includes(s))return digits.indexOf(s);
 const match=/^([二三四五六七八九]?)十([一二三四五六七八九]?)$/.exec(s);
 if(match)return (match[1]?digits.indexOf(match[1]):1)*10+(match[2]?digits.indexOf(match[2]):0);
 throw Error('Number outside exercise grammar');
}
export function numericValue(kind,s,contextPeriod=null){
 req(typeof s==='string');
 if(kind==='money-fen'){
  req(contextPeriod===null);
  const match=/^([一二三四五六七八九两十百]+)(元|块)(钱|[一二三四五六七八九])?$/.exec(s);
  req(match&&(!match[3]||match[2]==='块'));
  const fraction=match[3]&&match[3]!=='钱'?readSmallNumber(match[3])*10:0;
  return readSmallNumber(match[1])*100+fraction;
 }
 if(kind==='clock-minute'){
  // For these exercises, minutes since midnight require an explicit period or a declared context.
  // 12 o'clock (noon/midnight) is deliberately outside this small parser's scope.
  const match=/^(上午|下午|晚上)?([一二三四五六七八九两十]+)点(?:(半)|((?:零[一二三四五六七八九]|[一二三四五六七八九十]+))分)?$/.exec(s);
  req(match);
  const hour=readSmallNumber(match[2]);let minute=0;
  if(match[3])minute=30;
  else if(match[4])minute=readSmallNumber(match[4][0]==='零'?match[4].slice(1):match[4]);
  req(hour>=1&&hour<=11&&minute>=0&&minute<60);
  req(match[1]?contextPeriod===null:(contextPeriod==='am'||contextPeriod==='pm'));
  const pm=match[1]?match[1]==='下午'||match[1]==='晚上':contextPeriod==='pm';
  return (hour+(pm?12:0))*60+minute;
 }
 throw Error('Invalid numeric kind');
}
// Compare canonical numeric values, not the spelling of options; independent of editorial anchors.
export function validateNumericOptions(kind,value,options,index){
 req((kind==='money-fen'||kind==='clock-minute')&&Number.isSafeInteger(value)&&value>=0&&Array.isArray(options)&&options.length===3&&Number.isInteger(index)&&index>=0&&index<3);
 const values=options.map(s=>{
  req(typeof s==='string');
  if(kind==='money-fen'){
   const m=/^(\d+)(?:,(\d{1,2}))? tệ$/.exec(s);req(m);
   const n=Number(m[1])*100+Number((m[2]??'').padEnd(2,'0'));req(Number.isSafeInteger(n));return n;
  }
  const m=/^(\d{2}):(\d{2})$/.exec(s);req(m&&Number(m[1])<24&&Number(m[2])<60);return Number(m[1])*60+Number(m[2]);
 });
 req(new Set(values).size===3&&values[index]===value);
 return values;
}
export function validatePartial07(draft,inputs,prior,prior02,prior03,prior04,prior05,prior06,check06=validatePartial06,boundaries=validatePinyinBoundaries){
 req(check06(prior06,inputs,prior,prior02,prior03,prior04,prior05).integrity==='PASS');
 req(exact(draft,['format','batch','status','ordinalPolicy','source','units'])&&draft.format==='pvt-hsk1-grammar-partial-batch-v1'&&draft.batch==='07'&&draft.status==='draft-not-approved'&&draft.ordinalPolicy==='reference-id-only');
 const src=draft.source;
 req(exact(src,['pdfPages','grammarReferenceSha256','referenceProjectionSha256'])&&eq(src.pdfPages,[387,388])&&src.grammarReferenceSha256===inputs.reverse.source.referenceSha256&&src.referenceProjectionSha256===inputs.crosswalk.source.referenceProjectionSha256&&/^[a-f0-9]{64}$/.test(src.grammarReferenceSha256)&&/^[a-f0-9]{64}$/.test(src.referenceProjectionSha256));
 const expected=[["R1-387-13",387,"动词+动量补语",[["brief-action","我想看一下这本书。",{"start":3,"end":4,"hanzi":"一下"},null,"Xin xem qua sách của người khác.","Trong 我想看一下这本书, 看一下 diễn đạt ý gì?",["Đã đọc xong sách","Muốn xem qua, không xác định chính xác số lần","Muốn mua một quyển sách"],1],["softened-request","你听一下。",{"start":2,"end":3,"hanzi":"一下"},null,"Mời người bên cạnh nghe thử một âm thanh.","Người nói đang muốn người nghe làm gì?",["Nghe rồi nhắc lại nguyên văn","Nghe đúng một phút","Nghe thử một chút"],2],["event-count","我看了两回。",{"start":3,"end":5,"hanzi":"两回"},null,"Đáp lại câu hỏi về số lần đã xem một đoạn phim.","两回 ở đây biểu thị gì?",["Hai lần xem","Hai đồ vật","Hai giờ"],0]]],["R1-387-18",387,"陈述句",[["declarative-affirmative","我在学校学习。",null,null,"Giới thiệu nơi mình học.","Câu này có chức năng giao tiếp chính nào?",["Yêu cầu người khác học","Hỏi trường ở đâu","Trình bày thông tin"],2],["declarative-negative","她不喜欢茶。",null,null,"Nói về sở thích của cô ấy.","Câu này thuộc dạng nào?",["Câu trần thuật phủ định","Câu hỏi","Câu cấm đoán"],0],["declarative-identification","他是学生。",null,null,"Giới thiệu một người đang học.","Chức năng của câu trong ngữ cảnh này là gì?",["Yêu cầu ai đó học","Xác nhận thông tin về một người","Hỏi danh tính"],1],["declarative-nominal","他九岁。",null,null,"Giới thiệu tuổi của một cậu bé.","Vì sao câu là trần thuật?",["Vì mọi câu đều cần 是","Vì câu dùng để hỏi tuổi","Vì câu nêu thông tin về tuổi"],2]]],["R1-387-22",387,"祈使句",[["imperative-invitation","请喝茶。",{"start":0,"end":1,"hanzi":"请"},null,"Chủ nhà mời khách dùng trà.","Người nói đang làm gì?",["Mời người nghe uống trà","Hỏi người nghe có thích trà không","Kể rằng mình uống trà"],0],["imperative-negative","不要看电视！",{"start":0,"end":1,"hanzi":"不要"},null,"Nhắc một em nhỏ không xem tivi trong giờ học.","不要 biểu thị gì trong câu này?",["Người nói không thích tivi","Ngăn người nghe xem tivi","Hỏi tivi ở đâu"],1],["imperative-suggestion","你明天来吧。",{"start":3,"end":4,"hanzi":"吧"},null,"Đề nghị người nghe đến vào ngày mai.","Trong 你明天来吧, người nói muốn người nghe làm gì?",["Hỏi hôm nay là ngày gì","Thông báo người nghe đã đến","Đề nghị đến vào ngày mai"],2]]],["R1-388-09",388,"钱数表示法",[["money-colloquial","这个杯子两块钱。",{"start":2,"end":5,"hanzi":"两块钱"},{"kind":"money-fen","value":200,"contextPeriod":null},"Giá giả định của một chiếc cốc.","Chiếc cốc giá bao nhiêu?",["20 tệ","2 tệ","0,2 tệ"],1],["money-yuan","这本书二十元。",{"start":3,"end":6,"hanzi":"二十元"},{"kind":"money-fen","value":2000,"contextPeriod":null},"Giá giả định trên nhãn sách.","Số tiền được nói đến là bao nhiêu?",["20 tệ","2 tệ","12 tệ"],0],["money-ellipsis","那个面包五块八。",{"start":2,"end":5,"hanzi":"五块八"},{"kind":"money-fen","value":580,"contextPeriod":null},"Người bán nói giá bánh mì bằng dạng rút gọn.","五块八 tương ứng với giá nào?",["5,08 tệ","58 tệ","5,80 tệ"],2],["money-yuan","这件衣服一百元。",{"start":3,"end":6,"hanzi":"一百元"},{"kind":"money-fen","value":10000,"contextPeriod":null},"Giá giả định ghi trên nhãn quần áo.","Giá món quần áo là bao nhiêu?",["100 tệ","10 tệ","1 tệ"],0]]],["R1-388-12",388,"钟点表示法",[["clock-hour","我下午两点去学校。",{"start":1,"end":4,"hanzi":"下午两点"},{"kind":"clock-minute","value":840,"contextPeriod":null},"Nói kế hoạch đi học vào buổi chiều.","Người nói đi đến trường lúc mấy giờ?",["02:00","14:00","12:00"],1],["clock-half","爸爸晚上八点半回家。",{"start":1,"end":5,"hanzi":"晚上八点半"},{"kind":"clock-minute","value":1230,"contextPeriod":null},"Nói giờ bố về nhà trong một ngày giả định.","Bố về nhà lúc nào?",["08:30","20:00","20:30"],2],["clock-zero-minute","现在七点零三分。",{"start":1,"end":6,"hanzi":"七点零三分"},{"kind":"clock-minute","value":423,"contextPeriod":"am"},"Tình huống giả định buổi sáng, đọc đồng hồ.","Nếu đang là buổi sáng như ngữ cảnh đã cho, đồng hồ chỉ mấy giờ?",["07:30","07:03","07:13"],1],["clock-minute","我们上午十点二十分见。",{"start":1,"end":7,"hanzi":"上午十点二十分"},{"kind":"clock-minute","value":620,"contextPeriod":null},"Hẹn gặp nhau vào buổi sáng.","Giờ hẹn là bao nhiêu?",["10:20","10:02","22:10"],0]]]];
 const previous=[prior,prior02,prior03,prior04,prior05,prior06];
 const covered=new Set(previous.flatMap(b=>b.units.map(u=>u.reverseId))),partial=inputs.reverse.items.filter(r=>r.state==='partial');
 req(covered.size===30&&partial.length===35&&new Set(partial.map(r=>r.id)).size===35);
 req(expected.every(([id,page])=>!covered.has(id)&&partial.filter(r=>r.id===id&&r.page===page&&Array.isArray(r.refs)&&r.refs.length>0).length===1));
 const all=new Set([...covered,...expected.map(x=>x[0])]);req(all.size===35&&partial.every(r=>all.has(r.id)));
 const ids=new Set(),sentences=new Set(),wordIds=new Map(),hanziIds=new Map(),used=new Set(),keys=[0,0,0];
 function add(id){req(str(id)&&!ids.has(id));ids.add(id)}
 function remember(t){req(Number.isInteger(t.referenceId)&&t.referenceId>=1&&t.referenceId<=300&&str(t.hanzi)&&str(t.pinyin)&&(!wordIds.has(t.referenceId)||wordIds.get(t.referenceId)===t.hanzi+'|'+t.pinyin)&&(!hanziIds.has(t.hanzi)||hanziIds.get(t.hanzi)===t.referenceId));wordIds.set(t.referenceId,t.hanzi+'|'+t.pinyin);hanziIds.set(t.hanzi,t.referenceId)}
 for(const l of inputs.catalog.lessons){add(l.id);for(const item of [...l.words,...l.questions])add(item.id)}
 for(const batch of [inputs.batch01,inputs.batch02,inputs.production,...previous]){
  req(batch.status==='draft-not-approved');
  for(const u of batch.units??batch.tasks){add(u.id);for(const e of u.examples??u.samples){add(e.id);req(!sentences.has(clean(e.hanzi)));sentences.add(clean(e.hanzi));for(const t of e.tokens)if(!t.grammarOnly)remember(t)}for(const q of u.questions??[])add(q.id)}
 }
 const priorExamples=sentences.size;
 req(Array.isArray(draft.units)&&draft.units.length===5);
 let examples=0,questions=0,tokens=0,spans=0,numericChecks=0;
 for(const [i,u] of draft.units.entries()){
  const id='hsk1-grammar-partial-'+(i+31),[reverseId,page,target,anchors]=expected[i];
  req(exact(u,['id','reverseId','page','status','title','focus','targets','goal','pattern','explanation','pitfall','remaining','examples','questions'])&&u.id===id&&u.reverseId===reverseId&&u.page===page&&u.status==='draft'&&eq(u.targets,[target])&&['title','focus','goal','pattern','explanation','pitfall','remaining'].every(k=>str(u[k])));
  add(id);req(Array.isArray(u.examples)&&u.examples.length===anchors.length&&Array.isArray(u.questions)&&u.questions.length===anchors.length);
  for(const [j,e] of u.examples.entries()){
   const [role,sentence,span,numeric,context,prompt,options,correctIndex]=anchors[j];
   req(exact(e,['id','hanzi','pinyinStandard','contextVi','meaningVi','analysisVi','tokens','role','span','numeric'])&&e.id===id+'-ex-'+(j+1)&&e.role===role&&e.hanzi===sentence&&e.contextVi===context&&eq(e.span,span)&&eq(e.numeric,numeric)&&['hanzi','pinyinStandard','contextVi','meaningVi','analysisVi'].every(k=>str(e[k]))&&Array.isArray(e.tokens)&&e.tokens.length>=2&&e.tokens.length<=20);
   add(e.id);req(!sentences.has(clean(e.hanzi)));sentences.add(clean(e.hanzi));examples++;
   for(const t of e.tokens){req(exact(t,['hanzi','referenceId','pinyin'])&&/^\p{Script=Han}+$/u.test(t.hanzi)&&/^[\p{Script=Latin}\p{M}’'\s]+$/u.test(t.pinyin));remember(t);used.add(t.referenceId);tokens++}
   const py=e.tokens.map(t=>t.pinyin).join(' '),punct=e.hanzi.endsWith('！')?'！':'。';
   req(e.hanzi===e.tokens.map(t=>t.hanzi).join('')+punct&&e.pinyinStandard===py[0].toUpperCase()+py.slice(1)+(punct==='！'?'!':'.'));
   if(span!==null){req(exact(span,['start','end','hanzi'])&&Number.isInteger(span.start)&&Number.isInteger(span.end)&&span.start>=0&&span.end>span.start&&span.end<=e.tokens.length&&span.hanzi===e.tokens.slice(span.start,span.end).map(t=>t.hanzi).join(''));spans++}
   if(numeric!==null){req(span!==null&&exact(numeric,['kind','value','contextPeriod'])&&Number.isSafeInteger(numeric.value)&&numericValue(numeric.kind,span.hanzi,numeric.contextPeriod)===numeric.value);numericChecks++}
   const q=u.questions[j];req(exact(q,['id','exampleId','promptVi','optionsVi','correctIndex','explanationVi'])&&q.id===id+'-q-'+(j+1)&&q.exampleId===e.id&&str(q.promptVi)&&str(q.explanationVi)&&Array.isArray(q.optionsVi)&&q.optionsVi.length===3&&q.optionsVi.every(str)&&new Set(q.optionsVi.map(x=>x.trim().toLowerCase())).size===3&&q.correctIndex===correctIndex&&q.promptVi===prompt&&eq(q.optionsVi,options));
   if(numeric!==null)validateNumericOptions(numeric.kind,numeric.value,q.optionsVi,q.correctIndex);
   add(q.id);keys[q.correctIndex]++;questions++;
  }
 }
 req(examples===18&&questions===18&&eq(keys,[6,6,6])&&spans===14&&numericChecks===8&&boundaries(draft)===18);
 return {integrity:'PASS',sourceCheck:'NOT_RUN',ordinalPolicy:'reference-id-only',partialUnitsDraftedThisBatch:5,partialUnitsWithDrafts:35,remainingPartialUnitsWithoutDrafts:0,examples,questions,tokens,distinctReferenceIds:used.size,spans,numericChecks,priorExamples,pinyinBoundaries:18,keyPositions:keys,reviewStatus:'PENDING',approval:'NOT IMPORTED / NOT APPROVED'};
}
export function lessonLines(draft){
 const lines=[];
 for(const u of draft.units){
  lines.push('### '+u.id+' — '+u.title+' ('+u.reverseId+'; PDF '+u.page+')','**Mục tiêu:** '+u.goal,'**Mẫu:** '+u.pattern,u.explanation,'**Lưu ý:** '+u.pitfall,'**Phần còn thiếu:** '+u.remaining);
  for(const [i,e] of u.examples.entries()){
   const q=u.questions[i];
   lines.push('**Ngữ cảnh '+(i+1)+':** '+e.contextVi,'**Ví dụ '+(i+1)+':** '+e.hanzi+' — '+e.pinyinStandard+' — '+e.meaningVi,'**Phân tích:** '+e.role+'; span '+(e.span?e.span.hanzi+' ['+e.span.start+', '+e.span.end+')':'cả câu')+'; giá trị '+(e.numeric?e.numeric.kind+'='+e.numeric.value+(e.numeric.contextPeriod?'; contextPeriod='+e.numeric.contextPeriod:''):'không áp dụng')+'.',e.analysisVi,q.promptVi,...q.optionsVi.map((v,k)=>'- '+'ABC'[k]+'. '+v),'Đáp án dự kiến: '+'ABC'[q.correctIndex]+'. '+q.explanationVi);
  }
 }
 return lines;
}
export function validatePartial07Markdown(draft,md){
 const begin=md.split('\n## Bài giảng dự thảo\n');req(begin.length===2);
 const end=begin[1].split('\n## Kiểm định và giới hạn\n');
 req(end.length===2&&eq(end[0].split('\n').map(l=>l.trimEnd()).filter(Boolean),lessonLines(draft)));
 return 18;
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 try{
  const args=process.argv.slice(2);req(args.length===0||(args.length===2&&args[0]==='--reference'));
  const readText=p=>new TextDecoder('utf-8',{fatal:true}).decode(readFileSync(new URL('../'+p,import.meta.url)));
  const read=p=>JSON.parse(readText(p)),inputs=readInputs(read),draft=read('docs/HSK1_GRAMMAR_PARTIAL_BATCH_07.json'),prior=Array.from({length:6},(_,i)=>read('docs/HSK1_GRAMMAR_PARTIAL_BATCH_0'+(i+1)+'.json'));
  const report=validatePartial07(draft,inputs,...prior);
  report.markdownExamples=validatePartial07Markdown(draft,readText('docs/HSK1_GRAMMAR_PARTIAL_BATCH_07.md'));
  if(args.length){const stat=statSync(args[1]);req(stat.isFile()&&stat.size<=8000000);const bytes=readFileSync(args[1]);req(bytes.length<=8000000);report.sourceCheck=verifyPartial02Reference(draft,JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes)),s=>createHash('sha256').update(s,'utf8').digest('hex'),referenceProjection)}
  console.log(JSON.stringify(report,null,2));
 }catch{console.error('INVALID OR STALE HSK1 PARTIAL07 DRAFT / NOT IMPORTED / NOT APPROVED');process.exitCode=2}
}
