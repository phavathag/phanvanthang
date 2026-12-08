// Read-only CT12 overlay; editorial design coverage only.
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
const EXPECTED={"format":"pvt-hsk1-communicative-coverage-delta-ct12-v1","status":"editorial-audit-not-imported","approved":false,"scorePolicy":"none","baseRevision":"c81bc2f6b5219c4b8247cc5ec664d07e3c2c19537c9b4d8465304e7b74b55601","scopeVi":"Bổ sung riêng CT12 trên baseline và overlay CT08–CT11 đã ghim. Không rà lại toàn bộ corpus, không đánh giá người học.","pins":[{"path":"docs/HSK1_COMMUNICATIVE_COVERAGE.json","gitBlob":"2f34d676689ddfe92685170fde843ba23d6a625900010182e3919b5bafc412e6"},{"path":"docs/HSK1_COMMUNICATIVE_COVERAGE_DELTA_CT08_11.json","gitBlob":"f079e2a2c5028c5560d12a63d242350eeddddb0df3f614c0d5c425b568880abd"},{"path":"docs/HSK1_TASK_BRIDGE_10.json","gitBlob":"f6e738bda3aab3c37d1c2095b0012c48c1df408922ba2b6a6aa91fd3bb24b19e"},{"path":"docs/HSK1_TASK_BRIDGE_10.md","gitBlob":"86904f7411347402caf03cce59c0bfddcb2f2dd0c307a2f96dc04b6ab307ebaf"},{"path":"scripts/check-hsk1-task-bridge-10.mjs","gitBlob":"4db10747f9f60acd49ae09f0157405054dfb035c93c5e5745a6269c0371492c4"},{"path":"scripts/export-hsk1-ct12-field-kit.py","gitBlob":"3994f80db1e98e760a1b717c8c14ecbb63150225fd69a60543dff67ab614a83a"}],"baselineCounts":{"P":41,"S":14,"G":4},"priorCounts":{"P":49,"S":9,"G":1},"effectiveCounts":{"P":52,"S":7,"G":0},"records":[{"id":"T05.3","activity":"CT12","from":"S","to":"P","evidenceKind":"direct","sections":["cards"],"addedVi":"Lượt giới thiệu nơi chốn riêng từ một trong tám thẻ, có tên, mốc/phương vị trước–sau và kích thước.","remainingVi":"Dữ kiện cho sẵn, có thể đã tiếp xúc ở lượt hỏi; không đo nói tự phát hoặc sở thích, không đủ mọi đặc điểm nơi chốn."},{"id":"T05.4","activity":"CT12","from":"G","to":"P","evidenceKind":"direct","sections":["signs"],"addedVi":"Đọc riêng tám biển thông tin hai dòng, ba trường: nơi đích, mốc, phương vị; hai lựa chọn cho mỗi trường.","remainingVi":"Mẫu giả lập cần quy ước, không xác thực biển thật; bố cục, mã và tiếp xúc trước có thể gợi đáp; không có đa dạng hình thức hoặc lộ trình."},{"id":"T08.4","activity":"CT12","from":"S","to":"P","evidenceKind":"direct","sections":["questions","cards"],"addedVi":"Hỏi mở hoặc xác nhận vị trí trong bối cảnh tìm nơi; khi dự đoán sai, đáp và sửa vị trí theo thẻ kín.","remainingVi":"Chỉ bốn cấu hình vị trí; nơi cần tìm và mốc trường học cung cấp sẵn; một dạng hỏi/lượt, không ba dữ kiện độc lập; không đường nhiều bước, audio hoặc thử người học."}],"remainingNonDirect":["T02.3","T02.4","T07.3","T13.3","T14.1","T14.2","T14.3"],"next":{"activity":"CT13","targets":["T02.3","T02.4"],"scopeVi":"Giới thiệu sự kiện và đọc thông báo công cộng giả lập; phân biệt lịch sự kiện với lịch học, dữ kiện cho sẵn và ngữ liệu độc lập. Chưa soạn."}};
const need=(ok,m)=>{if(!ok)throw Error(m)};
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const clone=x=>JSON.parse(JSON.stringify(x));
function validate(d,b,p,c){
 need(eq(d,EXPECTED),"canonical delta");
 need(b.records.length===59&&new Set(b.records.map(r=>r.id)).size===59&&b.groups.length===15,"baseline roster");
 const count=a=>a.reduce((s,r)=>(s[r.level]++,s),{P:0,S:0,G:0});
 need(b.records.every(r=>["P","S","G"].includes(r.level))&&eq(count(b.records),d.baselineCounts)&&eq(b.counts,d.baselineCounts),"baseline counts");
 need(p.format==="pvt-hsk1-communicative-coverage-delta-ct08-11-v1"&&p.approved===false&&p.scorePolicy==="none"&&p.records.length===16&&eq(p.baselineCounts,d.baselineCounts)&&eq(p.effectiveCounts,d.priorCounts),"prior overlay boundary");
 const levels=new Map(b.records.map(r=>[r.id,r.level])),seen=new Set();
 for(const r of p.records){need(levels.has(r.id)&&!seen.has(r.id)&&levels.get(r.id)===r.from&&r.to==="P"&&["direct","support"].includes(r.evidenceKind)&&(r.from==="P"||r.evidenceKind==="direct"),"prior transition");seen.add(r.id);levels.set(r.id,r.to);}
 const mapped=()=>b.records.map(r=>({...r,level:levels.get(r.id)}));
 need(eq(count(mapped()),d.priorCounts)&&eq(mapped().filter(r=>r.level!=="P").map(r=>r.id),p.remainingNonDirect),"prior counts and residual");
 need(c.format==="pvt-hsk1-task-bridge-10-v1"&&c.activityId==="CT12"&&c.status==="draft-not-imported"&&c.approved===false&&c.scorePolicy==="none"&&eq(c.source.targets,d.records.map(r=>r.id))&&eq(c.source.taskGroups,[5,8]),"CT12 scope");
 need(c.cards.length===8&&c.signs.length===8&&c.questions.length===6,"CT12 roster");
 const by=new Map(b.records.map(r=>[r.id,r]));let refs=0;
 for(const r of d.records){need(!seen.has(r.id)&&by.has(r.id)&&levels.get(r.id)===r.from&&c.source.taskGroups.includes(by.get(r.id).group)&&r.activity===c.activityId&&r.evidenceKind==="direct"&&r.to==="P","CT12 transition");need(r.sections.length>0&&r.sections.every(k=>Array.isArray(c[k])&&c[k].length>0),"CT12 section");need(r.addedVi.trim()&&r.remainingVi.trim(),"limits");seen.add(r.id);levels.set(r.id,r.to);refs+=r.sections.length;}
 const after=mapped(),counts=count(after),residual=after.filter(r=>r.level!=="P").map(r=>r.id);
 need(eq(counts,d.effectiveCounts)&&eq(residual,d.remainingNonDirect)&&seen.size===19,"effective roster");
 const groups=b.groups.map(g=>({id:g.id,after:count(after.filter(r=>r.group===g.id))}));
 need(groups.every((g,i)=>g.after.P+g.after.S+g.after.G===b.groups[i].bulletCount),"group counts");
 return {objectives:59,groups:15,priorOverlayEntries:16,newOverlayEntries:3,sectionRefs:refs,upgrades:3,before:d.priorCounts,after:counts,residual,groupCounts:groups};
}
function selfTest(d,b,p,c){
 const mutations=[x=>x.approved=true,x=>x.status="published",x=>x.scorePolicy="numeric",x=>x.pins.pop(),x=>x.records.pop(),x=>x.records[0].from="G",x=>x.records[1].evidenceKind="support",x=>x.records[2].sections=["nonexistent"],x=>x.records[0].id="T02.3",x=>x.records[2].remainingVi="",x=>x.effectiveCounts.P=59,x=>x.remainingNonDirect.pop(),x=>x.next.targets=["T05.3"],x=>x.records[1]=clone(x.records[0])];
 let n=0;const reject=fn=>{let failed=false;try{fn()}catch{failed=true}need(failed,"invalid accepted");n++};
 for(const mutate of mutations){const x=clone(d);mutate(x);reject(()=>validate(x,b,p,c))}
 const b1=clone(b);b1.records.pop();reject(()=>validate(d,b1,p,c));
 const p1=clone(p);p1.records[0].from="G";reject(()=>validate(d,b,p1,c));
 const p2=clone(p);p2.remainingNonDirect.pop();reject(()=>validate(d,b,p2,c));
 const c1=clone(c);c1.approved=true;reject(()=>validate(d,b,p,c1));
 const c2=clone(c);c2.signs.pop();reject(()=>validate(d,b,p,c2));
 const c3=clone(c);c3.source.targets.pop();reject(()=>validate(d,b,p,c3));
 return n;
}
function main(){
 const args=process.argv.slice(2);
 need(args.length===1&&["--report","--self-test"].includes(args[0]),"use --report | --self-test");
 const d=JSON.parse(readFileSync(new URL("../docs/HSK1_COMMUNICATIVE_COVERAGE_DELTA_CT12.json",import.meta.url),"utf8"));
 need(eq(d,EXPECTED),"canonical delta");
 const loaded=[];
 for(const p of d.pins){
  const b=readFileSync(new URL("../"+p.path,import.meta.url));
  need(createHash("sha256").update("blob "+b.length+"\0").update(b).digest("hex")===p.gitBlob,"source pin "+p.path);
  if(p.path.endsWith(".json"))loaded.push(JSON.parse(b.toString("utf8")));
 }
 const before=loaded.map(x=>JSON.stringify(x));
 const r=validate(d,...loaded);
 const n=args[0]==="--self-test"?selfTest(d,...loaded):null;
 need(eq(before,loaded.map(x=>JSON.stringify(x))),"source mutation");
 console.log(JSON.stringify({...r,pins:d.pins.length,negativeControls:n,status:"editorial-audit-not-imported-no-score"},null,2));
}
try{main()}catch(e){console.error(e.message);process.exitCode=1;}
