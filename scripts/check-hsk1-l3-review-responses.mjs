// Development-only: HSK1 L3 staged review receipt intake; no grading.
import {readFileSync,lstatSync,realpathSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {join,relative,isAbsolute,sep} from 'node:path';
import {parseReviewJson} from './local-review-input.mjs';
import {optionalReviewResponseFile,REVIEW_RESPONSE_MAX_BYTES as maxBytes} from './read-review-response-file.mjs';
const files=[["docs/HSK1_LISTENING_COMPOSED_QA.json","66b561c53b0269e61bb0e42d7e07b087601c44d20e1fd62b0aa0bbf28ba5cbf2"],["docs/hsk1-l3-independent-review/01-pictures.md","90a982c9abd2d2bd2edbe985899e01afea7e2abaa5ef5d9a1fd99bd9c10e6915"],["docs/hsk1-l3-independent-review/02-dialogues.md","e79945b3bec5a6299f574a1d986477c3fd0a5339adf919d914346c81fa468d36"],["docs/hsk1-l3-independent-review/03-pinyin.md","db8281c8f108429f52b1c1dca075c616c558180cdddd62045569c82b01ab1ad6"],["docs/hsk1-listening-l3-assets/a.svg","69dd265568018afe3092a30759640baf0b92aa445af0691cb874dcacc525591c"],["docs/hsk1-listening-l3-assets/b.svg","e01cdd328e0401d9c754201f5b018d108f3509b1d2177fcab08f498c8434e465"],["docs/hsk1-listening-l3-assets/c.svg","242c7ee38cc021ee7cf5257369019a6b00042ac7505cbb9625fb9b22fa2177c7"],["docs/hsk1-listening-l3-assets/d.svg","20e2dccd1626b456308e2d63f4ff7129eca737576ad25c7f872dcf65f0cf92e9"],["docs/hsk1-listening-l3-assets/e.svg","0a3f735c2e67b438ea0881b5874ce68269a83ce0cfe0d55bfc41d34b5b6f7e9f"],["docs/hsk1-listening-l3-assets/f.svg","24be6d217a44143ddd8be0fbcbf931261a82a006f23c0701239f4ad24d2ffcba"]];
const code="HSK1-L3-REVIEW-20261205-V1";
function req(ok){if(!ok)throw Error("invalid review packet or receipt")}

function eq(a,b){return JSON.stringify(a)===JSON.stringify(b)}

function makePlan(source,packets,assets){
 const labels=["A","B","C","D","E","F"],items=["example","11","12","13","14","15"],headings=["Ví dụ",...items.slice(1).map(x=>"Câu "+x)];
 req(source.status==="qa-only-not-applied-to-source"&&source.approval==="NOT IMPORTED / NOT APPROVED"&&Object.keys(source.gates).length===10&&Object.values(source.gates).every(x=>x==="pending"));
 const ap=source.audioPolicy;
 req(ap.status==="script-only"&&ap.renderedAudio===false&&ap.localVoiceVerified===false&&ap.remoteFallbackAllowed===false&&ap.playbackCount===null&&ap.timingVerified===false);
 const p=source.parts.filter(x=>x.part===3);req(p.length===1&&p[0].kind==="shared-picture-bank-dialogue-matching");
 const bank=p[0].bank,rows=[p[0].example,...p[0].items];
 req(eq(bank.map(x=>x.id),labels)&&eq(rows.map(x=>x.slot),[null,11,12,13,14,15])&&rows.every(x=>x.audio===null&&eq(x.turns.map(t=>t.speaker),["speaker1","speaker2"])));
 req(new Set(rows.map(x=>x.id)).size===6);
 req(assets.length===6&&packets.length===3);
 for(let i=0;i<6;i++){
  const b=bank[i],s=assets[i];req(b.path===files[4+i][0]&&b.gitBlob===files[4+i][1]&&b.rights==="pending-owner-review"&&b.width===240&&b.height===200&&/^[\x00-\x7f]+$/.test(s)&&s.length===b.bytes&&s.startsWith('<svg xmlns="http://www.w3.org/2000/svg" width="240" height="200" viewBox="0 0 240 200">'));
 }
 const [a,b,c]=packets;
 req(eq([...a.matchAll(/^## Hình ([A-F])$/gm)].map(m=>m[1]),labels));
 req(eq([...a.matchAll(/^!\[Hình ([A-F])\]\(\.\.\/hsk1-listening-l3-assets\/([a-f])\.svg\)$/gm)].map(m=>[m[1],m[2]]),labels.map(x=>[x,x.toLowerCase()])));
 for(const s of [b,c])req(eq([...s.matchAll(/^## (.+)$/gm)].map(m=>m[1]),headings));
 req(!/^Pinyin:/m.test(a+"\n"+b)&&!/^Người [12]:/m.test(a));
 const leak=/sourceAnswerId|correctDisplayId|feedbackVi|referenceIds|pvt-hsk1-listening-pilot|HSK1_LISTENING_COMPOSED_QA|altVi|Đáp án gốc:/u;
 req(packets.every(s=>!leak.test(s)&&bank.every(o=>!s.includes(o.altVi))));
 const bParts=b.split(/^## (?:Ví dụ|Câu 1[1-5])\n/gm).slice(1),cParts=c.split(/^## (?:Ví dụ|Câu 1[1-5])\n/gm).slice(1);
 for(let i=0;i<6;i++){
  const turns=rows[i].turns;
  req(eq([...bParts[i].matchAll(/^Người ([12]): (.+)$/gm)].map(m=>[m[1],m[2]]),turns.map((t,j)=>[String(j+1),t.text.zh])));
  req(eq([...cParts[i].matchAll(/^Người ([12]): (.+)\n\nPinyin: (.+)$/gm)].map(m=>[m[1],m[2],m[3]]),turns.map((t,j)=>[String(j+1),t.text.zh,t.text.pinyin])));
 }
 return {code,phases:[{phase:"A",packetBlobSha256:files[1][1],ids:labels.map(x=>"image-"+x)},{phase:"B",packetBlobSha256:files[2][1],ids:[...items,"bank"]},{phase:"C",packetBlobSha256:files[3][1],ids:items.flatMap(x=>[x+"/speaker1",x+"/speaker2"])}]};
}

function isChoiceRow(p,id){return p==="B"&&id!=="bank"}

function template(plan,i,rawSha,previousSha){
 const p=plan.phases[i];req(p);
 return {format:"pvt-hsk1-l3-review-receipt-v1",packageCode:plan.code,phase:p.phase,packetBlobSha256:p.packetBlobSha256,responseSha256:rawSha,previousReceiptSha256:previousSha,reviewType:"",priorExposure:"",records:p.ids.map(id=>({id,assessment:"",sourceAccess:"",evidence:[],finding:"",...(isChoiceRow(p.phase,id)?{firstPass:null,secondPass:null}:{})}))};
}

function checkChain(plan,chain){
 const keys=(o,k)=>o&&typeof o==="object"&&!Array.isArray(o)&&Object.keys(o).sort().join(" ")===k.split(" ").sort().join(" ");
 const sha=s=>typeof s==="string"&&/^[a-f0-9]{64}$/.test(s),txt=(s,max)=>typeof s==="string"&&s.trim().length>0&&s.length<=max&&!/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/u.test(s);
 const choices=v=>v===null||(Array.isArray(v)&&v.length<=6&&new Set(v).size===v.length&&v.every(x=>typeof x==="string"&&["A","B","C","D","E","F"].includes(x)));
 req(Array.isArray(chain)&&chain.length===3);
 let previous=null,missing=false,total=0;const phases=[];
 for(let i=0;i<3;i++){
  const p=plan.phases[i],item=chain[i];
  if(item===null){missing=true;phases.push({phase:p.phase,records:0,expected:p.ids.length,state:"MISSING"});continue}
  req(!missing&&keys(item,"receipt rawSha receiptSha")&&sha(item.rawSha)&&sha(item.receiptSha));
  const r=item.receipt;
  req(keys(r,"format packageCode phase packetBlobSha256 responseSha256 previousReceiptSha256 reviewType priorExposure records")&&r.format==="pvt-hsk1-l3-review-receipt-v1"&&r.packageCode===plan.code&&r.phase===p.phase&&r.packetBlobSha256===p.packetBlobSha256&&r.responseSha256===item.rawSha&&r.previousReceiptSha256===previous);
  req(["separate-ai","same-session-ai","human","unknown"].includes(r.reviewType)&&["yes","no","unknown"].includes(r.priorExposure)&&Array.isArray(r.records)&&r.records.length===p.ids.length);
  const seen=new Set(),counts={issues:0,unresolved:0,noIssueNoted:0,sourceConsulted:0};
  const diag={firstPassMissing:0,secondPassMissing:0,firstPassNoMatch:0,secondPassNoMatch:0,firstPassAmbiguous:0,secondPassAmbiguous:0,changedChoiceSets:0,secondPassRepeatedSingletons:0};
  const singles=new Set();
  for(const row of r.records){
   const special=isChoiceRow(p.phase,row.id);
   req(keys(row,"id assessment sourceAccess evidence finding"+(special?" firstPass secondPass":""))&&p.ids.includes(row.id)&&!seen.has(row.id));seen.add(row.id);
   req(["issue-noted","no-issue-noted","unresolved"].includes(row.assessment)&&["consulted","unavailable","not-consulted"].includes(row.sourceAccess)&&txt(row.finding,12000));
   req(Array.isArray(row.evidence)&&row.evidence.length<=12&&row.evidence.every(e=>txt(e,2000))&&(row.sourceAccess==="consulted"?row.evidence.length>0:row.evidence.length===0));
   if(row.assessment==="issue-noted")counts.issues++;else if(row.assessment==="unresolved")counts.unresolved++;else counts.noIssueNoted++;
   if(row.sourceAccess==="consulted")counts.sourceConsulted++;
   if(special){
    const a=row.firstPass,b=row.secondPass;req(choices(a)&&choices(b)&&!(a===null&&b!==null));
    if(a===null||b===null)req(row.assessment==="unresolved"||row.assessment==="issue-noted");
    for(const [v,name] of [[a,"firstPass"],[b,"secondPass"]]){if(v===null)diag[name+"Missing"]++;else if(v.length===0)diag[name+"NoMatch"]++;else if(v.length>1)diag[name+"Ambiguous"]++}
    if(a!==null&&b!==null&&!eq([...a].sort(),[...b].sort()))diag.changedChoiceSets++;
    if(b?.length===1){if(singles.has(b[0]))diag.secondPassRepeatedSingletons++;singles.add(b[0]);}
   }
  }
  req(seen.size===p.ids.length);previous=item.receiptSha;total+=seen.size;
  phases.push({phase:p.phase,records:seen.size,expected:p.ids.length,state:"RECEIPT_INTEGRITY_ONLY",...counts,...(p.phase==="B"?{choiceDiagnostics:diag}:{})});
 }
 return {packageCode:plan.code,phases,totalRecords:total,sequenceComplete:total===25,approved:false,status:"RECEIPT INTEGRITY ONLY / NOT APPROVED"};
}

function selfTest(plan,source,packets,assets){
 const clone=x=>JSON.parse(JSON.stringify(x)),hex=c=>c.repeat(64),reject=fn=>{let bad=false;try{fn()}catch{bad=true}req(bad)};
 const filled=(i,prev)=>{const r=template(plan,i,hex(String(i+1)),prev);r.reviewType="same-session-ai";r.priorExposure="yes";for(const x of r.records){x.assessment="unresolved";x.sourceAccess="unavailable";x.finding="SYNTHETIC unresolved record."}return {receipt:r,rawSha:hex(String(i+1)),receiptSha:hex(["a","b","c"][i])}};
 const chain=[filled(0,null),filled(1,hex("a")),filled(2,hex("b"))];let positive=0,negative=0,packetNegative=0;
 for(const n of [0,1,2,3]){const r=checkChain(plan,chain.map((x,i)=>i<n?x:null));req(r.totalRecords===[0,6,13,25][n]&&r.sequenceComplete===(n===3)&&r.approved===false);positive++}
 const mixed=clone(chain),b=mixed[1].receipt.records;
 Object.assign(b[0],{firstPass:["A","B"],secondPass:["B"]});Object.assign(b[1],{firstPass:[],secondPass:[]});Object.assign(b[2],{firstPass:["B"],secondPass:["B"]});Object.assign(b[3],{firstPass:["C","D"],secondPass:["D","C"]});Object.assign(b[4],{firstPass:["E"],secondPass:null});
 const r=checkChain(plan,mixed);req(eq(r.phases[1].choiceDiagnostics,{firstPassMissing:1,secondPassMissing:2,firstPassNoMatch:1,secondPassNoMatch:1,firstPassAmbiguous:2,secondPassAmbiguous:1,changedChoiceSets:1,secondPassRepeatedSingletons:1})&&r.approved===false);positive++;
 mixed[1].receipt.records.reverse();req(eq(checkChain(plan,mixed).phases[1].choiceDiagnostics,r.phases[1].choiceDiagnostics));positive++;
 for(const edit of [
  x=>x[0]=null,x=>x[1]=null,x=>x.pop(),x=>x[1].receipt.previousReceiptSha256=hex("f"),x=>x[0].rawSha=hex("e"),x=>x[0].receiptSha="bad",x=>x[0].receipt.packetBlobSha256=hex("e"),x=>x[0].receipt.phase="B",x=>x[0].receipt.packageCode="other",x=>x[0].receipt.approved=true,x=>x[0].receipt.reviewType="",x=>x[0].receipt.priorExposure="blind",x=>x[0].receipt.records.pop(),x=>x[2].receipt.records[0].id=x[2].receipt.records[1].id,x=>x[0].receipt.records[0].assessment="approved",x=>x[0].receipt.records[0].sourceAccess="consulted",x=>x[0].receipt.records[0].evidence=["not consulted"],x=>x[0].receipt.records[0].finding=" ",x=>x[0].receipt.records[0].score=100,x=>x[1].receipt.records[0].firstPass=["G"],x=>x[1].receipt.records[0].firstPass=["A","A"],x=>x[1].receipt.records[0].firstPass="A",x=>x[1].receipt.records[0].secondPass=["B"],x=>x[1].receipt.records[0].assessment="no-issue-noted",x=>x[1].receipt.records[6].firstPass=[],x=>delete x[1].receipt.records[0].secondPass,x=>x[2].receipt.records[0].firstPass=[],x=>x[0].receipt.reviewerName="synthetic"
 ]){const v=clone(chain);edit(v);reject(()=>checkChain(plan,v));negative++}
 for(const [i,from,to] of [[0,"## Hình A","## Hình B"],[0,"assets/a.svg","assets/b.svg"],[1,"你想吃什么？","你好。"],[1,"## Câu 11","## Câu 12"],[1,"Mã phiên:","Pinyin: synthetic\nMã phiên:"],[2,"Nǐ xiǎng chī shénme?","Wrong pinyin"],[2,"Người 2: 我想吃米饭。","Người 1: 我想吃米饭。"],[2,"Mã phiên:","feedbackVi: synthetic\nMã phiên:"]]){
  req(packets[i].includes(from));const p=packets.slice();p[i]=p[i].replace(from,to);reject(()=>makePlan(source,p,assets));packetNegative++;
 }
 const changed=assets.slice();changed[0]+=" ";reject(()=>makePlan(source,packets,changed));packetNegative++;
 const altered=clone(source);altered.gates.audioReview="pass";reject(()=>makePlan(altered,packets,assets));packetNegative++;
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
 const source=JSON.parse(data[0]),packets=data.slice(1,4),assets=data.slice(4),plan=makePlan(source,packets,assets),tests=selfTest(plan,source,packets,assets);
 req(tests.receiptPositiveControls===6&&tests.receiptNegativeControls===28&&tests.packetNegativeControls===10);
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
