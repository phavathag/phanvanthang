// Development-only: Foundation 05/06 exact staged review receipt intake.
import {readFileSync,lstatSync,realpathSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {join,relative,isAbsolute,sep} from 'node:path';
import {parseReviewJson} from './local-review-input.mjs';
import {optionalReviewResponseFile,REVIEW_RESPONSE_MAX_BYTES as maxBytes} from './read-review-response-file.mjs';
const files=[["content/foundation.json","d73c52f43da26d5cf320cf1a330d7c2ad2f83770e34fddc428d3e878f7922529"],["docs/foundation-05-06-independent-review/01-lexical.md","35190b1ded077e492762a5669af70b35cfdfa45224e75e186a1ae7a32eb3b1c7"],["docs/foundation-05-06-independent-review/02-questions.md","3e566d8fc70808bc69ee88a420a8759b419e089189dbe4b316c7b96c297789aa"],["docs/foundation-05-06-independent-review/03-comparison.md","3e807ae3c5c56f133c7bfd0df6dad78559755b0ade0725dccfb99d17b1dc8965"]];
const code="FOUNDATION-05-06-REVIEW-20261205-V1";
function require(ok){if(!ok)throw Error("invalid review packet or receipt")}

function same(a,b){return JSON.stringify(a)===JSON.stringify(b)}

function makePlan(catalog,packets,pins){
 const ids=["foundation-05","foundation-06"],perms=[[2,0,1],[1,2,0],[0,2,1],[1,0,2],[2,1,0],[0,1,2],[1,0,2],[2,0,1],[1,2,0],[0,2,1],[0,1,2],[2,1,0]];
 const lessons=ids.map(id=>catalog.lessons.find(l=>l.id===id));
 require(lessons.every(l=>l&&l.status==="source-checked"&&l.words.length===6&&l.questions.length===6&&l.intro.length===3));
 require(packets.length===3&&pins.length===3&&pins.every(x=>/^[0-9a-f]{64}$/.test(x)));
 const words=lessons.flatMap(l=>l.words),qs=lessons.flatMap(l=>l.questions);
 require(new Set(words.map(w=>w.id)).size===12&&new Set(qs.map(q=>q.id)).size===12&&same(words.map(w=>w.id),qs.map(q=>q.word)));
 const [a,b,c]=packets;
 const headings=(s,re)=>[...s.matchAll(re)].map(m=>m[1]);
 require(same(headings(a,/^## (f0[56]-[a-z]+) — (.+)$/gm),words.map(w=>w.id)));
 require(same([...a.matchAll(/^## (f0[56]-[a-z]+) — (.+)$/gm)].map(m=>m[2]),words.map(w=>w.hanzi)));
 require(same(headings(b,/^## (f0[56]-q[1-6])$/gm),qs.map(q=>q.id)));
 require(!/^- (?:Đáp án gốc|Giải thích gốc|Nguồn catalog):/m.test(a+"\n"+b));
 require(!/^- Từ:/m.test(a+"\n"+b));
 const pairIds=words.map((w,i)=>w.id+" / "+qs[i].id);
 require(same(headings(c,/^### (f0[56]-[a-z]+ \/ f0[56]-q[1-6])$/gm),pairIds));
 require(same(headings(c,/^## (foundation-0[56]) — /gm),ids));
 const bParts=b.split(/^## f0[56]-q[1-6]\n/gm).slice(1),cParts=c.split(/^### f0[56]-[a-z]+ \/ f0[56]-q[1-6]\n/gm).slice(1);
 for(let i=0;i<qs.length;i++){
  const q=qs[i],w=words[i],order=perms[i];
  require(q.options.length===3&&new Set(q.options).size===3&&Number.isInteger(q.answer)&&q.answer>=0&&q.answer<3);
  const lines=bParts[i].trimStart().split("\n");require(lines[0]===q.prompt);
  const opts=[...bParts[i].matchAll(/^([ABC])\. (.+)$/gm)];require(same(opts.map(m=>m[1]),["A","B","C"])&&same(opts.map(m=>m[2]),order.map(j=>q.options[j])));
  const part=cParts[i],key="ABC"[order.indexOf(q.answer)];
  const source=w.source.map(j=>`${j} (${catalog.sources[j].title})`).join("; ");
  for(const line of [`- Từ: ${w.hanzi} — ${w.pinyin} — ${w.meaning}`,`- Ghi chú: ${w.note}`,`- Nguồn catalog: ${source}`,`- Đáp án gốc (văn bản): ${q.options[q.answer]}; vị trí trên phiếu B: ${key}.`,`- Giải thích gốc: ${q.explanation}`])require(part.split("\n").includes(line));
 }
 for(const l of lessons){
  const sec=c.split(`## ${l.id} — ${l.title}\n`);require(sec.length===2);
  const intro=sec[1].split(/^### /m)[0];
  require(intro.split("\n").includes(`Mục tiêu: ${l.objective}`)&&l.intro.every(t=>intro.split("\n").includes("- "+t)));
 }
 return {code,phases:[{phase:"A",packetBlobSha256:pins[0],ids:words.map(w=>w.id)},{phase:"B",packetBlobSha256:pins[1],ids:qs.map(q=>q.id)},{phase:"C",packetBlobSha256:pins[2],ids:[...ids,...pairIds]}]};
}

function makeTemplate(plan,i,rawSha,previousSha){
 const p=plan.phases[i];require(p);
 return {format:"pvt-foundation-review-receipt-v1",packageCode:plan.code,phase:p.phase,packetBlobSha256:p.packetBlobSha256,responseSha256:rawSha,previousReceiptSha256:previousSha,reviewType:"",priorExposure:"",records:p.ids.map(id=>({id,assessment:"",sourceAccess:"",evidence:[],finding:""}))};
}

function checkChain(plan,chain){
 const keys=(o,k)=>o&&typeof o==="object"&&!Array.isArray(o)&&Object.keys(o).sort().join(" ")===k.split(" ").sort().join(" ");
 const sha=s=>typeof s==="string"&&/^[a-f0-9]{64}$/.test(s),txt=(s,max)=>typeof s==="string"&&s.trim().length>0&&s.length<=max&&!/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/u.test(s);
 require(Array.isArray(chain)&&chain.length===3);
 let previous=null,missing=false,total=0;const phases=[];
 for(let i=0;i<3;i++){
  const p=plan.phases[i],item=chain[i];
  if(item===null){missing=true;phases.push({phase:p.phase,records:0,expected:p.ids.length,state:"MISSING"});continue}
  require(!missing&&keys(item,"receipt rawSha receiptSha")&&sha(item.rawSha)&&sha(item.receiptSha));
  const r=item.receipt;
  require(keys(r,"format packageCode phase packetBlobSha256 responseSha256 previousReceiptSha256 reviewType priorExposure records")&&r.format==="pvt-foundation-review-receipt-v1"&&r.packageCode===plan.code&&r.phase===p.phase&&r.packetBlobSha256===p.packetBlobSha256&&r.responseSha256===item.rawSha&&r.previousReceiptSha256===previous);
  require(["separate-ai","same-session-ai","human","unknown"].includes(r.reviewType)&&["yes","no","unknown"].includes(r.priorExposure));
  require(Array.isArray(r.records)&&r.records.length===p.ids.length);
  const seen=new Set(),counts={issues:0,unresolved:0,noIssueNoted:0,sourceConsulted:0};
  for(const row of r.records){
   require(keys(row,"id assessment sourceAccess evidence finding")&&p.ids.includes(row.id)&&!seen.has(row.id));seen.add(row.id);
   require(["issue-noted","no-issue-noted","unresolved"].includes(row.assessment)&&["consulted","unavailable","not-consulted"].includes(row.sourceAccess)&&txt(row.finding,12000));
   require(Array.isArray(row.evidence)&&row.evidence.length<=12&&row.evidence.every(e=>txt(e,2000))&&(row.sourceAccess==="consulted"?row.evidence.length>0:row.evidence.length===0));
   if(row.assessment==="issue-noted")counts.issues++;else if(row.assessment==="unresolved")counts.unresolved++;else counts.noIssueNoted++;
   if(row.sourceAccess==="consulted")counts.sourceConsulted++;
  }
  require(seen.size===p.ids.length);previous=item.receiptSha;total+=seen.size;
  phases.push({phase:p.phase,records:seen.size,expected:p.ids.length,state:"RECEIPT_INTEGRITY_ONLY",...counts});
 }
 return {packageCode:plan.code,phases,totalRecords:total,sequenceComplete:total===38,approved:false,status:"RECEIPT INTEGRITY ONLY / NOT APPROVED"};
}

function selfTest(plan,catalog,packets,pins){
 const clone=x=>JSON.parse(JSON.stringify(x)),hex=c=>c.repeat(64);
 const filled=(i,prev)=>{const receipt=makeTemplate(plan,i,hex(String(i+1)),prev);receipt.reviewType="same-session-ai";receipt.priorExposure="yes";for(const r of receipt.records){r.assessment="unresolved";r.sourceAccess="unavailable";r.finding="SYNTHETIC control, not actual review."}return {receipt,rawSha:hex(String(i+1)),receiptSha:hex(["a","b","c"][i])}};
 const chain=[filled(0,null),filled(1,hex("a")),filled(2,hex("b"))];
 let positives=0,negatives=0,packetNegatives=0;
 const reject=fn=>{let bad=false;try{fn()}catch{bad=true}require(bad)};
 for(const n of [0,1,2,3]){const r=checkChain(plan,chain.map((x,i)=>i<n?x:null));require(r.totalRecords===[0,12,24,38][n]&&r.sequenceComplete===(n===3)&&r.approved===false);positives++}
 const mix=clone(chain);mix[0].receipt.records[0].assessment="issue-noted";mix[0].receipt.records[0].sourceAccess="consulted";mix[0].receipt.records[0].evidence=["SYNTHETIC locator"];mix[0].receipt.records[1].assessment="no-issue-noted";mix[0].receipt.records.reverse();const r=checkChain(plan,mix);require(r.phases[0].issues===1&&r.phases[0].unresolved===10&&r.phases[0].noIssueNoted===1&&r.phases[0].sourceConsulted===1&&!r.approved);positives++;
 for(const edit of [a=>a[0]=null,a=>a[1]=null,a=>a.pop(),a=>a[1].receipt.previousReceiptSha256=hex("f"),a=>a[2].receipt.previousReceiptSha256=null,a=>a[0].receipt.previousReceiptSha256=hex("a"),a=>a[0].rawSha=hex("e"),a=>a[0].receiptSha="bad",a=>a[0].receipt.responseSha256="bad",a=>a[0].receipt.packetBlobSha256=hex("e"),a=>a[0].receipt.packageCode="other",a=>a[0].receipt.phase="B",a=>a[0].receipt.reviewType="",a=>a[0].receipt.priorExposure="blind",a=>a[0].receipt.approved=true,a=>a[0].receipt.reviewerName="not allowed",a=>a[0].receipt.records.pop(),a=>a[1].receipt.records[0].id=a[1].receipt.records[1].id,a=>a[2].receipt.records[0].id="unknown",a=>a[2].receipt.records.pop(),a=>a[0].receipt.records[0].assessment="approved",a=>a[0].receipt.records[0].finding=" ",a=>a[0].receipt.records[0].sourceAccess="verified",a=>a[0].receipt.records[0].sourceAccess="consulted",a=>a[0].receipt.records[0].evidence=["not consulted"],a=>a[0].receipt.records[0].score=100]){
  const v=clone(chain);edit(v);reject(()=>checkChain(plan,v));negatives++;
 }
 for(const [i,from,to] of [[0,"## f05-baba","## f05-mama"],[0," — 爸爸"," — 妈妈"],[0,"Chỉ nhận phiếu này trước.","- Đáp án gốc: synthetic"],[1,"## f05-q1","## f05-q2"],[1,"A. Anh trai","A. Mẹ"],[1,"爸爸 có nghĩa là gì?","Changed prompt"],[2,"- Ghi chú: Âm tiết đầu thanh 4","- Ghi chú: Changed"],[2,"vị trí trên phiếu B: C.","vị trí trên phiếu B: A."],[2,"Mục tiêu: Nhận biết sáu","Mục tiêu: Changed"],[2,"- Giải thích gốc: 爸爸","- Giải thích gốc: Changed"]]){
  require(packets[i].includes(from));const changed=packets.slice();changed[i]=changed[i].replace(from,to);reject(()=>makePlan(catalog,changed,pins));packetNegatives++;
 }
 return {receiptPositiveControls:positives,receiptNegativeControls:negatives,packetNegativeControls:packetNegatives};
}

const digest=b=>createHash('sha256').update(b).digest('hex'),blob=b=>createHash('sha256').update('blob '+b.length+'\0').update(b).digest('hex');
const decode=b=>new TextDecoder('utf-8',{fatal:true}).decode(b);
function inside(root,path){const r=relative(root,path);return r===''||(!isAbsolute(r)&&r!=='..'&&!r.startsWith('..'+sep))}
function privateDir(raw){const root=realpathSync(fileURLToPath(new URL('../',import.meta.url))),dir=realpathSync(raw);require(!inside(root,dir)&&lstatSync(dir).isDirectory());return dir}
function optional(dir,name){return optionalReviewResponseFile(join(dir,name))}
function pair(dir,phase){const raw=optional(dir,phase+'.txt'),rb=optional(dir,phase+'.json');if(!raw&&!rb)return null;require(raw&&rb);return {receipt:parseReviewJson(rb,maxBytes),rawSha:digest(raw),receiptSha:digest(rb)}}
try{
 const data=files.map(([p,pin])=>{const b=readFileSync(new URL('../'+p,import.meta.url));require(blob(b)===pin);return b});
 const catalog=JSON.parse(decode(data[0])),packets=data.slice(1).map(decode),pins=files.slice(1).map(x=>x[1]);
 const plan=makePlan(catalog,packets,pins),tests=selfTest(plan,catalog,packets,pins);
 require(tests.receiptPositiveControls===5&&tests.receiptNegativeControls===26&&tests.packetNegativeControls===10);
 const args=process.argv.slice(2);
 if(args.length===0)console.log(JSON.stringify({...tests,phaseRecordCounts:plan.phases.map(p=>p.ids.length),realResponsesChecked:0,status:'SYNTHETIC CONTROLS ONLY / NOT APPROVED'}));
 else if(args.length===2&&args[0]==='--check'){
  const dir=privateDir(args[1]);console.log(JSON.stringify(checkChain(plan,plan.phases.map(p=>pair(dir,p.phase)))));
 }else if(args.length===3&&args[0]==='--template'&&['A','B','C'].includes(args[1])){
  const i=['A','B','C'].indexOf(args[1]),dir=privateDir(args[2]),chain=plan.phases.map((p,j)=>j<i?pair(dir,p.phase):null);
  const prefix=checkChain(plan,chain);require(prefix.phases.slice(0,i).every(p=>p.state!=='MISSING'));
  for(let j=i+1;j<3;j++){const p=plan.phases[j].phase;require(!optional(dir,p+'.txt')&&!optional(dir,p+'.json'))}
  const p=plan.phases[i].phase;require(!optional(dir,p+'.json'));const raw=optional(dir,p+'.txt');require(raw);
  console.log(JSON.stringify(makeTemplate(plan,i,digest(raw),i===0?null:chain[i-1].receiptSha),null,2));
 }else throw Error('invalid arguments');
}catch{console.error('BLOCKED: invalid package, private path, phase pair, receipt or sequence. No files changed.');process.exitCode=2;}
