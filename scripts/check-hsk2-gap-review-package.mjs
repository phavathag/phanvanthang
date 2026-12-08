import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
function makePackage(batches,plan) {
 const req=(x,msg)=>{if(!x)throw Error(msg||"invalid review input")};
 const letters=["A","B","C"],norm=s=>s.normalize("NFC").toLowerCase().replace(/[\p{P}\s]/gu,"");
 req(batches.length===3&&batches.every((b,i)=>b.format==="pvt-hsk2-grammar-gap-draft-v1"&&b.status==="ai-authored-draft-not-imported"&&b.scorePolicy==="none"&&b.items.length===[10,10,9][i]&&b.source.revision==="project-pdf-d8b66465"),"batch scope");
 const items=batches.flatMap((b,i)=>b.items.map(x=>({...x,batch:i+1}))).sort((a,b)=>a.id<b.id?-1:a.id>b.id?1:0);
 const gaps=plan.items.filter(x=>x.state==="gap");
 req(plan.status==="text-plan-not-approved"&&plan.items.length===101&&gaps.length===29&&items.length===29&&new Set(items.map(x=>x.id)).size===29&&items.every(x=>gaps.some(g=>g.id===x.id&&g.page===x.grammarPage&&g.refs.length===0)),"gap coverage");
 const examples=items.flatMap(x=>x.examples);
 req(examples.length===35&&new Set(examples.map(e=>e.id)).size===35&&new Set(examples.map(e=>norm(e.hanzi))).size===35,"example coverage");
 const tokens=examples.flatMap(e=>e.referenceIds);
 req(tokens.length===154&&tokens.filter(n=>n===663).length===1&&items.every(x=>x.mode===(x.id==="R2-389-15"?"recognition-only":"formative-only")&&x.grammarLevel===2&&x.examples.every(e=>e.referenceIds.every(n=>Number.isInteger(n)&&n>=1&&(n<=500||x.id==="R2-389-15"&&n===663)))),"reference scope");
 req(items.every(x=>x.selfCheck.choices.length===3&&new Set(x.selfCheck.choices).size===3&&Number.isInteger(x.selfCheck.answer)&&x.selfCheck.answer>=0&&x.selfCheck.answer<3),"question options");
 const slots=Array.from({length:29},(_,i)=>i<10?0:i<20?1:2);
 let state=20261205;for(let i=slots.length-1;i>0;i--){state=(Math.imul(state,1664525)+1013904223)>>>0;const j=state%(i+1);[slots[i],slots[j]]=[slots[j],slots[i]]}
 const rows=items.map((x,i)=>{
  const q=x.selfCheck,key=slots[i],other=[0,1,2].filter(j=>j!==q.answer);if((i%2)===1)other.reverse();
  const order=[-1,-1,-1];order[key]=q.answer;for(let j=0;j<3;j++)if(order[j]===-1)order[j]=other.shift();
  if(order.every((n,j)=>n===j)){const alt=[0,1,2].filter(j=>j!==key);[order[alt[0]],order[alt[1]]]=[order[alt[1]],order[alt[0]]]}
  req(new Set(order).size===3&&order[key]===q.answer&&order.some((n,j)=>n!==j),"invalid permutation");
  const A={id:x.id,target:x.target,page:x.grammarPage,examples:x.examples.map(e=>({id:e.id,hanzi:e.hanzi}))};
  const B={id:x.id,examples:A.examples,prompt:q.prompt,choices:order.map(j=>q.choices[j])};
  return {A,B,C:{item:x,order,key}};
 });
 const linesA=[
 "# A — Đối chiếu ngữ pháp và ngữ liệu (không kèm lời giải)",
 "",
 "Mã bộ: HSK2-GAP-REVIEW-20261205-V1. Đây là ngữ liệu AI soạn, chưa nhập hoặc phê duyệt; 29 đơn vị biên tập, không phải 29 điểm thi chính thức.",
 "",
 "Dùng phiên phản biện riêng chưa xem bản thảo gốc, phần B/C hoặc đáp án. Không mở repository để tìm lời giải. Nếu đã tiếp xúc trước, ghi rõ; không gọi là phản biện mù. Đề cương Project cần được người vận hành cung cấp riêng. PDF được nêu bằng số trang vật lý (bản in = PDF - 3); hãy ghi phiên bản/tên tệp, SHA-256 nếu thực sự tính được. Không có tài liệu thì ghi SOURCE UNAVAILABLE, không suy đoán. Từ điển bổ trợ xác minh chức năng, không tự quyết định cấp HSK.",
 "",
 "Với mỗi mã R2: xác định độc lập mục/chức năng và chỉ số (nếu có) trong đề cương, trang, cấp ngữ pháp; phân biệt cấp từ vựng, đánh dấu từ/ý nghĩa vượt cấp, trùng nội dung hoặc chưa đủ căn cứ. Với từng mã E: tự ghi Pinyin tham chiếu, cách viết chuẩn và biến điệu nếu phù hợp, bản dịch tiếng Việt, ngữ cảnh cần thêm, độ tự nhiên; ghi lỗi cụ thể và bằng chứng. Không coi số thứ tự tham chiếu là ID học tập. Chưa cần giải câu hỏi.",
 "",
 "Trả lời theo mã: R2 | nguồn/trang/chức năng | mức chắc chắn | vấn đề/đề xuất | bằng chứng; E | Pinyin | nghĩa Việt | ngữ cảnh/tự nhiên | cấp từ vựng/ý nghĩa | bằng chứng. Cho phép unresolved; không bịa bằng chứng. Không thu thông tin định danh cá nhân. Lưu nguyên bản A trước khi nhận B.",
 ""
 ];
 const linesB=[
 "# B — Phản biện câu tự kiểm tra (không kèm đáp án)",
 "",
 "Mã bộ: HSK2-GAP-REVIEW-20261205-V1. 29 câu tự kiểm tra không tính điểm, không phải đề thi chính thức. Chỉ thực hiện sau khi đã khóa bản trả lời A; không xem C hay bản thảo/đáp án gốc.",
 "",
 "Ngữ liệu và câu hỏi giữ nguyên từ bản thảo; chỉ đổi vị trí lựa chọn. Với mỗi câu, giải độc lập, liệt kê TẤT CẢ lựa chọn hợp lý (A/B/C, có thể không có), lý do và điều kiện/ngữ cảnh; nhận xét thiếu ngữ cảnh, mơ hồ, độ khó, phương án nhiễu, kỹ năng thực sự được kiểm tra. Không ép chọn một đáp án. Không tự bổ sung ngữ cảnh bị thiếu. Trả lời theo mã R2 | lựa chọn hợp lý | giải thích | lỗi câu hỏi/đề xuất | nguồn nếu dùng. Khóa bản trả lời B trước khi xem C.",
 ""
 ];
 const linesC=[
 "# C — Đối chiếu sau khi đã khóa A và B",
 "",
 "Mã bộ: HSK2-GAP-REVIEW-20261205-V1. CHỈ gửi sau khi cả A và B được lưu nguyên trạng. Có lời giải dự kiến, quy tắc, Pinyin, bản dịch, tham chiếu và ghi chú của tác giả AI. Không phải đáp án đã nghiệm thu.",
 "",
 "So sánh kết quả A/B với bản thảo theo từng mã. Ghi sai khác, bằng chứng, mức độ ảnh hưởng, sửa tối thiểu đề xuất và phần còn chưa xác minh. Giữ nguyên A/B; không sửa lại câu trả lời sau khi biết khóa. Đối với mọi ví dụ, chuỗi ID dưới đây là ID tham chiếu từ vựng của nguồn Project, không phải số mục chính thức hay ID người học. Không suy ra nghĩa đúng từ việc chuỗi chữ và Pinyin khớp. Các chỉ số ngữ pháp là nhãn đề cương cần kiểm chức năng độc lập, không phải chỉ số nghĩa từ điển.",
 "",
 "Trả lời theo mã R2/E | điểm khác biệt | bằng chứng | mức độ | sửa đề xuất | unresolved/needs-recheck. AI riêng phiên chỉ là kiểm tra chéo, không thay thế nguồn hoặc chuyên gia. Không có kết luận phê duyệt tự động.",
 ""
 ];
 for(const {A,B,C} of rows){
  linesA.push(`## ${A.id} — ${A.target}`,`PDF ${A.page} (in ${A.page-3})`,...A.examples.map(e=>`- ${e.id}: ${e.hanzi}`),"");
  linesB.push(`## ${B.id}`,...B.examples.map(e=>`- ${e.id}: ${e.hanzi}`),"",B.prompt,"",...B.choices.map((c,i)=>`${letters[i]}. ${c}`),"");
  const x=C.item;
  linesC.push(`## ${x.id} — ${x.target}`,`Lô ${String(x.batch).padStart(2,"0")} · PDF ${x.grammarPage} · ${x.mode}`,`Tiêu đề gốc: ${x.title}`,`Quy tắc gốc: ${x.rule}`);
  if(x.scopeNote)linesC.push(`Ghi chú phạm vi gốc: ${x.scopeNote}`,`Trạng thái diễn giải: ${x.interpretationStatus}`);
  linesC.push("");
  for(const e of x.examples){linesC.push(`- ${e.id}: ${e.hanzi}`,`  - Pinyin tham chiếu: ${e.pinyinReference}`,`  - Nghĩa Việt: ${e.vi}`,`  - ID tham chiếu: ${e.referenceIds.join(", ")}`);if(e.spokenNote)linesC.push(`  - Ghi chú nói: ${e.spokenNote}`)}
  linesC.push("",`Câu hỏi gốc: ${x.selfCheck.prompt}`,"",...x.selfCheck.choices.map((c,i)=>`- [${i}] ${c}`),`Thứ tự B → chỉ số gốc: ${C.order.join(", ")}`,`Khóa dự kiến B: ${letters[C.key]} (chỉ số gốc ${x.selfCheck.answer})`,`Giải thích gốc: ${x.selfCheck.feedback}`,"");
 }
 const docs={A:linesA.join("\n"),B:linesB.join("\n"),C:linesC.join("\n")};
 const counts=slots.reduce((a,n)=>(a[n]++,a),[0,0,0]);req(JSON.stringify(counts)==="[10,10,9]");
 return {docs,rows,stats:{units:items.length,examples:examples.length,choices:items.length*3,tokenReferences:tokens.length,reviewerKeyCounts:counts,nonIdentityPermutations:rows.length,status:"PACKAGE ONLY / NO RESPONSES / NOT APPROVED"}};
}
function verifyPackage(actual,expected){
 if(!actual||Object.keys(actual).sort().join(",")!=="A,B,C"||["A","B","C"].some(k=>typeof actual[k]!=="string"||actual[k]!==expected.docs[k]))throw Error("review file differs from pinned projection");
 const {rows,docs}=expected;
 for(const {A,B,C} of rows){
  if(Object.keys(A).sort().join(",")!=="examples,id,page,target"||Object.keys(B).sort().join(",")!=="choices,examples,id,prompt"||A.examples.some(e=>Object.keys(e).sort().join(",")!=="hanzi,id"))throw Error("blind projection field leak");
  if(B.choices.some((v,i)=>v!==C.item.selfCheck.choices[C.order[i]])||C.order[C.key]!==C.item.selfCheck.answer)throw Error("option mapping");
  if(!docs.C.includes(`Khóa dự kiến B: ${["A","B","C"][C.key]} (chỉ số gốc ${C.item.selfCheck.answer})`))throw Error("missing key");
 }
 for(const k of ["A","B"]){if(/(?:Quy tắc gốc:|Giải thích gốc:|Khóa dự kiến B:|ID tham chiếu:|Pinyin tham chiếu:|Nghĩa Việt:|Ghi chú phạm vi gốc:)/u.test(actual[k]))throw Error("author answer field in blind phase")}
 return expected.stats;
}
function negativeControls(batches,plan,pack){
 const clone=x=>JSON.parse(JSON.stringify(x));let count=0;
 const reject=f=>{let bad=false;try{f()}catch{bad=true}if(!bad)throw Error("negative control accepted");count++};
 for(const change of [
  d=>delete d.A,
  d=>d.A+="\nNghĩa Việt: đáp án",
  d=>d.B+="\nKhóa dự kiến B: A",
  d=>d.B=d.C,
  d=>d.C=d.B,
  d=>d.A=d.A.replace("R2-389-08","R2-389-09"),
  d=>d.B=d.B.replace("Người nói tự nấu","Người nghe tự nấu"),
  d=>d.C=d.C.replace("Khóa dự kiến B:","Khóa sai:"),
 ]){const a=clone(pack.docs);change(a);reject(()=>verifyPackage(a,pack))}
 const edits=[
  b=>b[0].items.pop(),
  b=>b[0].items[0].id=b[0].items[1].id,
  b=>b[0].items[0].examples[0].hanzi=b[0].items[1].examples[0].hanzi,
  b=>b[0].items[0].selfCheck.answer=3,
  b=>b[0].items[0].selfCheck.choices[1]=b[0].items[0].selfCheck.choices[0],
  b=>b[0].items.find(x=>x.id==="R2-389-15").mode="formative-only",
  b=>b[0].scorePolicy="scored",
  b=>b[0].items[0].examples[0].referenceIds[0]=663,
  b=>b[0].status="approved"
 ];
 for(const edit of edits){const b=clone(batches);edit(b);reject(()=>makePackage(b,plan))}
 const p=clone(plan);p.items.find(x=>x.id==="R2-389-08").state="direct";reject(()=>makePackage(batches,p));
 return count;
}
const paths=["docs/HSK2_GRAMMAR_GAP_BATCH_01.json","docs/HSK2_GRAMMAR_GAP_BATCH_02.json","docs/HSK2_GRAMMAR_GAP_BATCH_03.json","docs/HSK2_GRAMMAR_REVERSE.json"];
const pins=["7c80ce3970206a00797de577a79cd277ed51d6c0dba4d0b9076adf1b2b0eab3c","1bc6ba038a35ccf697cce4959a0aec4266d761d09bb5b864c467ec4ef610cd85","8e53fc1f696efb3f095287a2fd64bf691601e73c70f5c70e1f220d2d7e455066","d893433038a33d73bbc91aa00240a5e6e0b37756e990b37548019f46d47becbe"];
const names={"A":"01-scope.md","B":"02-questions.md","C":"03-comparison.md"};

