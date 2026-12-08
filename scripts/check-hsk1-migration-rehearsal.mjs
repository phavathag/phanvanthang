// Read-only candidate rehearsal. No migration, publication or learner data access.
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
import {validateVisualAudit,buildImpact} from './check-hsk1-visual-audit.mjs';
import {validateFullVisual} from './check-hsk1-full-visual-review.mjs';
import {validateGapDraft} from './check-hsk1-grammar-gap-draft.mjs';
import {validateSecondDraft} from './check-hsk1-grammar-gap-batch02.mjs';
import {validateReviewLedger} from './check-hsk1-grammar-review.mjs';
import {validateProductionDraft,validateProductionReview} from './check-hsk1-grammar-production.mjs';

export function readBundle(read){const files={legacy:"docs/HSK1_VOCAB_CROSSWALK.json",visual:"docs/HSK1_VOCAB_VISUAL_AUDIT.json",full:"docs/HSK1_VOCAB_FULL_VISUAL_REVIEW.json",batch01:"docs/HSK1_GRAMMAR_GAP_BATCH_01.json",batch02:"docs/HSK1_GRAMMAR_GAP_BATCH_02.json",production:"docs/HSK1_GRAMMAR_PRODUCTION.json",reverse:"docs/HSK1_GRAMMAR_REVERSE.json",catalog:"content/foundation.json",gapLedger:"docs/HSK1_GRAMMAR_GAP.review.json",productionLedger:"docs/HSK1_GRAMMAR_PRODUCTION.review.json",vocabDoc:"docs/HSK1_DRAFT_BATCH_02.md",vocabLedger:"docs/HSK1_DRAFT_BATCH_02.review.json"};const out={};for(const [k,p] of Object.entries(files)){const s=read(p);out[k]=k==="vocabDoc"?s:JSON.parse(s);if(k==="catalog")out.catalogText=s;}return out}

function canonicalJson(value){if(value===null||typeof value!=="object")return JSON.stringify(value);if(Array.isArray(value))return "["+value.map(canonicalJson).join(",")+"]";return "{"+Object.keys(value).sort().map(k=>JSON.stringify(k)+":"+canonicalJson(value[k])).join(",")+"}"}

function requireCheck(ok){if(!ok)throw Error("Invalid or stale migration rehearsal")}

function clone(x){return JSON.parse(JSON.stringify(x))}

function equal(a,b){return canonicalJson(a)===canonicalJson(b)}

function revisionFor(b1,b2,reverse,crosswalk,catalog,hash){
 const inputs={batch01:b1,batch02:b2,reverse,crosswalk,catalog},pins={};
 for(const k of Object.keys(inputs))pins[k]=hash(canonicalJson(inputs[k]));
 return {pins,revision:hash(canonicalJson(pins))};
}

function practiceRevision(draft,hash){const pins={parentRevision:draft.parentRevision,draftSha256:hash(canonicalJson(draft))};return {pins,revision:hash(canonicalJson(pins))}}

function assertBoundLedger(ledger,header,key,counts){
 requireCheck(ledger.releaseState==="draft-not-approved"||ledger.status==="draft-not-approved"||ledger.release_state==="draft-not-approved");
 for(const [k,v] of Object.entries(header))requireCheck(equal(ledger[k],v));
 requireCheck(Array.isArray(ledger[key])&&ledger[key].length===counts[0]&&Array.isArray(ledger.gates)&&ledger.gates.length===counts[1]);
 const rows=[...ledger[key],...ledger.gates];
 requireCheck(new Set(rows.map(r=>r.id)).size===rows.length);
 for(const r of rows){
  requireCheck(typeof r.id==="string"&&["pending","needs-fix","recorded"].includes(r.status)&&Array.isArray(r.evidence));
  if(r.status==="pending")requireCheck(r.revision===null&&r.evidence.length===0);
  else requireCheck(r.evidence.length>0&&r.evidence.every(s=>typeof s==="string"&&s.trim().length>0)&&typeof r.revision==="string"&&r.revision===(header.revision??header.draft_sha256));
 }
}

