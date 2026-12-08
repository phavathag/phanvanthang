// Development-only local review input. No writes, network or runtime dependency changes.
import {openSync,readSync,closeSync,fstatSync,lstatSync,constants} from 'node:fs';
import {createHash} from 'node:crypto';
import {TextDecoder} from 'node:util';
function parseReviewText(text){
 if(typeof text!=="string")throw Error("Invalid JSON text");
 let data;
 try{data=JSON.parse(text)}catch{throw Error("Invalid JSON syntax")}
 // Adapt the duplicate-key scan from src/backup-input.ts, without changing runtime.
 const stack=[],tokens=/"(?:[^"\\]|\\[\s\S])*"|[{}\[\]]/g,colon=/\s*:/y;
 for(const match of text.matchAll(tokens)){
  const t=match[0];
  if(t==="{")stack.push(new Set());
  else if(t==="[")stack.push(null);
  else if(t==="}"||t==="]")stack.pop();
  else{
   const keys=stack.at(-1);
   if(keys){colon.lastIndex=match.index+t.length;if(colon.test(text)){const key=JSON.parse(t);if(keys.has(key))throw Error("Duplicate JSON key");keys.add(key)}}
  }
 }
 return data;
}
export {parseReviewText};
function validLimit(max){return Number.isSafeInteger(max)&&max>=1&&max<=8000000;}
export function parseReviewJson(bytes,max=1000000){
 if(!validLimit(max)||!(bytes instanceof Uint8Array)||bytes.byteLength<1||bytes.byteLength>max)throw Error('Invalid JSON input size');
 let text;try{text=new TextDecoder('utf-8',{fatal:true}).decode(bytes);}catch{throw Error('Invalid UTF-8');}
 return parseReviewText(text);
}
export function readLocalReviewJson(path,max=1000000){
 if(!validLimit(max))throw Error('Invalid input limit');
 let fd;
 try{
  const named=lstatSync(path);if(!named.isFile()||named.isSymbolicLink())throw Error('Expected regular file');
  fd=openSync(path,constants.O_RDONLY|(constants.O_NOFOLLOW??0)|(constants.O_NONBLOCK??0));
  const before=fstatSync(fd);
  if(!before.isFile()||before.size<1||before.size>max||before.dev!==named.dev||before.ino!==named.ino)throw Error('Invalid input file');
  const buffer=Buffer.alloc(before.size+1);let count=0;
  while(count<buffer.length){const n=readSync(fd,buffer,count,buffer.length-count,null);if(n===0)break;count+=n;}
  const after=fstatSync(fd);
  if(count!==before.size||after.size!==before.size||after.mtimeMs!==before.mtimeMs||after.ctimeMs!==before.ctimeMs)throw Error('Input changed while reading');
  const bytes=buffer.subarray(0,count);
  return {data:parseReviewJson(bytes,max),digest:createHash('sha256').update(bytes).digest('hex')};
 }catch{throw Error('Invalid, duplicate-key, changed or unreadable local JSON input');}
 finally{if(fd!==undefined)closeSync(fd);}
}
// Do not print parser exceptions, input values or local file paths.
export function runReviewCli(fn){try{fn();return 0;}catch{console.error('FAIL: invalid arguments, local input or review integrity; no approval.');return 2;}}
