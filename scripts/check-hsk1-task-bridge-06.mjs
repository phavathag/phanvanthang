// CT08 draft structural checker. No scoring/import/approval.
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
const SOURCE={"syllabusSha256":"d8b6646599bc9a0c9616a4cb06d4b37461f8792f70a3171016d00fcd8eda09ad","taskPdfPage":6,"taskPrintedPage":3,"taskGroup":6,"grammarPdfPages":[386,387],"cedictSha256":"0bebc525e59022a5992b0c99c70585c75b71620ac0e3c2875fd188a21937872c","pins":[{"path":"docs/HSK1_COMMUNICATIVE_COVERAGE.json","gitBlob":"2f34d676689ddfe92685170fde843ba23d6a625900010182e3919b5bafc412e6"},{"path":"content/foundation.json","gitBlob":"d73c52f43da26d5cf320cf1a330d7c2ad2f83770e34fddc428d3e878f7922529"},{"path":"docs/HSK1_ENTRY_COMMUNICATIVE_TASK_MAP.md","gitBlob":"a8600ce20bee1a8ea7bb51fbe2561ea97864655568696915c235f855fe61ed40"},{"path":"docs/HSK1_GRAMMAR_PRODUCTION.json","gitBlob":"c3a9efd5355a99e021e7a621e876e6f138f91a2ebe16fc841cc22e2e4d2e2194"},{"path":"docs/HSK1_GUIDED_GRAMMAR_01.json","gitBlob":"77613ac5465ab0b97c13577f03cafdf09383e4aa10a43acf42aa47ace200e919"},{"path":"docs/HSK1_TASK_BRIDGE_03.json","gitBlob":"4101b0cf2fe1de785103f975a53886028dffc627d506a34662fcf2b88f28fed5"},{"path":"docs/HSK1_TASK_BRIDGE_04.json","gitBlob":"cafabafe3edacecad6b5358547ae01026ee3369e8536e1840a720655d6aa31a6"},{"path":"docs/HSK1_TASK_BRIDGE_05.json","gitBlob":"49e141b487cbc11feb6d903bce27f778e44c05fa05f91989179e2e3509e986ef"},{"path":"docs/HSK1_READING_PILOT_01.json","gitBlob":"65a680f41b99ff9dd4243e65b1092cc55abb129a06b0d12ecd51ffb0fe620173"}]};
const LEX=[["你好",147,83,"nǐ hǎo",7536,"ni3 hao3"],["你",146,83,"nǐ",7533,"ni3"],["能",145,83,"néng",90753,"neng2"],["给",61,81,"gěi",85985,"gei3"],["我",221,85,"wǒ",43991,"wo3"],["一",254,86,"yī",372,"yi1"],["本",10,80,"běn",55849,"ben3"],["书",190,84,"shū",54575,"shu1"],["吗",115,82,"ma",23039,"ma5"],["谢谢",241,86,"xièxie",102317,"xie4 xie5"],["个",60,81,"gè",8581,"ge4"],["杯子",9,80,"bēizi",56379,"bei1 zi5"],["可以",102,82,"kěyǐ",19194,"ke3 yi3"],["对不起",45,81,"duìbuqǐ",34228,"dui4 bu5 qi3"],["没有",122,83,"méiyǒu",63387,"mei2 you3"],["有",263,86,"yǒu",55013,"you3"]];
const OBJECTS=[["book","本","书"],["cup","个","杯子"]];
const INSTRUCTIONS=["Chỉ dùng gói này, khai báo nếu đã thấy nội dung tác giả hoặc phản biện trước; không truy cập kho mã/mẫu.","Diễn giải hai tin nhắn đầy đủ: lời lịch sự, hành động được nhờ, vật, lượng, người đưa và nhận; phân biệt lời yêu cầu với việc đã hoàn thành.","Diễn giải tám hàng của bốn thẻ. Với mỗi tin M1/M2 và mỗi thẻ A–D, tự viết một câu hồi đáp tự nhiên bằng tiếng Trung, nêu căn cứ và giải thích nếu cách hồi đáp khác.","Nhận xét hai tin, cách dùng 能/给/吗, 本/个, 可以/没有 và tính lịch sự của hồi đáp; điều gì thuộc ngữ pháp, điều gì chỉ là quy ước nhiệm vụ? Nêu giới hạn của lời chào/cảm ơn cố định, đo đọc, nhắc lại bằng lời, phân phối thẻ và quyền từ chối.","Trả 2 diễn giải tin, 8 diễn giải hàng, 8 hồi đáp/căn cứ (đủ M1/M2 × A–D), 2 nhận xét tin và 1 nhận xét thiết kế. Không chấm điểm, xác nhận chuẩn HSK, phát âm, hiệu quả hoặc phê duyệt."];
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b),clone=x=>JSON.parse(JSON.stringify(x));
const need=(ok,m)=>{if(!ok)throw Error(m)};
const keys=(o,k)=>!!o&&typeof o==="object"&&!Array.isArray(o)&&eq(Object.keys(o).sort(),k.split(" ").sort());
const one=s=>typeof s==="string"&&s.trim()===s&&s.length>0&&!/[\r\n\u0000]/u.test(s);
function validate(d){
 need(keys(d,"format status approved scorePolicy activityId titleVi source scenarioRuleVi roleInstructionVi vocabulary messages cards cases")&&d.format==="pvt-hsk1-task-bridge-06-v1"&&d.status==="draft-not-imported"&&d.approved===false&&d.scorePolicy==="none"&&d.activityId==="CT08","draft boundary");
 need(eq(d.source,SOURCE)&&one(d.titleVi)&&one(d.scenarioRuleVi)&&one(d.roleInstructionVi),"source/context");
 need(eq(d.vocabulary.map(v=>[v.hanzi,v.officialSerial,v.pdfPage,v.pinyin,v.cedictLine,v.cedictReading]),LEX),"lexical pins");
 const lex=new Map(),used=new Set(),lines=[];
 for(const v of d.vocabulary){need(keys(v,"hanzi officialSerial pdfPage pinyin cedictLine cedictReading meaningVi")&&one(v.meaningVi),"lexical record");lex.set(v.hanzi,v.pinyin)}
 function line(l,t,p){need(keys(l,"zh pinyin meaningVi tokens")&&one(l.meaningVi)&&eq(l.tokens,t.split(" "))&&l.tokens.every(t=>lex.has(t)),"line tokens");const py=l.tokens.map(t=>lex.get(t)).join(" ");need(l.zh===l.tokens.join("")+p&&l.pinyin===py[0].toUpperCase()+py.slice(1)+({"。":".","？":"?","！":"!"}[p]),"line reconstruction");l.tokens.forEach(t=>used.add(t));lines.push(l)}
 need(d.messages.length===2&&d.cards.length===4&&d.cases.length===8,"roster");
 for(const [i,[item,cl,z]] of OBJECTS.entries()){
  const m=d.messages[i];need(keys(m,"id item lines")&&m.id==="M"+(i+1)&&m.item===item&&m.lines.length===3,"message roster");
  line(m.lines[0],"你好","！");line(m.lines[1],"你 能 给 我 一 "+cl+" "+z+" 吗","？");line(m.lines[2],"谢谢","！");
 }
 const pairs=[[true,true],[true,false],[false,true],[false,false]];
 for(const [i,c] of d.cards.entries()){
  need(keys(c,"id rows")&&c.id==="ABCD"[i]&&c.rows.length===2,"card roster");
  for(const [j,[item,cl,z]] of OBJECTS.entries()){
   const r=c.rows[j];need(keys(r,"item available line")&&r.item===item&&r.available===pairs[i][j],"card facts");
   line(r.line,(r.available?"有":"没有")+" "+z,"。");
  }
 }
 let accept=0,decline=0;
 for(const [i,c] of d.cases.entries()){
  const m=d.messages[Math.floor(i/4)],card=d.cards[i%4],row=card.rows.find(r=>r.item===m.item),z=OBJECTS.find(x=>x[0]===m.item)[2];
  need(keys(c,"messageId cardId outcome lines")&&c.messageId===m.id&&c.cardId===card.id&&c.outcome===(row.available?"accept":"decline"),"case facts");
  if(row.available){need(c.lines.length===1,"accept roster");line(c.lines[0],"可以","。");accept++}
  else{need(c.lines.length===2,"decline roster");line(c.lines[0],"对不起","！");line(c.lines[1],"我 没有 "+z,"。");decline++}
 }
 need(accept===4&&decline===4&&used.size===16&&lines.length===26,"coverage");
 for(const m of d.messages)need(d.cases.filter(c=>c.messageId===m.id&&c.outcome==="accept").length===2,"both outcomes per message");
 return {status:d.status,approved:false,vocabulary:used.size,messages:2,cards:4,rows:8,cases:8,accept,decline,lineOccurrences:lines.length,tokenOccurrences:lines.reduce((n,l)=>n+l.tokens.length,0),audioAccepted:0};
}
function packet(d){return {format:"pvt-hsk1-ct08-neutral-review-v1",status:"REVIEW INPUT ONLY / NOT APPROVED",instructions:INSTRUCTIONS,activityId:d.activityId,titleVi:d.titleVi,scenarioRuleVi:d.scenarioRuleVi,roleInstructionVi:d.roleInstructionVi,messages:d.messages.map(m=>({messageId:m.id,zh:m.lines.map(l=>l.zh).join("")})),cards:d.cards.map(c=>({cardId:c.id,rows:c.rows.map(r=>({zh:r.line.zh}))}))}}
function dispatch(d,args){need(args.length===1&&["--report","--packet","--self-test"].includes(args[0]),"usage");if(args[0]==="--self-test")return selfTest(d);const report=validate(d);return args[0]==="--packet"?packet(d):report}
function selfTest(d){
 const before=JSON.stringify(d),r=validate(d),p=packet(d),hidden=clone(d);
 for(const l of [...hidden.messages.flatMap(m=>m.lines),...hidden.cards.flatMap(c=>c.rows.map(r=>r.line))]){l.pinyin="HIDDEN";l.meaningVi="HIDDEN";l.tokens=["HIDDEN"]}
 for(const c of hidden.cards)for(const row of c.rows){row.available="HIDDEN";row.item="HIDDEN"}
 hidden.cases=[];hidden.vocabulary=[];hidden.source={};for(const m of hidden.messages)m.item="HIDDEN";
 need(eq(p,packet(hidden))&&eq(r,validate(clone(d)))&&eq(p,packet(clone(d)))&&before===JSON.stringify(d),"isolation/determinism");
 let negative=0;function reject(fn){let failed=false;try{fn()}catch{failed=true}need(failed,"negative accepted");negative++}
 for(const mut of [x=>x.approved=true,x=>x.status="published",x=>x.scorePolicy="points",x=>x.source.taskGroup=7,x=>x.vocabulary.pop(),x=>x.vocabulary[2].cedictLine=1,x=>x.messages.reverse(),x=>x.messages[0].lines[1].zh="wrong",x=>x.messages[1].lines[1]=clone(x.messages[0].lines[1]),x=>x.cards.pop(),x=>x.cards[0].rows.reverse(),x=>x.cards[1].rows[1].available=true,x=>x.cases.pop(),x=>x.cases[0].outcome="decline",x=>x.cases[2].lines=clone(x.cases[0].lines),x=>x.cases.reverse(),x=>x.cases[7].lines[1].pinyin="wrong"]){const m=clone(d);mut(m);reject(()=>validate(m))}
 for(const args of [[],["--approve"],["--packet","extra"]])reject(()=>dispatch(d,args));
 return {...r,negativeControls:negative,neutralIsolation:true,deterministic:true};
}

try{
 for(const p of SOURCE.pins){const b=readFileSync(new URL("../"+p.path,import.meta.url));need(createHash("sha256").update("blob "+b.length+"\0").update(b).digest("hex")===p.gitBlob,"stale reference pin")}
 const d=JSON.parse(readFileSync(new URL("../docs/HSK1_TASK_BRIDGE_06.json",import.meta.url),"utf8"));
 process.stdout.write(JSON.stringify(dispatch(d,process.argv.slice(2)),null,2)+"\n");
}catch(e){console.error("FAIL: CT08 draft integrity; no approval.");process.exitCode=2}
