import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

// Observed visual rows only: [PDF page, first number, Project order, public visual order].
// Arrays contain reference IDs, not learner IDs. Never extrapolate to other rows.
const groups = [
  [80,31,[32,31],[31,32]],
  [80,34,[35,36,37,38,39,34],[34,35,36,37,38,39]],
  [81,53,[54,53],[53,54]],
  [81,58,[59,58],[58,59]],
  [81,62,[63,62],[62,63]],
  [83,128,[130,128,129],[128,129,130]],
  [85,201,[203,201,204,202],[201,202,203,204]],
  [85,227,[228,229,230,227],[227,228,229,230]],
  [86,255,[258,261,259,262,255,256,257,260],[255,256,257,258,259,260,261,262]],
  [86,271,[272,271],[271,272]],
  [88,332,[333,332],[332,333]],
  [89,371,[372,373,371],[371,372,373]],
  [91,450,[451,450],[450,451]],
  [91,453,[454,453],[453,454]],
  [91,472,[473,472],[472,473]],
  [91,475,[476,475],[475,476]],
  [91,479,[480,479],[479,480]],
];
const sources = ['project-pdf-d8b66465', 'public-visual-20261205'];
const status = 'DISPUTED_SOURCE_REVIEW_ONLY_NOT_APPROVED';
const snapshotPin = 'de5425202aec711414d32e21ace2fde82a9f08f307a03799e1e5f33a511fd676';
const snapshotUrl = new URL('../docs/HSK_PROJECT_VOCAB_COORDINATE.json', import.meta.url);
const requireCheck = condition => { if (!condition) throw new Error('invalid, ambiguous or unverified source'); };
const pairs = m => [...m].sort((a,b) => a[0]-b[0]);
const same = (a,b) => JSON.stringify(a) === JSON.stringify(b);
const level = n => n <= 300 ? '1' : '2';

function build(rows, snapshot) {
  const maps = sources.map(() => new Map());
  for (const [page, first, project, publicRows] of rows) {
    requireCheck(Number.isInteger(first) && first >= 1 && first <= 500 && project.length >= 2 && project.length === publicRows.length);
    const ids = Array.from({length:project.length}, (_,i) => first+i);
    requireCheck(ids.every(id => id <= 500 && level(id) === level(first) && 80+Math.floor((id-1)/40) === page));
    requireCheck(same([...project].sort((a,b)=>a-b),ids) && same([...publicRows].sort((a,b)=>a-b),ids));
    requireCheck(project.every((id,i) => id !== publicRows[i]));
    [project,publicRows].forEach((order,s) => order.forEach((id,i) => {
      requireCheck(!maps[s].has(id));
      maps[s].set(id,first+i);
    }));
  }
  requireCheck(snapshot.status === 'COORDINATE_SOURCE_CHECK_NOT_APPROVAL');
  for (const [lv,count,total] of [['1',35,300],['2',15,200]]) {
    const p = pairs(maps[0]).filter(([id])=>level(id)===lv);
    requireCheck(p.length===count && snapshot.levels[lv].matched===total && same(p,snapshot.levels[lv].numberDifferences));
    requireCheck(pairs(maps[1]).filter(([id])=>level(id)===lv).length===count);
  }
  return maps;
}
function parseSnapshot(bytes) {
  const hash = createHash('sha256').update('blob '+bytes.length+'\0').update(bytes).digest('hex');
  requireCheck(hash === snapshotPin);
  return JSON.parse(bytes.toString('utf8'));
}
function lookup(maps, args) {
  requireCheck(args.length===4 && args[0]==='--source' && sources.includes(args[1]));
  const [,,direction,raw] = args;
  requireCheck(['--reference-id','--official-number'].includes(direction) && /^[1-9][0-9]{0,2}$/.test(raw));
  const number = Number(raw), map = maps[sources.indexOf(args[1])];
  const result = direction==='--reference-id' ? [number,map.get(number)] : [...map].find(([,n])=>n===number);
  requireCheck(result && result.every(Number.isInteger));
  return {status,source:args[1],referenceId:result[0],officialNumber:result[1],level:level(result[0]),scope:'50 disputed rows only',publicBytesVerified:false};
}
function selfTest(maps,snapshot,bytes) {
  let count=0;
  for (const [i,source] of sources.entries()) for (const [id,n] of maps[i]) {
    assert.equal(lookup(maps,['--source',source,'--reference-id',String(id)]).officialNumber,n); count++;
    assert.equal(lookup(maps,['--source',source,'--official-number',String(n)]).referenceId,id); count++;
  }
  assert.equal(count,200);
  assert.equal(lookup(maps,['--source',sources[0],'--reference-id','259']).officialNumber,257);
  assert.equal(lookup(maps,['--source',sources[1],'--reference-id','259']).officialNumber,259);
  assert.equal(lookup(maps,['--source',sources[0],'--reference-id','453']).officialNumber,454);
  assert.equal(lookup(maps,['--source',sources[1],'--reference-id','453']).officialNumber,453);
  const invalid = [[],['--reference-id','31'],['--source','latest','--reference-id','31'],['--source',sources[0],'--reference-id','1'],['--source',sources[1],'--official-number','500'],['--source',sources[1],'--reference-id','031'],['--source',sources[0],'--reference-id','31','--source',sources[1]],['--source',sources[0],'--learner-id','31']];
  for(const args of invalid) assert.throws(()=>lookup(maps,args));
  assert.throws(()=>build([...groups,groups[0]],snapshot));
  assert.throws(()=>build(groups.slice(1),snapshot));
  const altered=structuredClone(groups); altered[1][2]=[36,35,37,38,39,34];
  assert.throws(()=>build(altered,snapshot));
  assert.throws(()=>parseSnapshot(Buffer.concat([bytes,Buffer.from(' ')])));
  console.log(JSON.stringify({status,roundTripAssertions:count,anchorAssertions:4,invalidControls:12,scope:'35 HSK1 + 15 HSK2 disputed rows',publicBytesVerified:false,sourceCheck:'historical numeric snapshot only'}));
}
try {
  const bytes=readFileSync(snapshotUrl),snapshot=parseSnapshot(bytes),maps=build(groups,snapshot);
  const args=process.argv.slice(2);
  if (same(args,['--self-test'])) selfTest(maps,snapshot,bytes);
  else console.log(JSON.stringify(lookup(maps,args)));
} catch {
  console.error('BLOCKED: explicit source and verified disputed row required; NOT IMPORTED / NOT APPROVED');
  process.exitCode=2;
}
