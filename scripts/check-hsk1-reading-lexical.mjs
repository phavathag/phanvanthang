// Draft-only lexical source audit; never prints private rows or marks content approved.
import {readFileSync,statSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
import {loadR3,validateR3} from './check-hsk1-reading-r3.mjs';
import {referenceProjection} from './check-hsk1-crosswalk.mjs';
const PROJECTION_SHA='7a12a734d029131938501395acda8748d7b08ea58d91d378447aefe83acf7466';
function collectReadingFields(prior,r3){
 const [m,c]=prior.parts,q=r3.part;
 return [m.example.prompt,...m.options.map(o=>o.text),...m.items.map(i=>i.prompt),...c.items.flatMap(i=>[i.passage,i.question,...i.options.map(o=>o.text)]),...q.options.map(o=>o.text),q.example.prompt,...q.items.map(i=>i.prompt)];
}
function verifyReadingFields(fields,rows){
 const fail=()=>{throw Error("Reading lexical source mismatch")};
 const check=v=>{if(!v)fail()};
 const normalizeHanzi=s=>s.normalize("NFC").replace(/[\s，。！？、；：,.!?;:]/gu,"");
 // Do not remove tone marks or normalize spelling variants beyond explicitly listed source readings.
 const normalizePinyin=s=>{
  check(typeof s==="string"&&s.length>0&&s.length<=500&&/^[\p{Script=Latin}\p{M}\s,.!?;:'’]+$/u.test(s));
  const t=s.normalize("NFC").toLowerCase().replace(/[\s,.!?;:'’]/gu,"");
  check(t.length>0&&/\p{Script=Latin}/u.test(t));return t;
 };
 check(Array.isArray(rows)&&rows.length===300&&rows.every((r,i)=>Array.isArray(r)&&r.length===6&&r[0]===i+1&&r[4]==="1"&&typeof r[1]==="string"&&typeof r[2]==="string"));
 const used=new Set();let tokenOccurrences=0,alternativeFields=0,blankFields=0;
 function matches(actual,tokens){
  // Track reachable character offsets rather than enumerating combinations of alternate readings.
  const input=normalizePinyin(actual);let offsets=new Set([0]);
  for(const row of tokens){
   const readings=row[2].split("/");check(readings.length<=8);
   const alternatives=readings.map(normalizePinyin);
   const next=new Set();
   for(const offset of offsets)for(const reading of alternatives)if(input.startsWith(reading,offset))next.add(offset+reading.length);
   offsets=next;if(!offsets.size)return false;
  }
  return offsets.has(input.length);
 }
 check(Array.isArray(fields)&&fields.length>0&&fields.length<=100);
 for(const f of fields){
  check(f&&typeof f.zh==="string"&&f.zh.length<=200&&typeof f.pinyin==="string"&&f.pinyin.length<=500&&Array.isArray(f.referenceIds)&&f.referenceIds.length>0&&f.referenceIds.length<=100&&f.referenceIds.every(id=>Number.isInteger(id)&&id>=1&&id<=300));
  const words=f.referenceIds.map(id=>rows[id-1]),hanzi=f.zh.split("□"),pinyin=f.pinyin.split("□");
  const hasBlank=Object.hasOwn(f,"blankAfterToken");let groups;
  if(hasBlank){
   const n=f.blankAfterToken;check(Number.isInteger(n)&&n>0&&n<words.length&&hanzi.length===2&&pinyin.length===2);groups=[words.slice(0,n),words.slice(n)];blankFields++;
  }else{check(hanzi.length===1&&pinyin.length===1);groups=[words]}
  for(const [i,group] of groups.entries()){
   check(group.map(row=>row[1]).join("")===normalizeHanzi(hanzi[i]));
   check(matches(pinyin[i],group));
  }
  if(words.some(row=>row[2].includes("/")))alternativeFields++;
  for(const id of f.referenceIds)used.add(id);
  tokenOccurrences+=words.length;
 }
 return {textFields:fields.length,blankFields,tokenOccurrences,referenceIds:used.size,alternativeFields,hanzi:"MATCH",lexicalPinyin:"MATCH"};
}
export {collectReadingFields,verifyReadingFields};
export function verifyProjectionHash(rows){
 if(createHash('sha256').update(JSON.stringify(rows),'utf8').digest('hex')!==PROJECTION_SHA)throw Error('Source projection mismatch');
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 try{
  const args=process.argv.slice(2);
  if(args.length!==0&&(args.length!==2||args[0]!=='--reference'||!args[1]||args[1].startsWith('--')))throw Error('Invalid arguments');
  const {draft,snapshot,prior}=loadR3();validateR3(draft,snapshot,prior);
  const fields=collectReadingFields(prior,draft);
  if(fields.length!==49)throw Error('Unexpected draft field count');
  let sourceCheck='NOT_RUN',observation=null;
  if(args.length){
   const st=statSync(args[1]);if(!st.isFile()||st.size>8000000)throw Error('Invalid local reference file');
   const bytes=readFileSync(args[1]);if(bytes.length>8000000)throw Error('Invalid local reference size');
   const rows=referenceProjection(JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes)));
   verifyProjectionHash(rows);observation=verifyReadingFields(fields,rows);sourceCheck='MATCH_PINNED_PROJECTION';
  }
  console.log(JSON.stringify({format:'pvt-hsk1-reading-lexical-audit-v1',textFields:fields.length,sourceCheck,observation,semanticReview:'pending',pinyinReview:'pending',audioVerified:false,fullSampleVerified:false,integration:'BLOCKED',approval:'NOT IMPORTED / NOT APPROVED'},null,2));
 }catch{console.error('FAIL: invalid draft or local reference; no approval.');process.exitCode=2;}
}
