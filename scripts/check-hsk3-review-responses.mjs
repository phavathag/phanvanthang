// Standalone two-stage receipt gate; not part of the four-package overview.
import {readFileSync,lstatSync,realpathSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {join,relative,isAbsolute,sep,resolve} from 'node:path';
import {parseReviewJson} from './local-review-input.mjs';
import {optionalReviewResponseFile,REVIEW_RESPONSE_MAX_BYTES} from './read-review-response-file.mjs';

export const code='HSK3-MULTIPLE-READING-REVIEW-20261206-V1';
export const ids=Object.freeze(['506','551','589','591','704','722','731','844','875','981','992']);
const stages=Object.freeze(['A','B']);
const packets=Object.freeze([
 ['docs/hsk3-multiple-reading-independent-review/01-lexical.md','6639f9b26f3e6dcf6485e3aac814c654ccb833ded3e1a60375a8bbc60f8ee297'],
 ['docs/hsk3-multiple-reading-independent-review/02-comparison.md','e6b957000c9b92cdef5be70baafdb99ac931f488cfe17f93e23e81852a1ac3fc']
].map(Object.freeze));
const format='pvt-hsk3-sense-review-receipt-v1';
const req=(ok,msg)=>{if(!ok)throw Error(msg)};
const keys=(obj,expected)=>obj&&typeof obj==='object'&&!Array.isArray(obj)&&Object.keys(obj).sort().join(' ')===expected.split(' ').sort().join(' ');
const sha=x=>typeof x==='string'&&/^[0-9a-f]{64}$/.test(x);
const text=(x,max)=>typeof x==='string'&&x.trim().length>0&&x.length<=max&&!/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/u.test(x);
const digest=b=>createHash('sha256').update(b).digest('hex');
const blob=b=>createHash('sha256').update('blob '+b.length+'\0').update(b).digest('hex');
function date(x){return typeof x==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(x)&&!Number.isNaN(Date.parse(x))&&new Date(x).toISOString().slice(0,10)===x}
export function makeTemplate(phase,rawSha,previous){
 const i=stages.indexOf(phase);
 req(i>=0&&sha(rawSha)&&(i===0?previous===null:sha(previous)),'template binding');
 return {format,packageCode:code,phase,packetBlobSha256:packets[i][1],responseSha256:rawSha,previousReceiptSha256:previous,receivedDate:'',reviewType:'',priorExposure:i===1?'yes':'',records:ids.map(id=>({id,decision:'',sourceAccess:'',evidence:[],finding:''}))};
}
export function checkChain(chain){
 req(Array.isArray(chain)&&chain.length===2,'phase count');
 let previous=null,next=null,total=0;const phases=[];
 for(const [i,phase] of stages.entries()){
  const item=chain[i];
  if(item===null){if(next===null)next=phase;phases.push({phase,expected:ids.length,records:0,state:'MISSING'});continue}
  req(next===null&&keys(item,'receipt rawSha receiptSha')&&sha(item.rawSha)&&sha(item.receiptSha),'phase order or hashes');
  const r=item.receipt;
  req(keys(r,'format packageCode phase packetBlobSha256 responseSha256 previousReceiptSha256 receivedDate reviewType priorExposure records')&&r.format===format&&r.packageCode===code&&r.phase===phase&&r.packetBlobSha256===packets[i][1]&&r.responseSha256===item.rawSha&&r.previousReceiptSha256===previous,'receipt binding');
  req(date(r.receivedDate)&&['separate-ai','same-session-ai','human','unknown'].includes(r.reviewType)&&['yes','no','unknown'].includes(r.priorExposure)&&(i===0||r.priorExposure==='yes'),'review declaration');
  req(Array.isArray(r.records)&&r.records.length===ids.length,'record count');
  const seen=new Set(),counts={hold:0,reviewedDraft:0,keepAsDraft:0,reviseDraft:0,sourceConsulted:0};
  for(const row of r.records){
   req(keys(row,'id decision sourceAccess evidence finding')&&ids.includes(row.id)&&!seen.has(row.id),'record identity');seen.add(row.id);
   req((i===0?['REVIEWED_DRAFT','HOLD']:['KEEP_AS_DRAFT','REVISE_DRAFT','HOLD']).includes(row.decision)&&['consulted','partial','unavailable','not-consulted'].includes(row.sourceAccess)&&text(row.finding,12000),'record declaration');
   req(Array.isArray(row.evidence)&&row.evidence.length<=12&&row.evidence.every(x=>text(x,2000))&&(['consulted','partial'].includes(row.sourceAccess)?row.evidence.length>0:row.evidence.length===0),'evidence locators');
   req(row.sourceAccess==='consulted'||row.decision==='HOLD','missing source requires HOLD');
   counts[{HOLD:'hold',REVIEWED_DRAFT:'reviewedDraft',KEEP_AS_DRAFT:'keepAsDraft',REVISE_DRAFT:'reviseDraft'}[row.decision]]++;
   if(row.sourceAccess==='consulted')counts.sourceConsulted++;
  }
  previous=item.receiptSha;total+=seen.size;
  phases.push({phase,expected:ids.length,records:seen.size,state:'RECEIPT_INTEGRITY_ONLY',...counts});
 }
 return {packageCode:code,expectedRecords:ids.length*2,totalRecords:total,phases,nextPhase:next,sequenceComplete:next===null,approved:false,status:'RECEIPT INTEGRITY ONLY / NOT IMPORTED / NOT APPROVED'};
}
const readRepo=p=>readFileSync(new URL('../'+p,import.meta.url));
function readPackets(){return packets.map(([p,pin])=>{const b=readRepo(p);req(blob(b)===pin,'packet changed');return b})}
function inside(root,path){const r=relative(root,path);return r===''||(!isAbsolute(r)&&r!=='..'&&!r.startsWith('..'+sep))}
function openPrivate(raw){
 const root=realpathSync(fileURLToPath(new URL('../',import.meta.url))),dir=realpathSync(raw);
 req(!inside(root,dir)&&lstatSync(dir).isDirectory(),'private directory must be outside checkout');return dir;
}
const optional=(dir,name)=>optionalReviewResponseFile(join(dir,name));
function pair(dir,phase){
 const raw=optional(dir,phase+'.txt'),receipt=optional(dir,phase+'.json');
 if(raw===null&&receipt===null)return null;
 req(raw!==null&&receipt!==null,'incomplete phase pair');
 return {receipt:parseReviewJson(receipt,REVIEW_RESPONSE_MAX_BYTES),rawSha:digest(raw),receiptSha:digest(receipt)};
}
function main(args){
 const [command,phaseOrDir,maybeDir]=args;
 req((command==='--check'&&args.length===2)||(['--template','--open'].includes(command)&&args.length===3&&stages.includes(phaseOrDir)),'arguments');
 const packetBytes=readPackets();
 const dir=openPrivate(command==='--check'?phaseOrDir:maybeDir);
 if(command==='--template'){
  const i=stages.indexOf(phaseOrDir);
  const chain=stages.map((phase,j)=>j<i?pair(dir,phase):null);
  req(checkChain(chain).nextPhase===phaseOrDir,'previous stage missing');
  for(const later of stages.slice(i+1))req(!optional(dir,later+'.txt')&&!optional(dir,later+'.json'),'later phase exists');
  req(optional(dir,phaseOrDir+'.json')===null,'existing receipt');
  const raw=optional(dir,phaseOrDir+'.txt');req(raw!==null,'save raw response first');
  console.log(JSON.stringify(makeTemplate(phaseOrDir,digest(raw),i===0?null:chain[i-1].receiptSha),null,2));return;
 }
 const status=checkChain(stages.map(phase=>pair(dir,phase)));
 if(command==='--check'){console.log(JSON.stringify(status));return}
 req(status.nextPhase===phaseOrDir,'stage not available');
 process.stdout.write(packetBytes[stages.indexOf(phaseOrDir)]);
}
if(process.argv[1]&&pathToFileURL(resolve(process.argv[1])).href===import.meta.url){
 try{main(process.argv.slice(2))}catch{console.error('BLOCKED: invalid package, private path, phase pair, receipt or sequence. No files changed.');process.exitCode=2;}
}
