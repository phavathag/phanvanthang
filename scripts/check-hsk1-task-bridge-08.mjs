// CT10 read-only draft structural checker. No approval, import, or scoring.
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
const SOURCE={"syllabusSha256":"d8b6646599bc9a0c9616a4cb06d4b37461f8792f70a3171016d00fcd8eda09ad","taskPdfPage":7,"taskPrintedPage":4,"taskGroup":9,"grammarPdfPages":[386,387,388],"cedictSha256":"0bebc525e59022a5992b0c99c70585c75b71620ac0e3c2875fd188a21937872c","pins":[{"path":"docs/HSK1_COMMUNICATIVE_COVERAGE.json","gitBlob":"2f34d676689ddfe92685170fde843ba23d6a625900010182e3919b5bafc412e6"},{"path":"docs/HSK1_GUIDED_GRAMMAR_01.json","gitBlob":"77613ac5465ab0b97c13577f03cafdf09383e4aa10a43acf42aa47ace200e919"},{"path":"docs/HSK1_GRAMMAR_PRODUCTION.json","gitBlob":"c3a9efd5355a99e021e7a621e876e6f138f91a2ebe16fc841cc22e2e4d2e2194"},{"path":"docs/HSK1_LISTENING_PILOT_02.json","gitBlob":"8bcb184ef67bd09d673a826a62153facb91287aec6b4cf97e75c2804d1a46385"},{"path":"docs/HSK1_LISTENING_PILOT_04.json","gitBlob":"1988f5bbaba102e9332be0d66f827e6908df214609cebd9028be6f5136cb7333"},{"path":"docs/HSK1_READING_PILOT_01.json","gitBlob":"65a680f41b99ff9dd4243e65b1092cc55abb129a06b0d12ecd51ffb0fe620173"},{"path":"docs/HSK1_READING_PILOT_02.json","gitBlob":"8da94e84366a3f3b879fbb3e7648f0ea0ef07a78e4136b75ba74bf940713c468"},{"path":"docs/HSK1_TASK_BRIDGE_05.json","gitBlob":"49e141b487cbc11feb6d903bce27f778e44c05fa05f91989179e2e3509e986ef"},{"path":"docs/HSK1_TASK_BRIDGE_06.json","gitBlob":"548dd7b8e364ab84e5e2d721e5db77b12b9759fdcc1d0f714ca3320f75e9d569"}]};
const LEX=[["书",190,84,"shū",54575,"shu1"],["杯子",9,80,"bēizi",56379,"bei1 zi5"],["我",221,85,"wǒ",43991,"wo3"],["想",233,85,"xiǎng",42623,"xiang3"],["买",116,82,"mǎi",103705,"mai3"],["一",254,86,"yī",372,"yi1"],["本",10,80,"běn",55849,"ben3"],["个",60,81,"gè",8581,"ge4"],["多少",47,81,"duōshao",27436,"duo1 shao5"],["钱",164,84,"qián",112453,"qian2"],["有",263,86,"yǒu",55013,"you3"],["没有",122,83,"méiyǒu",63387,"mei2 you3"],["吗",115,82,"ma",23039,"ma5"],["五",223,85,"wǔ",4984,"wu3"],["八",2,80,"bā",11615,"ba1"],["元",268,86,"yuán",10361,"yuan2"],["月",269,86,"yuè",54911,"yue4"],["日",172,84,"rì",52683,"ri4"],["二",49,81,"èr",4714,"er4"]];
const INSTRUCTIONS=["Chỉ dùng gói này; khai báo đã tiếp xúc với tài liệu người soạn, mẫu hoặc phản biện trước nếu có. Không truy cập kho mã.","Diễn giải hai phiếu người mua, mỗi phiếu ba câu: ý định, hỏi giá một đơn vị, hỏi còn hàng. Nhận xét ngữ pháp, tự nhiên, lượng từ 本/个, 多少钱, 有/没有 và phạm vi ngữ cảnh.","Diễn giải 24 dòng của tám thẻ (tên, giá, tồn kho). Với từng thẻ, viết hai hồi đáp tiếng Trung cho đúng phiếu người mua và nêu căn cứ. Giá niêm yết khác tồn kho, kể cả hết hàng; không xác nhận giao dịch. Chấp nhận cách diễn đạt tương đương.","Đọc đủ tám nhãn: tên, giá một đơn vị, tháng/ngày. Nhận xét bố cục ba dòng, chữ số Ả Rập và đơn vị 元、月、日; ngày là ngày cập nhật nhãn do tình huống quy định, không suy nghĩa loại ngày từ chữ số. Không suy tồn kho từ nhãn.","Kiểm tra hai không gian tổ hợp độc lập: mẫu × giá × tồn kho và mẫu × giá × ngày; nêu giới hạn của nhiệm vụ khi tên mẫu đã biết, câu ý định có sẵn, người bán có dữ kiện, nhãn không phải hàng thật. Trả 6 diễn giải/nhận xét câu, 24 diễn giải dòng thẻ, 16 hồi đáp/căn cứ, 8 nhãn (24 trường), 1 nhận xét thiết kế. Không chấm điểm, xác nhận chuẩn HSK, phát âm, hiệu quả hoặc phê duyệt."];
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b),clone=x=>JSON.parse(JSON.stringify(x));
function need(ok,m){if(!ok)throw Error(m)}
const keys=(o,k)=>!!o&&typeof o==="object"&&!Array.isArray(o)&&eq(Object.keys(o).sort(),k.split(" ").sort());
const one=s=>typeof s==="string"&&s.trim()===s&&s.length>0&&!/[\r\n\u0000]/u.test(s);
function validate(d){
 need(keys(d,"format status approved scorePolicy activityId titleVi source scenarioRuleVi roleInstructionVi vocabulary buyers prices stocks dates cards labels")&&d.format==="pvt-hsk1-task-bridge-08-v1"&&d.status==="draft-not-imported"&&d.approved===false&&d.scorePolicy==="none"&&d.activityId==="CT10","draft boundary");
 need(eq(d.source,SOURCE)&&one(d.titleVi)&&one(d.scenarioRuleVi)&&one(d.roleInstructionVi),"source/context");
 need(eq(d.vocabulary.map(v=>[v.hanzi,v.officialSerial,v.pdfPage,v.pinyin,v.cedictLine,v.cedictReading]),LEX),"lexical roster");
 const by=new Map(),used=new Set(),lines=[];
 for(const v of d.vocabulary){need(keys(v,"hanzi officialSerial pdfPage pinyin cedictLine cedictReading meaningVi")&&one(v.meaningVi),"lexical record");by.set(v.hanzi,v.pinyin)}
 function line(l,t,p){need(keys(l,"zh pinyin meaningVi tokens")&&one(l.meaningVi)&&eq(l.tokens,t.split(" "))&&l.tokens.every(x=>by.has(x)),"line tokens");const py=l.tokens.map(x=>by.get(x)).join(" ");need(l.zh===l.tokens.join("")+p&&l.pinyin===py[0].toUpperCase()+py.slice(1)+({"。":".","？":"?","":""}[p]),"line reconstruction");l.tokens.forEach(x=>used.add(x));lines.push(l)}
 need(d.buyers.length===2&&d.prices.length===2&&d.stocks.length===2&&d.dates.length===2&&d.cards.length===8&&d.labels.length===8,"rosters");
 for(const [i,[item,z,cl]] of [["book","书","本"],["cup","杯子","个"]].entries()){
  const b=d.buyers[i];need(keys(b,"id item name intention questions")&&b.id==="B"+(i+1)&&b.item===item&&b.questions.length===2&&b.questions.every((q,j)=>keys(q,"id line")&&q.id==="Q"+(j+1)),"buyer");
  line(b.name,z,"");line(b.intention,"我 想 买 一 "+cl+" "+z,"。");line(b.questions[0].line,"一 "+cl+" "+z+" 多少 钱","？");line(b.questions[1].line,"有 "+z+" 吗","？");
 }
 for(const [i,p] of d.prices.entries()){need(keys(p,"id yuan line")&&p.id==="P"+(i+1)&&p.yuan===[5,8][i],"price");line(p.line,(i===0?"五":"八")+" 元","。")}
 for(const [i,s] of d.stocks.entries()){need(keys(s,"id available line")&&s.id==="S"+(i+1)&&s.available===(i===0),"stock");line(s.line,i===0?"有":"没有","。")}
 for(const [i,t] of d.dates.entries()){need(keys(t,"id month day display reading")&&t.id==="D"+(i+1)&&t.month===5&&t.day===i+1&&t.display==="5月"+(i+1)+"日","date");line(t.reading,"五 月 "+(i===0?"一":"二")+" 日","")}
 const cardSet=new Set(),labelSet=new Set();
 for(let i=0;i<8;i++){
  const b=d.buyers[Math.floor(i/4)],p=d.prices[Math.floor(i/2)%2],s=d.stocks[i%2],t=d.dates[i%2],c=d.cards[i],l=d.labels[i];
  need(keys(c,"id buyerId priceId stockId models")&&c.id==="ABCDEFGH"[i]&&c.buyerId===b.id&&c.priceId===p.id&&c.stockId===s.id&&eq(c.models,[{questionId:"Q1",priceId:p.id},{questionId:"Q2",stockId:s.id}]),"seller facts");
  need(keys(l,"id buyerId priceId dateId display")&&l.id==="L"+(i+1)&&l.buyerId===b.id&&l.priceId===p.id&&l.dateId===t.id&&eq(l.display,[b.name.zh,p.yuan+"元",t.display]),"label facts");
  cardSet.add(JSON.stringify([b.item,p.yuan,s.available]));labelSet.add(JSON.stringify([b.item,p.yuan,t.day]));
 }
 need(cardSet.size===8&&labelSet.size===8&&used.size===19&&lines.length===14,"coverage");
 return {status:d.status,approved:false,vocabulary:used.size,buyerPrompts:6,sourceLineObjects:lines.length,sourceTokenOccurrences:lines.reduce((n,l)=>n+l.tokens.length,0),cards:8,cardFieldProjections:24,modelCases:16,labels:8,labelFieldProjections:24,cardTriples:cardSet.size,labelTriples:labelSet.size,audioAccepted:0};
}
function packet(d){return {format:"pvt-hsk1-ct10-neutral-review-v1",status:"REVIEW INPUT ONLY / NOT APPROVED",instructions:INSTRUCTIONS,activityId:d.activityId,titleVi:d.titleVi,scenarioRuleVi:d.scenarioRuleVi,roleInstructionVi:d.roleInstructionVi,buyerSheets:d.buyers.map(b=>({buyerId:b.id,lines:[b.intention.zh,...b.questions.map(q=>q.line.zh)]})),cards:d.cards.map(c=>({cardId:c.id,buyerId:c.buyerId,rows:[d.buyers.find(b=>b.id===c.buyerId).name.zh,d.prices.find(p=>p.id===c.priceId).line.zh,d.stocks.find(s=>s.id===c.stockId).line.zh]})),labels:d.labels.map(l=>({labelId:l.id,rows:l.display}))}}
function dispatch(d,args){need(args.length===1&&["--report","--packet","--self-test"].includes(args[0]),"usage");if(args[0]==="--self-test")return selfTest(d);const r=validate(d);return args[0]==="--packet"?packet(d):r}
function selfTest(d){
 const before=JSON.stringify(d),r=validate(d),p=packet(d),hidden=clone(d);
 for(const l of [...hidden.buyers.flatMap(b=>[b.name,b.intention,...b.questions.map(q=>q.line)]),...hidden.prices.map(x=>x.line),...hidden.stocks.map(x=>x.line),...hidden.dates.map(x=>x.reading)]){l.pinyin="HIDDEN";l.meaningVi="HIDDEN";l.tokens=["HIDDEN"]}
 hidden.source={};hidden.vocabulary=[];for(const c of hidden.cards)c.models=[];for(const s of hidden.stocks)s.available="HIDDEN";for(const p of hidden.prices)p.yuan="HIDDEN";for(const t of hidden.dates)t.day="HIDDEN";
 need(eq(p,packet(hidden))&&eq(r,validate(clone(d)))&&eq(p,packet(clone(d)))&&before===JSON.stringify(d),"neutral projection/determinism");
 let negative=0;function reject(fn){let failed=false;try{fn()}catch{failed=true}need(failed,"negative accepted");negative++}
 for(const mut of [x=>x.approved=true,x=>x.status="published",x=>x.scorePolicy="points",x=>x.source.taskGroup=8,x=>x.vocabulary.pop(),x=>x.vocabulary[8].pinyin="wrong",x=>x.buyers.reverse(),x=>x.buyers[0].questions.reverse(),x=>x.buyers[1].intention.zh="wrong",x=>x.prices[0].yuan=8,x=>x.stocks[0].available=false,x=>x.dates[0].display="5月2日",x=>x.cards.pop(),x=>x.cards[1].stockId="S1",x=>x.cards[0].models[0].priceId="P2",x=>x.cards[0].models.reverse(),x=>x.labels.pop(),x=>x.labels[1].dateId="D1",x=>x.labels[0].display[1]="8元",x=>x.labels[0].display.push("有")]){const m=clone(d);mut(m);reject(()=>validate(m))}
 for(const args of [[],["--approve"],["--packet","extra"]])reject(()=>dispatch(d,args));
 return {...r,negativeControls:negative,neutralMetadataIsolation:true,deterministic:true};
}

try{
 for(const p of SOURCE.pins){const b=readFileSync(new URL("../"+p.path,import.meta.url));need(createHash("sha256").update("blob "+b.length+"\0").update(b).digest("hex")===p.gitBlob,"stale reference pin")}
 const d=JSON.parse(readFileSync(new URL("../docs/HSK1_TASK_BRIDGE_08.json",import.meta.url),"utf8"));
 process.stdout.write(JSON.stringify(dispatch(d,process.argv.slice(2)),null,2)+"\n");
}catch(e){console.error("FAIL: CT10 draft integrity; no approval.");process.exitCode=2}
