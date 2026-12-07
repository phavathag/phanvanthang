// Read-only neutral reviewer packet; never emits models or verdicts.
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
const SOURCE={path:"docs/HSK1_TASK_BRIDGE_02.json",gitBlob:"0884de7676d641caef3a4c529312bed9c8283570c46906a714899d56bf825253"};
const IDS=["CT03B","CT04"], CARDS=["A","B","C","D"];
const INSTRUCTIONS=[
 "Bạn là người phản biện AI tách phiên, không phải người duyệt chuyên môn. Chỉ dùng gói này để trả lời trước; không mở kho mã, bài mẫu, gợi ý hoặc nhận xét của người biên soạn. Nếu đã xem, ghi rõ mức độ tiếp xúc.",
 "Với từng hoạt động và từng thẻ A–D: tự diễn giải hai dòng thẻ, sau đó trả lời cả bốn câu bằng tiếng Trung giản thể, kèm giải thích ngắn bằng tiếng Việt về dữ kiện làm căn cứ. Nếu không đủ dữ kiện, hãy nói rõ; không ép một đáp án.",
 "Với từng câu hỏi, xem có tự nhiên, đủ ngữ cảnh và phù hợp người mới học không. Phân biệt dữ kiện cần hỏi, dữ kiện đã biết chung, và dữ kiện có thể suy ra từ câu khác; ghi rõ khả năng suy đoán hoặc mơ hồ nếu có. Đề xuất cách sửa riêng nếu cần, không sửa dữ liệu gốc.",
 "Ghi rõ đây là phân tích văn bản, không phải thử nghiệm người học, đánh giá phát âm hay kiểm định cấp độ. Không tự cho điểm hoặc phê duyệt. Trả lời 8 thẻ / 32 trường hợp câu hỏi và 8 nhận xét cấp câu hỏi, dùng đúng mã hoạt động, thẻ và câu."
];
function require(ok,m){if(!ok)throw Error("HSK1 review: "+m)}
function oneLine(s){require(typeof s==="string"&&s.length>0&&s.trim()===s&&!/[\r\n\u0000]/u.test(s),"invalid line");return s}
function roster(rows,ids){return Array.isArray(rows)&&rows.length===ids.length&&rows.every((x,i)=>x&&x.id===ids[i])}
function project(d){
 require(d&&d.format==="pvt-hsk1-task-bridge-02-v2"&&d.status==="draft-not-imported"&&d.approved===false&&d.scorePolicy==="none","draft boundary");
 require(roster(d.activities,IDS),"activity roster");
 return {format:"pvt-hsk1-task-bridge-02-neutral-review-v1",status:"REVIEW INPUT ONLY / NOT APPROVED",instructions:[...INSTRUCTIONS],activities:d.activities.map(a=>{
   const qs=[1,2,3,4].map(i=>a.id+"-Q"+i);
   require(roster(a.questions,qs)&&roster(a.variants,CARDS),"question/card roster");
   return {activityId:a.id,titleVi:oneLine(a.titleVi),scenarioRuleVi:oneLine(a.scenarioRuleVi),
     questions:a.questions.map(q=>({questionId:q.id,zh:oneLine(q.line?.zh)})),
     cards:a.variants.map(v=>{
       require(Array.isArray(v.rows)&&v.rows.length===2,"card row count");
       return {cardId:v.id,rowsZh:v.rows.map(r=>oneLine(r.line?.zh))};
     })
   };
 })};
}
function dispatch(d,args){
 if(args.length===1&&args[0]==="--packet")return JSON.stringify(project(d),null,2)+"\n";
 if(args.length===1&&args[0]==="--self-test")return JSON.stringify(selfTest(d),null,2)+"\n";
 throw Error("usage: --packet | --self-test");
}
function selfTest(d){
 const p=project(d),clone=x=>JSON.parse(JSON.stringify(x)),eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 const keys=(o,k)=>eq(Object.keys(o),k);
 require(keys(p,["format","status","instructions","activities"]),"packet keys");
 let questions=0,cards=0,rows=0,cases=0;
 for(const [i,a] of p.activities.entries()){
   const s=d.activities[i];
   require(keys(a,["activityId","titleVi","scenarioRuleVi","questions","cards"]),"activity keys");
   require(a.titleVi===s.titleVi&&a.scenarioRuleVi===s.scenarioRuleVi,"context projection");
   for(const [j,q] of a.questions.entries()){
     require(keys(q,["questionId","zh"])&&q.questionId===s.questions[j].id&&q.zh===s.questions[j].line.zh,"question projection");questions++;
   }
   for(const [j,c] of a.cards.entries()){
     require(keys(c,["cardId","rowsZh"])&&c.cardId===s.variants[j].id&&eq(c.rowsZh,s.variants[j].rows.map(r=>r.line.zh)),"card projection");cards++;rows+=c.rowsZh.length;cases+=a.questions.length;
   }
 }
 require(questions===8&&cards===8&&rows===16&&cases===32,"coverage");
 const stripped=clone(d);
 for(const a of stripped.activities){
   for(const q of a.questions){q.line.pinyin="DO_NOT_EMIT_PY";q.line.meaningVi="DO_NOT_EMIT_VI";q.line.tokens=["DO_NOT_EMIT_TOKEN"];}
   for(const v of a.variants){v.models=[{line:{zh:"DO_NOT_EMIT_MODEL"}}];for(const r of v.rows){r.line.pinyin="DO_NOT_EMIT_PY";r.line.meaningVi="DO_NOT_EMIT_VI";r.line.tokens=["DO_NOT_EMIT_TOKEN"];r.fact="DO_NOT_EMIT_FACT";}}
 }
 require(eq(p,project(stripped)),"nonprojected fields affected packet");
 require(eq(p,project(clone(d)))&&dispatch(d,["--packet"])===dispatch(clone(d),["--packet"]),"nondeterministic");
 let badArgs=0,badSource=0;
 function reject(f){let rejected=false;try{f()}catch{rejected=true}require(rejected,"negative control accepted")}
 for(const a of [[],["--packet","extra"],["--self-test","extra"],["--model"],["--packet","CT03B"],["--answer"]]){reject(()=>dispatch(d,a));badArgs++}
 for(const mut of [x=>x.approved=true,x=>x.scorePolicy="points",x=>x.status="published",x=>x.format="other",x=>x.activities.reverse(),x=>x.activities[0].questions.pop(),x=>x.activities[0].questions[1].id="CT03B-Q1",x=>x.activities[1].variants[1].id="A",x=>x.activities[0].variants[0].rows.pop(),x=>x.activities[0].questions[0].line.zh+="\nmodel",x=>x.activities[0].variants[0].rows[0].line.zh="",x=>x.activities[1].scenarioRuleVi+="\nanswer"]){const c=clone(d);mut(c);reject(()=>project(c));badSource++}
 return {sourceGitBlob:SOURCE.gitBlob,questions,cards,rows,cases,negativeArgs:badArgs,negativeSource:badSource,nonprojectedFieldIsolation:true,deterministic:true,approved:false};
}
try {
 const bytes=readFileSync(new URL("../"+SOURCE.path,import.meta.url));
 require(createHash("sha256").update("blob "+bytes.length+"\0").update(bytes).digest("hex")===SOURCE.gitBlob,"source pin mismatch");
 const d=JSON.parse(new TextDecoder("utf-8",{fatal:true}).decode(bytes));
 process.stdout.write(dispatch(d,process.argv.slice(2)));
}catch(e){console.error("FAIL: "+e.message+"; no approval.");process.exitCode=2}
