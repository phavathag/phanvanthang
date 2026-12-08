/** Read-only structural QA for the frozen, unscored HSK2 directional V2 drafts. */
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
const pins={
  "HSK2_DIRECTIONAL_PRACTICE.json": "bfc541b4c80075da6fb62854a447897c323a4fb55374164ca950afcaf7a1f1e8",
  "HSK2_DIRECTIONAL_PRACTICE_V2.json": "d39dfc1b6ee572680469b80c0772135449c3f337c1346b6981068ccb5b39c44d",
  "HSK2_GRAMMAR_PARTIAL_REVIEW_02.json": "9c0a801fe2aca2e1e07d161915dff16904b844065f4fc99c6e8bfbcd46147aa3",
  "HSK2_DIRECTIONAL_SUPPLEMENT.json": "2bd4f655c3e254ec01aa38d7530c561182113fa456738123704742a1b9224dc5"
};
const read=name=>readFileSync(new URL('../docs/'+name,import.meta.url));
function pinned(name){
  const b=read(name);
  const sha=createHash('sha256').update('blob '+b.length+'\0').update(b).digest('hex');
  if(sha!==pins[name])throw Error('Pinned draft changed: '+name);
  return JSON.parse(b.toString('utf8'));
}
function audit({v1,v2,historical,supplement,learner,answers}){
  const check=(ok,label)=>{if(!ok)throw Error(label)};
  const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
  const metric=items=>{
    let same=1,alt=1,maxSame=1,maxAlt=1,adjacentPairs=0;
    for(let i=1;i<items.length;i++){
      const x=items[i],p=items[i-1];
      same=x.answer===p.answer?same+1:1;alt=x.answer!==p.answer?alt+1:1;
      maxSame=Math.max(maxSame,same);maxAlt=Math.max(maxAlt,alt);
      if(eq([...x.choices].sort(),[...p.choices].sort()))adjacentPairs++;
    }
    const count=(compound,key)=>items.filter(x=>(x.unit==='R2-390-17')===compound&&x.answer===key).length;
    return {count:items.length,A:items.filter(x=>x.answer===0).length,B:items.filter(x=>x.answer===1).length,maxSame,maxAlt,adjacentPairs,simpleA:count(false,0),simpleB:count(false,1),compoundA:count(true,0),compoundB:count(true,1)};
  };
  check(v1.items.length===21&&v2.items.length===21,'item count');
  check(v2.approved===false&&v2.scorePolicy==='none'&&v2.status==='same-session-candidate-not-imported','review boundary');
  const original=new Map(v1.items.map((x,i)=>[x.id,{x,i:i+1}]));
  check(original.size===21&&new Set(v2.items.map(x=>x.id)).size===21,'unique IDs');
  const source=new Map([...historical.items.flatMap(x=>x.examples.map(e=>[e.id,{hanzi:e.hanzi,unit:x.id}])),...supplement.examples.map(e=>[e.id,{hanzi:e.hanzi,unit:e.unit}])]);
  const changes=new Map(v2.revisionNotes.map(n=>[n.id,n.fields]));
  check(changes.size===6,'six declared revisions');
  const position=[],learnerRows=[],keyRows=[],feedbackRows=[];
  let refs=0,sourceMatches=0,contextChanges=0,feedbackChanges=0;
  for(const [i,x] of v2.items.entries()){
    const old=original.get(x.id);check(old,'unknown ID '+x.id);position.push(old.i);const y=old.x;
    for(const k of ['unit','sourceExampleId','sourceKind','stem','mode'])check(x[k]===y[k],x.id+' '+k);
    check(x.mode==='formative-only-no-score','score '+x.id);
    check(x.choices.length===2&&x.choiceReferenceIds.length===2&&[0,1].includes(x.answer),'choices '+x.id);
    check(new Set(x.choices).size===2&&eq([...x.choices].sort(),[...y.choices].sort()),'option pair '+x.id);
    for(const [j,c] of x.choices.entries()){
      check(x.choiceReferenceIds[j]===y.choiceReferenceIds[y.choices.indexOf(c)],'reference '+x.id);refs++;
    }
    check(x.choices[x.answer]===y.choices[y.answer],'target '+x.id);
    const changed=['contextVi','feedback'].filter(k=>x[k]!==y[k]);
    check(eq(changed,changes.get(x.id)??[]),'declared edit '+x.id);
    if(changed.includes('contextVi'))contextChanges++;
    if(changed.includes('feedback'))feedbackChanges++;
    check(x.stem.split('___').length===2,'blank '+x.id);
    const full=x.stem.replace('___',x.choices[x.answer]),s=source.get(x.sourceExampleId);
    check(s&&s.unit===x.unit&&s.hanzi===full,'source reconstruction '+x.id);sourceMatches++;
    const n=i+1,key=x.answer===0?'A':'B';
    learnerRows.push(`## ${n}. ${x.id}\n${x.contextVi}\n\n${x.stem}\n\nA. ${x.choices[0]}  ·  B. ${x.choices[1]}`);
    keyRows.push(`| ${n} | ${x.id} | ${old.i} | ${key} — ${x.choices[x.answer]} |`);
    feedbackRows.push(`### ${n}. ${x.id}\n- Source: ${x.sourceExampleId}.\n- Câu hoàn chỉnh: ${full}\n- ${x.feedback}`);
  }
  check(eq(position,v2.layout.originalPositions),'layout permutation');
  check(contextChanges===4&&feedbackChanges===2,'edit count');
  check(!/\$\{[^}]+\}/.test(learner)&&!/\$\{[^}]+\}/.test(answers),'unresolved template');
  check(learner.slice(learner.indexOf('## 1. ')).trimEnd()===learnerRows.join('\n\n'),'learner projection');
  const keyStart=answers.indexOf('| V2 position |'),feedbackStart=answers.indexOf('## Feedback');
  check(keyStart>=0&&feedbackStart>keyStart,'answer sections');
  check(answers.slice(keyStart,feedbackStart).trimEnd()===['| V2 position | Stable ID | V1 position | Key |','|---:|---|---:|---|',...keyRows].join('\n'),'key projection');
  const actualFeedback=answers.slice(feedbackStart).split('\n\nKeep all ')[0];
  check(actualFeedback.trim()===('## Feedback\n\n\n'+feedbackRows.join('\n\n')).trim(),'feedback projection');
  const before=metric(v1.items),after=metric(v2.items);
  const summary=`V2 layout: seed ${v2.layout.seed}; recorded attempt field ${v2.layout.attempt}; ${after.A} A/${after.B} B; simple ${after.simpleA} A/${after.simpleB} B; compound ${after.compoundA} A/${after.compoundB} B; longest same-key run ${after.maxSame}; longest alternating run ${after.maxAlt}; adjacent identical unordered option pairs ${after.adjacentPairs}.`;
  check(answers.includes(summary),'layout report');
  return {before,after,refs,sourceMatches,contextChanges,feedbackChanges,summary};
}
function controls(input){
  const mutations=[
    x=>{x.v2.items[0].answer=1},
    x=>{x.v2.items[0].choiceReferenceIds[0]=999999},
    x=>{x.v2.layout.originalPositions[0]=1},
    x=>{x.v2.items[0].contextVi+=' extra'},
    x=>{x.historical.items.find(t=>t.id==='R2-390-17').examples.find(e=>e.id==='R2-390-17-P2').hanzi+='改'},
    x=>{x.learner=x.learner.replace('A. 过去','A. 回去')},
    x=>{x.answers=x.answers.replace('| 1 | R2-390-17-F12 | 12 | A — 过去 |','| 1 | R2-390-17-F12 | 12 | B — 过来 |')},
    x=>{x.answers+='\n${unresolved}\n'}
  ];
  for(const [i,mutate] of mutations.entries()){
    const altered=JSON.parse(JSON.stringify(input));mutate(altered);
    let rejected=false;try{audit(altered)}catch{rejected=true}
    if(!rejected)throw Error('negative control accepted '+(i+1));
  }
  return mutations.length;
}
try{
 const input={v1:pinned('HSK2_DIRECTIONAL_PRACTICE.json'),v2:pinned('HSK2_DIRECTIONAL_PRACTICE_V2.json'),historical:pinned('HSK2_GRAMMAR_PARTIAL_REVIEW_02.json'),supplement:pinned('HSK2_DIRECTIONAL_SUPPLEMENT.json'),learner:read('HSK2_DIRECTIONAL_PRACTICE_V2_LEARNER.md').toString('utf8'),answers:read('HSK2_DIRECTIONAL_PRACTICE_V2_ANSWERS.md').toString('utf8')};
 const result=audit(input);const negativeControls=controls(input);
 console.log(JSON.stringify({status:'integrity-only-not-approved',...result,negativeControls}));
}catch(error){console.error('HSK2 directional V2 integrity check failed:',error.message);process.exitCode=2;}
