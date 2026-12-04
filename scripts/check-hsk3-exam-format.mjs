// Development-only, dated source observation. Not a runtime exam specification.
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
const SNAPSHOT_BLOB='91944886f6e90781a3f3e4160fd86899385dcba14e83715b9fa7e8c27bf66774';
function compareSnapshot(snapshot){
 const req=(b,m)=>{if(!b)throw Error("Exam snapshot: "+m)},obj=v=>v!==null&&typeof v==="object"&&!Array.isArray(v),exact=(o,ks)=>obj(o)&&Object.keys(o).sort().join("|")===ks.split("|").sort().join("|"),eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b),int=n=>Number.isSafeInteger(n)&&n>0&&n<=10000,sum=o=>Object.values(o).reduce((n,v)=>n+v,0);
 const levels=["1","2","3","4","5","6","7-9"],allSkills=["listening","reading","writing","translation","speaking"];
 req(exact(snapshot,"format|observedOn|status|sourceScope|syllabusPublication|syllabusImplementation|announcedLaunch|announcementUrl|levels")&&snapshot.format==="pvt-hsk3-exam-format-snapshot-v1"&&snapshot.observedOn==="2026-12-04"&&snapshot.status==="DRAFT / NOT APPROVED"&&snapshot.sourceScope==="indexed-official-website-tables-not-sample-verified"&&snapshot.syllabusPublication==="2025-11"&&snapshot.syllabusImplementation==="2026-07"&&snapshot.announcedLaunch==="2026-12-13"&&snapshot.announcementUrl==="https://admin.chinesetest.cn/gonewcontent.do?id=51336724","source boundary");
 req(Array.isArray(snapshot.levels)&&snapshot.levels.length===7,"level count");
 const results=snapshot.levels.map((r,i)=>{
  const level=levels[i],grouped=level==="7-9",hasOral=i>=2&&i<=5;
  const mainSkills=grouped?allSkills:i===0?["listening","reading"]:["listening","reading","writing"];
  const refSkills=grouped?allSkills:[...mainSkills,"speaking"];
  req(exact(r,"level|main|minutes|maximum|oral|reference|referenceMinutes|sourceUrl|oralSourceUrl|referenceExams|referenceMaximum|minutesApproximate|oralMinutesIncludePreparation|referenceSource")&&r.level===level&&r.sourceUrl===`https://www.chinesetest.cn/HSK/${level}`&&r.referenceSource===`hsk3_hsk${level.replace("-","_")}_mock_exams.json`,"identity");
  req(exact(r.main,mainSkills.join("|"))&&Object.values(r.main).every(int)&&exact(r.reference,refSkills.join("|"))&&Object.values(r.reference).every(int)&&int(r.minutes)&&int(r.referenceMinutes)&&r.referenceExams===3&&r.referenceMaximum===100&&r.minutesApproximate===grouped,"counts");
  req(r.maximum===(grouped?null:i===0?200:300),"score basis");
  req(hasOral?(exact(r.oral,"questions|minutes|maximum")&&int(r.oral.questions)&&int(r.oral.minutes)&&r.oral.maximum===100&&r.oralSourceUrl===`https://www.chinesetest.cn/HSKK/${i-1}`&&r.oralMinutesIncludePreparation===true):(r.oral===null&&r.oralSourceUrl===null&&r.oralMinutesIncludePreparation===null),"separate oral boundary");
  const mainCounts=mainSkills.map(skill=>({skill,website:r.main[skill],reference:r.reference[skill],difference:r.reference[skill]-r.main[skill]}));
  const oralComparison=grouped?null:{referenceQuestions:r.reference.speaking,websiteQuestions:r.oral?.questions??null,mode:hasOral?"SEPARATE SESSION":"EXTRA PRACTICE NOT IN OBSERVED MAIN FORMAT",difference:hasOral?r.reference.speaking-r.oral.questions:null};
  const countMismatch=mainCounts.some(x=>x.difference!==0)||(!grouped&&(!hasOral||oralComparison.difference!==0));
  return {level,mainMode:grouped?"GROUPED":"MAIN",websiteMainQuestions:sum(r.main),referenceComparableMainQuestions:mainSkills.reduce((n,k)=>n+r.reference[k],0),referenceAllQuestions:sum(r.reference),mainCounts,oralComparison,websiteMainMinutes:r.minutes,websiteMainMinutesApproximate:r.minutesApproximate,websiteSeparateOralMinutes:r.oral?.minutes??null,referenceCombinedMinutes:r.referenceMinutes,durationComparable:grouped,websiteMainMaximum:r.maximum,referenceCombinedMaximum:r.referenceMaximum,scoreBasisComparable:false,referenceExams:r.referenceExams,formatFinding:countMismatch?"COUNT_OR_SESSION_MISMATCH":"COUNTS_MATCH_ONLY",approval:"NOT IMPORTED / NOT APPROVED"};
 });
 return {format:"pvt-hsk3-exam-format-comparison-v1",scope:"source-snapshot-comparison-not-official-format-certification",levels:results,referenceExams:results.reduce((n,r)=>n+r.referenceExams,0),referenceQuestions:results.reduce((n,r)=>n+r.referenceAllQuestions*r.referenceExams,0),examsWithCountOrSessionMismatch:results.filter(r=>r.formatFinding==="COUNT_OR_SESSION_MISMATCH").reduce((n,r)=>n+r.referenceExams,0),sampleVerified:false,scoreConversionAllowed:false,rights:"pending",integration:"BLOCKED",approval:"NOT IMPORTED / NOT APPROVED"};
}
export {compareSnapshot};
export function loadSnapshot(){
 const raw=readFileSync(new URL('../docs/HSK3_EXAM_FORMAT_SNAPSHOT.json',import.meta.url));
 if(createHash('sha256').update('blob '+raw.length+'\0').update(raw).digest('hex')!==SNAPSHOT_BLOB)throw Error('Exam snapshot revision mismatch');
 return JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(raw));
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 try{if(process.argv.length!==2)throw Error('No arguments');console.log(JSON.stringify(compareSnapshot(loadSnapshot()),null,2));}
 catch{console.error('FAIL: invalid exam-format snapshot; no approval.');process.exitCode=2;}
}
