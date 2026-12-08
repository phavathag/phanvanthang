// CT09 draft only. Card lines deliberately reuse weather reports; no scoring/approval.
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
const SOURCE={"syllabusSha256":"d8b6646599bc9a0c9616a4cb06d4b37461f8792f70a3171016d00fcd8eda09ad","taskPdfPages":[5,6],"taskPrintedPages":[2,3],"taskGroup":4,"grammarPdfPages":[386,387,388],"cedictSha256":"0bebc525e59022a5992b0c99c70585c75b71620ac0e3c2875fd188a21937872c","pins":[{"path":"docs/HSK1_COMMUNICATIVE_COVERAGE.json","gitBlob":"2f34d676689ddfe92685170fde843ba23d6a625900010182e3919b5bafc412e6"},{"path":"docs/HSK1_GRAMMAR_PRODUCTION.json","gitBlob":"c3a9efd5355a99e021e7a621e876e6f138f91a2ebe16fc841cc22e2e4d2e2194"},{"path":"docs/HSK1_GUIDED_GRAMMAR_01.json","gitBlob":"77613ac5465ab0b97c13577f03cafdf09383e4aa10a43acf42aa47ace200e919"},{"path":"docs/HSK1_LISTENING_PILOT_03.json","gitBlob":"6a0fe1f4d90b7fe8faabbacd837cb35323c35c2a0e1f3b6d3c058371d9964d75"},{"path":"docs/HSK1_READING_PILOT_02.json","gitBlob":"8da94e84366a3f3b879fbb3e7648f0ea0ef07a78e4136b75ba74bf940713c468"},{"path":"docs/HSK1_READING_PILOT_01.json","gitBlob":"65a680f41b99ff9dd4243e65b1092cc55abb129a06b0d12ecd51ffb0fe620173"},{"path":"docs/HSK1_READING_PILOT_03.json","gitBlob":"4fad866af7227723d50c005e4445a77f0029e094bfcb20d32934da67ecde09be"},{"path":"docs/HSK1_TASK_BRIDGE_05.json","gitBlob":"49e141b487cbc11feb6d903bce27f778e44c05fa05f91989179e2e3509e986ef"}]};
const LEX=[["你",146,83,"nǐ",7533,"ni3"],["那儿",140,83,"nàr",109863,"na4 r5"],["现在",232,85,"xiànzài",73581,"xian4 zai4"],["天气",208,85,"tiānqì",28897,"tian1 qi4"],["怎么样",277,86,"zěnmeyàng",41489,"zen3 me5 yang4"],["我",221,85,"wǒ",43991,"wo3"],["这儿",283,87,"zhèr",107969,"zhe4 r5"],["很",79,81,"hěn",40074,"hen3"],["冷",109,82,"lěng",12768,"leng3"],["热",169,84,"rè",70874,"re4"],["在",272,86,"zài",24966,"zai4"],["下雨",230,85,"xià yǔ",2104,"xia4 yu3"],["没有",122,83,"méiyǒu",63387,"mei2 you3"],["喜欢",225,85,"xǐhuan",22665,"xi3 huan5"],["吗",115,82,"ma",23039,"ma5"],["不",13,80,"bù",2130,"bu4"]];
const INSTRUCTIONS=["Chỉ dùng gói này trong cuộc trò chuyện AI riêng; khai báo nếu đã thấy tài liệu người soạn, mẫu, kho mã hoặc phản biện trước.","Diễn giải hai câu hỏi, bốn bản tin (mỗi bản hai câu), và 24 dòng trên tám thẻ A–H. Làm rõ quy chiếu của 那儿/这儿, thời điểm 现在, mức nóng/lạnh, đang mưa/không mưa và sở thích.","Với từng thẻ, tự trả lời Q1 và Q2 bằng tiếng Trung, nêu căn cứ; Q1 nói đủ hai dữ kiện thời tiết và Q2 chỉ sở thích mưa. Chấp nhận cách tương đương tự nhiên. Không suy không mưa là nắng hoặc thích/không thích từ thời tiết.","Nhận xét hai câu hỏi, bốn bản tin, tám thẻ về độ tự nhiên, nghĩa, mức phù hợp người mới, 很 + tính từ, 在 + 下雨, 没有 + 下雨, 不 + 喜欢, quy chiếu và giới hạn của quy ước nhiệm vụ. Kiểm tra ba trường dữ kiện có biến thiên độc lập trong bộ thẻ không, việc đọc sau nghe và phần giới thiệu/sở thích chưa được đo độc lập.","Trả về 2 diễn giải/nhận xét câu hỏi, 4 diễn giải/nhận xét bản tin, 24 diễn giải dòng thẻ, 16 đáp án kèm căn cứ và 1 nhận xét thiết kế. Không chấm điểm, xác nhận phát âm, trình độ HSK hay phê duyệt."];
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b),clone=x=>JSON.parse(JSON.stringify(x));
const need=(ok,m)=>{if(!ok)throw Error(m)};
const keys=(o,k)=>!!o&&typeof o==="object"&&!Array.isArray(o)&&eq(Object.keys(o).sort(),k.split(" ").sort());
const one=s=>typeof s==="string"&&s.trim()===s&&s.length>0&&!/[\r\n\u0000]/u.test(s);
function validate(d){
 need(keys(d,"format status approved scorePolicy activityId titleVi source scenarioRuleVi roleInstructionVi vocabulary questions reports preferences cards")&&d.format==="pvt-hsk1-task-bridge-07-v1"&&d.status==="draft-not-imported"&&d.approved===false&&d.scorePolicy==="none"&&d.activityId==="CT09","draft boundary");
 need(eq(d.source,SOURCE)&&one(d.titleVi)&&one(d.scenarioRuleVi)&&one(d.roleInstructionVi),"source/context");
 need(eq(d.vocabulary.map(v=>[v.hanzi,v.officialSerial,v.pdfPage,v.pinyin,v.cedictLine,v.cedictReading]),LEX),"lexical roster");
 const by=new Map(),used=new Set(),lines=[];
 for(const v of d.vocabulary){need(keys(v,"hanzi officialSerial pdfPage pinyin cedictLine cedictReading meaningVi")&&one(v.meaningVi),"lexical record");by.set(v.hanzi,v.pinyin)}
 function line(l,t,p){need(keys(l,"zh pinyin meaningVi tokens")&&one(l.meaningVi)&&eq(l.tokens,t.split(" "))&&l.tokens.every(x=>by.has(x)),"tokens");const py=l.tokens.map(x=>by.get(x)).join(" ");need(l.zh===l.tokens.join("")+p&&l.pinyin===py[0].toUpperCase()+py.slice(1)+(p==="？"?"?":"."),"line reconstruction");l.tokens.forEach(x=>used.add(x));lines.push(l)}
 need(d.questions.length===2&&d.reports.length===4&&d.preferences.length===2&&d.cards.length===8,"rosters");
 for(const [i,[purpose,t]] of [["retrieve-current-weather","你 那儿 现在 天气 怎么样"],["retrieve-rain-preference","你 喜欢 下雨 吗"]].entries()){const q=d.questions[i];need(keys(q,"id purpose line")&&q.id==="CT09-Q"+(i+1)&&q.purpose===purpose,"question");line(q.line,t,"？")}
 for(const [i,r] of d.reports.entries()){const temp=i<2?"cold":"hot",rain=i%2===0;need(keys(r,"id temp rain lines")&&r.id==="R"+(i+1)&&r.temp===temp&&r.rain===rain&&r.lines.length===2,"report facts");line(r.lines[0],"我 这儿 现在 很 "+(temp==="cold"?"冷":"热"),"。");line(r.lines[1],rain?"现在 在 下雨":"现在 没有 下雨","。")}
 for(const [i,p] of d.preferences.entries()){need(keys(p,"id likesRain line")&&p.id==="P"+(i+1)&&p.likesRain===(i===0),"preference facts");line(p.line,i===0?"我 喜欢 下雨":"我 不 喜欢 下雨","。")}
 const triples=new Set();let projected=0;
 for(const [i,c] of d.cards.entries()){
  const r=d.reports[Math.floor(i/2)],p=d.preferences[i%2];
  need(keys(c,"id reportId preferenceId models")&&c.id==="ABCDEFGH"[i]&&c.reportId===r.id&&c.preferenceId===p.id,"card facts");
  need(eq(c.models,[{questionId:"CT09-Q1",reportId:r.id},{questionId:"CT09-Q2",preferenceId:p.id}]),"model references");
  triples.add(JSON.stringify([r.temp,r.rain,p.likesRain]));projected+=r.lines.length+1;
 }
 need(triples.size===8&&projected===24&&used.size===16&&lines.length===12,"coverage");
 return {status:d.status,approved:false,vocabulary:used.size,questions:2,reports:4,preferences:2,cards:8,modelCases:16,cardLineProjections:projected,sourceLineObjects:lines.length,distinctHanziLines:new Set(lines.map(l=>l.zh)).size,sourceTokenOccurrences:lines.reduce((n,l)=>n+l.tokens.length,0),factorialTriples:triples.size,audioAccepted:0};
}
function packet(d){return {format:"pvt-hsk1-ct09-neutral-review-v1",status:"REVIEW INPUT ONLY / NOT APPROVED",instructions:INSTRUCTIONS,activityId:d.activityId,titleVi:d.titleVi,scenarioRuleVi:d.scenarioRuleVi,roleInstructionVi:d.roleInstructionVi,questions:d.questions.map(q=>({questionId:q.id,zh:q.line.zh})),reports:d.reports.map(r=>({reportId:r.id,zh:r.lines.map(l=>l.zh).join("")})),cards:d.cards.map(c=>({cardId:c.id,rows:[...d.reports.find(r=>r.id===c.reportId).lines.map(l=>({zh:l.zh})),{zh:d.preferences.find(p=>p.id===c.preferenceId).line.zh}]}))}}
function dispatch(d,args){need(args.length===1&&["--report","--packet","--self-test"].includes(args[0]),"usage");if(args[0]==="--self-test")return selfTest(d);const r=validate(d);return args[0]==="--packet"?packet(d):r}
function selfTest(d){
 const before=JSON.stringify(d),r=validate(d),p=packet(d),hidden=clone(d);
 for(const l of [...hidden.questions.map(q=>q.line),...hidden.reports.flatMap(r=>r.lines),...hidden.preferences.map(p=>p.line)]){l.pinyin="HIDDEN";l.meaningVi="HIDDEN";l.tokens=["HIDDEN"]}
 for(const c of hidden.cards)c.models=[{secret:"HIDDEN"}];for(const q of hidden.questions)q.purpose="HIDDEN";for(const r of hidden.reports){r.temp="HIDDEN";r.rain="HIDDEN"}for(const p of hidden.preferences)p.likesRain="HIDDEN";hidden.source={};hidden.vocabulary=[];
 need(eq(p,packet(hidden))&&eq(r,validate(clone(d)))&&eq(p,packet(clone(d)))&&before===JSON.stringify(d),"neutral isolation/determinism");
 let negative=0;function reject(fn){let failed=false;try{fn()}catch{failed=true}need(failed,"negative accepted");negative++}
 for(const mut of [x=>x.approved=true,x=>x.status="published",x=>x.scorePolicy="points",x=>x.source.taskGroup=5,x=>x.vocabulary.pop(),x=>x.vocabulary[2].pinyin="wrong",x=>x.questions.reverse(),x=>x.questions[0].line.zh="wrong",x=>x.reports.pop(),x=>x.reports[0].rain=false,x=>x.reports[1].lines[1]=clone(x.reports[0].lines[1]),x=>x.reports[2].lines[0]=clone(x.reports[0].lines[0]),x=>x.preferences.reverse(),x=>x.preferences[0].likesRain=false,x=>x.cards.pop(),x=>x.cards[1].preferenceId="P1",x=>x.cards[0].models[0].reportId="R2",x=>x.cards[0].models.reverse()]){const m=clone(d);mut(m);reject(()=>validate(m))}
 for(const args of [[],["--approve"],["--packet","extra"]])reject(()=>dispatch(d,args));
 return {...r,negativeControls:negative,neutralIsolation:true,deterministic:true};
}

try{
 for(const p of SOURCE.pins){const b=readFileSync(new URL("../"+p.path,import.meta.url));need(createHash("sha256").update("blob "+b.length+"\0").update(b).digest("hex")===p.gitBlob,"stale reference pin")}
 const d=JSON.parse(readFileSync(new URL("../docs/HSK1_TASK_BRIDGE_07.json",import.meta.url),"utf8"));
 process.stdout.write(JSON.stringify(dispatch(d,process.argv.slice(2)),null,2)+"\n");
}catch(e){console.error("FAIL: CT09 draft integrity; no approval.");process.exitCode=2}
