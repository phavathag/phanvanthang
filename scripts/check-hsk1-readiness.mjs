// Read-only blocked-state checkpoint. Never imports, approves, scores or deploys.
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
function auditReadiness(data,pins,catalog){
 const req=(ok,m)=>{if(!ok)throw Error("HSK1 readiness: "+m)},eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b),exact=(o,keys)=>o&&typeof o==="object"&&!Array.isArray(o)&&Object.keys(o).sort().join("|")===keys.split("|").sort().join("|");
 const [review,provenance,migration,format,listening,r24,r3,r1]=data,approval="NOT IMPORTED / NOT APPROVED";
 const pending=(g,keys)=>exact(g,keys)&&Object.values(g).every(x=>x==="pending");
 const masterGates="semanticReview|pinyinReview|visualReview|accessibility|fullSample|rights|audioReview|deviceQA|timing|owner";
 req(pins.length===8&&new Set(pins.map(p=>p.path)).size===8&&pins.every(p=>exact(p,"path|gitBlob")&&/^[a-f0-9]{64}$/.test(p.gitBlob)),"pins");
 req(review.format==="pvt-hsk1-draft-review-v1"&&review.status==="draft"&&review.approval===approval&&review.scope==="editorial-qa-only"&&pending(review.gates,masterGates),"review boundary");
 req(provenance.format==="pvt-hsk1-source-provenance-v1"&&provenance.status==="draft-not-approved"&&provenance.approval===approval&&pending(provenance.gates,"syllabusProvenance|rights|independentReview|audio|deviceQA|owner"),"provenance boundary");
 req(provenance.publicSyllabus.publicByteIdentity==="NOT_VERIFIED"&&provenance.publicSyllabus.numberedDefinitionsVerified===0,"official evidence status");
 req(provenance.files.length===8&&new Set(provenance.files.map(f=>f.id)).size===8&&provenance.files.every(f=>f.distribution==="hold-raw-source"&&["permission-unconfirmed","provenance-unconfirmed","CC-BY-SA-4.0"].includes(f.rights)),"raw source hold");
 const archive=provenance.files.find(f=>f.id==="sample-archive"),b=review.sourceBlocker;
 req(archive&&archive.name==="HSK3.0.zip"&&b.archive===archive.name&&b.expectedBytes===archive.bytes&&Number.isSafeInteger(b.lastObservedBytes)&&b.lastObservedBytes>0&&b.lastObservedBytes<b.expectedBytes&&b.lastObservation==="2026-12-04"&&b.recheckedThisReview===false&&b.status==="BLOCKED","archive blocker");
 req(review.sourcePins.length===9&&[1,3,5,6,7].every(i=>review.sourcePins.some(p=>p.path===pins[i].path&&p.gitBlob===pins[i].gitBlob)),"source links");
 const ap=review.audioPlan;
 req(eq(ap,{status:"script-queue-only",voiceMode:"local-mandarin-only",renderedAudio:false,remoteFallbackAllowed:false,playbackCount:null,timingVerified:false,deviceVerified:false,acceptedListeningItems:0}),"audio acceptance");
 req(migration.format==="pvt-hsk1-migration-rehearsal-v1"&&migration.integrity==="PASS"&&migration.migrationStatus==="BLOCKED"&&migration.sourceCheck==="NOT_RUN"&&migration.projectBytesMatch==="NOT_VERIFIED"&&migration.mode==="IN_MEMORY_ONLY"&&migration.approval===approval,"migration boundary");
 req(eq(migration.ledgerResets.map(x=>[x.key,x.total,x.pendingAfter]),[["gapLedger",49,49],["productionLedger",31,31],["vocabLedger",31,31]])&&migration.ledgerResets.every(x=>x.previousNonPending===0&&x.previousEvidenceEntries===0),"rehearsal reset");
 const hsk1=format.levels.filter(x=>x.level==="1");
 req(format.format==="pvt-hsk3-exam-format-snapshot-v1"&&format.status==="DRAFT / NOT APPROVED"&&format.sourceScope==="indexed-official-website-tables-not-sample-verified"&&hsk1.length===1&&eq(hsk1[0].main,{listening:20,reading:20})&&hsk1[0].maximum===200&&hsk1[0].minutes===35&&hsk1[0].oral===null,"format snapshot");
 req(listening.format==="pvt-hsk1-listening-composed-qa-v1"&&listening.status==="qa-only-not-applied-to-source"&&listening.scope==="operator-only-listening-review"&&listening.approval===approval&&pending(listening.gates,masterGates)&&eq(listening.audioPolicy,{status:"script-only",renderedAudio:false,localVoiceVerified:false,remoteFallbackAllowed:false,playbackCount:null,timingVerified:false}),"listening boundary");
 req(listening.diagnostic.integration==="BLOCKED"&&listening.diagnostic.recognition==="NOT RUN"&&listening.diagnostic.scoredItems===20&&listening.diagnostic.demos===4&&listening.diagnostic.spokenSegments===36,"listening status");
 for(const d of [r24,r3,r1])req(d.status==="draft"&&d.approval===approval&&d.sourceEvidence.fullSampleVerified===false&&d.sourceEvidence.rawSourceIdentityVerified===false&&pending(d.gates,d===r1?"languageReview|pinyinReview|visualReview|accessibility|fullSample|rights|owner":"languageReview|pinyinReview|fullSample|rights|owner"),"reading boundary");
 req(r3.priorPilotBlob===pins[5].gitBlob&&r1.priorPilotBlob===pins[5].gitBlob&&r1.r3Blob===pins[6].gitBlob&&[r24,r3,r1].every(x=>x.snapshotBlob===pins[3].gitBlob),"reading provenance");
 req(eq(listening.parts.map(p=>p.part),[1,2,3,4])&&eq(r24.parts.map(p=>p.part),[2,4])&&r1.part.part===1&&r3.part.part===3,"parts");
 const sections=[...listening.parts,r1.part,r24.parts[0],r3.part,r24.parts[1]],ids=new Set(),slots=[];let demos=0;
 for(const [n,p] of sections.entries()){
  req(p.items.length===5&&Boolean(p.example)===(n!==7),"item count");
  for(const i of [...(p.example?[p.example]:[]),...p.items]){
   req(typeof i.id==="string"&&/^pvt-hsk1-(listening|reading)-pilot0[1-4]-[lr][1-4]-(?:example|\d{2})$/.test(i.id)&&!ids.has(i.id),"item ID");
   ids.add(i.id);
   if(n<4)req(i.audio===null,"audio field");
   if(i===p.example){req(i.slot==null,"demo slot");demos++;}else slots.push(i.slot);
  }
 }
 req(ids.size===47&&demos===7&&eq(slots,Array.from({length:40},(_,i)=>i+1)),"coverage");
 req(Array.isArray(catalog.lessons)&&catalog.lessons.length>0,"catalog");
 let strings=0;
 function walk(x){
  if(typeof x==="string"){strings++;req(!ids.has(x)&&!/^pvt-hsk1-(listening|reading)-pilot0[1-4]-[lr][1-4]-/.test(x),"draft ID in catalog");}
  else if(Array.isArray(x))x.forEach(walk);
  else if(x&&typeof x==="object")Object.entries(x).forEach(([k,v])=>{walk(k);walk(v);});
 }
 walk(catalog);
 // The report is a blocked-state checkpoint, not an approval workflow.
 const tasks=[
 ["semanticReview","Independent review of final prompts, options, context and feedback; resolve L3 forced-key and quantity risks."],
 ["pinyinReview","Independent contextual pronunciation and lexical review; no inference from normalization alone."],
 ["visualReview","Blind human recognition of all active pictures at target sizes; record ambiguous responses."],
 ["accessibility","Nonvisual equivalent design and real assistive-technology review; neutral labels are not equivalence."],
 ["fullSample","Recover exact official ZIP and verify bytes/hash and complete HSK1 sample structure."],
 ["rights","Document source, image, text and voice permissions; keep raw source distribution on hold."],
 ["audioReview","Verify actual local Mandarin voice or licensed audio, pronunciation and playback; zero accepted items."],
 ["deviceQA","Run pinned desktop/device QA and actual offline/native Safari/AT checks; do not infer from Playwright."],
 ["timing","Measure actual spoken pacing, pauses, replay count and section timing against verified sample."],
 ["owner","Owner reviews exact evidence and explicitly approves any later import/release in a separate workflow."]
 ];
 return {format:"pvt-hsk1-readiness-audit-v1",integrity:"PASS",mode:"READ_ONLY_BLOCKED_CHECKPOINT",approval,releaseReadiness:"BLOCKED",exam:{formatSnapshot:"DRAFT / NOT APPROVED",scoredSlots:40,demos,items:ids.size,parts:8,maximumFromSnapshot:200,minutesFromSnapshot:35,scoringEnabled:false},archive:{status:b.status,expectedBytes:b.expectedBytes,lastObservedBytes:b.lastObservedBytes,lastObservation:b.lastObservation,missingBytes:b.expectedBytes-b.lastObservedBytes,rechecked:false},audio:{renderedAudio:false,acceptedListeningItems:0,spokenSegments:36,timingVerified:false},migration:{status:"BLOCKED",mode:migration.mode,pendingRehearsalRecords:migration.ledgerResets.reduce((n,x)=>n+x.pendingAfter,0)},catalogIsolation:{scope:"content/foundation.json exact draft ID and namespace scan",lessons:catalog.lessons.length,stringsChecked:strings,draftIdHits:0},gates:tasks.map(([id,nextAction])=>({id,status:review.gates[id],nextAction})),nativeDeviceEvidence:"NOT ESTABLISHED BY THIS AUDIT",officialSourceVerification:"NOT RUN",sourcePins:pins};
}
function controls(data,pins,catalog,report){
 const clone=x=>JSON.parse(JSON.stringify(x));let rejected=0;
 const edits=[
 d=>d[0].approval="APPROVED",d=>d[0].gates.owner="pass",d=>delete d[0].gates.rights,
 d=>d[0].sourceBlocker.status="READY",d=>d[0].sourceBlocker.lastObservedBytes=d[0].sourceBlocker.expectedBytes,
 d=>d[0].sourceBlocker.recheckedThisReview=true,d=>d[0].audioPlan.acceptedListeningItems=1,
 d=>d[0].audioPlan.remoteFallbackAllowed=true,d=>d[1].publicSyllabus.publicByteIdentity="VERIFIED",
 d=>d[1].files[0].distribution="publish",d=>d[1].gates.rights="pass",
 d=>d[2].migrationStatus="READY",d=>d[2].ledgerResets[0].pendingAfter=0,
 d=>d[3].status="APPROVED",d=>d[3].levels[0].main.listening=15,
 d=>d[4].gates.audioReview="pass",d=>d[4].parts[0].items[0].audio="fake.mp3",
 d=>d[4].diagnostic.recognition="PASS",d=>d[5].sourceEvidence.fullSampleVerified=true,
 d=>d[6].priorPilotBlob="bad",d=>d[7].part.items[0].id=d[7].part.example.id,
 d=>d[7].part.items[0].slot=99
 ];
 const reject=fn=>{let failed=false;try{fn()}catch{failed=true}if(!failed)throw Error("control accepted "+rejected);rejected++;};
 for(const edit of edits){const d=clone(data);edit(d);reject(()=>auditReadiness(d,pins,catalog));}
 for(const value of [data[4].parts[0].items[0].id,"pvt-hsk1-reading-pilot04-r4-99"]){const c=clone(catalog);c.injected=value;reject(()=>auditReadiness(data,pins,c));}
 const c=clone(catalog);c.injected={[data[4].parts[0].example.id]:"x"};reject(()=>auditReadiness(data,pins,c));
 const copy=clone(data);const other=auditReadiness(copy,pins,clone(catalog));
 if(JSON.stringify(other)!==JSON.stringify(report))throw Error("nondeterminism");
 return rejected;
}
const PINS=[{"path":"docs/HSK1_DRAFT_REVIEW_MANIFEST.json","gitBlob":"f93913c4e9c722e0b7a0e7c07a471ee332a2247a1cbf8703933a1f092e01a23d"},{"path":"docs/HSK1_SOURCE_PROVENANCE.json","gitBlob":"015ca86385f65a060ad2ac0ea5e17e5e1b0dd99e4e6e6f6bc050b5eedb16ba85"},{"path":"docs/HSK1_VOCAB_MIGRATION_REHEARSAL.json","gitBlob":"814639e27d67023df99aa0be019bf78080d67ad1f8842cbff0204a73707de549"},{"path":"docs/HSK3_EXAM_FORMAT_SNAPSHOT.json","gitBlob":"91944886f6e90781a3f3e4160fd86899385dcba14e83715b9fa7e8c27bf66774"},{"path":"docs/HSK1_LISTENING_COMPOSED_QA.json","gitBlob":"66b561c53b0269e61bb0e42d7e07b087601c44d20e1fd62b0aa0bbf28ba5cbf2"},{"path":"docs/HSK1_READING_PILOT_01.json","gitBlob":"65a680f41b99ff9dd4243e65b1092cc55abb129a06b0d12ecd51ffb0fe620173"},{"path":"docs/HSK1_READING_PILOT_02.json","gitBlob":"8da94e84366a3f3b879fbb3e7648f0ea0ef07a78e4136b75ba74bf940713c468"},{"path":"docs/HSK1_READING_PILOT_03.json","gitBlob":"4fad866af7227723d50c005e4445a77f0029e094bfcb20d32934da67ecde09be"}];
function read(p){const b=readFileSync(new URL('../'+p.path,import.meta.url));if(p.gitBlob&&createHash('sha256').update('blob '+b.length+'\0').update(b).digest('hex')!==p.gitBlob)throw Error('pin mismatch: '+p.path);return JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(b));}
try{const args=process.argv.slice(2);if(args.length!==1||!['--self-test','--report','--require-ready'].includes(args[0]))throw Error('usage: --self-test, --report or --require-ready');const data=PINS.map(read),catalog=read({path:'content/foundation.json'}),report=auditReadiness(data,PINS,catalog);console.log(JSON.stringify(args[0]==='--self-test'?{...report,negativeControls:controls(data,PINS,catalog,report)}:report,null,2));if(args[0]==='--require-ready')process.exitCode=1;}catch(e){console.error('FAIL: '+e.message+'; no approval.');process.exitCode=2;}
