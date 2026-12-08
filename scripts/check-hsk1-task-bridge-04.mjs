// CT06 editorial draft; read-only. No score, approval, import or learner data.
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
const SOURCE={"syllabusSha256":"d8b6646599bc9a0c9616a4cb06d4b37461f8792f70a3171016d00fcd8eda09ad","taskPdfPage":8,"taskPrintedPage":5,"taskGroup":15,"grammarPdfPages":[386,387],"cedictSha256":"0bebc525e59022a5992b0c99c70585c75b71620ac0e3c2875fd188a21937872c","pilotPins":[{"path":"docs/HSK1_LISTENING_PILOT_01.json","gitBlob":"5fe12fff3a1313e8ed3185868f4f9bd80c55f9d2237c9a1b929505456166fabb"},{"path":"docs/HSK1_LISTENING_PILOT_02.json","gitBlob":"8bcb184ef67bd09d673a826a62153facb91287aec6b4cf97e75c2804d1a46385"},{"path":"docs/HSK1_LISTENING_PILOT_03.json","gitBlob":"6a0fe1f4d90b7fe8faabbacd837cb35323c35c2a0e1f3b6d3c058371d9964d75"},{"path":"docs/HSK1_LISTENING_PILOT_04.json","gitBlob":"1988f5bbaba102e9332be0d66f827e6908df214609cebd9028be6f5136cb7333"},{"path":"docs/HSK1_READING_PILOT_01.json","gitBlob":"65a680f41b99ff9dd4243e65b1092cc55abb129a06b0d12ecd51ffb0fe620173"},{"path":"docs/HSK1_READING_PILOT_02.json","gitBlob":"8da94e84366a3f3b879fbb3e7648f0ea0ef07a78e4136b75ba74bf940713c468"},{"path":"docs/HSK1_READING_PILOT_03.json","gitBlob":"4fad866af7227723d50c005e4445a77f0029e094bfcb20d32934da67ecde09be"}]};
const LEX=[["我",221,85,"wǒ",43991,"wo3"],["你",146,83,"nǐ",7533,"ni3"],["喜欢",225,85,"xǐhuan",22665,"xi3 huan5"],["吃",21,80,"chī",19568,"chi1"],["喝",77,81,"hē",22699,"he1"],["什么",182,84,"shénme",6044,"shen2 me5"],["包子",8,80,"bāozi",16039,"bao1 zi5"],["饺子",90,82,"jiǎozi",120283,"jiao3 zi5"],["面条儿",127,83,"miàntiáor",123951,"mian4 tiao2 r5"],["茶",17,80,"chá",94189,"cha2"],["水",192,84,"shuǐ",62390,"shui3"]];
const MENU=[["M1","food","饺子"],["M2","food","面条儿"],["M3","food","包子"],["M4","drink","水"],["M5","drink","茶"]];
const QS=[["CT06-Q1","retrieve-food-preference","你 喜欢 吃 什么"],["CT06-Q2","retrieve-drink-preference","你 喜欢 喝 什么"]];
const CARDS=[["A","包子","茶"],["B","包子","水"],["C","饺子","茶"],["D","饺子","水"],["E","面条儿","茶"],["F","面条儿","水"]];
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b),clone=x=>JSON.parse(JSON.stringify(x));
function need(ok,m){if(!ok)throw Error("CT06: "+m)}
const one=s=>typeof s==="string"&&s.length>0&&s.trim()===s&&!/[\r\n\u0000]/u.test(s);
const keys=(o,k)=>!!o&&typeof o==="object"&&!Array.isArray(o)&&eq(Object.keys(o).sort(),k.split(" ").sort());
const norm=s=>s.normalize("NFC").replace(/[\p{P}\p{Z}\s]/gu,"");
function validate(d,pilots){
 need(keys(d,"format status approved scorePolicy activityId titleVi source scenarioRuleVi roleInstructionVi vocabulary menu questions variants")&&d.format==="pvt-hsk1-task-bridge-04-v1"&&d.status==="draft-not-imported"&&d.approved===false&&d.scorePolicy==="none"&&d.activityId==="CT06","draft boundary");
 need(eq(d.source,SOURCE)&&one(d.titleVi)&&one(d.scenarioRuleVi)&&one(d.roleInstructionVi),"source/context");
 need(eq(d.vocabulary.map(v=>[v.hanzi,v.officialSerial,v.pdfPage,v.pinyin,v.cedictLine,v.cedictReading]),LEX),"lexical roster");
 const by=new Map(),used=new Set(),lines=[],sentences=[];
 for(const v of d.vocabulary){need(keys(v,"hanzi officialSerial pdfPage pinyin cedictLine cedictReading meaningVi")&&one(v.meaningVi),"lexical record");by.set(v.hanzi,v.pinyin)}
 function checkLine(l,t,p){
  need(keys(l,"zh pinyin meaningVi tokens")&&one(l.meaningVi)&&eq(l.tokens,t.split(" "))&&l.tokens.every(x=>by.has(x)),"tokens");
  const py=l.tokens.map(x=>by.get(x)).join(" ");
  need(l.zh===l.tokens.join("")+p&&l.pinyin===py[0].toUpperCase()+py.slice(1)+({"。":".","？":"?","":""}[p]),"line reconstruction");
  l.tokens.forEach(x=>used.add(x));lines.push(l);if(p)sentences.push(norm(l.zh));
 }
 need(d.menu.length===5&&d.questions.length===2&&d.variants.length===6,"rosters");
 const menuByWord=new Map();
 for(const [i,[id,kind,word]] of MENU.entries()){
  const m=d.menu[i];need(keys(m,"id kind line")&&m.id===id&&m.kind===kind,"menu roster");checkLine(m.line,word,"");menuByWord.set(word,id);
 }
 for(const [i,[id,purpose,t]] of QS.entries()){
  const q=d.questions[i];need(keys(q,"id purpose line")&&q.id===id&&q.purpose===purpose,"question");checkLine(q.line,t,"？");
 }
 const pairs=new Set();
 for(const [i,[id,food,drink]] of CARDS.entries()){
  const v=d.variants[i];
  need(keys(v,"id food drink rows models menuMatches")&&v.id===id&&v.food===food&&v.drink===drink,"card identity/facts");
  need(v.rows.length===2&&v.models.length===2&&eq(v.models.map(m=>m.questionId),QS.map(q=>q[0]))&&v.menuMatches.length===2,"row/model roster");
  for(const [j,[kind,word]] of [["food",food],["drink",drink]].entries()){
   const row=v.rows[j],m=v.models[j],match=v.menuMatches[j];
   need(keys(row,"kind line")&&row.kind===kind&&keys(m,"questionId line")&&keys(match,"questionId menuId")&&match.questionId===m.questionId&&match.menuId===menuByWord.get(word),"row/menu correspondence");
   checkLine(row.line,word,"");checkLine(m.line,"我 喜欢 "+(j===0?"吃 ":"喝 ")+word,"。");
  }
  pairs.add(food+"/"+drink);
 }
 need(pairs.size===6&&used.size===11&&lines.length===31,"coverage");
 const foods=MENU.filter(m=>m[1]==="food").map(m=>m[2]),drinks=MENU.filter(m=>m[1]==="drink").map(m=>m[2]);
 for(const food of foods)need(new Set(d.variants.filter(v=>v.food===food).map(v=>v.drink)).size===2,"food -> drink");
 for(const drink of drinks)need(new Set(d.variants.filter(v=>v.drink===drink).map(v=>v.food)).size===3,"drink -> food");
 need(Array.isArray(pilots)&&pilots.length===7,"pilot roster");
 const old=new Set();
 function walk(x){if(typeof x==="string"&&/[\u3400-\u9fff]/u.test(x))old.add(norm(x));else if(x&&typeof x==="object")Object.values(x).forEach(walk)}
 pilots.forEach(walk);
 const distinct=[...new Set(sentences)],collisions=distinct.filter(s=>old.has(s));
 need(eq(collisions,["你喜欢吃什么"]),"unexpected reuse or missing reuse");
 return {status:d.status,approved:false,vocabulary:used.size,menuItems:d.menu.length,cards:d.variants.length,rows:12,questions:2,modelCases:12,menuMatches:12,lineOccurrences:lines.length,tokenOccurrences:lines.reduce((n,l)=>n+l.tokens.length,0),distinctSentences:distinct.length,exactPilotReuse:collisions,foodDrinkPairs:pairs.size,possibleDrinksGivenFood:2,possibleFoodsGivenDrink:3,audioAccepted:0};
}
function packet(d){
 return {format:"pvt-hsk1-ct06-neutral-review-v1",status:"REVIEW INPUT ONLY / NOT APPROVED",instructions:[
 "Chỉ dùng gói này trong cuộc trò chuyện AI tách biệt. Khai báo nếu đã đọc bản soạn, câu mẫu, kho mã hoặc phản biện trước. Không coi sở thích giả lập là đặc điểm chung của người Trung Quốc.",
 "Với từng thẻ A–F, diễn giải hai dữ kiện bằng tiếng Việt, tự trả lời Q1 và Q2 bằng tiếng Trung, nêu căn cứ, rồi chọn mã món tương ứng trong thực đơn chung. Không ép câu trả lời trùng nguyên văn.",
 "Nhận xét hai câu hỏi về độ tự nhiên, ý nghĩa và mức phù hợp người mới học; kiểm tra nghĩa năm mục thực đơn, phân biệt 包子, 饺子, 面条儿, 茶 và 水. Ghi nhận nếu có cách đọc hoặc cách dùng khác; không suy ra thành phần, giá, cách chế biến hay sở thích thực tế.",
 "Kiểm tra sáu tổ hợp, quyền nhìn thẻ, thời điểm ghi dữ kiện nghe được và tìm mục thực đơn. Phân biệt đọc nhận diện, nghe và nói có hướng dẫn với năng lực đã kiểm định; nêu phần mục XV chưa bao phủ. Trả về 12 diễn giải, 12 câu trả lời, 12 mã mục, 2 nhận xét câu hỏi, 5 nhận xét mục thực đơn và 1 nhận xét thiết kế. Không chấm điểm, đánh giá phát âm, xác nhận HSK hoặc phê duyệt."
 ],activityId:d.activityId,titleVi:d.titleVi,scenarioRuleVi:d.scenarioRuleVi,roleInstructionVi:d.roleInstructionVi,menu:d.menu.map(m=>({menuId:m.id,kind:m.kind,zh:m.line.zh})),questions:d.questions.map(q=>({questionId:q.id,purpose:q.purpose,zh:q.line.zh})),cards:d.variants.map(v=>({cardId:v.id,rows:v.rows.map(r=>({kind:r.kind,zh:r.line.zh}))}))};
}
function selfTest(d,pilots){
 const before=JSON.stringify(d),report=validate(d,pilots),p=packet(d);
 need(eq(report,validate(clone(d),pilots))&&eq(p,packet(clone(d)))&&before===JSON.stringify(d),"determinism");
 const hidden=clone(d);
 for(const v of hidden.variants){for(const r of v.rows){r.line.pinyin="HIDDEN";r.line.meaningVi="HIDDEN";r.line.tokens=["HIDDEN"]}v.models=[{line:{zh:"HIDDEN_MODEL"}}];v.menuMatches=[{menuId:"HIDDEN_KEY"}]}
 for(const r of [...hidden.menu,...hidden.questions]){r.line.pinyin="HIDDEN";r.line.meaningVi="HIDDEN";r.line.tokens=["HIDDEN"]}
 hidden.vocabulary=[];need(eq(p,packet(hidden)),"neutral isolation");
 let negative=0;
 const reject=f=>{let failed=false;try{f()}catch{failed=true}need(failed,"negative accepted");negative++};
 for(const mut of [
 x=>x.approved=true,x=>x.status="published",x=>x.scorePolicy="points",x=>x.source.taskGroup=7,x=>x.source.pilotPins.pop(),x=>x.vocabulary.pop(),x=>x.vocabulary[2].pinyin="wrong",
 x=>x.menu.reverse(),x=>x.menu[0].kind="drink",x=>x.questions.reverse(),x=>x.questions[0].line.zh="wrong",x=>x.variants.pop(),x=>x.variants[0].rows.reverse(),
 x=>x.variants[1].drink="茶",x=>x.variants[0].models[0].line=clone(x.variants[2].models[0].line),x=>x.variants[0].menuMatches[0].menuId="M1",x=>x.variants[0].menuMatches.reverse()
 ]){const m=clone(d);mut(m);reject(()=>validate(m,pilots))}
 const extra=clone(pilots);extra[0]={...extra[0],synthetic:d.questions[1].line.zh};reject(()=>validate(d,extra));
 for(const a of [[],["--approve"],["--packet","extra"]])reject(()=>dispatch(d,pilots,a));
 return {...report,negativeControls:negative,neutralIsolation:true,deterministic:true};
}
function dispatch(d,pilots,args){
 need(args.length===1&&["--report","--packet","--self-test"].includes(args[0]),"usage");
 if(args[0]==="--self-test")return selfTest(d,pilots);
 const r=validate(d,pilots);return args[0]==="--report"?r:packet(d);
}
// NODE_LOADER
function readPinned(path,sha){
 const b=readFileSync(new URL("../"+path,import.meta.url));need(createHash("sha256").update("blob "+b.length+"\0").update(b).digest("hex")===sha,"pilot pin mismatch");return JSON.parse(new TextDecoder("utf-8",{fatal:true}).decode(b));
}
try{
 const d=JSON.parse(readFileSync(new URL("../docs/HSK1_TASK_BRIDGE_04.json",import.meta.url),"utf8"));
 const pilots=SOURCE.pilotPins.map(({path,gitBlob})=>readPinned(path,gitBlob));
 process.stdout.write(JSON.stringify(dispatch(d,pilots,process.argv.slice(2)),null,2)+"\n");
}catch(e){console.error("FAIL: "+e.message+"; not approved.");process.exitCode=2}
