// Local operator summary only. Never emit paths, receipt text or validator errors.
import {lstatSync,realpathSync} from 'node:fs';
import {isAbsolute,join,relative,sep} from 'node:path';

function inside(root,path){
 const rel=relative(root,path);
 return rel===''||(!isAbsolute(rel)&&rel!=='..'&&!rel.startsWith('..'+sep));
}

const declarationKeys=['issues','unresolved','noIssueNoted','sourceConsulted'];
const emptyDeclarations=()=>Object.fromEntries(declarationKeys.map(key=>[key,0]));
function checkedDeclarations(value,records){
 if(!Number.isSafeInteger(records)||records<0||!value||declarationKeys.some(key=>
  !Number.isSafeInteger(value[key])||value[key]<0||value[key]>records)||
  value.issues+value.unresolved+value.noIssueNoted!==records)throw Error('Invalid declaration counts');
 return {...Object.fromEntries(declarationKeys.map(key=>[key,value[key]])),sourceNotConsulted:records-value.sourceConsulted};
}
function addDeclarations(total,counts){
 for(const key of declarationKeys)total[key]+=counts[key];
 return total;
}
// Only aggregate declarations from receipt-integrity rows, never infer an approval.
// The dispatcher first validates the package code, phase order and expected counts.
export function reviewDeclarationCounts(phases){
 const total=emptyDeclarations();let records=0;
 for(const row of phases){
  if(row.state==='MISSING'&&row.records===0)continue;
  if(row.state!=='RECEIPT_INTEGRITY_ONLY')throw Error('Invalid declaration phase');
  addDeclarations(total,checkedDeclarations(row,row.records));records+=row.records;
 }
 return checkedDeclarations(total,records);
}

export function reviewOverview(packages,rawRoot,rawRepo,inspect,details=false){
 const repo=realpathSync(rawRepo),root=realpathSync(rawRoot);
 if(!lstatSync(root).isDirectory()||inside(repo,root))throw Error('Invalid overview directory');
 const rows=[];
 for(const [key,pack] of Object.entries(packages)){
  const expected=pack.counts.reduce((a,b)=>a+b,0);
  const blocked={key,packageCode:pack.code,expectedRecords:expected,receivedRecords:null,nextPhase:null,state:'BLOCKED',approved:false,...(details?{declarations:null}:{})};
  try{
   const dir=join(root,key);
   // Use only direct, real child directories, not aliases to another package.
   if(!lstatSync(dir).isDirectory()||realpathSync(dir)!==dir||inside(repo,dir))throw Error('Invalid package directory');
   const status=inspect(key,dir);
   const next=status?.nextPhase;
   const index=next===null?3:['A','B','C'].indexOf(next);
   if(index<0||status?.packageCode!==pack.code||status.expectedRecords!==expected||status.approved!==false||
      status.receivedRecords!==pack.counts.slice(0,index).reduce((a,b)=>a+b,0))throw Error('Invalid status');
   const declarations=details?checkedDeclarations(status.declarations,status.receivedRecords):null;
   rows.push({...blocked,receivedRecords:status.receivedRecords,nextPhase:next,state:next===null?'RECEIPT_SEQUENCE_COMPLETE':'AWAITING_STAGE',...(details?{declarations}:{})});
  }catch{rows.push(blocked)}
 }
 const blockedPackages=rows.filter(row=>row.state==='BLOCKED').length;
 const validatedReceivedRecords=rows.reduce((sum,row)=>sum+(row.receivedRecords??0),0);
 const result={
  status:'RECEIPT INTEGRITY ONLY / NOT APPROVED',approved:false,
  expectedRecords:rows.reduce((sum,row)=>sum+row.expectedRecords,0),
  receivedRecords:blockedPackages?null:validatedReceivedRecords,validatedReceivedRecords,
  blockedPackages,completePackages:rows.filter(row=>row.state==='RECEIPT_SEQUENCE_COMPLETE').length,
  packages:rows
 };
 if(details){
  const validated=checkedDeclarations(rows.reduce((total,row)=>row.declarations?addDeclarations(total,row.declarations):total,emptyDeclarations()),validatedReceivedRecords);
  result.declarations=blockedPackages?null:validated;
  result.validatedDeclarations=validated;
 }
 return result;
}
