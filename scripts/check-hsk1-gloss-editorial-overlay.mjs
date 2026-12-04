// Editorial draft overlay only. Validate proposed changes; never apply them.
import {readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
import {loadGlossReview} from './check-hsk1-gloss-review.mjs';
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
export {validateGlossOverlay};
export function loadGlossOverlay(){
 const {packet,data:pilot}=loadGlossReview();
 const data=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(readFileSync(new URL('../docs/HSK1_GLOSS_EDITORIAL_OVERLAY.json',import.meta.url))));
 return {data,pilot,revision:packet.template.revision};
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 if(process.argv.length!==2)throw Error('Usage: node scripts/check-hsk1-gloss-editorial-overlay.mjs');
 const {data,pilot,revision}=loadGlossOverlay();console.log(JSON.stringify(validateGlossOverlay(data,pilot,revision),null,2));
}
