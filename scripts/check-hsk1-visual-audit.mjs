// Read-only visual-audit migration report; never changes the pinned crosswalk or learner data.
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';

export function validateVisualAudit(a,cw,hashText){
 const req=ok=>{if(!ok)throw Error("Invalid or stale HSK1 visual audit")};
 const exact=(x,k)=>x!==null&&typeof x==="object"&&!Array.isArray(x)&&Object.keys(x).sort().join("|")===[...k].sort().join("|");
 const hash=x=>typeof x==="string"&&/^[a-f0-9]{64}$/.test(x);
 const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 req(exact(a,["format","status","source","referenceProjectionSha256","legacySnapshotSha256","visualMapping","visualHeadwordProjectionSha256","numberCorrections","findings","secondaryLevels"])&&a.format==="pvt-hsk1-visual-crosswalk-audit-v1"&&a.status==="public-visual-candidate-not-approved"&&a.visualMapping==="identity"&&hash(a.visualHeadwordProjectionSha256));
 const s=a.source;
 req(exact(s,["url","edition","checkedOn","pdfPages","printedPages","count","projectBytesMatch"])&&s.url==="https://hsk.cn-bj.ufileos.com/3.0/%E6%96%B0%E7%89%88HSK%E8%80%83%E8%AF%95%E5%A4%A7%E7%BA%B21219.pdf"&&s.edition==="2025-11 / 2026-07"&&s.checkedOn==="2026-12-04"&&eq(s.pdfPages,[80,87])&&eq(s.printedPages,[77,84])&&s.count===300&&s.projectBytesMatch==="NOT_VERIFIED");
 req(cw?.format==="pvt-hsk1-crosswalk-v1"&&cw.status==="text-crosswalk-not-approved"&&cw.source?.count===300&&hash(a.referenceProjectionSha256)&&a.referenceProjectionSha256===cw.source.referenceProjectionSha256&&hash(a.legacySnapshotSha256)&&a.legacySnapshotSha256===hashText(JSON.stringify(cw)));
 req(Array.isArray(cw.exceptions)&&cw.exceptions.length===35);
 const old=Array.from({length:300},(_,i)=>i+1),seen=new Set();
 for(const [id,n] of cw.exceptions){req(Number.isInteger(id)&&id>=1&&id<=300&&Number.isInteger(n)&&n>=1&&n<=300&&id!==n&&!seen.has(id));seen.add(id);old[id-1]=n;}
 req(new Set(old).size===300&&eq(a.numberCorrections,cw.exceptions.map(([id,n])=>[id,n,id])));
 const expected=[...cw.review.posUnresolved.map(n=>["pos",n]),...cw.review.posDifference.map(n=>["pos",n]),...cw.review.pinyin.map(n=>["pinyin",n])].sort((a,b)=>a[1]-b[1]);
 req(expected.length===14&&Array.isArray(a.findings)&&a.findings.length===14);
 const rows=[...a.findings].sort((a,b)=>a.legacyNumber-b.legacyNumber),counts={match:0,blank:0,"grouping-difference":0,"official-reading":0};
 for(const [i,r] of rows.entries()){
  const [field,n]=expected[i];
  req(exact(r,["referenceId","legacyNumber","visualNumber","pdfPage","field","state","observed"])&&r.field===field&&r.legacyNumber===n&&r.referenceId===old.indexOf(n)+1&&r.visualNumber===r.referenceId&&r.pdfPage===80+Math.floor((r.visualNumber-1)/40)&&Object.prototype.hasOwnProperty.call(counts,r.state));
  req(field==="pinyin"?r.referenceId===218&&r.state==="official-reading"&&r.observed==="wèi":
   cw.review.posDifference.includes(n)?r.state==="grouping-difference"&&typeof r.observed==="string"&&/^[名动形副代数量介连助叹前后缀、（）]+$/u.test(r.observed)&&r.observed.includes("（")&&r.observed.endsWith("）"):
   r.state==="blank"?r.observed===null:r.state==="match"&&["副","名","动","形"].includes(r.observed));
  counts[r.state]++;
 }
 req(eq(counts,{match:4,blank:6,"grouping-difference":3,"official-reading":1}));
 // Pin the observed cell contents, not merely the aggregate counts.
 req(eq(a.findings.map(r=>[r.referenceId,r.state,r.observed]),[[14,"blank",null],[15,"match","副"],[16,"match","名"],[23,"match","动"],[24,"blank",null],[25,"match","形"],[44,"grouping-difference","形、介、（动、量）"],[46,"grouping-difference","形、动、代、（数、副）"],[55,"grouping-difference","量、（动、名）"],[120,"blank",null],[147,"blank",null],[218,"official-reading","wèi"],[227,"blank",null],[300,"blank",null]]));
 const levels=cw.review.secondaryLevels.map(([n,l])=>[old.indexOf(n)+1,l]).sort((a,b)=>a[0]-b[0]);
 req(eq(a.secondaryLevels,levels)&&eq(a.secondaryLevels,[[7,[4]],[33,[3]],[44,[4]],[46,[2]],[55,[3]],[61,[2]],[71,[2,4]],[81,[3]],[86,[3]],[91,[4]],[136,[2]],[172,[4]],[259,[4]],[266,[3]],[285,[4]]]));
 return {integrity:"PASS",visualRows:300,legacyNumberConflicts:35,findings:counts,projectBytesMatch:"NOT_VERIFIED",migrationStatus:"BLOCKED",approval:"NOT IMPORTED / NOT APPROVED"};
}

