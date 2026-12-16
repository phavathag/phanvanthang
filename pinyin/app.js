/* pvt-release:ui-153 */

'use strict';
const D=window.PINYIN_DATA,data=D.rows,audioData=window.PINYIN_AUDIO;
const learningMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
const elements=new Map();
const $=id=>{if(!elements.has(id))elements.set(id,document.getElementById(id));return elements.get(id)};
// Use the device's local calendar year, including when returning to a cached page.
function updateCopyrightYear(now=new Date()){
  const year=String(now.getFullYear()),node=$('copyrightYear');
  if(node&&node.textContent!==year)node.textContent=year;
}
updateCopyrightYear();
window.addEventListener('pageshow',()=>updateCopyrightYear());
window.addEventListener('focus',()=>updateCopyrightYear());
const initials=['∅','b','p','m','f','d','t','n','l','g','k','h','j','q','x','z','c','s','zh','ch','sh','r'],finals=['-i','a','ai','an','ang','ao','e','ei','en','eng','er','i','ia','ian','iang','iao','ie','in','ing','io','iong','iou','o','ong','ou','u','ua','uai','uan','uang','uei','uen','ueng','uo','ü','üan','üe','ün'];
const accents={a:'āáǎà',o:'ōóǒò',e:'ēéěè',i:'īíǐì',u:'ūúǔù','ü':'ǖǘǚǜ'};
const PREF_KEY='pvt-pinyin-preferences-v2',LEGACY_PREF_KEY='pvt-pinyin-preferences-v1';
const favoriteKey=(syllable,t)=>syllable+':'+t;
function validFavoriteKey(value,valid){
  if(typeof value!=='string')return false;
  const match=value.match(/^(.+):([1-4])$/);
  return Boolean(match&&valid.has(match[1]));
}
function savedTonesFor(syllable,saved,requested=null){
  if(requested!==null)return [1,2,3,4].includes(requested)&&saved.has(favoriteKey(syllable,requested))?[requested]:[];
  return [1,2,3,4].filter(t=>saved.has(favoriteKey(syllable,t)));
}
function sanitizePreferences(raw,valid,legacy=false){
  const p=raw&&typeof raw==='object'?raw:{};
  return {
    source:p.source==='offline'?'offline':'human',
    speed:['1','0.8','0.65'].includes(p.speed)?p.speed:'1',
    syllable:typeof p.syllable==='string'&&valid.has(p.syllable)?p.syllable:null,
    favorites:Array.isArray(p.favorites)?[...new Set(p.favorites.filter(s=>legacy?typeof s==='string'&&valid.has(s):validFavoriteKey(s,valid)).map(s=>legacy?favoriteKey(s,1):s))]:[]
  };
}
function sanitizeStudySettings(raw){
  return {practiceOrder:raw?.practiceOrder==='shuffle'?'shuffle':'ordered',
    playScope:['single','all','group'].includes(raw?.playScope)?raw.playScope:'all'};
}
function readPreferences(valid){
  try{
    const current=localStorage.getItem(PREF_KEY);
    if(current!==null){
      const raw=JSON.parse(current),p=sanitizePreferences(raw,valid);
      p.studySettings=sanitizeStudySettings(raw?.studySettings||raw?.workspace);
      if(typeof raw?.restoreId==='string'&&raw.restoreId&&raw.workspace){
        p.restoreId=raw.restoreId;p.workspace=raw.workspace;
      }
      return p;
    }
    // The old format did not store tone information. Migrate to tone 1 only,
    // leaving the original storage key untouched for recovery.
    return sanitizePreferences(JSON.parse(localStorage.getItem(LEGACY_PREF_KEY)),valid,true);
  }catch(_){return sanitizePreferences(null,valid)}
}
const byS=new Map(data.map(r=>[r[2],r]));
const restored=readPreferences(byS);
const favorites=new Set(restored.favorites);
let favoritesOnly=false;
// Keep failed local changes until a later write succeeds; merge only those edits.
const pendingFavorites=new Map();
const initialStudySettings=sanitizeStudySettings(restored.studySettings);
let quiz=null,preferredPlayScope=initialStudySettings.playScope;
// The last studied syllable can outlive the selection visible in the current filter.
let selected=null,lastStudied=restored.syllable,tone=1,ctx=null,cached=new Map(),session=null;
function currentPreferences(){
  return sanitizePreferences({source:$('source').value,speed:$('speed').value,syllable:lastStudied,favorites:[...favorites]},byS);
}
function currentStudySettings(){return sanitizeStudySettings({practiceOrder:$('practiceOrderMode').value,playScope:preferredPlayScope})}
// Memoize the parsed snapshot, not the last successful sync. A -> B -> A
// still reconciles correctly; pending local edits are overlaid each time.
let storedFavoriteRaw,storedFavoriteSnapshot=null,storedRecord=null,activeRestoreId=null;
const pendingStudySettings=new Set();
function showSettingsSaveStatus(message,error=false){
  const node=$('settingsSaveStatus');
  if(node.textContent!==message)node.textContent=message;
  node.classList.toggle('error',error);node.classList.toggle('success',!error);
}
function syncStudySettings(record){
  if(!record)return;
  const p=record.studySettings||record.workspace;
  const settings=p&&typeof p==='object'?sanitizeStudySettings(p):null;
  const source=$('source'),speed=$('speed'),order=$('practiceOrderMode');
  const sourceChanged=['human','offline'].includes(record.source)&&!pendingStudySettings.has('source')&&source.value!==record.source;
  const speedChanged=['1','0.8','0.65'].includes(record.speed)&&!pendingStudySettings.has('speed')&&speed.value!==record.speed;
  const orderChanged=settings&&!pendingStudySettings.has('practiceOrder')&&order.value!==settings.practiceOrder;
  const scopeChanged=settings&&!pendingStudySettings.has('playScope')&&preferredPlayScope!==settings.playScope;
  if(!sourceChanged&&!speedChanged&&!orderChanged&&!scopeChanged)return;
  if(sourceChanged)source.value=record.source;
  if(speedChanged)speed.value=record.speed;
  if(orderChanged)order.value=settings.practiceOrder;
  if(scopeChanged)preferredPlayScope=settings.playScope;
  if(session&&session.kind!=='quiz'&&(sourceChanged||orderChanged&&session.kind==='group'||scopeChanged))cancel();
  else if(speedChanged&&session?.kind!=='quiz')session?.clip?.setRate(Number(speed.value));
  updatePlaybackButtons();
  // Incoming unrelated fields do not prove that local pending edits were saved.
  if(!pendingStudySettings.size)showSettingsSaveStatus('Đã đồng bộ cài đặt từ tab khác.');
}
function readStoredFavoriteSnapshot(raw){
  if(raw===storedFavoriteRaw)return storedFavoriteSnapshot;
  storedFavoriteRaw=raw;storedFavoriteSnapshot=null;storedRecord=null;
  if(raw!==null){
    try{
      const parsed=JSON.parse(raw);
      if(parsed&&Array.isArray(parsed.favorites)){storedRecord=parsed;storedFavoriteSnapshot=new Set(sanitizePreferences(parsed,byS).favorites)}
    }catch(_){}
  }
  return storedFavoriteSnapshot;
}
function syncStoredFavorites(raw){
  try{
    if(raw===undefined)raw=localStorage.getItem(PREF_KEY);
    const snapshot=readStoredFavoriteSnapshot(raw);
    if(!snapshot)return false;
    // A full restore is a new generation, not a normal edit from another tab.
    const generation=typeof storedRecord?.restoreId==='string'?storedRecord.restoreId:null;
    if(generation&&generation!==activeRestoreId){
      const doc=readStoredWorkspace(storedRecord,byS);
      if(doc){
        activeRestoreId=generation;pendingFavorites.clear();pendingStudySettings.clear();
        applyBackupWorkspace(doc.preferences,doc.state);
        return true;
      }
    }
    syncStudySettings(storedRecord);
    const incoming=pendingFavorites.size?new Set(snapshot):snapshot;
    for(const [key,present] of pendingFavorites){if(present)incoming.add(key);else incoming.delete(key)}
    if(incoming.size===favorites.size){
      let same=true;
      for(const key of incoming)if(!favorites.has(key)){same=false;break}
      if(same)return false;
    }
    favorites.clear();for(const k of incoming)favorites.add(k);
    return true;
  }catch(_){return false}
}
function mergeRestoredWorkspace(record,change){
  // Settings and stars are shared. A passive save must retain the latest
  // workspace, even if another tab moved on within this restore generation.
  const latest=storedRecord?.restoreId===activeRestoreId?storedRecord:null;
  const focus=change?.focus||captureLearningFocus();
  const signature=change?.signature||JSON.stringify(focus);
  const keep=latest?.workspace&&(quiz||(!change&&signature===focusSignature));
  if(keep)record.syllable=latest.syllable;
  record.restoreId=activeRestoreId;
  record.workspace=backupStateFields({...(keep?latest.workspace:focus),...record.studySettings});
  clearMissingFavorite(record.workspace,favorites);
  record.recovery=latest?.recovery||null;
  return keep?null:signature;
}
function savePreferences(change=null){
  try{
    const raw=localStorage.getItem(PREF_KEY);
    const generation=activeRestoreId;
    if(syncStoredFavorites(raw))queueMicrotask(refreshFavoriteDisplay);
    if(generation!==activeRestoreId)return true;
    const record={...currentPreferences(),studySettings:currentStudySettings()};
    const nextSignature=activeRestoreId?mergeRestoredWorkspace(record,change):null;
    const value=JSON.stringify(record);
    if(value!==raw){
      localStorage.setItem(PREF_KEY,value);
      storedFavoriteRaw=value;storedFavoriteSnapshot=new Set(record.favorites);storedRecord=record;
    }
    // Failed writes leave the previous signature intact so the next flush retries.
    if(nextSignature!==null)focusSignature=nextSignature;
    const savedSettings=pendingStudySettings.size>0;
    pendingFavorites.clear();pendingStudySettings.clear();
    if(savedSettings)showSettingsSaveStatus('Đã lưu cài đặt trên thiết bị.');
    return true;
  }catch(_){
    if(pendingStudySettings.size)showSettingsSaveStatus('Chưa lưu được cài đặt trên thiết bị. Hãy kiểm tra bộ nhớ trình duyệt.',true);
    return false;
  }
}
const BACKUP_KIND='pvt-pinyin-backup',BACKUP_MAX_BYTES=64*1024,AUTO_BACKUP_KEY='pvt-pinyin-auto-backups-v1',AUTO_BACKUP_LIMIT=10;
function backupStateFields(s){
  return {selected:s.selected,tone:s.tone,view:s.view,normalView:s.normalView,manualView:s.manualView,
    initialFilter:s.initialFilter,query:s.query,playScope:s.playScope,practiceOrder:s.practiceOrder,
    scrollTop:s.scrollTop,scrollLeft:s.scrollLeft};
}
// CRC-32 over UTF-16LE code units; detects accidental edits, not authentication.
// The fixed 1 KiB lookup table preserves the existing v5 checksum exactly.
const backupCrcTable=Uint32Array.from({length:256},(_,byte)=>{
  let crc=byte;
  for(let bit=0;bit<8;bit++)crc=(crc>>>1)^((crc&1)?0xedb88320:0);
  return crc>>>0;
});
function backupChecksum(payload){
  const text=JSON.stringify(payload);let crc=0xffffffff;
  for(let i=0;i<text.length;i++){
    const code=text.charCodeAt(i);
    crc=(crc>>>8)^backupCrcTable[(crc^code)&255];
    crc=(crc>>>8)^backupCrcTable[(crc^(code>>>8))&255];
  }
  return ((crc^0xffffffff)>>>0).toString(16).padStart(8,'0');
}
function backupPayload(preferences,state,createdAt){
  return {kind:BACKUP_KIND,version:5,createdAt,preferences,state};
}
function parseBackup(text,valid){
  const doc=JSON.parse(text.replace(/^\uFEFF/,''));
  const v=doc?.version,p=doc?.preferences,keys=v===3?doc.favorites:p?.favorites;
  const invalid=()=>{throw Error('Tệp sao lưu Pinyin không hợp lệ hoặc không được hỗ trợ.')};
  if(doc?.kind!==BACKUP_KIND||![1,2,3,4,5].includes(v)
    ||(v!==3&&(!p||typeof p!=='object'||Array.isArray(p)||!['human','offline'].includes(p.source)
      ||!['1','0.8','0.65'].includes(p.speed)||(p.syllable!==null&&!valid.has(p.syllable))))
    ||!Array.isArray(keys)||keys.length>valid.size*(v===1?1:4)
    ||keys.some(s=>v===1?typeof s!=='string'||!valid.has(s):!validFavoriteKey(s,valid)))invalid();
  const preferences=v===3?{favorites:[...new Set(keys)]}:sanitizePreferences(p,valid,v===1);
  let state=null;
  if(v>=4){
    const s=doc.state;
    if(!s||typeof s!=='object'||Array.isArray(s)
      ||(s.selected!==null&&!valid.has(s.selected))||![1,2,3,4].includes(s.tone)
      ||!['matrix','list','favorites'].includes(s.view)||!['matrix','list'].includes(s.normalView)
      ||typeof s.manualView!=='boolean'||typeof s.initialFilter!=='string'||typeof s.query!=='string'
      ||!['single','all','group'].includes(s.playScope)||!['ordered','shuffle'].includes(s.practiceOrder)
      ||![s.scrollTop,s.scrollLeft].every(n=>typeof n==='number'&&Number.isFinite(n)&&n>=0)
      ||(s.initialFilter&&(s.view!=='list'||![...valid.values()].some(r=>r[0]===s.initialFilter))))invalid();
    if(s.selected!==null){
      const q=parseQuery(s.query),r=valid.get(s.selected);
      if((s.initialFilter&&r[0]!==s.initialFilter)||(q.key&&!parseQuery(s.selected).key.includes(q.key))
        ||(s.view==='favorites'&&(!preferences.favorites.includes(favoriteKey(s.selected,s.tone))
          ||(q.tone!==null&&q.tone!==s.tone))))invalid();
    }
    state=backupStateFields(s);
  }
  let createdAt=null;
  if(v===5){
    createdAt=doc.createdAt;
    if(typeof createdAt!=='string'||!Number.isFinite(Date.parse(createdAt))||new Date(createdAt).toISOString()!==createdAt
      ||typeof doc.checksum!=='string'||doc.checksum!==backupChecksum(backupPayload(preferences,state,createdAt)))invalid();
  }
  return {version:v,preferences,state,createdAt};
}
function buildBackupDocument(preferences,state,valid,now=new Date()){
  const payload=backupPayload(sanitizePreferences(preferences,valid),backupStateFields(state),now.toISOString());
  return {...payload,checksum:backupChecksum(payload)};
}
function readStoredWorkspace(record,valid){
  if(!record?.workspace)return null;
  try{return parseBackup(JSON.stringify({kind:BACKUP_KIND,version:4,preferences:record,state:record.workspace}),valid)}
  catch(_){return null}
}
function readRecovery(record,valid){
  if(!record?.recovery)return null;
  try{const doc=parseBackup(JSON.stringify(record.recovery),valid);return doc.state?doc:null}
  catch(_){return null}
}
function backupByteLength(text){
  let bytes=0;
  for(const ch of text){const n=ch.codePointAt(0);bytes+=n<=0x7f?1:n<=0x7ff?2:n<=0xffff?3:4}
  return bytes;
}
function autoBackupSignature(doc){
  return JSON.stringify([doc.preferences,doc.state]);
}
let autoHistoryRaw,autoHistoryCache=null;
function readAutoBackups(){
  let raw;
  try{raw=localStorage.getItem(AUTO_BACKUP_KEY)}catch(_){return {status:'unavailable',entries:[]}}
  if(raw===autoHistoryRaw&&autoHistoryCache)return autoHistoryCache;
  let entries=[],damaged=false;
  if(raw!==null){
    try{
      if(raw.length>AUTO_BACKUP_LIMIT*(BACKUP_MAX_BYTES+1)+2)throw Error('size');
      const list=JSON.parse(raw);
      if(!Array.isArray(list)||list.length>AUTO_BACKUP_LIMIT)throw Error('history');
      const seen=new Set();
      for(const item of list){
        try{
          const content=JSON.stringify(item);
          if(backupByteLength(content)>BACKUP_MAX_BYTES)throw Error('size');
          const doc=parseBackup(content,byS);
          if(doc.version!==5||!doc.state)throw Error('version');
          const signature=autoBackupSignature(doc);
          if(seen.has(signature)){damaged=true;continue}
          seen.add(signature);
          entries.push({item,doc,signature});
        }catch(_){damaged=true}
      }
    }catch(_){damaged=true}
  }
  const status=damaged?'invalid':entries.length?'ready':'missing';
  autoHistoryRaw=raw;autoHistoryCache={status,entries};return autoHistoryCache;
}
function backupSummary(doc,existing){
  const keys=doc.preferences.favorites,incoming=new Set(keys),added=keys.filter(k=>!existing.has(k)).length;
  return {total:keys.length,added,removed:[...existing].filter(k=>!incoming.has(k)).length,unchanged:keys.length-added};
}
function backupConfirmation(doc,existing){
  const s=backupSummary(doc,existing),p=doc.preferences;
  return ['Phục hồi chính xác bản sao lưu Pinyin?',
    'Dữ liệu Âm khó hiện tại sẽ được THAY THẾ, không gộp.',
    doc.createdAt?'Ngày sao lưu: '+new Date(doc.createdAt).toLocaleString('vi-VN'):'',
    'Âm khó sau phục hồi: '+s.total,'Thêm: '+s.added+' · Bỏ: '+s.removed+' · Giữ: '+s.unchanged,
    doc.version===3?'Tệp v3 chỉ chứa Âm khó; giữ cài đặt hiện tại.': 'Giọng đọc: '+(p.source==='human'?'Người thật':'Máy')+' · Tốc độ: '+p.speed.replace('.',',')+'×',
    doc.version===1?'Tệp v1: âm khó cũ được chuyển về thanh 1.':'',
    doc.version<3?'Tệp cũ không có trạng thái hiển thị; khôi phục các cài đặt có trong tệp.':'',
    doc.state?'Khôi phục cả âm đang chọn, thanh điệu, bộ lọc và chế độ luyện.':'',
    'Một bản dự phòng trước khi ghi đè được giữ trên thiết bị. Hãy lưu mã chuyển dữ liệu riêng nếu cần.'].filter(Boolean).join('\n');
}
function clearMissingFavorite(state,saved){
  if(state.view==='favorites'&&state.selected!==null&&!saved.has(favoriteKey(state.selected,state.tone))){
    state.selected=null;state.tone=1;
  }
}
function captureLearningFocus(){
  const scroller=$('scroller');
  // lastInput is the last rendered query. A partially composed IME candidate
  // can already be in the input element while the chart still shows prior results.
  const query=lastInput??$('query').value;
  return {selected,tone,view:favoritesOnly?'favorites':view,normalView,manualView,initialFilter,query,
    scrollTop:Math.max(0,scroller.scrollTop),scrollLeft:Math.max(0,scroller.scrollLeft)};
}
function snapshotWorkspace(){
  const focus=captureLearningFocus();
  validateFocusSelection(focus,byS,favorites,parseQuery(focus.query));
  return backupStateFields({...focus,...currentStudySettings()});
}
function validateFocusSelection(state,valid,saved,q){
  const row=valid.get(state.selected);
  if(!row||(state.initialFilter&&row[0]!==state.initialFilter)||(q.key&&!norm(state.selected).includes(q.key))
    ||(state.view==='favorites'&&q.tone!==null&&q.tone!==state.tone)){
    state.selected=null;state.tone=1;
  }
  clearMissingFavorite(state,saved);
  return state;
}
function legacyWorkspace(){
  return {selected:null,tone:1,view:'matrix',normalView:'matrix',manualView:false,initialFilter:'',
    query:'',playScope:'all',practiceOrder:'ordered',scrollTop:0,scrollLeft:0};
}
function persistBackupPreferences(preferences,state,recovery){
  // One atomic record contains both the replacement and its single safety snapshot.
  try{
    const restoreId=Date.now().toString(36)+'-'+Math.random().toString(36).slice(2);
    const record={...preferences,studySettings:sanitizeStudySettings(state),restoreId,workspace:backupStateFields(state),recovery};
    const value=JSON.stringify(record);
    localStorage.setItem(PREF_KEY,value);
    storedFavoriteRaw=value;storedFavoriteSnapshot=new Set(preferences.favorites);storedRecord=record;
    activeRestoreId=restoreId;pendingFavorites.clear();pendingStudySettings.clear();
    return true;
  }catch(_){return false}
}
function applyBackupWorkspace(p,s){
  if(quiz){quiz=null;const dialog=$('quizDialog');if(dialog.open)dialog.close()}
  cancel();
  favorites.clear();for(const key of p.favorites)favorites.add(key);
  $('source').value=p.source;$('speed').value=p.speed;
  lastStudied=p.syllable;
  preferredPlayScope=s.playScope;$('practiceOrderMode').value=s.practiceOrder;
  applyLearningFocus(s);
  clearStudyNotice();
  showSettingsSaveStatus('Cài đặt đã được phục hồi trên thiết bị.');
}
function renderStoredFocus(){
  // Applying external data must not count as a new local study action.
  restoringBackup=true;
  try{render(true)}finally{restoringBackup=false}
}
function applyLearningFocus(s){
  selected=s.selected;tone=s.tone;
  favoritesOnly=s.view==='favorites';view=favoritesOnly?'list':s.view;normalView=s.normalView;manualView=s.manualView;
  initialFilter=s.initialFilter;$('query').value=s.query;
  lastInput=s.query;lastQuery=parseQuery(s.query).key;
  // Render before restoring scroll. The browser may clamp coordinates on a
  // smaller chart; use the actual viewport as this tab's clean baseline.
  renderStoredFocus();
  const scroller=$('scroller');scroller.scrollTop=s.scrollTop;scroller.scrollLeft=s.scrollLeft;
  focusSignature=JSON.stringify(captureLearningFocus());
  focusInitialized=true;
}
let backupBusy=false;
let transferController=null;
let restoringBackup=false,workspaceTimer=null,focusInitialized=false,focusSignature=null;
let autoBackupInitialized=false,autoBackupBaseline=null,autoBackupTimer=null,autoBackupRunning=false;
function flushWorkspaceSave(){
  if(workspaceTimer!==null){clearTimeout(workspaceTimer);workspaceTimer=null}
  // Retry explicit failed edits and flush the current learning focus on pagehide.
  if(restoringBackup||backupBusy)return;
  if(pendingFavorites.size||pendingStudySettings.size){
    savePreferences();
    if(activeRestoreId)return; // the atomic record already includes focus
  }
  if(!quiz&&focusInitialized)rememberViewPreference(activeRestoreId);
}
function flushStudyData(){
  flushWorkspaceSave();flushAutoBackup();
}
function scheduleWorkspaceSave(){
  scheduleAutoBackup();
  if(restoringBackup||backupBusy||quiz||(!focusInitialized&&!pendingFavorites.size&&!pendingStudySettings.size))return;
  if(workspaceTimer!==null)clearTimeout(workspaceTimer);
  workspaceTimer=setTimeout(flushWorkspaceSave,250);
}
function autoBackupNow(initial=false){
  if(!autoBackupInitialized||autoBackupRunning||backupBusy||quiz||restoringBackup)return false;
  autoBackupRunning=true;
  try{
    if(syncStoredFavorites())refreshFavoriteDisplay();
    const preferences=currentPreferences(),state=snapshotWorkspace(),signature=autoBackupSignature({preferences,state});
    let snapshot;
    // Re-read on a detected concurrent write instead of replacing a stale history.
    for(let attempt=0;attempt<3;attempt++){
      const history=readAutoBackups(),expected=autoHistoryRaw;
      if(history.status==='unavailable')return false;
      // An ordinary reload must not replace useful history with the default workspace.
      if(initial&&history.entries.length)autoBackupBaseline=signature;
      const unchanged=history.entries.length&&(signature===autoBackupBaseline||signature===history.entries[0]?.signature);
      if(history.status==='ready'&&unchanged){autoBackupBaseline=signature;return true}
      let entries;
      if(unchanged){
        // Repair damaged history without promoting the idle/startup workspace.
        entries=history.entries;
      }else{
        if(!snapshot){
          const {doc,parsed}=validatedSnapshot(preferences,state);
          snapshot={item:doc,doc:parsed,signature};
        }
        entries=[snapshot,...history.entries.filter(e=>e.signature!==signature)].slice(0,AUTO_BACKUP_LIMIT);
      }
      const raw=JSON.stringify(entries.map(e=>e.item));
      if(localStorage.getItem(AUTO_BACKUP_KEY)!==expected)continue;
      localStorage.setItem(AUTO_BACKUP_KEY,raw);
      autoHistoryRaw=raw;autoHistoryCache={status:'ready',entries};
      autoBackupBaseline=signature;return true;
    }
    // A busy second tab keeps its history; a later normal save can retry.
    return false;
  }catch(_){return false}
  finally{autoBackupRunning=false}
}
function flushAutoBackup(){
  if(autoBackupTimer!==null){clearTimeout(autoBackupTimer);autoBackupTimer=null}
  if(autoBackupInitialized)autoBackupNow();
}
function scheduleAutoBackup(){
  if(!autoBackupInitialized||autoBackupRunning||backupBusy||quiz||restoringBackup)return;
  if(autoBackupTimer!==null)clearTimeout(autoBackupTimer);
  autoBackupTimer=setTimeout(flushAutoBackup,1200);
}
function initializeAutoBackup(){
  autoBackupInitialized=true;autoBackupNow(true);
}
function restoreSnapshot(doc){
  const p=doc.version===3?{...currentPreferences(),favorites:doc.preferences.favorites}:doc.preferences;
  const state=doc.state||(doc.version===3?{...snapshotWorkspace(),selected:null,tone:1}:legacyWorkspace());
  let current;
  // Verify the safety snapshot before replacing anything.
  try{current=validatedSnapshot(currentPreferences(),snapshotWorkspace()).doc}catch(_){
    backupNotice('Không tạo được bản dự phòng an toàn. Chưa phục hồi.',true);return false
  }
  const identical=JSON.stringify(current.preferences)===JSON.stringify(p)&&JSON.stringify(current.state)===JSON.stringify(state);
  // Reimporting the same snapshot must not erase the useful previous state.
  const recovery=identical&&readRecovery(storedRecord,byS)?storedRecord.recovery:current;
  if(!persistBackupPreferences(p,state,recovery)){
    backupNotice('Không thể lưu dữ liệu trên thiết bị. Chưa phục hồi; dữ liệu hiện tại được giữ nguyên.',true);return false
  }
  applyBackupWorkspace(p,state);return true;
}
function validatedSnapshot(preferences,state){
  const doc=buildBackupDocument(preferences,state,byS),raw=JSON.stringify(doc);
  if(raw.length>BACKUP_MAX_BYTES||backupByteLength(raw)>BACKUP_MAX_BYTES)throw Error('Bản sao lưu quá lớn (tối đa 64 KB). Hãy rút ngắn nội dung tìm kiếm.');
  const parsed=parseBackup(raw,byS);
  return {doc,raw,parsed};
}
function captureBackup(){
  if(syncStoredFavorites())refreshFavoriteDisplay();
  return validatedSnapshot(currentPreferences(),snapshotWorkspace()).raw;
}
function confirmAndRestoreBackup(doc){
  if(quiz){backupNotice('Hãy đóng bài kiểm tra trước khi phục hồi.',true);return false}
  let rawBefore;
  try{rawBefore=localStorage.getItem(PREF_KEY)}catch(_){backupNotice('Không truy cập được bộ nhớ thiết bị. Chưa phục hồi.',true);return false}
  // Preview and conflict detection must refer to exactly the same stored record.
  if(syncStoredFavorites(rawBefore))refreshFavoriteDisplay();
  if(!window.confirm(backupConfirmation(doc,favorites))){backupNotice('Đã hủy phục hồi. Dữ liệu hiện tại không bị thay đổi.');return false}
  // Another tab may have written while the confirmation was open.
  try{
    if(localStorage.getItem(PREF_KEY)!==rawBefore){
      if(syncStoredFavorites())refreshFavoriteDisplay();
      backupNotice('Dữ liệu đã thay đổi ở tab khác. Hãy xác nhận lại.',true);return false;
    }
  }catch(_){backupNotice('Không truy cập được bộ nhớ thiết bị. Chưa phục hồi.',true);return false}
  if(!restoreSnapshot(doc))return false;
  backupNotice('Đã phục hồi đúng bản sao lưu: '+favorites.size+' âm khó. Không gộp với dữ liệu cũ.'+
    (doc.version<4?' Tệp cũ chỉ phục hồi các trường có sẵn.':'')+' Có bản dự phòng trên thiết bị.',false,true);
  return true;
}
function setBackupBusy(busy){
  backupBusy=busy;
  transferController?.setBusy(busy);
  for(const id of ['settingsClose','print','source','speed'])$(id).disabled=busy;
  $('practiceOrderMode').disabled=busy||session?.kind==='group';
  if(!busy){
    // Storage events are deferred while a transfer owns the workspace.
    if(syncStoredFavorites())refreshFavoriteDisplay();
    scheduleWorkspaceSave();
  }
}
function backupNotice(message,error=false,success=false){
  const node=$('transferStatus');
  node.textContent=message;
  node.classList.toggle('error',error);
  node.classList.toggle('success',!error&&success);
}
const tones=[1,2,3,4],missingHuman=new Set(D.missingHuman),humanOnly=new Set(D.humanOnly);
const toneMarks=['\u0304','\u0301','\u030c','\u0300'];
// Cache only the latest parsed query; never retain an unbounded search history.
let parsedQueryInput=null,parsedQueryResult=null;
function mark(s,t){let p=s.indexOf('a');if(p<0)p=s.indexOf('e');if(p<0)p=s.indexOf('ou');if(p<0){for(let i=s.length-1;i>=0;i--)if(accents[s[i]]){p=i;break}}return p<0?s:s.slice(0,p)+accents[s[p]][t-1]+s.slice(p+1)}
function normalizeQuery(input){
  // Copied Pinyin can contain soft hyphens, zero-width and bidi formatting characters.
  // Remove format characters without removing meaningful combining tone marks or ü.
  const raw=input.replace(/[\u00ad\u061c\u200b-\u200f\u202a-\u202e\u2060\u2066-\u2069\ufeff]/g,'').normalize('NFKC').toLowerCase().trim().replace(/u:/g,'ü').replace(/v/g,'ü').normalize('NFD');
  const number=raw.match(/[0-5]$/);
  const accent=Array.from(raw).find(c=>toneMarks.includes(c));
  const requestedTone=number?Number(number[0]):accent?toneMarks.indexOf(accent)+1:null;
  const key=raw.replace(/[\u0300\u0301\u0304\u030c]/g,'').replace(/[0-5]$/,'').trim().normalize('NFC').replace(/^([jqxy])ü/,'$1u');
  return {key,tone:requestedTone};
}
function parseQuery(input){
  if(input===parsedQueryInput&&parsedQueryResult)return parsedQueryResult;
  parsedQueryInput=input;parsedQueryResult=Object.freeze(normalizeQuery(input));
  return parsedQueryResult;
}
// Static syllables and historical input must not evict the active search cache.
const norm=s=>normalizeQuery(s).key;
// A bare syllable starts at tone 1. Only explicit search notation overrides it.
function queryToneForResult(input,syllable){
  const q=parseQuery(input);
  if(q.tone===null||(q.key&&!norm(syllable).includes(q.key)))return 1;
  return q.tone===0||q.tone===5?null:q.tone;
}
// Saved-only mode may play only the saved tones, also respecting an explicit search tone.
function allowedTones(syllable){
  return favoritesOnly?savedTonesFor(syllable,favorites,parseQuery($('query').value).tone):tones;
}
function playSyllable(syllable){
  if(!practiceOrder.includes(syllable))return false;
  const requested=queryToneForResult($('query').value,syllable);
  if(requested===null){neutralNotice();return false;}
  const available=allowedTones(syllable);
  const preferred=favoritesOnly&&syllable===selected&&available.includes(tone)&&parseQuery($('query').value).tone===null?tone:requested;
  const nextTone=available.includes(preferred)?preferred:available[0];
  if(!nextTone)return false;
  play([[syllable,nextTone]]);
  return true;
}
// Build the full matrix once; search changes classes, not table markup.
const normalized = new Map(data.map(r=>[r[2],norm(r[2])]));
const lookup = new Map(data.map(r=>[r[0]+'|'+r[1],r[2]]));
function buildChart(){
  const usedInitials=new Set(data.map(r=>r[0])),usedFinals=new Set(data.map(r=>r[1]));
  const cs=initials.filter(i=>usedInitials.has(i)),fs=finals.filter(f=>usedFinals.has(f));
  let out='<thead><tr><th scope="col">Vận mẫu ↓<br>Thanh mẫu →</th>'+cs.map(i=>'<th scope="col">'+i+'</th>').join('')+'</tr></thead><tbody>';
  for(const f of fs){
    out+='<tr'+(['a','i','o','u','ü'].includes(f)?' class="section-start"':'')+'><th scope="row">'+(f==='-i'?'i<small>đặc biệt</small>':f)+'</th>';
    for(const i of cs){
      const s=lookup.get(i+'|'+f);
      out+=s?'<td data-cell="'+s+'"><button type="button" class="syllable" data-s="'+s+'" aria-pressed="false" aria-label="Nghe '+s+'" title="Nghe '+s+'">'+s+'</button><span class="print-syllable">'+s+'</span></td>':'<td class="blank"></td>';
    }
    out+='</tr>';
  }
  $('chart').innerHTML=out+'</tbody>';
  return Array.from($('chart').querySelectorAll('[data-cell]'),cell=>({cell,button:cell.querySelector('button'),key:normalized.get(cell.dataset.cell)}));
}
const cells=buildChart();
const cellByKey=new Map(cells.map(c=>[c.key,c]));
const viewSelect=$('viewSelect');
const toneGrid=$('toneGrid');
let previousSelection=null,previousListKey=null,renderedSyllable=null,renderedListKey=null,listSearchTarget=null;
const listButtons=new Map();
const compactScreen = window.matchMedia('(max-width:760px), (max-width:1000px) and (pointer:coarse)');
// Start with the complete matrix on every device; view changes are explicit.
let view = 'matrix', manualView = false, normalView=view;
let initialFilter='';
const VIEW_PREF_KEY='pvt-pinyin-view-v1';
// Keep ordinary navigation preferences independent from synchronized study data.
function sanitizeViewPreference(raw,groups,valid=byS,saved=favorites){
  const mode=['matrix','list','favorites'].includes(raw?.view)?raw.view:'matrix';
  const initialFilter=mode==='list'&&typeof raw?.initialFilter==='string'&&groups.has(raw.initialFilter)?raw.initialFilter:'';
  const query=typeof raw?.query==='string'&&raw.query.length<=4096?raw.query:'',q=normalizeQuery(query);
  const tone=[1,2,3,4].includes(raw?.tone)?raw.tone:1;
  const scroll=n=>typeof n==='number'&&Number.isFinite(n)&&n>=0?n:0;
  return validateFocusSelection({view:mode,normalView:mode==='favorites'?(raw?.normalView==='list'?'list':'matrix'):mode,
    initialFilter,manualView:raw?.manualView===true,selected:raw?.selected??null,tone,query,
    scrollTop:scroll(raw?.scrollTop),scrollLeft:scroll(raw?.scrollLeft)},valid,saved,q);
}
function readViewPreference(groups){
  try{return sanitizeViewPreference(JSON.parse(localStorage.getItem(VIEW_PREF_KEY)),groups)}
  catch(_){return sanitizeViewPreference(null,groups)}
}
function writeViewPreference(raw){
  try{
    if(localStorage.getItem(VIEW_PREF_KEY)!==raw)localStorage.setItem(VIEW_PREF_KEY,raw);
    return true;
  }catch(_){return false}
}
function rememberViewPreference(generation,explicit=false){
  // A concurrently restored workspace wins over a stale navigation gesture.
  if(generation!==activeRestoreId||restoringBackup||backupBusy||quiz||!focusInitialized)return;
  const focus=captureLearningFocus(),signature=JSON.stringify(focus);
  if(!explicit&&signature===focusSignature)return;
  if(activeRestoreId)savePreferences({focus,signature});
  else if(writeViewPreference(signature))focusSignature=signature;
}
function requestStudyView(next){
  if(!['matrix','list','favorites'].includes(next))return;
  const generation=activeRestoreId;
  setView(next,true);
  rememberViewPreference(generation,true);
  scheduleWorkspaceSave();
}
function requestStudyGroup(next){
  if(view!=='list'||favoritesOnly||(next&&!allInitialGroups.has(next)))return;
  const generation=activeRestoreId;
  changeInitialFilter(next);
  rememberViewPreference(generation,true);
  scheduleWorkspaceSave();
}
let lastQuery = null, lastInput = null, foundRows = data, practiceOrder = [];
let practiceKeys=[],practiceItemByKey=new Map();