function resetLedger(ledger,key,header){
 const copy=clone(ledger);Object.assign(copy,clone(header));
 for(const r of [...copy[key],...copy.gates])Object.assign(r,{status:"pending",evidence:[],revision:null});
 return copy;
}

function baselineMapping(b,hash){
 const {legacy,visual,full}=b;
 requireCheck(legacy.format==="pvt-hsk1-crosswalk-v1"&&legacy.status==="text-crosswalk-not-approved"&&legacy.source.count===300&&visual.status==="public-visual-candidate-not-approved"&&visual.visualMapping==="identity"&&visual.source.projectBytesMatch==="NOT_VERIFIED"&&full.status==="public-visual-review-not-approved"&&full.source.projectBytesMatch==="NOT_VERIFIED");
 requireCheck(hash(JSON.stringify(legacy))===visual.legacySnapshotSha256&&hash(JSON.stringify(visual))===full.source.visualAuditSha256&&legacy.source.referenceProjectionSha256===visual.referenceProjectionSha256&&visual.referenceProjectionSha256===full.source.referenceProjectionSha256);
 requireCheck(Array.isArray(legacy.exceptions)&&legacy.exceptions.length===35&&equal(visual.numberCorrections,legacy.exceptions.map(([a,b])=>[a,b,a])));
 const map=Array.from({length:300},(_,i)=>i+1),seen=new Set();
 for(const [id,n] of legacy.exceptions){requireCheck(Number.isInteger(id)&&id>=1&&id<=300&&Number.isInteger(n)&&n>=1&&n<=300&&id!==n&&!seen.has(id));seen.add(id);map[id-1]=n}
 requireCheck(new Set(map).size===300);
 requireCheck(equal(full.secondaryLevels,visual.secondaryLevels)&&equal(full.posBlanks,[14,24,120,147,227,300])&&equal(full.posDifferences,[44,46,55])&&equal(full.pinyinDifferences,[218])&&equal(full.numberedSenses,[10,33,78,82,111,218]));
 return map;
}

function tokenPlan(draft,key,map){
 const practice=key==="production",groupKey=practice?"tasks":"units",sampleKey=practice?"samples":"examples";
 requireCheck(draft.status==="draft-not-approved"&&Array.isArray(draft[groupKey])&&draft[groupKey].length===(key==="batch01"?5:key==="batch02"?4:9));
 const changes=[],ids=new Set(),affected=new Set();let tokens=0,samples=0,exceptions=0;
 draft[groupKey].forEach((g,i)=>{
  requireCheck(Array.isArray(g[sampleKey])&&g[sampleKey].length===2);
  g[sampleKey].forEach((e,j)=>{
   requireCheck(typeof e.id==="string"&&!ids.has(e.id)&&Array.isArray(e.tokens)&&e.tokens.length>0);ids.add(e.id);samples++;
   e.tokens.forEach((t,k)=>{
    tokens++;
    if(t.grammarOnly===true){requireCheck(t.hanzi==="杯"&&t.referenceId===null&&t.officialNumber===null);exceptions++;return}
    requireCheck(t.grammarOnly===false&&Number.isInteger(t.referenceId)&&t.referenceId>=1&&t.referenceId<=300&&t.officialNumber===map[t.referenceId-1]);
    if(t.officialNumber!==t.referenceId){changes.push({path:[groupKey,i,sampleKey,j,"tokens",k,"officialNumber"],sampleId:e.id,referenceId:t.referenceId,from:t.officialNumber,to:t.referenceId});affected.add(e.id)}
   });
  });
 });
 const expected={batch01:[49,10,6,2],batch02:[27,8,2,0],production:[70,18,9,2]}[key];
 requireCheck(equal([tokens,samples,changes.length,exceptions],expected));
 return {key,tokens,samples,affectedSamples:affected.size,grammarOnly:exceptions,changes};
}

function atPath(obj,path){let a=obj;for(const k of path)a=a[k];return a}

