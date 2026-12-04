// Read-only candidate comparison of committed Git trees; not build/ZIP/device approval.
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
const candidate='bd5690f953054e71bcec79bb420efb2410510edc0abdea2209fc70479f4c626f',baseTree='585afc259d201ae54c4095cfc15ff4638c982fae83ee98d6fb454a60c1795a75',MANIFEST_BLOB='44e1f41a243e59ae2541e1b323886ee57cbce0eba4fb5bad71ff6819ecdf6d29';
const buildScripts=["scripts/build-v3-preview.mjs","scripts/fsrs-bundle.mjs","scripts/preview-release.mjs","scripts/pwa-release.py","scripts/sync-core.mjs","scripts/verify-architecture-lock.mjs"];
function scope(path){return buildScripts.includes(path)||(!["docs/","tests/","scripts/",".github/"].some(x=>path.startsWith(x))&&!["README.md","CHANGELOG.md"].includes(path))}
function validateEntries(entries){
 const exact=(x,k)=>x!==null&&typeof x==="object"&&!Array.isArray(x)&&Object.keys(x).sort().join("|")===k.split("|").sort().join("|");
 if(!Array.isArray(entries)||entries.length>100000)throw Error("Invalid tree entries");
 const seen=new Set();
 for(const e of entries){
  if(!exact(e,"path|mode|type|sha")||typeof e.path!=="string"||!e.path.length||/[\u0000-\u001f\u007f]/u.test(e.path)||e.path.split("/").some(x=>!x||x==="."||x==="..")||seen.has(e.path)||!((["100644","100755","120000"].includes(e.mode)&&e.type==="blob")||(e.mode==="160000"&&e.type==="commit"))||typeof e.sha!=="string"||!/^[a-f0-9]{64}$/.test(e.sha))throw Error("Invalid or duplicate tree entry");
  seen.add(e.path);
 }
 return entries;
}
function validateManifest(m){
 const keys="approval|candidateCommit|candidateTree|entries|externalVerifyPair|format|physicalQA|scope";
 if(!m||Object.keys(m).sort().join("|")!==keys||m.format!=="pvt-dev2019-source-parity-v1"||m.candidateCommit!==candidate||m.candidateTree!==baseTree||m.scope!=="tracked-source-plus-six-build-scripts"||m.approval!=="NOT APPROVED"||m.externalVerifyPair!=="NOT VERIFIED"||m.physicalQA!=="NOT RUN")throw Error("Invalid candidate manifest");
 const entries=validateEntries(m.entries);
 if(entries.length!==95||entries.some((e,i)=>!scope(e.path)||e.type!=="blob"||(i>0&&entries[i-1].path>=e.path))||buildScripts.some(p=>!entries.some(e=>e.path===p)))throw Error("Invalid candidate scope");
 return true;
}
function parseTree(raw){
 if(typeof raw!=="string"||!raw.endsWith("\0"))throw Error("Invalid git ls-tree framing");
 return validateEntries(raw.slice(0,-1).split("\0").map(line=>{
  const m=/^([0-9]{6}) (blob|commit) ([a-f0-9]{64})\t([^\t\r\n]+)$/u.exec(line);
  if(!m)throw Error("Invalid git ls-tree row");
  return {path:m[4],mode:m[1],type:m[2],sha:m[3]};
 }));
}
function compareSource(m,current,commit){
 validateManifest(m);
 if(typeof commit!=="string"||!/^[a-f0-9]{64}$/.test(commit))throw Error("Invalid inspected commit");
 const scoped=validateEntries(current).filter(e=>scope(e.path));
 const a=new Map(m.entries.map(e=>[e.path,e])),b=new Map(scoped.map(e=>[e.path,e]));
 const added=[],removed=[],changed=[];
 for(const [path,e] of b){const old=a.get(path);if(!old)added.push(path);else if(e.sha!==old.sha||e.type!==old.type||e.mode!==old.mode)changed.push(path)}
 for(const path of a.keys())if(!b.has(path))removed.push(path);
 for(const paths of [added,removed,changed])paths.sort();
 return {format:"pvt-dev2019-source-parity-report-v1",candidateCommit:m.candidateCommit,inspectedCommit:commit,scope:m.scope,candidateEntries:a.size,inspectedEntries:b.size,status:added.length+removed.length+changed.length?"DRIFT":"MATCH",added,removed,changed,workingTreeChecked:false,buildReproduced:false,externalVerifyPair:"NOT VERIFIED",physicalQA:"NOT RUN",approval:"NOT APPROVED"};
}
export {scope,validateManifest,parseTree,compareSource};
export function loadManifest(){
 const bytes=readFileSync(new URL('../docs/DEV2019_SOURCE_PARITY.json',import.meta.url));
 if(createHash('sha256').update('blob '+bytes.length+'\0').update(bytes).digest('hex')!==MANIFEST_BLOB)throw Error('Candidate manifest blob mismatch');
 const m=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes));validateManifest(m);return m;
}
export function inspectHead(m=loadManifest()){
 const cwd=fileURLToPath(new URL('../',import.meta.url)),git=args=>new TextDecoder('utf-8',{fatal:true}).decode(execFileSync('git',args,{cwd,maxBuffer:8*1024*1024,stdio:['ignore','pipe','pipe']}));
 if(git(['rev-parse','--show-object-format']).trim()!=='sha256')throw Error('Expected SHA-256 Git checkout');
 const head=git(['rev-parse','--verify','HEAD^{commit}']).trim();if(!/^[a-f0-9]{64}$/.test(head))throw Error('Invalid HEAD');
 return compareSource(m,parseTree(git(['ls-tree','-r','-z','--full-tree',head])),head);
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 try{if(process.argv.length!==2)throw Error('Usage: node scripts/check-dev2019-source-parity.mjs');const report=inspectHead();console.log(JSON.stringify(report,null,2));process.exitCode=report.status==='MATCH'?0:1;}
 catch{console.error('FAIL: cannot verify committed source parity; no approval.');process.exitCode=2;}
}
