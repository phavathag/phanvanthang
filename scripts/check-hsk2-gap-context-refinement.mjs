/** Read-only post-lock comparison projection. No private source data, no writes. */
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
const pins={
  "docs/HSK2_GAP_CONTEXT_REFINEMENT.json": "64c04ef8ad67c2b3407e9f4ca27c4cfa9558ddd38e85991a43f77c59c5d248d6",
  "docs/HSK2_GRAMMAR_GAP_BATCH_01.json": "7c80ce3970206a00797de577a79cd277ed51d6c0dba4d0b9076adf1b2b0eab3c",
  "docs/HSK2_GRAMMAR_GAP_BATCH_02.json": "1bc6ba038a35ccf697cce4959a0aec4266d761d09bb5b864c467ec4ef610cd85",
  "docs/HSK2_GRAMMAR_GAP_BATCH_03.json": "8e53fc1f696efb3f095287a2fd64bf691601e73c70f5c70e1f220d2d7e455066",
  "docs/HSK2_GRAMMAR_REVERSE.json": "d893433038a33d73bbc91aa00240a5e6e0b37756e990b37548019f46d47becbe",
  "docs/HSK2_GRAMMAR_TRANSFER_REVIEW.json": "3001d68d5800841d7b64dfea646117173481c9460d64b74ad32cb4e0c0140578",
  "docs/HSK2_GRAMMAR_PARTIAL_REVIEW_01.json": "7f734afc8304ecd10bb308f477f150c2508a753144636976b10fe2082441151a",
  "docs/HSK2_GRAMMAR_PARTIAL_REVIEW_02.json": "9c0a801fe2aca2e1e07d161915dff16904b844065f4fc99c6e8bfbcd46147aa3",
  "docs/HSK2_GRAMMAR_DIRECT_REVIEW_01.json": "fe9887d55594c55c1279a2c69fb66673c001a5452307ca265826cd9b3a87662f",
  "docs/HSK2_GRAMMAR_DIRECT_REVIEW_02.json": "670922ba7db6f2202c9847987ce758cdc49bb9a1aea17ea16da5b16764259071",
  "docs/HSK2_GRAMMAR_AABB_EVIDENCE.json": "8f7bb937d68547a246582cc1c77d2c57e1cd0e1060d7eb489df2528af902b380",
  "docs/HSK2_GRAMMAR_INDEXED_SENSE_EVIDENCE.json": "5a8f07fd812ce3018877ab2d7e1c2d45c8801e060643cf2f9cf9a9669ccb85fa"
};
const read=path=>readFileSync(new URL('../'+path,import.meta.url));
function pinned(path){const b=read(path);if(createHash('sha256').update('blob '+b.length+'\0').update(b).digest('hex')!==pins[path])throw Error('Pinned input changed: '+path);return JSON.parse(b.toString('utf8'))}
function comparison({candidate:c,sources:s}){
 const check=(ok,label)=>{if(!ok)throw Error(label)};
 const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 const sorted=a=>[...a].sort();
 const plain=v=>typeof v==='string'&&v.trim().length>0&&!/[\r\n]/.test(v);
 const norm=v=>v.normalize('NFKC').replace(/[\p{P}\s]/gu,'');
 const gap=s.slice(0,3).flatMap(x=>x.items);
 const map=new Map(gap.map(x=>[x.id,x]));
 check(c.format==='pvt-hsk2-gap-editorial-candidate-v1'&&c.status==='same-session-candidate-not-imported'&&c.approved===false&&c.scorePolicy==='none'&&c.reviewType==='same-session-ai'&&c.priorExposure===true,'draft boundary');
 check(gap.length===29&&map.size===29&&gap.reduce((a,x)=>a+x.examples.length,0)===35,'gap inventory');
 const plan=s[3].items;
 check(plan.length===101&&new Set(plan.map(x=>x.id)).size===101,'reverse inventory');
 check(eq(sorted(plan.filter(x=>x.state==='gap').map(x=>x.id)),sorted(map.keys())),'reverse gap coverage');
 check(gap.filter(x=>x.mode==='recognition-only').length===1&&map.get('R2-389-15')?.mode==='recognition-only','recognition-only boundary');
 const history=[...gap.flatMap(x=>x.examples),...s.slice(4,9).flatMap(d=>d.items.flatMap(x=>x.examples??(x.example?[x.example]:[])))];
 const evidence=[...s[9].examples,...s[10].items.map(x=>x.example)];
 check(history.length===124&&evidence.length===8,'example inventory');
 check(c.items.length===4&&c.unmodifiedGapIds.length===25,'candidate inventory');
 check(eq(sorted([...c.items.map(x=>x.id),...c.unmodifiedGapIds]),sorted(map.keys())),'candidate partition');
 check(c.unmodifiedGapIds.includes('R2-389-15'),'recognition-only unchanged');
 const revisedIds=['R2-389-10','R2-389-45','R2-389-35','R2-390-07'];
 check(eq(c.items.map(x=>x.id),revisedIds),'candidate identity');
 let replacements=0,retained=0,contexts=0;
 const blocks=[];
 function formatCheck(title,q){
   check(plain(q.prompt)&&Array.isArray(q.choices)&&q.choices.length===3&&q.choices.every(plain)&&new Set(q.choices).size===3&&Number.isInteger(q.answer)&&q.answer>=0&&q.answer<=2&&plain(q.feedback),'question shape');
   return `**${title}**\n\n${q.prompt}\n\n${q.choices.map((v,i)=>`${'ABC'[i]}. ${v}`).join('\n')}\n\nKhóa dự kiến: ${'ABC'[q.answer]}. ${q.feedback}`;
 }
 function formatExample(e){return `${e.hanzi} — ${e.pinyinReference} — ${e.vi} (ref: ${e.referenceIds.join(', ')})`}
 for(const x of c.items){
   const old=map.get(x.id);
   check(old&&old.mode==='formative-only'&&x.sourceTarget===old.target&&eq(x.sourceExampleIds,old.examples.map(e=>e.id)),'source link '+x.id);
   check(eq(x.beforeCheck,old.selfCheck),'source question '+x.id);
   check(x.disposition==='candidate-needs-independent-review'&&x.scorePolicy==='none'&&plain(x.issue),'item boundary '+x.id);
   check(x.contextVi.length===old.examples.length&&x.contextVi.every(plain),'context '+x.id);
   contexts+=x.contextVi.length;
   const rep=x.replacementExample;
   if(x.id==='R2-389-10'){
     check(rep&&rep.id==='R2-389-10-E2'&&rep.hanzi==='你那样写。'&&eq(rep.referenceIds,[146,407,240])&&plain(rep.pinyinReference)&&plain(rep.vi),'replacement');
     check(![...history,...evidence].some(e=>norm(e.hanzi)===norm(rep.hanzi)),'replacement duplicates existing sentence');
     replacements++;
   }else check(rep===null,'unexpected replacement '+x.id);
   const rows=old.examples.map((e,i)=>{
     const replaced=rep?.id===e.id;
     if(!replaced)retained++;
     return `**${e.id}**\n\n- Gốc: ${formatExample(e)}\n- Đề xuất: ${replaced?formatExample(rep):'Giữ nguyên câu gốc, Pinyin và nghĩa.'}\n- Ngữ cảnh đề xuất: ${x.contextVi[i]}`;
   });
   blocks.push(`## ${x.id} — ${x.sourceTarget}\n\n${x.issue}\n\n${rows.join('\n\n')}\n\n${formatCheck('Câu hỏi gốc',x.beforeCheck)}\n\n${formatCheck('Câu hỏi đề xuất',x.proposedCheck)}\n\n**Cần phản biện:** cả câu gốc và câu đề xuất, tất cả lựa chọn hợp lý (hoặc không có), ngữ cảnh, cách diễn giải, phạm vi nguồn và khả năng có phương án khác. Ghi nhận vấn đề theo ID; không chấm điểm hoặc tự duyệt.`);
 }
 check(replacements===1&&retained===4&&contexts===5,'example partition');
 const header=`# HSK2 — Bảng đối chiếu 4 đề xuất làm rõ ngữ cảnh\n\n2026-12-06 · POST-LOCK COMPARISON / SAME-SESSION AI / NOT IMPORTED / NOT APPROVED / NO SCORE.\n\nChỉ sử dụng **sau khi lưu nguyên trạng phản hồi A và B của gói gốc**, để hỗ trợ đối chiếu ở giai đoạn C hoặc rà soát bản sửa riêng. Không gửi tài liệu này trước A/B; đây không phải gói phản biện độc lập mới, không phải bài kiểm tra hay đề thi HSK. Các đáp án đều là dự kiến của bản gốc hoặc bản đề xuất, chưa xác nhận đúng về ngữ nghĩa.\n\nNguồn: [đề xuất JSON](HSK2_GAP_CONTEXT_REFINEMENT.json), [ghi chú biên tập](HSK2_GAP_CONTEXT_REFINEMENT.md), [lô 01](HSK2_GRAMMAR_GAP_BATCH_01.json), [lô 02](HSK2_GRAMMAR_GAP_BATCH_02.json), [lô 03](HSK2_GRAMMAR_GAP_BATCH_03.json), [gói A/B/C gốc](HSK2_GAP_INDEPENDENT_REVIEW.md). Không đổi nguồn, ID, khóa gốc hoặc gói đã ghim. Trong 29 mục gap, bốn mục có đề xuất, 25 mục không đổi. Năm câu nguồn liên quan, bốn giữ nguyên và một đề xuất thay thế E2 cùng ID; không tăng số lượng ví dụ. 好多 vẫn recognition-only. Không có phản hồi độc lập mới.\n\n`;
 const footer=`\n\n## Kiểm định và giới hạn\n\nChạy \`node scripts/check-hsk2-gap-context-refinement.mjs\` để đối chiếu 12 JSON ghim, 29 mục gap, 101 mục lịch sử, 124 ví dụ gốc và 8 ví dụ evidence tại thời điểm đề xuất, bốn đề xuất/25 mục không đổi, câu hỏi và lựa chọn nguyên bản, và tái tạo bảng này byte-for-byte. Số liệu 8 chỉ là phạm vi evidence lịch sử dùng để kiểm trùng trong bản đề xuất, không phải tổng số ví dụ bổ sung hiện tại. Không đọc hoặc xuất nguồn riêng, không ghi tệp, không kết nối mạng. Kiểm định cấu trúc không xác nhận nghĩa, Pinyin, phạm vi chính thức, quyền sử dụng, tính độc lập hay quyền phát hành.\n`;
 return {document:header+blocks.join('\n\n')+footer,stats:{gap:gap.length,reverse:plan.length,historical:history.length,evidence:evidence.length,revisions:c.items.length,unchanged:c.unmodifiedGapIds.length,replacements,retained,contexts}};
}
function controls(input,document){
 const mutations=[
  x=>{x.candidate.approved=true},
  x=>{x.candidate.items.pop()},
  x=>{x.candidate.unmodifiedGapIds[0]='R2-389-10'},
  x=>{x.candidate.items[0].beforeCheck.answer=0},
  x=>{x.candidate.items[0].replacementExample.referenceIds[1]=489},
  x=>{x.candidate.items[1].replacementExample=x.candidate.items[0].replacementExample},
  x=>{x.candidate.items[2].contextVi=[]},
  x=>{x.candidate.items[3].proposedCheck.answer=3},
  x=>{x.sources[3].items.find(x=>x.id==='R2-389-10').state='direct'},
  x=>{x.sources[0].items.find(x=>x.id==='R2-389-15').mode='formative-only'},
  x=>{x.sources[9].examples[0].hanzi='你那样写。'}
 ];
 for(const [i,mutate] of mutations.entries()){
   const x=JSON.parse(JSON.stringify(input));mutate(x);
   let rejected=false;try{comparison(x)}catch{rejected=true}
   if(!rejected)throw Error('invalid control accepted '+(i+1));
 }
 const exact=comparison(input).document;
 if(exact!==document||exact===document.replace('你那样写。','你这样写。'))throw Error('projection control');
 return mutations.length+1;
}
try{
 const candidate=pinned('docs/HSK2_GAP_CONTEXT_REFINEMENT.json');
 const sourcePaths=Object.keys(pins).slice(1);
 if(JSON.stringify(candidate.sources.gitPins)!==JSON.stringify(sourcePaths.map(path=>({path,sha:pins[path]}))))throw Error('Source list mismatch');
 const input={candidate,sources:sourcePaths.map(pinned)};
 const out=comparison(input),actual=read('docs/HSK2_GAP_CONTEXT_COMPARISON.md');
 if(!actual.equals(Buffer.from(out.document,'utf8')))throw Error('Comparison projection mismatch');
 console.log(JSON.stringify({status:'integrity-only-not-approved',...out.stats,invalidControls:controls(input,out.document)}));
}catch(error){console.error('HSK2 context comparison integrity failed:',error.message);process.exitCode=2;}