let searchTarget=null;
function findSearchTarget(q){
  if(!q)return null;
  const exact=cellByKey.get(q);
  if(exact&&!exact.button.disabled)return exact;
  return cells.find(c=>!c.button.disabled&&c.key.startsWith(q))||cells.find(c=>!c.button.disabled&&c.key.includes(q))||null;
}
function jumpToMatch(focus=false){
  const target=view==='matrix'?findSearchTarget(lastQuery):null;
  if(searchTarget!==target){
    if(searchTarget)searchTarget.cell.classList.toggle('search-target',false);
    searchTarget=target;
    if(target)target.cell.classList.toggle('search-target',true);
  }
  if(!target||$('chart').hidden)return null;
  // Keep typing focus while filtering. Transfer focus only on explicit Enter.
  if(focus)target.button.focus({preventScroll:true});
  scrollMatrixTo(target);
  return target;
}
function scrollMatrixTo(target){
  // Scroll only the matrix viewport, accounting for sticky headers on both axes.
  const scroller=$('scroller'),rect=scroller.getBoundingClientRect();
  const cell=target.cell.getBoundingClientRect();
  const headerHeight=$('chart').tHead?.getBoundingClientRect().height||0;
  const headerWidth=target.cell.parentElement.querySelector('th')?.getBoundingClientRect().width||0;
  // Read geometry for both axes before writing either scroll position.
  const {scrollLeft,scrollTop,clientWidth,clientHeight,clientLeft,clientTop,scrollWidth,scrollHeight}=scroller;
  const width=Math.max(1,clientWidth-headerWidth);
  const height=Math.max(1,clientHeight-headerHeight);
  const left=scrollLeft+cell.left-rect.left-clientLeft-headerWidth-(width-cell.width)/2;
  const top=scrollTop+cell.top-rect.top-clientTop-headerHeight-(height-cell.height)/2;
  const nextLeft=Math.max(0,Math.min(left,scrollWidth-clientWidth));
  const nextTop=Math.max(0,Math.min(top,scrollHeight-clientHeight));
  if(Math.abs(nextLeft-scrollLeft)>=0.5)scroller.scrollLeft=nextLeft;
  if(Math.abs(nextTop-scrollTop)>=0.5)scroller.scrollTop=nextTop;
}

