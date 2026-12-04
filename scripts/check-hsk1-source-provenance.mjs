// Read-only source identity and tracked-index guard. Not a license decision or importer.
import {readFileSync,openSync,closeSync,readSync,fstatSync,lstatSync,constants} from 'node:fs';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {resolve,join,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
function validateManifest(m){
 const req=(b,s)=>{if(!b)throw Error("Provenance: "+s)},exact=(x,k)=>x!==null&&typeof x==="object"&&!Array.isArray(x)&&Object.keys(x).sort().join("|")===k.split("|").sort().join("|"),hash=s=>typeof s==="string"&&/^[a-f0-9]{64}$/.test(s);
 const expected=[["syllabus","新版HSK考试大纲1219.pdf","official-reference","permission-unconfirmed"],["competency","HSK3.0考试能力描述.pdf","official-reference","permission-unconfirmed"],["sample-archive","HSK3.0.zip","official-reference","permission-unconfirmed"],["vietnamese-reference","hsk3_all.json","third-party-reference","permission-unconfirmed"],["cedict","cedict_1_0_ts_utf-8_mdbg.txt","dictionary-reference","CC-BY-SA-4.0"],["grammar","hsk3_0_grammar_curriculum_hsk1_v2.json","project-reference","provenance-unconfirmed"],["lessons","hsk3_hsk1_complete_15_lessons.json","project-reference","provenance-unconfirmed"],["mock-exams","hsk3_hsk1_mock_exams.json","project-reference","provenance-unconfirmed"]];
 req(exact(m,"format|status|baselineSha|reviewPacketBlob|referenceProjectionSha256|files|publicSyllabus|gates|approval")&&m.format==="pvt-hsk1-source-provenance-v1"&&m.status==="draft-not-approved"&&m.baselineSha==="abd2466c8cfb660ba6d636292645d096066babde33fce8d3c43280364eab6d47"&&m.reviewPacketBlob==="6af378c873211843eab1ad87edddacdb5810b606e91d16d99c9c041a9c79b1a9"&&m.referenceProjectionSha256==="7a12a734d029131938501395acda8748d7b08ea58d91d378447aefe83acf7466"&&m.approval==="NOT IMPORTED / NOT APPROVED","boundary");
 req(Array.isArray(m.files)&&m.files.length===expected.length&&m.files.every((f,i)=>exact(f,"id|name|bytes|sha256|gitBlob|role|rights|distribution")&&f.id===expected[i][0]&&f.name===expected[i][1]&&f.role===expected[i][2]&&f.rights===expected[i][3]&&Number.isSafeInteger(f.bytes)&&f.bytes>0&&f.bytes<=500000000&&hash(f.sha256)&&hash(f.gitBlob)&&f.distribution==="hold-raw-source")&&new Set(m.files.map(f=>f.gitBlob)).size===8&&new Set(m.files.map(f=>f.sha256)).size===8,"source inventory");
 const s=m.publicSyllabus;
 req(exact(s,"landing|url|pages|release|implementationOnCover|publicByteIdentity|numberedDefinitionsVerified")&&s.landing==="https://www.chinesetest.cn/syllabus"&&s.url==="https://hsk.cn-bj.ufileos.com/3.0/%E6%96%B0%E7%89%88HSK%E8%80%83%E8%AF%95%E5%A4%A7%E7%BA%B21219.pdf"&&s.pages===406&&s.release==="2025-11"&&s.implementationOnCover==="2026-07"&&s.publicByteIdentity==="NOT_VERIFIED"&&s.numberedDefinitionsVerified===0,"public evidence boundary");
 req(exact(m.gates,"syllabusProvenance|rights|independentReview|audio|deviceQA|owner")&&Object.values(m.gates).every(v=>v==="pending"),"pending gates");
 return true;
}
function inspectTracked(m,entries){
 validateManifest(m);if(!Array.isArray(entries))throw Error("Invalid tracked inventory");
 const normalize=s=>s.normalize("NFC").toLowerCase(),names=new Set(m.files.map(f=>normalize(f.name))),blobs=new Set(m.files.map(f=>f.gitBlob)),paths=new Set();let nameHits=0,blobHits=0,assetFlags=0;
 for(const e of entries){
  if(!e||typeof e.path!=="string"||!e.path||!["100644","100755","120000","160000"].includes(e.mode)||!/^[a-f0-9]{64}$/.test(e.sha)||paths.has(e.path))throw Error("Invalid tracked entry");
  paths.add(e.path);const n=normalize(e.path.split("/").at(-1));if(names.has(n))nameHits++;if(blobs.has(e.sha))blobHits++;
  if(/\.(pdf|mp3|wav|zip|gz)$/i.test(n))assetFlags++;
 }
 return {tracked:entries.length,nameHits,blobHits,assetFlags,rawSourceIsolation:nameHits||blobHits?"FAIL":"PASS",scope:"exact-names-and-git-sha256-blobs-only"};
}
function comparePublicPdf(m,observed){
 validateManifest(m);
 if(observed===null)return "NOT_RUN";
 if(!observed||observed.pdf!==true||!Number.isSafeInteger(observed.bytes)||observed.bytes<=0||!/^[a-f0-9]{64}$/.test(observed.sha256))throw Error("Invalid PDF observation");
 const s=m.files[0];return observed.bytes===s.bytes&&observed.sha256===s.sha256?"MATCH_PINNED_BYTES":"DIFFERENT_BYTES";
}
function checkPrivateFingerprints(m,observed){
 validateManifest(m);
 if(!Array.isArray(observed)||observed.length!==8)throw Error("Incomplete private inventory");
 return m.files.map((f,i)=>{const x=observed[i];if(!x||x.id!==f.id||x.bytes!==f.bytes||x.sha256!==f.sha256||x.gitBlob!==f.gitBlob)throw Error("Private source mismatch: "+f.id);return {id:f.id,identity:"MATCH"}});
}
export {validateManifest,inspectTracked,comparePublicPdf,checkPrivateFingerprints};
export function fingerprint(path,maxBytes){
 const before=lstatSync(path);
 if(!before.isFile()||before.size<=0||before.size>maxBytes)throw Error('Invalid source file');
 const fd=openSync(path,constants.O_RDONLY|(constants.O_NOFOLLOW??0));
 try{
  const st=fstatSync(fd);if(!st.isFile()||st.size!==before.size||st.ino!==before.ino||st.dev!==before.dev)throw Error('Source changed');
  const raw=createHash('sha256'),git=createHash('sha256').update('blob '+st.size+'\0'),buf=Buffer.alloc(1024*1024);let total=0,pdf=false;
  while(total<st.size){const n=readSync(fd,buf,0,Math.min(buf.length,st.size-total),null);if(n<=0)throw Error('Truncated source');const b=buf.subarray(0,n);if(total===0)pdf=b.subarray(0,5).toString('ascii')==='%PDF-';raw.update(b);git.update(b);total+=n;}
  const after=fstatSync(fd);if(after.size!==st.size||after.mtimeMs!==st.mtimeMs||after.ctimeMs!==st.ctimeMs||readSync(fd,buf,0,1,null)!==0)throw Error('Source changed');
  return {bytes:total,sha256:raw.digest('hex'),gitBlob:git.digest('hex'),pdf};
 }finally{closeSync(fd);}
}
export function parseIndex(raw){
 if(typeof raw!=='string'||(raw.length&&!raw.endsWith('\0')))throw Error('Invalid index framing');
 return raw.split('\0').filter(Boolean).map(s=>{const match=/^(100644|100755|120000|160000) ([a-f0-9]{64}) 0\t([\s\S]+)$/.exec(s);if(!match)throw Error('Invalid index or non-SHA256 checkout');return {mode:match[1],sha:match[2],path:match[3]};});
}
export function loadManifest(){const m=JSON.parse(readFileSync(new URL('../docs/HSK1_SOURCE_PROVENANCE.json',import.meta.url),'utf8'));validateManifest(m);return m;}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 try{
  const args=process.argv.slice(2),options=new Map();for(let i=0;i<args.length;i+=2){if(!['--private-dir','--public-pdf'].includes(args[i])||options.has(args[i])||!args[i+1]||args[i+1].startsWith('--'))throw Error('Invalid arguments');options.set(args[i],args[i+1]);}
  const m=loadManifest(),root=resolve(dirname(fileURLToPath(import.meta.url)),'..');
  if(execFileSync('git',['rev-parse','--show-object-format'],{cwd:root,encoding:'utf8'}).trim()!=='sha256')throw Error('SHA256 checkout required');
  const packet=readFileSync(new URL('../docs/HSK1_GRAMMAR_SUPPLEMENT_REVIEW_PACKET.json',import.meta.url));if(createHash('sha256').update('blob '+packet.length+'\0').update(packet).digest('hex')!==m.reviewPacketBlob)throw Error('Review packet pin mismatch');
  const index=parseIndex(execFileSync('git',['ls-files','--stage','-z'],{cwd:root,encoding:'utf8',maxBuffer:16*1024*1024}));
  const scan=inspectTracked(m,index);let privateIdentity='NOT_RUN',publicIdentity='NOT_RUN';
  if(options.has('--private-dir')){const rows=m.files.map(f=>({id:f.id,...fingerprint(join(options.get('--private-dir'),f.name),f.bytes)}));privateIdentity=checkPrivateFingerprints(m,rows);}
  if(options.has('--public-pdf'))publicIdentity=comparePublicPdf(m,fingerprint(options.get('--public-pdf'),32000000));
  console.log(JSON.stringify({integrity:'PASS',...scan,privateIdentity,publicIdentity,publicOriginVerified:false,rights:'pending',integration:'BLOCKED',approval:m.approval},null,2));
  if(scan.rawSourceIsolation==='FAIL'||publicIdentity==='DIFFERENT_BYTES')process.exitCode=1;
 }catch{console.error('Invalid or unreadable provenance input; no approval.');process.exitCode=2;}
}
