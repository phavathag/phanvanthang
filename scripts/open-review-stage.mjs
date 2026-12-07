// Development-only: print the next review stage, never raw responses or operator keys for later stages.
import {spawnSync} from 'node:child_process';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
import {reviewOverview,reviewDeclarationCounts} from './review-overview.mjs';
import {reviewChoiceDiagnostics} from './review-choice-diagnostics.mjs';
export const PACKAGES={
  "foundation": {
    "code": "FOUNDATION-05-06-REVIEW-20261205-V1",
    "counts": [
      12,
      12,
      14
    ],
    "validator": "scripts/check-foundation-review-responses.mjs",
    "packets": [
      {
        "path": "docs/foundation-05-06-independent-review/01-lexical.md",
        "sha": "35190b1ded077e492762a5669af70b35cfdfa45224e75e186a1ae7a32eb3b1c7"
      },
      {
        "path": "docs/foundation-05-06-independent-review/02-questions.md",
        "sha": "3e566d8fc70808bc69ee88a420a8759b419e089189dbe4b316c7b96c297789aa"
      },
      {
        "path": "docs/foundation-05-06-independent-review/03-comparison.md",
        "sha": "3e807ae3c5c56f133c7bfd0df6dad78559755b0ade0725dccfb99d17b1dc8965"
      }
    ]
  },
  "hsk1-l3": {
    "code": "HSK1-L3-REVIEW-20261205-V1",
    "counts": [
      6,
      7,
      12
    ],
    "validator": "scripts/check-hsk1-l3-review-responses.mjs",
    "packets": [
      {
        "path": "docs/hsk1-l3-independent-review/01-pictures.md",
        "sha": "90a982c9abd2d2bd2edbe985899e01afea7e2abaa5ef5d9a1fd99bd9c10e6915"
      },
      {
        "path": "docs/hsk1-l3-independent-review/02-dialogues.md",
        "sha": "e79945b3bec5a6299f574a1d986477c3fd0a5339adf919d914346c81fa468d36"
      },
      {
        "path": "docs/hsk1-l3-independent-review/03-pinyin.md",
        "sha": "db8281c8f108429f52b1c1dca075c616c558180cdddd62045569c82b01ab1ad6"
      }
    ]
  },
  "hsk2-gap": {
    "code": "HSK2-GAP-REVIEW-20261205-V1",
    "counts": [
      64,
      29,
      29
    ],
    "validator": "scripts/check-hsk2-gap-review-responses.mjs",
    "packets": [
      {
        "path": "docs/hsk2-gap-independent-review/01-scope.md",
        "sha": "9ac9d54b557a61ccddabd65a98dd1d615f9361f128f1de416a5d7084c73497a6"
      },
      {
        "path": "docs/hsk2-gap-independent-review/02-questions.md",
        "sha": "cd5a34154f3e0f42713cb8bbbd3dfed7861f83b8a53f9c7901d599a170e4a861"
      },
      {
        "path": "docs/hsk2-gap-independent-review/03-comparison.md",
        "sha": "b5ee0cc4c608c4ea6119f43df728771b42533ac001734b538104e1a42b10fde0"
      }
    ]
  },
  "hsk2-evidence": {
    "code": "HSK2-EVIDENCE-REVIEW-20261205-V1",
    "counts": [
      8,
      15,
      15
    ],
    "validator": "scripts/check-hsk2-evidence-review-responses.mjs",
    "packets": [
      {
        "path": "docs/hsk2-evidence-independent-review/01-sentences.md",
        "sha": "8cd20022cfab88083cd0b83e8c68d690473328b4e2f6ff89fe49bb2708256e3a"
      },
      {
        "path": "docs/hsk2-evidence-independent-review/02-context-scope.md",
        "sha": "882240cbe6786f2e09377603f23165551e66f2ce132ec08bb721ca1884191e05"
      },
      {
        "path": "docs/hsk2-evidence-independent-review/03-reconciliation.md",
        "sha": "fae708668375e801f65a9cb7ee1bbd192be9539eb8d5367c36781bfa2036fb64"
      }
    ]
  }
};
export function nextReviewPhase(result,pack){
 const fail=()=>{throw Error('Invalid receipt summary')};
 if(!result||result.packageCode!==pack.code||result.approved!==false||
   !Array.isArray(result.phases)||result.phases.length!==3)fail();
 let next=null,total=0;
 const stages=['A','B','C'];
 for(const [i,row] of result.phases.entries()){
   if(!row||row.phase!==stages[i]||row.expected!==pack.counts[i])fail();
   if(row.state==='MISSING'&&row.records===0){if(next===null)next=stages[i];}
   else if(row.state==='RECEIPT_INTEGRITY_ONLY'&&row.records===pack.counts[i]&&next===null){total+=row.records;}
   else fail();
 }
 if(result.totalRecords!==total||result.sequenceComplete!==(next===null))fail();
 return {packageCode:pack.code,expectedRecords:pack.counts.reduce((a,b)=>a+b,0),receivedRecords:total,nextPhase:next,approved:false,status:'RECEIPT INTEGRITY ONLY / NOT APPROVED'};
}
// Report only count fields after validating the same contiguous receipt prefix.
// A missing stage has no declarations; it is not a review with zero findings.
export function detailedReviewStatus(result,pack){
 const status=nextReviewPhase(result,pack);
 const phases=result.phases.map(row=>({
  phase:row.phase,state:row.state,expectedRecords:row.expected,receivedRecords:row.records,
  declarations:row.state==='MISSING'?null:reviewDeclarationCounts([row])
 }));
 return {...status,declarations:reviewDeclarationCounts(result.phases),phases};
}
export function selectReviewPhase(result,pack,phase){
 const status=nextReviewPhase(result,pack);
 if(!['A','B','C'].includes(phase)||status.nextPhase!==phase)throw Error('Stage not available');
 return pack.packets['ABC'.indexOf(phase)];
}
function checkedReceipt(pack,dir){
 const checked=spawnSync(process.execPath,[fileURLToPath(new URL('../'+pack.validator,import.meta.url)),'--check',dir],{encoding:'utf8',timeout:30000,maxBuffer:1024*1024,windowsHide:true});
 if(checked.error||checked.status!==0||checked.signal||checked.stderr||!checked.stdout)throw Error('Receipt validation failed');
 return JSON.parse(checked.stdout);
}
function main(args){
 const [command,key,...rest]=args;
 if(command==='--overview'){
  const details=args.length===3&&rest[0]==='--details';
  if((args.length!==2&&!details)||!key||key.startsWith('-'))throw Error('Invalid overview arguments');
  const overview=reviewOverview(PACKAGES,key,fileURLToPath(new URL('../',import.meta.url)),(packageKey,dir)=>{
   const pack=PACKAGES[packageKey],result=checkedReceipt(pack,dir);
   const status=nextReviewPhase(result,pack);
   return details?{...status,declarations:reviewDeclarationCounts(result.phases)}:status;
  },details);
  console.log(JSON.stringify(overview));
  if(overview.blockedPackages)process.exitCode=2;
  return;
 }
 const statusDetails=command==='--status'&&rest.length===2&&rest[1]==='--details';
 const statusChoices=command==='--status'&&rest.length===2&&rest[1]==='--choices';
 if(!Object.hasOwn(PACKAGES,key)||!['--status','--phase'].includes(command)||
   (command==='--status'?rest.length!==1&&!statusDetails&&!statusChoices:rest.length!==2)||
   (statusChoices&&!['hsk1-l3','hsk2-gap'].includes(key)))throw Error('Invalid arguments');
 const pack=PACKAGES[key],dir=command==='--status'?rest[0]:rest[1];
 if(!dir||dir.startsWith('-'))throw Error('Invalid directory');
 const result=checkedReceipt(pack,dir);
 if(command==='--status'){
   const status=statusDetails?detailedReviewStatus(result,pack):nextReviewPhase(result,pack);
   console.log(JSON.stringify(statusChoices?{...status,choiceDiagnostics:reviewChoiceDiagnostics(key,result.phases[1])}:status));
   return;
 }
 const packet=selectReviewPhase(result,pack,rest[0]);
 const bytes=readFileSync(new URL('../'+packet.path,import.meta.url));
 const digest=createHash('sha256').update('blob '+bytes.length+'\0').update(bytes).digest('hex');
 if(digest!==packet.sha)throw Error('Packet changed');
 process.stdout.write(bytes);
}
if(process.argv[1]&&pathToFileURL(resolve(process.argv[1])).href===import.meta.url){
 try{main(process.argv.slice(2));}catch{console.error('BLOCKED: invalid package, receipt sequence or requested stage. No files changed.');process.exitCode=2;}
}
