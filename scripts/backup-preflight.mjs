#!/usr/bin/env node
/** Read-only migration rehearsal. Never opens a browser store or writes a backup. */
import {openSync,readSync,closeSync,fstatSync,constants} from 'node:fs';
import {createHash} from 'node:crypto';
import {isDeepStrictEqual,parseArgs,TextDecoder} from 'node:util';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {readCatalog,readBackup} from '../src/core/learning.ts';
import {readV3Backup} from '../src/review/state.ts';

const MAX_BYTES=5*1024*1024;
const record=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
function check(ok,message){if(!ok)throw new Error(message);}
const hash=bytes=>createHash('sha256').update(bytes).digest('hex');

/** JSON.parse alone silently keeps the last duplicate key. Reject that before inspection. */
export function parseStrict(bytes){
  check(bytes.byteLength<=MAX_BYTES,'Input exceeds 5 MiB');
  const text=new TextDecoder('utf-8',{fatal:true}).decode(bytes);
  const data=JSON.parse(text);
  const stack=[];
  const tokens=/"(?:[^"\\]|\\[\s\S])*"|[{}\[\]]/g;
  const colon=/\s*:/y;
  for(const match of text.matchAll(tokens)){
    const t=match[0];
    if(t==='{')stack.push(new Set());
    else if(t==='[')stack.push(null);
    else if(t==='}'||t===']')stack.pop();
    else if(stack.at(-1)){
      colon.lastIndex=match.index+t.length;
      if(colon.test(text)){
        const keys=stack.at(-1),key=JSON.parse(t);
        check(!keys.has(key),'Duplicate JSON key');
        keys.add(key);
      }
    }
  }
  return data;
}

function readBounded(path){
  // No output file, no symlink following on platforms that support O_NOFOLLOW.
  const fd=openSync(path,constants.O_RDONLY|(constants.O_NOFOLLOW??0)|(constants.O_NONBLOCK??0));
  try{
    const before=fstatSync(fd);
    check(before.isFile()&&before.size<=MAX_BYTES,'Expected regular file at most 5 MiB');
    const bytes=Buffer.alloc(before.size+1);
    let count=0;
    while(count<bytes.length){
      const n=readSync(fd,bytes,count,bytes.length-count,null);
      if(n===0)break;
      count+=n;
    }
    const after=fstatSync(fd);
    check(count===before.size&&after.size===before.size&&after.mtimeMs===before.mtimeMs,'Input changed while reading');
    return bytes.subarray(0,count);
  }finally{closeSync(fd);}
}

const envelope=state=>({app:'phanvanthang',state});
function requireKnownEnvelope(input){
  check(record(input)&&input.app==='phanvanthang'&&record(input.state),'Invalid backup envelope');
  check(Object.keys(input).every(k=>['app','state','exportedAt'].includes(k)),'Unknown backup envelope field');
  if(Object.hasOwn(input,'exportedAt')){
    check(typeof input.exportedAt==='string'&&Number.isFinite(Date.parse(input.exportedAt)),'Invalid export timestamp');
  }
}

/** Refuse silent changes beyond the documented V1/V2 -> V3 conversion. */
function validatePreserved(input,catalog){
  requireKnownEnvelope(input);
  const original=input.state;
  const candidate=readV3Backup(input,catalog);
  let expected;
  if(original.schema===1||original.schema===2){
    const old=readBackup(input,catalog);
    if(original.schema===1){
      expected={...old,schema:1,completed:old.completed.includes('foundation-01'),
        attempts:old.attempts.map(({time,score})=>({time,score}))};
    }else expected=old;
    check(isDeepStrictEqual(original,expected),'Source contains unsupported or normalized fields');
    const converted={...old,schema:3,
      cards:Object.fromEntries(Object.entries(old.cards).map(([id,c])=>[id,{...c,engine:'legacy-v2'}])),
      reviewLog:[]};
    check(isDeepStrictEqual(candidate,converted),'Legacy conversion changed progress or invented review history');
  }else{
    check(original.schema===3&&isDeepStrictEqual(original,candidate),'Source contains unsupported or normalized fields');
  }
  check(isDeepStrictEqual(readV3Backup(JSON.parse(JSON.stringify(envelope(candidate))),catalog),candidate),
    'V3 round-trip mismatch');
  return candidate;
}

/** Compare only in memory. Earlier-catalog validation uses current V3 validator,
 * not an earlier deployed app, and does not promise downgrade compatibility. */
export function inspectBackup(input,catalog,earlierCatalog){
  const candidate=validatePreserved(input,catalog);
  let earlier='not-checked';
  if(earlierCatalog){
    try{
      const earlierState=validatePreserved(input,earlierCatalog);
      earlier=isDeepStrictEqual(earlierState,candidate)?'compatible':'blocked';
    }catch{earlier='blocked';}
  }
  return {
    format:'pvt-backup-preflight-v1',scope:'read-only-validation-not-migration',
    sourceSchema:input.state.schema,targetSchema:3,
    seen:candidate.seen.length,completed:candidate.completed.length,attempts:candidate.attempts.length,
    cards:Object.keys(candidate.cards).length,
    legacyCards:Object.values(candidate.cards).filter(c=>c.engine==='legacy-v2').length,
    fsrsCards:Object.values(candidate.cards).filter(c=>c.engine==='fsrs-6').length,
    reviews:candidate.reviewLog.length,
    roundTrip:'preserved',earlierCatalog:earlier,downGrade:'not-performed',
    originalRequiredForRollback:true,activationApproved:false
  };
}

export function main(argv=process.argv.slice(2)){
  try{
    const {values}=parseArgs({args:argv,options:{backup:{type:'string'},catalog:{type:'string'},
      'earlier-catalog':{type:'string'},'require-earlier':{type:'boolean'}},strict:true});
    check(values.backup,'Specify --backup');
    check(!values['require-earlier']||values['earlier-catalog'],'Specify --earlier-catalog with --require-earlier');
    const raw=readBounded(values.backup);
    const cat=readBounded(values.catalog??fileURLToPath(new URL('../content/foundation.json',import.meta.url)));
    const earlier=values['earlier-catalog']?readBounded(values['earlier-catalog']):null;
    const report=inspectBackup(parseStrict(raw),readCatalog(parseStrict(cat)),earlier?readCatalog(parseStrict(earlier)):undefined);
    console.log(JSON.stringify({...report,backupSha256:hash(raw),catalogSha256:hash(cat),
      earlierCatalogSha256:earlier?hash(earlier):null},null,2));
    return values['require-earlier']&&report.earlierCatalog!=='compatible'?1:0;
  }catch{
    // Error messages can contain input content/paths. Never echo private data.
    console.error('Backup preflight failed: invalid, unsupported, changed or unreadable input. Original files were not written.');
    return 2;
  }
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url)process.exitCode=main();
