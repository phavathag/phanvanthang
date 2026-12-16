'use strict';
// Run: node pinyin/tests/regression.cjs
// Dependency-free checks of the actual source helpers and simulated quiz events.
function runRegression(app,dataCode,html,sw,transfer){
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
  const playbackCode=take('function changePlaybackScope(',"$('source').value=restored.source;");
  const quizCode=take('function buildToneQuiz(','function changePlaybackScope(');
  const logic=new Function(accents+'const tones=[1,2,3,4];'+helper+parser+group+quizCode+'return {mark,queryToneForResult,buildGroupSequence,buildPlaybackSequence,buildToneQuiz,recordQuizAnswer};')();
  let count=0;
  const check=(ok,label)=>{if(!ok)throw Error(label);count++};
  new Function(app);new Function(sw);new Function(transfer);
  check(order.length===411&&new Set(order).size===411,'411 unique syllables');
  const initialMode=take('let view = ','let initialFilter=');
  const modeRig=new Function('compactScreen',initialMode+'return {view,normalView,manualView};');
  for(const matches of [true,false]){
    const mode=modeRig({matches});
    check(mode.view==='matrix'&&mode.normalView==='matrix'&&!mode.manualView,'all devices start in matrix mode '+matches);
  }
  const legacyMode=new Function('compactScreen',take('function legacyWorkspace(','function persistBackupPreferences(')+'return legacyWorkspace();');
  check([true,false].every(matches=>{const s=legacyMode({matches});return s.view==='matrix'&&s.normalView==='matrix'&&s.selected===null&&s.query===''&&s.initialFilter===''}),'legacy restore without view defaults to complete matrix');
  check(!app.includes('onScreenChange')&&!app.includes('compactScreen.addEventListener')&&!app.includes('compactScreen.addListener'),'screen changes never override the selected view');
  const viewPreferenceCode=take('const VIEW_PREF_KEY=','let lastQuery =');
  const preferenceRig=new Function(`
    let view='matrix',normalView='matrix',favoritesOnly=false,initialFilter='',manualView=false,activeRestoreId=null,restoringBackup=false,backupBusy=false,quiz=null;
    let raw=null,writes=0,saves=0,blocked=false,restoreNext=false,focusInitialized=true,focusSignature=null;
    let selected=null,tone=1,query='',scrollTop=0,scrollLeft=0;
    const allInitialGroups=new Map([['m',['ma']],['n',['ni']],['∅',['a']]]),byS=new Map([['ma',['m']],['ni',['n']],['a',['∅']]]),favorites=new Set(['ma:3']);
    ${accents}${helper}${parser}
    function scheduleWorkspaceSave(){}
    ${take('function clearMissingFavorite(','function captureLearningFocus(')}
    ${take('function validateFocusSelection(','function legacyWorkspace(')}
    function captureLearningFocus(){return {view:favoritesOnly?'favorites':view,normalView,initialFilter,manualView,selected,tone,query,scrollTop,scrollLeft}}
    const localStorage={getItem(){if(blocked)throw Error('blocked');return raw},setItem(k,v){if(blocked)throw Error('blocked');writes++;raw=v}};
    function setView(next){if(restoreNext){activeRestoreId='new';restoreNext=false;return}favoritesOnly=next==='favorites';view=favoritesOnly?'list':next;normalView=favoritesOnly?normalView:view;initialFilter='';manualView=true}
    function changeInitialFilter(next){if(restoreNext){activeRestoreId='new';restoreNext=false;return}initialFilter=next;manualView=true}
    function savePreferences(){saves++;return true}
    ${viewPreferenceCode}
    return {read:()=>readViewPreference(allInitialGroups),requestStudyView,requestStudyGroup,write:v=>writeViewPreference(JSON.stringify(v)),
      raw(v){raw=v},blocked(v){blocked=v},counts:()=>({writes,saves}),restoreNext(){restoreNext=true},generation(v){activeRestoreId=v},
      mode(v){backupBusy=!!v.busy;restoringBackup=!!v.restoring;quiz=v.quiz?{}:null},
      focus(v){({selected,tone,query,scrollTop,scrollLeft}=v)},flush(){rememberViewPreference(activeRestoreId)},removeFavorite(v){favorites.delete(v)}};
  `)();
  check(JSON.stringify(preferenceRig.read())===JSON.stringify({view:'matrix',normalView:'matrix',initialFilter:'',manualView:false,selected:null,tone:1,query:'',scrollTop:0,scrollLeft:0})&&!preferenceRig.counts().writes,'first visit is matrix without writing a preference');
  preferenceRig.requestStudyView('list');
  check(preferenceRig.read().view==='list'&&preferenceRig.read().initialFilter===''&&preferenceRig.counts().writes===1,'explicit List choice persists immediately');
  preferenceRig.requestStudyGroup('m');
  check(preferenceRig.read().view==='list'&&preferenceRig.read().initialFilter==='m'&&preferenceRig.counts().writes===2,'last group is persisted for next visit');
  preferenceRig.requestStudyGroup('m');
  check(preferenceRig.counts().writes===2,'unchanged navigation does not rewrite storage');
  preferenceRig.requestStudyView('favorites');
  check(preferenceRig.read().view==='favorites'&&preferenceRig.read().normalView==='list'&&preferenceRig.read().initialFilter==='','saved-only preference never inherits a group');
  preferenceRig.requestStudyGroup('n');
  check(preferenceRig.read().view==='favorites'&&preferenceRig.counts().writes===3,'inactive group cannot change the saved view');
  preferenceRig.requestStudyView('list');
  check(preferenceRig.read().initialFilter===''&&preferenceRig.read().view==='list','returning from favorites still opens all initials');
  preferenceRig.requestStudyGroup('∅');
  check(preferenceRig.read().initialFilter==='∅','no-initial group survives reload');
  preferenceRig.requestStudyView('matrix');
  check(preferenceRig.read().view==='matrix'&&preferenceRig.read().initialFilter==='','matrix preference clears group');
  preferenceRig.raw('{invalid');check(preferenceRig.read().view==='matrix','corrupt view preference falls back safely');
  preferenceRig.raw(JSON.stringify({view:'list',initialFilter:'unknown'}));
  check(preferenceRig.read().view==='list'&&preferenceRig.read().initialFilter==='','invalid initial falls back to all initials');
  preferenceRig.raw(JSON.stringify({view:'unknown',initialFilter:'m'}));
  check(preferenceRig.read().view==='matrix'&&preferenceRig.read().initialFilter==='','invalid mode falls back to matrix');
  preferenceRig.blocked(true);
  check(preferenceRig.read().view==='matrix'&&!preferenceRig.write({view:'list'}),'blocked storage leaves usable default and safe write failure');
  preferenceRig.blocked(false);preferenceRig.requestStudyView('list');const previousViewWrites=preferenceRig.counts().writes;
  preferenceRig.restoreNext();preferenceRig.requestStudyView('matrix');
  check(preferenceRig.counts().writes===previousViewWrites&&preferenceRig.counts().saves===0,'concurrent full restore is not overwritten by stale navigation');
  preferenceRig.requestStudyView('list');
  check(preferenceRig.counts().writes===previousViewWrites&&preferenceRig.counts().saves===1,'existing restored workspace uses its own atomic persistence');
  preferenceRig.mode({busy:true});preferenceRig.requestStudyView('matrix');
  check(preferenceRig.counts().saves===1,'busy restore prevents navigation preference writes');
  preferenceRig.mode({});preferenceRig.generation(null);preferenceRig.requestStudyView('list');preferenceRig.requestStudyGroup('m');
  preferenceRig.focus({selected:'ma',tone:3,query:'ma3',scrollTop:123,scrollLeft:45});preferenceRig.flush();
  const remembered=preferenceRig.read();
  check(remembered.view==='list'&&remembered.initialFilter==='m'&&remembered.selected==='ma'&&remembered.tone===3&&remembered.query==='ma3'&&remembered.scrollTop===123&&remembered.scrollLeft===45,'reload retains complete learning focus and scroll');
  const beforeFocusWrite=preferenceRig.counts().writes;
  preferenceRig.flush();
  check(preferenceRig.counts().writes===beforeFocusWrite,'unchanged focus does not write storage');
  preferenceRig.raw(JSON.stringify({view:'matrix'}));preferenceRig.flush();
  check(preferenceRig.counts().writes===beforeFocusWrite&&preferenceRig.read().view==='matrix','unchanged background focus cannot overwrite newer navigation in another tab');
  preferenceRig.raw(JSON.stringify({view:'list',initialFilter:'n',selected:'ma',tone:3,query:'ma3',scrollTop:-1,scrollLeft:Infinity}));
  check(preferenceRig.read().selected===null&&preferenceRig.read().tone===1&&preferenceRig.read().scrollTop===0&&preferenceRig.read().scrollLeft===0,'invalid selection and scroll are safely sanitized');
  preferenceRig.raw(JSON.stringify({view:'favorites',selected:'ma',tone:3,query:'ma3'}));
  check(preferenceRig.read().selected==='ma','saved tone restores if still marked');
  preferenceRig.removeFavorite('ma:3');
  check(preferenceRig.read().selected===null,'removed saved tone does not reopen player');
  preferenceRig.raw(JSON.stringify({view:'list',initialFilter:'m'}));
  check(preferenceRig.read().selected===null&&preferenceRig.read().query===''&&preferenceRig.read().initialFilter==='m','UI-139 navigation-only records migrate safely');
  const functionTags=[...html.matchAll(/<button\b[^>]*\bclass="[^"]*\bfunction-button\b[^"]*"[^>]*>/g)].map(m=>m[0]);
  check(functionTags.length===20,'20 opt-in function buttons without manual syllable arrows');
  check(/id="favoriteToggle" class="favorite-toggle"/.test(html),'star is icon-only exception');
  for(const id of ['settingsToggle','settingsClose','print','transferGenerate','transferCopy','transferPrev','transferNext','transferCamera','transferReset','transferImport','playControl','quizOpen','quizClose','quizListen','quizNext','quizSaveMissed'])check(functionTags.some(tag=>tag.includes('id="'+id+'"')),'shared Listen style '+id);
  check(functionTags.filter(tag=>tag.includes('data-answer=')).length===4,'four quiz answer buttons styled');
  check(!/<select\b[^>]*class="[^"]*function-button/.test(html)&&!app.replace("'button.function-button'",'').includes('function-button'),'selects and generated syllable/tone buttons remain unstyled by function class');
  check(/<dialog id="settingsPanel" class="settings-screen" aria-labelledby="settingsTitle">/.test(html)&&/<h2 id="settingsTitle">Cài đặt<\/h2>/.test(html),'dedicated settings-only dialog');
  check(html.indexOf('<dialog id="settingsPanel"')>html.indexOf('</main>'),'settings screen outside learning layout');
  const shellRelease=sw.match(/const RELEASE='(ui-\d+)'/)[1];
  check(html.includes('<small class="release-note">Pinyin '+shellRelease.toUpperCase()+'</small>'),'visible release label agrees with service worker');
  check(['style.css','data.js','transfer.js','app.js'].every(p=>html.includes(p+'?v='+shellRelease)),'all shell asset URLs agree with service worker');
  check(html.includes('src="transfer.js?v='+shellRelease+'"')&&sw.includes("'transfer.js'"),'local QR bundle is included in versioned offline shell');
  check(html.includes('rel="icon" type="image/webp" sizes="64x64" href="data:image/webp;base64,UklG'),'embedded image favicon works without extra fetch');
  check(html.includes('id="transferVideo"')&&html.includes('playsinline muted hidden'),'camera preview starts hidden, no permission on startup');
  check(!['settingsBackupTitle','autoBackupSelect','restoreAutoBackup','saveLocalBackup','restoreLocalBackup','exportBackup','importBackup','backupFile','undoBackup'].some(id=>html.includes('id="'+id+'"')),'backup and file controls removed from settings');
  check(!/updateLocalBackupStatus|updateAutoBackupStatus|updateRecoveryButton|restoreAutoBackup|exportBackup|importBackup/.test(app),'no stale removed backup functions remain');
  check(!html.includes('id="backupStatus"')&&html.includes('id="transferStatus"'),'one transfer status region');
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
  // Search accepts common input-method variants, without changing tone meaning.
  const parse=new Function(accents+parser+'return parseQuery;')();
  for(const [input,key,tone] of [['MA 3','ma',3],['ｍａ３','ma',3],['mǎ','ma',3],['  LU: 4 ','lü',4],['LV 4','lü',4],['jü 2','ju',2],['ni　3','ni',3],['０','',0],['ma 5','ma',5]]){
    check(JSON.stringify(parse(input))===JSON.stringify({key,tone}),'normalized query '+input);
  }
  for(const [input,key,tone] of [['m\u200bǎ','ma',3],['\u2066nǐ\u2069','ni',3],['l\u00adv4','lü',4],['\ufeffnü\u20602','nü',2],['j\u200du: 4','ju',4],['m\u0304a','ma',1]])check(JSON.stringify(parse(input))===JSON.stringify({key,tone}),'copied query normalizes '+input);
  const cachedQuery=parse('mǎ');check(parse('mǎ')===cachedQuery&&Object.isFrozen(cachedQuery),'repeated query uses a bounded immutable parse cache');
  check(parse('ni2')!==cachedQuery&&parse('mǎ')!==cachedQuery,'parse cache keeps only the latest input');
  const queryCache=new Function(accents+parser+'return {parseQuery,norm,normalizeQuery,queryToneForResult};')();
  const activeQuery=queryCache.parseQuery('mǎ');
  for(const syllable of order)queryCache.norm(syllable);
  queryCache.normalizeQuery('ni2');
  check(queryCache.parseQuery('mǎ')===activeQuery,'static syllables and previous input do not evict active query');
  check(queryCache.queryToneForResult('mǎ','ma')===3&&queryCache.parseQuery('mǎ')===activeQuery,'tone lookup preserves active parsed query');
  check(queryCache.queryToneForResult('mǎ','ni')===1&&queryCache.parseQuery('mǎ')===activeQuery,'unrelated syllable lookup does not evict active query');
  check(order.every(s=>queryCache.norm(s)===s),'all 411 canonical syllable keys remain unchanged');
  const snapshotRig=new Function('byS',accents+parser+`
    let selected='ma',tone=3,view='list',normalView='list',manualView=true,initialFilter='m',favoritesOnly=true,preferredPlayScope='all';
    const favoriteKey=(s,t)=>s+':'+t,favorites=new Set(['ma:3']),nodes={query:{value:'mǎ'},scroller:{scrollTop:12,scrollLeft:0},practiceOrderMode:{value:'ordered'}};
    const $=id=>nodes[id];
    let lastInput=null;
    function currentStudySettings(){return {practiceOrder:'ordered',playScope:'all'}}
    ${take('function backupStateFields(','// CRC-32')}
    ${take('function clearMissingFavorite(','function legacyWorkspace(')}
    return {snapshotWorkspace,parseQuery,query(v){nodes.query.value=v},commit(){lastInput=nodes.query.value}};
  `)(byS);
  const snapshotCache=snapshotRig.parseQuery('mǎ');
  check(snapshotRig.snapshotWorkspace().selected==='ma'&&snapshotRig.parseQuery('mǎ')===snapshotCache,'backup snapshot preserves selected saved tone and active search cache');
  snapshotRig.query('ni2');const otherSnapshotCache=snapshotRig.parseQuery('ni2');
  check(snapshotRig.snapshotWorkspace().selected===null&&snapshotRig.parseQuery('ni2')===otherSnapshotCache,'out-of-scope backup snapshot clears selection without replacing active query cache');
  snapshotRig.query('mǎ');snapshotRig.commit();snapshotRig.query('unfinished');
  check(snapshotRig.snapshotWorkspace().query==='mǎ'&&snapshotRig.snapshotWorkspace().selected==='ma','an uncommitted IME candidate cannot enter the snapshot');
  check(html.includes('id="query" type="search" maxlength="4096"'),'user-entered search stays within the restorable limit');
  const viewItems=new Function(accents+'const tones=[1,2,3,4];'+helper+parser+take('function buildPracticeItems(','function currentItemKey(')+'return buildViewItems;')();
  const itemGroups=new Map([['m',['ma','mai']],['n',['ni']]]),itemInitials=['m','n'];
  const noList=viewItems('matrix',itemInitials,itemGroups,true,{has(){throw Error('matrix must not build list items')}},null);
  check(!noList.keys.length&&!noList.byKey.size&&!noList.groupItems.size,'matrix does not allocate list entries or query saved tones');
  const ordinary=viewItems('list',itemInitials,itemGroups,false,new Set(),null);
  check(ordinary.keys.join()==='ma,mai,ni'&&ordinary.byKey.get('ma')===ordinary.groupItems.get('m')[0],'normal list preserves grouping, order and item identity');
  const review=viewItems('list',itemInitials,itemGroups,true,new Set(['ma:1','ma:3','ni:2']),null);
  check(review.keys.join()==='ma:1,ma:3,ni:2'&&review.byKey.get('ma:3').label==='mǎ','review list preserves individual tone identity');
  const filteredReview=viewItems('list',itemInitials,itemGroups,true,new Set(['ma:1','ma:3','ni:2']),3);
  check(filteredReview.keys.join()==='ma:3'&&filteredReview.groupItems.get('n').length===0,'review list respects explicit tone filter');
  check(!viewItems('list',[],new Map(),false,new Set(),null).keys.length,'empty scope creates no list items');
  const savedLookup=new Function(helper+'return savedTonesFor;')();
  let savedReads=0;const countedSaved={has(key){savedReads++;return key==='ma:3'}};
  check(savedLookup('ma',countedSaved,3).join()==='3'&&savedReads===1,'explicit saved tone requires only one membership lookup');
  check(savedLookup('ma',countedSaved,5).length===0&&savedReads===1,'unsupported tone does not look up saved keys');
  const transport=new Function(`
    const nodes=new Map(),$=id=>{if(!nodes.has(id))nodes.set(id,{value:id==='playScope'?'all':'ordered'});return nodes.get(id)};
    let session=null,quiz=null,selected='ma',tone=3,favoritesOnly=false,preferredPlayScope='all',activeRestoreId=null;
    const practiceOrder=['ma'],byS=new Map(),favorites=new Set(),events=[];
    function parseQuery(){return {tone:null}}
    function allowedTones(){return [1,2,3,4]}
    function buildPlaybackSequence(mode,order,byS,s,t){return mode==='all'?[[s,1],[s,2],[s,3],[s,4]]:[[s,t]]}
    function play(seq,kind='single'){events.push([kind,seq]);tone=seq[0][1];session={kind,state:'playing'}}
    function pause(){session.state='paused'}
    function resume(){session.state='playing'}
    function cancel(){session=null;$('playScope').value=preferredPlayScope}
    function status(){}function neutralNotice(){}
    let external=null;
    function syncStoredFavorites(){if(external==='restore'){activeRestoreId='restored';session=null;return true}return external!==null}
    function refreshFavoriteDisplay(){const action=external;external=null;if(action==='cancel')session=null;else if(action==='tone')tone=2;else if(action==='selection')selected='ni'}
    ${playbackCode}
    return {togglePlayback,selectTone,changePlaybackScope,events,state:()=>session?.state,preferred:()=>preferredPlayScope,clear(){session=null},mode(v){$('playScope').value=v},external(v){favoritesOnly=true;external=v},saved(){favoritesOnly=true}};
  `)();
  transport.togglePlayback();check(transport.events[0][0]==='all','unified all playback');
  transport.togglePlayback();check(transport.state()==='paused','unified pause');
  transport.togglePlayback();check(transport.state()==='playing'&&transport.events.length===1,'unified resume without restart');
  transport.selectTone(3);check(transport.events.at(-1)[0]==='single'&&transport.events.at(-1)[1][0][1]===3,'tone tap interrupts queue');
  transport.selectTone(3);check(transport.state()==='paused','same tone tap pauses');
  transport.selectTone(3);check(transport.state()==='playing','same tone tap resumes');
  transport.changePlaybackScope('group');check(transport.preferred()==='all'&&transport.state()==='playing','cannot change scope mid-play');
  transport.togglePlayback();
  const before=transport.events.length;
  transport.changePlaybackScope('group');
  check(transport.preferred()==='group'&&!transport.state()&&transport.events.length===before,'scope change while paused cancels old queue without autoplay');
  transport.togglePlayback();check(transport.events.at(-1)[0]==='group','new scope starts explicitly');
  transport.togglePlayback();transport.changePlaybackScope('bad');
  check(transport.state()==='paused'&&transport.preferred()==='group','invalid scope preserves queue');
  transport.selectTone(3);transport.selectTone(3);
  check(transport.state()==='paused','paused single clip before cross-tab change');
  const played=transport.events.length;
  transport.external('cancel');transport.selectTone(3);
  check(!transport.state()&&transport.events.length===played,'stale same-tone tap cannot resume or replay removed clip');
  transport.external('tone');transport.togglePlayback();
  check(!transport.state()&&transport.events.length===played,'sync changing selected tone prevents unintended play');
  transport.external('unchanged');transport.togglePlayback();
  check(transport.state()==='playing','unrelated saved update allows playback');
  const choose=new Function(take('function chooseVisibleSelection(','function render(force=false)')+'return chooseVisibleSelection;')();
  check(choose('mai',['ma','mai'],'ma',true)==='ma','exact search wins');
  check(choose('mai',['ma','mai'],'ma',false)==='mai','partial/refresh preserves selection');
  check(choose('ni',['ma','mai'],'ma')==='ma','filtered selection');
  check(choose('ni',[],'ma')===null,'empty clears selection');
  check(choose(null,['ma','mai'],'ma',true)===null,'typing does not select before first click');
  check(choose(null,order,'ma')===null,'startup does not auto-select');
  check(/id="player"[^>]* hidden>/.test(html)&&/id="status"[^>]* hidden>/.test(html),'initial HTML hides player and status');
  const viewCode=take('function setView(','function chooseVisibleSelection(');
  const viewRig=new Function(`
    let view='matrix',normalView='matrix',favoritesOnly=false,manualView=false,session={kind:'single'},initialFilter='',activeRestoreId=null,restoreNext=false,restoreSerial=0,favoritesNext=false,selected='ma',tone=3;
    const events=[],query={value:'ma3'},$=()=>query,practiceOrder=['ma'],allInitialGroups=new Map([['m',['ma']],['n',['ni']]]),byS=new Map([['ma',['m']],['ni',['n']]]);
    function cancel(){session=null;events.push('cancel')}
    function syncStoredFavorites(){
      events.push('sync');
      if(restoreNext){activeRestoreId='restored-'+(++restoreSerial);view='list';normalView='list';favoritesOnly=false;manualView=false;initialFilter='n';query.value='ni2';session=null;selected='ni';tone=2;restoreNext=false;return true}
      const changed=favoritesNext;favoritesNext=false;return changed;
    }
    function refreshFavoriteDisplay(){events.push('refresh')}
    function render(){events.push('render')}
    function status(s){events.push(s)}function clearStudyNotice(){}
    function updateView(){events.push('view')}
    function revealSyllable(){}
    ${viewCode}
    return {setView,changeInitialFilter,events,state:()=>({view,normalView,favoritesOnly,manualView,session,query:query.value,initialFilter,selected,tone}),play(){session={kind:'group'}},search(q){query.value=q},filter(i){initialFilter=i},restore(){restoreNext=true},changedFavorites(){favoritesNext=true}};
  `)();
  viewRig.setView('favorites',true);
  check(viewRig.state().favoritesOnly&&viewRig.state().view==='list'&&!viewRig.state().session&&viewRig.state().query===''&&!viewRig.state().manualView,'single selector enters saved scope and cancels');
  viewRig.search('ma3');viewRig.setView('favorites',true);
  check(viewRig.state().query==='ma3','reselect saved does not reset query');
  viewRig.play();viewRig.setView('matrix',true);
  check(!viewRig.state().favoritesOnly&&viewRig.state().view==='matrix'&&!viewRig.state().session&&viewRig.state().manualView,'leave saved cancels and restores normal view');
  viewRig.setView('list',true);check(viewRig.state().view==='list'&&viewRig.state().initialFilter===''&&viewRig.events.at(-1)==='view','normal view switch opens all initials');
  viewRig.filter('m');viewRig.play();viewRig.setView('matrix',true);
  check(viewRig.state().initialFilter===''&&!viewRig.state().session&&viewRig.events.at(-1)==='render','leaving filtered list clears filter, cancels queue and rebuilds full matrix');
  viewRig.setView('list',true);viewRig.filter('n');viewRig.setView('favorites',true);
  check(viewRig.state().initialFilter===''&&viewRig.state().favoritesOnly,'saved mode never inherits initial filter');
  viewRig.search('ni2');viewRig.setView('list',true);
  check(!viewRig.state().favoritesOnly&&viewRig.state().view==='list'&&viewRig.state().initialFilter===''&&viewRig.state().query==='ni2'&&!viewRig.state().session,'direct list from favorites uses all initials and retains independent search');
  viewRig.setView('matrix',true);viewRig.restore();viewRig.setView('favorites',true);
  check(!viewRig.state().favoritesOnly&&viewRig.state().view==='list'&&viewRig.state().initialFilter==='n'&&viewRig.state().query==='ni2'&&viewRig.events.at(-1).includes('phục hồi'),'entering favorites cannot overwrite a concurrently restored workspace');
  viewRig.setView('matrix',true);viewRig.restore();viewRig.setView('list',true);
  check(viewRig.state().view==='list'&&viewRig.state().initialFilter==='n'&&viewRig.state().query==='ni2'&&!viewRig.state().manualView&&viewRig.events.at(-1).includes('phục hồi'),'direct List navigation cannot overwrite a new restore or its automatic-view setting');
  viewRig.restore();viewRig.setView('matrix',true);
  check(viewRig.state().view==='list'&&viewRig.state().initialFilter==='n'&&!viewRig.state().manualView&&viewRig.events.at(-1).includes('phục hồi'),'matrix navigation also respects newly restored workspace');
  viewRig.restore();viewRig.changeInitialFilter('m');
  check(viewRig.state().initialFilter==='n'&&viewRig.state().query==='ni2'&&viewRig.state().selected==='ni'&&viewRig.state().tone===2&&!viewRig.state().manualView&&viewRig.events.at(-1).includes('phục hồi'),'stale group change cannot replace restored filter, selection, tone or manual view');
  viewRig.changeInitialFilter('m');
  check(viewRig.state().initialFilter==='m'&&viewRig.state().manualView&&viewRig.state().selected===null&&viewRig.events.at(-1)==='render','explicit retry applies requested group without selecting another syllable');
  viewRig.setView('matrix',true);viewRig.changedFavorites();viewRig.setView('list',true);
  check(viewRig.state().initialFilter===''&&viewRig.events.at(-1)==='refresh','normal view switch refreshes newly synced favorites without full rerender');
  viewRig.changedFavorites();viewRig.setView('list',true);
  check(viewRig.events.at(-1)==='refresh','same-view navigation still reconciles incoming favorites');
  viewRig.changedFavorites();viewRig.changeInitialFilter('');
  check(viewRig.events.at(-1)==='refresh','same-group selection still reconciles incoming favorites');
  const controls=new Function(`
    let session=null,selected='ma',preferredPlayScope='group',favoritesOnly=false,practiceOrder=['ma'],backupBusy=false;
    const tones=[1,2,3,4],missingHuman=new Set(),icons={play:'',pause:''},nodes=new Map();
    const $=id=>{if(!nodes.has(id))nodes.set(id,{value:'',dataset:{},options:[{},{},{}],setAttribute(k,v){this[k]=v},getAttribute(k){return this[k]??null}});return nodes.get(id)};
    function parseQuery(){return {key:'',tone:null}}
    ${take('function updatePracticeControls()','// A saved item')}
    ${take('function updatePlaybackButtons()','function live(s)')}
    return {updatePlaybackButtons,$,set(s,saved=false){session=s;favoritesOnly=saved}};
  `)();
  controls.updatePlaybackButtons();
  check(controls.$('playScope').value==='group'&&!controls.$('playScope').disabled,'preferred idle scope');
  controls.set({kind:'single',state:'playing',audible:true});controls.updatePlaybackButtons();
  check(controls.$('playScope').value==='single'&&controls.$('playScope').disabled,'active scope matches clip');
  controls.set({kind:'single',state:'paused'});controls.updatePlaybackButtons();
  check(controls.$('playScope').value==='single'&&!controls.$('playScope').disabled,'paused scope can be changed');
  controls.set({kind:'group',state:'playing',total:5,completed:2,failed:1});controls.updatePlaybackButtons();
  check(controls.$('practiceProgress').value===3&&controls.$('practiceProgress').max===5&&controls.$('practiceProgress')['aria-valuetext'].includes('nghe được 2, lỗi 1'),'group progress includes failed attempts but distinguishes successful listening');
  controls.set({kind:'group',state:'playing',total:5,completed:3,failed:2});controls.updatePlaybackButtons();
  check(controls.$('practiceProgress').value===5,'processed queue reaches full progress despite skipped clips');
  controls.set(null,true);controls.updatePlaybackButtons();
  check(controls.$('playScope').value==='group'&&controls.$('playScope').options[2].textContent==='Ôn âm khó','preferred scope restored');
  let disabledWrites=0;
  for(const id of ['playScope','practiceOrderMode']){
    const node=controls.$(id);let disabled=node.disabled;
    Object.defineProperty(node,'disabled',{get(){return disabled},set(v){disabledWrites++;disabled=v}});
  }
  controls.updatePlaybackButtons();
  check(disabledWrites===0,'unchanged playback state does not rewrite disabled controls');
  controls.set({kind:'group',state:'playing',total:5,completed:0,failed:0},true);controls.updatePlaybackButtons();
  check(disabledWrites===2&&controls.$('playScope').disabled&&controls.$('practiceOrderMode').disabled,'changed playback state disables both controls exactly once');
  controls.updatePlaybackButtons();
  check(disabledWrites===2,'repeated group progress does not rewrite disabled controls');
  controls.set(null,true);controls.updatePlaybackButtons();
  check(disabledWrites===4&&!controls.$('playScope').disabled&&!controls.$('practiceOrderMode').disabled,'idle restores both controls exactly once');
  const scrollRig=new Function(`
    let x=40,y=60,cellX=220,cellY=160,listY=200;const events=[];
    const read=(key,v)=>{events.push('read:'+key);return v};
    const scroller={
      get scrollLeft(){return read('left',x)},set scrollLeft(v){events.push('write:left');x=v},
      get scrollTop(){return read('top',y)},set scrollTop(v){events.push('write:top');y=v},
      get clientWidth(){return read('width',300)},get clientHeight(){return read('height',200)},
      get clientLeft(){return read('borderX',2)},get clientTop(){return read('borderY',3)},
      get scrollWidth(){return read('scrollWidth',900)},get scrollHeight(){return read('scrollHeight',700)},
      getBoundingClientRect(){return read('viewport',{left:20,top:10})}
    };
    const chart={tHead:{getBoundingClientRect(){return read('header',{height:25})}}};
    const target={cell:{getBoundingClientRect(){return read('cell',{left:cellX+40-x,top:cellY+60-y,width:50,height:30})},
      parentElement:{querySelector(){return {getBoundingClientRect(){return read('sticky',{width:40})}}}}}};
    const list={getBoundingClientRect(){return read('list',{top:listY+60-y})}};
    const $=id=>id==='scroller'?scroller:chart;
    ${take('function scrollMatrixTo(','function jumpListMatch(')}
    return {matrix(){events.length=0;scrollMatrixTo(target);return {x,y,events:[...events]}},
      list(offset){events.length=0;scrollListTo(list,offset);return {x,y,events:[...events]}},
      cellAt(a,b){cellX=a;cellY=b},listAt(v){listY=v}};
  `)();
  let scrolled=scrollRig.matrix();
  check(scrolled.x===93&&scrolled.y===109.5,'matrix centers cell within viewport excluding sticky headers and borders');
  check(scrolled.events.slice(-2).join()==='write:left,write:top'&&scrolled.events.filter(e=>e==='read:width').length===1,'matrix reads both axes before either write and reads client width once');
  check(!scrollRig.matrix().events.some(e=>e.startsWith('write:')),'already centered matrix cell does not rewrite scroll');
  scrollRig.cellAt(2000,-1000);scrolled=scrollRig.matrix();
  check(scrolled.x===600&&scrolled.y===0,'matrix clamps both axes at scroll boundaries');
  check(!scrollRig.matrix().events.some(e=>e.startsWith('write:')),'matrix at boundary does not repeat scroll writes');
  scrolled=scrollRig.list(25);
  check(scrolled.y===222&&scrolled.x===600&&scrolled.events.at(-1)==='write:top','list scroll honors sticky offset and leaves horizontal position unchanged');
  check(!scrollRig.list(25).events.some(e=>e.startsWith('write:')),'list already aligned does not rewrite scroll');
  scrollRig.listAt(3000);
  check(scrollRig.list(25).y===500&&!scrollRig.list(25).events.some(e=>e.startsWith('write:')),'list clamps to bottom and avoids redundant write');
  scrollRig.listAt(-3000);
  check(scrollRig.list(25).y===0&&!scrollRig.list(25).events.some(e=>e.startsWith('write:')),'list clamps to top and avoids redundant write');
  check(!html.includes('id="favoriteFilter"')&&!html.includes('id="chartHint"')&&html.includes('value="favorites"'),'no redundant filter or count');
  check(!html.includes('id="stopControl"')&&!app.includes('stopControl'),'stop button and JS removed');
  check(!html.includes('id="syllablePosition"')&&!app.includes("$('syllablePosition')"),'position counter removed');
  check(!/id="(?:prevSyllable|nextSyllable)"/.test(html)&&!/(?:prevSyllable|nextSyllable|stepSyllable|updateSyllableNav|navigationState)/.test(app),'previous/next syllable controls and unused code removed');
  const validateQueue=new Function(take('function isPlayableSequence(','async function play(seq')+'return isPlayableSequence;')();
  const fullQueue=order.flatMap(s=>[1,2,3,4].map(t=>[s,t]));
  let lookups=0;
  check(validateQueue(fullQueue,order,()=>{lookups++;return [1,2,3,4]})&&lookups===411,'1644 clips validate with only 411 tone lookups');
  check(!validateQueue([],order,()=>[1,2,3,4]),'empty queue rejected');
  check(!validateQueue([['ma',3]],['ni'],()=>[1,2,3,4]),'out-of-scope queue rejected');
  check(!validateQueue([['ma',3]],['ma'],()=>[1,2]),'unavailable saved tone rejected');
  // Actual render, detail, and first-click playback, using a minimal DOM and fake audio.
  const startupRig=new Function('data','byS',`
    const tones=[1,2,3,4],missingHuman=new Set(),favorites=new Set(['ma:3','ni:2']);
    ${accents}
    ${helper}
    ${parser}
    ${take('function allowedTones(','// Build the full matrix once;')}
    ${take('function matchesScope(','function updateFavoriteControls()')}
    ${take('function updateFavoriteControls()','function toggleFavorite()')}
    ${take('function changeInitialFilter(','function chooseVisibleSelection(')}
    ${take('function chooseVisibleSelection(','function status(')}
    ${take('function status(','const icons=')}
    ${take('function isPlayableSequence(','// Quiz is')}
    let selected=null,lastStudied='ni',tone=1,favoritesOnly=false,session=null,lastQuery=null,lastInput=null,foundRows=data,practiceOrder=[],previousSelection=null,renderedSyllable=null,initialFilter='',view='matrix',normalView='matrix',manualView=false,viewUpdates=0;
    let restoringBackup=false,activeRestoreId=null;function scheduleWorkspaceSave(){}
    let noticeSerial=0;const noticeTimers=new Map();
    function setTimeout(fn){noticeTimers.set(++noticeSerial,fn);return noticeSerial}
    function clearTimeout(id){noticeTimers.delete(id)}
    const allInitialGroups=new Map(data.map(r=>[r[0],true]));
    const events=[],nodes=new Map();let attributeWrites=0,toneBuilds=0;
    function make(){const cls=new Set();return {hidden:false,disabled:false,value:'',textContent:'',dataset:{},attrs:{},options:[{},{},{}],classList:{toggle(k,v){if(v)cls.add(k);else cls.delete(k)},contains(k){return cls.has(k)}},getAttribute(k){return this.attrs[k]??null},setAttribute(k,v){attributeWrites++;this.attrs[k]=v}}}
    const $=id=>{if(!nodes.has(id))nodes.set(id,make());return nodes.get(id)};
    const viewSelect=$('viewSelect'),toneGrid=$('toneGrid'),normalized=new Map(data.map(r=>[r[2],norm(r[2])]));
    let toneNodes=[],toneMarkup='';
    Object.defineProperty(toneGrid,'innerHTML',{get(){return toneMarkup},set(value){toneMarkup=value;toneBuilds++;toneNodes=value?tones.map(t=>{const strong={textContent:''},style=new Map();return Object.assign(make(),{dataset:{tone:String(t)},querySelector:()=>strong,style:{getPropertyValue:k=>style.get(k)||'',setProperty:(k,v)=>style.set(k,v)}})}):[]}});
    toneGrid.querySelectorAll=()=>toneNodes;
    $('status').hidden=true;
    const document={body:make()};
    const cells=data.map(r=>({key:norm(r[2]),cell:Object.assign(make(),{dataset:{cell:r[2]}}),button:make()}));
    const cellByKey=new Map(cells.map(c=>[c.key,c]));
    function findSearchTarget(q){if(!q)return null;return cells.find(c=>c.key===q&&!c.button.disabled)||cells.find(c=>c.key.includes(q)&&!c.button.disabled)||null}
    function updateView(){viewUpdates++;practiceOrder=foundRows.map(r=>r[2])}
    function syncListSelection(){}
    function updatePracticeControls(){}function updatePlaybackButtons(){}
    function savePreferences(){events.push('saved:'+lastStudied);return true}
    function syncStoredFavorites(){return false}
    function refreshFavoriteDisplay(){render(true)}
    function revealSyllable(s){events.push('reveal:'+s)}
    function cancel(){session=null}
    function live(s){return session===s}
    function getCtx(){}function waitPlaying(s){return live(s)}
    function one(s,t){events.push('heard:'+s+t);return Promise.resolve(true)}
    function sleep(){return Promise.resolve()}function neutralNotice(){events.push('neutral')}
    render();
    return {state:()=>({selected,lastStudied,tone,hidden:$('player').hidden,statusHidden:$('status').hidden,notice:$('status').textContent,large:$('large').textContent,stars:viewSelect.options[2].textContent,marked:$('favoriteToggle').attrs['aria-pressed'],count:practiceOrder.length,selectedCells:cells.filter(c=>c.cell.classList.contains('selected')).map(c=>c.cell.dataset.cell),activeTones:toneGrid.querySelectorAll().filter(b=>b.attrs['aria-pressed']==='true').map(b=>b.dataset.tone)}),query(v){$('query').value=v;render()},saved(v){favoritesOnly=v;initialFilter='';render(true)},filter:changeInitialFilter,order:()=>practiceOrder.slice(),initial:()=>initialFilter,manual:()=>manualView,mode:()=>favoritesOnly?'favorites':view,viewUpdates:()=>viewUpdates,matrix(){favoritesOnly=false;view='matrix';initialFilter='';render(true)},click(s){return playSyllable(s)},play,events,
      session:()=>session,toneNodes:()=>toneNodes,toneBuilds:()=>toneBuilds,attributeWrites:()=>attributeWrites,redraw:()=>render(true),addSaved(k){favorites.add(k);refreshFavoriteDisplay()},removeSaved(k){favorites.delete(k);refreshFavoriteDisplay()}};
  `)(rows,byS);
  // Deterministic lifecycle tests run the actual notice function.
  const noticeRig=new Function(`
    let session=null,serial=0,writes=0;const timers=new Map(),history=[],classes=new Set();
    const node={hidden:true,text:'',get textContent(){return this.text},set textContent(v){this.text=v;writes++},classList:{toggle(k,v){if(v)classes.add(k);else classes.delete(k)},contains(k){return classes.has(k)}}};
    const $=()=>node;function quizAudioMessage(...args){history.push(args)}
    function setTimeout(fn,ms){const id=++serial;timers.set(id,{fn,ms});return id}
    function clearTimeout(id){timers.delete(id)}
    ${take('function status(','const icons=')}
    return {status,clearStudyNotice,node,timers,history,writes:()=>writes,session(v){session=v},expire(){for(const t of [...timers.values()])t.fn()}};
  `)();
  noticeRig.status('Saved',false,false,'success');
  noticeRig.status('Routine audio',false,true);
  check(noticeRig.node.textContent==='Saved'&&!noticeRig.node.hidden,'quiet playback cannot overwrite explicit success');
  check(!noticeRig.node.hidden&&noticeRig.node.classList.contains('success')&&noticeRig.timers.size===1&&[...noticeRig.timers.values()][0].ms===5000,'success notice auto-hides after five seconds');
  const stale=[...noticeRig.timers.values()][0].fn,oldWrites=noticeRig.writes();
  noticeRig.status('Saved',false,false,'success');
  check(noticeRig.writes()===oldWrites&&noticeRig.timers.size===1,'identical notice does not rewrite live region or restart timer');
  noticeRig.status('Important error',true);
  stale();
  check(!noticeRig.node.hidden&&noticeRig.node.textContent==='Important error'&&noticeRig.node.classList.contains('error')&&!noticeRig.node.classList.contains('success')&&noticeRig.timers.size===0,'stale expiry cannot erase newer error');
  noticeRig.status('Routine audio',false,true);
  check(noticeRig.node.textContent==='Important error'&&!noticeRig.node.hidden,'quiet playback cannot hide visible error');
  noticeRig.clearStudyNotice();noticeRig.status('Routine audio',false,true);
  check(noticeRig.node.hidden&&noticeRig.node.textContent==='Routine audio'&&noticeRig.timers.size===0,'new playback retains hidden diagnostics only');
  noticeRig.status('Unsupported tone',false,false,'warning');
  noticeRig.expire();
  check(!noticeRig.node.hidden&&noticeRig.node.classList.contains('warning')&&!noticeRig.node.classList.contains('error'),'warnings persist without timer');
  noticeRig.status('Information');
  check(!noticeRig.node.classList.contains('warning')&&[...noticeRig.timers.values()][0].ms===8000,'information replaces warning with eight-second timeout');
  noticeRig.expire();
  check(noticeRig.node.hidden&&!noticeRig.node.textContent&&noticeRig.timers.size===0,'expiry clears notice and timer');
  noticeRig.status('Routine audio',false,true);
  noticeRig.status('Completed 4/4',false,true,'success');
  check(!noticeRig.node.hidden&&noticeRig.node.classList.contains('success')&&noticeRig.node.textContent==='Completed 4/4'&&[...noticeRig.timers.values()][0].ms===5000,'low-priority completion is visible over hidden routine diagnostics');
  noticeRig.status('Saved',false,false,'success');
  noticeRig.status('Completed 4/4',false,true,'success');
  check(noticeRig.node.textContent==='Saved','completion cannot overwrite explicit save confirmation');
  noticeRig.status('Storage error',true);noticeRig.status('Completed 4/4',false,true,'success');
  check(noticeRig.node.classList.contains('error')&&noticeRig.node.textContent==='Storage error','completion cannot conceal active error');
  noticeRig.status('Important warning',false,true,'warning');
  check(!noticeRig.node.hidden&&noticeRig.node.classList.contains('warning')&&noticeRig.timers.size===0,'warnings remain visible even with low-priority flag');
  noticeRig.clearStudyNotice();
  noticeRig.session({kind:'quiz'});noticeRig.status('Quiz saved',false,false,'success');
  check(JSON.stringify(noticeRig.history)==='[["Quiz saved",false,true]]'&&noticeRig.node.hidden,'quiz routes to its own live region');
  const initial=startupRig.state();
  check(initial.selected===null&&initial.lastStudied==='ni'&&initial.hidden&&initial.statusHidden&&initial.count===411,'startup hides panel despite restored syllable');
  check(!initial.selectedCells.length&&!initial.activeTones.length&&initial.stars==='Âm khó (2)'&&startupRig.events.length===0,'startup no active cells, no writes or audio, saved count retained');
  const groupNames=[...new Set(rows.map(r=>r[0]))];
  for(const i of groupNames){
    startupRig.filter(i);
    const expected=rows.filter(r=>r[0]===i).map(r=>r[2]);
    check(startupRig.initial()===i&&startupRig.manual()&&JSON.stringify(startupRig.order())===JSON.stringify(expected),'exact initial group locks list view '+i);
    check(startupRig.state().hidden&&startupRig.events.length===0,'initial filtering does not select or play '+i);
  }
  startupRig.filter('invalid');check(startupRig.initial()===groupNames.at(-1),'invalid group ignored');
  startupRig.filter('m');startupRig.query('ni');
  check(startupRig.state().count===0&&startupRig.initial()==='m','search intersects current group, no hidden reset');
  startupRig.query('');check(startupRig.order().every(s=>byS.get(s)[0]==='m'),'clear search preserves selected initial');
  startupRig.filter('');check(startupRig.state().count===411&&startupRig.state().hidden,'all initials restore 411 without selecting');
  startupRig.matrix();startupRig.query('ni');
  const beforeMatrixGroup=startupRig.viewUpdates();
  startupRig.filter('n');
  check(startupRig.mode()==='list'&&startupRig.initial()==='n'&&startupRig.viewUpdates()===beforeMatrixGroup+1&&startupRig.order().every(s=>byS.get(s)[0]==='n'&&s.includes('ni'))&&startupRig.state().selected===null,'matrix enters chosen list group with one render and retains query');
  startupRig.saved(true);
  const beforeSavedGroup=startupRig.viewUpdates();
  startupRig.filter('m');
  check(startupRig.mode()==='list'&&startupRig.initial()==='m'&&startupRig.viewUpdates()===beforeSavedGroup+1&&startupRig.state().count===0&&startupRig.state().selected===null,'favorites enters empty filtered list with one render and no implicit selection');
  startupRig.query('');startupRig.filter('');
  startupRig.query('ma3');check(startupRig.state().hidden&&startupRig.state().selected===null,'search before selection stays hidden');
  startupRig.saved(true);check(startupRig.state().hidden&&startupRig.state().count===1,'saved filter before selection stays hidden');
  startupRig.saved(false);
  startupRig.click('ma');check(startupRig.state().selected==='ma'&&startupRig.state().tone===3&&!startupRig.state().hidden&&startupRig.state().large==='mǎ','first click reveals exact marked tone');
  check(startupRig.state().activeTones.join()==='3'&&startupRig.state().marked==='true'&&startupRig.state().lastStudied==='ma'&&startupRig.events.includes('heard:ma3'),'first click exact star, sound and persisted position');
  const initialToneNodes=startupRig.toneNodes(),initialToneBuilds=startupRig.toneBuilds();
  const beforeRedraw=startupRig.attributeWrites();startupRig.redraw();
  check(startupRig.toneNodes()===initialToneNodes&&startupRig.toneBuilds()===initialToneBuilds,'same selection keeps tone controls intact');
  check(startupRig.attributeWrites()===beforeRedraw,'unchanged detail does not repeat ARIA writes');
  const running=startupRig.session();
  startupRig.query('mǎ');
  check(startupRig.session()===running&&startupRig.state().tone===3,'equivalent marked query does not cancel');
  startupRig.query('ＭＡ ３');
  check(startupRig.session()===running&&startupRig.state().tone===3,'equivalent fullwidth query preserves playback');
  startupRig.query('m\u200bǎ');
  check(startupRig.session()===running&&startupRig.state().tone===3,'copied invisible formatting does not restart playback');
  startupRig.query('ma 4');
  check(startupRig.session()===null&&startupRig.state().tone===4,'different explicit tone cancels old playback');
  startupRig.query('');startupRig.click('ma');
  check(startupRig.session()!==null,'playback running before group switch');
  startupRig.filter('n');
  check(startupRig.session()===null&&startupRig.state().selected===null&&startupRig.state().hidden&&startupRig.order().every(s=>byS.get(s)[0]==='n'),'switch to another group cancels old audio and clears out-of-group selection');
  check(!startupRig.click('ma'),'out-of-group syllable cannot play');
  const groupQueue=logic.buildGroupSequence(startupRig.order(),byS,'ni','');
  check(groupQueue.length===startupRig.order().length*4&&groupQueue.every(([s])=>byS.get(s)[0]==='n'),'group playback uses only filtered syllables');
  check(logic.buildToneQuiz(startupRig.order(),missing).every(([s])=>byS.get(s)[0]==='n'),'quiz uses only filtered syllables');
  startupRig.filter('');startupRig.click('ma');
  startupRig.query('zzzzz');check(startupRig.state().hidden&&startupRig.state().selected===null&&!startupRig.state().selectedCells.length,'no results hides and clears player');
  check(!startupRig.state().statusHidden&&startupRig.state().notice.includes('Đã dừng phát vì thay đổi tìm kiếm'),'empty results preserve playback cancellation notice outside hidden player');
  startupRig.query('');check(startupRig.state().hidden&&startupRig.state().count===411&&startupRig.state().lastStudied==='ma','clear after empty does not auto-select');
  startupRig.saved(true);startupRig.play([['ni',2]]);
  check(!startupRig.state().hidden&&startupRig.state().large==='ní'&&startupRig.state().activeTones.join()==='2','saved pair click reveals exact tone');
  startupRig.play([['ni',2],['ma',3]],'group');
  const activeQueue=startupRig.session();
  startupRig.addSaved('ba:1');
  check(startupRig.session()===activeQueue,'unrelated added favorite preserves active group');
  startupRig.removeSaved('ma:3');
  check(startupRig.session()===null,'pending removed favorite cancels active group');
  check(startupRig.state().stars==='Âm khó (2)','count refreshed after remove');
  const jumpHelper=new Function('Option',take('function updateGroupJump(','function updateListContent(')+'return {updateGroupJump,updateListNavigation};')(function Option(text,value){this.text=text;this.value=value});
  const {updateGroupJump,updateListNavigation}=jumpHelper;
  const jump={hidden:false,disabled:false,value:'m',dataset:{},children:[],get options(){return this.children},replaceChildren(...children){this.children=children}};
  const groups=new Map([['m',['ma']],['n',['ni']]]);
  updateGroupJump(jump,'list',true,['m','n'],groups,'m');
  check(jump.hidden&&jump.disabled&&jump.children.length===3&&jump.value===''&&jump.dataset.filtered==='false','saved mode hides picker and resets to all initials');
  const options=jump.children;
  updateGroupJump(jump,'list',false,['m','n'],groups,'m');
  check(!jump.hidden&&!jump.disabled&&jump.value==='m'&&jump.dataset.filtered==='true'&&jump.children===options&&jump.children.map(o=>o.value).join(',')===',m,n','normal list preserves native options');
  updateGroupJump(jump,'list',false,['m','n'],groups,'n');
  check(jump.children===options&&jump.value==='n','change group without replacing options');
  updateGroupJump(jump,'list',false,['m','n'],groups,'m',new Map([['n',['ni']]]));
  check(jump.children===options&&jump.value==='m'&&jump.children[1].text==='m (0)'&&jump.children[2].text==='n (1)','query updates counts without replacing options, including selected zero-result group');
  updateGroupJump(jump,'list',false,['m','n'],groups,'');
  check(jump.children===options&&jump.children[1].text==='m (1)','clear search restores full group counts without replacing options');
  check(!jump.hidden&&jump.value===''&&jump.dataset.filtered==='false'&&jump.children[0].text==='Tất cả thanh mẫu','all choice always available');
  updateGroupJump(jump,'matrix',false,['m','n'],groups,'n');
  check(jump.hidden&&jump.disabled&&jump.children.length===3&&jump.value===''&&jump.children===options,'matrix resets and hides native picker without recreating options');
  updateGroupJump(jump,'list',true,[],groups);
  check(jump.hidden&&jump.disabled&&jump.children.length===1,'empty chart safely disables combined list picker');
  let focus=null;
  const opener={hidden:false,disabled:false,focus(){focus=this}};
  jump.focus=function(){focus=this};
  updateListNavigation(opener,jump,'matrix',false,['m','n'],groups,'n',groups,null);
  check(!opener.hidden&&!opener.disabled&&jump.hidden&&jump.disabled&&jump.value==='','matrix exposes only direct List button');
  updateListNavigation(opener,jump,'list',false,['m','n'],groups,'',groups,opener);
  check(opener.hidden&&opener.disabled&&!jump.hidden&&!jump.disabled&&jump.value===''&&focus===jump,'entering list opens all initials and transfers keyboard focus');
  updateListNavigation(opener,jump,'list',false,['m','n'],groups,'n',groups,jump);
  check(jump.value==='n'&&jump.dataset.filtered==='true','active picker still filters one initial');
  updateListNavigation(opener,jump,'list',true,['m','n'],groups,'n',groups,jump);
  check(!opener.hidden&&!opener.disabled&&jump.hidden&&jump.disabled&&jump.value===''&&focus===opener,'favorites exposes direct button and transfers focus from outgoing picker');
  focus=null;
  updateListNavigation(opener,jump,'list',false,['m','n'],groups,'',groups,null);
  check(!jump.hidden&&opener.hidden&&jump.value===''&&focus===null,'returning to all initials does not steal unrelated focus');
  // Actual media adapters and playback loop with deterministic timers, no real speakers.
  const humanRig=new Function(`
    let session={state:'playing',clip:null},audio=null,serial=0,fail='';
    const timers=new Map();
    const $=()=>({value:'1'});
    function live(s){return session===s}
    function setAudible(s,v){s.audible=v}
    function status(){}
    function setTimeout(fn){timers.set(++serial,fn);return serial}
    function clearTimeout(id){timers.delete(id)}
    class Audio{
      constructor(){if(fail==='constructor')throw Error('no media');audio=this;this.paused=true;this.loads=0;this.removed=0}
      set src(v){if(fail==='source')throw Error('bad source');this.url=v}
      set playbackRate(v){if(fail==='rate')throw Error('bad rate');this.rate=v}
      play(){this.paused=false;return fail==='play'?Promise.reject(Error('denied')):Promise.resolve()}
      pause(){this.paused=true;if(fail==='cleanup')throw Error('pause failed')}
      removeAttribute(){this.removed++}
      load(){this.loads++;if(fail==='cleanup')throw Error('load failed')}
    }
    ${take('function humanClip(','// Load machine index')}
    return {start(){return humanClip('sample.mp3',session)},audio:()=>audio,session,timers,fail(v){fail=v}};
  `)();
  const scriptRig=new Function(`
    let serial=0,appendFails=false,removeFails=false,ready=false,readyFails=false,appends=0,removes=0,last=null;
    const timers=new Map(),audioLoads=new Map();
    function setTimeout(fn){timers.set(++serial,fn);return serial}
    function clearTimeout(id){timers.delete(id)}
    const document={createElement(){last={remove(){removes++;if(removeFails)throw Error('remove failed')}};return last},head:{appendChild(){appends++;if(appendFails)throw Error('append blocked')}}};
    ${take('function loadScript(','async function getMachine(')}
    return {start(){return loadScript('audio/test.js',()=>{if(readyFails)throw Error('ready failed');return ready})},timers,audioLoads,node:()=>last,counts:()=>({appends,removes}),mode(v){appendFails=!!v.append;removeFails=!!v.remove;ready=!!v.ready;readyFails=!!v.read},expire(){for(const f of [...timers.values()])f()}};
  `)();
  const fallbackRig=new Function(`
    let selected='ma',tone=1,favoritesOnly=false,session={state:'playing',kind:'group'},machine=0,human=0,only=false,restore=false,reveals=0;
    const humanOnly={has:()=>only},missingHuman=new Set(),$=()=>({value:'human'}),messages=[];
    function live(s){return session===s}async function waitPlaying(s){return live(s)}
    function mark(s,t){return s+t}function updateDetail(){if(restore)session=null}function revealSyllable(){reveals++}
    function status(s,err=false){messages.push([s,err])}
    async function humanClip(){human++;throw Error('unexpected media failure')}
    async function offlineClip(){machine++;return true}
    ${take('async function one(','// Validate a long queue')}
    return {run(){return one('ma',1,session)},counts:()=>({human,machine,reveals}),only(v){only=v},restore(){restore=true;return one('ni',2,session)},messages};
  `)();
  const offlineRig=new Function(`
    let session={state:'playing',clip:null},serial=0,pending=[],nodes=0,stopped=0,lastNode=null,metadata=[0,0,1],bufferDuration=2,speed='1',rateFails=false;
    const timers=new Map(),deadlines=new Map();
    const $=()=>({value:speed});
    const c={state:'suspended',currentTime:0,destination:{},resume(){return new Promise(resolve=>pending.push(resolve))},createBufferSource(){nodes++;lastNode={playbackRate:{set value(v){if(rateFails)throw Error('rate blocked');this.rate=v}},connect(){},disconnect(){},start(){},stop(){stopped++}};return lastNode}};
    function getCtx(){return c}
    async function getMachine(){return {index:{ma1:metadata},groups:['m']}}
    async function decode(){return {duration:bufferDuration}}
    function live(s){return session===s}
    async function waitPlaying(s){return live(s)}
    function setAudible(s,v){s.audible=v}
    function setTimeout(fn,ms){timers.set(++serial,fn);deadlines.set(serial,ms);return serial}
    function clearTimeout(id){timers.delete(id);deadlines.delete(id)}
    ${take('async function offlineClip(','const sleep=')}
    return {start(){session.state='playing';return offlineClip('ma',1,session)},session,timers,pending,deadlines,state:()=>({nodes,stopped}),pause(){session.state='paused';session.clip.pause()},resume(){session.state='playing';session.clip.resume()},expire(){for(const f of [...timers.values()])f()},resolve(){c.state='running';pending.shift()?.()},advance(v){c.currentTime=v},rate(v){speed=String(v);session.clip.setRate(v)},end(){lastNode.onended()},invalid(v,d=2){metadata=v;bufferDuration=d},failRate(v){rateFails=v}};
  `)();
  const queueRig=new Function(`
    let selected='ma',tone=1,session=null,favoritesOnly=false,outcomes=[],calls=[],messages=[],progress=[],activeRestoreId=null;
    function syncStoredFavorites(){return false}function refreshFavoriteDisplay(){}
    const practiceOrder=['ma','ni','ba','pa','ta'];
    const $=()=>({value:''});
    function allowedTones(){return [1,2,3,4]}
    function cancel(){session=null}
    function clearStudyNotice(){}
    function updateDetail(){}
    function updatePlaybackButtons(){if(session)progress.push([session.completed,session.failed])}
    function revealSyllable(){}
    function mark(s,t){return s+t}
    function status(s,err=false,quiet=false,level='info'){messages.push([s,err,quiet,level])}
    function getCtx(){}
    function live(s){return session===s}
    function waitPlaying(s){return live(s)}
    async function one(s,t){calls.push([s,t]);return outcomes.shift()}
    async function sleep(){}
    ${take('function isPlayableSequence(','// Quiz is')}
    return {run(seq,kind,values){outcomes=values.slice();calls=[];messages=[];progress=[];return play(seq,kind)},result:()=>({calls,messages,progress,session})};
  `)();
  // Regression for A -> B -> A writes across tabs and quota-failure merges.
  const backupLogic=new Function(helper+parser+take('function sanitizePreferences(','function readPreferences(')+take('const BACKUP_KIND=','let backupBusy=false;')+'return {parseBackup,buildBackupDocument,backupSummary,backupConfirmation,readStoredWorkspace,readRecovery,backupByteLength,sanitizeStudySettings,backupChecksum};')();
  check(JSON.stringify(backupLogic.sanitizeStudySettings({practiceOrder:'shuffle',playScope:'group'}))===JSON.stringify({practiceOrder:'shuffle',playScope:'group'}),'valid study settings preserved');
  check(JSON.stringify(backupLogic.sanitizeStudySettings({practiceOrder:'bad',playScope:'bad'}))===JSON.stringify({practiceOrder:'ordered',playScope:'all'}),'invalid settings fall back safely');
  const allKeys=order.flatMap(s=>[1,2,3,4].map(t=>s+':'+t));
  const fullPreferences={source:'offline',speed:'0.65',syllable:'ni',favorites:allKeys};
  const workspace={selected:'ni',tone:2,view:'list',normalView:'list',manualView:true,initialFilter:'n',query:'ni',playScope:'single',practiceOrder:'shuffle',scrollTop:12,scrollLeft:0};
  const backupDoc=backupLogic.buildBackupDocument(fullPreferences,workspace,byS,new Date('2026-12-15T08:30:42.123Z'));
  check(backupDoc.version===5&&Object.keys(backupDoc).join()==='kind,version,createdAt,preferences,state,checksum'&&/^[0-9a-f]{8}$/.test(backupDoc.checksum),'full backup v5 schema with checksum');
  // Independent legacy bitwise implementation, including both UTF-16 surrogate code units.
  function legacyChecksum(payload){
    const text=JSON.stringify(payload);let crc=0xffffffff;
    for(let i=0;i<text.length;i++){
      const code=text.charCodeAt(i);
      for(const byte of [code&255,code>>>8]){
        crc^=byte;
        for(let bit=0;bit<8;bit++)crc=(crc>>>1)^((crc&1)?0xedb88320:0);
      }
    }
    return ((crc^0xffffffff)>>>0).toString(16).padStart(8,'0');
  }
  const {checksum:legacyFull,...fullPayload}=backupDoc;
  for(const payload of [null,{},'',{query:'mǎ nǚ 中文 😀'},Array.from({length:256},(_,i)=>String.fromCharCode(i)).join(''),fullPayload]){
    check(backupLogic.backupChecksum(payload)===legacyChecksum(payload),'table CRC matches legacy bitwise UTF-16LE checksum');
  }
  check(legacyFull===legacyChecksum(fullPayload)&&backupLogic.parseBackup(JSON.stringify({...fullPayload,checksum:legacyFull}),byS).version===5,'existing v5 backup checksum remains valid');
  const roundtrip=backupLogic.parseBackup(JSON.stringify(backupDoc),byS);
  check(JSON.stringify(roundtrip.preferences)===JSON.stringify(fullPreferences)&&JSON.stringify(roundtrip.state)===JSON.stringify(workspace),'all 1644 exact pairs and workspace roundtrip');
  check(roundtrip.createdAt==='2026-12-15T08:30:42.123Z','creation date verified');
  check(backupLogic.backupByteLength('aü😀')===7&&backupLogic.backupByteLength('')===0,'UTF-8 backup size exact');
  const v4={kind:'pvt-pinyin-backup',version:4,preferences:fullPreferences,state:workspace};
  check(backupLogic.parseBackup(JSON.stringify(v4),byS).state.query==='ni','v4 snapshot without checksum still supported');
  const emptyDoc=backupLogic.buildBackupDocument({...fullPreferences,favorites:[]},workspace,byS);
  check(backupLogic.parseBackup(JSON.stringify(emptyDoc),byS).preferences.favorites.length===0,'empty list roundtrip');
  const v1={kind:'pvt-pinyin-backup',version:1,preferences:{source:'human',speed:'1',syllable:null,favorites:['ma','ni','ma']}};
  const legacyBackup=backupLogic.parseBackup('\uFEFF'+JSON.stringify(v1),byS);
  check(legacyBackup.version===1&&legacyBackup.preferences.favorites.join()==='ma:1,ni:1','BOM and old v1 migration deduplicated');
  const v2={kind:'pvt-pinyin-backup',version:2,preferences:{source:'human',speed:'0.8',syllable:'ma',favorites:['ma:3','ni:2','ma:3']}};
  check(backupLogic.parseBackup(JSON.stringify(v2),byS).preferences.source==='human','v2 preserves included settings');
  const v3={kind:'pvt-pinyin-backup',version:3,favorites:['ma:3','ni:2','ma:3']};
  check(backupLogic.parseBackup(JSON.stringify(v3),byS).preferences.favorites.join()==='ma:3,ni:2','v3 retains exact pairs only');
  const partial=backupLogic.buildBackupDocument({...fullPreferences,favorites:['ma:3','ni:2']},workspace,byS);
  const parsedBackup=backupLogic.parseBackup(JSON.stringify(partial),byS);
  check(JSON.stringify(backupLogic.backupSummary(parsedBackup,new Set(['ma:3','ma:4'])))===JSON.stringify({total:2,added:1,removed:1,unchanged:1}),'preview reports exact replacement');
  check(backupLogic.backupConfirmation(legacyBackup,new Set()).includes('thanh 1'),'legacy migration explained');
  check(backupLogic.backupConfirmation(parsedBackup,new Set()).includes('THAY THẾ'),'explicit destructive restore warning');
  check(backupLogic.backupConfirmation(backupLogic.parseBackup(JSON.stringify(v3),byS),new Set()).includes('chỉ chứa Âm khó'),'v3 limitation explained');
  for(const broken of ['{broken','null',JSON.stringify({...partial,kind:'other'}),JSON.stringify({...partial,version:6}),JSON.stringify({...partial,checksum:'00000000'}),JSON.stringify({...partial,createdAt:'invalid'}),JSON.stringify({...partial,state:{...workspace,query:'n'}}),JSON.stringify({...partial,preferences:{...partial.preferences,speed:'1'}}),JSON.stringify({...partial,preferences:{...partial.preferences,favorites:['ma:5']}}),JSON.stringify({...partial,preferences:{...partial.preferences,favorites:['bogus:1']}}),JSON.stringify({...partial,preferences:{...partial.preferences,speed:'bad'}}),JSON.stringify({...partial,state:{...workspace,tone:5}}),JSON.stringify({...partial,state:{...workspace,initialFilter:'b'}}),JSON.stringify({...partial,state:{...workspace,view:'favorites',selected:'ma',tone:4,initialFilter:'',query:''}}),JSON.stringify({...partial,state:null})]){
    let rejected=false;try{backupLogic.parseBackup(broken,byS)}catch(_){rejected=true}
    check(rejected,'invalid backup rejected without repair');
  }
  const confirmationRig=new Function(`
    const PREF_KEY='v2',favorites=new Set(['ma:3']);
    let quiz=null,raw=JSON.stringify({favorites:['ma:3']}),next=null,confirmed=[],restored=[],notices=[],reads=0;
    const localStorage={getItem(){reads++;if(next!==null){raw=next;next=null}return raw}};
    function syncStoredFavorites(snapshot=raw){favorites.clear();for(const key of JSON.parse(snapshot).favorites)favorites.add(key);return true}
    function refreshFavoriteDisplay(){}
    function backupConfirmation(){return [...favorites].join(',')}
    function restoreSnapshot(){restored.push([...favorites].join(','));return true}
    function backupNotice(message,error=false){notices.push([message,error])}
    let duringConfirm=null;
    const window={confirm(message){confirmed.push(message);if(duringConfirm!==null){raw=duringConfirm;duringConfirm=null}return true}};
    ${take('function confirmAndRestoreBackup(','function setBackupBusy(')}
    return {run:()=>confirmAndRestoreBackup({version:5}),remote(keys){next=JSON.stringify({favorites:keys})},during(keys){duringConfirm=JSON.stringify({favorites:keys})},confirmed,restored,notices,reads:()=>reads};
  `)();
  confirmationRig.remote(['ni:2','ma:4']);
  check(confirmationRig.run()&&confirmationRig.confirmed[0]==='ni:2,ma:4'&&confirmationRig.restored[0]==='ni:2,ma:4'&&confirmationRig.reads()===2,'restore preview and safety snapshot use the same latest record');
  confirmationRig.remote(['ma:1']);confirmationRig.during(['ni:3']);
  check(!confirmationRig.run()&&confirmationRig.confirmed[1]==='ma:1'&&confirmationRig.restored.length===1&&confirmationRig.notices.at(-1)[1],'concurrent update during confirmation still aborts restoration');
  const importRig=new Function('byS',`
    const PREF_KEY='v2',favorites=new Set(['ma:3','ma:4']),pendingFavorites=new Map([['ma:4',true]]),nodes=new Map(),events=[];
    let selected='ma',lastStudied='ma',tone=3,favoritesOnly=true,view='list',normalView='matrix',manualView=false,initialFilter='',lastInput=null,lastQuery=null,preferredPlayScope='all',quiz=null,accepted=true,persist=true,storedFavoriteRaw,storedFavoriteSnapshot,storedRecord=null,activeRestoreId=null,session=null;
    const pendingStudySettings=new Set();
    function setTimeout(){return 1}function clearTimeout(){}
    const compactScreen={matches:false};
    const $=id=>{if(!nodes.has(id))nodes.set(id,{value:'',hidden:true,disabled:false,textContent:'',scrollTop:0,scrollLeft:0,classList:{toggle(k,v){this[k]=v}}});return nodes.get(id)};
    let raw=JSON.stringify({source:'human',speed:'0.8',syllable:'ma',favorites:[...favorites]});
    const slots=new Map();let inaccessible=false,autoRace=null,autoReads=0;
    const localStorage={getItem(k){if(inaccessible)throw Error('blocked');if(k===AUTO_BACKUP_KEY&&autoRace&&++autoReads===2){slots.set(k,autoRace);autoRace=null}return k===PREF_KEY?raw:slots.get(k)??null},setItem(k,v){events.push('write');if(!persist||inaccessible)throw Error('quota');if(k===PREF_KEY)raw=v;else slots.set(k,v)}};
    function currentPreferences(){return {source:$('source').value,speed:$('speed').value,syllable:lastStudied,favorites:[...favorites]}}
    function cancel(){events.push('cancel')}
    function clearStudyNotice(){$('status').hidden=true;$('status').textContent=''}
    function syncStoredFavorites(){return false}
    function refreshFavoriteDisplay(){}
    function currentStudySettings(){return {practiceOrder:$('practiceOrderMode').value,playScope:preferredPlayScope}}
    ${take('function showSettingsSaveStatus(','function syncStudySettings(')}
    function render(){events.push('render')}
    let onConfirm=null;
    const window={confirm(message){events.push(message);if(onConfirm){const fn=onConfirm;onConfirm=null;fn()}return accepted}};
    ${helper}
    ${parser}
    ${take('function sanitizePreferences(','function readPreferences(')}
    ${take('const BACKUP_KIND=','const tones=[1,2,3,4],missingHuman')}
    function restoreText(text){
      setBackupBusy(true);
      try{
        let doc;try{doc=parseBackup(text,byS)}catch(_){backupNotice('Dữ liệu không hợp lệ.',true);return false}
        return confirmAndRestoreBackup(doc);
      }finally{setBackupBusy(false)}
    }
    return {restoreText,setBackupBusy,changeDuringConfirm(){onConfirm=()=>{raw=JSON.stringify({...JSON.parse(raw),speed:'1'})}},captureBackup,initializeAutoBackup,autoBackupNow,readAutoBackups,autoRaw:()=>slots.get(AUTO_BACKUP_KEY),autoCorrupt(v){slots.set(AUTO_BACKUP_KEY,v)},raceAuto(v){autoRace=v;autoReads=0},restartAuto(){autoBackupInitialized=false;autoBackupBaseline=null;initializeAutoBackup()},slot:()=>slots.get('pvt-pinyin-manual-backup-v5'),seedManual(v){slots.set('pvt-pinyin-manual-backup-v5',v)},block(v){inaccessible=v},$,favorites,pendingFavorites,events,accept(v){accepted=v},persist(v){persist=v},quiz(v){quiz=v},stored:()=>JSON.parse(raw),state:()=>({selected,lastStudied,tone,favoritesOnly,view,normalView,manualView,initialFilter,preferredPlayScope,busy:backupBusy})};
  `)(byS);
  const storageRig=new Function('byS',`
    const PREF_KEY='v2',favorites=new Set(['ma:3']),pendingFavorites=new Map();
    let raw=globalThis.JSON.stringify({favorites:['ma:3']}),fail=false,refreshes=0,reads=0,parses=0,writes=0;
    const JSON={stringify:globalThis.JSON.stringify,parse(v){parses++;return globalThis.JSON.parse(v)}};
    const localStorage={getItem(){reads++;return raw},setItem(k,v){if(fail)throw Error('quota');writes++;raw=v}};
    let quiz=null,session=null,preferredPlayScope='all';
    const nodes=new Map(),$=id=>{if(!nodes.has(id))nodes.set(id,{value:'',textContent:'',classList:{toggle(k,v){this[k]=v}}});return nodes.get(id)};
    $('source').value='human';$('speed').value='1';$('practiceOrderMode').value='ordered';
    function currentPreferences(){return {source:$('source').value,speed:$('speed').value,favorites:[...favorites]}}
    function currentStudySettings(){return {practiceOrder:$('practiceOrderMode').value,playScope:preferredPlayScope}}
    function cancel(){session=null}function updatePlaybackButtons(){}
    function snapshotWorkspace(){return {selected:null,tone:1,view:'matrix',normalView:'matrix',manualView:true,initialFilter:'',query:'',playScope:'all',practiceOrder:'ordered',scrollTop:0,scrollLeft:0}};
    function readStoredWorkspace(r){return r?.workspace?{preferences:r,state:r.workspace}:null}
    function applyBackupWorkspace(p){favorites.clear();for(const k of p.favorites)favorites.add(k);showSettingsSaveStatus('Cài đặt đã được phục hồi trên thiết bị.')}
    function refreshFavoriteDisplay(){refreshes++}
    const queueMicrotask=fn=>fn();
    ${helper}
    ${take('function sanitizePreferences(','function readPreferences(')}
    ${take('let storedFavoriteRaw,','const BACKUP_KIND=')}
    ${take('function settingsSaveNotice(','settings.onclick=')}
    return {syncStoredFavorites,savePreferences,settingsSaveNotice,notice:()=>$('settingsSaveStatus'),favorites,pendingFavorites,
      external(keys){raw=JSON.stringify({favorites:keys})},raw(v){raw=v},counts:()=>({reads,parses,writes}),snapshot:()=>storedFavoriteSnapshot,
      add(key){favorites.add(key);pendingFavorites.set(key,true)},
      remove(key){favorites.delete(key);pendingFavorites.set(key,false)},
      fail(v){fail=v},read(){return JSON.parse(raw).favorites},record(){return globalThis.JSON.parse(raw)},settings(v){$('practiceOrderMode').value=v.practiceOrder;preferredPlayScope=v.playScope;pendingStudySettings.add('practiceOrder');pendingStudySettings.add('playScope')},field(k,v){$(k).value=v;pendingStudySettings.add(k)},fields:()=>({source:$('source').value,speed:$('speed').value,...currentStudySettings()}),pendingStudySettings,refreshes:()=>refreshes};
  `)(byS);
  check(storageRig.savePreferences(),'initial preference save');
  storageRig.settings({practiceOrder:'shuffle',playScope:'group'});
  check(storageRig.savePreferences()&&JSON.stringify(storageRig.record().studySettings)===JSON.stringify({practiceOrder:'shuffle',playScope:'group'})&&!storageRig.record().restoreId,'settings persist before any backup restoration');
  storageRig.raw(JSON.stringify({favorites:['ma:3'],source:'offline',speed:'0.65',studySettings:{practiceOrder:'ordered',playScope:'single'}}));
  check(!storageRig.syncStoredFavorites()&&JSON.stringify(storageRig.fields())===JSON.stringify({source:'offline',speed:'0.65',practiceOrder:'ordered',playScope:'single'}),'external settings sync even with same favorites');
  storageRig.field('speed','0.8');
  storageRig.raw(JSON.stringify({favorites:['ma:3'],source:'human',speed:'1',studySettings:{practiceOrder:'shuffle',playScope:'group'}}));
  check(storageRig.savePreferences()&&storageRig.record().source==='human'&&storageRig.record().speed==='0.8'&&storageRig.record().studySettings.playScope==='group'&&!storageRig.pendingStudySettings.size,'explicit field edit preserves unrelated remote settings');
  storageRig.field('source','offline');storageRig.fail(true);
  check(!storageRig.savePreferences()&&storageRig.pendingStudySettings.has('source'),'failed settings write retains local edit');
  check(storageRig.notice().classList.error&&!storageRig.notice().classList.success&&storageRig.notice().textContent.includes('Chưa lưu'),'failed settings write shows persistent error');
  storageRig.raw(JSON.stringify({favorites:['ma:3'],source:'human',speed:'0.65',studySettings:{practiceOrder:'ordered',playScope:'all'}}));
  storageRig.syncStoredFavorites();
  check(storageRig.notice().classList.error&&!storageRig.notice().classList.success&&storageRig.fields().speed==='0.65','remote settings merge does not hide unsaved local error');
  storageRig.fail(false);
  check(storageRig.savePreferences()&&storageRig.record().source==='offline'&&storageRig.record().speed==='0.65','retry preserves local field and latest remote fields');
  check(storageRig.notice().classList.success&&!storageRig.notice().classList.error&&storageRig.notice().textContent.includes('Đã lưu'),'successful retry resolves stale settings error');
  storageRig.external(['ma:3','ni:2']);
  check(storageRig.syncStoredFavorites()&&storageRig.favorites.has('ni:2'),'A to B external write');
  storageRig.external(['ma:3']);
  check(storageRig.syncStoredFavorites()&&!storageRig.favorites.has('ni:2'),'B back to prior A reconciles');
  check(!storageRig.syncStoredFavorites(),'same favorites no refresh');
  const cachedParse=storageRig.counts().parses;
  for(let i=0;i<20;i++)storageRig.syncStoredFavorites();
  check(storageRig.counts().parses===cachedParse,'unchanged storage is not repeatedly parsed');
  const beforeSave=storageRig.counts();
  check(storageRig.savePreferences()&&storageRig.counts().reads===beforeSave.reads+1&&storageRig.counts().parses===beforeSave.parses,'save uses single reconciled snapshot');
  const unchangedSnapshot=storageRig.snapshot(),beforeNoop=storageRig.counts();
  check(storageRig.savePreferences()&&storageRig.snapshot()===unchangedSnapshot&&storageRig.counts().writes===beforeNoop.writes,'identical save neither writes storage nor rebuilds favorite snapshot');
  storageRig.raw('{invalid');
  check(!storageRig.syncStoredFavorites()&&storageRig.favorites.has('ma:3'),'malformed storage never wipes current favorites');
  const malformed=storageRig.counts().parses;
  check(!storageRig.syncStoredFavorites()&&storageRig.counts().parses===malformed,'malformed snapshot not repeatedly parsed');
  storageRig.external(['ma:3']);
  check(!storageRig.syncStoredFavorites(),'valid snapshot recovered after invalid data');
  storageRig.add('ni:2');storageRig.fail(true);
  check(!storageRig.savePreferences()&&storageRig.pendingFavorites.has('ni:2'),'failed addition retained');
  storageRig.external(['ma:3','lü:4']);
  check(storageRig.syncStoredFavorites()&&storageRig.favorites.has('ni:2')&&storageRig.favorites.has('lü:4'),'pending addition survives external sync');
  storageRig.remove('ma:3');storageRig.external(['ma:3','ba:1']);
  check(storageRig.syncStoredFavorites()&&!storageRig.favorites.has('ma:3')&&storageRig.favorites.has('ba:1')&&storageRig.favorites.has('ni:2'),'pending removal survives external sync');
  storageRig.fail(false);
  check(storageRig.savePreferences()&&storageRig.pendingFavorites.size===0&&storageRig.read().sort().join()===['ba:1','ni:2'].sort().join(),'retry persists exact merged pairs');
  storageRig.add('ma:4');
  storageRig.raw(JSON.stringify({favorites:['ni:1'],restoreId:'new-restore',workspace:{view:'matrix'},recovery:{}}));
  check(storageRig.syncStoredFavorites()&&storageRig.pendingFavorites.size===0&&[...storageRig.favorites].join()==='ni:1','new restore generation discards old pending edits');
  storageRig.raw(JSON.stringify({favorites:['ni:2'],restoreId:'another-restore',workspace:{view:'list'}}));
  check(!storageRig.settingsSaveNotice('speed')&&storageRig.notice().textContent.includes('phục hồi')&&!storageRig.pendingStudySettings.size,'stale settings edit cannot claim success over remote restore');
  // Two live tabs share the same restored record, but have independent controls and timers.
  const sharedStore=new Map();
  const makeTab=new Function('byS','store',`
    const PREF_KEY='prefs',favorites=new Set(),pendingFavorites=new Map(),nodes=new Map();
    const $=id=>{if(!nodes.has(id))nodes.set(id,{value:'',textContent:'',scrollTop:0,scrollLeft:0,classList:{toggle(){}}});return nodes.get(id)};
    let selected=null,lastStudied=null,tone=1,favoritesOnly=false,view='matrix',normalView='matrix',manualView=false,initialFilter='',lastInput=null,lastQuery=null,preferredPlayScope='all',quiz=null,session=null,fail=false,writes=0;
    const localStorage={getItem:k=>store.get(k)??null,setItem(k,v){if(fail)throw Error('quota');writes++;store.set(k,v)}};
    const allInitialGroups=new Map([['m',[]],['n',[]]]);
    function setTimeout(){return 1}function clearTimeout(){}function cancel(){}function render(){}function updatePlaybackButtons(){}
    function clearStudyNotice(){}function refreshFavoriteDisplay(){}
    ${helper}${parser}
    ${take('function sanitizePreferences(','function readPreferences(')}
    ${take('function currentPreferences(','const BACKUP_KIND=')}
    ${take('const BACKUP_KIND=','const tones=[1,2,3,4],missingHuman')}
    ${viewPreferenceCode}
    syncStoredFavorites();
    return {flush:flushWorkspaceSave,savePreferences,syncStoredFavorites,writes:()=>writes,fail(v){fail=v},
      change(k,v){$(k).value=v;pendingStudySettings.add(k==='practiceOrderMode'?'practiceOrder':k);return savePreferences()},
      study(s,t){selected=lastStudied=s;tone=t;lastInput=$('query').value=s+t},
      scroll(y){$('scroller').scrollTop=y},query:()=>$('query').value,
      remove(k){favorites.delete(k);pendingFavorites.set(k,false);return savePreferences()}};
  `);
  const record=()=>JSON.parse(sharedStore.get('prefs'));
  const baseFocus=legacyMode({matches:false});
  sharedStore.set('prefs',JSON.stringify({source:'human',speed:'1',syllable:null,favorites:['ma:3','ni:2'],
    studySettings:{practiceOrder:'ordered',playScope:'all'},restoreId:'shared',workspace:baseFocus,recovery:{keep:true}}));
  const reader=makeTab(byS,sharedStore),writer=makeTab(byS,sharedStore);
  writer.study('ma',3);writer.scroll(52);writer.flush();
  check(record().workspace.selected==='ma'&&record().workspace.tone===3&&record().workspace.scrollTop===52,'studying after QR restore persists updated focus');
  reader.syncStoredFavorites();reader.flush();reader.flush();
  check(record().workspace.query==='ma3'&&record().syllable==='ma'&&!reader.writes()&&reader.query()==='','closing an idle restored tab preserves newer focus without moving that tab');
  check(reader.change('speed','0.8')&&record().speed==='0.8'&&record().workspace.query==='ma3'&&record().syllable==='ma','settings from an older tab preserve current study focus');
  check(reader.change('practiceOrderMode','shuffle')&&record().workspace.practiceOrder==='shuffle'&&record().workspace.query==='ma3','restored settings stay consistent with retained focus');
  writer.syncStoredFavorites();writer.flush();
  check(record().workspace.query==='ma3'&&record().speed==='0.8'&&record().recovery.keep,'background settings sync preserves recovery and focus');
  writer.study('ni',2);writer.fail(true);writer.flush();
  check(record().workspace.query==='ma3','failed save leaves the shared workspace unchanged');
  writer.fail(false);writer.flush();
  check(record().workspace.query==='ni2'&&record().workspace.tone===2,'failed focus save retries with the same local state');
  const reviewed=record();reviewed.workspace.view='favorites';sharedStore.set('prefs',JSON.stringify(reviewed));
  check(reader.remove('ni:2')&&record().workspace.query==='ni2'&&record().workspace.view==='favorites'&&record().workspace.selected===null&&record().workspace.tone===1,'removing a remote saved tone clears only the invalid selection');
  check(backupLogic.readStoredWorkspace(record(),byS)?.state?.query==='ni2'&&record().recovery.keep,'merged workspace remains restorable');
  const reviewing=makeTab(byS,sharedStore);
  check(reviewing.query()==='ni2'&&reviewing.writes()===0,'a third tab starts on the preserved query without writing');
  const newer={...record(),restoreId:'next-generation',workspace:{...baseFocus,query:'mǎ',selected:'ma',tone:3}};
  sharedStore.set('prefs',JSON.stringify(newer));
  writer.scroll(110);writer.flush();
  check(writer.query()==='mǎ'&&record().workspace.query==='mǎ'&&record().workspace.scrollTop===0,'a new remote restore wins over pending scroll');
  const flushRig=new Function(`
    const pendingFavorites=new Map(),pendingStudySettings=new Set();
    let workspaceTimer=null,activeRestoreId=null,restoringBackup=false,backupBusy=false,quiz=null,writes=0,serial=0,focusInitialized=false,focusFlushes=0;
    const timers=new Map();
    function setTimeout(fn){timers.set(++serial,fn);return serial}
    function clearTimeout(id){timers.delete(id)}
    function scheduleAutoBackup(){}
    function rememberViewPreference(){if(activeRestoreId)savePreferences();else focusFlushes++}
    function savePreferences(){writes++;pendingFavorites.clear();pendingStudySettings.clear();return true}
    ${take('function flushWorkspaceSave()','function autoBackupNow(')}
    return {pendingFavorites,pendingStudySettings,flushWorkspaceSave,scheduleWorkspaceSave,timers,writes:()=>writes,
      mode(v){activeRestoreId=v.restored?'restore':null;restoringBackup=!!v.restoring;backupBusy=!!v.busy;quiz=v.quiz?{}:null;focusInitialized=!!(v.focus||v.restored)},focusFlushes:()=>focusFlushes};
  `)();
  flushRig.flushWorkspaceSave();
  check(flushRig.writes()===0,'clean ordinary workspace does not write on exit');
  flushRig.pendingFavorites.set('ma:3',true);flushRig.scheduleWorkspaceSave();
  check(flushRig.timers.size===1,'failed star before restore schedules retry');
  flushRig.flushWorkspaceSave();
  check(flushRig.writes()===1&&flushRig.pendingFavorites.size===0&&flushRig.timers.size===0,'page exit retries pending star and clears scheduled retry');
  flushRig.pendingStudySettings.add('speed');flushRig.flushWorkspaceSave();
  check(flushRig.writes()===2&&flushRig.pendingStudySettings.size===0,'page exit retries pending settings before restore');
  flushRig.pendingFavorites.set('ni:2',true);flushRig.mode({busy:true});flushRig.flushWorkspaceSave();
  check(flushRig.writes()===2&&flushRig.pendingFavorites.has('ni:2'),'backup transaction blocks retry');
  flushRig.mode({quiz:true});flushRig.flushWorkspaceSave();
  check(flushRig.writes()===3&&!flushRig.pendingFavorites.size,'quiz explicit edits can flush safely');
  flushRig.mode({restored:true});flushRig.scheduleWorkspaceSave();flushRig.flushWorkspaceSave();
  check(flushRig.writes()===4,'restored workspace still persists');
  flushRig.mode({focus:true});flushRig.scheduleWorkspaceSave();
  check(flushRig.timers.size===1,'ordinary learning focus schedules debounced save');
  flushRig.flushWorkspaceSave();
  check(flushRig.focusFlushes()===1&&flushRig.writes()===4&&!flushRig.timers.size,'pagehide flushes focus without rewriting shared preferences');
  flushRig.mode({focus:true,busy:true});flushRig.flushWorkspaceSave();
  check(flushRig.focusFlushes()===1,'busy restore blocks ordinary focus persistence');
  const lifecycleRig=new Function(`
    let session=null,events=[];
    function cancel(){session=null;events.push('cancel')}
    function pause(){session.state='paused';events.push('pause')}
    function flushStudyData(){events.push('flush')}
    ${take('function suspendStudyPage()','document.addEventListener(\'visibilitychange\',()=>{if(document.hidden)suspendStudyPage()})')}
    return {suspendStudyPage,set(s){session=s;events=[]},result:()=>({session,events:events.slice()})};
  `)();
  lifecycleRig.set({kind:'group',state:'playing',completed:3});
  lifecycleRig.suspendStudyPage();
  check(lifecycleRig.result().session.state==='paused'&&lifecycleRig.result().session.completed===3&&lifecycleRig.result().events.join()==='pause,flush','page suspension pauses group without discarding progress, then persists');
  lifecycleRig.suspendStudyPage();
  check(lifecycleRig.result().events.filter(x=>x==='pause').length===1,'duplicate hide events do not pause twice');
  lifecycleRig.set({kind:'single',state:'playing'});lifecycleRig.suspendStudyPage();
  check(lifecycleRig.result().session.state==='paused','single audio pauses before history navigation');
  lifecycleRig.set({kind:'quiz',state:'playing'});lifecycleRig.suspendStudyPage();
  check(lifecycleRig.result().session===null&&lifecycleRig.result().events.join()==='cancel,flush','suspending quiz cancels incomplete listening before persistence');
  lifecycleRig.set(null);lifecycleRig.suspendStudyPage();
  check(lifecycleRig.result().events.join()==='flush','idle page still flushes unsaved changes');
  check(app.includes("window.addEventListener('pagehide',suspendStudyPage)")&&app.includes("if(document.hidden)suspendStudyPage()"),'pagehide and hidden visibility share lifecycle handler');
  const settingsRig=new Function(`
    let quiz=null,session=null,backupBusy=false,fail=false,closed=0,resets=0,notice='',remembered=null;
    const nodes=new Map(),settings={expanded:'false',setAttribute(k,v){this.expanded=v}},settingsScreen={open:false,close(){this.open=false;closed++}};
    function show(){if(fail)throw Error('blocked');settingsScreen.open=true}
    settingsScreen.showModal=show;
    const $=id=>{if(!nodes.has(id))nodes.set(id,{open:false,focus(){}});return nodes.get(id)};
    const transferController={resetSession(){resets++}};
    function backupNotice(s){notice=s}function status(s){notice=s}
    function endToneQuiz(){quiz=null}function cancel(){session=null}function flushAutoBackup(){}
    function rememberSettingsScreen(v){remembered=v}
    ${take('function setSettingsOpen(','function settingsSaveNotice(')}
    return {setSettingsOpen,mode(v){fail=!!v.fail;settingsScreen.showModal=v.unsupported?undefined:show;backupBusy=!!v.busy},state:()=>({open:settingsScreen.open,expanded:settings.expanded,closed,resets,notice,remembered})};
  `)();
  settingsRig.mode({unsupported:true});settingsRig.setSettingsOpen(true);
  check(!settingsRig.state().open&&settingsRig.state().remembered===false&&settingsRig.state().notice.includes('chưa hỗ trợ'),'unsupported settings dialog reports error without storing open state');
  settingsRig.mode({fail:true});settingsRig.setSettingsOpen(true);
  check(!settingsRig.state().open&&settingsRig.state().expanded==='false'&&settingsRig.state().remembered===false&&settingsRig.state().notice.includes('Không mở'),'failed settings dialog keeps accessibility and persisted state closed');
  settingsRig.mode({});settingsRig.setSettingsOpen(true);
  check(settingsRig.state().open&&settingsRig.state().expanded==='true'&&settingsRig.state().remembered===true,'settings can retry successfully after dialog failure');
  settingsRig.mode({busy:true});settingsRig.setSettingsOpen(false);
  check(settingsRig.state().open&&settingsRig.state().resets===0,'busy transfer cannot be closed or reset');
  settingsRig.mode({});settingsRig.setSettingsOpen(false);
  check(!settingsRig.state().open&&settingsRig.state().resets===1&&settingsRig.state().closed===1&&settingsRig.state().remembered===false,'normal close clears outgoing transfer synchronously');
  const refreshRig=new Function(`
    let backupBusy=false,restoringBackup=false,syncs=0,writes=0,refreshes=0;
    const PREF_KEY='v2',pendingFavorites=new Map([['ma:1',true]]),pendingStudySettings=new Set();
    function syncStoredFavorites(){syncs++;return true}
    function refreshFavoriteDisplay(){refreshes++}
    function savePreferences(){writes++;pendingFavorites.clear()}
    ${take('function onStoredPracticeChange(','window.addEventListener(\'storage\',onStoredPracticeChange)')}
    ${take('function refreshStoredPractice()','window.addEventListener(\'pageshow\',refreshStoredPractice)')}
    return {refreshStoredPractice,storage:key=>onStoredPracticeChange({key}),mode(b,r){backupBusy=b;restoringBackup=r},counts:()=>[syncs,writes,refreshes]};
  `)();
  refreshRig.mode(true,false);refreshRig.refreshStoredPractice();
  check(refreshRig.counts().join()==='0,0,0','focus does not read or write during a backup transaction');
  refreshRig.mode(false,true);refreshRig.refreshStoredPractice();
  check(refreshRig.counts().join()==='0,0,0','focus does not interrupt workspace restore');
  refreshRig.mode(false,false);refreshRig.refreshStoredPractice();
  check(refreshRig.counts().join()==='1,1,1','ordinary focus reconciles and retries pending edits');
  refreshRig.mode(true,false);refreshRig.storage('v2');
  refreshRig.mode(false,true);refreshRig.storage('v2');
  refreshRig.mode(false,false);refreshRig.storage('other');
  check(refreshRig.counts().join()==='1,1,1','unrelated or busy storage events cannot interrupt a transfer');
  refreshRig.storage('v2');check(refreshRig.counts().join()==='2,1,2','ordinary storage event reconciles without forcing a write');
  const queueAllowed=new Function(take('function remainingQueueAllowed(','function render(force=false)')+'return remainingQueueAllowed;')();
  let queueLookups=0;
  check(queueAllowed({kind:'group',sequence:fullQueue,completed:0,failed:0},new Set(order),()=>{queueLookups++;return [1,2,3,4]})&&queueLookups===411,'full saved queue checks available tones once per syllable');
  const liveQueue={kind:'group',sequence:[['ma',3],['ma',4],['ni',2]],completed:1,failed:0};
  const permitted=new Set(['ma:4','ni:2','ba:1']),visible=new Set(['ma','ni','ba']);
  const allowed=s=>[1,2,3,4].filter(t=>permitted.has(s+':'+t));
  check(queueAllowed(liveQueue,visible,allowed),'adding unrelated favorite does not invalidate remaining queue');
  permitted.delete('ma:4');
  check(!queueAllowed(liveQueue,visible,allowed),'removing pending exact tone invalidates queue');
  permitted.add('ma:4');visible.delete('ni');
  check(!queueAllowed(liveQueue,visible,allowed),'removing pending syllable invalidates queue');
  check(queueAllowed({kind:'quiz'},visible,allowed),'quiz is isolated');
  // Real list rendering helper with simulated DOM writes and scroll targets.
  const listRig=new Function(`
    let view='list',favoritesOnly=false,practiceKeys=['ma','ni'],renderedListKey=null,listSearchTarget=null,previousListKey=null,current='ma',writes=0,syncs=0,search='ma';
    const listButtons=new Map(),nodes=new Map(),document={activeElement:null},controls=new Map();
    const $=id=>{if(!controls.has(id))controls.set(id,{id,focus(){document.activeElement=this}});return controls.get(id)};
    const list={contains(n){return [...nodes.values()].includes(n)},set innerHTML(v){writes++;this.markup=v;if(this.contains(document.activeElement))document.activeElement=null;nodes.clear();if(view==='list')for(const key of practiceKeys){const classes=new Set();nodes.set(key,{dataset:{key},classes,focus(){document.activeElement=this},classList:{add(s){classes.add(s)},remove(s){classes.delete(s)}},closest(){return {querySelector(){return {getBoundingClientRect(){return {height:10}}}}}}})}},querySelectorAll(){return [...nodes.values()]}};
    function syncListSelection(){syncs++}function currentItemKey(){return current}
    function findSearchTarget(q){return {cell:{dataset:{cell:q}}}}
    function findListButton(s){return listButtons.get(s)}
    function scrollListTo(){}
    let lastQuery='ma';
    ${take('function jumpListMatch(','// Group once for navigation and rendering.')}
    ${take('function updateListContent(','function updateView()')}
    return {render(){return updateListContent(list,['m','n'],new Map([['m',[{syllable:'ma',tone:null,key:'ma',label:'ma'}]],['n',[{syllable:'ni',tone:null,key:'ni',label:'ni'}]]]))},writes:()=>writes,nodes,search(q){lastQuery=q;jumpListMatch()},select(s){current=s},mode(v){view=v},keys(v){practiceKeys=v},focus(k){(nodes.get(k)||$(k)).focus()},focused:()=>document.activeElement,syncs:()=>syncs};
  `)();
  check(listRig.render()&&listRig.writes()===1,'first list builds');
  const firstNode=listRig.nodes.get('ma');
  listRig.select('ni');
  check(!listRig.render()&&listRig.writes()===1&&listRig.nodes.get('ma')===firstNode&&listRig.syncs()===2,'same keys retain DOM and synchronize selection');
  listRig.search('ma');check(firstNode.classes.has('search-target'),'list search marks result');
  listRig.search('ni');check(!firstNode.classes.has('search-target')&&listRig.nodes.get('ni').classes.has('search-target'),'previous search mark removed');
  listRig.search('');check(!listRig.nodes.get('ni').classes.has('search-target'),'clearing query removes search mark');
  listRig.mode('matrix');check(listRig.render()&&listRig.writes()===2,'leaving list clears nodes');
  listRig.mode('list');check(listRig.render()&&listRig.writes()===3,'returning to list rebuilds');
  listRig.focus('ni');const focusedBefore=listRig.focused();listRig.keys(['ni']);listRig.render();
  check(listRig.focused()===listRig.nodes.get('ni')&&listRig.focused()!==focusedBefore,'rebuild preserves focus on same visible key');
  listRig.keys(['ma']);listRig.select('ma');listRig.render();
  check(listRig.focused()===listRig.nodes.get('ma'),'removed focused item transfers focus to current visible item');
  listRig.keys([]);listRig.render();check(listRig.focused().id==='query','empty list returns focus to search');
  listRig.keys(['ma']);listRig.render();check(listRig.focused().id==='query','list rebuild does not steal focus from search');
  listRig.focus('ma');listRig.mode('matrix');listRig.render();check(listRig.focused().id==='workspaceMatrixTab','leaving focused list restores focus to matrix tab');
  const cacheRig=new Function(`
    const cached=new Map(),decoding=new Map(),audioData=Object.create(null),MAX_DECODED_GROUPS=4,MAX_DECODED_BYTES=32*1024*1024;
    const groups=['a','b','c','d','e','f','g'],pending=[],timers=new Map(),loads=[];
    let serial=0;
    const c={decodeAudioData(){return new Promise((resolve,reject)=>pending.push({resolve,reject}))}};
    function getCtx(){return c}
    async function loadScript(path,ready){const g=groups.indexOf(path.slice(6,-3));if(!ready()){loads.push(g);audioData[g]='A'}}
    function atob(s){return s}
    function setTimeout(fn){timers.set(++serial,fn);return serial}
    function clearTimeout(id){timers.delete(id)}
    ${take('function bufferBytes(','async function offlineClip(')}
    return {decode:g=>decode(g,groups),cached,decoding,audioData,pending,timers,loads,rememberDecoded,expire(){for(const fn of [...timers.values()])fn()}};
  `)();
  const ranges=new Function(sw.slice(sw.indexOf('function byteRange('),sw.indexOf('async function rangeResponse('))+'return byteRange;')();
  for(const [range,size,expected] of [['bytes=0-9',100,[0,9]],['bytes=95-',100,[95,99]],['bytes=-8',100,[92,99]],['bytes=-1000',100,[0,99]],['bytes=0-999',100,[0,99]],['bytes=100-',100,null],['bytes=9-1',100,null],['bytes=-0',100,null],['bytes=0-',0,null],['bytes=0-1,5-6',100,null],['bytes=9007199254740992-',100,null]]){
    check(JSON.stringify(ranges(range,size))===JSON.stringify(expected),'byte range '+range);
  }
  const validAudio=new Function("function isFile(r){return r&&r.status===200&&r.type!=='opaque'&&!(r.headers.get('Content-Type')||'').toLowerCase().includes('text/html')}"+sw.slice(sw.indexOf('function validAudioResponse('),sw.indexOf('async function audio('))+'return validAudioResponse;')();
  const ifRange=new Function(sw.slice(sw.indexOf('function ifRangeMatches('),sw.indexOf('function validAudioResponse('))+'return ifRangeMatches;')();
  const validator={headers:{get:k=>({'ETag':'"abc"','Last-Modified':'Tue, 15 Dec 2026 00:00:00 GMT'})[k]||null}};
  check(ifRange(validator,null)&&ifRange(validator,'"abc"'),'range without condition or matching strong ETag');
  check(!ifRange(validator,'W/"abc"')&&!ifRange(validator,'"def"'),'weak or mismatched ETag requires full response');
  check(ifRange(validator,'Tue, 15 Dec 2026 00:00:00 GMT')&&!ifRange(validator,'Tue, 15 Dec 2026 00:00:01 GMT')&&!ifRange(validator,'invalid'),'If-Range date must match cached representation exactly');
  const response=(mime,status=200,range=null)=>({status,type:'basic',headers:{get:k=>k==='Content-Type'?mime:k==='Content-Range'?range:null}});
  check(validAudio(response('audio/mpeg'),{pathname:'/ma1.mp3'}),'accept complete MP3');
  check(validAudio(response('application/javascript; charset=utf-8'),{pathname:'/audio/m.js'}),'accept JS audio group');
  check(!validAudio(response('text/html'),{pathname:'/ma1.mp3'})&&!validAudio(response('text/plain'),{pathname:'/ma1.mp3'}),'reject wrong media');
  check(!validAudio(response('Text/HTML'),{pathname:'/ma1.mp3'}),'reject mixed-case HTML media');
  check(validAudio(response('Audio/MPEG'),{pathname:'/ma1.mp3'}),'accept mixed-case audio media');
  check(!validAudio(response('audio/mpeg',206),{pathname:'/ma1.mp3'})&&!validAudio(response('audio/mpeg',200,'bytes 0-1/2'),{pathname:'/ma1.mp3'}),'reject partial response for full cache');
  check(!html.includes('id="undoFavorite"')&&!app.includes('undoFavorite'),'undo removed completely');
  const starRig=new Function(`
    const practiceOrder=['ma','ni'],favorites=new Set(),pendingFavorites=new Map();
    let favoritesOnly=false,selected='ma',tone=3,session=null,external=null,renders=0,saves=0,updates=0,fail=false,activeRestoreId=null,externalRestore=false;
    const messages=[];
    function allowedTones(s){return favoritesOnly?[1,2,3,4].filter(t=>favorites.has(s+':'+t)):[1,2,3,4]}
    function favoriteKey(s,t){return s+':'+t}
    function mark(s,t){return s+t}
    function syncStoredFavorites(){if(external!==null){favorites.clear();for(const k of external)favorites.add(k);external=null;if(externalRestore){activeRestoreId='new';externalRestore=false}return true}return false}
    function refreshFavoriteDisplay(){renders++}
    function savePreferences(){saves++;return !fail}
    function render(){renders++}
    function updateFavoriteControls(){updates++}
    function status(s,err=false,quiet=false,level='info'){messages.push([s,err,quiet,level])}
    ${take('function toggleFavorite()','function refreshFavoriteDisplay()')}
    return {toggleFavorite,favorites,pendingFavorites,messages,reset(keys,next,saved=false,failure=false){favorites.clear();for(const k of keys)favorites.add(k);pendingFavorites.clear();external=next;favoritesOnly=saved;fail=failure;messages.length=0;renders=saves=updates=0;session=null},playback(s){session=s},restore(){externalRestore=true},state:()=>({renders,saves,updates})};
  `)();
  starRig.reset([],['ma:3','ni:2']);starRig.toggleFavorite();
  check(starRig.favorites.has('ma:3')&&starRig.favorites.has('ni:2')&&starRig.pendingFavorites.get('ma:3')===true,'stale unstarred click remains add, not remove');
  starRig.reset(['ma:3'],['ni:2']);starRig.toggleFavorite();
  check(!starRig.favorites.has('ma:3')&&starRig.favorites.has('ni:2')&&starRig.pendingFavorites.get('ma:3')===false,'stale starred click remains remove, not add');
  starRig.reset(['ma:3'],['ni:2'],true);starRig.toggleFavorite();
  check(!starRig.favorites.has('ma:3')&&starRig.state().renders===1&&starRig.state().saves===0,'stale saved-only click never re-adds removed tone');
  starRig.reset(['ma:3'],null,true);starRig.toggleFavorite();
  check(starRig.favorites.size===0&&starRig.state().renders===1&&starRig.state().saves===1&&starRig.messages[0][0].includes('Đã bỏ đánh dấu'),'remove final saved tone without undo and preserve feedback');
  starRig.reset([],null,false,true);starRig.toggleFavorite();
  check(starRig.favorites.has('ma:3')&&starRig.pendingFavorites.get('ma:3')===true&&starRig.messages[0][1],'storage failure retains change and warning');
  starRig.reset([],['ni:2']);starRig.restore();starRig.toggleFavorite();
  check([...starRig.favorites].join()==='ni:2'&&!starRig.pendingFavorites.size&&starRig.state().saves===0,'stale star click cannot overwrite a newly restored snapshot');
  for(const kind of ['single','all','group'])for(const state of ['playing','paused']){
    starRig.reset([],null);starRig.playback({kind,state});starRig.toggleFavorite();
    check(starRig.favorites.has('ma:3')&&starRig.messages.length===1&&starRig.messages[0][0].includes('Đã đánh dấu')&&starRig.messages[0][3]==='success','first mark confirms during '+kind+' '+state);
    starRig.toggleFavorite();
    check(!starRig.favorites.has('ma:3')&&starRig.messages.length===2&&starRig.messages[1][0].includes('Đã bỏ đánh dấu')&&starRig.messages[1][3]==='success','unmark confirms during '+kind+' '+state);
  }
  // The star tracks the exact syllable/tone without animation state.
  const animationRig=new Function(`
    const tones=[1,2,3,4],practiceOrder=['ma','ni'],favorites=new Set(),viewSelect={options:[{},{},{}]};
    let selected='ma',tone=3;
    const button={dataset:{},disabled:false,getAttribute(k){return this[k]??null},setAttribute(k,v){this[k]=v}};
    const $=()=>button;
    const favoriteKey=(s,t)=>s+':'+t,allowedTones=()=>tones,mark=(s,t)=>s+t;
    ${take('function updateFavoriteControls()','function toggleFavorite()')}
    return {updateFavoriteControls,select(s,t){selected=s;tone=t;updateFavoriteControls()},button};
  `)();
  animationRig.updateFavoriteControls();animationRig.updateFavoriteControls();
  check(animationRig.button.dataset.favoriteKey==='ma:3','same selection retains star key');
  animationRig.select('ma',4);check(animationRig.button.dataset.favoriteKey==='ma:4','tone change updates star key');
  animationRig.select('ni',2);check(animationRig.button.dataset.favoriteKey==='ni:2','syllable change updates star key');
  animationRig.select(null,1);check(animationRig.button.dataset.favoriteKey===''&&animationRig.button.disabled,'hiding player clears and disables star');
  const contextRig=new Function(`
    let ctx=null,created=0,resumed=0;
    const window={AudioContext:class {constructor(){created++;this.state='suspended'}resume(){resumed++;return Promise.resolve()}}};
    ${take('function getCtx(','function humanClip(')}
    return {getCtx,counts:()=>({created,resumed}),close(){ctx.state='closed'}};
  `)();
  contextRig.getCtx();contextRig.getCtx();
  check(contextRig.counts().created===1&&contextRig.counts().resumed===0,'context lookup does not trigger resume');
  contextRig.getCtx(true);
  check(contextRig.counts().resumed===1,'user playback primes context');
  contextRig.close();contextRig.getCtx();
  check(contextRig.counts().created===2,'closed context can be recreated');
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
    let checkpoints=0;
    function flushStudyData(){if(!quiz)checkpoints++}
    let quiz=null,session=null,selected='ni',tone=4,open=false,resolver,saveFails=false,saveAttempts=0,activeRestoreId=null,restoreNext=false;
    const nodes=new Map(),document={body:{},hidden:false,activeElement:null};
    document.activeElement=document.body;
    const make=()=>({textContent:'',hidden:false,disabled:false,classList:{toggle(){}},focus(){if(!this.hidden&&!this.disabled)document.activeElement=this}});
    const $=id=>{if(!nodes.has(id))nodes.set(id,make());return nodes.get(id)};
    const answers=tones.map(t=>Object.assign(make(),{dataset:{answer:String(t)}}));
    $('quizAnswers').querySelectorAll=()=>answers;
    $('quizAnswers').querySelector=()=>answers[0];
    $('quizAnswers').contains=node=>answers.includes(node);
    $('quizDialog').showModal=()=>{open=true;$('quizDialog').open=true};
    function shuffledSequence(seq){return seq.slice()}
    function mark(s,t){return s+t}
    function cancel(){const old=session;session=null;if(old&&resolver){const r=resolver;resolver=null;r(false)}}
    function live(s){return session===s}
    function updatePlaybackButtons(){}function status(){}function syncStoredFavorites(){if(restoreNext){activeRestoreId='restored';restoreNext=false;return true}return false}
    function savePreferences(){saveAttempts++;if(saveFails)return false;pendingFavorites.clear();return true}function refreshFavoriteDisplay(){}
    function humanClip(url,s){return new Promise(resolve=>{resolver=resolve})}
    ${quizCode}
    return {checkpoints:()=>checkpoints,startToneQuiz,playQuizQuestion,answerToneQuiz,nextToneQuiz,saveMissedQuizTones,endToneQuiz,answers,favorites,pendingFavorites,current:()=>({quiz,session,selected,tone,open}),node:$,focused:()=>document.activeElement,loseFocus(){document.activeElement=document.body},hidden(v){document.hidden=v},restore(){restoreNext=true},failSave(v){saveFails=v},saveAttempts:()=>saveAttempts,finish(ok){const r=resolver;resolver=null;r(ok)}};
  `)(rows,missing);
  // Exercise the actual transfer controller with deferred permission and clipboard promises.
  const transportSource=transfer.slice(transfer.indexOf('/* Pinyin device-to-device snapshot transport.'));
  const transferRig=new Function('source',`
    const nodes=new Map(),timers=new Map();let serial=0,permission,clipboard,stops=0,ended;
    function make(){
      const events=new Map(),cls=new Set();
      return {value:'',textContent:'',hidden:true,disabled:false,open:false,readyState:0,
        classList:{toggle(k,v){if(v)cls.add(k);else cls.delete(k)},contains:k=>cls.has(k)},
        addEventListener(k,fn){events.set(k,fn)},emit(k){events.get(k)?.()},pause(){},play(){return Promise.resolve()},
        focus(){this.focused=true},select(){this.selected=true}};
    }
    const $=id=>{if(!nodes.has(id))nodes.set(id,make());return nodes.get(id)};
    $('settingsPanel').open=true;$('transferReceive').open=true;
    const document={getElementById:$,createElement:()=>({getContext:()=>({})}),addEventListener(){},hidden:false};
    const window={jsQR(){},addEventListener(){}};
    const navigator={mediaDevices:{getUserMedia(){return new Promise((resolve,reject)=>{permission={resolve,reject}})}},
      clipboard:{writeText(){return new Promise((resolve,reject)=>{clipboard={resolve,reject}})}}};
    const setTimeout=fn=>{timers.set(++serial,fn);return serial},clearTimeout=id=>timers.delete(id);
    new Function('window','document','navigator','setTimeout','clearTimeout',source)(window,document,navigator,setTimeout,clearTimeout);
    const controller=window.PinyinTransfer.mount({setBusy(v){controller.setBusy(v)}});
    function grant(){
      const track={readyState:'live',addEventListener(k,fn){if(k==='ended')ended=fn},stop(){stops++;this.readyState='ended'}};
      permission.resolve({getTracks:()=>[track],getVideoTracks:()=>[track]});
    }
    return {$,timers,grant,deny(){permission.reject(Error('permission denied'))},end(){ended()},stops:()=>stops,
      camera(){return $('transferCamera').onclick()},copy(){return $('transferCopy').onclick()},resolveCopy(){clipboard.resolve()},
      rejectCopy(){clipboard.reject(Error('clipboard denied'))},close(){const d=$('settingsPanel');d.open=false;d.emit('close')},
      reopen(){$('settingsPanel').open=true},reset:()=>controller.resetSession(),busy:v=>controller.setBusy(v)};
  `)(transportSource);
  return (async()=>{
    const delayRig=new Function(`
      let session={waiters:[]},next=0;const timers=new Map();
      function setTimeout(fn,ms){timers.set(++next,{fn,ms});return next}
      function clearTimeout(id){timers.delete(id)}
      function updatePlaybackButtons(){}
      ${take('function live(s)','function pause()')}
      ${take('const sleep=','async function one(')}
      return {timers,start:ms=>sleep(ms,session),cancel,expire:()=>[...timers.values()][0].fn(),renew:()=>{session={waiters:[]}},current:()=>session};
    `)();
    const pendingDelay=delayRig.start(2000),oldSession=delayRig.current();
    check(delayRig.timers.size===1,'playback delay schedules one timer');
    delayRig.cancel();await pendingDelay;
    check(!delayRig.timers.size&&!oldSession.cancelDelay,'cancel immediately releases playback delay');
    delayRig.renew();const normalDelay=delayRig.start(700);delayRig.expire();await normalDelay;
    check(!delayRig.timers.size&&!delayRig.current().cancelDelay,'normal playback delay releases timer');
    const input=transferRig.$('transferInput'),video=transferRig.$('transferVideo'),camera=transferRig.$('transferCamera'),notice=transferRig.$('transferStatus');
    input.value='PVT1.R.saved';input.emit('input');
    let permissionTask=transferRig.camera();
    check(input.value==='PVT1.R.saved'&&input.disabled&&camera.textContent==='Dừng camera','camera request preserves pasted code and locks editing');
    transferRig.deny();await permissionTask;
    check(input.value==='PVT1.R.saved'&&!input.disabled&&!transferRig.$('transferImport').disabled&&notice.classList.contains('error'),'denied permission preserves importable code');
    permissionTask=transferRig.camera();await transferRig.camera();transferRig.grant();await permissionTask;
    check(video.hidden&&transferRig.stops()===1&&!input.disabled&&input.value==='PVT1.R.saved','cancelled permission stops late stream and retains code');
    permissionTask=transferRig.camera();transferRig.grant();await permissionTask;
    check(!video.hidden&&transferRig.timers.size===1&&input.disabled,'active camera starts scan loop');
    transferRig.end();
    check(video.hidden&&!input.disabled&&!transferRig.timers.size&&transferRig.stops()===2&&notice.classList.contains('error')&&input.value==='PVT1.R.saved','ended camera releases stream and restores import controls');
    const output=transferRig.$('transferOutput');output.value='PVT1.R.copy';
    let copyTask=transferRig.copy();transferRig.close();transferRig.reopen();transferRig.resolveCopy();await copyTask;
    check(!notice.textContent&&!output.value,'late clipboard success cannot resurrect a cleared notice');
    output.value='PVT1.R.new';copyTask=transferRig.copy();transferRig.rejectCopy();await copyTask;
    check(output.focused&&output.selected&&notice.textContent.includes('Đã chọn mã'),'current clipboard failure offers manual selection');
    copyTask=transferRig.copy();transferRig.busy(true);transferRig.busy(false);const oldNotice=notice.textContent;transferRig.resolveCopy();await copyTask;
    check(notice.textContent===oldNotice,'late clipboard result cannot overwrite transfer operation feedback');
    input.value='PVT1.R.old';output.value='PVT1.R.private';copyTask=transferRig.copy();
    transferRig.reset();
    check(!input.value&&!output.value&&!notice.textContent&&video.hidden,'closing settings synchronously clears private transfer data');
    transferRig.reopen();input.value='PVT1.R.fresh';input.emit('input');
    transferRig.$('settingsPanel').emit('close');transferRig.resolveCopy();await copyTask;
    check(input.value==='PVT1.R.fresh'&&!notice.textContent&&!transferRig.$('transferImport').disabled,'late close and clipboard events do not clear reopened session');
    transferRig.close();
    check(!input.value&&transferRig.$('transferImport').disabled,'native close while closed still clears transfer');
    importRig.$('source').value='human';importRig.$('speed').value='0.8';importRig.$('query').value='ma';importRig.$('practiceOrderMode').value='ordered';
    const originalImportState=JSON.stringify(importRig.state()),originalKeys=[...importRig.favorites].join(),originalStored=JSON.stringify(importRig.stored());
    const backupText=JSON.stringify(partial);
    importRig.restoreText('{x}');
    check(JSON.stringify(importRig.state())===originalImportState&&[...importRig.favorites].join()===originalKeys&&importRig.events.length===0,'invalid transfer leaves learning state unchanged');
    importRig.setBackupBusy(true);
    check(importRig.state().busy&&importRig.$('settingsClose').disabled&&importRig.$('print').disabled&&importRig.$('source').disabled&&importRig.$('speed').disabled&&importRig.$('practiceOrderMode').disabled,'transfer locks settings controls');
    importRig.setBackupBusy(false);
    importRig.accept(false);importRig.restoreText(backupText);
    check(JSON.stringify(importRig.state())===originalImportState&&[...importRig.favorites].join()===originalKeys&&!importRig.$('settingsClose').disabled&&importRig.events.length===1,'cancelled transfer makes no changes');
    importRig.accept(true);importRig.quiz({});
    importRig.restoreText(backupText);
    check(importRig.events.length===1&&importRig.$('transferStatus').textContent.includes('đóng bài kiểm tra'),'active quiz prevents restoration');
    importRig.quiz(null);importRig.persist(false);
    importRig.restoreText(backupText);
    check(JSON.stringify(importRig.state())===originalImportState&&[...importRig.favorites].join()===originalKeys&&JSON.stringify(importRig.stored())===originalStored&&importRig.pendingFavorites.has('ma:4'),'quota failure leaves all state and pending edits unchanged');
    check(importRig.$('transferStatus').classList.error&&!importRig.$('transferStatus').classList.success&&importRig.$('transferStatus').textContent.includes('Chưa phục hồi'),'quota failure clearly reported without success styling');
    importRig.persist(true);
    importRig.changeDuringConfirm();importRig.restoreText(backupText);
    check([...importRig.favorites].join()===originalKeys&&importRig.$('transferStatus').textContent.includes('xác nhận lại'),'concurrent write during confirmation cancels transfer');
    importRig.restoreText(backupText);
    check(importRig.favorites.size===2&&!importRig.favorites.has('ma:4')&&importRig.favorites.has('ni:2')&&!importRig.pendingFavorites.size,'replacement deletes extra pairs and clears pending edits');
    check(JSON.stringify(backupLogic.readStoredWorkspace(importRig.stored(),byS).preferences)===JSON.stringify(partial.preferences)&&JSON.stringify(backupLogic.readStoredWorkspace(importRig.stored(),byS).state)===JSON.stringify(workspace),'stored full workspace and preferences exactly match backup');
    check(JSON.stringify(importRig.stored().studySettings)===JSON.stringify({practiceOrder:'shuffle',playScope:'single'}),'restore persists study settings in the same atomic record');
    check(importRig.state().selected==='ni'&&importRig.state().tone===2&&importRig.state().view==='list'&&importRig.state().initialFilter==='n'&&importRig.state().manualView&&importRig.state().preferredPlayScope==='single'&&importRig.$('query').value==='ni'&&importRig.$('practiceOrderMode').value==='shuffle'&&importRig.$('scroller').scrollTop===12,'workspace restored exactly');
    check(importRig.$('source').value==='offline'&&importRig.$('speed').value==='0.65','voice and speed restored');
    const recoveryBefore=JSON.stringify(importRig.stored().recovery);
    check(backupLogic.readRecovery(importRig.stored(),byS).preferences.favorites.join()==='ma:3,ma:4','safety snapshot captured before overwrite');
    importRig.restoreText(backupText);
    check(importRig.favorites.size===2&&!importRig.$('transferStatus').classList.error&&importRig.$('transferStatus').classList.success&&!importRig.state().busy&&JSON.stringify(importRig.stored().recovery)===recoveryBefore,'repeat import keeps useful recovery snapshot and confirms success styling');
    importRig.restoreText(recoveryBefore);
    check([...importRig.favorites].join()==='ma:3,ma:4'&&importRig.$('source').value==='human'&&importRig.$('speed').value==='0.8'&&importRig.state().selected==='ma','internal recovery snapshot remains usable');
    importRig.restoreText(backupText);
    check([...importRig.favorites].join()==='ma:3,ni:2'&&importRig.$('source').value==='offline'&&importRig.state().selected==='ni','transfer restores full snapshot again');
    importRig.restoreText(JSON.stringify(emptyDoc));
    check(importRig.favorites.size===0&&importRig.stored().favorites.length===0,'empty snapshot clears all current favorites');
    importRig.restoreText(JSON.stringify(v2));
    check(importRig.$('source').value==='human'&&importRig.$('speed').value==='0.8'&&importRig.state().lastStudied==='ma'&&importRig.favorites.size===2,'v2 data remains internally compatible');
    importRig.restoreText(backupText);
    importRig.seedManual('existing manual snapshot');
    check(backupLogic.parseBackup(importRig.captureBackup(),byS).preferences.favorites.join()==='ma:3,ni:2','shared validated capture returns exact raw snapshot');
    const manualBefore=importRig.slot();
    importRig.initializeAutoBackup();
    const firstAuto=importRig.readAutoBackups();
    check(firstAuto.entries.length===1&&firstAuto.entries[0].doc.preferences.favorites.length===2,'first automatic snapshot without a click');
    const initialAutoRaw=importRig.autoRaw();
    check(firstAuto===importRig.readAutoBackups(),'successful automatic backup reuses validated cached history');
    check(importRig.autoBackupNow()&&importRig.autoRaw()===initialAutoRaw,'unchanged state does not create a duplicate snapshot');
    importRig.$('speed').value='1';
    check(importRig.autoBackupNow()&&importRig.readAutoBackups().entries.length===2,'changed settings create a second automatic snapshot');
    const oldEntry=importRig.readAutoBackups().entries[1],historyBefore=importRig.autoRaw();
    importRig.accept(false);importRig.restoreText(JSON.stringify(oldEntry.item));
    check(importRig.$('speed').value==='1'&&importRig.autoRaw()===historyBefore,'cancel transfer preserves history');
    importRig.accept(true);importRig.restoreText(JSON.stringify(oldEntry.item));
    check(importRig.$('speed').value===oldEntry.doc.preferences.speed&&importRig.autoRaw()===historyBefore,'transfer preserves automatic history');
    check(importRig.slot()===manualBefore,'legacy manual backup not deleted or modified');
    importRig.$('query').value='';importRig.$('scroller').scrollTop=2;
    const beforeRestart=importRig.autoRaw();importRig.restartAuto();
    check(importRig.autoRaw()===beforeRestart,'reload does not replace a useful automatic snapshot with startup state');
    const beforeRepair=JSON.parse(beforeRestart),damagedStartup=[{...beforeRepair[0],checksum:'broken'},...beforeRepair.slice(1)];
    importRig.autoCorrupt(JSON.stringify(damagedStartup));importRig.persist(false);importRig.restartAuto();
    check(importRig.autoRaw()===JSON.stringify(damagedStartup),'failed startup repair preserves existing history');
    importRig.persist(true);
    check(importRig.autoBackupNow()&&JSON.stringify(JSON.parse(importRig.autoRaw()))===JSON.stringify(beforeRepair.slice(1)),'retry repairs history without inserting the startup workspace');
    importRig.autoCorrupt(JSON.stringify(damagedStartup));importRig.restartAuto();
    check(importRig.readAutoBackups().status==='ready'&&importRig.autoRaw()===JSON.stringify(beforeRepair.slice(1)),'startup repairs partial corruption and preserves original valid snapshot bytes');
    importRig.autoCorrupt(beforeRestart);importRig.restartAuto();
    importRig.$('scroller').scrollTop=3;importRig.persist(false);
    check(!importRig.autoBackupNow()&&importRig.autoRaw()===beforeRestart,'quota error preserves previous history');
    importRig.persist(true);
    check(importRig.autoBackupNow()&&importRig.autoRaw()!==beforeRestart,'automatic backup retries after write failure');
    for(let i=4;i<16;i++){importRig.$('scroller').scrollTop=i;check(importRig.autoBackupNow(),'automatic history append '+i)}
    check(importRig.readAutoBackups().entries.length===10,'automatic history is capped at 10 snapshots');
    const validHistory=JSON.parse(importRig.autoRaw());validHistory[0].checksum='broken';
    importRig.autoCorrupt(JSON.stringify(validHistory));
    check(importRig.readAutoBackups().status==='invalid'&&importRig.readAutoBackups().entries.length===9,'invalid snapshot cannot hide remaining valid history');
    importRig.$('scroller').scrollTop=20;importRig.autoBackupNow();
    check(importRig.readAutoBackups().status==='ready'&&importRig.readAutoBackups().entries.length===10,'new snapshot repairs history using only valid entries');
    const priorRace=JSON.parse(importRig.autoRaw());
    const incoming=backupLogic.buildBackupDocument(partial.preferences,{...workspace,scrollTop:888},byS);
    const remoteHistory=JSON.stringify([incoming,...priorRace.slice(0,9)]);
    importRig.$('scroller').scrollTop=21;importRig.raceAuto(remoteHistory);
    check(importRig.autoBackupNow()&&importRig.readAutoBackups().entries.length===10,'concurrent history update is reconciled before save');
    check(importRig.readAutoBackups().entries[0].doc.state.scrollTop===21&&importRig.readAutoBackups().entries[1].doc.state.scrollTop===888,'new local and detected remote snapshots both survive');
    const firstDecode=cacheRig.decode(0),sameDecode=cacheRig.decode(0);
    check(firstDecode===sameDecode&&cacheRig.decoding.size===1,'coalesce pending group decode');
    const otherDecodes=[1,2,3,4].map(g=>cacheRig.decode(g));
    check(cacheRig.decode(0)===firstDecode&&cacheRig.decoding.size===5,'pending group survives cache pressure');
    for(let i=0;i<8;i++)await Promise.resolve();
    check(cacheRig.pending.length===5&&Object.keys(cacheRig.audioData).length===0,'release encoded copy before decode finishes');
    for(const p of cacheRig.pending)p.resolve({length:1024,numberOfChannels:2});
    await Promise.all([firstDecode,...otherDecodes]);
    check(cacheRig.cached.size===4&&cacheRig.decoding.size===0&&cacheRig.timers.size===0,'bounded completed LRU and cleared pending');
    const last=await cacheRig.decode(4);check(cacheRig.cached.get(4)===last&&cacheRig.loads.length===5,'completed buffer reused');
    cacheRig.rememberDecoded(5,{length:5*1024*1024,numberOfChannels:1});
    cacheRig.rememberDecoded(6,{length:5*1024*1024,numberOfChannels:1});
    check(!cacheRig.cached.has(5)&&cacheRig.cached.has(6),'decoded byte budget evicts oldest');
    const stuck=cacheRig.decode(0);
    const caught=stuck.catch(()=>null);
    for(let i=0;i<8;i++)await Promise.resolve();
    cacheRig.expire();
    check(await caught===null&&!cacheRig.decoding.has(0)&&!cacheRig.cached.has(0),'stalled decode times out and can retry');
    cacheRig.pending.at(-1).resolve({length:1024,numberOfChannels:1});
    await Promise.resolve();
    check(!cacheRig.cached.has(0),'late result cannot revive expired decode');
    const retry=cacheRig.decode(0);
    for(let i=0;i<8;i++)await Promise.resolve();
    cacheRig.pending.at(-1).resolve({length:1024,numberOfChannels:1});
    check(await retry&&cacheRig.cached.has(0),'decode retries after timeout');
    scriptRig.mode({append:true});
    check(await scriptRig.start().catch(()=>false)===false&&!scriptRig.timers.size&&!scriptRig.audioLoads.size,'blocked script append rejects and clears watchdog and in-flight entry');
    scriptRig.mode({});const load=scriptRig.start(),sameLoad=scriptRig.start();
    check(load===sameLoad&&scriptRig.timers.size===1,'concurrent machine loads share the same promise');
    const lateError=scriptRig.node().onerror;
    scriptRig.mode({ready:true,remove:true});scriptRig.node().onload();await load;
    const removed=scriptRig.counts().removes;lateError();
    check(!scriptRig.timers.size&&!scriptRig.audioLoads.size&&scriptRig.counts().removes===removed,'script cleanup failure and late events cannot strand or repeat completion');
    scriptRig.mode({});const readFailed=scriptRig.start().catch(()=>false);scriptRig.mode({read:true});scriptRig.node().onload();
    check(await readFailed===false&&!scriptRig.timers.size&&!scriptRig.audioLoads.size,'throwing readiness check rejects and allows retry');
    scriptRig.mode({});const expired=scriptRig.start().catch(()=>false);const oldEvent=scriptRig.node().onload;scriptRig.expire();
    check(await expired===false&&!scriptRig.audioLoads.size,'timed out script clears in-flight entry');
    const fresh=scriptRig.start();scriptRig.mode({ready:true});oldEvent();check(scriptRig.audioLoads.size===1&&scriptRig.timers.size===1,'late callback cannot clear a newer load');scriptRig.node().onload();await fresh;
    check(!scriptRig.audioLoads.size&&!scriptRig.timers.size,'retry succeeds and releases watchdog');
    const mediaTask=humanRig.start();
    humanRig.audio().onplaying();
    check(humanRig.session.audible===true,'human event starts speaker');
    humanRig.audio().onended();
    check(await mediaTask===true&&humanRig.audio().removed===1&&humanRig.audio().loads===1&&!humanRig.session.audible&&humanRig.timers.size===0,'completed human clip releases source and timer');
    for(const failure of ['constructor','source','rate','play']){
      humanRig.fail(failure);
      check(await humanRig.start()===false&&humanRig.session.clip===null&&!humanRig.timers.size,'human '+failure+' failure settles without leaking a clip or timer');
    }
    humanRig.fail('cleanup');const cleanupTask=humanRig.start();humanRig.audio().onended();
    check(await cleanupTask===true&&humanRig.audio().removed===1&&humanRig.session.clip===null&&!humanRig.timers.size,'cleanup error does not strand successful media task');
    humanRig.fail('');
    const guardedHuman=humanRig.start(),startupDeadline=[...humanRig.timers.values()][0];
    for(let i=0;i<8;i++)await Promise.resolve();
    check(humanRig.timers.size===1,'human playback replaces startup timeout');
    const playingDeadline=[...humanRig.timers.values()][0];
    startupDeadline();
    check(humanRig.session.clip!==null&&humanRig.timers.size===1,'late human startup timeout cannot cancel active playback');
    humanRig.session.state='paused';humanRig.session.clip.pause();
    playingDeadline();
    check(humanRig.session.clip!==null&&humanRig.timers.size===0,'late human playback timeout cannot cancel paused clip');
    humanRig.session.state='playing';humanRig.session.clip.resume();
    for(let i=0;i<8;i++)await Promise.resolve();
    playingDeadline();
    check(humanRig.session.clip!==null&&humanRig.timers.size===1,'old timeout cannot cancel resumed human clip');
    [...humanRig.timers.values()][0]();
    check(await guardedHuman===false&&humanRig.session.clip===null&&!humanRig.timers.size,'current human timeout still settles and releases resources');
    check(await fallbackRig.run()&&fallbackRig.counts().human===1&&fallbackRig.counts().machine===1,'unexpected human media rejection falls back to machine');
    fallbackRig.only(true);
    check(!await fallbackRig.run()&&fallbackRig.counts().machine===1&&fallbackRig.messages.at(-1)[1],'human-only syllable reports failure without inventing machine audio');
    const fallbackCounts=fallbackRig.counts(),fallbackMessages=fallbackRig.messages.length;
    check(!await fallbackRig.restore()&&JSON.stringify(fallbackRig.counts())===JSON.stringify(fallbackCounts)&&fallbackRig.messages.length===fallbackMessages,'restore during selection cancels old audio before revealing or reporting');
    const machineTask=offlineRig.start();
    for(let i=0;i<8;i++)await Promise.resolve();
    check(offlineRig.timers.size===1&&offlineRig.pending.length===1,'machine resume has timeout');
    offlineRig.pause();
    check(offlineRig.timers.size===0,'pause cancels resume timeout');
    offlineRig.resume();
    check(offlineRig.timers.size===1,'resume rearms timeout');
    offlineRig.expire();
    check(await machineTask===false&&offlineRig.timers.size===0&&offlineRig.session.clip===null,'stalled machine resume settles');
    offlineRig.resolve();offlineRig.resolve();
    await Promise.resolve();
    check(offlineRig.state().nodes===0,'late resume never starts abandoned audio');
    const stalled=offlineRig.start();
    for(let i=0;i<8;i++)await Promise.resolve();
    check(offlineRig.session.audible&&offlineRig.timers.size===1&&[...offlineRig.deadlines.values()][0]===6000,'machine playing has duration-aware completion watchdog');
    const previousWatchdog=[...offlineRig.timers.values()][0];
    offlineRig.advance(.2);offlineRig.rate(.8);
    check(offlineRig.timers.size===1&&[...offlineRig.deadlines.values()][0]===6000,'speed change recalculates remaining time');
    previousWatchdog();
    check(offlineRig.session.clip!==null&&offlineRig.session.audible&&offlineRig.timers.size===1,'late machine watchdog cannot cancel playback after speed change');
    offlineRig.pause();
    check(offlineRig.timers.size===0&&!offlineRig.session.audible,'pause clears completion watchdog');
    offlineRig.resume();
    for(let i=0;i<8;i++)await Promise.resolve();
    check(offlineRig.timers.size===1&&offlineRig.session.audible,'resuming actual audio rearms watchdog');
    offlineRig.expire();
    check(await stalled===false&&offlineRig.timers.size===0&&offlineRig.session.clip===null&&!offlineRig.session.audible,'missing onended fails rather than hangs');
    const completed=offlineRig.start();
    for(let i=0;i<8;i++)await Promise.resolve();
    offlineRig.end();
    check(await completed===true&&offlineRig.timers.size===0&&!offlineRig.session.audible,'normal onended clears watchdog and succeeds');
    const rateFailure=offlineRig.start();
    for(let i=0;i<8;i++)await Promise.resolve();
    offlineRig.failRate(true);offlineRig.rate(.65);
    check(await rateFailure===false&&!offlineRig.timers.size&&offlineRig.session.clip===null&&!offlineRig.session.audible,'machine rate setter failure settles clip and releases resources');
    offlineRig.failRate(false);
    offlineRig.invalid([0,NaN,1]);
    check(await offlineRig.start()===false,'invalid machine start rejected');
    offlineRig.invalid([0,0,-1]);
    check(await offlineRig.start()===false,'invalid machine duration rejected');
    offlineRig.invalid([0,5,1]);
    check(await offlineRig.start()===false,'out-of-buffer machine clip rejected');
    const queue=[['ma',1],['ni',2],['ba',3],['pa',4],['ta',1]];
    await queueRig.run(queue,'group',[true,false,true,true,true]);
    let result=queueRig.result();
    check(result.calls.length===5&&result.progress.at(-1).join()==='4,1'&&result.messages.at(-1)[0].includes('4/5')&&result.messages.at(-1)[1],'queue skips isolated failure and reports honest total');
    await queueRig.run(queue,'group',[true,false,false,false,true]);
    result=queueRig.result();
    check(result.calls.length===4&&result.messages.at(-1)[0].includes('3 lượt liên tiếp')&&result.session===null,'stop after repeated failures');
    await queueRig.run(queue,'group',[false,false,true,false,false]);
    check(queueRig.result().calls.length===5,'successful clip resets consecutive failure limit');
    await queueRig.run(queue,'group',[true,true,true,true,true]);
    result=queueRig.result();
    check(result.session===null&&result.messages.at(-1)[0].includes('5/5')&&result.messages.at(-1)[2]&&result.messages.at(-1)[3]==='success','fully successful group emits low-priority visible completion with exact count');
    await queueRig.run([['ma',1]],'single',[false]);
    check(queueRig.result().calls.length===1&&queueRig.result().session===null,'single failure ends session');
    controller.restore();controller.startToneQuiz();
    check(controller.current().quiz===null,'remote restore prevents starting a stale quiz');
    controller.startToneQuiz();
    check(controller.checkpoints()===1,'pending study progress is committed before entering a quiz');
    check(controller.current().open&&controller.answers.every(b=>b.disabled),'quiz opens with answers disabled');
    check(controller.focused()===controller.node('quizListen'),'opening quiz focuses listen');
    let task=controller.playQuizQuestion();controller.loseFocus();
    controller.finish(false);await task;
    check(controller.answers.every(b=>b.disabled),'failed audio cannot score');
    check(controller.focused()===controller.node('quizListen'),'failed audio returns lost focus to listen');
    task=controller.playQuizQuestion();controller.loseFocus();controller.finish(true);await task;
    check(controller.answers.every(b=>!b.disabled),'successful audio unlocks answers');
    check(controller.focused()===controller.answers[0],'completed audio transfers lost focus to answer choices');
    controller.node('quizListen').focus();task=controller.playQuizQuestion();controller.node('quizClose').focus();controller.finish(false);await task;
    check(controller.answers.every(b=>b.disabled),'failed replay invalidates hearing');
    check(controller.focused()===controller.node('quizClose'),'async audio completion does not steal deliberate focus');
    controller.node('quizListen').focus();task=controller.playQuizQuestion();controller.loseFocus();controller.hidden(true);controller.finish(true);await task;
    check(controller.focused()!==controller.answers[0],'background completion does not move focus');controller.hidden(false);
    const expected=controller.current().quiz.items[0][1];
    controller.answers[expected%4].focus();controller.answerToneQuiz(expected%4+1);
    check(controller.focused()===controller.node('quizNext'),'answered question advances keyboard focus to next');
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
    check(controller.focused()===controller.node('quizSaveMissed'),'quiz result focuses save action when missed tones exist');
    controller.failSave(true);controller.saveMissedQuizTones();
    check(controller.favorites.has('ni:2')&&controller.favorites.has('ma:'+expected)&&controller.pendingFavorites.has('ma:'+expected),'failed save retains prior favorites and pending missed pair');
    check(!controller.current().quiz.savedMissed&&!controller.node('quizSaveMissed').hidden&&!controller.node('quizSaveMissed').disabled&&controller.node('quizSaveMissed').textContent.includes('Thử lưu lại'),'failed save leaves visible retry button');
    check(controller.focused()===controller.node('quizSaveMissed'),'failed save retains retry focus');
    controller.failSave(false);controller.saveMissedQuizTones();
    check(controller.focused()===controller.node('quizClose'),'successful save returns focus to close');
    check(controller.current().quiz.savedMissed&&controller.node('quizSaveMissed').hidden&&!controller.pendingFavorites.size&&controller.favorites.has('ni:2')&&controller.favorites.has('ma:'+expected),'retry persists missed pair and hides save button only on success');
    controller.saveMissedQuizTones();check(controller.saveAttempts()===2,'successful quiz save cannot be repeated');
    check(controller.current().selected==='ni'&&controller.current().tone===4,'quiz never changes practice selection');
    controller.endToneQuiz();controller.startToneQuiz();task=controller.playQuizQuestion();
    controller.endToneQuiz();await task;
    check(controller.current().quiz===null&&controller.current().session===null,'close cancels in-flight audio');
    // Exercise the actual service worker against fake cache/network responses.
    const workerRig=new Function('source','page','data',`
      const buckets=new Map(),events=new Map(),ROOT_URL='https://test.local/pinyin/';
      let network=new Map(),offline=false,fetches=0,activated=false,claimed=false,keysFail=false,deleteFail=false,stall=false,serial=0,putStall=false;
      const timers=new Map();
      class AbortController{constructor(){this.signal={aborted:false,onabort:null}}abort(){this.signal.aborted=true;this.signal.onabort?.()}}
      const setTimeout=(fn,ms)=>{timers.set(++serial,{fn,ms});return serial},clearTimeout=id=>timers.delete(id);
      class URL{
        constructor(path,base){this.href=path.startsWith('https://')?path:(typeof base==='string'?base:base.href)+path;this.origin='https://test.local';this.pathname=this.href.slice(this.origin.length).split('?')[0];this.search=this.href.includes('?')?'?'+this.href.split('?')[1]:'';this.searchParams={get:k=>k==='v'&&this.search.startsWith('?v=')?this.search.slice(3):null}}
      }
      class Response{
        constructor(body,{status=200,type='basic',mime='text/javascript'}={}){this.body=body;this.status=status;this.type=type;this.ok=status>=200&&status<300;this.headers={get:()=>mime}}
        clone(){return this}
        async text(){if(this.readError)throw Error('body unavailable');return this.body}
      }
      class Request{constructor(url,init={}){this.url=url;this.cache=init.cache||'default';this.signal=init.signal}}
      const stalledRequests=[],lateResponses=[];
      async function fetch(request,init={}){fetches++;if(offline)throw Error('offline');if(stall){const signal=init.signal||request.signal;stalledRequests.push(signal);return new Promise((resolve,reject)=>{lateResponses.push(resolve);if(signal&&stall!=='ignore')signal.onabort=()=>reject(Error('aborted'))})}return network.get(typeof request==='string'?request:request.url)||new Response('missing',{status:404})}
      const caches={async keys(){if(keysFail)throw Error('cache enumeration blocked');return [...buckets.keys()]},async delete(name){if(deleteFail)throw Error('cache delete blocked');return buckets.delete(name)},async open(name){
        if(!buckets.has(name))buckets.set(name,new Map());const bucket=buckets.get(name);
        return {match:async key=>bucket.get(key),put:async(key,value)=>{if(putStall)return new Promise(()=>{});bucket.set(key,value)},addAll:async requests=>{for(const r of requests){const res=await fetch(r);if(!res.ok)throw Error('bad fetch');bucket.set(r.url,res)}}};
      }};
      const self={registration:{scope:ROOT_URL},addEventListener(type,fn){events.set(type,fn)},async skipWaiting(){activated=true},clients:{async claim(){claimed=true}}};
      const api=new Function('URL','Request','Response','fetch','caches','self','AbortController','setTimeout','clearTimeout',source+'\\nreturn {shell,previousShells,SHELL_CACHE,CORE,RELEASE};')(URL,Request,Response,fetch,caches,self,AbortController,setTimeout,clearTimeout);
      const set=(path,body,mime='text/javascript',status=200)=>network.set(ROOT_URL+path,new Response(body,{mime,status}));
      function good(){set('index.html',page,'text/html');for(const f of api.CORE.slice(1))set(f,f.startsWith('data.js')?data:'/* pvt-release:'+api.RELEASE+' */')}
      async function event(type){let task;events.get(type)({waitUntil(p){task=p}});try{await task;return true}catch(_){return false}}
      async function request(path,page=false,cache='default'){const req=new Request(ROOT_URL+path,{cache}),url=new URL(req.url);return api.shell(req,url,page?'index.html':path.split('?')[0],page)}
      return {good,set,event,request,buckets,api,stalledRequests,lateResponses,putStall(v){putStall=v},response:(body,mime)=>new Response(body,{mime}),activated:()=>activated,claimed:()=>claimed,offline(v){offline=v},keysFail(v){keysFail=v},deleteFail(v){deleteFail=v},resetClaim(){claimed=false},stall(v){stall=v},timers,expire(){for(const t of [...timers.values()])t.fn()},fetches:()=>fetches,seed(name,path,body){if(!buckets.has(name))buckets.set(name,new Map());buckets.get(name).set(ROOT_URL+path,new Response(body))}};
    `)(sw,html,dataCode);
    workerRig.good();
    const ver=workerRig.api.RELEASE,stylePath='style.css?v='+ver,appPath='app.js?v='+ver,dataPath='data.js?v='+ver;
    workerRig.set(dataPath,'old data');
    check(!await workerRig.event('install')&&!workerRig.activated()&&!workerRig.buckets.has(workerRig.api.SHELL_CACHE),'install rejects mismatched data and removes incomplete cache');
    workerRig.good();
    workerRig.seed('pvt-pinyin-shell-ui-'+(Number(ver.slice(3))-1),'index.html','previous release');
    workerRig.seed('pvt-pinyin-offline-v1','human-audio/cmn-ma1.mp3','cached audio');
    workerRig.stall('ignore');
    const slowInstall=workerRig.event('install');
    for(let i=0;i<12;i++)await Promise.resolve();
    check(workerRig.timers.size===1&&[...workerRig.timers.values()][0].ms===30000&&workerRig.stalledRequests.length===1,'shell installation has a bounded 30-second deadline');
    workerRig.expire();
    check(!await slowInstall&&!workerRig.activated()&&!workerRig.timers.size&&workerRig.stalledRequests[0].aborted,'stalled installation fails even when transport ignores abort');
    check(!workerRig.buckets.has(workerRig.api.SHELL_CACHE)&&workerRig.buckets.has('pvt-pinyin-offline-v1')&&workerRig.buckets.has('pvt-pinyin-shell-ui-'+(Number(ver.slice(3))-1)),'failed installation clears only candidate shell and preserves active cache and audio');
    workerRig.stall(false);
    workerRig.set(stylePath,'/* pvt-release:'+ver+' */',{});
    // Restore valid response headers before the successful install.
    workerRig.good();
    check(await workerRig.event('install')&&workerRig.activated()&&!workerRig.timers.size,'retry installs all four validated release assets and releases deadline');
    const prior='ui-'+(Number(ver.slice(3))-1),older='ui-'+(Number(ver.slice(3))-2);
    const previousApp='/* pvt-release:'+prior+' */\nprevious app';
    workerRig.seed('pvt-pinyin-shell-'+prior,'app.js?v='+prior,previousApp);
    workerRig.seed('pvt-pinyin-shell-'+older,'app.js?v='+older,'older app');
    workerRig.seed('pvt-pinyin-offline-v1','human-audio/cmn-ma1.mp3','cached audio');
    workerRig.seed('unrelated','other','other');
    const future='pvt-pinyin-shell-ui-'+(Number(ver.slice(3))+1);
    workerRig.seed(future,'index.html','newer installation');
    check(await workerRig.event('activate')&&workerRig.claimed()&&workerRig.buckets.has('pvt-pinyin-shell-'+prior)&&!workerRig.buckets.has('pvt-pinyin-shell-'+older)&&workerRig.buckets.has('pvt-pinyin-offline-v1')&&workerRig.buckets.has('unrelated')&&workerRig.buckets.has(future),'cleanup retains prior, audio, unrelated and newer installing shell');
    workerRig.keysFail(true);workerRig.resetClaim();
    check(await workerRig.event('activate')&&workerRig.claimed(),'cache enumeration failure does not block activation');
    workerRig.keysFail(false);workerRig.deleteFail(true);workerRig.resetClaim();
    workerRig.seed('pvt-pinyin-shell-'+older,'app.js?v='+older,'older app');
    check(await workerRig.event('activate')&&workerRig.claimed()&&workerRig.buckets.has('pvt-pinyin-shell-'+older),'failed cache deletion does not block activation');
    workerRig.deleteFail(false);await workerRig.event('activate');
    workerRig.set('index.html',html.replaceAll(ver,ver+'9'),'text/html');
    const navigationFetches=workerRig.fetches();
    check(await (await workerRig.request('index.html',true)).text()===html&&workerRig.fetches()===navigationFetches,'ordinary navigation uses verified installed HTML without network');
    check(await (await workerRig.request('index.html',true,'reload')).text()===html&&!workerRig.timers.size,'explicit reload rejects longer prefix-sharing version and clears timer');
    workerRig.set('index.html',html.replace('app.js?v='+ver,'app.js?v='+ver+'9'),'text/html');
    check(await (await workerRig.request('index.html',true,'reload')).text()===html&&!workerRig.timers.size,'one mismatched shell asset rejects the entire HTML');
    workerRig.good();
    workerRig.stall(true);
    const slowNavigation=workerRig.request('index.html',true,'reload');
    for(let i=0;i<12;i++)await Promise.resolve();
    check(workerRig.timers.size===1&&[...workerRig.timers.values()][0].ms===3000,'slow reload has three-second deadline');
    workerRig.expire();
    check(await (await slowNavigation).text()===html&&!workerRig.timers.size,'slow reload falls back to installed page');
    const slowAsset=workerRig.request(appPath,false,'reload');
    for(let i=0;i<12;i++)await Promise.resolve();
    check(workerRig.timers.size===1&&[...workerRig.timers.values()][0].ms===3000,'cached script reload has a three-second deadline');
    workerRig.expire();
    check((await (await slowAsset).text()).startsWith('/* pvt-release:'+ver+' */')&&!workerRig.timers.size,'slow script revalidation falls back to installed version');
    workerRig.stall('ignore');
    const ignoredAbort=workerRig.request(appPath,false,'reload');
    for(let i=0;i<16;i++)await Promise.resolve();
    const lateResponse=workerRig.lateResponses.at(-1);
    const shellBucket=workerRig.buckets.get(workerRig.api.SHELL_CACHE),appKey='https://test.local/pinyin/'+appPath,oldApp=shellBucket.get(appKey);
    workerRig.expire();
    check(await ignoredAbort===oldApp&&!workerRig.timers.size&&workerRig.stalledRequests.at(-1).aborted,'reload returns cached asset even when network ignores abort');
    lateResponse(workerRig.response('/* pvt-release:'+ver+' */ late','text/javascript'));
    for(let i=0;i<16;i++)await Promise.resolve();
    check(shellBucket.get(appKey)===oldApp,'expired response cannot begin a cache write');
    workerRig.stall(false);
    workerRig.putStall(true);
    const slowWrite=workerRig.request(appPath,false,'reload');
    for(let i=0;i<20;i++)await Promise.resolve();
    check(workerRig.timers.size===1,'shell cache write remains covered by deadline');
    workerRig.expire();
    check(await slowWrite===oldApp&&!workerRig.timers.size,'stalled cache write does not block cached response');
    workerRig.putStall(false);
    shellBucket.delete(appKey);
    workerRig.stall('ignore');
    const missingAsset=workerRig.request(appPath).catch(()=>null);
    for(let i=0;i<16;i++)await Promise.resolve();
    check(workerRig.timers.size===1&&[...workerRig.timers.values()][0].ms===12000,'uncached current asset has a bounded 12-second deadline');
    workerRig.expire();
    check(await missingAsset===null&&!workerRig.timers.size&&!shellBucket.has(appKey),'uncached timeout rejects without poisoning cache');
    workerRig.stall(false);
    check((await workerRig.request(appPath)).status===200&&shellBucket.has(appKey),'missing shell asset can retry and repair cache');
    const beforeNoCache=workerRig.fetches();
    check((await workerRig.request(appPath,false,'no-cache')).status===200&&workerRig.fetches()===beforeNoCache+1&&!workerRig.timers.size,'explicit no-cache also revalidates versioned assets');
    workerRig.seed('pvt-pinyin-shell-'+prior,'style.css?v='+prior,'/* pvt-release:'+ver+' */');
    workerRig.set('style.css?v='+prior,'/* pvt-release:'+prior+' */');
    check((await (await workerRig.request('style.css?v='+prior)).text())==='/* pvt-release:'+prior+' */','mismatched prior cache falls back to exact network version');
    workerRig.buckets.get('pvt-pinyin-shell-'+prior).get('https://test.local/pinyin/style.css?v='+prior).readError=true;
    check((await (await workerRig.request('style.css?v='+prior)).text())==='/* pvt-release:'+prior+' */','unreadable previous cache falls back to exact network version');
    workerRig.set(appPath,'old app');
    check((await (await workerRig.request(appPath,false,'reload')).text()).startsWith('/* pvt-release:'+ver+' */'),'mismatched reload retains installed JS');
    workerRig.set('app.js?v='+older,'/* pvt-release:'+ver+' */');
    check((await workerRig.request('app.js?v='+older)).status===503,'evicted old tab refuses newer JS at its old URL');
    workerRig.set('app.js?v='+older,'/* pvt-release:'+older+' */');
    check((await workerRig.request('app.js?v='+older)).status===200,'network fallback accepts exact requested old release');
    workerRig.keysFail(true);
    check((await workerRig.request('app.js?v='+older)).status===200,'blocked cache enumeration still allows validated exact release');
    workerRig.keysFail(false);
    check(!workerRig.buckets.has('pvt-pinyin-shell-'+older),'old network fallback never creates an obsolete shell cache');
    workerRig.stall('ignore');
    const stalledOld=workerRig.request('app.js?v='+older).catch(()=>null);
    for(let i=0;i<24;i++)await Promise.resolve();
    const oldSignal=workerRig.stalledRequests.at(-1),lateOld=workerRig.lateResponses.at(-1);
    check(workerRig.timers.size===1&&[...workerRig.timers.values()][0].ms===12000,'evicted old tab has a bounded network fallback');
    workerRig.expire();
    check(await stalledOld===null&&oldSignal.aborted&&!workerRig.timers.size,'old-tab timeout releases request even when transport ignores abort');
    workerRig.stall(false);
    const retriedOld=await workerRig.request('app.js?v='+older);
    check(await retriedOld.text()==='/* pvt-release:'+older+' */'&&!workerRig.timers.size,'old tab can retry exact release after timeout');
    lateOld(workerRig.response('/* pvt-release:'+older+' */ late','text/javascript'));
    for(let i=0;i<24;i++)await Promise.resolve();
    check(!workerRig.buckets.has('pvt-pinyin-shell-'+older)&&!shellBucket.has('https://test.local/pinyin/app.js?v='+older),'late old response cannot create obsolete cache or poison current shell');
    workerRig.offline(true);
    check(await (await workerRig.request('index.html',true,'reload')).text()===html,'offline navigation retains verified HTML');
    check(await (await workerRig.request('app.js?v='+prior)).text()===previousApp,'already-open prior tab can load exact old asset offline');
    const beforeFetch=workerRig.fetches();
    check((await workerRig.request(dataPath)).status===200&&workerRig.fetches()===beforeFetch,'installed data uses cache without network');
    const audioRig=new Function('source',`
      class Headers{
        constructor(init={}){this.map=new Map(init instanceof Headers?init.map:Object.entries(init).map(([k,v])=>[k.toLowerCase(),String(v)]))}
        get(k){return this.map.get(k.toLowerCase())??null}
        set(k,v){this.map.set(k.toLowerCase(),String(v))}
        delete(k){this.map.delete(k.toLowerCase())}
        [Symbol.iterator](){return [...this.map].sort((a,b)=>a[0].localeCompare(b[0]))[Symbol.iterator]()}
      }
      class Request{
        constructor(input,options={}){const previous=typeof input==='string'?{}:input;this.url=typeof input==='string'?input:input.url;this.headers=new Headers(options.headers||previous.headers);this.cache=options.cache||previous.cache||'default';this.mode='cors';this.credentials='same-origin';this.redirect='follow';this.integrity=''}
      }
      class Response{
        constructor(body,{status=200,headers={}}={}){this.bytes=body?new Uint8Array(body).slice():new Uint8Array();this.status=status;this.ok=status>=200&&status<300;this.type='basic';this.headers=new Headers(headers);this.used=false}
        clone(){if(this.used)throw Error('body consumed');return new Response(this.bytes,{status:this.status,headers:this.headers})}
        async arrayBuffer(){if(this.used)throw Error('body consumed');this.used=true;return this.bytes.slice().buffer}
      }
      const files=new Map(),pending=[],timers=new Map();
      let fetches=0,writes=0,failPut=false,serial=0,aborts=0;
      class AbortController{constructor(){this.signal={aborted:false}}abort(){this.signal.aborted=true;aborts++}}
      const setTimeout=(fn,ms)=>{timers.set(++serial,{fn,ms});return serial},clearTimeout=id=>timers.delete(id);
      const cache={match:async key=>files.get(key)?.clone(),put:async(key,res)=>{if(failPut)throw Error('quota');writes++;files.set(key,res.clone())}};
      const open=async()=>cache,match=async(c,k)=>c.match(k),save=async(c,k,r)=>{try{await c.put(k,r.clone())}catch(_){}};
      const isFile=r=>r&&r.status===200&&r.type!=='opaque'&&!(r.headers.get('Content-Type')||'').toLowerCase().includes('text/html');
      const AUDIO_CACHE='audio';
      async function fetch(req,init={}){fetches++;return new Promise((resolve,reject)=>pending.push({req,signal:init.signal,resolve,reject}))}
      ${sw.slice(sw.indexOf('function byteRange('),sw.indexOf("self.addEventListener('fetch'"))}
      return {request(path,range=null,condition=null,cacheMode='default',extra={}){
        const url={href:'https://test.local/'+path,pathname:'/'+path},headers={...extra};
        if(range)headers.Range=range;if(condition)headers['If-Range']=condition;
        return audio(new Request(url.href,{headers,cache:cacheMode}),url,range);
      },pending,files,timers,expire(){for(const t of [...timers.values()])t.fn()},counts:()=>({fetches,writes,inFlight:audioInFlight.size,aborts}),failPut(v){failPut=v},
        respond(status=200,mime='audio/mpeg'){pending.shift().resolve(new Response(Uint8Array.from({length:32},(_,i)=>i),{status,headers:{'Content-Type':mime,'ETag':'"v1"'}}))},
        reject(){pending.shift().reject(Error('offline'))}};
    `)();
    const flush=async()=>{for(let i=0;i<16;i++)await Promise.resolve()};
    const clip='human-audio/cmn-ni3.mp3';
    const firstRange=audioRig.request(clip,'bytes=0-7'),secondRange=audioRig.request(clip,'bytes=8-15'),fullClip=audioRig.request(clip);
    await flush();
    check(audioRig.counts().fetches===1&&audioRig.pending.length===1&&audioRig.counts().inFlight===1,'equivalent concurrent audio requests share one full fetch');
    check(!audioRig.pending[0].req.headers.get('Range'),'shared fetch has no partial range');
    audioRig.respond();
    const [aRange,bRange,whole]=await Promise.all([firstRange,secondRange,fullClip]);
    check(aRange.status===206&&bRange.status===206&&whole.status===200,'shared response gives each caller independent status');
    check([...new Uint8Array(await aRange.arrayBuffer())].join()=== '0,1,2,3,4,5,6,7'&&[...new Uint8Array(await bRange.arrayBuffer())].join()==='8,9,10,11,12,13,14,15'&&(await whole.arrayBuffer()).byteLength===32,'each caller independently reads correct bytes');
    check(audioRig.counts().writes===1&&audioRig.counts().inFlight===0,'shared fetch caches once and clears pending');
    const suffix=await audioRig.request(clip,'bytes=-4');
    check(suffix.status===206&&suffix.headers.get('Content-Range')==='bytes 28-31/32'&&[...new Uint8Array(await suffix.arrayBuffer())].join()==='28,29,30,31','cached suffix returns correct bytes');
    check((await audioRig.request(clip,'bytes=32-')).status===416,'cached invalid range rejected');
    check((await audioRig.request(clip,'bytes=0-3','"other"')).status===200,'If-Range mismatch returns full response');
    check((await audioRig.request(clip,'bytes=0-3','"v1"')).status===206&&audioRig.counts().fetches===1,'matching If-Range uses existing cache');
    audioRig.failPut(true);
    const uncached='human-audio/cmn-ba1.mp3',one=audioRig.request(uncached),two=audioRig.request(uncached);
    await flush();check(audioRig.counts().fetches===2,'quota failure still shares a pending download');
    audioRig.respond();
    check((await (await one).arrayBuffer()).byteLength===32&&(await (await two).arrayBuffer()).byteLength===32&&!audioRig.files.has('https://test.local/'+uncached),'quota failure does not prevent playback');
    const err1=audioRig.request(uncached).catch(()=>null),err2=audioRig.request(uncached).catch(()=>null);
    await flush();audioRig.reject();
    check(await err1===null&&await err2===null&&audioRig.counts().inFlight===0,'network rejection clears shared pending entry');
    audioRig.failPut(false);
    const retryAudio=audioRig.request(uncached);await flush();audioRig.respond();
    check((await retryAudio).status===200&&audioRig.counts().fetches===4,'later request retries failed download');
    const headerPath='human-audio/cmn-pa1.mp3';
    const differentA=audioRig.request(headerPath,null,null,'default',{Accept:'audio/mpeg'}),differentB=audioRig.request(headerPath,null,null,'default',{Accept:'*/*'});
    await flush();check(audioRig.pending.length===2,'different request headers are not coalesced');
    audioRig.respond();audioRig.respond();await Promise.all([differentA,differentB]);
    check(audioRig.timers.size===0,'completed and rejected audio downloads release all deadlines');
    const slowPath='human-audio/cmn-la1.mp3';
    const stalledA=audioRig.request(slowPath).catch(()=>null),stalledB=audioRig.request(slowPath,'bytes=0-3').catch(()=>null);
    await flush();
    check(audioRig.pending.length===1&&audioRig.timers.size===1&&[...audioRig.timers.values()][0].ms===12000,'shared uncached download has one bounded deadline');
    const abandoned=audioRig.pending.shift(),abortsBefore=audioRig.counts().aborts;
    audioRig.expire();
    check(await stalledA===null&&await stalledB===null&&abandoned.signal.aborted&&audioRig.counts().aborts===abortsBefore+1&&!audioRig.timers.size&&!audioRig.counts().inFlight,'expired download releases all callers and in-flight entry');
    const renewed=audioRig.request(slowPath);await flush();
    check(audioRig.pending.length===1&&audioRig.counts().inFlight===1,'next request can retry after stalled fetch');
    // Simulate an old transport that returns after ignoring AbortSignal.
    const currentRequest=audioRig.pending[0];
    audioRig.respond();const freshResponse=await renewed;
    const freshCache=audioRig.files.get('https://test.local/'+slowPath),freshWrites=audioRig.counts().writes;
    abandoned.resolve(freshResponse.clone());await flush();
    check(freshResponse.status===200&&freshCache===audioRig.files.get('https://test.local/'+slowPath)&&audioRig.counts().writes===freshWrites&&!currentRequest.signal.aborted,'late expired response cannot overwrite successful retry');
    const cachedReload=audioRig.request(clip,'bytes=0-3',null,'reload');
    await flush();
    const stalledReload=audioRig.pending.shift();audioRig.expire();
    const fallback=await cachedReload;
    check(stalledReload.signal.aborted&&fallback.status===206&&(await fallback.arrayBuffer()).byteLength===4&&!audioRig.timers.size&&!audioRig.counts().inFlight,'slow revalidation falls back to cached audio range');
    stalledReload.reject(Error('aborted'));await flush();
    return count;
  })();
}
module.exports=runRegression;
if(typeof require!=='undefined'&&require.main===module){
  const fs=require('node:fs'),path=require('node:path');
  const read=name=>fs.readFileSync(path.join(__dirname,'..',name),'utf8');
  runRegression(read('app.js'),read('data.js'),read('index.html'),read('sw.js'),read('transfer.js')).then(n=>console.log(n+' checks passed')).catch(err=>{console.error(err);process.exitCode=1});
}
