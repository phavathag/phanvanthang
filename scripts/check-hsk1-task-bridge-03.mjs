// CT05 editorial draft only; no learner IDs, scores, import or approval.
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
const SOURCE={"syllabusSha256":"d8b6646599bc9a0c9616a4cb06d4b37461f8792f70a3171016d00fcd8eda09ad","taskPdfPage":7,"taskPrintedPage":4,"taskGroup":10,"grammarPdfPages":[386,387,388],"cedictSha256":"0bebc525e59022a5992b0c99c70585c75b71620ac0e3c2875fd188a21937872c","pilotPins":[{"path":"docs/HSK1_LISTENING_PILOT_01.json","gitBlob":"5fe12fff3a1313e8ed3185868f4f9bd80c55f9d2237c9a1b929505456166fabb"},{"path":"docs/HSK1_LISTENING_PILOT_02.json","gitBlob":"8bcb184ef67bd09d673a826a62153facb91287aec6b4cf97e75c2804d1a46385"},{"path":"docs/HSK1_LISTENING_PILOT_03.json","gitBlob":"6a0fe1f4d90b7fe8faabbacd837cb35323c35c2a0e1f3b6d3c058371d9964d75"},{"path":"docs/HSK1_LISTENING_PILOT_04.json","gitBlob":"1988f5bbaba102e9332be0d66f827e6908df214609cebd9028be6f5136cb7333"},{"path":"docs/HSK1_READING_PILOT_01.json","gitBlob":"65a680f41b99ff9dd4243e65b1092cc55abb129a06b0d12ecd51ffb0fe620173"},{"path":"docs/HSK1_READING_PILOT_02.json","gitBlob":"8da94e84366a3f3b879fbb3e7648f0ea0ef07a78e4136b75ba74bf940713c468"},{"path":"docs/HSK1_READING_PILOT_03.json","gitBlob":"4fad866af7227723d50c005e4445a77f0029e094bfcb20d32934da67ecde09be"}]};
const LEX=[["我",221,85,"wǒ",43991,"wo3"],["你",146,83,"nǐ",7533,"ni3"],["生病",183,84,"shēngbìng",74725,"sheng1 bing4"],["了",108,82,"le",4607,"le5"],["想",233,85,"xiǎng",42623,"xiang3"],["去",167,84,"qù",18111,"qu4"],["医院",261,86,"yīyuàn",110896,"yi1 yuan4"],["看病",100,82,"kànbìng",78462,"kan4 bing4"],["哪",131,83,"nǎ",21855,"na3"],["天",207,85,"tiān",28724,"tian1"],["几",85,82,"jǐ",38273,"ji3"],["点",33,80,"diǎn",124758,"dian3"],["今天",94,82,"jīntiān",6126,"jin1 tian1"],["明天",130,83,"míngtiān",53100,"ming2 tian1"],["上午",178,84,"shàngwǔ",1621,"shang4 wu3"],["下午",229,85,"xiàwǔ",1930,"xia4 wu3"],["九",95,82,"jiǔ",4291,"jiu3"],["三",173,84,"sān",1189,"san1"],["看",99,82,"kàn",78396,"kan4"],["多",46,81,"duō",27366,"duo1"],["休息",246,86,"xiūxi",6903,"xiu1 xi5"],["谢谢",241,86,"xièxie",102317,"xie4 xie5"]];
const IDS=["A","B","C","D"];
const FIXED=[["CT05-S1","patient","disclose","我 生病 了"],["CT05-S2","patient","intent","我 想 去 医院 看病"],["CT05-S3","friend","visit-intent","我 想 去 看 你"],["CT05-S4","friend","comfort","多 休息"],["CT05-S5","patient","thanks","谢谢"]];
const QS=[["CT05-Q1","retrieve-day","你 想 哪 天 去 看病"],["CT05-Q2","retrieve-clock","你 想 几 点 去 看病"]];
const SEQ=["CT05-S1","CT05-S2","CT05-Q1","answer-Q1","CT05-Q2","answer-Q2","CT05-S3","CT05-S4","CT05-S5"];
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b),clone=x=>JSON.parse(JSON.stringify(x));
function need(ok,m){if(!ok)throw Error("CT05: "+m)}
const one=s=>typeof s==="string"&&s.length>0&&s.trim()===s&&!/[\r\n\u0000]/u.test(s);
const keys=(o,k)=>!!o&&typeof o==="object"&&!Array.isArray(o)&&eq(Object.keys(o).sort(),k.split(" ").sort());
const norm=s=>s.normalize("NFC").replace(/[\p{P}\p{Z}\s]/gu,"");
function validate(d,pilots){
 need(keys(d,"format status approved scorePolicy activityId titleVi source scenarioRuleVi roleInstructionVi vocabulary fixedTurns questions sequence variants")&&d.format==="pvt-hsk1-task-bridge-03-v1"&&d.status==="draft-not-imported"&&d.approved===false&&d.scorePolicy==="none"&&d.activityId==="CT05","draft boundary");
 need(eq(d.source,SOURCE)&&one(d.titleVi)&&one(d.scenarioRuleVi)&&one(d.roleInstructionVi),"source/context");
 need(eq(d.vocabulary.map(v=>[v.hanzi,v.officialSerial,v.pdfPage,v.pinyin,v.cedictLine,v.cedictReading]),LEX),"lexical roster/pins");
 const by=new Map(),used=new Set(),lines=[];
 for(const v of d.vocabulary){need(keys(v,"hanzi officialSerial pdfPage pinyin cedictLine cedictReading meaningVi")&&one(v.meaningVi),"lexical record");by.set(v.hanzi,v.pinyin)}
 function line(l,expected,punct){
  need(keys(l,"zh pinyin meaningVi tokens")&&one(l.meaningVi)&&eq(l.tokens,expected.split(" "))&&l.tokens.every(t=>by.has(t)),"line tokens");
  const py=l.tokens.map(t=>by.get(t)).join(" ");
  need(l.zh===l.tokens.join("")+punct&&l.pinyin===py[0].toUpperCase()+py.slice(1)+({"。":".","？":"?","！":"!","":""}[punct]),"line reconstruction");
  l.tokens.forEach(t=>used.add(t));lines.push(l);
 }
 need(d.fixedTurns.length===5&&d.questions.length===2&&eq(d.sequence,SEQ),"turn sequence");
 for(const [i,[id,role,func,tokens]] of FIXED.entries()){const t=d.fixedTurns[i];need(keys(t,"id role function line")&&t.id===id&&t.role===role&&t.function===func,"fixed turn");line(t.line,tokens,i===4?"！":"。")}
 for(const [i,[id,purpose,tokens]] of QS.entries()){const q=d.questions[i];need(keys(q,"id purpose line")&&q.id===id&&q.purpose===purpose,"question");line(q.line,tokens,"？")}
 need(eq(d.variants.map(v=>v.id),IDS),"card roster");
 const pairs=new Set();
 for(const v of d.variants){
  need(keys(v,"id day period hour rows models")&&["今天","明天"].includes(v.day)&&((v.period==="上午"&&v.hour==="九")||(v.period==="下午"&&v.hour==="三")),"card facts");
  need(v.rows.length===2&&v.models.length===2&&eq(v.models.map(m=>m.questionId),QS.map(q=>q[0])),"model roster");
  line(v.rows[0],v.day,"");line(v.rows[1],v.period+" "+v.hour+" 点","");
  for(const m of v.models)need(keys(m,"questionId line"),"model keys");
  line(v.models[0].line,"我 想 "+v.day+" 去 看病","。");line(v.models[1].line,"我 想 "+v.period+" "+v.hour+" 点 去 看病","。");
  pairs.add(v.day+"/"+v.period+"/"+v.hour);
 }
 need(pairs.size===4&&used.size===22&&lines.length===23,"coverage");
 for(const day of ["今天","明天"])need(new Set(d.variants.filter(v=>v.day===day).map(v=>v.period+v.hour)).size===2,"day-clock coverage");
 for(const period of ["上午","下午"])need(new Set(d.variants.filter(v=>v.period===period).map(v=>v.day)).size===2,"clock-day coverage");
 need(Array.isArray(pilots)&&pilots.length===7,"pilot roster");
 const old=new Set();
 function walk(x){if(typeof x==="string"&&/[\u3400-\u9fff]/u.test(x))old.add(norm(x));else if(x&&typeof x==="object")Object.values(x).forEach(walk)}
 pilots.forEach(walk);
 const long=[...new Set(lines.map(l=>norm(l.zh)).filter(s=>Array.from(s).length>=6))];
 const collisions=long.filter(s=>old.has(s));need(collisions.length===0,"exact pilot sentence collision");
 return {status:d.status,approved:false,activityId:d.activityId,vocabulary:used.size,cards:d.variants.length,rows:8,questions:2,fixedTurns:5,modelCases:8,lineOccurrences:lines.length,tokenOccurrences:lines.reduce((n,l)=>n+l.tokens.length,0),distinctLongLinesCompared:long.length,exactPilotCollisions:collisions.length,dayClockPairs:pairs.size,remainingPartnerValues:[2,2],audioAccepted:0};
}
function packet(d){
 return {format:"pvt-hsk1-ct05-neutral-review-v1",status:"REVIEW INPUT ONLY / NOT APPROVED",instructions:[
 "Chỉ dùng gói này trong một cuộc trò chuyện AI tách biệt; khai báo nếu đã đọc lời giải, bản soạn hoặc kho mã. Không đánh giá y tế, không chẩn đoán, không thêm lời khuyên điều trị.",
 "Đọc quy ước và hướng dẫn vai. Diễn giải 2 hàng của từng thẻ A–D bằng tiếng Việt; tự trả lời Q1 và Q2 bằng tiếng Trung, kèm căn cứ dữ kiện. Không ép trùng nguyên văn.",
 "Nhận xét 5 lời thoại cố định và 2 câu hỏi về tính tự nhiên, nghĩa, vai người nói, sự phù hợp với người mới học và ngữ cảnh; phân biệt 看病 (đi khám) với 看你 (thăm bạn). Nêu cách sửa nếu cần, không sửa trực tiếp gói.",
 "Kiểm tra 4 tổ hợp ngày/giờ, tính độc lập của hai dữ kiện, quyền xem thẻ, thứ tự lượt nói và mục đích thăm hỏi; xác định phần nào chưa bao phủ mục tiêu nghe/đọc/nói của nhóm nhiệm vụ. Trả về 8 diễn giải, 8 câu trả lời, 7 nhận xét lời thoại/câu hỏi và 1 nhận xét thiết kế. Đây là phản biện văn bản, không chấm điểm, không xác nhận HSK, phát âm, hiệu quả thực nghiệm hay phê duyệt."
 ],activityId:d.activityId,titleVi:d.titleVi,scenarioRuleVi:d.scenarioRuleVi,roleInstructionVi:d.roleInstructionVi,sequence:[...d.sequence],fixedTurns:d.fixedTurns.map(t=>({id:t.id,role:t.role,function:t.function,zh:t.line.zh})),questions:d.questions.map(q=>({id:q.id,purpose:q.purpose,zh:q.line.zh})),cards:d.variants.map(v=>({cardId:v.id,rowsZh:v.rows.map(r=>r.zh)}))};
}
function selfTest(d,pilots){
 const before=JSON.stringify(d),report=validate(d,pilots),p=packet(d);
 need(eq(report,validate(clone(d),pilots))&&eq(p,packet(clone(d)))&&before===JSON.stringify(d),"determinism");
 const hidden=clone(d);
 for(const v of hidden.variants){for(const r of v.rows){r.pinyin="HIDDEN_PY";r.meaningVi="HIDDEN_GLOSS";r.tokens=["HIDDEN_TOKEN"]}for(const m of v.models)m.line={zh:"HIDDEN_MODEL"}}
 for(const t of [...hidden.fixedTurns,...hidden.questions]){t.line.pinyin="HIDDEN_PY";t.line.meaningVi="HIDDEN_GLOSS"}
 hidden.vocabulary=[];
 need(eq(packet(hidden),p)&&p.cards.length===4&&p.questions.length===2&&p.fixedTurns.length===5,"neutral isolation");
 let negative=0;
 const reject=f=>{let failed=false;try{f()}catch{failed=true}need(failed,"negative accepted");negative++};
 for(const mut of [
 x=>x.approved=true,x=>x.status="published",x=>x.scorePolicy="points",x=>x.source.taskGroup=9,x=>x.source.pilotPins.pop(),
 x=>x.vocabulary.pop(),x=>x.vocabulary[0].officialSerial=x.vocabulary[1].officialSerial,x=>x.fixedTurns[0].role="friend",x=>x.fixedTurns[0].line.pinyin="wrong",
 x=>x.questions[0].line.tokens[0]="他",x=>x.sequence.reverse(),x=>x.variants.pop(),x=>x.variants[0].rows.pop(),x=>x.variants[0].models.pop(),
 x=>x.variants[0].models[0].line=clone(x.variants[2].models[0].line),x=>x.variants[1].period="上午",x=>x.variants[1].id="A",
 x=>{const a=clone(x.variants[0]);a.id="B";x.variants[1]=a}
 ]){const m=clone(d);mut(m);reject(()=>validate(m,pilots))}
 const duplicate=clone(pilots);duplicate[0]={...duplicate[0],syntheticCollision:d.fixedTurns[1].line.zh};reject(()=>validate(d,duplicate));
 for(const args of [[],["--approve"],["--packet","extra"]])reject(()=>dispatch(d,pilots,args));
 return {...report,negativeControls:negative,neutralIsolation:true,deterministic:true};
}
function dispatch(d,pilots,args){
 need(args.length===1&&["--report","--packet","--self-test"].includes(args[0]),"usage");
 if(args[0]==="--self-test")return selfTest(d,pilots);
 const r=validate(d,pilots);return args[0]==="--report"?r:packet(d);
}
// NODE_LOADER
function readPinned(path,sha){
 const b=readFileSync(new URL("../"+path,import.meta.url));need(createHash("sha256").update("blob "+b.length+"\0").update(b).digest("hex")===sha,"pilot pin mismatch");
 return JSON.parse(new TextDecoder("utf-8",{fatal:true}).decode(b));
}
try{
 const d=JSON.parse(readFileSync(new URL("../docs/HSK1_TASK_BRIDGE_03.json",import.meta.url),"utf8"));
 const pilots=SOURCE.pilotPins.map(({path,gitBlob})=>readPinned(path,gitBlob));
 process.stdout.write(JSON.stringify(dispatch(d,pilots,process.argv.slice(2)),null,2)+"\n");
}catch(e){console.error("FAIL: "+e.message+"; not approved.");process.exitCode=2}
