import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';

const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');
const batchPaths=["docs/HSK3_MULTIPLE_READING_REVIEW_BATCH_01.md","docs/HSK3_MULTIPLE_READING_REVIEW_BATCH_02.md","docs/HSK3_MULTIPLE_READING_REVIEW_BATCH_03.md"];
const pins=["722f626f4dd4a65ffc2ca3dcbc729a9a35aadd3afb9ef7a72b63e6d66aadb89b","b3dc73f96d77f7f7ecf91a29cb7b894edf1e59a5cac2e70aa488110fd4a59a88","69c047c33a6e45f1625d1f8421f6ada6d97b36e6023222cdaec75ab5d00ec5f7"];
const sources=batchPaths.map(read);
const a=read('docs/hsk3-multiple-reading-independent-review/01-lexical.md');
const b=read('docs/hsk3-multiple-reading-independent-review/02-comparison.md');

function requirePacket(ok,message){if(!ok)throw Error(message)}
function equalPacket(actual,expected,message){requirePacket(JSON.stringify(actual)===JSON.stringify(expected),message)}
function extractProposals(sources){
  const entries=[];
  for(const [batch,source] of sources.entries()){
    const lines=source.split("\n");
    const rows=lines.filter(line=>/^\| \d+ \|.*\bCLARIFY\b/.test(line)).map(line=>line.split("|").slice(1,-1).map(s=>s.trim()));
    const proposals=lines.filter(line=>/^\d+\. \*\*\d+ \S+ /.test(line)).map(line=>line.replace(/^\d+\. /,""));
    requirePacket(rows.length===proposals.length,"proposal row count");
    for(const [i,row] of rows.entries()){
      const [id,project,page,cedict]=batch===0?[row[0],row[0],row[1],row[2]]:row.slice(0,4);
      const match=/^\*\*(\d+) (\S+) /.exec(proposals[i]);
      requirePacket(match&&match[1]===id,"proposal identity");
      entries.push({id,hanzi:match[2],project,page,cedict,body:proposals[i],batch:batch+1});
    }
  }
  equalPacket(entries.map(x=>x.id),["506","551","589","591","704","722","731","844","875","981","992"],"proposal ID set");
  equalPacket(entries.filter(x=>x.id!==x.project).map(x=>[x.id,x.project]),[["875","876"],["992","990"]],"coordinate differences");
  return entries;
}
function verifyPackets(entries,a,b){
  const aRows=a.split("\n").filter(l=>/^\| \d+ \|/.test(l));
  const bRows=b.split("\n").filter(l=>/^\| \d+ \|/.test(l));
  equalPacket(aRows,entries.map(x=>`| ${x.id} | ${x.hanzi} |`),"A IDs/headwords");
  equalPacket(bRows,entries.map(x=>`| ${x.id} | ${x.project} | ${x.page} | ${x.cedict} | ${x.batch} |`),"B coordinates");
  const proposalLines=b.split("\n").filter(l=>/^\d+\. \*\*\d+ /.test(l));
  equalPacket(proposalLines,entries.map((x,i)=>`${i+1}. ${x.body}`),"B exact prior proposal wording");
  requirePacket(!/^\d+\. \*\*\d+ /m.test(a)&&!/\b(?:CLARIFY|RETAIN)\b|HSK3_MULTIPLE_READING_REVIEW_BATCH|https?:\/\/github\.com/m.test(a),"A prior decision exposure");
  for(const entry of entries)requirePacket(!a.includes(entry.body),"A prior proposal exposure");
}
function mutationControls(entries,a,b){
  const first=`| ${entries[0].id} | ${entries[0].hanzi} |`;
  const b875="| 875 | 876 | 101 | 69574 | 3 |";
  const edits=[
    [a.replace(first,""),b],
    [a.replace(first,first+"\n"+first),b],
    [a.replace(first,"| 506 | 错 |"),b],
    [a,b.replace(b875,"| 875 | 875 | 101 | 69574 | 3 |")],
    [a,b.replace(entries[0].body,entries[0].body+" Changed.")],
    [a+"\n1. "+entries[0].body,b]
  ];
  for(const [aa,bb] of edits){
    requirePacket(aa!==a||bb!==b,"mutation anchor");
    let rejected=false;try{verifyPackets(entries,aa,bb)}catch{rejected=true}
    requirePacket(rejected,"malformed packet accepted");
  }
  return edits.length;
}

test('HSK3 review packets retain exact pinned batch identities and eleven proposal IDs',()=>{
  for(const [i,source] of sources.entries()){
    const bytes=Buffer.from(source,'utf8');
    const sha=createHash('sha256').update('blob '+bytes.length+'\0').update(bytes).digest('hex');
    assert.equal(sha,pins[i]);
  }
  assert.equal(extractProposals(sources).length,11);
});
test('A has target IDs only and B retains original proposal wording and source coordinates',()=>{
  verifyPackets(extractProposals(sources),a,b);
});
test('malformed or prematurely revealing HSK3 packets are rejected',()=>{
  assert.equal(mutationControls(extractProposals(sources),a,b),6);
});
