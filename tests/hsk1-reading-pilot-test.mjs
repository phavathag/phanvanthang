import test from 'node:test';
import {loadPilot,validatePilot} from '../scripts/check-hsk1-reading-pilot.mjs';
function cases(p,s){
 const clone=()=>JSON.parse(JSON.stringify(p)),req=b=>{if(!b)throw Error("assertion failed")},reject=fn=>{const x=clone();fn(x);let bad=false;try{validatePilot(x,s)}catch{bad=true}req(bad)};
 return [
 ["actual draft and immutable inputs",()=>{const before=JSON.stringify(p),r=validatePilot(p,s);req(r.scoredItems===10&&r.examples===1&&r.textFields===37&&r.referenceIds===66&&r.missingReadingParts.join(",")==="1,3"&&r.integration==="BLOCKED"&&JSON.stringify(p)===before)}],
 ["reject duplicate matching key",()=>reject(x=>x.parts[0].items[1].answerId=x.parts[0].items[0].answerId)],
 ["reject reuse of demo option",()=>reject(x=>x.parts[0].items[0].answerId=x.parts[0].example.answerId)],
 ["reject missing example",()=>reject(x=>delete x.parts[0].example)],
 ["reject missing item",()=>reject(x=>x.parts[1].items.pop())],
 ["reject invalid MCQ key",()=>reject(x=>x.parts[1].items[0].answerId="D")],
 ["reject duplicate normalized option",()=>reject(x=>{x.parts[1].items[0].options[1].text=x.parts[1].items[0].options[0].text})],
 ["reject uniform MCQ keys",()=>reject(x=>x.parts[1].items.forEach(r=>r.answerId="A"))],
 ["reject wrong slots or IDs",()=>{reject(x=>x.parts[0].items[0].slot=25);reject(x=>x.parts[1].items[0].id=x.parts[0].items[0].id)}],
 ["reject token drift",()=>{reject(x=>x.parts[0].items[0].prompt.referenceIds[0]=300);reject(x=>x.parts[1].items[0].passage.zh+="猫")}],
 ["reject missing or duplicate word",()=>{reject(x=>x.vocabulary.pop());reject(x=>x.vocabulary[1].referenceId=x.vocabulary[0].referenceId);reject(x=>x.vocabulary[1].hanzi=x.vocabulary[0].hanzi)}],
 ["reject out-of-scope locator",()=>reject(x=>x.vocabulary[0].syllabusPdfPage=88)],
 ["reject approval and evidence injection",()=>{reject(x=>x.approval="APPROVED");reject(x=>x.gates.languageReview="approved");reject(x=>x.sourceEvidence.fullSampleVerified=true);reject(x=>x.sourceEvidence.rawSourceIdentityVerified=true)}],
 ["reject snapshot drift",()=>reject(x=>x.snapshotBlob="0".repeat(64))],
 ["reject invalid text or missing pinyin",()=>{reject(x=>x.parts[0].items[0].prompt.pinyin="");reject(x=>x.parts[0].items[0].prompt.zh+="a")}],
 ["do not report keys or text",()=>{const out=JSON.stringify(validatePilot(p,s));req(!out.includes("answerId")&&!out.includes("feedbackVi")&&!out.includes(p.parts[0].items[0].prompt.zh)&&!JSON.parse(out).scoreConversionAllowed)}]
 ];
}
const {pilot,snapshot}=loadPilot();
for(const [name,run] of cases(pilot,snapshot))test(name,run);