function replaceAt(obj,path,expected,value){
 const parent=atPath(obj,path.slice(0,-1)),key=path[path.length-1];requireCheck(parent[key]===expected);parent[key]=value;
}

export function assertDraftDelta(before,after,plan,parentChange=null){
 const undo=clone(after);
 for(const change of plan.changes)replaceAt(undo,change.path,change.to,change.from);
 if(parentChange!==null)replaceAt(undo,["parentRevision"],parentChange.to,parentChange.from);
 requireCheck(equal(before,undo));
 return true;
}

function makeDraftCandidate(before,plan,parentChange=null){
 const after=clone(before);
 for(const change of plan.changes)replaceAt(after,change.path,change.from,change.to);
 if(parentChange!==null)replaceAt(after,["parentRevision"],parentChange.from,parentChange.to);
 assertDraftDelta(before,after,plan,parentChange);
 return after;
}

function vocabDocCandidate(doc,map){
 const start=doc.indexOf("## 5. Crosswalk theo đề cương"),end=doc.indexOf("## 6.",start);
 requireCheck(start>=0&&end>start);
 const section=doc.slice(start,end),rows=[...section.matchAll(/^\| ([^\n|]+) \| (\d+) \| (\d+) \| (\d+) \/ (\d+) \|/gm)];
 requireCheck(rows.length===12&&new Set(rows.map(r=>+r[2])).size===12);
 const conflicts=rows.filter(r=>+r[2]!==+r[3]);
 requireCheck(conflicts.length===1&&conflicts[0][1]==="明天"&&+conflicts[0][2]===129&&+conflicts[0][3]===130);
 for(const r of rows){const id=+r[2],n=+r[3];requireCheck(id>=1&&id<=300&&map[id-1]===n&&+r[5]===80+Math.floor((id-1)/40)&&+r[4]===+r[5]-3)}
 const changes=[
 {from:"**明天: reference ID 129 (dòng 132), mục chính thức 130 (trang in 80/PDF 83); mục chính thức 129 là 明年.**",to:"**明天: reference ID 129 (dòng 132); theo ảnh bản HSK công khai, số mục 129 (trang in 80/PDF 83), 明年 số mục 128. Chưa xác minh PDF Project giống bản công khai từng byte.**"},
 {from:"| 明天 | 129 | 130 | 80 / 83 |",to:"| 明天 | 129 | 129 | 80 / 83 |"}
 ];
 let next=doc;
 for(const c of changes){requireCheck(next.indexOf(c.from)>=0&&next.indexOf(c.from)===next.lastIndexOf(c.from));next=next.replace(c.from,()=>c.to)}
 let undo=next;
 for(const c of [...changes].reverse()){requireCheck(undo.indexOf(c.to)>=0&&undo.indexOf(c.to)===undo.lastIndexOf(c.to));undo=undo.replace(c.to,()=>c.from)}
 requireCheck(undo===doc);
 return {text:next,changes};
}

