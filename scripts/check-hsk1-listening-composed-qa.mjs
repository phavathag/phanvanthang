// Operator-only cross-part composition. Never imports learner content or creates audio.
import {readFileSync,statSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {referenceProjection} from './check-hsk1-crosswalk.mjs';
import {verifyReadingFields,verifyProjectionHash} from './check-hsk1-reading-lexical.mjs';
function compose(data,pins,raw){
 const req=(ok,m)=>{if(!ok)throw Error("listening composition: "+m)},eq=(x,y)=>JSON.stringify(x)===JSON.stringify(y),clone=x=>JSON.parse(JSON.stringify(x)),exact=(x,k)=>x&&typeof x==="object"&&!Array.isArray(x)&&Object.keys(x).sort().join("|")===k.split("|").sort().join("|");
 const [l1,l2,l3,l4,manifest,d1,d2,balance,referent,pinyin,l3qa]=data,src=[l1,l2,l3,l4],approval="NOT IMPORTED / NOT APPROVED",status="candidate-not-applied-to-source";
 req(pins.length===14&&new Set(pins.map(p=>p.path)).size===14&&pins.every(p=>exact(p,"path|gitBlob")&&/^[0-9a-f]{64}$/.test(p.gitBlob)),"pins");
 const pin=i=>pins[i].gitBlob;
 const policy={status:"script-only",renderedAudio:false,localVoiceVerified:false,remoteFallbackAllowed:false,playbackCount:null,timingVerified:false};
 const pending=g=>g&&Object.values(g).every(v=>v==="pending");
 for(let j=0;j<4;j++){
  const d=src[j],p=d.part;
  req(d.status==="draft"&&d.approval===approval&&eq(d.audioPolicy,policy)&&pending(d.gates)&&d.sourceEvidence.fullSampleVerified===false&&d.sourceEvidence.rawSourceIdentityVerified===false,"source boundary "+j);
  req(p.part===j+1&&p.example.audio===null&&p.items.length===5&&p.items.every((x,i)=>x.slot===j*5+i+1&&x.audio===null),"source slots");
 }
 req(l2.priorL1Blob===pin(0)&&l3.priorL2Blob===pin(1)&&l4.priorL3Blob===pin(2)&&src.every(d=>d.snapshotBlob===l1.snapshotBlob),"source chain");
 req(manifest.status==="draft"&&manifest.approval===approval&&exact(manifest.gates,"semanticReview|pinyinReview|visualReview|accessibility|fullSample|rights|audioReview|deviceQA|timing|owner")&&pending(manifest.gates)&&src.every((_,i)=>manifest.sourcePins.some(p=>p.path===pins[i].path&&p.gitBlob===pin(i))),"review manifest");
 const revisions=manifest.choiceOrderRevision;
 req(revisions.status===status&&revisions.identity==="preserve-source-option-id"&&eq(revisions.changes.map(c=>[c.slot,c.order.join("")]),[[4,"CBA"],[5,"CBA"],[17,"ACB"],[19,"ACB"]]),"display scope");
 for(const d of [d1,d2,balance,referent,pinyin])req(d.status===status&&d.approval===approval&&exact(d.gates,"language|pinyin|difficulty|accessibility|audio|fullSample|rights|owner")&&pending(d.gates),"L2 gates");
 req(d1.sourceBlob===pin(1)&&d2.sourceBlob===pin(1)&&d2.priorCandidateBlob===pin(5)&&eq(balance.sourcePins,[pin(1),pin(5),pin(6)])&&eq(referent.sourcePins,[...balance.sourcePins,pin(7)])&&eq(pinyin.sourcePins,[...referent.sourcePins,pin(8)]),"L2 pin chain");
 req(eq([d1,d2,balance,referent,pinyin].map(d=>d.changes.map(c=>c.slot)),[[6,10],[7,8,9],[6,7,8,9,10],[7],[8,9]]),"L2 scope");
 req(l3qa.status==="qa-only-not-applied-to-source"&&l3qa.approval===approval&&eq(l3qa.audioPolicy,policy)&&pending(l3qa.gates)&&l3qa.sourcePins[0]===pin(1)&&l3qa.sourcePins[1]===pin(2)&&l3qa.sourcePart===3&&l3qa.sourceInstructionVi===l3.part.instructionVi&&eq(l3qa.assets,l3.part.options.map(o=>({id:o.id,gitBlob:o.gitBlob}))),"L3 provenance");
 const ids=new Set(),fields=[],visualPins=new Set(),keyCount={A:0,B:0,C:0};
 function field(f){req(exact(f,"zh|pinyin|referenceIds")&&typeof f.zh==="string"&&f.zh.length>0&&typeof f.pinyin==="string"&&f.pinyin.length>0&&Array.isArray(f.referenceIds)&&f.referenceIds.length>0&&f.referenceIds.every(i=>Number.isInteger(i)&&i>=1&&i<=300),"text shape");fields.push(f);}
 function asset(o){req(o.rights==="pending-owner-review"&&o.width===240&&o.height===200&&/^[0-9a-f]{64}$/.test(o.gitBlob)&&Number.isInteger(o.bytes)&&o.bytes>0,"asset metadata");visualPins.add(o.gitBlob);}
 function identity(original,c){req(c.itemId===original.id&&(c.sourceAnswerId??c.answerId)===original.answerId,"overlay identity "+original.slot);}
 function textOptions(i){
  const opts=clone(i.options);let feedback=i.feedbackVi;
  if(i.slot>=6&&i.slot<=10){
   const apply=(c,replacements,expect,feedbackChange=true)=>{
    identity(i,c);req(eq(replacements.map(o=>o.id),[...expect]),"replacement scope "+i.slot);
    for(const o of replacements){req(exact(o,"id|text")&&opts.some(t=>t.id===o.id),"replacement shape");opts[opts.findIndex(t=>t.id===o.id)]=clone(o);}
    if(feedbackChange){req(typeof c.feedbackVi==="string"&&c.feedbackVi.length>0,"feedback");feedback=c.feedbackVi;}
   };
   const c=[...d1.changes,...d2.changes].find(c=>c.slot===i.slot);
   apply(c,c.replacements,[..."ABC"].filter(k=>k!==i.answerId).join(""));
   const b=balance.changes.find(c=>c.slot===i.slot);apply(b,[{id:b.answerId,text:b.text}],i.answerId,false);
   if(i.slot===7){const c=referent.changes[0];apply(c,c.replacements,"AC");}
   if(i.slot===8||i.slot===9){const c=pinyin.changes.find(c=>c.slot===i.slot);apply(c,[c.replacement],i.slot===8?"C":"B");}
   req(opts.every((o,j)=>o.id===i.options[j].id&&!eq(o.text,i.options[j].text))&&new Set(opts.map(o=>o.text.zh)).size===3,"L2 final options");
  }
  return {opts,feedback};
 }
 function project(i,part,final){
  req(i.audio===null&&typeof i.feedbackVi==="string"&&i.feedbackVi.length>0&&!ids.has(i.id),"item boundary");ids.add(i.id);
  const item={id:i.id,slot:i.slot??null,sourceAnswerId:i.answerId,audio:null};
  if(part===3){
   req(final&&final.id===i.id&&final.answerId===i.answerId&&final.audio===null&&(final.slot??null)===(i.slot??null)&&eq(final.turns.map(t=>t.speaker),["speaker1","speaker2"])&&typeof final.feedbackVi==="string"&&final.feedbackVi.length>0,"L3 identity");
   if(i.slot===undefined)req(eq(final.turns,i.turns)&&final.feedbackVi===i.feedbackVi,"demo unchanged");
   item.turns=clone(final.turns);item.turns.forEach(t=>field(t.text));item.correctDisplayId=i.answerId;item.feedbackVi=final.feedbackVi;return item;
  }
  if(part===4){item.passage=clone(i.passage);item.question=clone(i.question);field(item.passage);field(item.question);}
  else {item.script=clone(i.script);field(item.script);}
  const {opts,feedback}=part===2?textOptions(i):{opts:clone(i.options),feedback:i.feedbackVi};
  req(eq(opts.map(x=>x.id),[..."ABC"])&&opts.some(o=>o.id===i.answerId),"options");
  const change=revisions.changes.find(c=>c.slot===i.slot),order=change?.order??[..."ABC"];
  if(change)req(change.itemId===i.id,"order identity");
  item.choices=order.map((id,n)=>{
   const o=opts.find(x=>x.id===id),result={sourceOptionId:id,displayId:"ABC"[n],option:o};
   if(part===1){
    asset(o);
    if(i.slot===4){
     const k="ABC".indexOf(id),p=pins[k+11],svg=raw[k];
     req(p.path===`docs/hsk1-listening-l1-revision-candidate/04-${id.toLowerCase()}.svg`&&typeof svg==="string"&&/^[\x09\x0a\x0d\x20-\x7e]+$/.test(svg)&&svg.includes('viewBox="0 0 240 200"')&&svg.includes("scale(0.88)")&&!svg.includes("scale(0.49)"),"candidate SVG");
     result.renderAsset={path:p.path,gitBlob:p.gitBlob,bytes:svg.length,width:240,height:200,rights:o.rights};visualPins.add(p.gitBlob);
    }
   }else field(o.text);
   return result;
  });
  item.correctDisplayId=item.choices.find(c=>c.sourceOptionId===i.answerId).displayId;
  item.feedbackVi=feedback;if(i.slot!==undefined)keyCount[item.correctDisplayId]++;
  return item;
 }
 const parts=src.map((d,j)=>{
  const p=d.part,part=j+1,bank=part===3?clone(p.options):null;
  if(bank){req(eq(bank.map(o=>o.id),[..."ABCDEF"]),"bank options");bank.forEach(asset);}
  const example=project(p.example,part,part===3?l3qa.example:null);
  const items=p.items.map((i,k)=>project(i,part,part===3?l3qa.items[k]:null));
  return {part,kind:p.kind,instructionVi:p.instructionVi,bank,example,items};
 });
 const refIds=[...new Set(fields.flatMap(f=>f.referenceIds))];
 const spoken=parts.flatMap(p=>[p.example,...p.items].map(i=>({id:i.id,slot:i.slot,segments:p.part===3?i.turns.map(t=>({role:t.speaker,zh:t.text.zh,pinyin:t.text.pinyin})):p.part===4?[{role:"narration",zh:i.passage.zh,pinyin:i.passage.pinyin},{role:"question",zh:i.question.zh,pinyin:i.question.pinyin}]:[{role:"narration",zh:i.script.zh,pinyin:i.script.pinyin}]})));
 req(ids.size===24&&fields.length===72&&spoken.length===24&&spoken.reduce((n,x)=>n+x.segments.length,0)===36,"aggregate counts");
 req(eq(parts.map(p=>p.items.map(i=>i.correctDisplayId).join("")),["CABAC","BACAB","DABFC","BBACC"]),"display keys");
 req(eq(keyCount,{A:5,B:5,C:5}),"display distribution");
 req(visualPins.size===27,"asset pins");
 return {format:"pvt-hsk1-listening-composed-qa-v1",status:"qa-only-not-applied-to-source",approval,scope:"operator-only-listening-review",sourcePins:pins,gates:clone(manifest.gates),audioPolicy:policy,parts,spokenQueue:spoken,diagnostic:{scoredItems:20,demos:4,uniqueIds:ids.size,textFields:fields.length,tokenOccurrences:fields.reduce((n,f)=>n+f.referenceIds.length,0),referenceIds:refIds.length,sourceAndCandidateAssetPins:visualPins.size,spokenSegments:36,choiceOrderChanges:4,perItemDisplayKeys:keyCount,recognition:"NOT RUN",integration:"BLOCKED"}};
}
function verify(packet,data,pins,raw){
 const x=compose(data,pins,raw);if(JSON.stringify(x)!==JSON.stringify(packet))throw Error("composed packet mismatch");return x.diagnostic;
}
function mutations(packet,data,pins,raw){
 const clone=x=>JSON.parse(JSON.stringify(x));
 const edits=[
 p=>p.approval="APPROVED",p=>p.gates.audioReview="pass",p=>p.audioPolicy.remoteFallbackAllowed=true,p=>p.parts.reverse(),
 p=>p.parts[0].items[3].choices.reverse(),p=>delete p.parts[0].items[3].choices[0].renderAsset,
 p=>p.parts[0].items[3].correctDisplayId="C",p=>p.parts[1].items[1].feedbackVi=data[6].changes[0].feedbackVi,
 p=>p.parts[1].items[2].choices[2].option.text=data[7].changes[2].text,p=>p.parts[2].items[0].turns[1].text.zh="你好。",
 p=>p.parts[2].bank.reverse(),p=>p.parts[3].items[1].correctDisplayId="C",p=>p.parts[3].items[3].choices.reverse(),
 p=>p.parts[0].example.slot=1,p=>p.spokenQueue[12].segments.reverse(),p=>p.spokenQueue[0].segments[0].answerId="B",
 p=>p.parts[2].items[0].audio="fake.mp3",p=>p.parts[1].items.pop()
 ];
 let n=0;for(const edit of edits){const p=clone(packet);edit(p);let failed=false;try{verify(p,data,pins,raw)}catch{failed=true;}if(!failed)throw Error("mutation accepted "+n);n++;}
 return n;
}
function readPinned(p){const b=readFileSync(new URL('../'+p.path,import.meta.url));if(createHash('sha256').update('blob '+b.length+'\0').update(b).digest('hex')!==p.gitBlob)throw Error('pin mismatch: '+p.path);return new TextDecoder('utf-8',{fatal:true}).decode(b);}
try{
 const args=process.argv.slice(2);if(args.length!==0&&(args.length!==2||args[0]!=='--reference'||!args[1]||args[1].startsWith('--')))throw Error('invalid args');
 const pins=[{"path":"docs/HSK1_LISTENING_PILOT_01.json","gitBlob":"5fe12fff3a1313e8ed3185868f4f9bd80c55f9d2237c9a1b929505456166fabb"},{"path":"docs/HSK1_LISTENING_PILOT_02.json","gitBlob":"8bcb184ef67bd09d673a826a62153facb91287aec6b4cf97e75c2804d1a46385"},{"path":"docs/HSK1_LISTENING_PILOT_03.json","gitBlob":"6a0fe1f4d90b7fe8faabbacd837cb35323c35c2a0e1f3b6d3c058371d9964d75"},{"path":"docs/HSK1_LISTENING_PILOT_04.json","gitBlob":"1988f5bbaba102e9332be0d66f827e6908df214609cebd9028be6f5136cb7333"},{"path":"docs/HSK1_DRAFT_REVIEW_MANIFEST.json","gitBlob":"f93913c4e9c722e0b7a0e7c07a471ee332a2247a1cbf8703933a1f092e01a23d"},{"path":"docs/HSK1_L2_DISTRACTOR_REVISION_CANDIDATE.json","gitBlob":"ddd52587f7abe0e43ff375b8ea1c8bd1eacc99f89af891c28fa1404326c6c957"},{"path":"docs/HSK1_L2_DISTRACTOR_BATCH02.json","gitBlob":"85d0b7bc21b3fe18f587f14ae8c7bbb902cd9d01b7d3e3ab62014e84da6baa70"},{"path":"docs/HSK1_L2_LENGTH_BALANCE_CANDIDATE.json","gitBlob":"815abe3412979188f5a54f02cdb2962039d9eac7b0f7c4b05bbb5ab58f8bb270"},{"path":"docs/HSK1_L2_REFERENT_AUDIT_CANDIDATE.json","gitBlob":"328f7f13e1124b40a00dbb055bf4dd355d3a240a488d6478f4952e3eef27a67f"},{"path":"docs/HSK1_L2_PINYIN_BALANCE_CANDIDATE.json","gitBlob":"01ba15355492ec3e482d5a7cde468f3ff6f74c512ca57d4b36b33088379609bf"},{"path":"docs/HSK1_L3_COMPOSED_REVIEW.json","gitBlob":"4773477d882ff3ffeba3b8f923167199444c09c432ea301d88f7046ff9e9cf39"},{"path":"docs/hsk1-listening-l1-revision-candidate/04-a.svg","gitBlob":"a7c5958f6399267949dcfda40967c379512b72865d4c2c4d49284913234588c6"},{"path":"docs/hsk1-listening-l1-revision-candidate/04-b.svg","gitBlob":"9605a8196cdde309f24691d799c147ca1cef7ed0294baf36c8b3024d377e47fe"},{"path":"docs/hsk1-listening-l1-revision-candidate/04-c.svg","gitBlob":"50bfb2b677b9ad384cca5113ebfdba50137cf58eba091e6872dd7bec68b66f68"}];
 const data=pins.slice(0,11).map(p=>JSON.parse(readPinned(p))),raw=pins.slice(11).map(readPinned);
 const packet=JSON.parse(readPinned({path:'docs/HSK1_LISTENING_COMPOSED_QA.json',gitBlob:'66b561c53b0269e61bb0e42d7e07b087601c44d20e1fd62b0aa0bbf28ba5cbf2'}));
 const diagnostic=verify(packet,data,pins,raw),negativeControls=mutations(packet,data,pins,raw);
 // Verify every original picture asset, in addition to the three candidate SVGs.
 const assets=data[0].part.items.concat(data[0].part.example).flatMap(i=>i.options).concat(data[2].part.options);
 for(const a of assets){const raw=readPinned(a);if(!/^[\x09\x0a\x0d\x20-\x7e]+$/.test(raw)||raw.length!==a.bytes)throw Error('asset length');}
 let lexical=null;if(args.length){const st=statSync(args[1]);if(!st.isFile()||st.size>8000000)throw Error('invalid reference');const bytes=readFileSync(args[1]);if(bytes.length>8000000)throw Error('invalid reference size');const rows=referenceProjection(JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes)));verifyProjectionHash(rows);const fields=packet.parts.flatMap(p=>[p.example,...p.items].flatMap(i=>p.part===3?i.turns.map(t=>t.text):[...(p.part===4?[i.passage,i.question]:[i.script]),...i.choices.filter(c=>c.option.text).map(c=>c.option.text)]));lexical=verifyReadingFields(fields,rows);}
 console.log(JSON.stringify({...diagnostic,negativeControls,originalAssetPins:assets.length,sourceCheck:lexical?'MATCH_PINNED_PROJECTION':'NOT_RUN',lexical,approval:packet.approval},null,2));
}catch(e){console.error('FAIL: '+e.message+'; no approval.');process.exitCode=2;}
