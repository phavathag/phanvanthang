'use strict';
// Run: node pinyin/tests/regression.cjs
// Dependency-free checks of the actual source helpers and simulated quiz events.
function runRegression(app,dataCode,html,sw){
  const w={};new Function('window',dataCode)(w);
  const D=w.PINYIN_DATA,rows=D.rows,order=rows.map(r=>r[2]),byS=new Map(rows.map(r=>[r[2],r]));
  const take=(from,to)=>{
    const i=app.indexOf(from),j=app.indexOf(to,i+from.length);
    if(i<0||j<i)throw Error('Missing test boundary: '+from);
    return app.slice(i,j);
  };
  const accents=app.match(/const accents=\{[^\n]+\};/)[0];
  const helper=take('const favoriteKey=','function sanitizePreferences(');
  const parser=take('const toneMarks=','function allowedTones(');
  const group=take('function shuffledSequence(','function updatePracticeControls(');
  const playbackCode=take('function togglePlayback()',"$('source').value=restored.source;");
  const quizCode=take('function buildToneQuiz(','function togglePlayback()');
  const logic=new Function(accents+'const tones=[1,2,3,4];'+helper+parser+group+quizCode+'return {mark,queryToneForResult,buildGroupSequence,buildPlaybackSequence,buildToneQuiz,recordQuizAnswer};')();
  let count=0;
  const check=(ok,label)=>{if(!ok)throw Error(label);count++};
  new Function(app);new Function(sw);
  check(order.length===411&&new Set(order).size===411,'411 unique syllables');
  const missing=new Set(D.missingHuman),pairKey=([s,t])=>s.replace(/ü/g,'v')+t;
  for(const s of order){
    check(logic.queryToneForResult('',s)===1,'default tone 1');
    for(let t=1;t<=4;t++){
      check(logic.queryToneForResult(logic.mark(s,t),s)===t,'marked tone');
      const saved=new Set([s+':'+t]);
      check(JSON.stringify(logic.buildGroupSequence([s],byS,s,'',saved))===JSON.stringify([[s,t]]),'saved exact tone');
    }
    const items=logic.buildToneQuiz([s,s],missing,10,()=>0);
    check(items.length===4-[1,2,3,4].filter(t=>missing.has(pairKey([s,t]))).length,'quiz excludes missing human clips');
    check(new Set(items.map(pairKey)).size===items.length,'no duplicates');
  }
  const quizAll=logic.buildToneQuiz(order,missing,2000,()=>0);
  check(quizAll.length===1640&&new Set(quizAll.map(pairKey)).size===1640,'all available human clips');
  check(logic.buildToneQuiz(order,missing).length===10,'default 10 questions');
  for(const t of [1,2,3,4]){
    const seq=logic.buildGroupSequence(order,byS,'ma',String(t));
    check(seq.length===411&&seq.every(x=>x[1]===t),'tone-only query covers visible list');
  }
  for(const s of order){
    for(let t=1;t<=4;t++){
      check(JSON.stringify(logic.buildPlaybackSequence('single',order,byS,s,t,'',null))===JSON.stringify([[s,t]]),'single exact tone');
      const saved=new Set([s+':'+t]);
      check(JSON.stringify(logic.buildPlaybackSequence('all',[s],byS,s,t,'',saved))===JSON.stringify([[s,t]]),'all honors saved scope');
      check(logic.buildPlaybackSequence('single',[s],byS,s,t%4+1,'',saved).length===0,'disallow unsaved tone');
    }
    check(logic.buildPlaybackSequence('all',order,byS,s,1,'',null).length===4,'all four tones');
  }
  check(logic.buildPlaybackSequence('single',[],byS,'ma',1,'',null).length===0,'no results');
  const a=logic.buildPlaybackSequence('group',order,byS,'ma',1,'3',null,true);
  check(a.length===411&&a.every(x=>x[1]===3)&&new Set(a.map(pairKey)).size===411,'shuffled tone scope');
  const transport=new Function(`
    const nodes=new Map(),$=id=>{if(!nodes.has(id))nodes.set(id,{value:id==='playScope'?'all':'ordered'});return nodes.get(id)};
    let session=null,quiz=null,selected='ma',tone=3,favoritesOnly=false;
    const practiceOrder=['ma'],byS=new Map(),favorites=new Set(),events=[];
    function parseQuery(){return {tone:null}}
    function allowedTones(){return [1,2,3,4]}
    function buildPlaybackSequence(mode,order,byS,s,t){return mode==='all'?[[s,1],[s,2],[s,3],[s,4]]:[[s,t]]}
    function play(seq,kind='single'){events.push([kind,seq]);tone=seq[0][1];session={kind,state:'playing'}}
    function pause(){session.state='paused'}
    function resume(){session.state='playing'}
    function status(){}function neutralNotice(){}
    ${playbackCode}
    return {togglePlayback,selectTone,events,state:()=>session?.state,clear(){session=null},mode(v){$('playScope').value=v}};
  `)();
  transport.togglePlayback();check(transport.events[0][0]==='all','unified all playback');
  transport.togglePlayback();check(transport.state()==='paused','unified pause');
  transport.togglePlayback();check(transport.state()==='playing'&&transport.events.length===1,'unified resume without restart');
  transport.selectTone(3);check(transport.events.at(-1)[0]==='single'&&transport.events.at(-1)[1][0][1]===3,'tone tap interrupts queue');
  transport.selectTone(3);check(transport.state()==='paused','same tone tap pauses');
  transport.selectTone(3);check(transport.state()==='playing','same tone tap resumes');
  transport.clear();transport.mode('group');transport.togglePlayback();check(transport.events.at(-1)[0]==='group','unified group mode');
  const q={items:[['ma',3],['ni',2]],index:0,heard:false,busy:false,answered:false,correct:0,missed:new Set()};
  check(!logic.recordQuizAnswer(q,3),'cannot answer before hearing');
  q.heard=true;q.busy=true;
  check(!logic.recordQuizAnswer(q,3),'cannot answer while playing');
  q.busy=false;
  check(logic.recordQuizAnswer(q,4)&&q.missed.has('ma:3')&&q.correct===0,'records exact missed pair');
  check(!logic.recordQuizAnswer(q,3),'cannot answer twice');
  q.index++;q.answered=false;
  check(logic.recordQuizAnswer(q,2)&&q.correct===1,'correct increments once');
  q.index++;q.answered=false;
  check(!logic.recordQuizAnswer(q,2),'no scoring after end');
  check([...app.matchAll(/\$\('([^']+)'\)/g)].every(m=>html.includes('id="'+m[1]+'"')),'all static DOM ids exist');
  // Simulate actual quiz controller with a controllable human clip; no real DOM/audio.
  const controller=new Function('rows','missingHuman',`
    const tones=[1,2,3,4],favoriteKey=(s,t)=>s+':'+t,byS=new Map(rows.map(r=>[r[2],r]));
    const practiceOrder=['ma'],favorites=new Set(['ni:2']),pendingFavorites=new Map();
    let quiz=null,session=null,selected='ni',tone=4,open=false,resolver;
    const nodes=new Map();
    const make=()=>({textContent:'',hidden:false,disabled:false,classList:{toggle(){}},focus(){}});
    const $=id=>{if(!nodes.has(id))nodes.set(id,make());return nodes.get(id)};
    const answers=tones.map(t=>Object.assign(make(),{dataset:{answer:String(t)}}));
    $('quizAnswers').querySelectorAll=()=>answers;
    $('quizDialog').showModal=()=>{open=true;$('quizDialog').open=true};
    function shuffledSequence(seq){return seq.slice()}
    function mark(s,t){return s+t}
    function cancel(){const old=session;session=null;if(old&&resolver){const r=resolver;resolver=null;r(false)}}
    function live(s){return session===s}
    function updatePlaybackButtons(){}function status(){}function syncStoredFavorites(){}
    function savePreferences(){return true}function refreshFavoriteDisplay(){}
    function humanClip(url,s){return new Promise(resolve=>{resolver=resolve})}
    ${quizCode}
    return {startToneQuiz,playQuizQuestion,answerToneQuiz,nextToneQuiz,saveMissedQuizTones,endToneQuiz,answers,favorites,pendingFavorites,current:()=>({quiz,session,selected,tone,open}),finish(ok){const r=resolver;resolver=null;r(ok)}};
  `)(rows,missing);
  return (async()=>{
    controller.startToneQuiz();
    check(controller.current().open&&controller.answers.every(b=>b.disabled),'quiz opens with answers disabled');
    let task=controller.playQuizQuestion();
    controller.finish(false);await task;
    check(controller.answers.every(b=>b.disabled),'failed audio cannot score');
    task=controller.playQuizQuestion();controller.finish(true);await task;
    check(controller.answers.every(b=>!b.disabled),'successful audio unlocks answers');
    task=controller.playQuizQuestion();controller.finish(false);await task;
    check(controller.answers.every(b=>b.disabled),'failed replay invalidates hearing');
    task=controller.playQuizQuestion();controller.finish(true);await task;
    const expected=controller.current().quiz.items[0][1];
    controller.answerToneQuiz(expected%4+1);
    check(controller.current().quiz.missed.has('ma:'+expected),'missed pair tracked');
    controller.answerToneQuiz(expected);
    check(controller.current().quiz.correct===0,'double answer rejected');
    controller.nextToneQuiz();
    check(controller.answers.every(b=>b.disabled),'next requires new audio');
    while(controller.current().quiz.index<controller.current().quiz.items.length){
      task=controller.playQuizQuestion();controller.finish(true);await task;
      const item=controller.current().quiz.items[controller.current().quiz.index];
      controller.answerToneQuiz(item[1]);controller.nextToneQuiz();
    }
    controller.saveMissedQuizTones();
    check(controller.favorites.has('ni:2')&&controller.favorites.has('ma:'+expected)&&controller.pendingFavorites.has('ma:'+expected),'explicit save preserves prior favorites');
    check(controller.current().selected==='ni'&&controller.current().tone===4,'quiz never changes practice selection');
    controller.endToneQuiz();controller.startToneQuiz();task=controller.playQuizQuestion();
    controller.endToneQuiz();await task;
    check(controller.current().quiz===null&&controller.current().session===null,'close cancels in-flight audio');
    return count;
  })();
}
module.exports=runRegression;
if(typeof require!=='undefined'&&require.main===module){
  const fs=require('node:fs'),path=require('node:path');
  const read=name=>fs.readFileSync(path.join(__dirname,'..',name),'utf8');
  runRegression(read('app.js'),read('data.js'),read('index.html'),read('sw.js')).then(n=>console.log(n+' checks passed')).catch(err=>{console.error(err);process.exitCode=1});
}
