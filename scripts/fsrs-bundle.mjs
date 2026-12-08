/** Deterministic, dependency-free browser bundle from strict tsc output. */
import { readFileSync, readdirSync } from 'node:fs';
import { join, relative } from 'node:path';

export function browserBundle(build, license) {
  const files=[];
  function walk(dir){
    for(const item of readdirSync(dir,{withFileTypes:true})){
      const path=join(dir,item.name);
      if(item.isDirectory())walk(path);
      else if(item.isFile()&&item.name.endsWith('.js'))files.push(path);
    }
  }
  walk(join(build,'src'));
  walk(join(build,'vendor/ts-fsrs/src'));
  const modules=files.sort().map(file=>{
    const id=relative(build,file).split('\\').join('/');
    return `  factories[${JSON.stringify(id)}]=function(module,exports,require){\n${readFileSync(file,'utf8')}\n  };`;
  });
  const version=JSON.parse(readFileSync(join(build,'vendor/ts-fsrs/package.json'),'utf8')).version;
  modules.push(`  factories['vendor/ts-fsrs/package.json']=function(module){module.exports=${JSON.stringify({version})};};`);
  return `/* PVT review runtime; generated from pinned ts-fsrs ${version}. Do not edit.\n${license.replaceAll('*/','* /')}\n*/\n(function(){\n  'use strict';\n  const factories=Object.create(null),cache=Object.create(null);\n${modules.join('\n')}\n  function load(id){\n    if(Object.hasOwn(cache,id))return cache[id].exports;\n    if(!Object.hasOwn(factories,id))throw Error('Unknown bundled module '+id);\n    const module={exports:{}};cache[id]=module;\n    function require(request){\n      if(!request.startsWith('.'))throw Error('External dependency not allowed: '+request);\n      const parts=id.split('/');parts.pop();\n      for(const part of request.split('/')){\n        if(part==='..'){if(!parts.length)throw Error('Invalid module path');parts.pop();}\n        else if(part!=='.'&&part!=='')parts.push(part);\n      }\n      const base=parts.join('/');\n      const resolved=[base,base+'.js',base+'/index.js'].find(x=>Object.hasOwn(factories,x));\n      if(!resolved)throw Error('Missing bundled dependency '+request+' from '+id);\n      return load(resolved);\n    }\n    try{factories[id](module,module.exports,require);return module.exports;}\n    catch(error){delete cache[id];throw error;}\n  }\n  const a=load('src/review/fsrs-adapter.js'),s=load('src/review/state.js'),store=load('src/review/storage.js'),core=load('src/core/learning.js'),session=load('src/review/session.js'),panel=load('src/review/panel.js'),backup=load('src/backup-input.js');\n  globalThis.PVTReviewRuntime=Object.freeze({version:${JSON.stringify(version)},readCatalog:core.readCatalog,reviewDue:a.reviewDue,previewDue:a.previewDue,readV3Backup:s.readV3Backup,MAX_BACKUP_BYTES:backup.MAX_BACKUP_BYTES,parseStrict:backup.parseStrict,parseStrictText:backup.parseStrictText,validatePreserved:backup.validatePreserved,enrollWord:s.enrollWord,reviewStats:s.reviewStats,applyDueReview:(catalog,state,id,rating,now)=>s.applyDueReview(catalog,state,id,rating,now,a.reviewDue),createReviewSession:session.createReviewSession,mountReviewPanel:panel.mountReviewPanel,createReviewStore:store.createReviewStore,openReviewBackend:store.openReviewBackend});\n})();\n`;
}
