// Development-only: HSK2 gap staged receipt intake; no grading.
import {readFileSync,lstatSync,realpathSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {join,relative,isAbsolute,sep} from 'node:path';
import {parseReviewJson} from './local-review-input.mjs';
import {optionalReviewResponseFile,REVIEW_RESPONSE_MAX_BYTES as maxBytes} from './read-review-response-file.mjs';
const files=[["docs/HSK2_GRAMMAR_GAP_BATCH_01.json","7c80ce3970206a00797de577a79cd277ed51d6c0dba4d0b9076adf1b2b0eab3c"],["docs/HSK2_GRAMMAR_GAP_BATCH_02.json","1bc6ba038a35ccf697cce4959a0aec4266d761d09bb5b864c467ec4ef610cd85"],["docs/HSK2_GRAMMAR_GAP_BATCH_03.json","8e53fc1f696efb3f095287a2fd64bf691601e73c70f5c70e1f220d2d7e455066"],["docs/HSK2_GRAMMAR_REVERSE.json","d893433038a33d73bbc91aa00240a5e6e0b37756e990b37548019f46d47becbe"],["docs/hsk2-gap-independent-review/01-scope.md","9ac9d54b557a61ccddabd65a98dd1d615f9361f128f1de416a5d7084c73497a6"],["docs/hsk2-gap-independent-review/02-questions.md","cd5a34154f3e0f42713cb8bbbd3dfed7861f83b8a53f9c7901d599a170e4a861"],["docs/hsk2-gap-independent-review/03-comparison.md","b5ee0cc4c608c4ea6119f43df728771b42533ac001734b538104e1a42b10fde0"]];
const code="HSK2-GAP-REVIEW-20261205-V1";
function req(x){if(!x)throw Error("invalid gap packet or receipt")}

function eq(a,b){return JSON.stringify(a)===JSON.stringify(b)}

function makePlan(batches,reverse,packets){
 const items=batches.flatMap(b=>b.items).sort((a,b)=>a.id<b.id?-1:a.id>b.id?1:0);
 req(batches.length===3&&batches.every((b,i)=>b.status==="ai-authored-draft-not-imported"&&b.format==="pvt-hsk2-grammar-gap-draft-v1"&&b.scorePolicy==="none"&&b.items.length===[10,10,9][i]));
 const units=items.map(x=>x.id),examples=items.flatMap(x=>x.examples),exampleIds=examples.map(x=>x.id);
 req(reverse.status==="text-plan-not-approved"&&reverse.items.length===101&&eq(reverse.items.filter(x=>x.state==="gap").map(x=>x.id).sort(),units));
 req(units.length===29&&new Set(units).size===29&&examples.length===35&&new Set(exampleIds).size===35&&new Set(examples.map(x=>x.hanzi.normalize("NFC").replace(/[\p{P}\s]/gu,""))).size===35);
 req(items.every(x=>/^R2-39[01]-\d{2}$|^R2-389-\d{2}$/.test(x.id)&&x.grammarLevel===2&&x.mode===(x.id==="R2-389-15"?"recognition-only":"formative-only")&&x.examples.every(e=>e.id.startsWith(x.id+"-E")&&e.referenceIds.every(n=>Number.isInteger(n)&&n>0&&(n<=500||x.id==="R2-389-15"&&n===663)))));
 const tokens=examples.flatMap(x=>x.referenceIds);req(tokens.length===154&&tokens.filter(x=>x===663).length===1);
 req(packets.length===3&&packets.every(s=>s.includes("Mã bộ: "+code)));
 const [a,b,c]=packets;
 req(!/(?:Quy tắc gốc:|Giải thích gốc:|Khóa dự kiến B:|ID tham chiếu:|Pinyin tham chiếu:|Nghĩa Việt:)/u.test(a+"\n"+b));
 const heads=s=>[...s.matchAll(/^## (R2-\d+-\d+)(?: — .+)?$/gm)].map(m=>m[1]);
 req([a,b,c].every(s=>eq(heads(s),units)));
 const parts=packets.map(s=>s.split(/^## R2-\d+-\d+(?: — .+)?\n/gm).slice(1));
 const keyCounts=[0,0,0];
 for(let i=0;i<29;i++){
  const x=items[i],q=x.selfCheck,es=x.examples.map(e=>`- ${e.id}: ${e.hanzi}`);
  req(q.choices.length===3&&new Set(q.choices).size===3&&Number.isInteger(q.answer)&&q.answer>=0&&q.answer<3);
  req(parts.every(p=>eq(p[i].split("\n").filter(l=>/^- R2-\d+-\d+-E\d+:/.test(l)),es)));
  req(parts[0][i].split("\n").includes(`PDF ${x.grammarPage} (in ${x.grammarPage-3})`));
  req(parts[1][i].split("\n").includes(q.prompt));
  const choice=[...parts[1][i].matchAll(/^([ABC])\. (.+)$/gm)];req(eq(choice.map(m=>m[1]),["A","B","C"]));
  const map=choice.map(m=>q.choices.indexOf(m[2]));req(eq([...map].sort(),[0,1,2])&&map.some((n,j)=>n!==j));
  const key=map.indexOf(q.answer);keyCounts[key]++;
  const lines=parts[2][i].split("\n");
  for(const line of [`Quy tắc gốc: ${x.rule}`,`Câu hỏi gốc: ${q.prompt}`,`Thứ tự B → chỉ số gốc: ${map.join(", ")}`,`Khóa dự kiến B: ${"ABC"[key]} (chỉ số gốc ${q.answer})`,`Giải thích gốc: ${q.feedback}`,...q.choices.map((v,j)=>`- [${j}] ${v}`)])req(lines.includes(line));
  req(eq([...parts[2][i].matchAll(/^  - Pinyin tham chiếu: (.+)$/gm)].map(m=>m[1]),x.examples.map(e=>e.pinyinReference)));
  req(eq([...parts[2][i].matchAll(/^  - Nghĩa Việt: (.+)$/gm)].map(m=>m[1]),x.examples.map(e=>e.vi)));
 }
 req(eq(keyCounts,[10,10,9]));
 return {code,phases:[{phase:"A",packetBlobSha256:files[4][1],ids:[...units,...exampleIds]},{phase:"B",packetBlobSha256:files[5][1],ids:units},{phase:"C",packetBlobSha256:files[6][1],ids:units}]};
}

function template(plan,i,rawSha,previousSha){
 const p=plan.phases[i];req(p);
 return {format:"pvt-hsk2-gap-review-receipt-v1",packageCode:plan.code,phase:p.phase,packetBlobSha256:p.packetBlobSha256,responseSha256:rawSha,previousReceiptSha256:previousSha,reviewType:"",priorExposure:"",records:p.ids.map(id=>({id,assessment:"",sourceAccess:"",evidence:[],finding:"",...(p.phase==="B"?{plausibleChoices:null}:{})}))};
}

function checkChain(plan,chain){
 const keys=(o,k)=>o&&typeof o==="object"&&!Array.isArray(o)&&Object.keys(o).sort().join(" ")===k.split(" ").sort().join(" ");
 const sha=s=>typeof s==="string"&&/^[a-f0-9]{64}$/.test(s),txt=(s,max)=>typeof s==="string"&&s.trim().length>0&&s.length<=max&&!/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/u.test(s);
 req(Array.isArray(chain)&&chain.length===3);
 let previous=null,missing=false,total=0;const phases=[];
 for(let i=0;i<3;i++){
  const p=plan.phases[i],item=chain[i];
  if(item===null){missing=true;phases.push({phase:p.phase,records:0,expected:p.ids.length,state:"MISSING"});continue}
  req(!missing&&keys(item,"receipt rawSha receiptSha")&&sha(item.rawSha)&&sha(item.receiptSha));
  const r=item.receipt;req(keys(r,"format packageCode phase packetBlobSha256 responseSha256 previousReceiptSha256 reviewType priorExposure records")&&r.format==="pvt-hsk2-gap-review-receipt-v1"&&r.packageCode===plan.code&&r.phase===p.phase&&r.packetBlobSha256===p.packetBlobSha256&&r.responseSha256===item.rawSha&&r.previousReceiptSha256===previous);
  req(["separate-ai","same-session-ai","human","unknown"].includes(r.reviewType)&&["yes","no","unknown"].includes(r.priorExposure)&&Array.isArray(r.records)&&r.records.length===p.ids.length);
  const seen=new Set(),counts={issues:0,unresolved:0,noIssueNoted:0,sourceConsulted:0},diag={missing:0,noMatch:0,single:0,multiple:0};
  for(const row of r.records){
   const choice=p.phase==="B";
   req(keys(row,"id assessment sourceAccess evidence finding"+(choice?" plausibleChoices":""))&&p.ids.includes(row.id)&&!seen.has(row.id));seen.add(row.id);
   req(["issue-noted","no-issue-noted","unresolved"].includes(row.assessment)&&["consulted","unavailable","not-consulted"].includes(row.sourceAccess)&&txt(row.finding,12000));
   req(Array.isArray(row.evidence)&&row.evidence.length<=12&&row.evidence.every(e=>txt(e,2000))&&(row.sourceAccess==="consulted"?row.evidence.length>0:row.evidence.length===0));
   if(row.assessment==="issue-noted")counts.issues++;else if(row.assessment==="unresolved")counts.unresolved++;else counts.noIssueNoted++;
   if(row.sourceAccess==="consulted")counts.sourceConsulted++;
   if(choice){
    const v=row.plausibleChoices;req(v===null||(Array.isArray(v)&&v.length<=3&&new Set(v).size===v.length&&v.every(k=>["A","B","C"].includes(k))));
    if(v===null||v.length!==1)req(row.assessment!=="no-issue-noted");
    if(v===null)diag.missing++;else if(v.length===0)diag.noMatch++;else if(v.length===1)diag.single++;else diag.multiple++;
   }
  }
  req(seen.size===p.ids.length);previous=item.receiptSha;total+=seen.size;
  phases.push({phase:p.phase,records:seen.size,expected:p.ids.length,state:"RECEIPT_INTEGRITY_ONLY",...counts,...(p.phase==="B"?{choiceDiagnostics:diag}:{})});
 }
 return {packageCode:plan.code,phases,totalRecords:total,sequenceComplete:total===122,recognitionOnlyPolicy:"unchanged-unscored",officialIndexMappingsConfirmed:0,approved:false,status:"RECEIPT INTEGRITY ONLY / NOT APPROVED"};
}

function selfTest(plan,batches,reverse,packets){
 const clone=x=>JSON.parse(JSON.stringify(x)),hex=c=>c.repeat(64),reject=fn=>{let bad=false;try{fn()}catch{bad=true}req(bad)};
 const filled=(i,prev)=>{const r=template(plan,i,hex(String(i+1)),prev);r.reviewType="same-session-ai";r.priorExposure="yes";for(const x of r.records){x.assessment="unresolved";x.sourceAccess="unavailable";x.finding="SYNTHETIC unresolved record."}return {receipt:r,rawSha:hex(String(i+1)),receiptSha:hex(["a","b","c"][i])}};
 const chain=[filled(0,null),filled(1,hex("a")),filled(2,hex("b"))];let positive=0,negative=0,packetNegative=0;
 for(const n of [0,1,2,3]){const r=checkChain(plan,chain.map((x,i)=>i<n?x:null));req(r.totalRecords===[0,64,93,122][n]&&r.sequenceComplete===(n===3)&&r.approved===false&&r.officialIndexMappingsConfirmed===0);positive++}
 const mix=clone(chain),b=mix[1].receipt.records;
 b[0].plausibleChoices=["B","A"];b[1].plausibleChoices=[];b[2].plausibleChoices=["C"];b[2].assessment="no-issue-noted";b[3].plausibleChoices=["A","B","C"];
 const report=checkChain(plan,mix);req(eq(report.phases[1].choiceDiagnostics,{missing:25,noMatch:1,single:1,multiple:2})&&report.approved===false);positive++;
 mix[1].receipt.records.reverse();req(eq(checkChain(plan,mix).phases[1].choiceDiagnostics,report.phases[1].choiceDiagnostics));positive++;
 for(const edit of [
  x=>x[0]=null,x=>x[1]=null,x=>x.pop(),x=>x[1].receipt.previousReceiptSha256=hex("f"),x=>x[0].rawSha=hex("e"),x=>x[0].receiptSha="bad",x=>x[0].receipt.packetBlobSha256=hex("e"),x=>x[0].receipt.phase="B",x=>x[0].receipt.packageCode="other",x=>x[0].receipt.approved=true,x=>x[0].receipt.reviewType="",x=>x[0].receipt.priorExposure="blind",x=>x[0].receipt.records.pop(),x=>x[2].receipt.records[0].id=x[2].receipt.records[1].id,x=>x[0].receipt.records[0].assessment="approved",x=>x[0].receipt.records[0].sourceAccess="consulted",x=>x[0].receipt.records[0].evidence=["not consulted"],x=>x[0].receipt.records[0].finding=" ",x=>x[0].receipt.records[0].score=100,x=>x[1].receipt.records[0].plausibleChoices=["D"],x=>x[1].receipt.records[0].plausibleChoices=["A","A"],x=>x[1].receipt.records[0].plausibleChoices="A",x=>x[1].receipt.records[0].assessment="no-issue-noted",x=>{x[1].receipt.records[0].assessment="no-issue-noted";x[1].receipt.records[0].plausibleChoices=[]},x=>{x[1].receipt.records[0].assessment="no-issue-noted";x[1].receipt.records[0].plausibleChoices=["A","B"]},x=>delete x[1].receipt.records[0].plausibleChoices,x=>x[2].receipt.records[0].plausibleChoices=[],x=>x[0].receipt.reviewerName="synthetic",x=>x[0].receipt.records[29].id="unknown-E1"
 ]){const v=clone(chain);edit(v);reject(()=>checkChain(plan,v));negative++}
 for(const [i,from,to] of [[0,"## R2-389-08","## R2-389-10"],[0,"我自己做饭。","你好。"],[0,"PDF 389 (in 386)","PDF 390 (in 387)"],[1,"Ai nấu cơm?","Changed prompt"],[1,"A. Người nói tự nấu","A. Người khác nấu"],[1,"Mã bộ:","Khóa dự kiến B: A\nMã bộ:"],[2,"Thứ tự B → chỉ số gốc: 0, 2, 1","Thứ tự B → chỉ số gốc: 0, 1, 2"],[2,"Pinyin tham chiếu: Wǒ zìjǐ zuò fàn.","Pinyin tham chiếu: Wrong"]]){
  req(packets[i].includes(from));const p=packets.slice();p[i]=p[i].replace(from,to);reject(()=>makePlan(batches,reverse,p));packetNegative++;
 }
 const changed=clone(batches);changed[0].items.find(x=>x.id==="R2-389-15").mode="formative-only";reject(()=>makePlan(changed,reverse,packets));packetNegative++;
 const altered=clone(reverse);altered.items.find(x=>x.id==="R2-389-08").state="direct";reject(()=>makePlan(batches,altered,packets));packetNegative++;
 return {receiptPositiveControls:positive,receiptNegativeControls:negative,packetNegativeControls:packetNegative};
}
const digest=b=>createHash('sha256').update(b).digest('hex'),blob=b=>createHash('sha256').update('blob '+b.length+'\0').update(b).digest('hex');
const decode=b=>new TextDecoder('utf-8',{fatal:true}).decode(b);
function inside(root,path){const r=relative(root,path);return r===''||(!isAbsolute(r)&&r!=='..'&&!r.startsWith('..'+sep))}
function privateDir(raw){const root=realpathSync(fileURLToPath(new URL('../',import.meta.url))),dir=realpathSync(raw);req(!inside(root,dir)&&lstatSync(dir).isDirectory());return dir}
function optional(dir,name){return optionalReviewResponseFile(join(dir,name))}
function pair(dir,phase){const raw=optional(dir,phase+'.txt'),rb=optional(dir,phase+'.json');if(!raw&&!rb)return null;req(raw&&rb);return {receipt:parseReviewJson(rb,maxBytes),rawSha:digest(raw),receiptSha:digest(rb)}}
try{
 const data=files.map(([p,pin])=>{const b=readFileSync(new URL('../'+p,import.meta.url));req(blob(b)===pin);return decode(b)});
 const batches=data.slice(0,3).map(JSON.parse),reverse=JSON.parse(data[3]),packets=data.slice(4),plan=makePlan(batches,reverse,packets),tests=selfTest(plan,batches,reverse,packets);
 req(tests.receiptPositiveControls===6&&tests.receiptNegativeControls===29&&tests.packetNegativeControls===10);
 const args=process.argv.slice(2);
 if(args.length===0)console.log(JSON.stringify({...tests,phaseRecordCounts:plan.phases.map(p=>p.ids.length),realResponsesChecked:0,status:'SYNTHETIC CONTROLS ONLY / NOT APPROVED'}));
 else if(args.length===2&&args[0]==='--check'){
  const dir=privateDir(args[1]);console.log(JSON.stringify(checkChain(plan,plan.phases.map(p=>pair(dir,p.phase)))));
 }else if(args.length===3&&args[0]==='--template'&&['A','B','C'].includes(args[1])){
  const i=['A','B','C'].indexOf(args[1]),dir=privateDir(args[2]),chain=plan.phases.map((p,j)=>j<i?pair(dir,p.phase):null);
  const prefix=checkChain(plan,chain);req(prefix.phases.slice(0,i).every(p=>p.state!=='MISSING'));
  for(let j=i+1;j<3;j++){const p=plan.phases[j].phase;req(!optional(dir,p+'.txt')&&!optional(dir,p+'.json'))}
  const p=plan.phases[i].phase;req(!optional(dir,p+'.json'));const raw=optional(dir,p+'.txt');req(raw);
  console.log(JSON.stringify(template(plan,i,digest(raw),i===0?null:chain[i-1].receiptSha),null,2));
 }else throw Error('invalid arguments');
}catch{console.error('BLOCKED: invalid package, private path, phase pair, receipt or sequence. No files changed.');process.exitCode=2;}
