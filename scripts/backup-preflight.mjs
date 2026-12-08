#!/usr/bin/env node
/** Read-only migration rehearsal. Never opens a browser store or writes a backup. */
import {openSync,readSync,closeSync,fstatSync,constants} from 'node:fs';
import {createHash} from 'node:crypto';
import {isDeepStrictEqual,parseArgs} from 'node:util';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {readCatalog} from '../src/core/learning.ts';
import {MAX_BACKUP_BYTES,parseStrict,validatePreserved} from '../src/backup-input.ts';
export {parseStrict};

const MAX_BYTES=MAX_BACKUP_BYTES;
function check(ok,message){if(!ok)throw new Error(message);}
const hash=bytes=>createHash('sha256').update(bytes).digest('hex');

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

/** Compare canonical V3 states, never infer recency or select a source.
 * Only fixed section names are reported; no IDs or values leave memory. */
function compareBackups(primary,secondary,catalog){
  const a=validatePreserved(primary,catalog),b=validatePreserved(secondary,catalog);
  const differingSections=['seen','cards','completed','attempts','pinyin','minutes','reviewLog']
    .filter(key=>!isDeepStrictEqual(a[key],b[key]));
  return {sourceSchema:secondary.state.schema,
    relation:isDeepStrictEqual(a,b)?'same-converted-state':'different-converted-state',
    differingSections,selection:'not-performed'};
}

export function main(argv=process.argv.slice(2)){
  try{
    const {values}=parseArgs({args:argv,options:{backup:{type:'string'},catalog:{type:'string'},
      'earlier-catalog':{type:'string'},'require-earlier':{type:'boolean'},'compare-backup':{type:'string'}},strict:true});
    check(values.backup,'Specify --backup');
    check(!values['require-earlier']||values['earlier-catalog'],'Specify --earlier-catalog with --require-earlier');
    const raw=readBounded(values.backup);
    const cat=readBounded(values.catalog??fileURLToPath(new URL('../content/foundation.json',import.meta.url)));
    const earlier=values['earlier-catalog']?readBounded(values['earlier-catalog']):null;
    const input=parseStrict(raw),catalog=readCatalog(parseStrict(cat));
    const report=inspectBackup(input,catalog,earlier?readCatalog(parseStrict(earlier)):undefined);
    const other=values['compare-backup']!==undefined?readBounded(values['compare-backup']):null;
    const comparison=other===null?null:{...compareBackups(input,parseStrict(other),catalog),backupSha256:hash(other)};
    console.log(JSON.stringify({...report,backupSha256:hash(raw),catalogSha256:hash(cat),
      earlierCatalogSha256:earlier?hash(earlier):null,...(comparison?{comparison}:{})},null,2));
    return (values['require-earlier']&&report.earlierCatalog!=='compatible')||comparison?.relation==='different-converted-state'?1:0;
  }catch{
    // Error messages can contain input content/paths. Never echo private data.
    console.error('Backup preflight failed: invalid, unsupported, changed or unreadable input. Original files were not written.');
    return 2;
  }
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url)process.exitCode=main();
