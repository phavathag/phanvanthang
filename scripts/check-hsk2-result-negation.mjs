/** Read-only structural QA. No private data required by CI, no content writes. */
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
const pins={
  "docs/HSK2_RESULT_NEGATION_SUPPLEMENT.json": "ef3c729b5cfa4056c93721383aae828bb792f1a9aae5e6933d28f0305e71bc6f",
  "docs/HSK2_GRAMMAR_PARTIAL_REVIEW_02.json": "9c0a801fe2aca2e1e07d161915dff16904b844065f4fc99c6e8bfbcd46147aa3",
  "docs/HSK2_GRAMMAR_REVERSE.json": "d893433038a33d73bbc91aa00240a5e6e0b37756e990b37548019f46d47becbe"
};
const read=path=>readFileSync(new URL('../'+path,import.meta.url));
function pinned(path){
 const b=read(path),sha=createHash('sha256').update('blob '+b.length+'\0').update(b).digest('hex');
 if(sha!==pins[path])throw Error('Pinned draft changed: '+path);
 return JSON.parse(b.toString('utf8'));
}
function audit({draft,historical,reverse,guide}){
 const check=(ok,label)=>{if(!ok)throw Error(label)};
 const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 const unit='R2-390-14',forms=['错','懂','好','会','完'],formIds=[326,337,71,82,448],refs=['HSK2-G49','HSK2-G50','HSK2-G51'];
 check(draft.format==='pvt-hsk2-result-negation-supplement-v1'&&draft.status==='same-session-candidate-not-imported'&&draft.approved===false&&draft.scorePolicy==='none'&&draft.reviewType==='same-session-ai'&&draft.priorExposure===true,'draft boundary');
 check(draft.scope.unit===unit&&eq(draft.scope.forms,forms)&&eq(draft.scope.refs,refs)&&draft.scope.pattern==='negative-actual-event-with-meiyou','scope');
 check(draft.source.pdfPage===390&&draft.source.printedPage===387&&draft.source.revision==='project-pdf-d8b66465','source locator');
 const old=historical.items.find(x=>x.id===unit),plan=reverse.items.find(x=>x.id===unit);
 check(old&&old.action==='candidate'&&eq(old.refs,refs)&&old.examples.length===5,'historical candidate');
 check(plan&&plan.state==='partial'&&plan.page===390&&eq(plan.refs,refs),'reverse plan');
 check(draft.examples.length===5,'example count');
 const ids=new Set(),hanzi=new Set(),refSet=new Set(),sourceIds=new Set();
 let occurrences=0;const sections=[];
 for(const [i,x] of draft.examples.entries()){
   const n=i+1,p=old.examples[i];
   check(x.id===unit+'-N0'+n&&x.unit===unit&&x.sourceExampleId===unit+'-P'+n&&p.id===x.sourceExampleId,'stable/source ID');
   check(!ids.has(x.id)&&!hanzi.has(x.hanzi)&&!sourceIds.has(p.id),'duplicate');ids.add(x.id);hanzi.add(x.hanzi);sourceIds.add(p.id);
   check(x.form===forms[i]&&x.formReferenceId===formIds[i]&&x.mode==='unscored-candidate','form/mode '+x.id);
   check(x.interpretation===(i===0?'nonoccurrence-of-error':'result-not-achieved'),'interpretation '+x.id);
   check(Array.isArray(x.referenceIds)&&x.referenceIds.every(v=>Number.isSafeInteger(v)&&v>0)&&x.referenceIds[1]===122&&x.referenceIds.filter(v=>v===122).length===1&&x.referenceIds.includes(x.formReferenceId),'token refs '+x.id);
   check(x.hanzi.endsWith('。')&&x.hanzi.split('没有').length===2&&!x.hanzi.includes('了')&&x.hanzi.includes(x.form),'negative example shape '+x.id);
   check(p.hanzi.endsWith(i===1?'？':'。')&&p.hanzi.includes(x.form),'historical sentence shape '+x.id);
   check([x.pinyinReference,x.vi,x.contextVi,x.note].every(v=>typeof v==='string'&&v.trim().length>0),'empty field '+x.id);
   for(const id of x.referenceIds){refSet.add(id);occurrences++}
   sections.push('### '+x.form+' · '+x.id+'\n\n- Câu nguồn '+p.id+': '+p.hanzi+' — '+p.vi+'\n- Câu bổ sung: '+x.hanzi+' — '+x.vi+'\n- Pinyin tham chiếu: '+x.pinyinReference+'.\n- Ngữ cảnh: '+x.contextVi+'\n- Giải thích: '+x.note+'\n- Reference IDs: '+x.referenceIds.join(', ')+'.');
 }
 check(occurrences===26&&refSet.size===19,'reference inventory');
 const start=guide.indexOf('### 错 · '),end=guide.indexOf('## Verification and review boundary');
 check(start>=0&&end>start&&guide.slice(start,end).trimEnd()===sections.join('\n\n'),'guide projection');
 check(!/\$\{[^}]+\}/.test(guide),'unresolved template');
 return {examples:ids.size,linkedHistorical:sourceIds.size,tokenOccurrences:occurrences,uniqueReferenceIds:refSet.size,guideSections:sections.length};
}
function controls(input){
 const mutations=[
 x=>{x.draft.approved=true},
 x=>{x.draft.scope.forms[0]='到'},
 x=>{x.draft.examples[1].sourceExampleId=x.draft.examples[0].sourceExampleId},
 x=>{x.draft.examples[1].id=x.draft.examples[0].id},
 x=>{x.draft.examples[0].interpretation='result-not-achieved'},
 x=>{x.draft.examples[3].referenceIds[1]=82},
 x=>{x.draft.examples[4].formReferenceId=71},
 x=>{x.historical.items.find(y=>y.id==='R2-390-14').examples[1].hanzi='你听懂了。'},
 x=>{x.reverse.items.find(y=>y.id==='R2-390-14').state='direct'},
 x=>{x.guide=x.guide.replace('Tôi không viết sai.','Tôi chưa viết.')},
 x=>{x.guide+='\n${unfinished}\n'}
 ];
 for(const [i,mutate] of mutations.entries()){
   const x=JSON.parse(JSON.stringify(input));mutate(x);let rejected=false;
   try{audit(x)}catch{rejected=true}
   if(!rejected)throw Error('invalid control accepted '+(i+1));
 }
 return mutations.length;
}
function auditVocabulary(draft,vocabulary){
 const check=(ok,label)=>{if(!ok)throw Error(label)};
 const words=vocabulary.words;
 check(Array.isArray(words),'vocabulary words');
 const byId=new Map(words.map(w=>[w.id,w]));check(byId.size===words.length,'duplicate vocabulary ID');
 let level1=0,level2=0;
 for(const x of draft.examples){
   const tokens=x.referenceIds.map(id=>byId.get(id));
   check(tokens.every(w=>w&&(w.level==='1'||w.level==='2')),'token scope '+x.id);
   check(tokens.map(w=>w.hanzi).join('')===x.hanzi.slice(0,-1),'Hanzi projection '+x.id);
   check(tokens.map(w=>w.pinyin).join(' ')===x.pinyinReference,'Pinyin projection '+x.id);
   check(byId.get(x.formReferenceId)?.hanzi===x.form&&byId.get(122)?.hanzi==='没有','form token '+x.id);
   level1+=tokens.filter(w=>w.level==='1').length;level2+=tokens.filter(w=>w.level==='2').length;
 }
 check(level1===21&&level2===5,'level inventory');
 return {tokenSequences:draft.examples.length,level1,level2};
}
try{
 const args=process.argv.slice(2);
 if(args.length!==0&&(args.length!==2||args[0]!=='--vocab'||!args[1]))throw Error('Usage: node scripts/check-hsk2-result-negation.mjs [--vocab PRIVATE_JSON]');
 const input={draft:pinned('docs/HSK2_RESULT_NEGATION_SUPPLEMENT.json'),historical:pinned('docs/HSK2_GRAMMAR_PARTIAL_REVIEW_02.json'),reverse:pinned('docs/HSK2_GRAMMAR_REVERSE.json'),guide:read('docs/HSK2_RESULT_NEGATION_SUPPLEMENT.md').toString('utf8')};
 const result=audit(input),invalidControls=controls(input);
 let privateVocabulary='not-run';
 if(args.length){const b=readFileSync(args[1]);if(createHash('sha256').update(b).digest('hex')!==input.draft.source.vocabSha256)throw Error('Private vocabulary digest mismatch');privateVocabulary=auditVocabulary(input.draft,JSON.parse(b.toString('utf8')));}
 console.log(JSON.stringify({status:'integrity-only-not-approved',...result,invalidControls,privateVocabulary}));
}catch(error){console.error('HSK2 result negation integrity check failed:',error.message);process.exitCode=2;}