export function buildImpact(a,cw,drafts,hashText){
 validateVisualAudit(a,cw,hashText);
 const req=ok=>{if(!ok)throw Error("Invalid draft impact input")};
 const files=["docs/HSK1_GRAMMAR_GAP_BATCH_01.json","docs/HSK1_GRAMMAR_GAP_BATCH_02.json","docs/HSK1_GRAMMAR_PRODUCTION.json"];
 const map=new Map(cw.exceptions),result=[];
 req(Array.isArray(drafts)&&drafts.length===3);
 for(const [i,{path,data}] of drafts.entries()){
  req(path===files[i]&&data?.status==="draft-not-approved");
  const groups=i===2?data.tasks:data.units;
  req(Array.isArray(groups)&&groups.length===[5,4,9][i]);
  const ids=new Set(),affected=[],changedIds=new Set();let tokens=0,changed=0,examples=0;
  for(const u of groups){
   const samples=i===2?u.samples:u.examples;
   req(Array.isArray(samples)&&samples.length===2);
   for(const sample of samples){
    req(typeof sample.id==="string"&&!ids.has(sample.id)&&Array.isArray(sample.tokens)&&sample.tokens.length>0);ids.add(sample.id);examples++;
    const changes=[];
    for(const [index,t] of sample.tokens.entries()){
     tokens++;
     if(t.grammarOnly===true){req(t.hanzi==="杯"&&t.referenceId===null&&t.officialNumber===null);continue;}
     req(t.grammarOnly===false&&Number.isInteger(t.referenceId)&&t.referenceId>=1&&t.referenceId<=300&&t.officialNumber===(map.get(t.referenceId)??t.referenceId));
     if(t.officialNumber!==t.referenceId){changes.push({tokenIndex:index,referenceId:t.referenceId,from:t.officialNumber,to:t.referenceId});changedIds.add(t.referenceId);changed++;}
    }
    if(changes.length)affected.push({id:sample.id,changes});
   }
  }
  req(examples===[10,8,18][i]);
  result.push({path,examples,tokens,affectedExamples:affected.length,affectedTokens:changed,referenceIds:[...changedIds].sort((a,b)=>a-b),affected});
 }
 return result;
}

if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 try{
  const args=process.argv.slice(2);
  if(!(args.length===0||(args.length===1&&args[0]==='--check-isolation')))throw Error('Invalid arguments');
  const read=path=>JSON.parse(readFileSync(new URL('../'+path,import.meta.url),'utf8'));
  const audit=read('docs/HSK1_VOCAB_VISUAL_AUDIT.json'),cw=read('docs/HSK1_VOCAB_CROSSWALK.json');
  const drafts=['docs/HSK1_GRAMMAR_GAP_BATCH_01.json','docs/HSK1_GRAMMAR_GAP_BATCH_02.json','docs/HSK1_GRAMMAR_PRODUCTION.json'].map(path=>({path,data:read(path)}));
  const hash=s=>createHash('sha256').update(s,'utf8').digest('hex');
  const report=validateVisualAudit(audit,cw,hash);
  const impact=buildImpact(audit,cw,drafts,hash);
  console.log(JSON.stringify({...report,impact,sourceCheck:'NOT_RUN'},null,2));
  if(!args.length)process.exitCode=1;
 }catch{
  console.error('INVALID OR STALE HSK1 VISUAL AUDIT / NOT IMPORTED / NOT APPROVED');
  process.exitCode=2;
 }
}
