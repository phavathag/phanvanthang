// Read-only bounded CT08–CT11 coverage overlay; no scoring/approval.
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
const EXPECTED={"format":"pvt-hsk1-communicative-coverage-delta-ct08-11-v1","status":"editorial-audit-not-imported","approved":false,"scorePolicy":"none","baseRevision":"b17b091c72df168f3d423cf2e5aba4cd19214b464792cb4dd847d067ff194c09","scopeVi":"Chỉ bổ sung CT08–CT11 vào snapshot 59 mục tiêu; không rà lại toàn bộ corpus cũ, không đổi baseline, không đánh giá người học.","pins":[{"path":"docs/HSK1_COMMUNICATIVE_COVERAGE.json","gitBlob":"2f34d676689ddfe92685170fde843ba23d6a625900010182e3919b5bafc412e6"},{"path":"docs/HSK1_TASK_BRIDGE_06.json","gitBlob":"548dd7b8e364ab84e5e2d721e5db77b12b9759fdcc1d0f714ca3320f75e9d569"},{"path":"docs/HSK1_TASK_BRIDGE_06.md","gitBlob":"0218f098f5747ac098083550f37297e480898ab06148991439a7fa09c9684d8a"},{"path":"docs/HSK1_TASK_BRIDGE_07.json","gitBlob":"56d3cd7012653ac13fe523f9f2bf2bdc65ca149374552477f56e7148f158f25e"},{"path":"docs/HSK1_TASK_BRIDGE_07.md","gitBlob":"9ffeda10ed1c55978b8322a804421d579077103a7919783cf380d53d8363a9bf"},{"path":"docs/HSK1_TASK_BRIDGE_08.json","gitBlob":"f506f791813684b266e78f068fed0caa466a47bb6688b33a82bc4587f1876765"},{"path":"docs/HSK1_TASK_BRIDGE_08.md","gitBlob":"d3f30fc96167b0c7fd26adfee2a301e9fa8131e1f06e423d12343ad4fdd84a68"},{"path":"docs/HSK1_TASK_BRIDGE_09.json","gitBlob":"94465827e84a6aecf3186aad43b8b060ac4609d7abf40f0cf983eeb23c96a933"},{"path":"docs/HSK1_TASK_BRIDGE_09.md","gitBlob":"906ce080ac4369fcc2518e295b160f86f5a57e56501ad57b489491ddc27a08d7"}],"baselineCounts":{"P":41,"S":14,"G":4},"effectiveCounts":{"P":49,"S":9,"G":1},"records":[{"id":"T04.1","activity":"CT09","from":"P","to":"P","evidenceKind":"direct","sections":["questions","reports","preferences","cards"],"addedVi":"Kịch bản nghe hỏi và đáp về nóng/lạnh, mưa hiện tại ở nơi người đáp; có phiếu ghi nguồn dữ kiện.","remainingVi":"Chưa audio nghiệm thu; chưa hỏi/giới thiệu thời tiết tốt/xấu hoặc tuyết, nơi quy chiếu giả định."},{"id":"T04.2","activity":"CT09","from":"S","to":"P","evidenceKind":"direct","sections":["questions","reports","cards"],"addedVi":"Hai vai hỏi đáp thời tiết ở một nơi, dữ kiện nhiệt độ/mưa giữ kín.","remainingVi":"Không phải khảo sát thời tiết thật; thiếu tốt/xấu, tuyết và quan sát người học."},{"id":"T04.3","activity":"CT09","from":"P","to":"P","evidenceKind":"support","sections":["reports","preferences","cards"],"addedVi":"Bản tin và câu đáp về nhiệt độ, mưa và thích/không thích mưa hỗ trợ giới thiệu.","remainingVi":"Không có lượt giới thiệu riêng; sở thích theo thẻ, thiếu đánh giá tốt/xấu và tuyết."},{"id":"T04.4","activity":"CT09","from":"S","to":"P","evidenceKind":"direct","sections":["reports"],"addedVi":"Đọc riêng một trong bốn bản tin hai câu về nóng/lạnh và mưa.","remainingVi":"Bản tin dùng lại câu đã nghe; ghi tiếp xúc trước, chưa chứng minh đọc ngữ liệu mới; thiếu tuyết."},{"id":"T06.1","activity":"CT08","from":"P","to":"P","evidenceKind":"support","sections":["messages","cases"],"addedVi":"Lời chào/cảm ơn trong tin và xin lỗi trong hồi đáp; có thể diễn lại sau khi đọc.","remainingVi":"Tin mẫu và diễn lại đã tiếp xúc; không chứng minh nghe độc lập hay dùng lời lịch sự ở tình huống mới."},{"id":"T06.2","activity":"CT08","from":"P","to":"P","evidenceKind":"direct","sections":["messages","cards","cases"],"addedVi":"Gửi yêu cầu đưa sách/cốc, nhận và hồi đáp theo dữ kiện riêng; có lượt diễn lại bằng lời.","remainingVi":"Yêu cầu cho sẵn, chưa tự tạo lời yêu cầu hoặc nghe chưa tiếp xúc; quyền từ chối ngoài quy ước không bị loại bỏ."},{"id":"T06.3","activity":"CT08","from":"P","to":"P","evidenceKind":"support","sections":["messages","cases"],"addedVi":"Lời yêu cầu thể hiện nhu cầu về vật dụng; hồi đáp theo điều kiện giả lập.","remainingVi":"Không phải biểu đạt nhu cầu tự phát hoặc tâm trạng; không chứng minh nghe độc lập."},{"id":"T06.4","activity":"CT08","from":"G","to":"P","evidenceKind":"direct","sections":["messages","cards","cases"],"addedVi":"Đọc hai tin nhắn có chào, cảm ơn và ý nguyện; ghi trường nghĩa trước khi mở thẻ và hồi đáp.","remainingVi":"Lời lịch sự và số lượng cố định, vị trí gợi ý; chưa email/mạng xã hội hoặc nhiều loại ý nguyện."},{"id":"T08.1","activity":"CT11","from":"P","to":"P","evidenceKind":"direct","sections":["questions","cards"],"addedVi":"Kịch bản hỏi đáp đích đến, phương tiện và giờ đi ngày mai; ghi nghe/suy ra riêng.","remainingVi":"Ngày và buổi sáng cố định; không audio nghiệm thu, không kết luận nghe độc lập."},{"id":"T08.2","activity":"CT11","from":"P","to":"P","evidenceKind":"direct","sections":["questions","cards"],"addedVi":"Ba câu hỏi và tám thẻ kín về đích đến, phương tiện, giờ bắt đầu đi.","remainingVi":"Phương tiện/đích đến trong vùng giả định, không tuyến thật; chưa thử với người học."},{"id":"T08.3","activity":"CT11","from":"S","to":"P","evidenceKind":"direct","sections":["cards"],"addedVi":"Lượt giới thiệu riêng từ thẻ: ngày, buổi/giờ, phương tiện, đích đến.","remainingVi":"Có thể đã nghe/đọc trước; chỉ ngôi mình theo vai, thiếu người thân/bạn và nói tự phát."},{"id":"T08.5","activity":"CT11","from":"G","to":"P","evidenceKind":"direct","sections":["reading"],"addedVi":"Đọc riêng tám phiếu thông tin tàu/máy bay, buổi và giờ khởi hành.","remainingVi":"Hai dòng cố định, chữ số Ả Rập; không vé thật, ngày, tuyến, giờ đến hoặc chứng minh nhận diện số Hán."},{"id":"T09.1","activity":"CT10","from":"P","to":"P","evidenceKind":"direct","sections":["buyers","prices","stocks","cards"],"addedVi":"Kịch bản người bán báo giá và có/không có hàng; người mua biết tên mẫu từ phiếu.","remainingVi":"Chưa câu hỏi của người bán về ý định mua; tên hàng biết trước, chưa audio nghiệm thu."},{"id":"T09.2","activity":"CT10","from":"S","to":"P","evidenceKind":"direct","sections":["buyers","prices","stocks","cards"],"addedVi":"Hỏi giá một đơn vị và còn hàng; hai vai giữ dữ kiện riêng.","remainingVi":"Tên mẫu cho sẵn, không giao dịch thật, không suy số lượng tồn hoặc phải bán."},{"id":"T09.3","activity":"CT10","from":"S","to":"P","evidenceKind":"direct","sections":["buyers"],"addedVi":"Người mua nói ý định mua theo phiếu được cung cấp trước khi hỏi giá.","remainingVi":"Ý định cho sẵn, không tự phát; chưa giới thiệu hàng đã mua, không có giao dịch."},{"id":"T09.4","activity":"CT10","from":"G","to":"P","evidenceKind":"direct","sections":["labels"],"addedVi":"Đọc riêng tám nhãn ba dòng: tên, giá/đơn vị, tháng/ngày.","remainingVi":"Tháng/bố cục cố định, chữ số và tiếp xúc trước có thể gợi đáp; loại ngày do tình huống cung cấp, không nhãn thật."}],"remainingNonDirect":["T02.3","T02.4","T05.3","T05.4","T07.3","T08.4","T13.3","T14.1","T14.2","T14.3"],"next":{"activity":"CT12","targets":["T05.4","T08.4"],"optionalTargets":["T05.3"],"scopeVi":"Ưu tiên biển chỉ dẫn và hỏi/xác nhận vị trí nơi chốn; kiểm từ/ngữ pháp và tài liệu CT04 trước soạn; giới thiệu riêng chỉ nếu phù hợp. Chưa có nội dung CT12."}};
function need(ok,msg){if(!ok)throw Error(msg);}
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const clone=x=>JSON.parse(JSON.stringify(x));
function summarize(d,b,sources){
 need(eq(d,EXPECTED),"canonical overlay mismatch");
 need(b.records.length===59&&b.groups.length===15&&new Set(b.records.map(r=>r.id)).size===59,"baseline roster");
 const count=arr=>arr.reduce((a,r)=>(a[r.level]++,a),{P:0,S:0,G:0});
 need(b.records.every(r=>["P","S","G"].includes(r.level))&&eq(count(b.records),d.baselineCounts)&&eq(b.counts,d.baselineCounts),"baseline count");
 const by=new Map(b.records.map(r=>[r.id,r]));const changes=new Map();const visited=new Set();
 let refs=0;
 for(const r of d.records){
  need(by.has(r.id)&&!changes.has(r.id)&&by.get(r.id).level===r.from,"record reference");
  const a=sources[r.activity];need(a&&a.activityId===r.activity&&a.approved===false&&a.scorePolicy==="none"&&a.status==="draft-not-imported","source boundary");
  need(a.source.taskGroup===by.get(r.id).group,"source task group");
  need(r.sections.length>0&&new Set(r.sections).size===r.sections.length&&r.sections.every(k=>Array.isArray(a[k])&&a[k].length>0),"source section");
  refs+=r.sections.length;
  need(r.to==="P"&&["direct","support"].includes(r.evidenceKind)&&(r.from==="P"||r.evidenceKind==="direct"),"classification rule");
  need(r.addedVi.trim()&&r.remainingVi.trim(),"scope/limit");
  changes.set(r.id,r);visited.add(r.activity);
 }
 need(changes.size===16&&visited.size===4,"bounded roster");
 const effective=b.records.map(r=>({...r,level:changes.get(r.id)?.to??r.level}));
 const counts=count(effective);const residual=effective.filter(r=>r.level!=="P").map(r=>r.id);
 need(eq(counts,d.effectiveCounts)&&eq(residual,d.remainingNonDirect),"effective counts/residual");
 const groups=b.groups.map(g=>({id:g.id,before:count(b.records.filter(r=>r.group===g.id)),after:count(effective.filter(r=>r.group===g.id))}));
 need(groups.every((g,i)=>g.before.P+g.before.S+g.before.G===b.groups[i].bulletCount),"group counts");
 return {records:59,groups:15,overlayRecords:changes.size,sectionRefs:refs,upgrades:d.records.filter(r=>r.from!==r.to).length,unchangedLevel:d.records.filter(r=>r.from===r.to).length,before:d.baselineCounts,after:counts,residual,groupCounts:groups};
}
function selfTest(d,b,s){
 const mutations=[
 x=>x.approved=true,x=>x.scorePolicy="numeric",x=>x.status="published",x=>x.pins.pop(),x=>x.records.pop(),x=>x.records[0].id="T05.4",x=>x.records[0].from="G",x=>x.records[1].evidenceKind="support",x=>x.records[0].sections=["fake"],x=>x.records[0].activity="CT08",x=>x.records[0].remainingVi="",x=>x.effectiveCounts.P=59,x=>x.remainingNonDirect.pop(),x=>x.next.targets=["T08.3"],x=>x.records[1]=clone(x.records[0])];
 let rejected=0;function reject(fn){let failed=false;try{fn()}catch{failed=true}need(failed,"invalid accepted");rejected++}
 for(const mutate of mutations){const x=clone(d);mutate(x);reject(()=>summarize(x,b,s))}
 const b1=clone(b);b1.records.pop();reject(()=>summarize(d,b1,s));
 const b2=clone(b);b2.records[0].level="G";reject(()=>summarize(d,b2,s));
 const s1=clone(s);s1.CT11.approved=true;reject(()=>summarize(d,b,s1));
 const s2=clone(s);s2.CT09.reports=[];reject(()=>summarize(d,b,s2));
 const s3=clone(s);s3.CT08.source.taskGroup=9;reject(()=>summarize(d,b,s3));
 return rejected;
}
function main(){
 const args=process.argv.slice(2);
 need(args.length===1&&["--self-test","--report"].includes(args[0]),"use --self-test or --report");
 const d=JSON.parse(readFileSync(new URL("../docs/HSK1_COMMUNICATIVE_COVERAGE_DELTA_CT08_11.json",import.meta.url),"utf8"));
 need(eq(d,EXPECTED),"canonical overlay mismatch");
 const loaded=new Map();
 for(const p of d.pins){
  const b=readFileSync(new URL("../"+p.path,import.meta.url));
  const actual=createHash("sha256").update("blob "+b.length+"\0").update(b).digest("hex");
  need(actual===p.gitBlob,"source pin "+p.path);
  if(p.path.endsWith(".json"))loaded.set(p.path,JSON.parse(b.toString("utf8")));
 }
 const base=loaded.get("docs/HSK1_COMMUNICATIVE_COVERAGE.json");
 const sources=Object.fromEntries(["06","07","08","09"].map((n,i)=>["CT"+String(i+8).padStart(2,"0"),loaded.get("docs/HSK1_TASK_BRIDGE_"+n+".json")]));
 const result=summarize(d,base,sources);
 const before=JSON.stringify(base);
 const controls=args[0]==="--self-test"?selfTest(d,base,sources):null;
 need(JSON.stringify(base)===before,"baseline mutated");
 console.log(JSON.stringify({...result,pins:d.pins.length,negativeControls:controls,status:"editorial-audit-not-imported-no-score"},null,2));
}
try{main()}catch(e){console.error(e.message);process.exitCode=1;}