function scrollListTo(target,offset=0){
  const scroller=$('scroller'),{scrollTop,clientTop,scrollHeight,clientHeight}=scroller;
  const top=scrollTop+target.getBoundingClientRect().top-scroller.getBoundingClientRect().top-clientTop-offset;
  const next=Math.max(0,Math.min(top,scrollHeight-clientHeight));
  if(Math.abs(next-scrollTop)>=0.5)scroller.scrollTop=next;
}
function jumpListMatch(focus=false){
  const target=view==='list'&&lastQuery?findSearchTarget(lastQuery):null;
  const button=target?findListButton(target.cell.dataset.cell):null;
  if(listSearchTarget!==button){
    listSearchTarget?.classList.remove('search-target');
    listSearchTarget=button;
    button?.classList.add('search-target');
  }
  if(!button)return null;
  if(focus)button.focus({preventScroll:true});
  const header=button.closest('.syllable-group').querySelector('.group-title');
  scrollListTo(button,header.getBoundingClientRect().height+6);
  return button;
}

// Group once for navigation and rendering.
function groupRows(rows){
  const groups=new Map();
  for(const r of rows){
    if(!groups.has(r[0]))groups.set(r[0],[]);
    groups.get(r[0]).push(r[2]);
  }
  return groups;
}
const allInitialGroups=groupRows(data);
const allInitialChoices=initials.filter(i=>allInitialGroups.has(i));
// A list entry has its own identity in saved-only mode, even when two tones share a syllable.
function buildPracticeItems(order,only,saved,requested=null){
  return order.flatMap(syllable=>only
    ?savedTonesFor(syllable,saved,requested).map(t=>({syllable,tone:t,key:favoriteKey(syllable,t),label:mark(syllable,t)}))
    :[{syllable,tone:null,key:syllable,label:syllable}]);
}
// The matrix uses the shared syllable order, not list-entry objects.
function buildViewItems(mode,available,groups,only,saved,requested){
  const groupItems=new Map(),keys=[],byKey=new Map();
  if(mode!=='list')return {groupItems,keys,byKey};
  for(const initial of available){
    const items=buildPracticeItems(groups.get(initial),only,saved,requested);
    groupItems.set(initial,items);
    for(const item of items){keys.push(item.key);byKey.set(item.key,item)}
  }
  return {groupItems,keys,byKey};
}
function currentItemKey(){
  return selected===null?null:favoritesOnly?favoriteKey(selected,tone):selected;
}
function findListButton(syllable){
  if(!favoritesOnly)return listButtons.get(syllable);
  const available=allowedTones(syllable);
  const t=syllable===selected&&available.includes(tone)?tone:available[0];
  return t?listButtons.get(favoriteKey(syllable,t)):null;
}
function syncListSelection(){
  const candidate=currentItemKey(),key=practiceItemByKey.has(candidate)?candidate:null;
  if(previousListKey===key)return;
  const old=listButtons.get(previousListKey),current=listButtons.get(key);
  if(old){old.classList.remove('selected');old.setAttribute('aria-pressed','false')}
  if(current){current.classList.add('selected');current.setAttribute('aria-pressed','true')}
  previousListKey=key;
}
function playPracticeItem(item){
  if(!item)return false;
  if(item.tone===null)return playSyllable(item.syllable);
  if(!practiceOrder.includes(item.syllable)||!allowedTones(item.syllable).includes(item.tone))return false;
  play([[item.syllable,item.tone]]);
  return true;
}
function revealSyllable(s){
  if(view==='matrix'){
    const target=cellByKey.get(normalized.get(s));
    if(target&&!$('chart').hidden)scrollMatrixTo(target);
  }else{
    const button=findListButton(s);
    if(button){
      const header=button.closest('.syllable-group').querySelector('.group-title');
      scrollListTo(button,header.getBoundingClientRect().height+6);
    }
  }
}
// A query or saved-only filter defines the scope; otherwise use the selected initial.
// Fisher-Yates: shuffle a copy, keeping each syllable-tone pair exactly once.
function shuffledSequence(sequence,random=Math.random){
  const result=sequence.slice();
  for(let i=result.length-1;i>0;i--){
    const j=Math.floor(random()*(i+1));
    [result[i],result[j]]=[result[j],result[i]];
  }
  return result;
}
function buildGroupSequence(order,rowsByS,current,query,saved=null){
  const {key,tone:requested}=parseQuery(query);
  if(requested===0||requested===5)return [];
  const initial=rowsByS.get(current)?.[0];
  const scope=key||requested!==null||saved?order:order.filter(s=>rowsByS.get(s)?.[0]===initial);
  const chosenTones=requested!==null?[requested]:tones;
  return scope.flatMap(s=>(saved?savedTonesFor(s,saved,requested):chosenTones).map(t=>[s,t]));
}
function buildPlaybackSequence(mode,order,rowsByS,current,currentTone,query,saved=null,shuffle=false){
  if(!order.includes(current))return [];
  if(mode==='group'){
    const seq=buildGroupSequence(order,rowsByS,current,query,saved);
    return shuffle?shuffledSequence(seq):seq;
  }
  const permitted=saved?savedTonesFor(current,saved,parseQuery(query).tone):tones;
  if(mode==='all')return permitted.map(t=>[current,t]);
  if(mode==='single'&&permitted.includes(currentTone))return [[current,currentTone]];
  return [];
}
function updatePracticeControls(){
  const active=session&&session.kind!=='quiz',available=practiceOrder.includes(selected);
  const scope=$('playScope');
  const {key,tone:requested}=parseQuery($('query').value);
  const allLabel=favoritesOnly?'Thanh đã lưu':'Bốn thanh';
  const groupLabel=favoritesOnly?'Ôn âm khó':key||requested!==null?'Luyện kết quả':'Luyện nhóm';
  if(scope.options[1].textContent!==allLabel)scope.options[1].textContent=allLabel;
  if(scope.options[2].textContent!==groupLabel)scope.options[2].textContent=groupLabel;
  const mode=active?session.kind:preferredPlayScope;
  if(scope.value!==mode)scope.value=mode;
  const scopeDisabled=Boolean(active&&session.state==='playing')||!available;
  if(scope.disabled!==scopeDisabled)scope.disabled=scopeDisabled;
  const orderMode=$('practiceOrderMode'),orderDisabled=backupBusy||session?.kind==='group';
  if(orderMode.disabled!==orderDisabled)orderMode.disabled=orderDisabled;
}

