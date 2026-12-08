// CT13 read-only draft checker; not linguistic approval.
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
const source={"syllabusSha256":"d8b6646599bc9a0c9616a4cb06d4b37461f8792f70a3171016d00fcd8eda09ad","abilitySha256":"2f9ecd7d0b9c08248be3ed624d267bd94e131d61c44d9cbdcec01739505b6427","cedictSha256":"0bebc525e59022a5992b0c99c70585c75b71620ac0e3c2875fd188a21937872c","taskPdfPages":[5],"taskPrintedPages":[2],"taskGroup":2,"targets":["T02.3","T02.4"],"grammarPdfPages":[386,387],"pins":[{"path":"docs/HSK1_COMMUNICATIVE_COVERAGE.json","gitBlob":"2f34d676689ddfe92685170fde843ba23d6a625900010182e3919b5bafc412e6"},{"path":"docs/HSK1_COMMUNICATIVE_COVERAGE_DELTA_CT08_11.json","gitBlob":"f079e2a2c5028c5560d12a63d242350eeddddb0df3f614c0d5c425b568880abd"},{"path":"docs/HSK1_COMMUNICATIVE_COVERAGE_DELTA_CT12.json","gitBlob":"d9a9fedeeca143390fab91b65790d7075208a8a0a07b7dd213e26607324140b2"},{"path":"docs/HSK1_ENTRY_COMMUNICATIVE_TASK_MAP.md","gitBlob":"a8600ce20bee1a8ea7bb51fbe2561ea97864655568696915c235f855fe61ed40"},{"path":"docs/HSK1_DRAFT_BATCH_02.md","gitBlob":"2bfa79217c70ffc7451d8c58afbe59166671bbafd34f5e183df9555be1f1febd"},{"path":"docs/HSK1_GRAMMAR_PRODUCTION.json","gitBlob":"c3a9efd5355a99e021e7a621e876e6f138f91a2ebe16fc841cc22e2e4d2e2194"},{"path":"docs/HSK1_READING_PILOT_03.json","gitBlob":"4fad866af7227723d50c005e4445a77f0029e094bfcb20d32934da67ecde09be"},{"path":"docs/HSK1_READING_PILOT_01.json","gitBlob":"65a680f41b99ff9dd4243e65b1092cc55abb129a06b0d12ecd51ffb0fe620173"},{"path":"docs/HSK1_TASK_BRIDGE_02.json","gitBlob":"0884de7676d641caef3a4c529312bed9c8283570c46906a714899d56bf825253"}]};
const lex=[["五",223,85,"wǔ",4984,"wu3","năm"],["月",269,86,"yuè",54911,"yue4","tháng (trong ngày tháng)"],["六",113,82,"liù",12045,"liu4","sáu"],["七",160,83,"qī",1098,"qi1","bảy"],["号",76,81,"hào",97170,"hao4","ngày trong tháng, sau số"],["上午",178,84,"shàngwǔ",1621,"shang4 wu3","buổi sáng"],["八",2,80,"bā",11615,"ba1","tám"],["点",33,80,"diǎn",124758,"dian3","giờ (mốc giờ; 点1)"],["下午",229,85,"xiàwǔ",1930,"xia4 wu3","buổi chiều"],["三",173,84,"sān",1189,"san1","ba"],["我们",222,85,"wǒmen",43994,"wo3 men5","chúng tôi/chúng ta; nhóm người nói trong bài"],["在",272,86,"zài",24966,"zai4","ở/tại; dẫn nơi diễn ra hoạt động"],["学校",250,86,"xuéxiào",31820,"xue2 xiao4","trường học"],["唱",18,80,"chàng",22124,"chang4","hát"],["歌",59,81,"gē",60324,"ge1","bài hát"],["大学",27,80,"dàxué",27961,"da4 xue2","trường đại học"],["看",99,82,"kàn",78396,"kan4","xem (trong xem phim)"],["电影",37,80,"diànyǐng",117333,"dian4 ying3","phim"],["日",172,84,"rì",52683,"ri4","ngày trong tháng, cách ghi ngày"],["九",95,82,"jiǔ",4291,"jiu3","chín"],["请",165,84,"qǐng",101946,"qing3","mời, xin (lời mời lịch sự)"],["来",106,82,"lái",7674,"lai2","đến (nơi mời đến)"],["电影院",38,80,"diànyǐngyuàn",117343,"dian4 ying3 yuan4","rạp chiếu phim"],["书店",191,84,"shūdiàn",54599,"shu1 dian4","hiệu sách"],["读书",43,81,"dúshū",102659,"du2 shu1","đọc sách (trong ngữ cảnh này)"]];
const speakingRule="Nhóm bạn giả định đã có kế hoạch chung; người giới thiệu thuộc nhóm và chỉ nhận một thẻ, người nghe chưa thấy thẻ. Dòng 1 ngày trong tháng, dòng 2 buổi và giờ hẹn, dòng 3 nơi, dòng 4 hoạt động. Hai nơi giả định khác nhau: một trường học và một trường đại học, không hàm ý hai khái niệm luôn loại trừ nhau. Cả hai nơi đều có thể tổ chức hát hoặc xem phim. Người giới thiệu nói kế hoạch của nhóm (không phải ý định cá nhân hay sự kiện đã xảy ra), người nghe ghi bốn trường trước khi đối chiếu; không bắt buộc nói nguyên văn. Không có năm, thứ, giờ kết thúc, người tham gia cụ thể, số điện thoại, địa chỉ hoặc sự kiện thật.";
const readingRule="Thông báo giả lập do rạp chiếu phim hoặc hiệu sách đăng để mời người đọc tới tham gia. Dòng 1 ngày, dòng 2 buổi/giờ hẹn, dòng 3 lời mời nêu nơi và hoạt động. 读书 ở đây là đọc sách, không phải đi học. Giờ là giờ hẹn trong ngữ cảnh, không tự suy giờ bắt đầu phim, giờ kết thúc, thời lượng, giá vé, tự do vào cửa, đăng ký hay ngày thật. Không có năm. Chọn riêng thông báo, không nối mã với thẻ nói. Hai cặp nơi–hoạt động cố định trong bộ đọc: xem phim tại rạp, đọc sách tại hiệu sách.";
const instructions=["Chỉ dùng gói này, khai báo mọi tiếp xúc với nội dung người soạn, câu mẫu hoặc phản biện trước đó. Không truy cập kho mã.","Với từng thẻ A–P, diễn giải bốn dòng (ngày đủ tháng/ngày, giờ đủ buổi/giờ, nơi, hoạt động); tự viết một câu hoặc lời giới thiệu tiếng Trung về kế hoạch của nhóm, nêu căn cứ bốn trường. Chấp nhận cách nói tương đương, không cần trùng nguyên văn; không thêm dữ kiện không có.","Với từng thông báo N1–N8, ghi bốn trường: ngày đủ tháng/ngày, buổi và giờ, nơi, hoạt động. Diễn giải lời mời; phân biệt giờ hẹn với giờ bắt đầu chính thức hoặc giờ kết thúc. Không suy năm, thứ, giá vé, đăng ký hoặc địa chỉ.","Nhận xét tính tự nhiên của hai hoạt động nói, hai loại thông báo mời, cách dùng 号/日, 请来 và 读书 trong ngữ cảnh, mức phụ thuộc quy ước và bố cục. Đối chiếu các tổ hợp: bộ nói có bốn biến, bộ đọc có cặp nơi–hoạt động cố định; không coi tất cả trường là độc lập. Nêu giới hạn khi có dữ kiện sẵn, chữ số Ả Rập và tiếp xúc trước.","Trả 64 diễn giải dòng thẻ, 16 lời giới thiệu/căn cứ, 8 thông báo (32 trường và 8 nhận xét lời mời), một nhận xét thiết kế. Không chấm điểm, xác nhận phát âm, hiệu quả, chuẩn HSK hay phê duyệt."];
const activities=[["唱 歌","hát"],["看 电影","xem phim"]];
const venues=[["学校","trường học"],["大学","trường đại học"]];
const dates=[["五 月 六 号","ngày 6 tháng 5",5,6],["五 月 七 号","ngày 7 tháng 5",5,7]];
const times=[["上午 八 点","8 giờ sáng","上午",8],["下午 三 点","3 giờ chiều","下午",3]];
const readingPairs=[["电影院","rạp chiếu phim","看 电影","xem phim"],["书店","hiệu sách","读书","đọc sách"]];
const readingDates=[["六 月 八 日","ngày 8 tháng 6",6,8],["六 月 九 日","ngày 9 tháng 6",6,9]];
const readingTimes=[["上午 九 点","9 giờ sáng","上午",9],["下午 三 点","3 giờ chiều","下午",3]];
const need=(ok,msg)=>{if(!ok)throw Error(msg)};
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const clone=x=>JSON.parse(JSON.stringify(x));
function makeDraft(){
 const vocabulary=lex.map(([hanzi,officialSerial,pdfPage,pinyin,cedictLine,cedictReading,meaningVi])=>({hanzi,officialSerial,pdfPage,pinyin,cedictLine,cedictReading,meaningVi}));
 const by=new Map(vocabulary.map(v=>[v.hanzi,v.pinyin]));
 function line(s,meaningVi,end=""){
  const tokens=s.split(" "),py=tokens.map(t=>t==="，"?",":by.get(t)).join(" ").replace(/ ,/g,",");
  return {zh:tokens.join("")+end,pinyin:py[0].toUpperCase()+py.slice(1)+(end==="。" ? "." : ""),meaningVi,tokens};
 }
 const cards=[],notices=[];
 for(const [date,dv,month,day] of dates)for(const [time,tv,period,hour] of times)for(const [venue,vv] of venues)for(const [act,av] of activities){
  const fields=[line(date,dv),line(time,tv),line(venue,vv),line(act,av)];
  const introduction=line(date+" "+time+" ， 我们 在 "+venue+" "+act,"Vào "+tv+" "+dv+", nhóm chúng tôi "+av+" tại "+vv+".","。");
  cards.push({id:"ABCDEFGHIJKLMNOP"[cards.length],month,day,period,hour,venue,activity:act.replace(/ /g,""),fields,introduction});
 }
 for(const [venue,vv,act,av] of readingPairs)for(const [date,dv,month,day] of readingDates)for(const [time,tv,period,hour] of readingTimes){
  const reading=[line(date,dv),line(time,tv),line("请 来 "+venue+" "+act,"Mời đến "+vv+" "+av+".","。")];
  notices.push({id:"N"+(notices.length+1),month,day,period,hour,venue,activity:act.replace(/ /g,""),display:[month+"月"+day+"日",period+hour+"点",reading[2].zh],reading});
 }
 return {format:"pvt-hsk1-task-bridge-11-v1",status:"draft-not-imported",approved:false,scorePolicy:"none",activityId:"CT13",titleVi:"Giới thiệu sự kiện và đọc thông báo mời tham gia",source,speakingRuleVi:speakingRule,readingRuleVi:readingRule,vocabulary,cards,notices};
}
function packet(d){return {format:"pvt-hsk1-ct13-neutral-review-v1",activityId:"CT13",status:"draft-not-approved-no-score",speakingVi:d.speakingRuleVi,readingRuleVi:d.readingRuleVi,instructionsVi:instructions,cards:d.cards.map(c=>({id:c.id,lines:c.fields.map(l=>l.zh)})),notices:d.notices.map(n=>({id:n.id,lines:n.display}))};}
function validate(d){
 need(d&&d.status==="draft-not-imported"&&d.approved===false&&d.scorePolicy==="none"&&d.activityId==="CT13","draft boundary");
 need(eq(d,makeDraft()),"canonical draft");
 const by=new Map(d.vocabulary.map(v=>[v.hanzi,v.pinyin])),used=new Set(),numbers={3:"三",5:"五",6:"六",7:"七",8:"八",9:"九"};
 need(by.size===25&&new Set(d.vocabulary.map(v=>v.officialSerial)).size===25,"lexical roster");
 let lines=0,tokens=0;
 function check(l){const p=l.tokens.map(t=>t==="，"?",":by.get(t));need(p.every(Boolean),"known token");const py=p.join(" ").replace(/ ,/g,",");const end=l.zh.endsWith("。")?"。":"";need(l.zh===l.tokens.join("")+end&&l.pinyin===py[0].toUpperCase()+py.slice(1)+(end?".":""),"line reconstruction");need(l.meaningVi.trim(),"gloss");for(const t of l.tokens)if(t!=="，"){used.add(t);tokens++}lines++;}
 const cs=new Set(),ns=new Set(),pairs=new Set();
 for(const c of d.cards){
  const date=numbers[c.month]+"月"+numbers[c.day]+"号",time=c.period+numbers[c.hour]+"点";
  need(eq(c.fields.map(l=>l.zh),[date,time,c.venue,c.activity]),"card fields");
  need(c.introduction.zh===date+time+"，我们在"+c.venue+c.activity+"。","introduction facts");
  c.fields.forEach(check);check(c.introduction);
  cs.add(JSON.stringify([c.month,c.day,c.period,c.hour,c.venue,c.activity]));
 }
 for(const n of d.notices){
  const invitation="请来"+n.venue+n.activity+"。";
  need(eq(n.display,[n.month+"月"+n.day+"日",n.period+n.hour+"点",invitation]),"notice display");
  need(eq(n.reading.map(l=>l.zh),[numbers[n.month]+"月"+numbers[n.day]+"日",n.period+numbers[n.hour]+"点",invitation]),"notice readback");
  n.reading.forEach(check);ns.add(JSON.stringify([n.month,n.day,n.period,n.hour,n.venue,n.activity]));pairs.add(n.venue+"/"+n.activity);
 }
 need(d.cards.length===16&&cs.size===16&&d.notices.length===8&&ns.size===8&&pairs.size===2&&lines===104&&used.size===25,"roster coverage");
 const p=packet(d);
 need(eq(p.cards.map(c=>c.lines),d.cards.map(c=>c.fields.map(l=>l.zh)))&&eq(p.notices.map(n=>n.lines),d.notices.map(n=>n.display)),"packet projections");
 for(const key of ["pinyin","meaningVi","officialSerial","cedictLine","source","introduction","vocabulary","month","activity","venue"])need(!JSON.stringify(p).includes('"'+key+'":'),"neutral isolation");
 return {officialEntries:by.size,sourceLines:lines,lexicalTokenOccurrences:tokens,speakingCards:cs.size,cardFields:64,introductionModels:16,notices:ns.size,noticeDisplayLines:24,noticeFields:32,noticeVenueActivityPairs:pairs.size};
}
function selfTest(d){
 const cases=[x=>x.approved=true,x=>x.status="approved",x=>x.scorePolicy="numeric",x=>x.source.targets.pop(),x=>x.source.pins.pop(),x=>x.vocabulary.pop(),x=>x.vocabulary[7].officialSerial=333,x=>x.vocabulary[8].pinyin="xiàwǔx",x=>x.cards.pop(),x=>x.cards[1]=clone(x.cards[0]),x=>x.cards[0].month=6,x=>x.cards[0].day=7,x=>x.cards[0].period="下午",x=>x.cards[0].hour=9,x=>x.cards[0].fields[2].zh="大学",x=>x.cards[0].fields[3].tokens=["看","电影"],x=>x.cards[0].introduction.zh="五月六号上午八点，我们在学校看电影。",x=>x.cards[0].introduction.meaningVi="hôm qua",x=>x.notices.pop(),x=>x.notices[1]=clone(x.notices[0]),x=>x.notices[0].display[0]="6月9日",x=>x.notices[0].display[1]="下午9点",x=>x.notices[0].display[2]="请来书店看电影。",x=>x.notices[0].reading[0].tokens=["六","月","九","日"],x=>x.notices[0].reading[2].pinyin="Qǐng lái.",x=>x.notices[0].display.push("2026年")];
 let rejected=0;for(const mutate of cases){let x=clone(d);mutate(x);let failed=false;try{validate(x)}catch{failed=true}need(failed,"invalid accepted");rejected++}need(eq(packet(d),packet(clone(d))),"determinism");return rejected;
}
function main(){
 const args=process.argv.slice(2);need(args.length===1&&["--report","--self-test","--packet"].includes(args[0]),"use --report | --self-test | --packet");
 const d=JSON.parse(readFileSync(new URL("../docs/HSK1_TASK_BRIDGE_11.json",import.meta.url),"utf8"));
 for(const p of source.pins){const b=readFileSync(new URL("../"+p.path,import.meta.url));need(createHash("sha256").update("blob "+b.length+"\0").update(b).digest("hex")===p.gitBlob,"source pin "+p.path);}
 const r=validate(d);
 if(args[0]==="--packet")process.stdout.write(JSON.stringify(packet(d),null,2)+"\n");
 else console.log(JSON.stringify({...r,pins:source.pins.length,negativeControls:args[0]==="--self-test"?selfTest(d):null,status:"draft-not-approved-no-score"},null,2));
}
try{main()}catch(e){console.error(e.message);process.exitCode=1;}
