import test from 'node:test';
import {loadGlossReview,checkGlossResponse,findExactGlossMatches} from '../scripts/check-hsk1-gloss-review.mjs';
function syntheticRows(data){const r=Array.from({length:300},(_,i)=>[i+1,"synthetic","synthetic",[],"1","synthetic-unmatched"]);for(const x of data.rows){r[x.referenceId-1][1]=x.hanzi;r[x.referenceId-1][2]=x.pinyin}for(const [id,n] of [[46,1],[277,0]])r[id-1][5]=data.rows.find(x=>x.referenceId===id).senses[n].glossVi;return r}
function reviewCases(packet,data,rows){
 const clone=x=>JSON.parse(JSON.stringify(x)),fillA=r=>{r.phaseA={proposedGlossVi:"Synthetic gloss",noteVi:"Synthetic note",evidence:["Synthetic reference"]}},fillB=(r,verdict="retain")=>{r.phaseB={verdict,noteVi:"Synthetic note",evidence:["Synthetic reference"]}},mut=(fn)=>{const x=clone(packet.template);fn(x);return x},must=(x,msg)=>{if(!x)throw Error(msg)},reject=(fn)=>{let ok=false;try{fn()}catch{ok=true}must(ok,"expected rejection")};
 return [
 ["phase A excludes candidate and keys",()=>{must(packet.phaseA.items.length===16&&packet.phaseA.items.every(x=>Object.keys(x).sort().join("|")==="examples|hanzi|referenceId|senseId"&&x.examples.every(e=>Object.keys(e).sort().join("|")==="exampleId|hanzi")),"phase A leak")}],
 ["phase B context and links",()=>must(packet.phaseB.items.length===16&&packet.phaseB.items.reduce((n,r)=>n+r.examples.length,0)===17,"links")],
 ["empty response",()=>{const r=checkGlossResponse(packet.template,packet);must(r.recordState==="EMPTY"&&r.phaseAPending===16&&r.phaseBPending===16&&r.migration==="BLOCKED","empty")}],
 ["phase A only",()=>{const r=checkGlossResponse(mut(x=>fillA(x.records[0])),packet);must(r.phaseARecorded===1&&r.phaseBRecorded===0&&r.recordState==="PARTIAL","partial")}],
 ["needs fix and uncertainty",()=>{const r=checkGlossResponse(mut(x=>{fillA(x.records[0]);fillB(x.records[0],"needs-fix");fillA(x.records[1]);fillB(x.records[1],"uncertain")}),packet);must(r.needsFix.length===1&&r.uncertain.length===1&&r.phaseBRecorded===2,"verdicts")}],
 ["complete never approves",()=>{const r=checkGlossResponse(mut(x=>x.records.forEach(y=>{fillA(y);fillB(y)})),packet);must(r.recordState==="RECORDS_COMPLETE"&&r.phaseARecorded===16&&r.phaseBRecorded===16&&r.approval==="NOT IMPORTED / NOT APPROVED"&&!r.independenceVerified&&!r.evidenceVerified&&!r.phaseOrderVerified&&r.rights==="pending","boundary");must(!JSON.stringify(r).includes("Synthetic"),"private notes leak")}],
 ["stale revision",()=>reject(()=>checkGlossResponse(mut(x=>x.revision="0".repeat(64)),packet))],
 ["missing record",()=>reject(()=>checkGlossResponse(mut(x=>x.records.pop()),packet))],
 ["reordered records",()=>reject(()=>checkGlossResponse(mut(x=>x.records.reverse()),packet))],
 ["duplicate identity",()=>reject(()=>checkGlossResponse(mut(x=>x.records[1].senseId=x.records[0].senseId),packet))],
 ["extra field",()=>reject(()=>checkGlossResponse(mut(x=>x.approved=true),packet))],
 ["B without A",()=>reject(()=>checkGlossResponse(mut(x=>fillB(x.records[0])),packet))],
 ["A missing evidence",()=>reject(()=>checkGlossResponse(mut(x=>{fillA(x.records[0]);x.records[0].phaseA.evidence=[]}),packet))],
 ["pending B with evidence",()=>reject(()=>checkGlossResponse(mut(x=>x.records[0].phaseB.evidence=["Synthetic"]),packet))],
 ["B missing evidence",()=>reject(()=>checkGlossResponse(mut(x=>{fillA(x.records[0]);fillB(x.records[0]);x.records[0].phaseB.evidence=[]}),packet))],
 ["bad verdict",()=>reject(()=>checkGlossResponse(mut(x=>{fillA(x.records[0]);fillB(x.records[0],"approved")}),packet))],
 ["control character",()=>reject(()=>checkGlossResponse(mut(x=>{fillA(x.records[0]);x.records[0].phaseA.noteVi="bad\nnote"}),packet))],
 ["duplicate evidence",()=>reject(()=>checkGlossResponse(mut(x=>{fillA(x.records[0]);x.records[0].phaseA.evidence=["a","a"]}),packet))],
 ["synthetic match returns IDs not source strings",()=>{const r=findExactGlossMatches(data,rows);must(r.matches===2&&r.matchedSenseIds.map(x=>x.senseId).join("|")==="46:2|277:1"&&!JSON.stringify(r).includes(data.rows[0].senses[1].glossVi),"matches")}],
 ["reject missing reference",()=>reject(()=>findExactGlossMatches(data,[]))],
 ["reject changed reference identity",()=>reject(()=>findExactGlossMatches(data,rows.map((r,i)=>i===45?[r[0],"错",...r.slice(2)]:r)))]
 ];
}
const {packet,data}=loadGlossReview();
for(const [name,run] of reviewCases(packet,data,syntheticRows(data)))test(name,run);
