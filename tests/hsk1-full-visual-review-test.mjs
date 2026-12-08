import {test} from 'node:test';
import {equal,throws} from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {validateFullVisual,deriveFullVisual,verifyFullVisual} from '../scripts/check-hsk1-full-visual-review.mjs';
const read=p=>JSON.parse(readFileSync(new URL('../'+p,import.meta.url),'utf8'));
const visual=read('docs/HSK1_VOCAB_VISUAL_AUDIT.json'),snapshot=read('docs/HSK1_VOCAB_FULL_VISUAL_REVIEW.json'),hash=s=>createHash('sha256').update(s,'utf8').digest('hex');

function cases(snapshot,visual,hashText,check){
 const cp=x=>JSON.parse(JSON.stringify(x));let n=0;const yes=x=>{if(!x)throw Error("Full visual test "+n);n++};const no=f=>{let fail=false;try{f()}catch{fail=true}yes(fail)};
 const r=check(snapshot,visual,hashText);yes(r.rows===300&&r.pinyinMatch+r.pinyinDifferences===300&&r.posMatch+r.posBlanks+r.posDifferences===300);
 yes(r.migrationStatus==="BLOCKED"&&r.sourceCheck==="NOT_RUN"&&r.approval==="NOT IMPORTED / NOT APPROVED");
 let x=cp(snapshot);x.status="approved";no(()=>check(x,visual,hashText));
 x=cp(snapshot);x.source.projectBytesMatch="VERIFIED";no(()=>check(x,visual,hashText));
 x=cp(snapshot);x.source.referenceProjectionSha256="f".repeat(64);no(()=>check(x,visual,hashText));
 x=cp(snapshot);x.source.visualAuditSha256="f".repeat(64);no(()=>check(x,visual,hashText));
 x=cp(snapshot);x.pages.pop();no(()=>check(x,visual,hashText));
 x=cp(snapshot);x.pages[0].first=2;no(()=>check(x,visual,hashText));
 x=cp(snapshot);x.pages[0].pdfPage=81;no(()=>check(x,visual,hashText));
 x=cp(snapshot);x.pages[0].pinyinDifferences++;no(()=>check(x,visual,hashText));
 x=cp(snapshot);x.pages[0].rowProjectionSha256=x.pages[1].rowProjectionSha256;no(()=>check(x,visual,hashText));
 x=cp(snapshot);x.posBlanks.pop();no(()=>check(x,visual,hashText));
 x=cp(snapshot);x.posDifferences.push(x.posDifferences[0]);no(()=>check(x,visual,hashText));
 x=cp(snapshot);x.pinyinDifferences=x.pinyinDifferences.filter(n=>n!==218);no(()=>check(x,visual,hashText));
 x=cp(snapshot);x.secondaryLevels[12][0]=257;no(()=>check(x,visual,hashText));
 x=cp(snapshot);x.numberedSenses.pop();no(()=>check(x,visual,hashText));
 x=cp(snapshot);x.extra="private";no(()=>check(x,visual,hashText));
 let v=cp(visual);v.status="approved";no(()=>check(snapshot,v,hashText));
 return n;
}

test('full visual snapshot counts, evidence pins and blocked status',()=>equal(cases(snapshot,visual,hash,validateFullVisual),18));
test('synthetic projection verification fails on changed source, grouping or row order',()=>{
 const cp=x=>JSON.parse(JSON.stringify(x));
 // Entirely synthetic data. The previous public-visual findings are used only as
 // tiny regression fixtures. No official vocabulary list or private source.
 const projection=Array.from({length:300},(_,i)=>[i+1,String.fromCodePoint(0x4e00+i),'ma',['danh từ'],'1','synthetic']);
 const rows=projection.map(r=>[r[0],r[1],'ma','名',[]]);
 for(const id of snapshot.numberedSenses)rows[id-1][1]+='1';
 for(const [id,l] of visual.secondaryLevels)rows[id-1][4]=l;
 const m={'副':'phó từ','名':'danh từ','动':'động từ','形':'tính từ'};
 for(const f of visual.findings){
  const r=rows[f.visualNumber-1],p=projection[f.visualNumber-1];
  if(f.field==='pinyin'){r[2]=f.observed;continue;}
  r[3]=f.observed;
  if(f.state==='match')p[3]=[m[f.observed]];
 }
 const v=cp(visual);
 v.referenceProjectionSha256=hash(JSON.stringify(projection));
 v.visualHeadwordProjectionSha256=hash(JSON.stringify(projection.map(r=>[r[0],r[1]])));
 const project=r=>r;
 const derived=deriveFullVisual(projection,rows,v,hash,project);
 equal(verifyFullVisual(derived,projection,rows,v,hash,project),'PINNED_TRANSCRIPTION_AND_REFERENCE_MATCH');
 let x=cp(rows);x[0][2]='mā';throws(()=>verifyFullVisual(derived,projection,x,v,hash,project));
 x=cp(rows);x[0][3]='动';throws(()=>verifyFullVisual(derived,projection,x,v,hash,project));
 x=cp(rows);x[0][3]='（名';throws(()=>deriveFullVisual(projection,x,v,hash,project));
 x=cp(rows);x[0][0]=2;throws(()=>deriveFullVisual(projection,x,v,hash,project));
 x=cp(rows);x[13][3]='名';throws(()=>deriveFullVisual(projection,x,v,hash,project));
 const y=cp(projection);y[0][5]='changed';throws(()=>deriveFullVisual(y,rows,v,hash,project));
});
test('CLI isolates evidence and never authorizes migration',()=>{
 const path=fileURLToPath(new URL('../scripts/check-hsk1-full-visual-review.mjs',import.meta.url));
 let r=spawnSync(process.execPath,[path],{encoding:'utf8'});
 equal(r.status,1);equal(JSON.parse(r.stdout).migrationStatus,'BLOCKED');
 r=spawnSync(process.execPath,[path,'--check-isolation'],{encoding:'utf8'});
 equal(r.status,0);equal(JSON.parse(r.stdout).sourceCheck,'NOT_RUN');
 r=spawnSync(process.execPath,[path,'--check-isolation','--reference','private-test-path','--visual-rows','other-private-path'],{encoding:'utf8'});
 equal(r.status,2);equal((r.stdout+r.stderr).includes('private-test-path'),false);equal((r.stdout+r.stderr).includes('other-private-path'),false);
});