// A saved item is a syllable-tone pair, never an entire syllable.
function matchesScope(syllable,key,only,saved,requested=null){
  return (!key||normalized.get(syllable).includes(key))&&(!only||savedTonesFor(syllable,saved,requested).length>0);
}
function filterPracticeRows(rows,key,only,saved,requested,initial=''){
  return rows.filter(r=>(only||!initial||r[0]===initial)&&matchesScope(r[2],key,only,saved,requested));
}
let favoriteAnimation=null;
function stopFavoriteAnimation(){
  if(favoriteAnimation){favoriteAnimation.cancel();favoriteAnimation=null}
}
function updateFavoriteControls(){
  const available=practiceOrder.includes(selected)&&allowedTones(selected).includes(tone),key=available?favoriteKey(selected,tone):'',marked=available&&favorites.has(key),toggle=$('favoriteToggle');
  if(toggle.dataset.favoriteKey!==key){
    stopFavoriteAnimation();
    toggle.dataset.favoriteKey=key;
  }
  if(toggle.disabled!==!available)toggle.disabled=!available;
  const pressed=String(marked);
  if(toggle.getAttribute('aria-pressed')!==pressed)toggle.setAttribute('aria-pressed',pressed);
  const label=available?(marked?'Bỏ đánh dấu âm khó: ':'Đánh dấu âm khó: ')+mark(selected,tone)+' (thanh '+tone+')':'Đánh dấu âm khó';
  if(toggle.getAttribute('aria-label')!==label)toggle.setAttribute('aria-label',label);
  if(toggle.title!==label)toggle.title=label;
  const countLabel='Âm khó ('+favorites.size+')';
  if(viewSelect.options[2].textContent!==countLabel)viewSelect.options[2].textContent=countLabel;
  const favoriteTab=$('workspaceFavoriteTab');
  if(favoriteTab&&favoriteTab.textContent!==countLabel)favoriteTab.textContent=countLabel;
}
function toggleFavorite(){
  if(!practiceOrder.includes(selected)||!allowedTones(selected).includes(tone))return;
  // Capture the user's visible star state before merging another tab's edits.
  const key=favoriteKey(selected,tone),display=mark(selected,tone),wasSaved=favorites.has(key);
  const desired=!wasSaved,generation=activeRestoreId;
  syncStoredFavorites();
  if(generation!==activeRestoreId){status('Dữ liệu vừa được phục hồi từ tab khác. Hãy chọn lại âm khó.',false,false,'warning');return}
  if(favoritesOnly&&!allowedTones(selected).includes(tone)){
    refreshFavoriteDisplay();
    status('Danh sách âm khó đã được cập nhật từ tab khác.');
    return;
  }
  // Apply an explicit add/remove, not a second toggle of the newly synced state.
  if(desired)favorites.add(key);else favorites.delete(key);
  pendingFavorites.set(key,desired);
  const saved=savePreferences();
  if(generation!==activeRestoreId){status('Dữ liệu vừa được phục hồi từ tab khác. Hãy chọn lại âm khó.',false,false,'warning');return}
  if(favoritesOnly)render(true);
  else updateFavoriteControls();
  if(!saved)status('Thay đổi chỉ lưu trong phiên này. Hãy sao lưu trước khi đóng trang.',true);
  // Saving is an explicit user action, even during automatic pronunciation.
  else status(desired?'Đã đánh dấu '+display+' để ôn lại.':'Đã bỏ đánh dấu '+display+'.',false,false,'success');
}
function refreshFavoriteDisplay(){
  if(favoritesOnly){
    const scroller=$('scroller'),top=scroller.scrollTop,left=scroller.scrollLeft,before=selected,previousTone=tone;
    const unchanged=JSON.stringify(captureLearningFocus())===focusSignature;
    renderStoredFocus();
    if(before===selected&&previousTone===tone){scroller.scrollTop=top;scroller.scrollLeft=left}
    // The visible selection can change if a different tab removed this star.
    // Keep pending local scroll/selection changes eligible for a later retry.
    if(unchanged)focusSignature=JSON.stringify(captureLearningFocus());
  }else updateFavoriteControls();
}
// The filter choices come from the complete chart, not the already filtered results.
function updateGroupJump(jump,view,saved,available,groups,current='',matchingGroups=groups){
  const active=view==='list'&&!saved;
  if(jump.hidden===active)jump.hidden=!active;
  const disabled=!active||available.length===0;
  if(jump.disabled!==disabled)jump.disabled=disabled;
  // Keep options intact across view switches; the inactive tab is a button.
  const choices=['',...available];
  const label=i=>i?(i==='∅'?'Không thanh mẫu':i)+' ('+(matchingGroups.get(i)?.length||0)+')':'Tất cả thanh mẫu';
  const oldChoices=Array.from(jump.options,o=>o.value);
  if(oldChoices.length!==choices.length||choices.some((i,n)=>i!==oldChoices[n])){
    jump.replaceChildren(...choices.map(i=>new Option(label(i),i)));
  }else{
    for(const option of jump.options){const text=label(option.value);if(option.text!==text)option.text=text}
  }
  const value=active&&available.includes(current)?current:'';
  if(jump.value!==value)jump.value=value;
  const filtered=active&&Boolean(value);
  if(jump.dataset.filtered!==String(filtered))jump.dataset.filtered=String(filtered);
  return filtered?value+' ('+(matchingGroups.get(value)?.length||0)+')':'';
}
// Exactly one keyboard/touch target occupies the List tab at a time.
function updateListNavigation(opener,jump,view,saved,available,groups,current,matchingGroups,focused){
  const active=view==='list'&&!saved;
  const caption=updateGroupJump(jump,view,saved,available,groups,current,matchingGroups);
  if(opener.hidden!==active)opener.hidden=active;
  if(opener.disabled!==active)opener.disabled=active;
  if(active&&focused===opener&&!jump.disabled)jump.focus({preventScroll:true});
  else if(!active&&focused===jump)opener.focus({preventScroll:true});
  return caption;
}
function updateListContent(list,available,groupItems){
  const key=view==='list'?JSON.stringify([favoritesOnly,practiceKeys]):null;
  if(renderedListKey===key){
    if(view==='list')syncListSelection();
    return false;
  }
  // Preserve keyboard focus across an actual list rebuild, never steal it from search or controls.
  const focused=document.activeElement,focusedKey=list.contains(focused)?focused.dataset?.key:null;
  renderedListKey=key;
  listSearchTarget=null;listButtons.clear();previousListKey=null;
  if(view!=='list'){
    list.innerHTML='';
    if(focusedKey)$('workspaceMatrixTab').focus({preventScroll:true});
    return true;
  }
  const titleOf=i=>i==='∅'?'Không thanh mẫu':i;
  const current=currentItemKey();
  list.innerHTML=available.map(i=>{
    const title=titleOf(i);
    return '<section class="syllable-group" data-initial="'+i+'"><h2 class="group-title" tabindex="-1">'+title+'</h2><div class="group-grid">'+groupItems.get(i).map(item=>{
      const active=item.key===current;
      return '<button type="button" class="mobile-syllable'+(active?' selected':'')+'" data-cell="'+item.syllable+'" data-s="'+item.syllable+'" data-key="'+item.key+'"'+(item.tone===null?'':' data-saved-tone="'+item.tone+'"')+' aria-pressed="'+active+'" aria-label="Nghe '+item.label+'">'+item.label+'</button>';
    }).join('')+'</div></section>';
  }).join('');
  for(const b of list.querySelectorAll('button[data-s]'))listButtons.set(b.dataset.key,b);
  syncListSelection();
  if(focusedKey){
    const target=listButtons.get(focusedKey)||listButtons.get(current)||listButtons.values().next().value||$(favoritesOnly?'workspaceFavoriteTab':'query');
    target.focus({preventScroll:true});
  }
  return true;
}
function updateView(){
  const groups=groupRows(foundRows);
  const available=initials.filter(i=>groups.has(i));
  practiceOrder=available.flatMap(i=>groups.get(i));
  const requested=parseQuery($('query').value).tone;
  const {groupItems,keys,byKey}=buildViewItems(view,available,groups,favoritesOnly,favorites,requested);
  practiceKeys=keys;
  practiceItemByKey=byKey;
  // Render/detail and transport own their respective controls; no duplicate updates here.
  const viewValue=favoritesOnly?'favorites':view;
  if(viewSelect.value!==viewValue)viewSelect.value=viewValue;
  for(const [id,value] of [['workspaceMatrixTab','matrix'],['workspaceFavoriteTab','favorites']]){
    const node=$(id),pressed=String(viewSelect.value===value);
    if(node.getAttribute('aria-pressed')!==pressed)node.setAttribute('aria-pressed',pressed);
  }
  const listTab=$('workspaceListTab'),active=String(viewSelect.value==='list');
  if(listTab.dataset.active!==active)listTab.dataset.active=active;
  const quizOpen=$('quizOpen'),quizDisabled=!practiceOrder.some(s=>tones.some(t=>!missingHuman.has(s.replace(/ü/g,'v')+t)));
  if(quizOpen.disabled!==quizDisabled)quizOpen.disabled=quizDisabled;
  const chart=$('chart'),list=$('mobileMatches'),empty=$('empty'),noResults=foundRows.length===0;
  const chartHidden=view!=='matrix'||noResults,listHidden=view!=='list'||noResults;
  if(chart.hidden!==chartHidden)chart.hidden=chartHidden;
  if(list.hidden!==listHidden)list.hidden=listHidden;
  if(noResults){
    const message=favoritesOnly?(requested===0||requested===5?'Bảng hiện chỉ hỗ trợ bốn thanh chính. Hãy tìm thanh 1–4 để ôn âm khó.':favorites.size?'Không có âm khó phù hợp tìm kiếm.':'Chưa đánh dấu âm khó. Chọn âm tiết và bấm ngôi sao để lưu.'):initialFilter?'Không tìm thấy âm tiết trong nhóm đã chọn. Đổi thanh mẫu hoặc xóa tìm kiếm.':'Không tìm thấy âm tiết. Thử ma, ni hoặc lv.';
    if(empty.textContent!==message)empty.textContent=message;
  }
  if(empty.hidden===noResults)empty.hidden=!noResults;
  // The already grouped results are sufficient when no scope narrows them.
  const matchingGroups=!lastQuery?allInitialGroups:!favoritesOnly&&!initialFilter?groups:
    groupRows(filterPracticeRows(data,lastQuery,false,favorites,requested));
  const groupCaption=updateListNavigation($('workspaceListOpen'),$('groupJump'),view,favoritesOnly,allInitialChoices,allInitialGroups,initialFilter,matchingGroups,document.activeElement);
  const caption=$('workspaceListGroup');
  if(caption.textContent!==groupCaption)caption.textContent=groupCaption;
  if(caption.hidden!==!groupCaption)caption.hidden=!groupCaption;
  const rebuilt=updateListContent(list,available,groupItems);
  // Keep the existing list nodes and scroll position when the visible keys do not change.
  let resetScroll=false;
  if(view==='list'){
    jumpToMatch();
    resetScroll=!jumpListMatch()&&rebuilt;
  }else resetScroll=!jumpToMatch();
  if(resetScroll){
    const scroller=$('scroller'),{scrollTop,scrollLeft}=scroller;
    if(scrollTop!==0)scroller.scrollTop=0;
    if(scrollLeft!==0)scroller.scrollLeft=0;
  }
}
function setView(next,explicit=false){
  if(!['matrix','list','favorites'].includes(next))return;
  // Reconcile a full restore before committing any navigation, including List.
  const generation=activeRestoreId,changedFavorites=syncStoredFavorites();
  if(generation!==activeRestoreId){status('Dữ liệu vừa được phục hồi từ tab khác. Hãy chọn lại chế độ học.',false,false,'warning');return}
  const saved=next==='favorites',scopeChanged=saved!==favoritesOnly;
  if(explicit&&!saved)manualView=true;
  if((!scopeChanged&&view===next)||(saved&&favoritesOnly)){
    if(changedFavorites)refreshFavoriteDisplay();
    return;
  }
  const resetInitial=Boolean(initialFilter);
  if(scopeChanged||resetInitial)clearStudyNotice();
  initialFilter='';
  if(scopeChanged){
    if(session&&session.kind!=='quiz')cancel();
    if(saved){
      normalView=view;
      favoritesOnly=true;view='list';
      $('query').value='';
    }else{
      favoritesOnly=false;view=next;normalView=next;
    }
    render(true);
    if(selected!==null)status(saved?'Đang hiển thị các âm khó đã đánh dấu.':'Đã trở về toàn bộ âm tiết.');
    return;
  }
  view=next;normalView=next;
  if(resetInitial){
    if(session&&session.kind!=='quiz')cancel();
    render(true);
  }else{
    updateView();
    if(changedFavorites)refreshFavoriteDisplay();
    if(practiceOrder.includes(selected))revealSyllable(selected);
  }
}
function changeInitialFilter(next){
  if(next&&!allInitialGroups.has(next))return;
  const generation=activeRestoreId,changedFavorites=syncStoredFavorites();
  if(generation!==activeRestoreId){status('Dữ liệu vừa được phục hồi từ tab khác. Hãy chọn lại thanh mẫu.',false,false,'warning');return}
  const modeChanged=view!=='list'||favoritesOnly;
  const scopeChanged=favoritesOnly||next!==initialFilter;
  manualView=true;
  if(!modeChanged&&!scopeChanged){
    if(changedFavorites)refreshFavoriteDisplay();
    return;
  }
  // Commit the destination view and scope before rendering. Do not briefly render
  // every syllable or select a different saved item while entering a group.
  if(scopeChanged&&session&&session.kind!=='quiz')cancel();
  favoritesOnly=false;view='list';normalView='list';initialFilter=next;
  if(next&&selected!==null&&byS.get(selected)?.[0]!==next){selected=null;tone=1}
  if(scopeChanged){clearStudyNotice();}
  render(true);
}

