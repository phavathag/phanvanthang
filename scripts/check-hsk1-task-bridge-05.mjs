// CT07 editorial draft only; no learner IDs, scores or approval.
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
const SOURCE={"syllabusSha256":"d8b6646599bc9a0c9616a4cb06d4b37461f8792f70a3171016d00fcd8eda09ad","taskPdfPage":8,"taskPrintedPage":5,"taskGroup":13,"grammarPdfPages":[386,387,388],"cedictSha256":"0bebc525e59022a5992b0c99c70585c75b71620ac0e3c2875fd188a21937872c","comparisonPins":[{"path":"docs/HSK1_LISTENING_PILOT_01.json","gitBlob":"5fe12fff3a1313e8ed3185868f4f9bd80c55f9d2237c9a1b929505456166fabb"},{"path":"docs/HSK1_LISTENING_PILOT_02.json","gitBlob":"8bcb184ef67bd09d673a826a62153facb91287aec6b4cf97e75c2804d1a46385"},{"path":"docs/HSK1_LISTENING_PILOT_03.json","gitBlob":"6a0fe1f4d90b7fe8faabbacd837cb35323c35c2a0e1f3b6d3c058371d9964d75"},{"path":"docs/HSK1_LISTENING_PILOT_04.json","gitBlob":"1988f5bbaba102e9332be0d66f827e6908df214609cebd9028be6f5136cb7333"},{"path":"docs/HSK1_READING_PILOT_01.json","gitBlob":"65a680f41b99ff9dd4243e65b1092cc55abb129a06b0d12ecd51ffb0fe620173"},{"path":"docs/HSK1_READING_PILOT_02.json","gitBlob":"8da94e84366a3f3b879fbb3e7648f0ea0ef07a78e4136b75ba74bf940713c468"},{"path":"docs/HSK1_READING_PILOT_03.json","gitBlob":"4fad866af7227723d50c005e4445a77f0029e094bfcb20d32934da67ecde09be"},{"path":"docs/HSK1_TASK_BRIDGE_02.json","gitBlob":"0884de7676d641caef3a4c529312bed9c8283570c46906a714899d56bf825253"},{"path":"docs/HSK1_TASK_BRIDGE_03.json","gitBlob":"4101b0cf2fe1de785103f975a53886028dffc627d506a34662fcf2b88f28fed5"},{"path":"docs/HSK1_TASK_BRIDGE_04.json","gitBlob":"cafabafe3edacecad6b5358547ae01026ee3369e8536e1840a720655d6aa31a6"}]};
const LEX=[["我",221,85,"wǒ",43991,"wo3"],["你",146,83,"nǐ",7533,"ni3"],["下课",228,85,"xiàkè",2070,"xia4 ke4"],["后",80,81,"hòu",40089,"hou4"],["想",233,85,"xiǎng",42623,"xiang3"],["做",299,87,"zuò",9180,"zuo4"],["什么",182,84,"shénme",6044,"shen2 me5"],["去",167,84,"qù",18111,"qu4"],["几",85,82,"jǐ",38273,"ji3"],["点",33,80,"diǎn",124758,"dian3"],["下午",229,85,"xiàwǔ",1930,"xia4 wu3"],["三",173,84,"sān",1189,"san1"],["四",198,84,"sì",23761,"si4"],["五",223,85,"wǔ",4984,"wu3"],["书店",191,84,"shūdiàn",54599,"shu1 dian4"],["买",116,82,"mǎi",103705,"mai3"],["书",190,84,"shū",54575,"shu1"],["电影院",38,80,"diànyǐngyuàn",117343,"dian4 ying3 yuan4"],["看",99,82,"kàn",78396,"kan4"],["电影",37,80,"diànyǐng",117333,"dian4 ying3"]];
const ACTS=[["bookshop","去 书店 买 书"],["cinema","去 电影院 看 电影"]];
const TIMES=[["four","下午 四 点"],["five","下午 五 点"]];
const INSTRUCTIONS=["Chỉ dùng gói này trong cuộc trò chuyện AI mới tách biệt; khai báo nếu đã xem bản soạn, kho mã, mẫu đáp hoặc phản biện trước.","Diễn giải lịch chung và hai hàng trên từng thẻ A–D bằng tiếng Việt; tự trả lời Q1 và Q2 bằng tiếng Trung và nêu căn cứ. Không ép trùng nguyên văn, không suy ra giờ hoạt động từ giờ xuất phát.","Nhận xét lịch chung và hai câu hỏi: tự nhiên, nghĩa, mức phù hợp người mới học; phân biệt 下课后, 想, 几点去; kiểm tra câu hỏi Q2 có đủ quy chiếu sau Q1 hay không, và yêu cầu buổi + giờ có phải quy ước của hoạt động.","Kiểm tra bốn tổ hợp ngày giả định, hoạt động và giờ xuất phát, quyền xem thẻ, thông tin đã biết, thứ tự và ghi nhận nghe trước đối chiếu; nêu phạm vi đọc lịch/giới thiệu dự định và giới hạn. Trả về 1 diễn giải lịch chung, 8 diễn giải hàng, 8 câu trả lời và căn cứ, 3 nhận xét lịch/câu hỏi và 1 nhận xét thiết kế. Không chấm điểm, xác nhận HSK, phát âm, hiệu quả thực nghiệm hoặc phê duyệt."];
const Q=[["CT07-Q1","retrieve-activity","你 下课 后 想 做 什么"],["CT07-Q2","retrieve-departure","你 想 几 点 去"]];
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b),clone=x=>JSON.parse(JSON.stringify(x));
function need(ok,m){if(!ok)throw Error("CT07: "+m)}
const one=s=>typeof s==="string"&&s.trim()===s&&s.length>0&&!/[\r\n\u0000]/u.test(s);
const keys=(o,k)=>!!o&&typeof o==="object"&&!Array.isArray(o)&&eq(Object.keys(o).sort(),k.split(" ").sort());
const norm=s=>s.normalize("NFC").replace(/[\p{P}\p{Z}\s]/gu,"");
function validate(d,prior){
 need(keys(d,"format status approved scorePolicy activityId titleVi source scenarioRuleVi roleInstructionVi vocabulary sharedSchedule questions variants")&&d.format==="pvt-hsk1-task-bridge-05-v1"&&d.activityId==="CT07"&&d.status==="draft-not-imported"&&d.approved===false&&d.scorePolicy==="none","draft boundary");
 need(eq(d.source,SOURCE)&&one(d.titleVi)&&one(d.scenarioRuleVi)&&one(d.roleInstructionVi),"source/context");
 need(eq(d.vocabulary.map(v=>[v.hanzi,v.officialSerial,v.pdfPage,v.pinyin,v.cedictLine,v.cedictReading]),LEX),"lexical locators");
 const by=new Map(),used=new Set(),lines=[],sentences=[];
 for(const v of d.vocabulary){need(keys(v,"hanzi officialSerial pdfPage pinyin cedictLine cedictReading meaningVi")&&one(v.meaningVi),"lexical record");by.set(v.hanzi,v.pinyin)}
 function line(l,t,p){
  need(keys(l,"zh pinyin meaningVi tokens")&&one(l.meaningVi)&&eq(l.tokens,t.split(" "))&&l.tokens.every(x=>by.has(x)),"line tokens");
  const py=l.tokens.map(t=>by.get(t)).join(" ");
  need(l.zh===l.tokens.join("")+p&&l.pinyin===py[0].toUpperCase()+py.slice(1)+({"。":".","？":"?","":""}[p]),"line reconstruction");
  l.tokens.forEach(t=>used.add(t));lines.push(l);if(p)sentences.push(norm(l.zh));
 }
 need(keys(d.sharedSchedule,"id line")&&d.sharedSchedule.id==="CT07-S0","shared schedule");
 line(d.sharedSchedule.line,"下午 三 点 下课","。");
 need(d.questions.length===2&&d.variants.length===4,"roster");
 for(const [i,[id,purpose,t]] of Q.entries()){const q=d.questions[i];need(keys(q,"id purpose line")&&q.id===id&&q.purpose===purpose,"question");line(q.line,t,"？")}
 const pairs=new Set();
 for(const [i,v] of d.variants.entries()){
  const [act,a]=ACTS[Math.floor(i/2)],[dep,t]=TIMES[i%2];
  need(keys(v,"id activity departure rows models")&&v.id==="ABCD"[i]&&v.activity===act&&v.departure===dep,"card facts");
  need(v.rows.length===2&&v.models.length===2,"card row/model count");
  for(const [j,[kind,tok,model]] of [["activity",a,"我 想 "+a],["departure",t,"我 想 "+t+" 去"]].entries()){
   const r=v.rows[j],m=v.models[j];
   need(keys(r,"kind line")&&r.kind===kind&&keys(m,"questionId line")&&m.questionId===Q[j][0],"row/model roster");
   line(r.line,tok,"");line(m.line,model,"。");
  }
  pairs.add(act+"/"+dep);
 }
 need(pairs.size===4&&used.size===20&&lines.length===19,"coverage");
 for(const [a] of ACTS)need(new Set(d.variants.filter(v=>v.activity===a).map(v=>v.departure)).size===2,"activity to departure");
 for(const [t] of TIMES)need(new Set(d.variants.filter(v=>v.departure===t).map(v=>v.activity)).size===2,"departure to activity");
 need(Array.isArray(prior)&&prior.length===SOURCE.comparisonPins.length,"comparison roster");
 const old=new Set();function walk(x){if(typeof x==="string"&&/[\u3400-\u9fff]/u.test(x))old.add(norm(x));else if(x&&typeof x==="object")Object.values(x).forEach(walk)}prior.forEach(walk);
 const distinct=[...new Set(sentences)],collisions=distinct.filter(x=>old.has(x));need(collisions.length===0,"exact prior sentence reuse");
 return {status:d.status,approved:false,vocabulary:used.size,sharedSchedule:1,questions:2,cards:4,rows:8,modelCases:8,lineOccurrences:lines.length,tokenOccurrences:lines.reduce((n,l)=>n+l.tokens.length,0),distinctSentences:distinct.length,comparisonFiles:prior.length,exactSentenceCollisions:collisions.length,activityDeparturePairs:pairs.size,partnerValues:[2,2],audioAccepted:0};
}
function packet(d){
 return {format:"pvt-hsk1-ct07-neutral-review-v1",status:"REVIEW INPUT ONLY / NOT APPROVED",instructions:[...INSTRUCTIONS],activityId:d.activityId,titleVi:d.titleVi,scenarioRuleVi:d.scenarioRuleVi,roleInstructionVi:d.roleInstructionVi,sharedSchedule:{id:d.sharedSchedule.id,zh:d.sharedSchedule.line.zh},questions:d.questions.map(q=>({questionId:q.id,purpose:q.purpose,zh:q.line.zh})),cards:d.variants.map(v=>({cardId:v.id,rows:v.rows.map(r=>({kind:r.kind,zh:r.line.zh}))}))};
}
function dispatch(d,prior,args){need(args.length===1&&["--report","--packet","--self-test"].includes(args[0]),"usage");if(args[0]==="--self-test")return selfTest(d,prior);const r=validate(d,prior);return args[0]==="--packet"?packet(d):r}
function selfTest(d,prior){
 const before=JSON.stringify(d),r=validate(d,prior),p=packet(d);
 need(eq(r,validate(clone(d),prior))&&eq(p,packet(clone(d)))&&before===JSON.stringify(d),"determinism");
 const hidden=clone(d);for(const x of [hidden.sharedSchedule,...hidden.questions,...hidden.variants.flatMap(v=>v.rows)]){x.line.pinyin="HIDDEN";x.line.meaningVi="HIDDEN";x.line.tokens=["HIDDEN"]}for(const v of hidden.variants)v.models=[{line:{zh:"HIDDEN_MODEL"}}];hidden.vocabulary=[];
 need(eq(p,packet(hidden)),"neutral isolation");
 let negative=0;function reject(f){let fail=false;try{f()}catch{fail=true}need(fail,"negative accepted");negative++}
 for(const mut of [x=>x.approved=true,x=>x.status="published",x=>x.scorePolicy="points",x=>x.source.taskGroup=12,x=>x.source.comparisonPins.pop(),x=>x.vocabulary.pop(),x=>x.vocabulary[2].pinyin="wrong",x=>x.sharedSchedule.line.zh="下午五点下课。",x=>x.questions.reverse(),x=>x.questions[1].line.zh="wrong",x=>x.variants.pop(),x=>x.variants[0].rows.reverse(),x=>x.variants[1].departure="four",x=>x.variants[0].models[0].line=clone(x.variants[2].models[0].line),x=>x.variants[0].models[1].line=clone(x.variants[1].models[1].line),x=>x.variants[0].models.reverse()]){const m=clone(d);mut(m);reject(()=>validate(m,prior))}
 const extra=clone(prior);extra[0]={...extra[0],synthetic:d.questions[0].line.zh};reject(()=>validate(d,extra));
 for(const args of [[],["--approve"],["--packet","extra"]])reject(()=>dispatch(d,prior,args));
 return {...r,negativeControls:negative,neutralIsolation:true,deterministic:true};
}
// NODE_LOADER
function readPinned(path,sha){
 const b=readFileSync(new URL("../"+path,import.meta.url));need(createHash("sha256").update("blob "+b.length+"\0").update(b).digest("hex")===sha,"comparison pin mismatch");return JSON.parse(new TextDecoder("utf-8",{fatal:true}).decode(b));
}
try{
 const d=JSON.parse(readFileSync(new URL("../docs/HSK1_TASK_BRIDGE_05.json",import.meta.url),"utf8"));
 const prior=SOURCE.comparisonPins.map(({path,gitBlob})=>readPinned(path,gitBlob));
 process.stdout.write(JSON.stringify(dispatch(d,prior,process.argv.slice(2)),null,2)+"\n");
}catch(e){console.error("FAIL: "+e.message+"; not approved.");process.exitCode=2}
