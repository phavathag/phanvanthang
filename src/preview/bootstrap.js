// V3 preview owns a single atomic snapshot. Legacy stores are read-only.
const runtime=globalThis.PVTReviewRuntime;
if(!runtime||runtime.version!=='5.4.2'){
  document.querySelector('main').textContent='Không tải được FSRS. Hãy tải lại trang khi có mạng. Dữ liệu không bị thay đổi.';
  throw Error('Review runtime missing or wrong version');
}
const fresh=()=>runtime.readV3Backup({app:'phanvanthang',state:learningCore.emptyState()},catalogData);
const allWords=()=>catalogData.lessons.flatMap(l=>l.words);
const isUnlocked=id=>learningCore.isUnlocked(catalogData,state,id);
const isCompleted=id=>state.completed.includes(id);
const activeLesson=()=>catalogData.lessons.find(l=>isUnlocked(l.id)&&!isCompleted(l.id))??catalogData.lessons.at(-1);
function selectLesson(id){const l=catalogData.lessons.find(l=>l.id===id);if(!l||!isUnlocked(id))return false;lesson=l;questions=l.questions;passCount=l.passCount;return true}
function lessonNumber(l){return String(catalogData.lessons.indexOf(l)+1).padStart(2,'0')}
function lessonRoute(id){return 'lesson/'+id}
function dueWords(s,now=Date.now()){return catalogData.lessons.filter(l=>learningCore.isUnlocked(catalogData,s,l.id)).flatMap(l=>l.words).filter(w=>s.seen.includes(w.id)&&s.cards[w.id]?.due<=now)}
function validateContent(){try{learningCore.readCatalog(catalogData);return true}catch{return false}}
let store=null,snapshot=null,storageWarning='',saving=false,stale=false,reviewPanel=null;
function storageMode(){return store?'indexeddb':'memory'}
function readLegacyDB(key){return new Promise((resolve,reject)=>{
  const request=indexedDB.open(key);let missing=false,settled=false;
  const finish=(value,error)=>{if(settled)return;settled=true;if(error)reject(error);else resolve(value)};
  request.onupgradeneeded=()=>{missing=true;request.transaction.abort()};
  request.onblocked=()=>finish(undefined,Error('Legacy database blocked'));
  request.onerror=()=>missing?finish(undefined):finish(undefined,request.error??Error('Legacy open failed'));
  request.onsuccess=()=>{const db=request.result;if(settled){db.close();return}try{
    const tx=db.transaction('data','readonly'),get=tx.objectStore('data').get('state');
    tx.oncomplete=()=>{db.close();finish(get.result)};
    tx.onabort=()=>{db.close();finish(undefined,tx.error??Error('Legacy read failed'))};
    tx.onerror=()=>{db.close();finish(undefined,tx.error??Error('Legacy read failed'))};
  }catch(error){db.close();finish(undefined,error)}};
})}
async function readLegacy(){
  for(const key of ['pvt-learning-v2','pvt-learning-alpha-v1']){
    const dbValue=await readLegacyDB(key);
    if(dbValue!==undefined)return {app:'phanvanthang',state:dbValue};
    const raw=localStorage.getItem(key);
    if(raw!==null)return {app:'phanvanthang',state:runtime.parseStrictText(raw)};
  }
  return {app:'phanvanthang',state:learningCore.emptyState()};
}
async function load(){
  try{store=runtime.createReviewStore(catalogData,await runtime.openReviewBackend());snapshot=await store.load(readLegacy);return snapshot.state}
  catch{store?.close();store=null;storageWarning='Không đọc được dữ liệu. Bản gốc được giữ nguyên; hãy tải lại trang.';return fresh()}
}
function canWrite(){return !!store&&!saving&&!stale}
function setBusy(busy){saving=busy;main.setAttribute('aria-busy',String(busy));}
async function saveChange(transform){
  if(!canWrite())return false;
  setBusy(true);
  try{snapshot=await store.update(snapshot,transform);state=snapshot.state;return true}
  catch(error){if(error?.name==='RevisionConflict')stale=true;notify(stale?'Tiến độ đã đổi ở tab khác. Hãy tải lại trang.':'Không lưu được. Tiến độ cũ được giữ nguyên.');return false}
  finally{setBusy(false)}
}
function openSmartReview(mode){
  if(!canWrite())return;
  let opened;
  const writer={async update(base,transform){
    if(!canWrite())throw Error('App not writable');setBusy(true);
    try{snapshot=await store.update(base,transform);state=snapshot.state;if(review!==opened)render();return snapshot}
    catch(error){if(error?.name==='RevisionConflict')stale=true;throw error}
    finally{setBusy(false)}
  }};
  opened=runtime.createReviewSession(catalogData,snapshot,writer,mode);review=opened;render();
}
function smartReviewView(){
  if(review)return '<div id="smart-review-panel"></div>';
  const due=dueWords(state).length;
  const stats=runtime.reviewStats(state,Date.now());
  return `<p class="eyebrow">FSRS-6 · Bản thử nghiệm V3</p><h1>Ôn lại kiến thức</h1><div class="card"><h2>${due} mẫu từ đến hạn</h2>${button('start-review','Ôn từ đến hạn','full',!due)}<div class="actions">${button('free-review','Luyện tự do','secondary',!state.seen.length)}${link('lesson','Học bài mới','secondary')}</div></div><div class="card"><h2>Thống kê ôn tập</h2><p>${stats.fsrs} thẻ FSRS · ${stats.legacy} thẻ lịch cũ · ${stats.reviews} lượt đánh giá</p><p class="muted">Luyện tự do không đổi lịch. Lịch cũ được chuyển sang FSRS khi bạn đánh giá lần đầu.</p>${allWords().filter(w=>state.cards[w.id]).sort((a,b)=>state.cards[a.id].due-state.cards[b.id].due).map(w=>`<div class="task"><span class="hanzi" lang="zh-CN">${html(w.hanzi)}</span><div class="task-info"><small>${new Date(state.cards[w.id].due).toLocaleString('vi-VN')}</small></div></div>`).join('')}</div>`;
}
function afterRender(){
  if(!store||stale){main.innerHTML='<div class="card"><h1>Không thể tiếp tục an toàn</h1><p>'+html(storageWarning||'Tiến độ đã đổi ở tab khác. Hãy tải lại trang.')+'</p><button class="btn" data-action="reload">Tải lại trang</button></div>';return}
  const host=document.querySelector('#smart-review-panel');
  if(host&&review)reviewPanel=runtime.mountReviewPanel(host,review,()=>{if(stale){location.reload();return}review=null;render()});
}
