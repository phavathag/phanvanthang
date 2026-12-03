/** Fail closed on unpinned or non-public dependencies before npm ci. */
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
const target=process.argv[2]??'react';
const roots={react:'../architecture-preview/',data:'../architecture-preview/data-layer/',pwa:'../architecture-preview/pwa/'};
assert.ok(Object.hasOwn(roots,target),'Unknown architecture package');
const root=new URL(roots[target],import.meta.url);
const pkg=JSON.parse(readFileSync(new URL('package.json',root),'utf8'));
const bytes=readFileSync(new URL('package-lock.json',root));
const lock=JSON.parse(bytes.toString('utf8'));
assert.equal(lock.lockfileVersion,3);
assert.equal(lock.name,pkg.name);
assert.equal(lock.version,pkg.version);
assert.equal(lock.packages[''].name,pkg.name);
assert.equal(lock.packages[''].version,pkg.version);
for(const section of ['dependencies','devDependencies','engines']){
  assert.deepEqual(lock.packages[''][section],pkg[section],section+' mismatch');
}
for(const [name,version] of Object.entries({...pkg.dependencies,...pkg.devDependencies})){
  assert.match(version,/^\d+\.\d+\.\d+(?:-[\w.-]+)?$/);
  assert.equal(lock.packages['node_modules/'+name]?.version,version);
}
for(const [path,entry] of Object.entries(lock.packages)){
  if(path==='')continue;
  assert.ok(path.startsWith('node_modules/')&&!entry.link,'Unexpected package '+path);
  assert.equal(typeof entry.version,'string');
  const url=new URL(entry.resolved);
  assert.equal(url.protocol,'https:');
  assert.equal(url.host,'registry.npmjs.org');
  assert.ok(!url.username&&!url.password&&!url.search&&!url.hash,'Unexpected source '+path);
  assert.match(entry.integrity,/^sha(?:256|384|512)-[A-Za-z0-9+/]+={0,2}$/);
}
console.log('PASS architecture lockfile',target,Object.keys(lock.packages).length-1,'packages',createHash('sha256').update(bytes).digest('hex'));
