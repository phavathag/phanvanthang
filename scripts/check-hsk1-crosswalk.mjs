// Offline, revision-specific HSK1 crosswalk QA. No learner data, imports or approval.
import { readFileSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';

function requireCheck(ok, message) { if (!ok) throw Error(message); }

function object(value) { return value !== null && typeof value === 'object' && !Array.isArray(value); }

function exactKeys(value, keys) { return object(value) && Object.keys(value).sort().join('|') === [...keys].sort().join('|'); }

function nonempty(value) { return typeof value === 'string' && value.trim().length > 0; }

function nfc(value) { return value.normalize('NFC').trim(); }

function itemNumber(value) { return Number.isInteger(value) && value >= 1 && value <= 300; }

function referenceProjection(reference) {
  requireCheck(object(reference) && Array.isArray(reference.words), 'Invalid reference envelope');
  const rows = reference.words.filter(row => object(row) && row.level === '1').sort((a,b) => a.id-b.id);
  requireCheck(rows.length === 300 && rows.every((row,i) => row.id === i+1 &&
    typeof row.id === 'number' && nonempty(row.hanzi) && nonempty(row.pinyin) &&
    nonempty(row.meaning_vi) && Array.isArray(row.pos) && row.pos.every(nonempty)), 'Invalid HSK1 reference scope');
  requireCheck(new Set(rows.map(row => nfc(row.hanzi))).size === 300, 'Duplicate reference Hanzi');
  // Stable projection, not the SHA of the original JSON file. No source rows are written.
  return rows.map(row => [row.id,row.hanzi,row.pinyin,row.pos,row.level,row.meaning_vi]);
}

function parsePage(page, body) {
  requireCheck(Number.isInteger(page) && page >= 80 && page <= 87 && typeof body === 'string', 'Unsupported page');
  const start = (page-80)*40+1, last = Math.min(start+39,300);
  const lines = body.split(/\r?\n/), anchors = [], rows = [];
  for (let i=0; i<lines.length; i++) {
    const match = lines[i].match(/^(?:\s{7,11}|\s{3,7}国\s{2,})(\d{1,3})(?:\s+|$)(.*)$/);
    if (match && +match[1] >= start && +match[1] <= start+39)
      anchors.push({id:+match[1],index:i,rest:match[2]});
  }
  requireCheck(anchors.length === 40 && anchors.every((a,i) => a.id === start+i), 'Unexpected page ordinal sequence');
  // Only the observed watermark and footer tokens are excluded. In particular
  // keep 国 inside a row (official 66); deleting that column token loses a word.
  function tokens(parts) {
    return parts.flatMap(line => {
      let value = line.trim();
      if (!value || ['际','国','考','汉'].includes(value)) return [];
      value = value.replace(/^考\s+/,'').replace(/^际\s*/,'');
      if (value === String(page-3)) return [];
      return value.split(/\s{2,}/).map(x => x.trim()).filter(x => x && !['际','考','汉'].includes(x));
    });
  }
  const header = lines.slice(0,anchors[0].index).map(line => line.trim().match(/^([\p{Script=Latin}\p{M}’'/ ]+)\s+考\s+词性$/u)).filter(Boolean);
  requireCheck(header.length === 1, 'Missing displaced first-row Pinyin');
  const level = /^1(?:（[1-9]）)*$/, hanzi = /^[\p{Script=Han}]+[1-9]?$/u;
  const pinyin = /^[\p{Script=Latin}\p{M}’'/ ]+$/u, pos = /^[名动形副代数量介连助叹前后缀、（）]+$/u;
  function add(number,l,h,y,ps) {
    requireCheck(level.test(l) && hanzi.test(h) && pinyin.test(y) && (ps === null || pos.test(ps)), 'Invalid reconstructed field');
    rows.push({number,page,level:l,hanzi:h,pinyin:y,pos:ps});
  }
  for (let i=0; i<anchors.length && anchors[i].id<=last;) {
    const a=anchors[i];
    if (!a.rest.trim() && i+2<anchors.length && !anchors[i+1].rest.trim() && !anchors[i+2].rest.trim() &&
        anchors[i+1].index===a.index+1 && anchors[i+2].index===a.index+2) {
      requireCheck(a.id+2<=last, 'Column group crosses HSK1 boundary');
      const t=tokens(lines.slice(anchors[i+2].index+1,anchors[i+3]?.index??lines.length));
      requireCheck(t.length>=9 && t.length<=12 && t.slice(0,3).every(x=>level.test(x)) &&
        t.slice(3,6).every(x=>hanzi.test(x)) && t.slice(6,9).every(x=>pinyin.test(x)) &&
        t.slice(9).every(x=>pos.test(x)), 'Invalid column group');
      // A missing POS cell can shift the column. Do not guess which row is blank.
      for(let k=0;k<3;k++)add(a.id+k,t[k],t[k+3],t[k+6],t.length===12?t[k+9]:null);
      i+=3;
    } else {
      const t=tokens([a.rest,...lines.slice(a.index+1,anchors[i+1]?.index??lines.length)]);
      if(a.id===start)t.splice(2,0,header[0][1].trim());
      requireCheck(t.length===3||t.length===4, 'Invalid split row');
      add(a.id,t[0],t[1],t[2],t[3]??null);
      i++;
    }
  }
  requireCheck(rows.length===last-start+1 && rows.every((row,i)=>row.number===start+i), 'Incomplete page');
  return rows;
}

function parseSyllabusText(input) {
  requireCheck(typeof input==='string' && input.length<=1000000, 'Invalid syllabus text');
  const pages=[...input.matchAll(/<PARSED TEXT FOR PAGE: (\d+) \/ 406>\r?\n([\s\S]*?)(?=<PARSED TEXT FOR PAGE:|$)/g)];
  requireCheck(pages.length===8 && pages.every((p,i)=>+p[1]===80+i), 'Expected only pages 80-87 of the pinned extraction');
  const rows=pages.flatMap(p=>parsePage(+p[1],p[2]));
  requireCheck(rows.length===300 && rows.every((row,i)=>row.number===i+1), 'Incomplete HSK1 syllabus');
  return rows;
}

function normalizedPOS(value) {
  const mapping={'名':'danh từ','动':'động từ','形':'tính từ','副':'phó từ','代':'đại từ','数':'số từ',
    '量':'lượng từ','数量':'số lượng từ','介':'giới từ','连':'liên từ','助':'trợ từ','叹':'thán từ','前缀':'tiền tố','后缀':'hậu tố'};
  let inner=false;
  const parts=value.split('、').map(token=>{
    if(token.startsWith('（')){requireCheck(!inner,'Nested POS group');inner=true;}
    const key=token.replace(/[（）]/g,'');
    requireCheck(Object.prototype.hasOwnProperty.call(mapping,key),'Unknown POS');
    const result=inner?'('+mapping[key]+')':mapping[key];
    if(token.endsWith('）')){requireCheck(inner,'Unbalanced POS group');inner=false;}
    return result;
  });
  requireCheck(!inner,'Unclosed POS group');
  return parts.sort();
}

function deriveCrosswalk(reference, syllabus, hashText) {
  const projection=referenceProjection(reference), rows=parseSyllabusText(syllabus);
  const byHanzi=new Map(projection.map(row=>[nfc(row[1]),row]));
  const matched=new Set(), exceptions=[], pinyinReview=[], posUnresolved=[], posReview=[], secondaryLevels=[], numberedSenses=[];
  for(const official of rows) {
    const hanzi=official.hanzi.replace(/[1-9]$/,'');
    const ref=byHanzi.get(nfc(hanzi));
    requireCheck(ref && !matched.has(ref[0]),'Unmatched or duplicate syllabus row');
    matched.add(ref[0]);
    if(ref[0]!==official.number)exceptions.push([ref[0],official.number]);
    if(nfc(ref[2])!==nfc(official.pinyin))pinyinReview.push(official.number);
    if(official.pos===null)posUnresolved.push(official.number);
    else if(JSON.stringify(normalizedPOS(official.pos))!==JSON.stringify([...ref[3]].map(nfc).sort()))posReview.push(official.number);
    const extra=[...official.level.matchAll(/（([1-9])）/g)].map(m=>+m[1]);
    if(extra.length)secondaryLevels.push([official.number,extra]);
    if(hanzi!==official.hanzi)numberedSenses.push(official.number);
  }
  requireCheck(matched.size===300,'Incomplete reference matching');
  return {
    format:'pvt-hsk1-crosswalk-v1',
    status:'text-crosswalk-not-approved',
    source:{pdfPages:[80,87],printedPages:[77,84],count:300,referenceLevel:'1',referenceProjectionSha256:hashText(JSON.stringify(projection))},
    exceptions:exceptions.sort((a,b)=>a[0]-b[0]),
    review:{pinyin:pinyinReview,posUnresolved,posDifference:posReview,secondaryLevels,numberedSenses}
  };
}

function expandMapping(snapshot) {
  requireCheck(exactKeys(snapshot,['format','status','source','exceptions','review']) &&
    snapshot.format==='pvt-hsk1-crosswalk-v1' && snapshot.status==='text-crosswalk-not-approved','Invalid crosswalk envelope or status');
  const source=snapshot.source;
  requireCheck(exactKeys(source,['pdfPages','printedPages','count','referenceLevel','referenceProjectionSha256']) &&
    JSON.stringify(source.pdfPages)==='[80,87]' && JSON.stringify(source.printedPages)==='[77,84]' &&
    source.count===300 && source.referenceLevel==='1' && typeof source.referenceProjectionSha256==='string' &&
    /^[0-9a-f]{64}$/.test(source.referenceProjectionSha256),'Invalid source metadata');
  requireCheck(Array.isArray(snapshot.exceptions),'Invalid exceptions');
  const expanded=Array.from({length:300},(_,i)=>i+1);
  let previous=0;
  for(const pair of snapshot.exceptions) {
    requireCheck(Array.isArray(pair)&&pair.length===2&&pair.every(itemNumber)&&pair[0]>previous&&pair[0]!==pair[1],
      'Invalid, duplicate or unordered exception');
    previous=pair[0];
    expanded[pair[0]-1]=pair[1];
  }
  requireCheck(new Set(expanded).size===300,'Crosswalk is not bijective');
  const review=snapshot.review;
  requireCheck(exactKeys(review,['pinyin','posUnresolved','posDifference','secondaryLevels','numberedSenses']),'Invalid review fields');
  for(const key of ['pinyin','posUnresolved','posDifference','numberedSenses']) {
    const list=review[key];
    requireCheck(Array.isArray(list)&&list.every((n,i)=>itemNumber(n)&&(i===0||n>list[i-1])),'Invalid review ordinal list');
  }
  requireCheck(!review.posDifference.some(n=>review.posUnresolved.includes(n)),'Overlapping POS review');
  requireCheck(Array.isArray(review.secondaryLevels)&&review.secondaryLevels.every((pair,i)=>
    Array.isArray(pair)&&pair.length===2&&itemNumber(pair[0])&&(i===0||pair[0]>review.secondaryLevels[i-1][0])&&
    Array.isArray(pair[1])&&pair[1].length>0&&pair[1].every((l,j)=>Number.isInteger(l)&&l>=2&&l<=9&&(j===0||l>pair[1][j-1]))),
    'Invalid secondary levels');
  return expanded;
}

function summary(snapshot, sourceVerified) {
  const mapping=expandMapping(snapshot);
  requireCheck(typeof sourceVerified==='boolean','Invalid source check mode');
  return {format:snapshot.format,integrity:'PASS',sourceCheck:sourceVerified?'TEXT_AND_REFERENCE_MATCH':'NOT_RUN',
    count:mapping.length,numberDifferences:snapshot.exceptions.length,pinyinReview:snapshot.review.pinyin.length,
    posUnresolved:snapshot.review.posUnresolved.length,posDifference:snapshot.review.posDifference.length,
    secondaryLevels:snapshot.review.secondaryLevels.length,numberedSenses:snapshot.review.numberedSenses.length,
    approval:'NOT IMPORTED / NOT APPROVED'};
}

function assertSameCrosswalk(expected, actual) {
  expandMapping(expected);expandMapping(actual);
  // Compare all fields by a stable recursive ordering, independent of JSON key order.
  function canonical(value){
    if(Array.isArray(value))return value.map(canonical);
    if(object(value))return Object.fromEntries(Object.keys(value).sort().map(key=>[key,canonical(value[key])]));
    return value;
  }
  requireCheck(JSON.stringify(canonical(expected))===JSON.stringify(canonical(actual)),'Crosswalk or reference projection differs');
}

export { referenceProjection, parsePage, parseSyllabusText, deriveCrosswalk, expandMapping, summary, assertSameCrosswalk };

const SNAPSHOT=fileURLToPath(new URL('../docs/HSK1_VOCAB_CROSSWALK.json',import.meta.url));
function readText(path,limit) {
  const stat=statSync(path);
  requireCheck(stat.isFile() && stat.size<=limit,'Invalid source size');
  const bytes=readFileSync(path);
  requireCheck(bytes.length<=limit,'Input too large');
  return new TextDecoder('utf-8',{fatal:true}).decode(bytes);
}

if(process.argv[1] && resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  try{
    const args=process.argv.slice(2);
    requireCheck(args.length===0||(args.length===4&&args[0]==='--reference'&&args[2]==='--syllabus-text'),'Invalid arguments');
    const expected=JSON.parse(readText(SNAPSHOT,100000));
    expandMapping(expected);
    if(args.length){
      const reference=JSON.parse(readText(args[1],8000000));
      const syllabus=readText(args[3],1000000);
      const actual=deriveCrosswalk(reference,syllabus,s=>createHash('sha256').update(s,'utf8').digest('hex'));
      assertSameCrosswalk(expected,actual);
    }
    console.log(JSON.stringify(summary(expected,Boolean(args.length)),null,2));
  }catch{
    // Do not print private paths, source text, or offending vocabulary.
    console.error('INVALID OR STALE CROSSWALK / NOT IMPORTED / NOT APPROVED');
    process.exitCode=2;
  }
}