function chooseVisibleSelection(current,visible,preferred,preferExact=false){
  if(current===null||!visible.length)return null;
  if(preferExact&&visible.includes(preferred))return preferred;
  if(visible.includes(current))return current;
  return visible.includes(preferred)?preferred:(visible[0]??current);
}
// Revalidate only the unprocessed part of a saved-only queue.
function remainingQueueAllowed(s,visible,allowed){
  if(!s||s.kind==='quiz')return true;
  const permitted=new Map();
  for(let i=s.completed+s.failed;i<s.sequence.length;i++){
    const [sy,t]=s.sequence[i];
    if(!visible.has(sy))return false;
    if(!permitted.has(sy))permitted.set(sy,allowed(sy));
    if(!permitted.get(sy).includes(t))return false;
  }
  return true;
}
function render(force=false){
  const value=$('query').value,current=parseQuery(value),{key:q,tone:requested}=current;
  const clearQuery=$('clearQuery'),hideClear=value.length===0;
  if(clearQuery.hidden!==hideClear)clearQuery.hidden=hideClear;
  const previous=lastInput===value?current:normalizeQuery(lastInput||''),previousTone=previous.tone,wasFiltering=Boolean(lastQuery);
  // Equivalent spelling/spacing (ma3, mǎ, MA 3) must not interrupt playback.
  const inputChanged=lastInput===null||q!==previous.key||requested!==previousTone;
  lastInput=value;
  if(force!==true&&!inputChanged)return;
  let playbackStopped=false;
  if(inputChanged){
    clearStudyNotice();
    if(session&&session.kind!=='quiz'){cancel();playbackStopped=true;status('Đã dừng phát vì thay đổi tìm kiếm.')}
  }
  lastQuery=q;
  foundRows=filterPracticeRows(data,q,favoritesOnly,favorites,requested,view==='list'&&!favoritesOnly?initialFilter:'');
  const visible=foundRows.map(r=>r[2]),included=new Set(visible);
  for(const {cell,button} of cells){
    const hit=included.has(cell.dataset.cell);
    // Saved-only filtering dims excluded cells but never highlights all saved cells.
    const highlight=Boolean(q)&&hit;
    if(cell.classList.contains('hit')!==highlight)cell.classList.toggle('hit',highlight);
    if(cell.classList.contains('dim')===hit)cell.classList.toggle('dim',!hit);
    if(button.disabled===hit)button.disabled=!hit;
  }
  if(session&&session.kind!=='quiz'&&(!included.has(selected)||!allowedTones(selected).includes(tone)
    ||favoritesOnly&&!remainingQueueAllowed(session,included,allowedTones))){
    cancel();playbackStopped=true;status('Đã dừng phát vì thay đổi phạm vi ôn tập.');
  }
  const target=findSearchTarget(q);
  const next=chooseVisibleSelection(selected,visible,target?.cell.dataset.cell,inputChanged&&target?.key===q);
  const changed=next!==selected;
  if(changed){selected=next;tone=selected===null?1:queryToneForResult(value,selected)??1}
  else if(selected!==null&&inputChanged&&requested>=1&&requested<=4)tone=requested;
  else if(selected!==null&&inputChanged&&requested===null&&previousTone!==null&&!favoritesOnly)tone=1;
  if(favoritesOnly&&selected!==null){
    const available=allowedTones(selected);
    if(!available.includes(tone))tone=available[0];
  }
  updateView();updateDetail();updatePlaybackButtons();
  if(changed&&selected===null&&!playbackStopped)clearStudyNotice();
  if((force===true||changed||wasFiltering&&!q)&&practiceOrder.includes(selected))revealSyllable(selected);
}

// A short, user-initiated pulse; never animate automatic playback or change the layout.
let learningFeedback=null;
function stopLearningFeedback(){
  const old=learningFeedback;
  learningFeedback=null;
  if(old)for(const animation of old.animations)animation.cancel();
}
function animateLearningFeedback(button,kind){
  stopLearningFeedback();
  if(!button||!button.isConnected||button.disabled||button.getAttribute('aria-pressed')!=='true'||typeof button.animate!=='function'
    ||learningMotion.matches)return;
  const palette=getComputedStyle(button),edge=palette.getPropertyValue('--learning-edge').trim(),
    activeEdge=palette.getPropertyValue('--learning-edge-active').trim(),ink=palette.getPropertyValue('--learning-ink').trim();
  const width=kind==='tone'?1:2;
  const shadow=(outline,blur,shade)=>'inset 0 0 0 '+width+'px '+outline+', inset 0 0 '+blur+'px '+shade;
  // Brief inner contrast flash, without a traveling ring, scaling or a layout change.
  const animation=button.animate([
    {boxShadow:shadow(edge,0,'transparent')},
    {boxShadow:shadow(activeEdge,10,ink+'32'),offset:.25},
    {boxShadow:shadow(edge,0,'transparent')}
  ],{duration:220,easing:'ease-out'});
  animation.id='pvt-learning-feedback';
  const effect={syllable:selected,tone,animations:[animation]};
  learningFeedback=effect;
  animation.onfinish=()=>{if(learningFeedback===effect)learningFeedback=null};
}
function updateDetail(){
  if(learningFeedback&&(learningFeedback.syllable!==selected||learningFeedback.tone!==tone))stopLearningFeedback();
  const r=byS.get(selected);
  const available=practiceOrder.includes(selected);
  const player=$('player');
  if(player.hidden!==!available)player.hidden=!available;
  if(document.body.classList.contains('has-selection')!==available)document.body.classList.toggle('has-selection',available);
  const large=$('large'),decomp=$('decomp');
  const label=available?mark(selected,tone):'',description=available?(r[0]==='∅'?'Không thanh mẫu':r[0])+' + '+(r[1]==='-i'?'i đặc biệt':r[1]):'';
  if(large.textContent!==label)large.textContent=label;
  if(decomp.textContent!==description)decomp.textContent=description;
  // Keep the four native controls alive while switching syllables, including
  // automatic group playback. Update their labels instead of rebuilding DOM.
  const toneLabels=available?selected:null;
  if(renderedSyllable!==toneLabels){
    if(!available)toneGrid.innerHTML='';
    else{
      if(renderedSyllable===null)toneGrid.innerHTML=tones.map(t=>'<button type="button" data-tone="'+t+'"><span class="tone-playback-icon" aria-hidden="true"></span><strong></strong></button>').join('');
      const units=Math.max(1.6,selected.length*.70+.4).toFixed(2);
      for(const b of toneGrid.querySelectorAll('button[data-tone]')){
        const t=Number(b.dataset.tone),s=mark(selected,t);
        if(b.style.getPropertyValue('--tone-label-units')!==units)b.style.setProperty('--tone-label-units',units);
        b.querySelector('strong').textContent=s;
        b.setAttribute('aria-label','Nghe '+s+' (thanh '+t+')');
      }
    }
    renderedSyllable=toneLabels;
  }
  const permitted=available?allowedTones(selected):[];
  toneGrid.querySelectorAll('button[data-tone]').forEach(b=>{
    const t=Number(b.dataset.tone),enabled=permitted.includes(t),active=enabled&&t===tone,pressed=String(active);
    if(b.disabled===enabled)b.disabled=!enabled;
    if(b.classList.contains('active')!==active)b.classList.toggle('active',active);
    if(b.getAttribute('aria-pressed')!==pressed)b.setAttribute('aria-pressed',pressed);
  });
  const matrixSelection=available?selected:null;
  if(previousSelection!==matrixSelection){
    if(previousSelection){const old=cellByKey.get(normalized.get(previousSelection));old?.cell.classList.toggle('selected',false);old?.button.setAttribute('aria-pressed','false')}
    const current=matrixSelection?cellByKey.get(normalized.get(matrixSelection)):null;
    current?.cell.classList.toggle('selected',true);current?.button.setAttribute('aria-pressed','true');
    previousSelection=matrixSelection;
    if(matrixSelection&&!restoringBackup){lastStudied=matrixSelection;savePreferences()}
  }
  syncListSelection();
  updateFavoriteControls();
  scheduleWorkspaceSave();
}
// Keep routine playback feedback in the existing player controls, not a visible text row.
function status(s,err=false,quiet=false,level='info'){
  if(session?.kind==='quiz'){quizAudioMessage(s,err,level==='success');return}
  const prefix=session?.kind==='group'?'Luyện '+session.position+'/'+session.total+' · ':'';
  const node=$('status'),warning=!err&&level==='warning',success=!err&&!warning&&level==='success';
  if(!s){clearStudyNotice();return}
  // Low-priority confirmations yield to visible notices. Warnings and errors
  // always surface; only routine informational audio diagnostics stay hidden.
  if(quiet&&!err&&!warning&&!node.hidden&&node.textContent)return;
  const hidden=quiet&&!err&&!warning&&!success,message=prefix+s;
  if(node.hidden===hidden&&node.textContent===message
    &&node.classList.contains('error')===err
    &&node.classList.contains('warning')===warning
    &&node.classList.contains('success')===success)return;
  cancelStudyNoticeTimer();
  node.classList.toggle('error',err);
  node.classList.toggle('warning',warning);
  node.classList.toggle('success',success);
  node.hidden=hidden;
  if(node.textContent!==message)node.textContent=message;
  // One timer for brief main-page feedback, not warnings/errors or modal notices.
  if(!hidden&&!err&&!warning){
    const version=studyNoticeVersion;
    studyNoticeTimer=setTimeout(()=>{
      if(version===studyNoticeVersion)clearStudyNotice();
    },success?5000:8000);
  }
}
let studyNoticeTimer=null,studyNoticeVersion=0;
function cancelStudyNoticeTimer(){
  if(studyNoticeTimer!==null){clearTimeout(studyNoticeTimer);studyNoticeTimer=null}
  studyNoticeVersion++;
}
function clearStudyNotice(){
  cancelStudyNoticeTimer();
  const node=$('status');
  node.hidden=true;
  if(node.textContent)node.textContent='';
  for(const level of ['error','warning','success'])node.classList.toggle(level,false);
}

