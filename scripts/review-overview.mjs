// Local operator summary only. Never emit paths, receipt text or validator errors.
import {lstatSync,realpathSync} from 'node:fs';
import {isAbsolute,join,relative,sep} from 'node:path';

function inside(root,path){
 const rel=relative(root,path);
 return rel===''||(!isAbsolute(rel)&&rel!=='..'&&!rel.startsWith('..'+sep));
}

export function reviewOverview(packages,rawRoot,rawRepo,inspect){
 const repo=realpathSync(rawRepo),root=realpathSync(rawRoot);
 if(!lstatSync(root).isDirectory()||inside(repo,root))throw Error('Invalid overview directory');
 const rows=[];
 for(const [key,pack] of Object.entries(packages)){
  const expected=pack.counts.reduce((a,b)=>a+b,0);
  const blocked={key,packageCode:pack.code,expectedRecords:expected,receivedRecords:null,nextPhase:null,state:'BLOCKED',approved:false};
  try{
   const dir=join(root,key);
   // Use only direct, real child directories, not aliases to another package.
   if(!lstatSync(dir).isDirectory()||realpathSync(dir)!==dir||inside(repo,dir))throw Error('Invalid package directory');
   const status=inspect(key,dir);
   const next=status?.nextPhase;
   const index=next===null?3:['A','B','C'].indexOf(next);
   if(index<0||status?.packageCode!==pack.code||status.expectedRecords!==expected||status.approved!==false||
      status.receivedRecords!==pack.counts.slice(0,index).reduce((a,b)=>a+b,0))throw Error('Invalid status');
   rows.push({...blocked,receivedRecords:status.receivedRecords,nextPhase:next,state:next===null?'RECEIPT_SEQUENCE_COMPLETE':'AWAITING_STAGE'});
  }catch{rows.push(blocked)}
 }
 const blockedPackages=rows.filter(row=>row.state==='BLOCKED').length;
 const validatedReceivedRecords=rows.reduce((sum,row)=>sum+(row.receivedRecords??0),0);
 return {
  status:'RECEIPT INTEGRITY ONLY / NOT APPROVED',approved:false,
  expectedRecords:rows.reduce((sum,row)=>sum+row.expectedRecords,0),
  receivedRecords:blockedPackages?null:validatedReceivedRecords,validatedReceivedRecords,
  blockedPackages,completePackages:rows.filter(row=>row.state==='RECEIPT_SEQUENCE_COMPLETE').length,
  packages:rows
 };
}