export function buildRehearsal(b,hash){
 const original=canonicalJson(b),map=baselineMapping(b,hash),{legacy,visual,full,batch01,batch02,production,reverse,catalog,gapLedger,productionLedger,vocabDoc,vocabLedger}=b;
 requireCheck(equal(JSON.parse(b.catalogText),catalog)&&vocabLedger.format==="pvt-hsk1-draft-review-v2"&&vocabLedger.batch==="hsk1-draft-batch-02"&&vocabLedger.release_state==="draft-not-approved"&&vocabLedger.draft_sha256===hash(vocabDoc)&&vocabLedger.catalog_sha256===hash(b.catalogText));
 const parentOld=revisionFor(batch01,batch02,reverse,legacy,catalog,hash),practiceOld=practiceRevision(production,hash);
 requireCheck(production.parentRevision===parentOld.revision);
 assertBoundLedger(gapLedger,parentOld,"records",[45,4]);
 assertBoundLedger(productionLedger,practiceOld,"records",[27,4]);
 assertBoundLedger(vocabLedger,{draft_sha256:hash(vocabDoc),catalog_sha256:hash(b.catalogText)},"items",[26,5]);
 const crosswalk={format:"pvt-hsk1-crosswalk-visual-candidate-v2",status:"public-visual-candidate-not-approved",source:{...clone(legacy.source),visualAuditSha256:hash(JSON.stringify(visual)),fullVisualReviewSha256:hash(canonicalJson(full)),projectBytesMatch:"NOT_VERIFIED"},exceptions:[],review:{pinyin:clone(full.pinyinDifferences),posBlank:clone(full.posBlanks),posDifference:clone(full.posDifferences),secondaryLevels:clone(full.secondaryLevels),numberedSenses:clone(full.numberedSenses)}};
 const plans=["batch01","batch02","production"].map(k=>tokenPlan(b[k],k,map));
 requireCheck(plans.reduce((n,p)=>n+p.changes.length,0)===17&&plans.reduce((n,p)=>n+p.affectedSamples,0)===16);
 const next1=makeDraftCandidate(batch01,plans[0]),next2=makeDraftCandidate(batch02,plans[1]);
 const parentNext=revisionFor(next1,next2,reverse,crosswalk,catalog,hash),parentChange={from:parentOld.revision,to:parentNext.revision};
 const nextPractice=makeDraftCandidate(production,plans[2],parentChange),practiceNext=practiceRevision(nextPractice,hash),vocab=vocabDocCandidate(vocabDoc,map);
 requireCheck(parentOld.revision!==parentNext.revision&&practiceOld.revision!==practiceNext.revision&&hash(vocabDoc)!==hash(vocab.text));
 const nextGapLedger=resetLedger(gapLedger,"records",parentNext),nextPracticeLedger=resetLedger(productionLedger,"records",practiceNext),nextVocabLedger=resetLedger(vocabLedger,"items",{draft_sha256:hash(vocab.text)});
 const pairs=[["gapLedger",gapLedger,nextGapLedger,"records"],["productionLedger",productionLedger,nextPracticeLedger,"records"],["vocabLedger",vocabLedger,nextVocabLedger,"items"]];
 const resets=pairs.map(([key,old,next,field])=>{
  const a=[...old[field],...old.gates],c=[...next[field],...next.gates];
  requireCheck(equal(a.map(r=>r.id),c.map(r=>r.id))&&c.every(r=>r.status==="pending"&&r.revision===null&&r.evidence.length===0));
  return {key,records:next[field].length,gates:next.gates.length,total:c.length,previousNonPending:a.filter(r=>r.status!=="pending").length,previousEvidenceEntries:a.reduce((n,r)=>n+r.evidence.length,0),pendingAfter:c.length};
 });
 requireCheck(resets.reduce((n,r)=>n+r.total,0)===111);
 const pins={};for(const k of ["legacy","visual","full","batch01","batch02","production","reverse","catalog","gapLedger","productionLedger","vocabDoc","vocabLedger","catalogText"])pins[k]=hash(typeof b[k]==="string"?b[k]:canonicalJson(b[k]));
 const report={format:"pvt-hsk1-migration-rehearsal-v1",integrity:"PASS",migrationStatus:"BLOCKED",sourceCheck:"NOT_RUN",projectBytesMatch:"NOT_VERIFIED",mode:"IN_MEMORY_ONLY",inputPins:pins,numberCorrections:clone(visual.numberCorrections),candidateCrosswalkSha256:hash(canonicalJson(crosswalk)),tokenPlans:plans,parentRevision:parentChange,practiceRevision:{from:practiceOld.revision,to:practiceNext.revision},vocabDraftSha256:{from:hash(vocabDoc),to:hash(vocab.text)},vocabDocChanges:vocab.changes,ledgerResets:resets,approval:"NOT IMPORTED / NOT APPROVED"};
 requireCheck(original===canonicalJson(b));
 return {report,candidate:{crosswalk,batch01:next1,batch02:next2,production:nextPractice,gapLedger:nextGapLedger,productionLedger:nextPracticeLedger,vocabDoc:vocab.text,vocabLedger:nextVocabLedger}};
}