const icons={
  play:'<path d="M7 4.5 20 12 7 19.5Z" fill="currentColor"/>',
  pause:'<rect x="6" y="4" width="4.5" height="16" rx="1" fill="currentColor"/><rect x="13.5" y="4" width="4.5" height="16" rx="1" fill="currentColor"/>'
};
function updatePlaybackButtons(){
  const player=$('player'),playback=session?.kind==='quiz'?'idle':session?.state==='paused'?'paused':session?.audible?'playing':session?'loading':'idle';
  if(player.dataset.playback!==playback)player.dataset.playback=playback;
  const progress=$('practiceProgress'),hideProgress=session?.kind!=='group';
  if(progress.hidden!==hideProgress)progress.hidden=hideProgress;
  if(!progress.hidden){
    if(progress.max!==session.total)progress.max=session.total;
    const processed=session.completed+session.failed;
    if(progress.value!==processed)progress.value=processed;
    const detail='Đã xử lý '+processed+'/'+session.total+' lượt; nghe được '+session.completed+', lỗi '+session.failed+'.';
    if(progress.getAttribute('aria-valuetext')!==detail)progress.setAttribute('aria-valuetext',detail);
  }
  updatePracticeControls();
  const active=session&&session.kind!=='quiz',state=active?session.state:'idle';
  const b=$('playControl');
  const disabled=!active&&!practiceOrder.includes(selected);
  if(b.disabled!==disabled)b.disabled=disabled;
  if(b.dataset.state!==state){
    const icon=state==='playing'?'pause':'play';
    const label=state==='playing'?'Tạm dừng':state==='paused'?'Tiếp tục':'Nghe';
    b.dataset.state=state;
    b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+icons[icon]+'</svg><span>'+label+'</span>';
    b.setAttribute('aria-label',label+' phát âm');
  }
}
function live(s){return session===s}
function setAudible(s,audible){
  if(!live(s)||s.audible===audible)return;
  s.audible=audible;
  updatePlaybackButtons();
  if(audible&&s.clipLabel)status(s.clipLabel,false,true);
}
function wake(s){for(const f of s.waiters.splice(0))f()}
async function waitPlaying(s){
  while(live(s)&&s.state==='paused')await new Promise(resolve=>s.waiters.push(resolve));
  return live(s);
}
function cancel(){
  const s=session;
  session=null;
  if(s){s.clip?.cancel();wake(s)}
  updatePlaybackButtons();
}
function pause(){
  const s=session;if(!s||s.state!=='playing')return;
  s.state='paused';s.clip?.pause();updatePlaybackButtons();status('Đã tạm dừng.',false,true);
}
function resume(){
  const s=session;if(!s||s.state!=='paused')return;
  s.state='playing';updatePlaybackButtons();status('Đang phát tiếp: '+mark(selected,tone)+' …',false,true);
  s.clip?.resume();wake(s);
}
function getCtx(activate=false){
  if(!ctx||ctx.state==='closed'){
    const C=window.AudioContext||window.webkitAudioContext;
    if(!C)throw Error('Trình duyệt không hỗ trợ Web Audio');
    ctx=new C();
  }
  // Prime from a user action; decoding and buffer lookup need no resume.
  if(activate&&ctx.state!=='running')ctx.resume().catch(()=>{});
  return ctx;
}
function humanClip(url,s){
  return new Promise(resolve=>{
    if(!live(s))return resolve(false);
    let a;
    try{a=new Audio()}catch(_){return resolve(false)}
    let settled=false,timer=null,attempt=0,deadlineVersion=0;
    const clear=()=>{
      deadlineVersion++;
      if(timer!==null){clearTimeout(timer);timer=null}
    };
    const arm=ms=>{
      clear();
      const version=deadlineVersion;
      timer=setTimeout(()=>{if(!settled&&version===deadlineVersion)done(false)},ms);
    };
    const done=ok=>{
      if(settled)return;settled=true;attempt++;clear();
      a.onended=a.onerror=a.onplaying=a.onwaiting=null;
      setAudible(s,false);
      if(s.clip===control)s.clip=null;
      // Release the media source on success as well as failure/cancellation.
      // Media teardown must never prevent the awaiting queue from settling.
      try{a.pause()}catch(_){}
      try{a.removeAttribute('src')}catch(_){}
      try{a.load()}catch(_){}
      resolve(ok);
    };
    const start=()=>{
      if(settled||!live(s)||s.state!=='playing')return;
      const n=++attempt;setAudible(s,false);arm(4500);
      try{
        Promise.resolve(a.play()).then(()=>{
          if(settled||n!==attempt)return;
          arm(12000);
        }).catch(()=>{if(!settled&&n===attempt)done(false)});
      }catch(_){if(n===attempt)done(false)}
    };
    const control={
      pause(){attempt++;clear();try{a.pause()}catch(_){done(false)}setAudible(s,false)},
      resume:start,
      setRate(rate){try{a.playbackRate=rate}catch(_){done(false)}},
      cancel(){done(false)}
    };
    s.clip=control;
    a.onended=()=>done(true);
    a.onerror=()=>done(false);
    a.onplaying=()=>{if(!settled&&s.state==='playing'&&!a.paused)setAudible(s,true)};
    a.onwaiting=()=>{if(!settled&&s.state==='playing'&&live(s)){setAudible(s,false);status('Đang chờ âm thanh…',false,true)}};
    try{
      a.playbackRate=Number($('speed').value);a.preservesPitch=true;a.src=url;
      start();
    }catch(_){done(false)}
  });
}
// Load machine index and groups only on demand.
const audioLoads=new Map(),decoding=new Map();
const MAX_DECODED_GROUPS=4,MAX_DECODED_BYTES=32*1024*1024;
function loadScript(path,ready){
  if(ready())return Promise.resolve();
  if(!audioLoads.has(path)){
    const task=new Promise((resolve,reject)=>{
      const script=document.createElement('script');
      let timer=null,settled=false;
      const finish=error=>{
        if(settled)return;settled=true;
        if(timer!==null)clearTimeout(timer);
        script.onload=script.onerror=null;
        try{script.remove()}catch(_){}
        if(error)reject(error);else resolve();
      };
      try{
        script.src=path;
        script.onload=()=>{try{finish(ready()?null:new Error('Missing '+path))}catch(error){finish(error)}};
        script.onerror=()=>finish(new Error('Cannot load '+path));
        timer=setTimeout(()=>finish(new Error('Timed out '+path)),12000);
        document.head.appendChild(script);
      }catch(error){finish(error)}
    });
    audioLoads.set(path,task);
    const clear=()=>{if(audioLoads.get(path)===task)audioLoads.delete(path)};
    task.then(clear,clear);
  }
  return audioLoads.get(path);
}
async function getMachine(){
  await loadScript('audio/index.js',()=>Boolean(window.PINYIN_MACHINE));
  return window.PINYIN_MACHINE;
}
function bufferBytes(buffer){return buffer.length*buffer.numberOfChannels*4}
function rememberDecoded(group,buffer){
  const size=bufferBytes(buffer);
  if(!Number.isFinite(size)||size>MAX_DECODED_BYTES)return;
  cached.delete(group);
  cached.set(group,buffer);
  let used=[...cached.values()].reduce((sum,b)=>sum+bufferBytes(b),0);
  while(cached.size>MAX_DECODED_GROUPS||used>MAX_DECODED_BYTES){
    const oldest=cached.keys().next().value;
    used-=bufferBytes(cached.get(oldest));cached.delete(oldest);
  }
}
function decodeWithTimeout(c,bytes){
  let timer;
  return Promise.race([
    Promise.resolve().then(()=>c.decodeAudioData(bytes)),
    new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error('Audio decode timed out')),12000)})
  ]).finally(()=>clearTimeout(timer));
}
function decode(group,groups){
  if(cached.has(group)){
    const buffer=cached.get(group);
    cached.delete(group);cached.set(group,buffer);
    return Promise.resolve(buffer);
  }
  // In-flight work is separate from the LRU; rapid switching cannot evict a pending decode.
  if(decoding.has(group))return decoding.get(group);
  const task=(async()=>{
    await loadScript('audio/'+groups[group]+'.js',()=>Boolean(audioData[group]));
    let bytes;
    try{
      const bin=atob(audioData[group]);
      bytes=new Uint8Array(bin.length);
      for(let i=0;i<bin.length;i++)bytes[i]=bin.charCodeAt(i);
    }finally{
      // Drop the encoded copy even if decoding fails.
      delete audioData[group];
    }
    // Resolve the current context only after loading; the earlier one may
    // have closed while the group script was pending.
    const buffer=await decodeWithTimeout(getCtx(),bytes.buffer);
    rememberDecoded(group,buffer);
    return buffer;
  })();
  decoding.set(group,task);
  const clear=()=>{if(decoding.get(group)===task)decoding.delete(group)};
  task.then(clear,clear);
  return task;
}

