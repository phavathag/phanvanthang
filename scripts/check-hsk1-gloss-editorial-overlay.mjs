// Editorial draft overlay only. Validate proposed changes; never apply them.
import {readFileSync,statSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
import {loadGlossReview,checkGlossResponse} from './check-hsk1-gloss-review.mjs';
import {assertMarkdownSection} from './check-hsk1-grammar-predicate-supplement.mjs';
const OVERLAY_REVISION='72030ce85540584709b9fc50f1ba801e8a86a8f5e0102d0b0ea0dac788f3a97a';
function validateGlossOverlay(d,pilot,revision){
 const req=(b,m)=>{if(!b)throw Error("Gloss overlay: "+m)},exact=(x,k)=>x!==null&&typeof x==="object"&&!Array.isArray(x)&&Object.keys(x).sort().join("|")===k.split("|").sort().join("|"),eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b),valid=s=>typeof s==="string"&&s.trim().length>0&&s.length<=1500&&!/[\u0000-\u001f\u007f|]/u.test(s);
 req(exact(d,"format|status|baselineSha|pilotRevision|reviewType|rows|rights|integration|approval")&&d.format==="pvt-hsk1-gloss-editorial-overlay-v1"&&d.status==="draft-not-approved"&&d.baselineSha==="8758f16056c5cdedaac56c078d01822500e52e423ea75f311baa823f421a309a"&&d.pilotRevision===revision&&/^[a-f0-9]{64}$/.test(revision)&&d.reviewType==="ai-editorial-same-session-not-independent"&&d.rights==="pending"&&d.integration==="BLOCKED"&&d.approval==="NOT IMPORTED / NOT APPROVED"&&pilot.approval===d.approval,"boundary");
 const originals=pilot.rows.flatMap(r=>r.senses.map((s,i)=>({r,s,id:`${r.referenceId}:${i+1}`})));
 req(originals.length===16&&Array.isArray(d.rows)&&d.rows.length===16,"count");
 const patchIds=[],fields=[];
 for(let i=0;i<16;i++){
  const x=d.rows[i],{r,s,id}=originals[i];
  req(exact(x,"senseId|referenceId|hanzi|pinyin|kind|exampleIds|cedictLines|webUrl|webSection|verdict|noteVi|patches")&&x.senseId===id&&x.referenceId===r.referenceId&&x.hanzi===r.hanzi&&x.pinyin===r.pinyin&&x.kind===s.kind&&eq(x.exampleIds,s.exampleIds),"identity");
  req(eq(x.cedictLines,r.referenceId===47?[27435,27436]:r.cedictLines)&&x.webUrl===(r.referenceId===134?"https://www.zdic.net/hans/"+encodeURIComponent(r.hanzi):r.webUrl)&&valid(x.webSection)&&valid(x.noteVi),"evidence locators");
  req(Array.isArray(x.patches)&&x.patches.length<=2&&x.verdict===(x.patches.length?"propose-revision":"retain-draft"),"verdict");
  const seen=new Set();for(const p of x.patches){req(exact(p,"field|before|after")&&["glossVi","usageVi"].includes(p.field)&&!seen.has(p.field)&&p.before===s[p.field]&&valid(p.after)&&p.after!==p.before,"patch");seen.add(p.field);fields.push(id+":"+p.field)}
  if(x.patches.length)patchIds.push(id);
 }
 req(eq(patchIds,["46:1","47:2","85:1","104:1","105:1","150:1"])&&eq(fields,["46:1:glossVi","46:1:usageVi","47:2:glossVi","85:1:glossVi","85:1:usageVi","104:1:glossVi","104:1:usageVi","105:1:usageVi","150:1:glossVi","150:1:usageVi"]),"scope");
 return {integrity:"PASS",words:12,reviewedSenses:16,linkedExamples:17,proposedSenseRevisions:6,proposedFieldRevisions:10,retainedDrafts:10,independenceVerified:false,rights:"pending",integration:"BLOCKED",approval:d.approval};
}
function validateOverlayMarkdown(data,md){
 const patches=["| Sense ID | Từ | Trường | Trước | Đề xuất |","|---|---|---|---|---|",...data.rows.flatMap(r=>r.patches.map(p=>`| ${r.senseId} | ${r.hanzi} | ${p.field} | ${p.before} | ${p.after} |`))].join("\n");
 const review=["| Sense ID | Từ | Nhận xét biên tập | Nguồn Trung–Trung (mục) |","|---|---|---|---|",...data.rows.map(r=>`| ${r.senseId} | ${r.hanzi} | ${r.noteVi} | [汉典](${r.webUrl}) ${r.webSection} |`)].join("\n");
 assertMarkdownSection(md,"Đề xuất sửa","Rà soát từng nghĩa",patches);assertMarkdownSection(md,"Rà soát từng nghĩa","Kiểm định",review);return true;
}
function buildAdjudication(data,packet,abResponse,overlayRevision,abDigest){
 const req=(b,m)=>{if(!b)throw Error("Gloss adjudication: "+m)},checked=checkGlossResponse(abResponse,packet);
 req(checked.phaseARecorded===16&&checked.phaseBRecorded===16,"complete A/B records required");
 req(/^[a-f0-9]{64}$/.test(overlayRevision)&&/^[a-f0-9]{64}$/.test(abDigest)&&data.pilotRevision===packet.template.revision&&data.approval==="NOT IMPORTED / NOT APPROVED"&&data.integration==="BLOCKED","revision or boundary");
 const items=data.rows.flatMap(r=>r.patches.map(p=>{const b=packet.phaseB.items.find(x=>x.senseId===r.senseId);req(b&&b.hanzi===r.hanzi&&b[p.field]===p.before,"stale comparison");return {fieldId:r.senseId+":"+p.field,senseId:r.senseId,hanzi:r.hanzi,pinyin:r.pinyin,field:p.field,before:p.before,after:p.after,examples:b.examples,editorialNoteVi:r.noteVi,cedictLines:r.cedictLines,webUrl:r.webUrl,webSection:r.webSection}}));
 req(items.length===10&&new Set(items.map(x=>x.fieldId)).size===10,"field inventory");const common={pilotRevision:data.pilotRevision,overlayRevision,abDigest};
 return {format:"pvt-hsk1-gloss-adjudication-v1",...common,phase:"C-compare-editorial-proposals",items,template:{format:"pvt-hsk1-gloss-adjudication-response-v1",...common,records:items.map(x=>({fieldId:x.fieldId,verdict:"pending",noteVi:"",evidence:[]}))},rights:"pending",integration:"BLOCKED",approval:"NOT IMPORTED / NOT APPROVED"};
}
function checkAdjudication(response,packet){
 const req=(b,m)=>{if(!b)throw Error("Gloss adjudication response: "+m)},exact=(x,k)=>x!==null&&typeof x==="object"&&!Array.isArray(x)&&Object.keys(x).sort().join("|")===k.split("|").sort().join("|"),valid=s=>typeof s==="string"&&s.trim().length>0&&s.length<=2000&&!/[\u0000-\u001f\u007f]/u.test(s),t=packet.template;
 req(exact(response,"format|pilotRevision|overlayRevision|abDigest|records")&&["format","pilotRevision","overlayRevision","abDigest"].every(k=>response[k]===t[k])&&Array.isArray(response.records)&&response.records.length===10,"revision or count");
 const counts={pending:0,"retain-original":0,"prefer-proposal":0,"needs-rewrite":0,uncertain:0},unresolved=[];
 for(let i=0;i<10;i++){const r=response.records[i];req(exact(r,"fieldId|verdict|noteVi|evidence")&&r.fieldId===t.records[i].fieldId&&typeof r.verdict==="string"&&Object.hasOwn(counts,r.verdict)&&Array.isArray(r.evidence),"record identity or shape");if(r.verdict==="pending")req(r.noteVi===""&&r.evidence.length===0,"pending record must be empty");else req(valid(r.noteVi)&&r.evidence.length>=1&&r.evidence.length<=8&&r.evidence.every(valid)&&new Set(r.evidence).size===r.evidence.length,"evidence required");counts[r.verdict]++;if(["pending","needs-rewrite","uncertain"].includes(r.verdict))unresolved.push(r.fieldId)}
 return {integrity:"PASS",records:10,recorded:10-counts.pending,counts,unresolved,recordState:counts.pending===10?"EMPTY":counts.pending?"PARTIAL":"RECORDS_COMPLETE",phaseOrderVerified:false,independenceVerified:false,evidenceVerified:false,rights:"pending",integration:"BLOCKED",approval:"NOT IMPORTED / NOT APPROVED"};
}
export {validateGlossOverlay,validateOverlayMarkdown,buildAdjudication,checkAdjudication};
export function loadGlossOverlay(){
 const {packet,data:pilot}=loadGlossReview();
 const read=p=>readFileSync(new URL('../'+p,import.meta.url)),decode=b=>new TextDecoder('utf-8',{fatal:true}).decode(b),bytes=read('docs/HSK1_GLOSS_EDITORIAL_OVERLAY.json');
 const overlayRevision=createHash('sha256').update('blob '+bytes.length+'\0').update(bytes).digest('hex');if(overlayRevision!==OVERLAY_REVISION)throw Error('Gloss editorial revision mismatch');
 const data=JSON.parse(decode(bytes)),markdown=decode(read('docs/HSK1_GLOSS_EDITORIAL_OVERLAY.md')),revision=packet.template.revision;
 validateGlossOverlay(data,pilot,revision);validateOverlayMarkdown(data,markdown);
 return {data,pilot,revision,overlayRevision,markdown,packet};
}
function readResponse(path){const s=statSync(path);if(!s.isFile()||s.size>1000000)throw Error('Invalid response file');const bytes=readFileSync(path);if(bytes.length>1000000)throw Error('Invalid response size');return {data:JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes)),digest:createHash('sha256').update(bytes).digest('hex')};}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const args=process.argv.slice(2);if(args.length!==0&&!(args.length===2&&args[0]==='--phase-c')&&!(args.length===3&&args[0]==='--check-c'))throw Error('Usage: node scripts/check-hsk1-gloss-editorial-overlay.mjs [--phase-c ab-response-path | --check-c ab-response-path c-response-path]');
 const {data,pilot,revision,overlayRevision,packet}=loadGlossOverlay();let out=validateGlossOverlay(data,pilot,revision);
 if(args.length){const ab=readResponse(args[1]),c=buildAdjudication(data,packet,ab.data,overlayRevision,ab.digest);out=args[0]==='--phase-c'?c:checkAdjudication(readResponse(args[2]).data,c);}
 console.log(JSON.stringify(out,null,2));
}
