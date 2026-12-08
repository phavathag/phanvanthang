// Read-only cumulative HSK1 editorial coverage; not approval or learner assessment.
import {readFileSync,readdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
const BASE=["docs/HSK1_COMMUNICATIVE_COVERAGE.json","2f34d676689ddfe92685170fde843ba23d6a625900010182e3919b5bafc412e6"],LEGACY=[["docs/HSK1_COMMUNICATIVE_COVERAGE_DELTA_CT08_11.json","f079e2a2c5028c5560d12a63d242350eeddddb0df3f614c0d5c425b568880abd"],["docs/HSK1_COMMUNICATIVE_COVERAGE_DELTA_CT12.json","d9a9fedeeca143390fab91b65790d7075208a8a0a07b7dd213e26607324140b2"]];
const pathFor=n=>"docs/HSK1_COMMUNICATIVE_COVERAGE_DELTA_CT"+n+".json";
const need=(ok,m)=>{if(!ok)throw Error(m)},eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b),clone=x=>JSON.parse(JSON.stringify(x));
function pinMap(overlay){need(Array.isArray(overlay.pins)&&overlay.pins.length>0,"pins missing");const m=new Map();for(const p of overlay.pins){need(p&&typeof p.path==="string"&&/^(docs|scripts)\/[A-Za-z0-9_.-]+$/.test(p.path)&&typeof p.gitBlob==="string"&&/^[a-f0-9]{64}$/.test(p.gitBlob)&&!m.has(p.path),"invalid/duplicate pin");m.set(p.path,p.gitBlob)}return m}
function validate(b,old,entries){
 const count=levels=>{const r={P:0,S:0,G:0};for(const v of levels.values()){need(Object.hasOwn(r,v),"invalid level");r[v]++}return r};
 need(b.format==="pvt-hsk1-communicative-coverage-v1"&&b.approved===false&&b.scorePolicy==="none"&&b.records.length===59&&b.groups.length===15,"baseline boundary");
 const by=new Map(b.records.map(r=>[r.id,r])),levels=new Map(b.records.map(r=>[r.id,r.level]));need(by.size===59&&eq(count(levels),{P:41,S:14,G:4})&&eq(b.counts,count(levels)),"baseline counts");
 const residual=()=>b.records.filter(r=>levels.get(r.id)!=="P").map(r=>r.id);
 const seen=new Set();
 function apply(o,allowRetain){for(const r of o.records){need(by.has(r.id)&&!seen.has(r.id)&&levels.get(r.id)===r.from&&r.to==="P"&&["direct","support"].includes(r.evidenceKind)&&(r.from==="P"?allowRetain:r.evidenceKind==="direct"),"transition "+r.id);seen.add(r.id);levels.set(r.id,r.to)}need(eq(count(levels),o.effectiveCounts)&&eq(residual(),o.remainingNonDirect),"effective counts/residual")}
 need(old.length===2&&old[0].format==="pvt-hsk1-communicative-coverage-delta-ct08-11-v1"&&old[1].format==="pvt-hsk1-communicative-coverage-delta-ct12-v1"&&old[0].records.length===16&&old[1].records.length===3,"legacy roster");
 for(let i=0;i<old.length;i++){const o=old[i];need(o.approved===false&&o.scorePolicy==="none"&&eq(o.baselineCounts,b.counts),"legacy boundary");if(i)need(eq(o.priorCounts,count(levels)),"legacy prior");apply(o,true)}
 need(eq(count(levels),{P:52,S:7,G:0})&&seen.size===19,"legacy totals");
 const priorPaths=new Map([BASE,...LEGACY]);let n=13;const changes=[];
 need(entries.length>0,"new overlays missing");
 for(const e of entries){
 const {overlay:o,source:s,path,blob}=e,activity="CT"+n;
 need(path===pathFor(n)&&typeof blob==="string"&&/^[a-f0-9]{64}$/.test(blob),"overlay sequence");
 need(o.format==="pvt-hsk1-coverage-overlay-v2"&&o.status==="editorial-audit-not-imported"&&o.approved===false&&o.scorePolicy==="none"&&o.activity===activity&&/^[a-f0-9]{64}$/.test(o.baseRevision)&&typeof o.scopeVi==="string"&&o.scopeVi.trim(),"overlay boundary");
 need(eq(o.baselineCounts,b.counts)&&eq(o.priorCounts,count(levels)),"prior counts");
 const pins=pinMap(o);for(const [p,h] of priorPaths)need(pins.get(p)===h,"chain pin "+p);
 need(/^docs\/HSK1_TASK_BRIDGE_\d+\.json$/.test(o.sourcePath)&&pins.has(o.sourcePath)&&pins.has(o.sourcePath.replace(/\.json$/,".md")),"source pins");
 const bridge=o.sourcePath.match(/_(\d+)\.json$/)[1];
 need(pins.has("scripts/check-hsk1-task-bridge-"+bridge+".mjs")&&pins.has("scripts/export-hsk1-"+activity.toLowerCase()+"-field-kit.py"),"review/tooling pins");
 need(s&&s.activityId===activity&&s.status==="draft-not-imported"&&s.approved===false&&s.scorePolicy==="none"&&s.format==="pvt-hsk1-task-bridge-"+bridge+"-v1","source boundary");
 need(Array.isArray(o.records)&&o.records.length>0&&eq(s.source.targets,o.records.map(r=>r.id)),"source targets");
 const groups=s.source.taskGroups??[s.source.taskGroup];let refs=0;
 for(const r of o.records){need(by.has(r.id)&&r.activity===activity&&r.from!=="P"&&r.evidenceKind==="direct"&&groups.includes(by.get(r.id).group),"target scope");need(Array.isArray(r.sections)&&r.sections.length>0&&new Set(r.sections).size===r.sections.length&&r.sections.every(k=>Object.hasOwn(s,k)&&Array.isArray(s[k])&&s[k].length>0),"section refs");need(typeof r.addedVi==="string"&&r.addedVi.trim()&&typeof r.remainingVi==="string"&&r.remainingVi.trim(),"limits");refs+=r.sections.length}
 const before=count(levels);apply(o,false);
 if(o.next!==null){need(o.next&&o.next.activity==="CT"+(n+1)&&Array.isArray(o.next.targets)&&o.next.targets.length>0&&new Set(o.next.targets).size===o.next.targets.length&&o.next.targets.every(x=>residual().includes(x))&&typeof o.next.scopeVi==="string"&&o.next.scopeVi.trim(),"next scope")}else need(residual().length===0,"missing next");
 changes.push({activity,records:o.records.length,sectionRefs:refs,before,after:count(levels),pins:pins.size});priorPaths.set(path,blob);n++;
 }
 const groups=b.groups.map(g=>{const m=new Map(b.records.filter(r=>r.group===g.id).map(r=>[r.id,levels.get(r.id)]));need(m.size===g.bulletCount,"group size");return {id:g.id,...count(m)}});
 return {objectives:59,groups:15,legacyEntries:19,overlays:changes,counts:count(levels),remainingNonDirect:residual(),groupCounts:groups};
}
function selfTest(b,old,entries){
 const mutations=[x=>x.overlay.approved=true,x=>x.overlay.status="published",x=>x.overlay.scorePolicy="numeric",x=>x.overlay.pins.pop(),x=>x.overlay.pins[0].gitBlob="0".repeat(64),x=>x.overlay.pins.push(clone(x.overlay.pins[0])),x=>x.overlay.pins[3].path="../outside",x=>x.overlay.records.pop(),x=>x.overlay.records[0].from="G",x=>x.overlay.records[0].evidenceKind="support",x=>x.overlay.records[0].sections=["missing"],x=>x.overlay.records[0].remainingVi="",x=>x.overlay.effectiveCounts.P=59,x=>x.overlay.remainingNonDirect.pop(),x=>x.overlay.next.targets=["T02.3"],x=>x.overlay.records[1]=clone(x.overlay.records[0]),x=>x.source.approved=true,x=>x.source.cards=[],x=>x.source.source.taskGroup=14,x=>x.source.source.targets.pop(),x=>x.path=pathFor(14)];
 let n=0;for(const mutate of mutations){const z=clone(entries);mutate(z[0]);let failed=false;try{validate(b,old,z)}catch{failed=true}need(failed,"mutation accepted "+n);n++}return n;
}
function read(path){const bytes=readFileSync(new URL('../'+path,import.meta.url));return {bytes,blob:createHash('sha256').update('blob '+bytes.length+'\0').update(bytes).digest('hex')}}
function main(){
 const args=process.argv.slice(2);need(args.length===1&&['--report','--self-test'].includes(args[0]),'use --report | --self-test');
 const cache=new Map();function get(path){if(!cache.has(path))cache.set(path,read(path));return cache.get(path)}
 const parsed=path=>JSON.parse(get(path).bytes.toString('utf8'));
 for(const [p,h] of [BASE,...LEGACY])need(get(p).blob===h,'legacy pin '+p);
 const b=parsed(BASE[0]),old=LEGACY.map(([p])=>parsed(p));
 const files=readdirSync(new URL('../docs/',import.meta.url)).filter(n=>/^HSK1_COMMUNICATIVE_COVERAGE_DELTA_CT\d+\.json$/.test(n)).map(n=>Number(n.match(/CT(\d+)\.json$/)[1])).filter(n=>n>=13).sort((a,b)=>a-b);
 const entries=files.map(n=>{const path=pathFor(n),overlay=parsed(path);for(const [p,h] of pinMap(overlay))need(get(p).blob===h,'source pin '+p);need(/^docs\/HSK1_TASK_BRIDGE_\d+\.json$/.test(overlay.sourcePath),'source path');return {overlay,source:parsed(overlay.sourcePath),path,blob:get(path).blob}});
 const before=JSON.stringify([b,old,entries]),r=validate(b,old,entries),negativeControls=args[0]==='--self-test'?selfTest(b,old,entries):null;
 need(JSON.stringify([b,old,entries])===before,'source mutation');console.log(JSON.stringify({...r,negativeControls,status:'editorial-audit-not-imported-no-score'},null,2));
}
try{main()}catch(e){console.error(e.message);process.exitCode=1;}