async function offlineClip(syllable,t,s){
  const {index,groups}=await getMachine();
  if(!live(s))return false;
  const clip=index[syllable+t];if(!clip)return false;
  const [g,start,len]=clip;
  if(!Number.isFinite(start)||start<0||!Number.isFinite(len)||len<=0)return false;
  const buffer=await decode(g,groups);
  if(!await waitPlaying(s))return false;
  const offset=start+0.025,duration=Math.min(len,buffer.duration-offset);
  if(!Number.isFinite(duration)||duration<=0)return false;
  // A context can close while the audio index or group is loading.
  const c=getCtx();
  return new Promise(resolve=>{
    let remaining=duration,position=offset,node=null,started=0,rate=1,settled=false,attempt=0,watchdog=null,deadlineVersion=0;
    const clearWatchdog=()=>{
      deadlineVersion++;
      if(watchdog!==null){clearTimeout(watchdog);watchdog=null}
    };
    const armWatchdog=ms=>{
      clearWatchdog();
      const version=deadlineVersion;
      watchdog=setTimeout(()=>{if(!settled&&version===deadlineVersion)done(false)},ms);
    };
    // A stalled context or missing onended must not leave a queue stuck.
    const watchPlayback=()=>armWatchdog(Math.ceil(remaining/rate*1000)+5000);
    const dispose=()=>{
      if(!node)return;
      const n=node;node=null;n.onended=null;
      setAudible(s,false);
      try{n.stop()}catch(_){}
      try{n.disconnect()}catch(_){}
    };
    const done=ok=>{
      if(settled)return;settled=true;attempt++;clearWatchdog();dispose();
      if(s.clip===control)s.clip=null;
      resolve(ok);
    };
    const begin=async()=>{
      if(settled||!live(s)||s.state!=='playing')return;
      const id=++attempt;
      // Some mobile browsers leave AudioContext.resume() pending indefinitely.
      armWatchdog(4500);
      try{
        if(c.state!=='running')await c.resume();
        if(settled||id!==attempt||!live(s)||s.state!=='playing')return;
        clearWatchdog();
        if(c.state!=='running')return done(false);
        if(remaining<=0.001)return done(true);
        const n=c.createBufferSource();node=n;rate=Number($('speed').value);
        n.buffer=buffer;n.playbackRate.value=rate;n.connect(c.destination);
        n.onended=()=>{if(node===n)done(true)};
        started=c.currentTime;n.start(0,position,remaining);setAudible(s,true);watchPlayback();
      }catch(_){if(id===attempt)done(false)}
    };
    const advance=()=>{
      const elapsed=Math.min(remaining,Math.max(0,(c.currentTime-started)*rate));
      position+=elapsed;remaining-=elapsed;started=c.currentTime;
    };
    const control={
      pause(){attempt++;clearWatchdog();if(node){advance();dispose()}},
      resume:begin,
      setRate(next){
        if(!node||!Number.isFinite(next)||next<=0)return;
        try{advance();node.playbackRate.value=next;rate=next;watchPlayback()}catch(_){done(false)}
      },
      cancel(){done(false)}
    };
    s.clip=control;
    begin();
  });
}
const sleep=ms=>new Promise(resolve=>setTimeout(resolve,ms));
async function one(syllable,t,s){
  if(!live(s))return false;
  if(s.state==='paused'&&!await waitPlaying(s))return false;
  if(selected!==syllable||tone!==t){
    const changed=selected!==syllable;
    selected=syllable;tone=t;updateDetail();
    // Persisting the selection can discover a restored workspace and cancel us.
    if(!live(s))return false;
    if(s.kind==='group'&&(changed||favoritesOnly)||s.kind==='all'&&favoritesOnly)revealSyllable(syllable);
  }
  if(!live(s))return false;
  const display=mark(syllable,t),key=syllable.replace(/ü/g,'v')+t;
  const human=$('source').value==='human',onlyHuman=humanOnly.has(syllable);let ok=false;
  if((human||onlyHuman)&&!missingHuman.has(key)){
    const prefix=!human&&onlyHuman?'Chưa có giọng máy · ':'';
    s.clipLabel=prefix+'Đang phát giọng người thật: '+display;
    status(prefix+'Đang chuẩn bị giọng người thật: '+display+' …',false,true);
    try{ok=await humanClip('human-audio/cmn-'+key+'.mp3',s)}catch(_){ok=false}
    if(!await waitPlaying(s))return false;
    if(ok)status((!human&&onlyHuman?'Chưa có giọng máy · ':'')+'Đã phát giọng người thật: '+display+' · Audio-CMN',false,true);
  }
  if(!await waitPlaying(s))return false;
  if(!ok&&onlyHuman){status('Chưa phát được bản thu của '+display+'. Âm này hiện chỉ có giọng người thật.',true);return false}
  if(!ok){
    const prefix=human?(missingHuman.has(key)?'Chưa có bản thu người thật · ':'Không phát được bản thu người thật · '):'';
    s.clipLabel=prefix+'Đang phát giọng máy: '+display;
    status(prefix+'Đang chuẩn bị giọng máy: '+display,false,true);
    try{ok=await offlineClip(syllable,t,s)}catch(_){ok=false}
    if(!await waitPlaying(s))return false;
    if(ok)status('Đã phát giọng máy: '+display+' · không phải giọng bản ngữ',false,true);
    else status('Không phát được âm thanh. Kiểm tra kết nối tới website hoặc thử Chrome/Edge.',true);
  }
  return ok;
}
// Validate a long queue with one membership index and one allowed-tone lookup per syllable.
function isPlayableSequence(seq,order,allowed){
  if(!seq.length)return false;
  const available=new Set(order),permitted=new Map();
  for(const [sy,t] of seq){
    if(!available.has(sy))return false;
    if(!permitted.has(sy))permitted.set(sy,allowed(sy));
    if(!permitted.get(sy).includes(t))return false;
  }
  return true;
}
async function play(seq,kind='single'){
  const generation=activeRestoreId;
  if(syncStoredFavorites())refreshFavoriteDisplay();
  if(generation!==activeRestoreId)return;
  if(!isPlayableSequence(seq,practiceOrder,allowedTones))return;
  cancel();
  clearStudyNotice();
  const [first,firstTone]=seq[0];
  selected=first;tone=firstTone;updateDetail();
  if(generation!==activeRestoreId)return;
  const s={kind,state:'playing',audible:false,clip:null,clipLabel:'',waiters:[],position:1,completed:0,failed:0,total:seq.length,sequence:seq};
  session=s;updatePlaybackButtons();
  if(kind==='group'||favoritesOnly)revealSyllable(selected);
  status('Đang chuẩn bị: '+mark(selected,tone)+' …',false,true);
  // Start the first clip in the original tap, before any asynchronous wait, where possible.
  try{getCtx(true)}catch(_){}
  try{
    let consecutiveFailures=0;
    for(let i=0;i<seq.length;i++){
      if(!live(s))return;
      if(s.state==='paused'&&!await waitPlaying(s))return;
      s.position=i+1;
      const [syllable,t]=seq[i];
      // Reconcile storage before each clip, including after a pause.
      if(syncStoredFavorites())refreshFavoriteDisplay();
      if(!live(s))return;
      if(favoritesOnly&&!allowedTones(syllable).includes(t)){
        status('Âm khó đã thay đổi. Hãy bắt đầu lại lượt ôn.',true);
        return;
      }
      const ok=await one(syllable,t,s);
      if(!live(s))return;
      if(ok){s.completed++;consecutiveFailures=0}
      else{
        if(kind==='single')return;
        s.failed++;consecutiveFailures++;
        if(consecutiveFailures>=3){
          status('Đã dừng vì 3 lượt liên tiếp không phát được. Đã nghe '+s.completed+'/'+s.total+' lượt. Hãy kiểm tra kết nối hoặc đổi giọng đọc.',true);
          return;
        }
      }
      updatePlaybackButtons();
      if(!ok)status('Bỏ qua '+mark(syllable,t)+' vì không phát được âm thanh.',true);
      if(i<seq.length-1)await sleep(320);
    }
    if(live(s)&&kind!=='single'){
      if(s.failed)status('Kết thúc lượt luyện: đã nghe '+s.completed+'/'+s.total+', không phát được '+s.failed+' lượt.',true);
      else if(kind==='group')status('Hoàn thành lượt luyện: đã nghe '+s.completed+'/'+s.total+' lượt.',false,true,'success');
    }
  }catch(_){
    if(live(s))status('Không phát được âm thanh.',true);
  }finally{
    if(live(s)){session=null;updatePlaybackButtons()}
  }
}
// Quiz is intentionally separate from the practice selection and saved-tone filter.
function buildToneQuiz(order,missing,limit=10,random=Math.random){
  const pairs=[...new Set(order)].flatMap(syllable=>tones
    .filter(t=>!missing.has(syllable.replace(/ü/g,'v')+t))
    .map(t=>[syllable,t]));
  return shuffledSequence(pairs,random).slice(0,limit);
}
function recordQuizAnswer(q,answer){
  if(!q||q.busy||!q.heard||q.answered||q.index>=q.items.length||!tones.includes(answer))return false;
  const [syllable,t]=q.items[q.index];
  q.answered=true;q.answer=answer;
  if(answer===t)q.correct++;else q.missed.add(favoriteKey(syllable,t));
  return true;
}
function quizAudioMessage(message,error=false,success=false){
  const node=$('quizAudioStatus');
  node.textContent=message;
  node.classList.toggle('error',error);
  node.classList.toggle('success',!error&&success);
}
function renderQuiz(){
  const q=quiz;if(!q)return;
  const done=q.index>=q.items.length;
  $('quizQuestion').hidden=done;
  $('quizResult').hidden=!done;
  $('quizCounter').textContent=done?'Hoàn thành':('Câu '+(q.index+1)+' / '+q.items.length);
  if(done){
    $('quizScore').textContent=q.correct+' / '+q.items.length+' câu đúng';
    $('quizMissed').textContent=q.missed.size?'Cần ôn '+q.missed.size+' âm có thanh điệu đã trả lời sai.':'Bạn đã trả lời đúng tất cả.';
    const save=$('quizSaveMissed');
    save.hidden=!q.missed.size||q.savedMissed;
    save.disabled=q.savedMissed||!q.missed.size;
    const label=q.saveFailed?'Thử lưu lại âm sai':'Thêm âm sai vào Âm khó';
    if(save.textContent!==label)save.textContent=label;
    return;
  }
  const [syllable,t]=q.items[q.index];
  $('quizSyllable').textContent=syllable;
  $('quizListen').disabled=q.busy;
  $('quizAnswers').querySelectorAll('button[data-answer]').forEach(b=>{
    const value=Number(b.dataset.answer);
    b.disabled=q.busy||!q.heard||q.answered;
    b.classList.toggle('quiz-correct',q.answered&&value===t);
    b.classList.toggle('quiz-wrong',q.answered&&value===q.answer&&q.answer!==t);
  });
  $('quizNext').disabled=!q.answered||q.busy;
  $('quizNext').textContent=q.index===q.items.length-1?'Xem kết quả':'Câu tiếp theo';
  $('quizFeedback').textContent=q.answered
    ?(q.answer===t?'Chính xác! ':'Chưa đúng. Đáp án: ')+mark(syllable,t)+' · thanh '+t
    :'Nghe mẫu rồi chọn thanh 1, 2, 3 hoặc 4.';
}
function startToneQuiz(){
  if(quiz)return;
  const dialog=$('quizDialog');
  if(typeof dialog.showModal!=='function'){status('Trình duyệt chưa hỗ trợ bài kiểm tra này.',true);return}
  const generation=activeRestoreId;
  if(syncStoredFavorites())refreshFavoriteDisplay();
  // A quiz suppresses workspace saves. Commit any pending scroll before it opens.
  if(generation===activeRestoreId)flushStudyData();
  if(generation!==activeRestoreId){status('Dữ liệu vừa được phục hồi từ tab khác. Hãy mở lại bài kiểm tra.',false,false,'warning');return}
  const items=buildToneQuiz(practiceOrder,missingHuman);
  if(!items.length){status('Không có bản thu người thật trong phạm vi này để kiểm tra.',true);return}
  cancel();
  quiz={items,index:0,correct:0,missed:new Set(),heard:false,busy:false,answered:false,answer:null,savedMissed:false};
  quizAudioMessage('Bấm nghe mẫu để bắt đầu.');
  renderQuiz();
  try{dialog.showModal();$('quizListen').focus()}
  catch(_){quiz=null;status('Không mở được bài kiểm tra.',true)}
}
async function playQuizQuestion(){
  const q=quiz;
  if(!q||q.busy||q.index>=q.items.length)return;
  const [syllable,t]=q.items[q.index],listen=$('quizListen');
  const restoreFocus=document.activeElement===listen;
  cancel();
  q.busy=true;if(!q.answered)q.heard=false;renderQuiz();
  const s={kind:'quiz',state:'playing',audible:false,clip:null,clipLabel:'Đang phát bản thu người thật…',waiters:[]};
  session=s;updatePlaybackButtons();quizAudioMessage('Đang chuẩn bị âm thanh…');
  let ok=false;
  try{ok=await humanClip('human-audio/cmn-'+syllable.replace(/ü/g,'v')+t+'.mp3',s)}
  catch(_){ok=false}
  const finished=live(s);
  if(finished){session=null;updatePlaybackButtons()}
  if(quiz!==q||!$('quizDialog').open)return;
  q.busy=false;
  if(ok&&finished){q.heard=true;quizAudioMessage('Đã phát xong.',false,true)}
  else quizAudioMessage('Chưa nghe được đầy đủ. Hãy bấm nghe lại.',true);
  renderQuiz();
  // A disabled listening button may lose focus. Restore it only if the user
  // has not moved to another control, and never focus a background document.
  const focused=document.activeElement;
  if(restoreFocus&&!document.hidden&&(focused===listen||focused===document.body||focused===$('quizDialog'))){
    const target=q.heard&&!q.answered?$('quizAnswers').querySelector('button[data-answer]'):listen;
    target?.focus({preventScroll:true});
  }
}
function answerToneQuiz(answer){
  if(!recordQuizAnswer(quiz,answer))return;
  const fromAnswer=$('quizAnswers').contains(document.activeElement);
  renderQuiz();
  if(fromAnswer)$('quizNext').focus({preventScroll:true});
}
function nextToneQuiz(){
  if(!quiz||quiz.busy||!quiz.answered||quiz.index>=quiz.items.length)return;
  quiz.index++;quiz.heard=false;quiz.answered=false;quiz.answer=null;
  quizAudioMessage(quiz.index<quiz.items.length?'Bấm nghe mẫu cho câu tiếp theo.':'');
  renderQuiz();
  if(quiz.index<quiz.items.length)$('quizListen').focus();
  else $(quiz.missed.size?'quizSaveMissed':'quizClose').focus({preventScroll:true});
}
function saveMissedQuizTones(){
  const q=quiz;
  if(!q||q.index<q.items.length||q.savedMissed||!q.missed.size)return;
  syncStoredFavorites();
  if(quiz!==q)return;
  for(const key of q.missed){favorites.add(key);pendingFavorites.set(key,true)}
  const saved=savePreferences();
  if(quiz!==q)return;
  const fromSave=document.activeElement===$('quizSaveMissed');
  q.savedMissed=saved;q.saveFailed=!saved;
  refreshFavoriteDisplay();renderQuiz();
  if(saved&&fromSave)$('quizClose').focus({preventScroll:true});
  quizAudioMessage(saved?'Đã gộp các âm sai vào danh sách Âm khó.':'Đã thêm trong phiên này nhưng chưa lưu được. Hãy thử lưu lại hoặc sao lưu trước khi đóng trang.',!saved,saved);
}
function endToneQuiz(){
  if(!quiz)return;
  quiz=null;
  if(session?.kind==='quiz')cancel();
  status('Đã đóng bài kiểm tra thanh điệu.');
}

function changePlaybackScope(mode){
  if(quiz||session?.state==='playing'||!['single','all','group'].includes(mode))return;
  preferredPlayScope=mode;
  // Changing scope after pausing abandons the previous queue without starting another.
  if(session){cancel();status('Đã đổi phạm vi. Bấm Nghe để bắt đầu.')}
}
function refreshPlaybackScope(){
  const generation=activeRestoreId,before=session,syllable=selected,previousTone=tone;
  if(syncStoredFavorites())refreshFavoriteDisplay();
  return generation===activeRestoreId&&(!before||session===before)&&selected===syllable&&tone===previousTone&&practiceOrder.includes(selected);
}
function togglePlayback(){
  if(quiz||!practiceOrder.includes(selected)||!refreshPlaybackScope())return;
  if(session){
    if(session.state==='playing')pause();else resume();
    return;
  }
  const mode=$('playScope').value,query=$('query').value;
  const requested=parseQuery(query).tone;
  if(mode==='group'&&(requested===0||requested===5)){neutralNotice();return}
  const seq=buildPlaybackSequence(mode,practiceOrder,byS,selected,tone,query,favoritesOnly?favorites:null,$('practiceOrderMode').value==='shuffle');
  if(seq.length)play(seq,mode);else status('Không có âm tiết phù hợp để nghe.',true);
}
function selectTone(t){
  if(quiz||!practiceOrder.includes(selected)||!refreshPlaybackScope()||!allowedTones(selected).includes(t))return;
  if(session?.kind==='single'&&tone===t){
    if(session.state==='playing')pause();else resume();
  }else play([[selected,t]]);
  return true;
}