export function checkSnapshot(snapshot,b,hash){
 const r=buildRehearsal(b,hash);requireCheck(equal(snapshot,r.report));return r;
}

export function validateExistingAndCandidate(b,result,hash){
 const {legacy,visual,full,batch01,batch02,production,reverse,catalog,gapLedger,productionLedger}=b;
 validateVisualAudit(visual,legacy,hash);validateFullVisual(full,visual,hash);
 const impact=buildImpact(visual,legacy,[{path:'docs/HSK1_GRAMMAR_GAP_BATCH_01.json',data:batch01},{path:'docs/HSK1_GRAMMAR_GAP_BATCH_02.json',data:batch02},{path:'docs/HSK1_GRAMMAR_PRODUCTION.json',data:production}],hash);
 for(const [i,p] of result.report.tokenPlans.entries()){
  requireCheck(p.affectedSamples===impact[i].affectedExamples&&p.changes.length===impact[i].affectedTokens);
  requireCheck(equal(p.changes.map(c=>[c.sampleId,c.path[5],c.referenceId,c.from,c.to]),impact[i].affected.flatMap(e=>e.changes.map(c=>[e.id,c.tokenIndex,c.referenceId,c.from,c.to]))));
 }
 validateGapDraft(batch01,reverse,legacy,catalog);validateSecondDraft(batch02,batch01,reverse,legacy,catalog);
 const parent=validateReviewLedger(gapLedger,{batch01,batch02,reverse,crosswalk:legacy,catalog},hash);
 validateProductionDraft(production,{batch01,batch02,reverse,crosswalk:legacy,catalog},gapLedger.revision);
 validateProductionReview(productionLedger,production,parent,hash,canonicalJson);
 const c=result.candidate;
 // Temporary compatibility adapter only: old draft validators expect legacy v1.
 // This adapter is not the candidate crosswalk, not a review pin, and never written.
 const adapter={...clone(legacy),exceptions:[],review:{pinyin:c.crosswalk.review.pinyin,posUnresolved:c.crosswalk.review.posBlank,posDifference:c.crosswalk.review.posDifference,secondaryLevels:c.crosswalk.review.secondaryLevels,numberedSenses:c.crosswalk.review.numberedSenses}};
 validateGapDraft(c.batch01,reverse,adapter,catalog);validateSecondDraft(c.batch02,c.batch01,reverse,adapter,catalog);
 const nextInputs={batch01:c.batch01,batch02:c.batch02,reverse,crosswalk:c.crosswalk,catalog};
 const nextParent=validateReviewLedger(c.gapLedger,nextInputs,hash);
 validateProductionDraft(c.production,nextInputs,c.gapLedger.revision);
 const nextPractice=validateProductionReview(c.productionLedger,c.production,nextParent,hash,canonicalJson);
 requireCheck(nextParent.pending===49&&nextParent.reviewStatus==='BLOCKED'&&nextPractice.pending===31&&nextPractice.reviewStatus==='BLOCKED');
 return true;
}

if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 try{
  const args=process.argv.slice(2);
  if(!(args.length===0||(args.length===1&&args[0]==='--check-isolation')))throw Error('Invalid arguments');
  const read=p=>new TextDecoder('utf-8',{fatal:true}).decode(readFileSync(new URL('../'+p,import.meta.url)));
  const b=readBundle(read),snapshot=JSON.parse(read('docs/HSK1_VOCAB_MIGRATION_REHEARSAL.json'));
  const hash=s=>createHash('sha256').update(s,'utf8').digest('hex');
  const result=checkSnapshot(snapshot,b,hash);
  validateExistingAndCandidate(b,result,hash);
  console.log(JSON.stringify(result.report,null,2));
  if(!args.length)process.exitCode=1;
 }catch{
  console.error('INVALID OR STALE HSK1 MIGRATION REHEARSAL / NOT IMPORTED / NOT APPROVED');
  process.exitCode=2;
 }
}
