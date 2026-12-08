// Development-only: bounded, read-only snapshots of optional private response files.
import {lstatSync,openSync,fstatSync,readSync,closeSync,constants} from 'node:fs';
import {TextDecoder} from 'node:util';
export const REVIEW_RESPONSE_MAX_BYTES=2*1024*1024;
const same=(a,b)=>a.isFile()&&b.isFile()&&a.dev===b.dev&&a.ino===b.ino&&a.size===b.size&&a.mtimeMs===b.mtimeMs&&a.ctimeMs===b.ctimeMs;
export function optionalReviewResponseFile(path){
 let named;
 try{named=lstatSync(path)}catch(e){if(e?.code==='ENOENT')return null;throw Error('Cannot inspect response file');}
 if(!named.isFile()||named.size<1||named.size>REVIEW_RESPONSE_MAX_BYTES)throw Error('Invalid response file');
 let fd;
 try{
  fd=openSync(path,constants.O_RDONLY|(constants.O_NOFOLLOW??0)|(constants.O_NONBLOCK??0));
  const before=fstatSync(fd);
  if(!same(named,before))throw Error('Response file changed before opening');
  const buffer=Buffer.alloc(before.size+1);let count=0;
  while(count<buffer.length){const n=readSync(fd,buffer,count,buffer.length-count,null);if(n===0)break;count+=n;}
  const after=fstatSync(fd),current=lstatSync(path);
  if(count!==before.size||!same(before,after)||!same(before,current))throw Error('Response file changed while reading');
  const bytes=buffer.subarray(0,count);
  if(!new TextDecoder('utf-8',{fatal:true}).decode(bytes).trim())throw Error('Empty response text');
  return bytes;
 }finally{if(fd!==undefined)closeSync(fd);}
}