$('source').value=restored.source;
$('speed').value=restored.speed;
$('practiceOrderMode').value=initialStudySettings.practiceOrder;
const settings=$('settingsToggle'),settingsScreen=$('settingsPanel'),SETTINGS_UI_KEY='pvt-pinyin-settings-screen-v1';
function readSettingsScreen(){
  try{
    const value=JSON.parse(sessionStorage.getItem(SETTINGS_UI_KEY));
    return {open:value?.open===true};
  }catch(_){return {open:false}}
}
function rememberSettingsScreen(open=settingsScreen.open){
  try{sessionStorage.setItem(SETTINGS_UI_KEY,JSON.stringify({open}))}catch(_){}
}
function setSettingsOpen(open){
  if(!open&&backupBusy){backupNotice('Đang xử lý dữ liệu chuyển thiết bị. Vui lòng hoàn tất trước khi quay lại.',true);return}
  if(open){
    // A native dialog close event can arrive one task after close(). Never block settings on stale quiz state.
    if($('quizDialog').open||settingsScreen.open)return;
    if(typeof settingsScreen.showModal!=='function'){status('Trình duyệt chưa hỗ trợ màn hình Cài đặt.',true);rememberSettingsScreen(false);return}
    if(quiz)endToneQuiz();
    if(session)cancel();
    flushAutoBackup();
    try{settingsScreen.showModal()}catch(_){
      settings.setAttribute('aria-expanded','false');rememberSettingsScreen(false);
      status('Không mở được Cài đặt. Hãy thử lại.',true);return;
    }
    settings.setAttribute('aria-expanded','true');
    $('settingsClose').focus({preventScroll:true});
  }else{
    // Native close events are queued; clear the outgoing transfer session now.
    transferController?.resetSession();
    if(settingsScreen.open)settingsScreen.close();
    settings.setAttribute('aria-expanded','false');
  }
  rememberSettingsScreen(open);
}
function settingsSaveNotice(field){
  const generation=activeRestoreId;
  pendingStudySettings.add(field);
  const saved=savePreferences();
  // A full restore has precedence over an edit from the previous generation.
  return saved&&generation===activeRestoreId;
}
settings.onclick=()=>setSettingsOpen(true);
$('settingsClose').onclick=()=>setSettingsOpen(false);
settingsScreen.addEventListener('cancel',e=>{e.preventDefault();setSettingsOpen(false)});
settingsScreen.addEventListener('close',()=>{if(!settingsScreen.open){settings.setAttribute('aria-expanded','false');rememberSettingsScreen(false)}});
$('groupJump').onchange=()=>{
  const jump=$('groupJump');
  if(!jump.hidden&&!jump.disabled&&view==='list'&&!favoritesOnly){
    stopLearningFeedback();
    requestStudyGroup(jump.value);
    if($('workspaceListTab').dataset.active==='true')animateFunctionFeedback($('workspaceListTab'));
  }
};
function neutralNotice(){
  cancel();status('Bảng luyện bốn thanh chính; thanh nhẹ chưa có mẫu đầy đủ.',false,false,'warning');
}
$('scroller').addEventListener('click',e=>{
  const b=e.target.closest('button[data-s]');
  if(!b||b.disabled)return;
  const played=b.dataset.savedTone?playPracticeItem(practiceItemByKey.get(b.dataset.key)):playSyllable(b.dataset.s);
  if(played&&selected===b.dataset.s){
    const target=b.classList.contains('syllable')?b:listButtons.get(b.dataset.key);
    animateLearningFeedback(target,'syllable');
  }else if(played)stopLearningFeedback();
  if(played&&compactScreen.matches&&document.activeElement===$('query'))$('query').blur();
});
toneGrid.addEventListener('click',e=>{
  const b=e.target.closest('[data-tone]');
  if(b&&!b.disabled&&selectTone(Number(b.dataset.tone)))animateLearningFeedback(b,'tone');
});
$('playScope').onchange=()=>{
  const generation=activeRestoreId;
  changePlaybackScope($('playScope').value);pendingStudySettings.add('playScope');
  const saved=savePreferences();
  if(generation!==activeRestoreId)status('Dữ liệu vừa được phục hồi từ tab khác. Hãy chọn lại phạm vi phát.',false,false,'warning');
  else if(!saved)status('Chưa lưu được phạm vi phát trên thiết bị.',true);
};
$('playControl').onclick=togglePlayback;
$('quizOpen').onclick=()=>{stopLearningFeedback();startToneQuiz()};
$('quizListen').onclick=playQuizQuestion;
$('quizAnswers').addEventListener('click',e=>{const b=e.target.closest('button[data-answer]');if(b&&!b.disabled)answerToneQuiz(Number(b.dataset.answer))});
$('quizNext').onclick=nextToneQuiz;
$('quizSaveMissed').onclick=saveMissedQuizTones;
// Finish the quiz synchronously when the user closes it. The native close event is asynchronous.
const quizDialog=$('quizDialog');
function closeQuizDialog(){
  if(quizDialog.open)quizDialog.close();
  endToneQuiz();
}
$('quizClose').onclick=closeQuizDialog;
quizDialog.addEventListener('close',()=>{
  if(!quizDialog.open){endToneQuiz();scheduleWorkspaceSave()}
});
quizDialog.addEventListener('cancel',e=>{e.preventDefault();closeQuizDialog()});
$('favoriteToggle').onclick=()=>{
  const button=$('favoriteToggle'),syllable=selected,previousTone=tone;
  toggleFavorite();
  // Only animate the actual star that was tapped; never a newly selected review item.
  if(button.disabled||selected!==syllable||tone!==previousTone||learningMotion.matches)return;
  const icon=button.querySelector('svg');
  if(!icon?.animate)return;
  stopFavoriteAnimation();
  favoriteAnimation=icon.animate([{transform:'scale(1)'},{transform:'scale(1.38)',offset:.36},{transform:'scale(.91)',offset:.72},{transform:'scale(1)'}],{duration:320,easing:'ease-out'});
  const animation=favoriteAnimation;
  animation.onfinish=()=>{if(favoriteAnimation===animation)favoriteAnimation=null};
};
$('source').onchange=()=>{cancel();if(settingsSaveNotice('source'))status('Đã đổi giọng đọc.')};
$('speed').onchange=()=>{session?.clip?.setRate(Number($('speed').value));settingsSaveNotice('speed')};
$('practiceOrderMode').onchange=()=>settingsSaveNotice('practiceOrder');
$('query').oninput=e=>{if(!e.isComposing)render()};
$('query').addEventListener('compositionend',()=>render());
$('clearQuery').onclick=()=>{$('query').value='';render();$('query').focus()};
viewSelect.onchange=()=>{stopLearningFeedback();requestStudyView(viewSelect.value)};
$('workspaceViews').addEventListener('click',e=>{
  const button=e.target.closest('button[data-view]');
  if(!button||button.hidden||button.disabled||!['matrix','list','favorites'].includes(button.dataset.view))return;
  // The visible control requests navigation; updateView owns the backing value.
  stopLearningFeedback();
  requestStudyView(button.dataset.view);
});
// One shared inner highlight for action buttons and the combined navigation tabs.
// Preserve playback transforms and quiz feedback colors.
let functionFeedback=null;
function stopFunctionFeedback(){
  const old=functionFeedback;
  functionFeedback=null;
  if(old)old.cancel();
}
function animateFunctionFeedback(button){
  stopFunctionFeedback();
  if(!button||button.disabled||button.closest('dialog:not([open])')||!button.getClientRects().length
    ||learningMotion.matches||typeof button.animate!=='function')return;
  const style=getComputedStyle(button),shadow=style.boxShadow;
  const edge=(button.classList.contains('workspace-tab')?style.getPropertyValue('--learning-ink'):style.getPropertyValue('--button-ink')).trim();
  if(!/^#[0-9a-f]{6}$/i.test(edge))return;
  const inner=(blur,shade)=>'inset 0 0 '+blur+'px '+shade+(shadow==='none'?'':', '+shadow);
  const animation=button.animate([
    {boxShadow:inner(0,'transparent')},
    {boxShadow:inner(9,edge+'32'),offset:.25},
    {boxShadow:inner(0,'transparent')}
  ],{duration:190,easing:'ease-out'});
  animation.id='pvt-function-feedback';
  functionFeedback=animation;
  animation.onfinish=()=>{if(functionFeedback===animation)functionFeedback=null};
}
// Mirror focus for native select pickers without changing values or stored learning state.
const visualFieldSelector='.search,select.control,.transfer-code';
document.addEventListener('focusin',e=>{if(e.target.matches?.(visualFieldSelector))e.target.setAttribute('data-field-focused','')});
document.addEventListener('focusout',e=>{if(e.target.matches?.(visualFieldSelector))e.target.removeAttribute('data-field-focused')});
document.addEventListener('click',e=>{
  const target=e.target.closest?.('button.function-button')||e.target.closest?.('button.workspace-tab')||e.target.closest?.('#workspaceListOpen')?.parentElement;
  if(target)animateFunctionFeedback(target);
});
function stopAllFeedback(){
  stopLearningFeedback();
  stopFunctionFeedback();
  stopFavoriteAnimation();
}
const onLearningMotionChange=e=>{if(e.matches)stopAllFeedback()};

if(learningMotion.addEventListener)learningMotion.addEventListener('change',onLearningMotionChange);
else if(learningMotion.addListener)learningMotion.addListener(onLearningMotionChange);
window.addEventListener('beforeprint',stopAllFeedback);
$('query').onkeydown=e=>{
  // Safari may report isComposing=false for the Enter that commits an IME candidate.
  if(e.key!=='Enter'||e.isComposing||e.keyCode===229)return;
  e.preventDefault();render();
  const {key,tone:requested}=parseQuery(e.target.value);
  const r=practiceOrder.includes(key)?byS.get(key):null;
  if(requested===0||requested===5){neutralNotice();return;}
  if(view==='list')jumpListMatch(true);else jumpToMatch(true);
  if(r)playSyllable(r[2]);
  else if(key&&foundRows.length===1)playSyllable(foundRows[0][2]);
  else if(!key&&requested>=1&&requested<=4&&practiceOrder.includes(selected))playSyllable(selected);
};
$('print').onclick=()=>{setSettingsOpen(false);window.print()};
// Print CSS exposes plain text for every matrix cell, including disabled search results.
// Some browsers send pagehide without an earlier visibilitychange (including
// history navigation). Apply the same media and persistence policy on both.
function suspendStudyPage(){
  if(session?.kind==='quiz')cancel();
  else if(session?.state==='playing')pause();
  stopAllFeedback();
  flushStudyData();
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)suspendStudyPage()});
// Search, playback and star actions may change the learning focus. Navigation
// already commits explicitly. Avoid serializing it for dialogs and unrelated clicks.
function commitStudyAction(e){
  if(e.isComposing)return;
  scheduleWorkspaceSave();
  rememberViewPreference(activeRestoreId);
}
for(const event of ['input','compositionend'])$('query').addEventListener(event,commitStudyAction);
for(const id of ['clearQuery','scroller','toneGrid','playControl','favoriteToggle'])$(id).addEventListener('click',commitStudyAction);
for(const id of ['playScope','source','speed','practiceOrderMode'])$(id).addEventListener('change',scheduleWorkspaceSave);
$('scroller').addEventListener('scroll',scheduleWorkspaceSave,{passive:true});
window.addEventListener('pagehide',suspendStudyPage);
function onStoredPracticeChange(e){
  if(e.key!==PREF_KEY||backupBusy||restoringBackup)return;
  if(syncStoredFavorites())refreshFavoriteDisplay();
}
window.addEventListener('storage',onStoredPracticeChange);
function refreshStoredPractice(){
  if(backupBusy||restoringBackup)return;
  if(syncStoredFavorites())refreshFavoriteDisplay();
  if(pendingFavorites.size||pendingStudySettings.size)savePreferences();
}
window.addEventListener('pageshow',refreshStoredPractice);
window.addEventListener('focus',refreshStoredPractice);
activeRestoreId=restored.restoreId||null;
const startupWorkspace=readStoredWorkspace(restored,byS);
try{readStoredFavoriteSnapshot(localStorage.getItem(PREF_KEY))}catch(_){}
if(startupWorkspace)applyBackupWorkspace(startupWorkspace.preferences,startupWorkspace.state);
else{
  activeRestoreId=null;
  const mode=readViewPreference(allInitialGroups);
  if(mode.selected!==null)lastStudied=mode.selected;
  applyLearningFocus(mode);
}
initializeAutoBackup();
try{
  transferController=window.PinyinTransfer.mount({
    capture:captureBackup,parse:raw=>parseBackup(raw,byS),
    restore:confirmAndRestoreBackup,setBusy:setBackupBusy
  });
}catch(_){
  $('transferSection').hidden=true;
}
const initialSettingsScreen=readSettingsScreen();
if(initialSettingsScreen.open)setSettingsOpen(true);

// The worker owns caching. No duplicate app-shell downloads or download panel.
if('serviceWorker' in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'}).catch(()=>{});
