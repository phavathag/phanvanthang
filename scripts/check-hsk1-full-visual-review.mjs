// Read-only evidence QA; no source publication, migration, learner data or approval.
import {readFileSync,statSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
import {referenceProjection} from './check-hsk1-crosswalk.mjs';
import {validateVisualAudit} from './check-hsk1-visual-audit.mjs';

function normalizePOS(raw){
 const m={'名':'danh từ','动':'động từ','形':'tính từ','副':'phó từ','代':'đại từ','数':'số từ','量':'lượng từ','数量':'số lượng từ','介':'giới từ','连':'liên từ','助':'trợ từ','叹':'thán từ','前缀':'tiền tố','后缀':'hậu tố'};
 if(typeof raw!=="string"||!raw.length)throw Error("Invalid POS");
 let group=false;
 const tags=raw.split("、").map(t=>{if(t.startsWith("（")){if(group)throw Error("Nested POS");group=true;t=t.slice(1)}const close=t.endsWith("）");if(close)t=t.slice(0,-1);if(!Object.hasOwn(m,t)||close&&!group)throw Error("Invalid POS tag");const out=group?"("+m[t]+")":m[t];if(close)group=false;return out;});
 if(group||new Set(tags).size!==tags.length)throw Error("Invalid POS group");
 return tags.sort();
}

export function deriveFullVisual(reference,rows,visual,hashText,project){
 const req=(ok)=>{if(!ok)throw Error("Invalid or stale full visual source")};
 const nfc=x=>x.normalize("NFC").trim(),eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 const refs=project(reference);
 req(Array.isArray(refs)&&refs.length===300&&hashText(JSON.stringify(refs))===visual.referenceProjectionSha256);
 req(Array.isArray(rows)&&rows.length===300&&rows.every((r,i)=>Array.isArray(r)&&r.length===5&&r[0]===i+1&&typeof r[1]==="string"&&/^\p{Script=Han}+[1-9]?$/u.test(r[1])&&typeof r[2]==="string"&&/^[\p{Script=Latin}\p{M}’'/ ]+$/u.test(r[2])&&r[2].trim().length>0&&(r[3]===null||typeof r[3]==="string")&&Array.isArray(r[4])&&r[4].every((x,j)=>Number.isInteger(x)&&x>=2&&x<=9&&(j===0||x>r[4][j-1]))));
 const heads=rows.map(r=>[r[0],nfc(r[1].replace(/[1-9]$/,""))]);
 req(new Set(heads.map(r=>r[1])).size===300&&hashText(JSON.stringify(heads))===visual.visualHeadwordProjectionSha256);
 const report={format:"pvt-hsk1-full-visual-review-v1",status:"public-visual-review-not-approved",source:{visualAuditSha256:hashText(JSON.stringify(visual)),referenceProjectionSha256:visual.referenceProjectionSha256,projectBytesMatch:"NOT_VERIFIED",pageRange:[80,87],rowCount:300,method:"manual-public-page-images"},pages:[],pinyinDifferences:[],posBlanks:[],posDifferences:[],secondaryLevels:[],numberedSenses:[]};
 for(const [i,r] of rows.entries()){
  const [n,h,p,pos,levels]=r,ref=refs[i];
  req(Array.isArray(ref)&&ref.length===6&&ref[0]===n&&nfc(ref[1])===heads[i][1]&&ref[4]==="1");
  if(nfc(p)!==nfc(ref[2]))report.pinyinDifferences.push(n);
  if(pos===null)report.posBlanks.push(n);
  else if(!eq(normalizePOS(pos),ref[3].map(nfc).sort()))report.posDifferences.push(n);
  if(levels.length)report.secondaryLevels.push([n,levels]);
  if(/[1-9]$/.test(h))report.numberedSenses.push(n);
 }
 req(eq(report.secondaryLevels,visual.secondaryLevels));
 for(const f of visual.findings){
  const r=rows[f.visualNumber-1];req(f.field==="pinyin"?r[2]===f.observed:r[3]===f.observed);
 }
 for(let i=0;i<8;i++){
  const part=rows.slice(i*40,Math.min((i+1)*40,300)),first=part[0][0],last=part[part.length-1][0],count=list=>list.filter(n=>n>=first&&n<=last).length;
  report.pages.push({pdfPage:i+80,first,last,rows:part.length,pinyinDifferences:count(report.pinyinDifferences),posBlanks:count(report.posBlanks),posDifferences:count(report.posDifferences),rowProjectionSha256:hashText(JSON.stringify(part))});
 }
 return report;
}

export function validateFullVisual(report,visual,hashText){
 const req=ok=>{if(!ok)throw Error("Invalid or stale full visual review")};
 const exact=(x,k)=>x!==null&&typeof x==="object"&&!Array.isArray(x)&&Object.keys(x).sort().join("|")===[...k].sort().join("|");
 const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b),digest=x=>typeof x==="string"&&/^[0-9a-f]{64}$/.test(x);
 const list=x=>Array.isArray(x)&&x.every((n,i)=>Number.isInteger(n)&&n>=1&&n<=300&&(i===0||n>x[i-1]));
 req(exact(report,["format","status","source","pages","pinyinDifferences","posBlanks","posDifferences","secondaryLevels","numberedSenses"])&&report.format==="pvt-hsk1-full-visual-review-v1"&&report.status==="public-visual-review-not-approved");
 const s=report.source;
 req(exact(s,["visualAuditSha256","referenceProjectionSha256","projectBytesMatch","pageRange","rowCount","method"])&&digest(s.visualAuditSha256)&&s.visualAuditSha256===hashText(JSON.stringify(visual))&&digest(s.referenceProjectionSha256)&&s.referenceProjectionSha256===visual.referenceProjectionSha256&&s.projectBytesMatch==="NOT_VERIFIED"&&eq(s.pageRange,[80,87])&&s.rowCount===300&&s.method==="manual-public-page-images");
 req([report.pinyinDifferences,report.posBlanks,report.posDifferences,report.numberedSenses].every(list)&&!report.posBlanks.some(n=>report.posDifferences.includes(n)));
 const prior=state=>visual.findings.filter(f=>f.state===state).map(f=>f.visualNumber).sort((a,b)=>a-b);
 req(eq(report.posBlanks,prior("blank"))&&prior("grouping-difference").every(n=>report.posDifferences.includes(n))&&prior("match").every(n=>!report.posDifferences.includes(n))&&prior("official-reading").every(n=>report.pinyinDifferences.includes(n)));
 req(eq(report.secondaryLevels,visual.secondaryLevels)&&eq(report.numberedSenses,[10,33,78,82,111,218]));
 req(Array.isArray(report.pages)&&report.pages.length===8);
 for(const [i,p] of report.pages.entries()){
  const first=i*40+1,last=Math.min(first+39,300),count=list=>list.filter(n=>n>=first&&n<=last).length;
  req(exact(p,["pdfPage","first","last","rows","pinyinDifferences","posBlanks","posDifferences","rowProjectionSha256"])&&p.pdfPage===80+i&&p.first===first&&p.last===last&&p.rows===last-first+1&&digest(p.rowProjectionSha256)&&p.pinyinDifferences===count(report.pinyinDifferences)&&p.posBlanks===count(report.posBlanks)&&p.posDifferences===count(report.posDifferences));
 }
 req(new Set(report.pages.map(p=>p.rowProjectionSha256)).size===8);
 return {integrity:"PASS",sourceCheck:"NOT_RUN",rows:300,headwordsMatch:300,pinyinMatch:300-report.pinyinDifferences.length,pinyinDifferences:report.pinyinDifferences.length,posMatch:300-report.posBlanks.length-report.posDifferences.length,posBlanks:report.posBlanks.length,posDifferences:report.posDifferences.length,secondaryLevels:report.secondaryLevels.length,numberedSenses:report.numberedSenses.length,migrationStatus:"BLOCKED",approval:"NOT IMPORTED / NOT APPROVED"};
}

export function verifyFullVisual(snapshot,reference,rows,visual,hashText,project){
 validateFullVisual(snapshot,visual,hashText);
 const actual=deriveFullVisual(reference,rows,visual,hashText,project);
 // Snapshot order is part of its fixed JSON serialization.
 if(JSON.stringify(actual)!==JSON.stringify(snapshot))throw Error("Visual row projection differs");
 return "PINNED_TRANSCRIPTION_AND_REFERENCE_MATCH";
}

if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 try{
  const args=process.argv.slice(2);
  const mode=args[0]==='--check-isolation';
  const rest=mode?args.slice(1):args;
  if(!(rest.length===0||(rest.length===4&&rest[0]==='--reference'&&rest[2]==='--visual-rows')))throw Error('Invalid arguments');
  const read=p=>JSON.parse(readFileSync(new URL('../'+p,import.meta.url),'utf8'));
  const readPrivate=(p,max)=>{const stat=statSync(p);if(!stat.isFile()||stat.size>max)throw Error('Invalid source');const b=readFileSync(p);if(b.length>max)throw Error('Invalid source');return JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(b));};
  const hash=s=>createHash('sha256').update(s,'utf8').digest('hex');
  const visual=read('docs/HSK1_VOCAB_VISUAL_AUDIT.json'),legacy=read('docs/HSK1_VOCAB_CROSSWALK.json'),snapshot=read('docs/HSK1_VOCAB_FULL_VISUAL_REVIEW.json');
  validateVisualAudit(visual,legacy,hash);
  const report=validateFullVisual(snapshot,visual,hash);
  if(rest.length)report.sourceCheck=verifyFullVisual(snapshot,readPrivate(rest[1],8000000),readPrivate(rest[3],2000000),visual,hash,referenceProjection);
  console.log(JSON.stringify(report,null,2));
  if(!mode)process.exitCode=1;
 }catch{
  console.error('INVALID OR STALE HSK1 FULL VISUAL REVIEW / NOT IMPORTED / NOT APPROVED');
  process.exitCode=2;
 }
}