const read=path=>readFileSync(new URL('../'+path,import.meta.url));
const blob=bytes=>createHash('sha256').update('blob '+bytes.length+'\0').update(bytes).digest('hex');
try {
 const args=process.argv.slice(2);
 if(args.length!==0&&!(args.length===2&&args[0]==='--phase'&&Object.hasOwn(names,args[1])))throw Error('invalid arguments');
 const inputs=paths.map(read);
 if(inputs.some((b,i)=>blob(b)!==pins[i]))throw Error('stale source pin');
 const data=inputs.map(b=>JSON.parse(b.toString('utf8'))),batches=data.slice(0,3),plan=data[3];
 const pack=makePackage(batches,plan);
 const actual=Object.fromEntries(Object.entries(names).map(([k,n])=>[k,read('docs/hsk2-gap-independent-review/'+n).toString('utf8')]));
 const stats=verifyPackage(actual,pack),controls=negativeControls(batches,plan,pack);
 if(controls!==18)throw Error('unexpected controls');
 if(args.length)process.stdout.write(actual[args[1]]);
 else console.log(JSON.stringify({...stats,controls,sourceCheck:'PINNED_DRAFTS_ONLY',semanticReview:'NOT_RUN'}));
} catch {
 console.error('BLOCKED: source pin or staged review package mismatch; NOT APPROVED');
 process.exitCode=2;
}
