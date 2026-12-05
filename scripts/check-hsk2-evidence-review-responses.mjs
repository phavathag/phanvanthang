import {readFileSync,lstatSync,realpathSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {join,relative,isAbsolute,sep} from 'node:path';
import {parseReviewJson} from './local-review-input.mjs';
const files=[["docs/HSK2_GRAMMAR_AABB_EVIDENCE.json","8f7bb937d68547a246582cc1c77d2c57e1cd0e1060d7eb489df2528af902b380"],["docs/HSK2_GRAMMAR_INDEXED_SENSE_EVIDENCE.json","5a8f07fd812ce3018877ab2d7e1c2d45c8801e060643cf2f9cf9a9669ccb85fa"],["docs/hsk2-evidence-independent-review/01-sentences.md","8cd20022cfab88083cd0b83e8c68d690473328b4e2f6ff89fe49bb2708256e3a"],["docs/hsk2-evidence-independent-review/02-context-scope.md","882240cbe6786f2e09377603f23165551e66f2ce132ec08bb721ca1884191e05"],["docs/hsk2-evidence-independent-review/03-reconciliation.md","fae708668375e801f65a9cb7ee1bbd192be9539eb8d5367c36781bfa2036fb64"]],code="HSK2-EVIDENCE-REVIEW-20261205-V1";
function makePlan(m,u,packets,code){
 const req=(v,msg)=>{if(!v)throw Error(msg)},eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 const phaseIds=["A","B","C"],ids=["R2-389-13","R2-389-24","R2-389-31","R2-389-32","R2-389-34","R2-389-53","R2-389-54"];
 req([m,u].every(x=>x.status==="evidence-candidate-not-imported"&&x.approved===false&&x.scorePolicy==="none"),"evidence status");
 req(m.id===ids[0]&&m.historicalDisposition==="hold-derived-form-review"&&m.examples.length===2&&eq(u.items.map(x=>x.id),ids.slice(1))&&u.items.every(x=>x.historicalDisposition==="hold-indexed-sense"&&x.indexAuthority==="UNRESOLVED"&&x.example.senseIndex===null),"historical HOLD");
 const examples=[...m.examples.map(x=>x.id),...u.items.map(x=>x.example.id)];
 req(eq(examples,[ids[0]+"-M1",ids[0]+"-M2",...ids.slice(1).map(x=>x+"-U1")]),"example IDs");
 req(packets.length===3&&packets.every(x=>/^[a-f0-9]{64}$/.test(x)),"packet pin");
 return {code,phases:phaseIds.map((phase,i)=>({phase,packetBlobSha256:packets[i],ids:i===0?examples:[...ids,...examples]}))};
}
function makeTemplate(plan,i,rawSha,previousSha){
 const p=plan.phases[i];
 if(!p)throw Error("phase");
 return {format:"pvt-hsk2-evidence-review-receipt-v1",packageCode:plan.code,phase:p.phase,packetBlobSha256:p.packetBlobSha256,responseSha256:rawSha,previousReceiptSha256:previousSha,reviewType:"",priorExposure:"",records:p.ids.map(id=>({id,assessment:"",sourceAccess:"",evidence:[],finding:""}))};
}
function checkChain(plan,chain){
 const req=(v,m)=>{if(!v)throw Error(m)},keys=(o,k)=>o&&typeof o==="object"&&!Array.isArray(o)&&Object.keys(o).sort().join(" ")===k.split(" ").sort().join(" "),sha=s=>typeof s==="string"&&/^[a-f0-9]{64}$/.test(s),txt=(s,max)=>typeof s==="string"&&s.trim().length>0&&s.length<=max&&!/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/u.test(s);
 req(Array.isArray(chain)&&chain.length===3,"phase count");
 let previous=null,missing=false,total=0;const phases=[];
 for(let i=0;i<3;i++){
  const p=plan.phases[i],item=chain[i];
  if(item===null){missing=true;phases.push({phase:p.phase,records:0,expected:p.ids.length,state:"MISSING"});continue}
  req(!missing,"stage sequence incomplete");
  req(keys(item,"receipt rawSha receiptSha")&&sha(item.rawSha)&&sha(item.receiptSha),"raw hashes");
  const r=item.receipt;
  req(keys(r,"format packageCode phase packetBlobSha256 responseSha256 previousReceiptSha256 reviewType priorExposure records")&&r.format==="pvt-hsk2-evidence-review-receipt-v1"&&r.packageCode===plan.code&&r.phase===p.phase&&r.packetBlobSha256===p.packetBlobSha256&&r.responseSha256===item.rawSha&&r.previousReceiptSha256===previous,"receipt binding");
  req(["separate-ai","same-session-ai","human","unknown"].includes(r.reviewType)&&["yes","no","unknown"].includes(r.priorExposure),"review declaration");
  req(Array.isArray(r.records)&&r.records.length===p.ids.length,"record count");
  const seen=new Set(),counts={issues:0,unresolved:0,noIssueNoted:0,sourceConsulted:0};
  for(const row of r.records){
   req(keys(row,"id assessment sourceAccess evidence finding")&&p.ids.includes(row.id)&&!seen.has(row.id),"record identity");seen.add(row.id);
   req(["issue-noted","no-issue-noted","unresolved"].includes(row.assessment)&&["consulted","unavailable","not-consulted"].includes(row.sourceAccess)&&txt(row.finding,12000),"record declaration");
   req(Array.isArray(row.evidence)&&row.evidence.length<=12&&row.evidence.every(e=>txt(e,2000))&&(row.sourceAccess==="consulted"?row.evidence.length>0:row.evidence.length===0),"source locator declaration");
   if(row.assessment==="issue-noted")counts.issues++;else if(row.assessment==="unresolved")counts.unresolved++;else counts.noIssueNoted++;
   if(row.sourceAccess==="consulted")counts.sourceConsulted++;
  }
  req(seen.size===p.ids.length,"record coverage");
  previous=item.receiptSha;total+=seen.size;
  phases.push({phase:p.phase,records:seen.size,expected:p.ids.length,state:"RECEIPT_INTEGRITY_ONLY",...counts});
 }
 return {packageCode:plan.code,phases,totalRecords:total,sequenceComplete:total===38,officialIndexMappingsConfirmed:0,approved:false,status:"RECEIPT INTEGRITY ONLY / NOT IMPORTED / NOT APPROVED"};
}
function selfTest(plan){
 const clone=x=>JSON.parse(JSON.stringify(x)),hex=c=>c.repeat(64);
 const filled=(i,prev)=>{const receipt=makeTemplate(plan,i,hex(String(i+1)),prev);receipt.reviewType="same-session-ai";receipt.priorExposure="yes";for(const r of receipt.records){r.assessment="unresolved";r.sourceAccess="unavailable";r.finding="SYNTHETIC test only; not a review."}return {receipt,rawSha:hex(String(i+1)),receiptSha:hex(["a","b","c"][i])}};
 const chain=[filled(0,null),filled(1,hex("a")),filled(2,hex("b"))];
 let positives=0,negatives=0;
 for(const n of [0,1,2,3]){const a=chain.map((x,i)=>i<n?x:null),r=checkChain(plan,a);if(r.totalRecords!==[0,8,23,38][n]||r.sequenceComplete!==(n===3)||r.approved!==false)throw Error("positive prefix");positives++}
 const mix=clone(chain);mix[0].receipt.records[0].assessment="issue-noted";mix[0].receipt.records[0].sourceAccess="consulted";mix[0].receipt.records[0].evidence=["SYNTHETIC locator"];mix[0].receipt.records[1].assessment="no-issue-noted";mix[0].receipt.records.reverse();const checked=checkChain(plan,mix);if(checked.phases[0].issues!==1||checked.phases[0].sourceConsulted!==1||checked.phases[0].noIssueNoted!==1||checked.phases[0].unresolved!==6||checked.approved)throw Error("positive summary");positives++;
 for(const edit of [
  a=>a[0]=null,a=>a[1]=null,a=>a.pop(),a=>a[1].receipt.previousReceiptSha256=hex("f"),a=>a[2].receipt.previousReceiptSha256=null,a=>a[0].receipt.previousReceiptSha256=hex("a"),
  a=>a[0].rawSha=hex("e"),a=>a[0].receiptSha="bad",a=>a[0].receipt.responseSha256="bad",a=>a[0].receipt.packetBlobSha256=hex("e"),a=>a[0].receipt.packageCode="other",a=>a[0].receipt.phase="B",
  a=>a[0].receipt.reviewType="",a=>a[0].receipt.priorExposure="blind",a=>a[0].receipt.approved=true,a=>a[0].receipt.reviewerName="not allowed",
  a=>a[0].receipt.records.pop(),a=>a[1].receipt.records[0].id=a[1].receipt.records[1].id,a=>a[2].receipt.records[0].id="R2-999",
  a=>a[0].receipt.records[0].assessment="approved",a=>a[0].receipt.records[0].finding=" ",a=>a[0].receipt.records[0].sourceAccess="verified",a=>a[0].receipt.records[0].sourceAccess="consulted",a=>a[0].receipt.records[0].evidence=["not consulted"],a=>a[0].receipt.records[0].score=100
 ]){const a=clone(chain);edit(a);let bad=false;try{checkChain(plan,a)}catch{bad=true}if(!bad)throw Error("negative accepted "+negatives);negatives++}
 return {positiveControls:positives,negativeControls:negatives};
}
const digest=b=>createHash('sha256').update(b).digest('hex'),blob=b=>createHash('sha256').update('blob '+b.length+'\0').update(b).digest('hex');
const readRepo=p=>readFileSync(new URL('../'+p,import.meta.url));
const decode=b=>new TextDecoder('utf-8',{fatal:true}).decode(b);
const maxBytes=2*1024*1024;
function inside(root,path){const r=relative(root,path);return r===''||(!isAbsolute(r)&&r!=='..'&&!r.startsWith('..'+sep))}
function openPrivate(raw){const root=realpathSync(fileURLToPath(new URL('../',import.meta.url))),dir=realpathSync(raw);if(inside(root,dir)||!lstatSync(dir).isDirectory())throw Error('private directory must be outside repository');return dir}
function optionalFile(dir,name){const p=join(dir,name);let s;try{s=lstatSync(p)}catch(e){if(e?.code==='ENOENT')return null;throw Error('cannot inspect private file')};if(!s.isFile()||s.isSymbolicLink()||s.size===0||s.size>maxBytes)throw Error('private file must be regular, nonempty, and at most 2 MiB');const b=readFileSync(p);if(b.length===0||b.length>maxBytes||b.length!==s.size||!decode(b).trim())throw Error('private file changed, empty or invalid');return b}
function receiptPair(dir,p){const raw=optionalFile(dir,p+'.txt'),rb=optionalFile(dir,p+'.json');if(!raw&&!rb)return null;if(!raw||!rb)throw Error('incomplete phase pair');let receipt;try{receipt=parseReviewJson(rb,maxBytes)}catch{throw Error('invalid receipt JSON')};return {receipt,rawSha:digest(raw),receiptSha:digest(rb)}}
try{
 const data=files.map(([p,pin])=>{const b=readRepo(p);if(blob(b)!==pin)throw Error('pinned package changed');return b});
 const plan=makePlan(JSON.parse(decode(data[0])),JSON.parse(decode(data[1])),files.slice(2).map(x=>x[1]),code),tests=selfTest(plan);if(tests.positiveControls!==5||tests.negativeControls!==25)throw Error('unexpected controls');
 const args=process.argv.slice(2);
 if(args.length===0){console.log(JSON.stringify({...tests,phaseRecordCounts:plan.phases.map(p=>p.ids.length),realResponsesChecked:0,status:'SYNTHETIC CONTROLS ONLY / NOT APPROVED'}));}
 else if(args.length===2&&args[0]==='--check'){
  const dir=openPrivate(args[1]),chain=plan.phases.map(p=>receiptPair(dir,p.phase));console.log(JSON.stringify(checkChain(plan,chain)));
 }else if(args.length===3&&args[0]==='--template'&&['A','B','C'].includes(args[1])){
  const i=['A','B','C'].indexOf(args[1]),dir=openPrivate(args[2]),chain=plan.phases.map((p,j)=>j<i?receiptPair(dir,p.phase):null);const prefix=checkChain(plan,chain);if(prefix.phases.slice(0,i).some(p=>p.state==='MISSING'))throw Error('complete previous stage before creating template');
  for(let j=i+1;j<3;j++){const p=plan.phases[j].phase;if(optionalFile(dir,p+'.txt')||optionalFile(dir,p+'.json'))throw Error('later phase already exists')}
  const p=plan.phases[i].phase;if(optionalFile(dir,p+'.json'))throw Error('existing receipt; do not overwrite');const raw=optionalFile(dir,p+'.txt');if(!raw)throw Error('save original phase response first');const previous=i===0?null:chain[i-1].receiptSha;
  console.log(JSON.stringify(makeTemplate(plan,i,digest(raw),previous),null,2));
 }else throw Error('invalid arguments');
}catch{console.error('BLOCKED: invalid package, private path, phase pair, receipt or sequence. No files changed.');process.exitCode=2;}
