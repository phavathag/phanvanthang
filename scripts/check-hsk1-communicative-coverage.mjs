// Read-only editorial coverage integrity; not content approval.
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
const PINS=[{"path":"content/foundation.json","gitBlob":"d73c52f43da26d5cf320cf1a330d7c2ad2f83770e34fddc428d3e878f7922529"},{"path":"architecture-preview/src/main.tsx","gitBlob":"07005c9b53a5422e20eb1dad6b60b8c8cf3ea7e385cde48dd94bb9cb5062a0c4"},{"path":"docs/HSK1_ENTRY_COMMUNICATIVE_TASK_MAP.md","gitBlob":"a8600ce20bee1a8ea7bb51fbe2561ea97864655568696915c235f855fe61ed40"},{"path":"docs/HSK1_DRAFT_BATCH_01.md","gitBlob":"20413cda93c57aab7f439143b676c18bf56eedae5371224d400a0d94cfe27258"},{"path":"docs/HSK1_DRAFT_BATCH_02.md","gitBlob":"2bfa79217c70ffc7451d8c58afbe59166671bbafd34f5e183df9555be1f1febd"},{"path":"docs/HSK1_PILOT_TASK_MAP.json","gitBlob":"21d85d8d722dac6080811d5f8dd528912249927a17eaad02f1a5b837455bc6ac"},{"path":"docs/HSK1_LISTENING_PILOT_01.json","gitBlob":"5fe12fff3a1313e8ed3185868f4f9bd80c55f9d2237c9a1b929505456166fabb"},{"path":"docs/HSK1_LISTENING_PILOT_02.json","gitBlob":"8bcb184ef67bd09d673a826a62153facb91287aec6b4cf97e75c2804d1a46385"},{"path":"docs/HSK1_LISTENING_PILOT_03.json","gitBlob":"6a0fe1f4d90b7fe8faabbacd837cb35323c35c2a0e1f3b6d3c058371d9964d75"},{"path":"docs/HSK1_LISTENING_PILOT_04.json","gitBlob":"1988f5bbaba102e9332be0d66f827e6908df214609cebd9028be6f5136cb7333"},{"path":"docs/HSK1_READING_PILOT_01.json","gitBlob":"65a680f41b99ff9dd4243e65b1092cc55abb129a06b0d12ecd51ffb0fe620173"},{"path":"docs/HSK1_READING_PILOT_02.json","gitBlob":"8da94e84366a3f3b879fbb3e7648f0ea0ef07a78e4136b75ba74bf940713c468"},{"path":"docs/HSK1_READING_PILOT_03.json","gitBlob":"4fad866af7227723d50c005e4445a77f0029e094bfcb20d32934da67ecde09be"},{"path":"docs/HSK1_TASK_BRIDGE_02.json","gitBlob":"0884de7676d641caef3a4c529312bed9c8283570c46906a714899d56bf825253"},{"path":"docs/HSK1_TASK_BRIDGE_02_REVISION4.json","gitBlob":"ff7736292cd771904360eb19b5e16e7409b37b153bfe319ac8c0e75db085ef6a"},{"path":"docs/HSK1_TASK_BRIDGE_03.json","gitBlob":"4101b0cf2fe1de785103f975a53886028dffc627d506a34662fcf2b88f28fed5"},{"path":"docs/HSK1_TASK_BRIDGE_04.json","gitBlob":"cafabafe3edacecad6b5358547ae01026ee3369e8536e1840a720655d6aa31a6"},{"path":"docs/HSK1_TASK_BRIDGE_05.json","gitBlob":"49e141b487cbc11feb6d903bce27f778e44c05fa05f91989179e2e3509e986ef"},{"path":"docs/HSK1_GRAMMAR_PRODUCTION.json","gitBlob":"c3a9efd5355a99e021e7a621e876e6f138f91a2ebe16fc841cc22e2e4d2e2194"},{"path":"docs/HSK1_GUIDED_GRAMMAR_01.json","gitBlob":"77613ac5465ab0b97c13577f03cafdf09383e4aa10a43acf42aa47ace200e919"}];
const SYLLABUS={"sha256":"d8b6646599bc9a0c9616a4cb06d4b37461f8792f70a3171016d00fcd8eda09ad","pages":[5,6,7,8],"abilitySha256":"2f9ecd7d0b9c08248be3ed624d267bd94e131d61c44d9cbdcec01739505b6427","abilityPage":1};
const COUNTS={"P":41,"S":14,"G":4};
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
function need(ok,m){if(!ok)throw Error(m)}
function check(d,files){
 const map=JSON.parse(files["docs/HSK1_PILOT_TASK_MAP.json"]),catalog=JSON.parse(files["content/foundation.json"]);
 need(d.format==="pvt-hsk1-communicative-coverage-v1"&&d.status==="editorial-audit-not-approved"&&d.approved===false&&d.scorePolicy==="none","audit boundary");
 need(eq(d.sourcePins,PINS)&&d.baselineCommit==="5e6adb42d2310af00c029f3c935c6b1e21dae7387303c5943482800936d7dbc6"&&eq(d.syllabus,SYLLABUS),"pins");
 need(d.records.length===59&&d.groups.length===15,"roster");
 const c={P:0,S:0,G:0},ids=new Set(),used=new Set();
 for(const [i,g] of map.groups.entries()){
  const h=d.groups[i],rs=d.records.filter(r=>r.group===g.id);
  need(h.id===g.id&&h.titleVi===g.titleVi&&h.entryDesign===g.entryDesign&&eq(h.pdfPages,g.pdfPages)&&h.bulletCount===g.bulletCount&&rs.length===g.bulletCount,"group");
  need(h.pilotFocus===map.entries.filter(e=>e.group===g.id&&e.slot!==null&&e.relation==="focus").length&&h.pilotSupport===map.entries.filter(e=>e.group===g.id&&e.slot!==null&&e.relation==="support").length,"pilot map");
  for(const x of ["P","S","G"])need(h[x]===rs.filter(r=>r.level===x).length,"group totals");
  for(const [j,r] of rs.entries()){
   need(r.id==="T"+String(g.id).padStart(2,"0")+"."+(j+1)&&r.ordinal===j+1&&!ids.has(r.id)&&Object.hasOwn(c,r.level)&&typeof r.targetVi==="string"&&r.targetVi.trim()&&typeof r.remainingVi==="string"&&r.remainingVi.trim(),"record");
   ids.add(r.id);c[r.level]++;
   need(Array.isArray(r.evidence)&&(r.level==="G"?r.evidence.length===0:r.evidence.length>0)&&new Set(r.evidence).size===r.evidence.length,"evidence count");
   for(const k of r.evidence){need(Object.hasOwn(d.evidence,k),"missing evidence");used.add(k)}
  }
 }
 need(ids.size===59&&eq(c,COUNTS)&&eq(d.counts,c)&&used.size===Object.keys(d.evidence).length,"totals");
 function hasId(x,id){if(!x||typeof x!=="object")return false;return x.id===id||x.activityId===id||Object.values(x).some(v=>hasId(v,id))}
 for(const [k,e] of Object.entries(d.evidence)){
  need(PINS.some(p=>p.path===e.path)&&typeof e.id==="string"&&e.id&&typeof e.layer==="string"&&e.layer,"evidence source");
  if(/^S\d\d$|^DEMO-/.test(k)){const m=map.entries.find(x=>k.startsWith("S")?x.slot===Number(k.slice(1)):x.slot===null&&x.part===k.slice(5));need(m&&e.id===m.id&&e.part===m.part&&e.primaryGroup===m.group&&e.relation===m.relation,"pilot evidence")}
  if(e.path.endsWith(".json"))need(hasId(JSON.parse(files[e.path]),e.id),"source ID");
  else need(files[e.path].includes(e.id),"source heading");
 }
 need(catalog.lessons.length===6&&catalog.lessons.reduce((n,l)=>n+l.words.length,0)===36&&catalog.lessons.reduce((n,l)=>n+l.questions.length,0)===36,"catalog");
 need(files["architecture-preview/src/main.tsx"].includes("import rawCatalog from '../../content/foundation.json';"),"DEV import");
 need(d.groups.reduce((n,g)=>n+g.pilotFocus,0)===19&&d.groups.reduce((n,g)=>n+g.pilotSupport,0)===21,"pilot totals");
 return {groups:15,objectives:59,...c,groupsWithPartial:d.groups.filter(g=>g.P>0).length,evidenceKeys:used.size,approved:false};
}
function selfTest(d,files){
 const out=check(d,files);let negative=0;
 for(const mut of [x=>x.approved=true,x=>x.scorePolicy="points",x=>x.records.pop(),x=>x.records[0].id="T01.2",x=>x.records[0].evidence=[],x=>x.records[0].evidence=["UNKNOWN"],x=>x.records[0].level="G",x=>x.groups[0].bulletCount=3,x=>x.groups[0].pilotFocus++,x=>x.sourcePins.pop(),x=>x.evidence.S26.id="wrong",x=>x.counts.P++]){
  const m=JSON.parse(JSON.stringify(d));mut(m);let rejected=false;try{check(m,files)}catch{rejected=true}need(rejected,"negative accepted");negative++;
 }
 return {...out,negativeControls:negative};
}

function load(p){return readFileSync(new URL("../"+p,import.meta.url))}
try{
 need(process.argv.slice(2).length===1&&process.argv[2]==="--self-test","usage");
 const files=Object.fromEntries(PINS.map(p=>{const b=load(p.path);need(createHash("sha256").update("blob "+b.length+"\0").update(b).digest("hex")===p.gitBlob,"stale audit pin");return [p.path,b.toString("utf8")]}));
 const d=JSON.parse(load("docs/HSK1_COMMUNICATIVE_COVERAGE.json").toString("utf8"));
 process.stdout.write(JSON.stringify(selfTest(d,files),null,2)+"\n");
}catch(e){console.error("FAIL: coverage map integrity; no approval.");process.exitCode=2}
