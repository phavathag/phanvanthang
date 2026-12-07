// Editorial overlay only. No runtime data, scoring or approval.
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
const PIN="0884de7676d641caef3a4c529312bed9c8283570c46906a714899d56bf825253";
const IDS=["CT03B","CT04"], OLD=["A","B","C","D"], ALL=["A","B","C","D","E","F","G","H"];
const clone=x=>JSON.parse(JSON.stringify(x));
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
function require(ok,m){if(!ok)throw Error("revision 4: "+m)}
function exactKeys(o,keys){return !!o&&typeof o==="object"&&!Array.isArray(o)&&eq(Object.keys(o).sort(),keys.split(" ").sort())}
const valueCounts=xs=>Object.fromEntries([...new Set(xs)].sort().map(x=>[x,xs.filter(y=>y===x).length]));
const time=r=>r.period+":"+r.hour;
function links(pairs){
 const count=(a,b)=>Math.min(...[...new Set(pairs.map(p=>p[a]))].map(x=>new Set(pairs.filter(p=>p[a]===x).map(p=>p[b])).size));
 return [count(0,1),count(1,0)];
}
function build(base,o){
 require(base.format==="pvt-hsk1-task-bridge-02-v2"&&base.status==="draft-not-imported"&&base.approved===false&&base.scorePolicy==="none","base boundary");
 require(exactKeys(o,"format status approved scorePolicy baseGitBlob activities")&&o.format==="pvt-hsk1-task-bridge-02-revision4-proposal-v1"&&o.status==="draft-not-imported"&&o.approved===false&&o.scorePolicy==="none"&&o.baseGitBlob===PIN,"overlay boundary");
 require(eq(base.activities.map(a=>a.id),IDS)&&eq(o.activities.map(a=>a.id),IDS),"activities");
 const result={format:"pvt-hsk1-task-bridge-02-revision4-expanded-v1",status:"draft-not-imported",approved:false,scorePolicy:"none",baseGitBlob:PIN,activities:[]};
 const metrics=[];
 for(const [i,a] of base.activities.entries()){
  const p=o.activities[i];
  require(exactKeys(p,"id questionPurposes roleInstructionVi variants"),"activity keys");
  require(eq(p.questionPurposes,i===0?["retrieve","retrieve","confirm","practice-known"]:["retrieve","confirm","retrieve","retrieve"]),"question purpose");
  require(typeof p.roleInstructionVi==="string"&&p.roleInstructionVi.trim()===p.roleInstructionVi&&p.roleInstructionVi.length>20&&!/[\r\n]/u.test(p.roleInstructionVi),"instruction shape");
  require(eq(a.variants.map(v=>v.id),OLD)&&eq(p.variants.map(v=>v.id),ALL),"variant roster");
  const lookup=id=>a.variants.find(v=>v.id===id);
  const variants=p.variants.map(v=>{
   require(exactKeys(v,"id rowSources")&&Array.isArray(v.rowSources)&&v.rowSources.length===2&&v.rowSources.every(id=>OLD.includes(id)),"donor roster");
   const donors=v.rowSources.map(lookup);
   const rows=donors.map((d,j)=>clone(d.rows[j]));
   const models=a.questions.map((q,j)=>{
    const row=i===0?([0,1,1,0][j]):rows.findIndex(r=>r.place===q.place);
    require(row>=0,"question referent");
    return clone(donors[row].models.find(m=>m.questionId===q.id));
   });
   const item={id:v.id,rows,models};
   if(OLD.includes(v.id))require(eq(item,lookup(v.id)),"original variant changed");
   for(const [j,m] of models.entries()){
    const q=a.questions[j],f=m.fact;
    if(i===0){
     const r=rows.find(r=>r.day===q.day);
     require(!!r,"day referent");
     if(q.kind==="time")require(eq(f,{day:r.day,period:r.period,hour:r.hour}),"clock fact");
     else if(q.kind==="has-morning")require(eq(f,{day:r.day,hasMorning:r.period==="上午"}),"morning fact");
     else if(q.kind==="course")require(eq(f,{day:r.day,course:r.course}),"course fact");
     else throw Error("unknown schedule question");
    }else{
     const r=rows.find(r=>r.place===q.place);
     require(!!r,"place referent");
     if(q.kind==="location")require(eq(f,{place:r.place,marker:r.marker}),"place fact");
     else if(q.kind==="size")require(eq(f,{place:r.place,size:r.size}),"size fact");
     else throw Error("unknown place question");
    }
   }
   return item;
  });
  require(new Set(variants.map(v=>JSON.stringify(v.rows))).size===8,"duplicate card");
  if(i===0){
   const pairs=variants.map(v=>v.rows.map(time));
   require(variants.every(v=>eq(v.rows.map(r=>r.day),[1,2])&&v.rows.every(r=>r.course==="汉语")),"schedule roster");
   const before=links(pairs.slice(0,4)),after=links(pairs);
   const distributions=[0,1].map(j=>valueCounts(pairs.map(p=>p[j])));
   require(eq(before,[1,1])&&eq(after,[2,2])&&distributions.every(x=>Object.keys(x).length===4&&Object.values(x).every(n=>n===2)),"schedule dependency or balance");
   const periods=valueCounts(variants.map(v=>v.rows.map(r=>r.period).join("/")));
   require(Object.keys(periods).length===4&&Object.values(periods).every(n=>n===2),"period combinations");
   metrics.push({id:a.id,priorMinPartnerValues:before,proposedMinPartnerValues:after,timeDistributions:distributions,periodCombinations:periods,questionPurposes:p.questionPurposes});
  }else{
   require(variants.every(v=>eq(v.rows.map(r=>r.marker),["这儿","那儿"])&&eq(v.rows.map(r=>r.place).sort(),["学校","书店"].sort())&&v.rows.every(r=>["大","小"].includes(r.size))),"location roster");
   const pairs=variants.map(v=>["学校","书店"].map(place=>v.rows.find(r=>r.place===place)));
   const sizes=pairs.map(p=>p.map(r=>r.size));
   const positions=pairs.map(p=>p.map(r=>r.marker));
   const before=links(sizes.slice(0,4)),after=links(sizes);
   require(eq(before,[1,1])&&eq(after,[2,2]),"size dependency");
   const factorial=valueCounts(pairs.map(p=>[p[0].marker,p[0].size,p[1].size].join("/")));
   require(Object.keys(factorial).length===8&&Object.values(factorial).every(n=>n===1),"size/location factorial");
   require(eq(links(positions),[1,1]),"location confirmation");
   metrics.push({id:a.id,priorMinPartnerSizes:before,proposedMinPartnerSizes:after,positionMinPartnerValues:links(positions),factorial,questionPurposes:p.questionPurposes});
  }
  result.activities.push({id:a.id,titleVi:a.titleVi,scenarioRuleVi:a.scenarioRuleVi,roleInstructionVi:p.roleInstructionVi,questionPurposes:clone(p.questionPurposes),questions:clone(a.questions),variants});
 }
 return {candidate:result,report:{status:result.status,approved:false,activities:2,priorCards:8,cards:16,rows:32,questions:8,modelCases:64,newChineseLineObjects:0,metrics}};
}
function selfTest(base,o){
 const original=JSON.stringify(base),overlay=JSON.stringify(o),a=build(base,o);
 require(eq(a,build(clone(base),clone(o))),"nondeterministic");
 require(JSON.stringify(base)===original&&JSON.stringify(o)===overlay,"mutated input");
 const sourceLines=new Set(base.activities.flatMap(a=>[...a.questions.map(q=>JSON.stringify(q.line)),...a.variants.flatMap(v=>[...v.rows.map(r=>JSON.stringify(r.line)),...v.models.map(m=>JSON.stringify(m.line))])]));
 const lines=a.candidate.activities.flatMap(a=>[...a.questions.map(q=>q.line),...a.variants.flatMap(v=>[...v.rows.map(r=>r.line),...v.models.map(m=>m.line)])]);
 require(lines.length===104&&lines.every(l=>sourceLines.has(JSON.stringify(l))),"source line parity");
 let negative=0;
 for(const mut of [
  x=>x.approved=true,x=>x.scorePolicy="points",x=>x.baseGitBlob="wrong",x=>x.status="approved",x=>x.activities.reverse(),
  x=>x.activities[0].questionPurposes[2]="retrieve",x=>x.activities[1].questionPurposes[1]="retrieve",
  x=>x.activities[0].variants.pop(),x=>x.activities[0].variants[4].id="A",
  x=>x.activities[0].variants[0].rowSources[1]="B",x=>x.activities[0].variants[4].rowSources[1]="E",
  x=>x.activities[0].variants[4].rowSources[1]="A",
  x=>x.activities[0].variants[4].rowSources[1]="C",
  x=>x.activities[1].variants[4].rowSources[1]="A",
  x=>x.activities[1].variants[4].rowSources[1]="B",
  x=>x.activities[1].roleInstructionVi=""
 ]){
  const m=clone(o);mut(m);let rejected=false;try{build(base,m)}catch{rejected=true}require(rejected,"negative accepted");negative++;
 }
 return {...a.report,sourceLineProjections:lines.length,negativeControls:negative,deterministic:true};
}
function dispatch(base,o,args){
 require(args.length===1&&["--report","--candidate","--self-test"].includes(args[0]),"usage");
 const a=build(base,o);
 return args[0]==="--report"?a.report:args[0]==="--candidate"?a.candidate:selfTest(base,o);
}
try{
 const bytes=readFileSync(new URL("../docs/HSK1_TASK_BRIDGE_02.json",import.meta.url));
 require(createHash("sha256").update("blob "+bytes.length+"\0").update(bytes).digest("hex")===PIN,"base pin mismatch");
 const base=JSON.parse(new TextDecoder("utf-8",{fatal:true}).decode(bytes));
 const o=JSON.parse(readFileSync(new URL("../docs/HSK1_TASK_BRIDGE_02_REVISION4.json",import.meta.url),"utf8"));
 process.stdout.write(JSON.stringify(dispatch(base,o,process.argv.slice(2)),null,2)+"\n");
}catch(e){console.error("FAIL: "+e.message+"; not approved.");process.exitCode=2}
