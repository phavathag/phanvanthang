// CT12 draft-only canonical structural and projection checks, not linguistic approval.
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
const source={"syllabusSha256":"d8b6646599bc9a0c9616a4cb06d4b37461f8792f70a3171016d00fcd8eda09ad","abilitySha256":"2f9ecd7d0b9c08248be3ed624d267bd94e131d61c44d9cbdcec01739505b6427","cedictSha256":"0bebc525e59022a5992b0c99c70585c75b71620ac0e3c2875fd188a21937872c","taskPdfPages":[6,7],"taskPrintedPages":[3,4],"taskGroups":[5,8],"targets":["T05.3","T05.4","T08.4"],"grammarPdfPages":[386,387],"pins":[{"path":"docs/HSK1_COMMUNICATIVE_COVERAGE.json","gitBlob":"2f34d676689ddfe92685170fde843ba23d6a625900010182e3919b5bafc412e6"},{"path":"docs/HSK1_COMMUNICATIVE_COVERAGE_DELTA_CT08_11.json","gitBlob":"f079e2a2c5028c5560d12a63d242350eeddddb0df3f614c0d5c425b568880abd"},{"path":"docs/HSK1_TASK_BRIDGE_02.json","gitBlob":"0884de7676d641caef3a4c529312bed9c8283570c46906a714899d56bf825253"},{"path":"docs/HSK1_TASK_BRIDGE_02_REVISION4.json","gitBlob":"ff7736292cd771904360eb19b5e16e7409b37b153bfe319ac8c0e75db085ef6a"},{"path":"docs/HSK1_TASK_BRIDGE_09.json","gitBlob":"94465827e84a6aecf3186aad43b8b060ac4609d7abf40f0cf983eeb23c96a933"},{"path":"docs/HSK1_GRAMMAR_PRODUCTION.json","gitBlob":"c3a9efd5355a99e021e7a621e876e6f138f91a2ebe16fc841cc22e2e4d2e2194"}]};
const lex=[["请问",166,84,"qǐngwèn",101956,"qing3 wen4","Xin hỏi (lời mở đầu lịch sự)"],["超市",19,80,"chāoshì",104873,"chao1 shi4","siêu thị"],["电影院",38,80,"diànyǐngyuàn",117343,"dian4 ying3 yuan4","rạp chiếu phim"],["在",272,86,"zài",24966,"zai4","ở, nằm tại"],["哪儿",134,83,"nǎr",21863,"na3 r5","ở đâu"],["学校",250,86,"xuéxiào",31820,"xue2 xiao4","trường học"],["前",163,84,"qián",14428,"qian2","phía trước (thành tố phương vị)"],["后",80,81,"hòu",40089,"hou4","phía sau (thành tố phương vị)"],["边",11,80,"biān",109749,"bian1","bên; hậu tố phương vị trong bài (đọc nhẹ)"],["吗",115,82,"ma",23039,"ma5","trợ từ hỏi có-không"],["对",44,81,"duì",34223,"dui4","đúng"],["不",13,80,"bù",2130,"bu4","không"],["很",79,81,"hěn",40074,"hen3","phó từ mức độ; không luôn nhấn mạnh rất"],["大",25,80,"dà",27728,"da4","lớn"],["小",234,85,"xiǎo",34457,"xiao3","nhỏ"],["医院",261,86,"yīyuàn",110896,"yi1 yuan4","bệnh viện"],["书店",191,84,"shūdiàn",54599,"shu1 dian4","hiệu sách"]];
const derived=[{"hanzi":"前边","pinyin":"qiánbian","components":["前","边"],"grammarPdfPage":386,"cedictLine":14600,"cedictReading":"qian2 bian5","suffixCedictLine":109750,"suffixCedictReading":"bian5","meaningVi":"phía trước"},{"hanzi":"后边","pinyin":"hòubian","components":["后","边"],"grammarPdfPage":386,"cedictLine":40239,"cedictReading":"hou4 bian5","suffixCedictLine":109750,"suffixCedictReading":"bian5","meaningVi":"phía sau"}];
const scenario="Khu vực giả định, người hỏi tìm một siêu thị hoặc rạp chiếu phim; trường học là mốc chung có mặt trước/mặt sau đã thống nhất. Vị trí trước/sau quy chiếu trường học, không quy chiếu hướng nhìn của người hỏi. Mỗi lượt một nơi và một thẻ kín. Người hỏi chọn một câu hỏi mở hoặc một câu xác nhận vị trí dự đoán; không hỏi cả ba như ba dữ kiện độc lập. Nếu dự đoán sai, người đáp sửa vị trí. Lượt giới thiệu nơi chốn riêng dùng vị trí và kích thước trên thẻ, không phải sở thích thật hoặc đường đi nhiều bước.";
const readingRule="Biển thông tin giả lập gồm hai dòng: dòng 1 là nơi cần tìm, dòng 2 là mốc và phương vị của nơi đó. Mốc có mặt trước/mặt sau theo quy ước chung; không suy trái/phải, hướng nhìn, khoảng cách, đường đi, địa chỉ thật. Chọn biển riêng, không nối mã với thẻ nói.";
const instructions=["Chỉ dùng gói này; khai báo đã tiếp xúc với tài liệu người soạn, câu mẫu hoặc phản biện trước nếu có. Không truy cập kho mã.","Diễn giải và nhận xét đủ sáu câu hỏi: hỏi mở, xác nhận phía trước và xác nhận phía sau cho từng nơi; chú ý mốc quy chiếu, tính tự nhiên, phép lịch sự.","Với mỗi thẻ A–H, diễn giải ba dòng dữ kiện. Viết ba hồi đáp tiếng Trung tương ứng ba câu hỏi của đúng nơi (một hỏi mở, hai xác nhận); nêu căn cứ, sửa vị trí nếu dự đoán sai. Viết một lời giới thiệu riêng nêu nơi, vị trí so với mốc và kích thước; nêu căn cứ. Không cần trùng nguyên văn.","Đọc tám biển S1–S8, ghi nơi cần tìm, mốc, phương vị. Không suy hướng nhìn hoặc lộ trình; nhận xét tính tự nhiên của biển hai dòng và quy ước cần thiết.","Nhận xét hai bộ tổ hợp, tính tự nhiên, dấu hiệu bố cục/tiếp xúc trước, kích thước không được hỏi trong lượt hỏi vị trí, mốc trường học cố định, hồi đáp xác nhận phụ thuộc câu hỏi; đề xuất sửa nếu cần. Trả sáu diễn giải/nhận xét câu, 24 diễn giải dòng thẻ, 24 hồi đáp/căn cứ, tám lời giới thiệu/căn cứ, tám biển (24 trường), một nhận xét thiết kế. Không chấm điểm, xác nhận phát âm, hiệu quả, chuẩn HSK hoặc phê duyệt."];
const places=[["超市","siêu thị"],["电影院","rạp chiếu phim"]];
const directions=[["前边","phía trước"],["后边","phía sau"]];
const sizes=[["大","lớn"],["小","nhỏ"]];
const signPlaces=[["医院","bệnh viện"],["书店","hiệu sách"]];
const anchors=[["学校","trường học"],["电影院","rạp chiếu phim"]];
const need=(ok,msg)=>{if(!ok)throw Error(msg)};
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const clone=x=>JSON.parse(JSON.stringify(x));
function makeDraft(){
 const vocabulary=lex.map(([hanzi,officialSerial,pdfPage,pinyin,cedictLine,cedictReading,meaningVi])=>({hanzi,officialSerial,pdfPage,pinyin,cedictLine,cedictReading,meaningVi}));
 const by=new Map([...vocabulary,...derived].map(v=>[v.hanzi,v.pinyin]));
 function line(s,meaningVi,end="。"){
  const tokens=s.split(" "),py=tokens.map(t=>t==="，"?",":by.get(t)).join(" ").replace(/ ,/g,",");
  return {zh:tokens.join("")+end,pinyin:py[0].toUpperCase()+py.slice(1)+({"。":".","？":"?","":""}[end]),meaningVi,tokens};
 }
 const questions=[],cards=[],signs=[];
 for(const [i,[place,pv]] of places.entries()){
  const prefix="Q"+(i+1);
  questions.push({id:prefix+"O",place,kind:"open",guess:null,line:line("请问 ， "+place+" 在 哪儿","Xin hỏi, "+pv+" ở đâu?","？")});
  for(const [j,[dir,dv]] of directions.entries())questions.push({id:prefix+(j===0?"F":"B"),place,kind:"confirm",guess:dir,line:line("请问 ， "+place+" 在 学校 "+dir+" 吗","Xin hỏi, "+pv+" ở "+dv+" trường học phải không?","？")});
  for(const [dir,dv] of directions)for(const [size,sv] of sizes){
   const models=questions.filter(q=>q.place===place).map(q=>{
    const verdict=q.kind==="open"?null:q.guess===dir;
    const lead=verdict===null?"":verdict?"对 ， ":"不 对 ， ";
    const vi=verdict===null?"":verdict?"Đúng, ":"Không đúng, ";
    return {questionId:q.id,verdict,line:line(lead+"在 学校 "+dir,vi+"ở "+dv+" trường học.")};
   });
   cards.push({id:"ABCDEFGH"[cards.length],place,anchor:"学校",direction:dir,size,fields:[line(place,pv,""),line("学校 "+dir,dv+" trường học",""),line(size,sv,"")],models,introduction:line(place+" 在 学校 "+dir+" ， 很 "+size,pv+" ở "+dv+" trường học, "+sv+".")});
  }
 }
 for(const [place,pv] of signPlaces)for(const [anchor,av] of anchors)for(const [dir,dv] of directions)signs.push({id:"S"+(signs.length+1),place,anchor,direction:dir,display:[place,anchor+dir],reading:[line(place,pv,""),line(anchor+" "+dir,dv+" "+av,"")]});
 return {format:"pvt-hsk1-task-bridge-10-v1",status:"draft-not-imported",approved:false,scorePolicy:"none",activityId:"CT12",titleVi:"Đọc biển chỉ dẫn, hỏi và xác nhận vị trí, giới thiệu nơi chốn",source,scenarioRuleVi:scenario,readingRuleVi:readingRule,vocabulary,derivedForms:derived,questions,cards,signs};
}
function packet(d){return {format:"pvt-hsk1-ct12-neutral-review-v1",activityId:"CT12",status:"draft-not-approved-no-score",scenarioVi:scenario,readingRuleVi:readingRule,instructionsVi:instructions,questions:d.questions.map(q=>({id:q.id,zh:q.line.zh})),cards:d.cards.map(c=>({id:c.id,lines:c.fields.map(l=>l.zh)})),signs:d.signs.map(s=>({id:s.id,lines:s.display}))};}
function validate(d){
 need(d&&d.status==="draft-not-imported"&&d.approved===false&&d.scorePolicy==="none"&&d.activityId==="CT12","draft boundary");
 need(eq(d,makeDraft()),"exact canonical draft");
 const by=new Map([...d.vocabulary,...d.derivedForms].map(v=>[v.hanzi,v.pinyin])),used=new Set();
 need(d.vocabulary.length===17&&new Set(d.vocabulary.map(v=>v.officialSerial)).size===17&&d.derivedForms.length===2&&by.size===19,"lexical roster");
 need(d.derivedForms.every(v=>!Object.hasOwn(v,"officialSerial")&&v.components.every(c=>d.vocabulary.some(w=>w.hanzi===c))),"derived boundary");
 let lines=0,tokens=0;
 function check(l){const end=["。","？"].includes(l.zh.slice(-1))?l.zh.slice(-1):"";const p=l.tokens.map(t=>t==="，"?",":by.get(t));need(p.every(Boolean),"known tokens");const py=p.join(" ").replace(/ ,/g,",");need(l.zh===l.tokens.join("")+end&&l.pinyin===py[0].toUpperCase()+py.slice(1)+({"。":".","？":"?","":""}[end]),"line projection");need(l.meaningVi.trim().length>0,"gloss");for(const t of l.tokens)if(t!=="，"){used.add(t);tokens++;}lines++;}
 d.questions.forEach(q=>check(q.line));
 const cards=new Set(),signs=new Set();let yes=0,no=0,open=0;
 for(const c of d.cards){
  need(eq(c.fields.map(l=>l.zh),[c.place,c.anchor+c.direction,c.size]),"card facts");
  need(c.models.length===3,"models");
  for(const m of c.models){
   const q=d.questions.find(x=>x.id===m.questionId);need(q&&q.place===c.place,"question mapping");
   const v=q.kind==="open"?null:q.guess===c.direction;need(m.verdict===v,"confirmation polarity");
   if(v===null)open++;else if(v)yes++;else no++;
   need(m.line.zh===(v===null?"":v?"对，":"不对，")+"在"+c.anchor+c.direction+"。","reply correction");check(m.line);
  }
  need(c.introduction.zh===c.place+"在"+c.anchor+c.direction+"，很"+c.size+"。","intro");c.fields.forEach(check);check(c.introduction);
  cards.add(JSON.stringify([c.place,c.direction,c.size]));
 }
 for(const s of d.signs){need(eq(s.display,[s.place,s.anchor+s.direction])&&eq(s.reading.map(l=>l.zh),s.display),"sign projection");s.reading.forEach(check);signs.add(JSON.stringify([s.place,s.anchor,s.direction]));}
 need(lines===78&&cards.size===8&&signs.size===8&&open===8&&yes===8&&no===8&&used.size===16,"roster coverage");
 const p=packet(d);need(eq(p.cards.map(c=>c.lines),d.cards.map(c=>c.fields.map(l=>l.zh)))&&eq(p.signs.map(s=>s.lines),d.signs.map(s=>s.display)),"packet projection");
 for(const key of ["pinyin","meaningVi","officialSerial","cedictLine","source","models","introduction","verdict","derivedForms"])need(!JSON.stringify(p).includes('"'+key+'":'),"packet isolation");
 return {officialEntries:17,derivedForms:2,usedTokens:used.size,sourceLines:lines,lexicalTokenOccurrences:tokens,questions:d.questions.length,cards:cards.size,cardFields:24,openReplies:open,confirmYes:yes,confirmNo:no,introductions:8,signs:signs.size,signFields:24};
}
function selfTest(d){
 const cases=[x=>x.approved=true,x=>x.scorePolicy="numeric",x=>x.status="approved",x=>x.source.targets.pop(),x=>x.source.pins.pop(),x=>x.vocabulary.pop(),x=>x.vocabulary[8].pinyin="bian",x=>x.derivedForms[0].officialSerial=301,x=>x.derivedForms[1].suffixCedictLine++,x=>x.questions.pop(),x=>x.questions[1].guess="后边",x=>x.questions[0].line.zh="请问，超市在哪儿。",x=>x.cards.pop(),x=>x.cards[1]=clone(x.cards[0]),x=>x.cards[0].direction="后边",x=>x.cards[0].fields[1].zh="学校后边",x=>x.cards[0].models[1].verdict=false,x=>x.cards[0].models[2].line.zh="对，在学校后边。",x=>x.cards[0].models[1].questionId="Q2F",x=>x.cards[0].introduction.zh="超市很大。",x=>x.signs.pop(),x=>x.signs[1]=clone(x.signs[0]),x=>x.signs[0].display[1]="学校后边",x=>x.signs[0].reading[1].pinyin="Xuéxiào hòubian",x=>x.signs[0].display.push("北京"),x=>x.cards[0].introduction.meaningVi="trường học lớn"];
 let rejected=0;for(const mutate of cases){let x=clone(d);mutate(x);let failed=false;try{validate(x)}catch{failed=true}need(failed,"invalid accepted");rejected++}need(eq(packet(d),packet(clone(d))),"determinism");return rejected;
}
function main(){
 const args=process.argv.slice(2);need(args.length===1&&["--report","--self-test","--packet"].includes(args[0]),"use --report | --self-test | --packet");
 const d=JSON.parse(readFileSync(new URL("../docs/HSK1_TASK_BRIDGE_10.json",import.meta.url),"utf8"));
 for(const p of source.pins){const b=readFileSync(new URL("../"+p.path,import.meta.url));need(createHash("sha256").update("blob "+b.length+"\0").update(b).digest("hex")===p.gitBlob,"source pin "+p.path);}
 const r=validate(d);
 if(args[0]==="--packet")process.stdout.write(JSON.stringify(packet(d),null,2)+"\n");
 else console.log(JSON.stringify({...r,pins:source.pins.length,negativeControls:args[0]==="--self-test"?selfTest(d):null,status:"draft-not-approved-no-score"},null,2));
}
try{main()}catch(e){console.error(e.message);process.exitCode=1;}
