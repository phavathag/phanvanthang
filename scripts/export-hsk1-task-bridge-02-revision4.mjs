// Read-only Revision 4 exports. No learner state, scoring or approval.
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
const PINS={
 base:"0884de7676d641caef3a4c529312bed9c8283570c46906a714899d56bf825253",
 overlay:"ff7736292cd771904360eb19b5e16e7409b37b153bfe319ac8c0e75db085ef6a",
 checker:"1886f3fcc61471e9efb1088c2d1bef615c33d0afad845bf19eca29096d8c79d6"
};
const STATUS="AI-AUTHORED DRAFT / NOT IMPORTED / NOT APPROVED / NO SCORE";
const IDS=["CT03B","CT04"], VARIANTS=["A","B","C","D","E","F","G","H"];
const PURPOSES=[["retrieve","retrieve","confirm","practice-known"],["retrieve","confirm","retrieve","retrieve"]];
const INSTRUCTIONS=[
 "Phản biện văn bản trong cuộc trò chuyện AI tách biệt. Chỉ dùng gói này; không đọc bản trước, câu mẫu, lời giải, repo hoặc nhận xét bên biên soạn. Khai báo nếu đã tiếp xúc các tài liệu đó; không gọi là phản biện mù khi đã xem.",
 "Với từng hoạt động và từng thẻ A-H: diễn giải hai hàng bằng tiếng Việt; tự trả lời bốn câu bằng tiếng Trung giản thể, kèm căn cứ dữ kiện. Nếu thiếu hoặc mơ hồ, nêu rõ, không ép đáp án.",
 "Với tám câu hỏi, nhận xét tính tự nhiên, đủ ngữ cảnh và phù hợp người mới học. Đánh giá quy ước và hướng dẫn vai, phân biệt truy hồi, xác nhận và luyện mẫu đã biết; không coi mọi lượt hỏi là dữ kiện mới.",
 "Kiểm tra trên toàn bộ tám thẻ mỗi hoạt động: số giá trị khả dĩ còn lại của giờ ngày kia khi biết giờ một ngày; ở hoạt động vị trí, khả năng suy kích thước nơi còn lại và khả năng suy vị trí. Nêu điều kiện suy đoán, ví dụ hoặc phản ví dụ từ thẻ; không suy ra hành vi người học thật.",
 "Trả về 16 thẻ, 32 diễn giải hàng, 64 câu trả lời có mã hoạt động/thẻ/câu, 8 nhận xét cấp câu và 2 nhận xét thiết kế. Ghi rõ giới hạn: không chấm điểm, không đánh giá phát âm, không xác nhận đạt HSK hoặc phê duyệt."
];
const clone=x=>JSON.parse(JSON.stringify(x)),eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
function need(ok,m){if(!ok)throw Error("revision 4 export: "+m)}
function one(s){need(typeof s==="string"&&s.length>0&&s.trim()===s&&!/[\r\n\u0000]/u.test(s),"invalid line");return s}
function line(l){return [one(l?.zh),one(l?.pinyin),one(l?.meaningVi)]}
function project(d){
 need(d.format==="pvt-hsk1-task-bridge-02-revision4-expanded-v1"&&d.status==="draft-not-imported"&&d.approved===false&&d.scorePolicy==="none"&&d.baseGitBlob===PINS.base,"draft boundary");
 need(eq(d.activities.map(a=>a.id),IDS),"activity roster");
 return d.activities.map((a,i)=>{
  need(eq(a.questionPurposes,PURPOSES[i])&&eq(a.questions.map(q=>q.id),[1,2,3,4].map(j=>a.id+"-Q"+j)),"question roster");
  need(eq(a.variants.map(v=>v.id),VARIANTS),"card roster");
  return {id:a.id,title:one(a.titleVi),rule:one(a.scenarioRuleVi),instruction:one(a.roleInstructionVi),purposes:[...a.questionPurposes],questions:a.questions.map(q=>[q.id,...line(q.line)]),variants:a.variants.map(v=>{
   need(v.rows.length===2&&eq(v.models.map(m=>m.questionId),a.questions.map(q=>q.id)),"row/model roster");
   return {id:v.id,rows:v.rows.map(r=>line(r.line)),models:v.models.map(m=>[m.questionId,...line(m.line)])};
  })};
 });
}
function neutral(p){
 return {format:"pvt-hsk1-task-bridge-02-revision4-neutral-review-v1",status:"REVIEW INPUT ONLY / NOT APPROVED",instructions:[...INSTRUCTIONS],activities:p.map(a=>({
  activityId:a.id,titleVi:a.title,scenarioRuleVi:a.rule,roleInstructionVi:a.instruction,
  questions:a.questions.map(([q,zh],i)=>({questionId:q,zh,purpose:a.purposes[i]})),cards:a.variants.map(v=>({cardId:v.id,rowsZh:v.rows.map(r=>r[0])}))
 }))};
}
function sheet(a,role,v){
 const heading={ask:"PHIẾU NGƯỜI HỎI","ask-hint":"GỢI Ý CÂU HỎI",card:"THẺ NGƯỜI ĐÁP","card-hint":"GỢI Ý ĐỌC THẺ",model:"MẪU THAM KHẢO SAU LƯỢT THỬ"}[role];
 const content=[STATUS,"Revision 4 proposal | "+a.id+" | "+a.title,heading+(v?" "+v.id:""),"",a.rule,a.instruction,""];
 if(role==="ask"){
  content.push("Chỉ người hỏi xem. Hỏi theo chữ Hán, ghi thông tin nghe được; không xem thẻ người đáp.","");
  for(const [q,zh] of a.questions)content.push(q+": "+zh,"Dữ kiện / xác nhận: ______________________________","");
 }else if(role==="ask-hint"){
  content.push("Chỉ mở khi cần trợ giúp; không có dữ kiện riêng trên thẻ.","");
  for(const [q,zh,py,vi] of a.questions)content.push(q+": "+zh,py,vi,"");
 }else if(role==="card"){
  content.push("Chỉ người đáp xem một thẻ. Đọc chữ Hán rồi tự trả lời; không đưa thẻ cho người hỏi.","");
  for(const [zh] of v.rows)content.push(zh,"");
 }else if(role==="card-hint"){
  content.push("Chỉ người đáp mở nếu cần trợ giúp đọc thẻ.","");
  for(const [zh,py,vi] of v.rows)content.push(zh,py,vi,"");
 }else if(role==="model"){
  content.push("Chỉ mở sau lượt thử. So sánh dữ kiện, không ép nói nguyên văn; không tự chấm điểm.","");
  for(const [q,zh,py,vi] of v.models)content.push(q+": "+zh,py,vi,"");
  content.push("Tự kiểm đọc / hỏi / đáp: đã thử · cần trợ giúp · chưa thử.");
 }else throw Error("role");
 content.push("Bản đề xuất AI biên soạn; chưa phản biện Revision 4 hoặc nghiệm thu âm thanh. Dữ kiện giả lập.");
 return {name:a.id+"-"+role+(v?"-"+v.id:"")+".txt",content:content.join("\n")+"\n"};
}
function bundle(p){
 const sheets=[];
 for(const a of p){
  for(const role of ["ask","ask-hint"])sheets.push(sheet(a,role));
  for(const v of a.variants)for(const role of ["card","card-hint","model"])sheets.push(sheet(a,role,v));
 }
 return {format:"pvt-hsk1-revision4-role-sheets-v1",status:STATUS,sourcePins:PINS,sheets};
}
function dispatch(d,args){
 need(args.length===1&&["--packet","--bundle","--self-test"].includes(args[0]),"usage: --packet | --bundle | --self-test");
 const p=project(d);
 return args[0]==="--packet"?JSON.stringify(neutral(p),null,2)+"\n":args[0]==="--bundle"?JSON.stringify(bundle(p))+"\n":JSON.stringify(selfTest(d,p),null,2)+"\n";
}
function selfTest(d,p){
 const n=neutral(p),b=bundle(p),keys=(o,k)=>eq(Object.keys(o),k);
 need(keys(n,["format","status","instructions","activities"]),"packet keys");
 let questions=0,cards=0,rows=0,roleChecks=0;
 const hanzi=s=>s.split("\n").filter(l=>/[\u3400-\u9fff]/u.test(l));
 const find=name=>b.sheets.find(s=>s.name===name).content;
 need(b.sheets.length===52&&new Set(b.sheets.map(s=>s.name)).size===52,"sheet roster");
 for(const [i,a] of p.entries()){
  const x=n.activities[i];
  need(keys(x,["activityId","titleVi","scenarioRuleVi","roleInstructionVi","questions","cards"])&&x.activityId===a.id&&x.roleInstructionVi===a.instruction&&x.scenarioRuleVi===a.rule,"neutral context");
  for(const [j,q] of a.questions.entries()){
   need(keys(x.questions[j],["questionId","zh","purpose"])&&eq(x.questions[j],{questionId:q[0],zh:q[1],purpose:a.purposes[j]}),"neutral question");questions++;
  }
  const ask=find(a.id+"-ask.txt"),hint=find(a.id+"-ask-hint.txt"),expected=a.questions.map(q=>q[0]+": "+q[1]);
  need(eq(hanzi(ask),expected)&&eq(hanzi(hint),expected),"ask projection");
  for(const [q,z,py,vi] of a.questions)need(!ask.split("\n").includes(py)&&!ask.split("\n").includes(vi)&&hint.split("\n").includes(py)&&hint.split("\n").includes(vi),"ask hint separation");
  roleChecks+=2;
  for(const [j,v] of a.variants.entries()){
   need(keys(x.cards[j],["cardId","rowsZh"])&&eq(x.cards[j],{cardId:v.id,rowsZh:v.rows.map(r=>r[0])}),"neutral card");cards++;rows+=2;
   const c=find(a.id+"-card-"+v.id+".txt"),h=find(a.id+"-card-hint-"+v.id+".txt"),m=find(a.id+"-model-"+v.id+".txt");
   need(eq(hanzi(c),v.rows.map(r=>r[0]))&&eq(hanzi(h),v.rows.map(r=>r[0]))&&eq(hanzi(m),v.models.map(r=>r[0]+": "+r[1])),"card/model projection");
   for(const [z,py,vi] of v.rows)need(!c.split("\n").includes(py)&&!c.split("\n").includes(vi)&&h.split("\n").includes(py)&&h.split("\n").includes(vi),"card hint separation");
   for(const [q,z,py,vi] of v.models)need(m.split("\n").includes(py)&&m.split("\n").includes(vi),"model hint projection");
   roleChecks+=3;
  }
 }
 const hidden=clone(d);
 for(const a of hidden.activities){
  for(const q of a.questions){q.line.pinyin="HIDDEN_PY";q.line.meaningVi="HIDDEN_GLOSS";q.line.tokens=["HIDDEN_TOKEN"];}
  for(const v of a.variants){
   for(const r of v.rows){r.line.pinyin="HIDDEN_PY";r.line.meaningVi="HIDDEN_GLOSS";r.fact="HIDDEN_FACT";}
   for(const m of v.models){m.line={zh:"HIDDEN_MODEL",pinyin:"HIDDEN_PY",meaningVi:"HIDDEN_GLOSS"};m.fact="HIDDEN_FACT";}
  }
 }
 need(eq(n,neutral(project(hidden))),"neutral field isolation");
 need(eq(n,neutral(project(clone(d))))&&eq(b,bundle(project(clone(d)))),"nondeterministic");
 let negativeArgs=0,negativeData=0;
 function reject(f){let fail=false;try{f()}catch{fail=true}need(fail,"negative accepted")}
 for(const args of [[],["--packet","extra"],["--bundle","extra"],["--self-test","extra"],["--model"],["--sheet"]]){reject(()=>dispatch(d,args));negativeArgs++}
 for(const mut of [x=>x.approved=true,x=>x.status="approved",x=>x.scorePolicy="points",x=>x.baseGitBlob="wrong",x=>x.activities.reverse(),x=>x.activities[0].questionPurposes[2]="retrieve",x=>x.activities[0].questions.pop(),x=>x.activities[1].variants.pop(),x=>x.activities[0].variants[0].rows.pop(),x=>x.activities[0].variants[0].models[0].questionId="CT04-Q1",x=>x.activities[0].questions[0].line.zh+="\nanswer",x=>x.activities[1].variants[0].rows[0].line.pinyin=""]){
  const m=clone(d);mut(m);reject(()=>project(m));negativeData++;
 }
 return {questions,cards,rows,cases:cards*4,sheets:b.sheets.length,roleChecks,negativeArgs,negativeData,neutralFieldIsolation:true,deterministic:true,approved:false};
}
function pinned(url,pin){
 const bytes=readFileSync(url);
 need(createHash("sha256").update("blob "+bytes.length+"\0").update(bytes).digest("hex")===pin,"byte pin mismatch");
}
try{
 const checker=new URL("./check-hsk1-task-bridge-02-revision4.mjs",import.meta.url);
 pinned(checker,PINS.checker);
 pinned(new URL("../docs/HSK1_TASK_BRIDGE_02_REVISION4.json",import.meta.url),PINS.overlay);
 pinned(new URL("../docs/HSK1_TASK_BRIDGE_02.json",import.meta.url),PINS.base);
 const raw=execFileSync(process.execPath,[fileURLToPath(checker),"--candidate"],{encoding:"utf8",maxBuffer:2*1024*1024});
 process.stdout.write(dispatch(JSON.parse(raw),process.argv.slice(2)));
}catch(e){console.error("FAIL: revision 4 export; no approval.");process.exitCode=2}
