/** Shared strict JSON input boundary for the React preview and offline preflight. */
import {readBackup, type Catalog} from './core/learning.ts';
import {readV3Backup, type StateV3} from './review/state.ts';

export const MAX_BACKUP_BYTES=5*1024*1024;
const record=(x:unknown):x is Record<string,unknown>=>x!==null&&typeof x==='object'&&Object.getPrototypeOf(x)===Object.prototype;
function check(ok:unknown,message:string):asserts ok {if(!ok)throw Error(message);}
const envelope=(state:unknown)=>({app:'phanvanthang',state});

/** JSON.parse discards duplicate keys. Detect decoded equivalents too. */
export function parseStrict(bytes:Uint8Array):unknown {
  check(bytes.byteLength<=MAX_BACKUP_BYTES,'Input exceeds 5 MiB');
  return parseJsonWithoutDuplicateKeys(new TextDecoder('utf-8',{fatal:true}).decode(bytes));
}

/** localStorage already contains text. Bound its UTF-8 size, but parse the original
 * string instead of round-tripping through a decoder (which may alter it). */
export function parseStrictText(text:string):unknown {
  check(text.length<=MAX_BACKUP_BYTES,'Input exceeds 5 MiB');
  check(new TextEncoder().encode(text).byteLength<=MAX_BACKUP_BYTES,'Input exceeds 5 MiB');
  return parseJsonWithoutDuplicateKeys(text);
}

function parseJsonWithoutDuplicateKeys(text:string):unknown {
  const data:unknown=JSON.parse(text);
  const stack:(Set<string>|null)[]=[];
  const tokens=/"(?:[^"\\]|\\[\s\S])*"|[{}\[\]]/g;
  const colon=/\s*:/y;
  for(const match of text.matchAll(tokens)){
    const t=match[0];
    if(t==='{')stack.push(new Set());
    else if(t==='[')stack.push(null);
    else if(t==='}'||t===']')stack.pop();
    else {
      const keys=stack.at(-1);
      if(keys){
        colon.lastIndex=match.index!+t.length;
        if(colon.test(text)){
          const key:string=JSON.parse(t);
          check(!keys.has(key),'Duplicate JSON key');
          keys.add(key);
        }
      }
    }
  }
  return data;
}

/** Compare JSON values, not object-key order. Arrays retain order. No recursion. */
function sameJson(left:unknown,right:unknown):boolean {
  const pending:[unknown,unknown][]=[[left,right]];
  while(pending.length){
    const [a,b]=pending.pop()!;
    if(Object.is(a,b))continue;
    if(Array.isArray(a)&&Array.isArray(b)){
      if(a.length!==b.length||Object.keys(a).length!==a.length||Object.keys(b).length!==b.length)return false;
      for(let i=0;i<a.length;i++){
        if(!Object.hasOwn(a,i)||!Object.hasOwn(b,i))return false;
        pending.push([a[i],b[i]]);
      }
    }else if(record(a)&&record(b)){
      const keys=Object.keys(a);
      if(keys.length!==Object.keys(b).length)return false;
      for(const key of keys){
        if(!Object.hasOwn(b,key))return false;
        pending.push([a[key],b[key]]);
      }
    }else return false;
  }
  return true;
}

/** Only documented legacy conversion is allowed; reject silently dropped data. */
export function validatePreserved(input:unknown,catalog:Catalog):StateV3 {
  check(record(input)&&input.app==='phanvanthang'&&record(input.state),'Invalid backup envelope');
  check(Object.keys(input).every(k=>['app','state','exportedAt'].includes(k)),'Unknown backup envelope field');
  if(Object.hasOwn(input,'exportedAt')){
    check(typeof input.exportedAt==='string'&&Number.isFinite(Date.parse(input.exportedAt)),'Invalid export timestamp');
  }
  const original=input.state;
  const candidate=readV3Backup(input,catalog);
  if(original.schema===1||original.schema===2){
    const old=readBackup(input,catalog);
    const expected=original.schema===1?{...old,schema:1,completed:old.completed.includes('foundation-01'),
      attempts:old.attempts.map(({time,score})=>({time,score}))}:old;
    check(sameJson(original,expected),'Source contains unsupported or normalized fields');
    const converted={...old,schema:3,
      cards:Object.fromEntries(Object.entries(old.cards).map(([id,c])=>[id,{...c,engine:'legacy-v2'}])),
      reviewLog:[]};
    check(sameJson(candidate,converted),'Legacy conversion changed progress or invented review history');
  }else{
    check(original.schema===3&&sameJson(original,candidate),'Source contains unsupported or normalized fields');
  }
  check(sameJson(readV3Backup(JSON.parse(JSON.stringify(envelope(candidate))),catalog),candidate),'V3 round-trip mismatch');
  return candidate;
}
