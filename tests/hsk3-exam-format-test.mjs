import test from 'node:test';
import {loadSnapshot,compareSnapshot} from '../scripts/check-hsk3-exam-format.mjs';
function cases(snapshot){
 const clone=()=>JSON.parse(JSON.stringify(snapshot)),req=b=>{if(!b)throw Error("assertion failed")},reject=fn=>{let bad=false;try{const s=clone();fn(s);compareSnapshot(s)}catch{bad=true}req(bad)};
 return [
 ["actual snapshot counts and immutable input",()=>{const before=JSON.stringify(snapshot),r=compareSnapshot(snapshot);req(r.referenceExams===21&&r.referenceQuestions===813&&r.examsWithCountOrSessionMismatch===21&&JSON.stringify(snapshot)===before)}],
 ["written totals and reference comparable totals",()=>{const r=compareSnapshot(snapshot);req(r.levels.map(x=>x.websiteMainQuestions).join(",")==="40,60,70,70,72,82,91"&&r.levels.map(x=>x.referenceComparableMainQuestions).join(",")==="30,35,36,37,37,36,30")}],
 ["levels one and two oral is extra practice",()=>{for(const r of compareSnapshot(snapshot).levels.slice(0,2))req(r.oralComparison.websiteQuestions===null&&r.oralComparison.difference===null&&r.oralComparison.mode==="EXTRA PRACTICE NOT IN OBSERVED MAIN FORMAT")}],
 ["levels three through six separate sessions",()=>{const r=compareSnapshot(snapshot).levels.slice(2,6);req(r.map(x=>x.oralComparison.websiteQuestions).join(",")==="15,5,5,5"&&r.map(x=>x.oralComparison.difference).join(",")==="-10,0,0,0"&&r.every(x=>!x.durationComparable))}],
 ["grouped exam integrated and approximate",()=>{const r=compareSnapshot(snapshot).levels[6];req(r.mainMode==="GROUPED"&&r.oralComparison===null&&r.websiteMainMaximum===null&&r.durationComparable&&r.websiteMainMinutesApproximate&&r.mainCounts.find(x=>x.skill==="translation").difference===-1)}],
 ["never convert scores or approve",()=>{const r=compareSnapshot(snapshot);req(!r.scoreConversionAllowed&&!r.sampleVerified&&r.integration==="BLOCKED"&&r.approval==="NOT IMPORTED / NOT APPROVED"&&r.levels.every(x=>!x.scoreBasisComparable))}],
 ["reject approval injection",()=>reject(s=>s.status="APPROVED")],
 ["reject false sample verification",()=>reject(s=>s.sourceScope="official-sample-verified")],
 ["reject shifted dates",()=>reject(s=>s.announcedLaunch=s.syllabusImplementation)],
 ["reject wrong source",()=>reject(s=>s.levels[0].sourceUrl="https://example.com")],
 ["reject missing or reordered level",()=>{reject(s=>s.levels.pop());reject(s=>s.levels.reverse())}],
 ["reject folded oral into main",()=>reject(s=>s.levels[2].main.speaking=15)],
 ["reject invented oral in HSK1",()=>reject(s=>s.levels[0].oral={questions:5,minutes:10,maximum:100})],
 ["reject grouped maximum or missing translation",()=>{reject(s=>s.levels[6].maximum=500);reject(s=>delete s.levels[6].main.translation)}],
 ["reject invalid counts and noninteger times",()=>{reject(s=>s.levels[0].main.listening=-1);reject(s=>s.levels[1].referenceMinutes=2.5);reject(s=>s.levels[2].reference.reading=true)}],
 ["reject private field injection",()=>reject(s=>s.levels[0].answer="private-test")],
 ["exact match still not approved",()=>{const s=clone();s.levels[4].reference={...s.levels[4].main,speaking:5};const r=compareSnapshot(s);req(r.levels[4].formatFinding==="COUNTS_MATCH_ONLY"&&r.levels[4].approval==="NOT IMPORTED / NOT APPROVED"&&r.examsWithCountOrSessionMismatch===18)}]
 ];
}
const snapshot=loadSnapshot();
for(const [name,run] of cases(snapshot))test(name,run);
