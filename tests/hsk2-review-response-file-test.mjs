import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {syncBuiltinESMExports} from 'node:module';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {optionalReviewResponseFile as read,REVIEW_RESPONSE_MAX_BYTES as max} from '../scripts/read-review-response-file.mjs';
const withTemp=fn=>{const dir=fs.mkdtempSync(join(tmpdir(),'pvt-response-file-'));try{fn(dir)}finally{fs.rmSync(dir,{recursive:true,force:true})}};
function intercept(key,wrap,fn){const original=fs[key];fs[key]=wrap(original);syncBuiltinESMExports();try{fn()}finally{fs[key]=original;syncBuiltinESMExports();}}
const write=(path,bytes)=>fs.writeFileSync(path,bytes);
test('response file: absent is null; stable raw bytes and exact cap preserved',()=>withTemp(dir=>{
 const p=join(dir,'A.txt');assert.equal(read(p),null);
 for(const bytes of [Buffer.from('synthetic\n'),Buffer.alloc(max,0x61)]){write(p,bytes);assert.deepEqual(read(p),bytes);assert.deepEqual(fs.readFileSync(p),bytes);}
}));
test('response file: reject empty, whitespace, invalid UTF-8, oversized and directory',()=>withTemp(dir=>{
 const p=join(dir,'A.txt');for(const bytes of [Buffer.alloc(0),Buffer.from(' \n'),Buffer.from([0xff]),Buffer.alloc(max+1,0x61)]){write(p,bytes);assert.throws(()=>read(p));assert.deepEqual(fs.readFileSync(p),bytes);}
 fs.unlinkSync(p);fs.mkdirSync(p);assert.throws(()=>read(p));
}));
test('response file: reject existing symlink',{skip:process.platform==='win32'},()=>withTemp(dir=>{
 const p=join(dir,'A.txt'),target=join(dir,'target');write(target,'synthetic');fs.symlinkSync(target,p);assert.throws(()=>read(p));
}));
test('response file: reject equal-size replacement after lstat',()=>withTemp(dir=>{
 const p=join(dir,'A.txt'),replacement=join(dir,'replacement'),old=join(dir,'old');write(p,'aaaa');write(replacement,'bbbb');let changed=false;
 intercept('lstatSync',original=>(path,...args)=>{const stat=original(path,...args);if(path===p&&!changed){changed=true;fs.renameSync(p,old);fs.renameSync(replacement,p);}return stat;},()=>assert.throws(()=>read(p)));
 assert.equal(changed,true);assert.equal(fs.readFileSync(old,'utf8'),'aaaa');assert.equal(fs.readFileSync(p,'utf8'),'bbbb');
}));
test('response file: reject symlink substituted after lstat',{skip:process.platform==='win32'},()=>withTemp(dir=>{
 const p=join(dir,'A.txt'),target=join(dir,'target');write(p,'aaaa');write(target,'bbbb');let changed=false;
 intercept('lstatSync',original=>(path,...args)=>{const stat=original(path,...args);if(path===p&&!changed){changed=true;fs.unlinkSync(p);fs.symlinkSync(target,p);}return stat;},()=>assert.throws(()=>read(p)));
 assert.equal(changed,true);assert.equal(fs.readFileSync(target,'utf8'),'bbbb');
}));
test('response file: reject growth during descriptor read',()=>withTemp(dir=>{
 const p=join(dir,'A.txt');write(p,'aaaa');let changed=false;
 intercept('readSync',original=>(...args)=>{const n=original(...args);if(!changed){changed=true;fs.appendFileSync(p,'bbbb');}return n;},()=>assert.throws(()=>read(p)));
 assert.equal(changed,true);assert.equal(fs.readFileSync(p,'utf8'),'aaaabbbb');
}));
test('response file: reject path replacement during descriptor read',{skip:process.platform==='win32'},()=>withTemp(dir=>{
 const p=join(dir,'A.txt'),replacement=join(dir,'replacement'),old=join(dir,'old');write(p,'aaaa');write(replacement,'bbbb');let changed=false;
 intercept('readSync',original=>(...args)=>{const n=original(...args);if(!changed){changed=true;fs.renameSync(p,old);fs.renameSync(replacement,p);}return n;},()=>assert.throws(()=>read(p)));
 assert.equal(changed,true);assert.equal(fs.readFileSync(old,'utf8'),'aaaa');assert.equal(fs.readFileSync(p,'utf8'),'bbbb');
}));
