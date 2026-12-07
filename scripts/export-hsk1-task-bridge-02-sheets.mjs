// Read-only role-separated practice sheet export; no learner scoring/import.
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
const SOURCE={path:"docs/HSK1_TASK_BRIDGE_02.json",gitBlob:"0884de7676d641caef3a4c529312bed9c8283570c46906a714899d56bf825253"};
const ACTIVITIES=["CT03B","CT04"],VARIANTS=["A","B","C","D"];
const STATUS="AI-AUTHORED DRAFT / NOT IMPORTED / NOT APPROVED / NO SCORE";
function require(ok,message){if(!ok)throw Error("HSK1 sheets: "+message)}
function project(d){
 require(d.format==="pvt-hsk1-task-bridge-02-v2"&&d.status==="draft-not-imported"&&d.approved===false&&d.scorePolicy==="none","draft boundary");
 require(Array.isArray(d.activities)&&d.activities.map(a=>a.id).join(",")===ACTIVITIES.join(","),"activity roster");
 function line(l){require(l&&["zh","pinyin","meaningVi"].every(k=>typeof l[k]==="string"&&l[k].trim()===l[k]&&l[k].length>0&&!/[\r\n\u0000]/u.test(l[k])),"line shape");return [l.zh,l.pinyin,l.meaningVi]}
 return d.activities.map(a=>{
  require(typeof a.titleVi==="string"&&typeof a.scenarioRuleVi==="string"&&a.titleVi.trim()&&a.scenarioRuleVi.trim()&&!/[\r\n]/u.test(a.titleVi+a.scenarioRuleVi),"scenario");
  require(a.questions.length===4&&a.questions.every((q,i)=>q.id===a.id+"-Q"+(i+1)),"question roster");
  require(a.variants.map(v=>v.id).join(",")===VARIANTS.join(","),"variant roster");
  return {id:a.id,title:a.titleVi,rule:a.scenarioRuleVi,questions:a.questions.map(q=>[q.id,...line(q.line)]),variants:a.variants.map(v=>{
   require(v.rows.length===2&&v.models.length===4&&v.models.every((m,i)=>m.questionId===a.questions[i].id),"row/model roster");
   return {id:v.id,rows:v.rows.map(r=>line(r.line)),models:v.models.map(m=>[m.questionId,...line(m.line)])};
  })};
 });
}
const ROLES=["ask","ask-hint","card","card-hint","model"];
function sheet(p,id,role,variant){
 const a=p.find(a=>a.id===id);
 require(a&&ROLES.includes(role),"unknown activity/role");
 const hasVariant=["card","card-hint","model"].includes(role);
 require(hasVariant?VARIANTS.includes(variant):variant===undefined,"wrong variant argument");
 const v=hasVariant?a.variants.find(v=>v.id===variant):null;
 require(!hasVariant||v,"variant absent");
 const heading={"ask":"PHIẾU NGƯỜI HỎI","ask-hint":"GỢI Ý CÂU HỎI","card":"THẺ NGƯỜI ĐÁP","card-hint":"GỢI Ý ĐỌC THẺ","model":"MẪU THAM KHẢO SAU LƯỢT THỬ"}[role];
 const content=[STATUS,"Revision 3 | "+a.id+" | "+a.title,heading+(hasVariant?" "+variant:""),"",a.rule,""];
 if(role==="ask"){
   content.push("Chỉ người hỏi xem phiếu này. Hỏi theo chữ Hán, ghi dữ kiện nghe được; không mở thẻ của người đáp.","");
   for(const [q,zh] of a.questions)content.push(q+": "+zh,"Dữ kiện: ______________________________","");
 }else if(role==="ask-hint"){
   content.push("Chỉ mở khi cần trợ giúp. Không chứa dữ kiện thẻ.","");
   for(const [q,zh,py,vi] of a.questions)content.push(q+": "+zh,py,vi,"");
 }else if(role==="card"){
   content.push("Chỉ người đáp xem một thẻ. Không đưa thẻ cho người hỏi; đọc chữ Hán rồi tự trả lời.","");
   for(const [zh] of v.rows)content.push(zh,"");
 }else if(role==="card-hint"){
   content.push("Chỉ người đáp xem nếu cần trợ giúp đọc thẻ; không cho người hỏi xem.","");
   for(const [zh,py,vi] of v.rows)content.push(zh,py,vi,"");
 }else{
   content.push("Chỉ mở sau lượt thử. So sánh dữ kiện, không ép nói nguyên văn và không tự chấm điểm.","");
   for(const [q,zh,py,vi] of v.models)content.push(q+": "+zh,py,vi,"");
   content.push("Tự kiểm đọc / hỏi / đáp: đã thử · cần trợ giúp · chưa thử.");
 }
 content.push("AI biên soạn; chưa phản biện riêng hoặc nghiệm thu âm thanh. Dữ kiện giả lập, không ghi thông tin cá nhân.");
 return {name:id+"-"+role+(hasVariant?"-"+variant:"")+".txt",content:content.join("\n")+"\n"};
}
function bundle(p){
 const sheets=[];
 for(const id of ACTIVITIES){
   for(const role of ["ask","ask-hint"])sheets.push(sheet(p,id,role));
   for(const v of VARIANTS)for(const role of ["card","card-hint","model"])sheets.push(sheet(p,id,role,v));
 }
 return {format:"pvt-hsk1-role-sheets-v1",sourceGitBlob:SOURCE.gitBlob,status:STATUS,sheets};
}
function dispatch(p,args){
 if(args.length===1&&args[0]==="--list")return bundle(p).sheets.map(s=>s.name).join("\n")+"\n";
 if(args.length===1&&args[0]==="--bundle")return JSON.stringify(bundle(p))+"\n";
 if(args[0]==="--sheet"&&(args.length===3||args.length===4))return sheet(p,args[1],args[2],args[3]).content;
 throw Error("usage: --list | --sheet ACTIVITY ROLE [A-D] | --bundle | --self-test");
}
function selfTest(d,p){
 const b=bundle(p),clone=x=>JSON.parse(JSON.stringify(x)),eq=(x,y)=>JSON.stringify(x)===JSON.stringify(y);
 require(b.sheets.length===28&&new Set(b.sheets.map(s=>s.name)).size===28,"sheet roster");
 let projections=0;
 for(const a of p){
   const expected=[...a.questions.map(([q,z])=>q+": "+z)];
   const ask=sheet(p,a.id,"ask").content.split("\n"),askHint=sheet(p,a.id,"ask-hint").content.split("\n");
   require(eq(ask.filter(l=>/[\u3400-\u9fff]/u.test(l)),expected),"ask Hanzi projection");
   require(eq(askHint.filter(l=>/[\u3400-\u9fff]/u.test(l)),expected),"ask hint Hanzi projection");
   for(const [q,z,py,vi] of a.questions){
      require(!ask.includes(py)&&!ask.includes(vi)&&askHint.includes(py)&&askHint.includes(vi),"ask hint separation");
   }
   projections+=2;
   for(const v of a.variants){
     const card=sheet(p,a.id,"card",v.id).content.split("\n"),hint=sheet(p,a.id,"card-hint",v.id).content.split("\n"),model=sheet(p,a.id,"model",v.id).content.split("\n");
     require(eq(card.filter(l=>/[\u3400-\u9fff]/u.test(l)),v.rows.map(r=>r[0])),"card Hanzi projection");
     require(eq(hint.filter(l=>/[\u3400-\u9fff]/u.test(l)),v.rows.map(r=>r[0])),"card hint Hanzi projection");
     require(eq(model.filter(l=>/[\u3400-\u9fff]/u.test(l)),v.models.map(([q,z])=>q+": "+z)),"model Hanzi projection");
     for(const [z,py,vi] of v.rows)require(!card.includes(py)&&!card.includes(vi)&&hint.includes(py)&&hint.includes(vi),"card hint separation");
     for(const [q,z,py,vi] of v.models)require(model.includes(py)&&model.includes(vi),"model hint projection");
     projections+=3;
   }
 }
 require(eq(b,bundle(project(clone(d)))),"nondeterministic");
 let badArgs=0,badData=0;
 function reject(f){let rejected=false;try{f()}catch{rejected=true}require(rejected,"negative control accepted")}
 for(const args of [[],["--bundle","extra"],["--list","extra"],["--sheet","CT03B"],["--sheet","CT03B","ask","A"],["--sheet","CT04","ask-hint","B"],["--sheet","CT03B","card"],["--sheet","CT04","model","E"],["--sheet","CT05","ask"],["--sheet","CT04","unknown"],["--sheet","CT03B","card","../A"],["--sheet","CT04","card","A","B"]]){reject(()=>dispatch(p,args));badArgs++}
 for(const mutate of [x=>x.approved=true,x=>x.scorePolicy="points",x=>x.status="approved",x=>x.activities.reverse(),x=>x.activities[0].questions.pop(),x=>x.activities[0].variants[1].id="A",x=>x.activities[0].variants[0].rows.pop(),x=>x.activities[1].variants[0].models[0].questionId="CT03B-Q1",x=>x.activities[0].questions[0].line.zh+="\nanswer",x=>x.activities[0].variants[0].rows[0].line.pinyin=""]){const c=clone(d);mutate(c);reject(()=>project(c));badData++}
 return {status:STATUS,sourceGitBlob:SOURCE.gitBlob,sheets:b.sheets.length,roleProjectionChecks:projections,negativeArgs:badArgs,negativeSource:badData};
}
try {
 const args=process.argv.slice(2);
 const bytes=readFileSync(new URL("../"+SOURCE.path,import.meta.url));
 require(createHash("sha256").update("blob "+bytes.length+"\0").update(bytes).digest("hex")===SOURCE.gitBlob,"source pin mismatch");
 const d=JSON.parse(new TextDecoder("utf-8",{fatal:true}).decode(bytes)),p=project(d);
 process.stdout.write(args.length===1&&args[0]==="--self-test"?JSON.stringify(selfTest(d,p),null,2)+"\n":dispatch(p,args));
}catch(e){console.error("FAIL: "+e.message+"; no approval.");process.exitCode=2}
