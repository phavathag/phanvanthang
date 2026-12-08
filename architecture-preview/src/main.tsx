import { StrictMode, useCallback, useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter, Link, NavLink, Route, Routes, useLocation, useNavigationType, useParams } from 'react-router';
import rawCatalog from '../../content/foundation.json';
import { gradeLesson, readCatalog, type Lesson } from '../../src/core/learning';
import { reviewStats, type StateV3 } from '../../src/review/state';
import { MAX_BACKUP_BYTES, parseStrict, validatePreserved } from '../../src/backup-input';
import { createBackupPreviewReader } from './backup-file-read';
import {captureBackupDismissFocus,restoreBackupDismissFocus,type BackupDismissFocus} from './backup-preview-focus';
import logo from '../../assets/app-icon.svg';
import {createStudyStore,type StudyStore} from './study-store';
import {StudyGuard,StudyHub} from './study';
import {checkpointAvailable,loadCheckpoint,saveCheckpoint} from './checkpoint';
import {PwaStatus} from './pwa-status';
import {ContentFeedback} from './content-feedback-view';
import {LocalSpeech} from './local-speech';
import {AssessmentQuestions,useAssessmentResultFocus} from './assessment-questions';
import {newAssessmentSeed} from './assessment-order';
import {clearAssessmentChoice} from './assessment-draft';
import {PREVIEW_BUILD_ID} from './content-feedback';
import {focusStudyStatus} from './lesson-navigation';
import './style.css';

const catalog = readCatalog(rawCatalog);
const navigation = [
  ['/', 'Hôm nay'], ['/path', 'Lộ trình'], ['/review', 'Ôn tập'],
  ['/assessment', 'Kiểm tra'], ['/profile', 'Cá nhân'],
] as const;

/** Focus the main landmark without replacing the HashRouter URL. */
function focusMain() {
  const main = document.getElementById('main');
  if (!main) return;
  main.focus({preventScroll:true});
  main.scrollIntoView({block:'start'});
}
function RouteFocus() {
  const { pathname,state } = useLocation();
  const navigationType=useNavigationType();
  const previous = useRef(pathname);
  useEffect(() => {
    const heading = document.querySelector('#main h1')?.textContent?.trim();
    document.title = heading ? heading + ' · PHAN VĂN THẮNG (Preview)' : 'PHAN VĂN THẮNG · Architecture Preview';
    // Preserve normal Tab order on the first render, including StrictMode.
    if (previous.current !== pathname) {
      previous.current = pathname;
      // Only an explicit forward status-link navigation requests this focus.
      if(pathname==='/study'&&navigationType==='PUSH'&&focusStudyStatus(document.getElementById('main'),state?.studyStatusTarget))return;
      focusMain();
    }
  }, [pathname,navigationType,state]);
  return null;
}

function Today({preview}: {preview: StateV3 | null}) {
  return <>
    <h1>Hôm nay</h1>
    <p>Khám phá tiếng Trung từ nền tảng. Đây là bản thử nghiệm kiến trúc, không đọc hoặc ghi kho học cũ.</p>
    {preview && <section className="panel"><h2>Bản sao đang xem</h2><p>Đã gặp {preview.seen.length} mẫu từ · {preview.completed.length} bài hoàn thành · {preview.minutes} phút/buổi.</p><Link to="/review">Xem lịch ôn trong bản sao</Link></section>}
    <section className="panel"><h2>Foundation</h2>
      <p>{catalog.lessons.length} bài nhập môn · {catalog.lessons.reduce((n, l) => n + l.words.length, 0)} mẫu từ trong giáo trình hiện có.</p>
      <Link className="primary" to="/path">Xem lộ trình</Link>
    </section>
    <section className="panel"><h2>Thử kiểm tra</h2>
      <p>Chấm điểm bằng Learning Core hiện có, kết quả chỉ tồn tại trong phiên thử.</p>
      <Link to="/assessment">Chọn bài kiểm tra</Link>
    </section>
  </>;
}

function PathView() {
  return <>
    <h1>Lộ trình</h1><p>Danh mục đọc thử, không biểu thị mở khóa hay tiến độ thật. Nội dung chưa được chuyên gia duyệt.</p>
    {catalog.lessons.map(l => <section className="panel" key={l.id}>
      <h2><Link to={'/lesson/' + l.id}>{l.title}</Link></h2>
      <p>{l.objective}</p><small>{l.words.length} mẫu từ · {l.status}</small>
    </section>)}
  </>;
}

function LessonView({lesson}: {lesson: Lesson}) {
  const [showPinyin, setShowPinyin] = useState(true);
  return <>
    <Link to="/path">← Lộ trình</Link><h1>{lesson.title}</h1><p>{lesson.objective}</p>
    <label className="toggle"><input type="checkbox" checked={showPinyin} onChange={e=>setShowPinyin(e.target.checked)}/> Hiện Pinyin</label>
    {lesson.intro?.map(s => <p key={s}>{s}</p>)}
    <LocalSpeech words={lesson.words}/>
    {lesson.words.map(w => <article className="panel word" key={w.id} data-word-id={w.id}>
      <div lang="zh-Hans" className="hanzi">{w.hanzi}</div>
      {showPinyin && <div className="pinyin" lang="zh-Latn-pinyin">{w.pinyin}</div>}
      <strong>{w.meaning}</strong><p>{w.note}</p>
      <p><Link to={'/writing/'+w.id}>Luyện viết {w.hanzi}</Link></p>
      <details><summary>Nguồn đối chiếu</summary>{w.source.map(i=><p key={i}><a href={catalog.sources[i].url} target="_blank" rel="noreferrer">{catalog.sources[i].title}</a></p>)}</details>
    </article>)}
    <Link className="primary" to={'/assessment/' + lesson.id}>Làm bài thử</Link>
    <ContentFeedback lesson={lesson} kind="word"/>
  </>;
}

function LessonRoute() {
  const { lessonId } = useParams();
  const lesson = catalog.lessons.find(l => l.id === lessonId);
  return lesson ? <LessonView key={lesson.id} lesson={lesson}/> : <NotFound/>;
}

function WritingWord({word,lessonId,studyActive}:{word:Lesson['words'][number];lessonId:string;studyActive:boolean}) {
  const characters=[...new Set(Array.from(word.hanzi).filter(c=>/^\p{Script=Han}$/u.test(c)))];
  const [selected,setSelected]=useState(characters[0]);
  const [frameVersion,setFrameVersion]=useState(0);
  return <>
    <Link to={'/lesson/'+lessonId}>← Về bài học</Link>{studyActive&&<p><Link to="/study">Về phiên học thử (giữ tiến độ)</Link></p>}
    <h1>Luyện viết chữ Hán</h1>
    <p><strong lang="zh-Hans">{word.hanzi}</strong> · {word.meaning}. Luyện từng chữ trong từ, không thay đổi kết quả học tập.</p>
    <div className="study-actions" role="group" aria-label="Chọn chữ để luyện">{characters.map(c=><button key={c} aria-label={'Chọn chữ '+c} aria-pressed={selected===c} onClick={()=>setSelected(c)}><span lang="zh-Hans">{c}</span></button>)}</div>
    {selected?<><p>Đổi chữ hoặc nạp lại sẽ bỏ nét luyện hiện tại; tiến độ học không thay đổi.</p>
      <button type="button" onClick={()=>setFrameVersion(v=>v+1)}>Nạp lại khung luyện</button>
      <iframe className="writing-frame" key={selected+':'+frameVersion} title={'Khung luyện viết chữ '+selected} src={'./hanzi/practice.html#'+selected.codePointAt(0)!.toString(16)}/></>:<p role="alert">Từ này chưa có chữ để luyện.</p>}
  </>;
}
function WritingRoute({studyActive}:{studyActive:boolean}) {
  const {wordId}=useParams();
  for(const lesson of catalog.lessons){
    const word=lesson.words.find(w=>w.id===wordId);
    if(word)return <WritingWord key={word.id} word={word} lessonId={lesson.id} studyActive={studyActive}/>;
  }
  return <NotFound/>;
}
function AssessmentList() {
  return <><h1>Kiểm tra</h1><p>Bài thử trong bộ nhớ, không phải đề thi HSK; không ghi vào lịch sử học.</p>
    {catalog.lessons.map(l => <section className="panel" key={l.id}><h2><Link to={'/assessment/' + l.id}>{l.title}</Link></h2><p>{l.questions.length} câu hỏi</p></section>)}
  </>;
}

function Quiz({lesson}: {lesson: Lesson}) {
  const [seed,setSeed]=useState(()=>newAssessmentSeed());
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [result, setResult] = useState<ReturnType<typeof gradeLesson> | null>(null);
  const resultFocus=useAssessmentResultFocus<HTMLHeadingElement>(result);
  return <>
    <Link to="/assessment">← Kiểm tra</Link><h1>{lesson.title} – bài thử</h1>
    <p>Không lưu tiến độ. Bạn có thể làm lại bất cứ lúc nào.</p>
    <AssessmentQuestions lesson={lesson} answers={answers} result={result} seed={seed} onAnswer={(id,n)=>setAnswers(old=>({...old,[id]:n}))} onClear={id=>{if(result===null)setAnswers(old=>clearAssessmentChoice(old,id))}}/>
    {result ? <section className="panel" role="status"><h2 tabIndex={-1} ref={resultFocus}>Kết quả: {result.score}/{result.total}</h2>
      <p>{result.passed?'Đạt ngưỡng bài thử.':'Cần luyện thêm.'} Không ghi vào dữ liệu học.</p>
      <button onClick={()=>{setSeed(newAssessmentSeed(seed));setAnswers({});setResult(null)}}>Làm lại</button>
    </section> : <button className="primary" disabled={lesson.questions.some(q=>answers[q.id]===undefined)} onClick={()=>setResult(gradeLesson(lesson,lesson.questions.map(q=>answers[q.id])))}>Chấm bài</button>}
    <ContentFeedback lesson={lesson} kind="question"/>
  </>;
}

function QuizRoute() {
  const {lessonId}=useParams();
  const lesson=catalog.lessons.find(l=>l.id===lessonId);
  return lesson ? <Quiz key={lesson.id} lesson={lesson}/> : <NotFound/>;
}

function Review({preview}: {preview: StateV3 | null}) {
  const stats = preview ? reviewStats(preview, Date.now()) : null;
  return <><h1>Ôn tập</h1>
    <section className="panel"><h2>Lịch ôn trong bản sao chỉ đọc</h2>
      <p>Chỉ xem lịch ôn trong bản sao tự chọn. Để chấm FSRS, hãy mở phiên học thử riêng.</p>
      {!stats && <Link to="/profile">Mở bản sao JSON</Link>}
    </section>
    {preview && stats && <>
      <section className="panel"><h2>Thống kê bản sao</h2>
        <p>Thẻ trong bản sao: {stats.total} · Đến hạn: {stats.dueIds.length}</p>
        <p>Thẻ FSRS: {stats.fsrs} · Thẻ cũ: {stats.legacy} · Lượt ôn: {stats.reviews}</p>
        <p>Đến hạn tính theo đồng hồ thiết bị tại lúc mở màn hình.</p>
      </section>
      {stats.dueIds.length > 0 && <section className="panel"><h2>Mẫu từ đến hạn</h2>
        {stats.dueIds.map(id => {
          const word=catalog.lessons.flatMap(l=>l.words).find(w=>w.id===id);
          return word && <p key={id}><strong lang="zh-Hans">{word.hanzi}</strong> · {preview.pinyin && <><span lang="zh-Latn-pinyin">{word.pinyin}</span> · </>}{word.meaning}</p>;
        })}
      </section>}
    </>}
  </>;
}

type PreviewControls = {
  preview: StateV3 | null;
  busy: boolean;
  message: string;
  error: string;
  open: (file: File) => Promise<void>;
  clear: () => void;
  cancel: () => void;
};

function Profile({preview,busy,message,error,open,clear,cancel}: PreviewControls) {
  const fileInput=useRef<HTMLInputElement>(null);
  const dismissFocus=useRef<BackupDismissFocus|null>(null);
  useEffect(()=>{
    const request=dismissFocus.current;
    dismissFocus.current=null;
    if(!busy)restoreBackupDismissFocus(fileInput.current,request);
  },[busy,preview,error]);
  return <><h1>Cá nhân</h1><section className="panel"><h2>{PREVIEW_BUILD_ID.toUpperCase()} Architecture Preview</h2>
    <p>Không tài khoản, không theo dõi. Kho học cũ không được đọc hoặc ghi. Phiên học có tùy chọn lưu vào kho thử nghiệm riêng trên localhost. {import.meta.env.MODE==='pwa'?'PWA thử nghiệm: xem trạng thái Service Worker.':'Bản build này không đăng ký PWA.'}</p>
    </section>
    <section className="panel"><h2>Xem bản sao lưu JSON</h2>
      <p>Chọn bản sao V1, V2 hoặc V3 tối đa 5 MiB. Chỉ đọc trong bộ nhớ; từ chối JSON lỗi, khóa trùng hoặc dữ liệu không được hỗ trợ. Không tải lên mạng, không tự phục hồi vào kho học. Reload sẽ xóa bản xem.</p>
      <label htmlFor="backup-file">Chọn tệp JSON</label>
      <input ref={fileInput} id="backup-file" type="file" accept=".json,application/json" disabled={busy} onChange={e=>{
        const file=e.currentTarget.files?.[0];
        e.currentTarget.value='';
        if(file)void open(file);
      }}/>
      {busy && <><p role="status">Đang kiểm tra tệp...</p><p><button type="button" onClick={e=>{dismissFocus.current=captureBackupDismissFocus(e.currentTarget,fileInput.current);cancel()}}>Hủy kiểm tra tệp</button></p><p>Hủy chỉ bỏ qua kết quả đang chờ; trình duyệt có thể vẫn đang đọc tệp. Không xóa bản xem trước.</p></>}
      {message && <p role="status">{message}</p>}
      {error && <p role="alert">{error}</p>}
      {preview && <><p>Đã gặp {preview.seen.length} mẫu từ · {preview.reviewLog.length} lượt ôn FSRS.</p><Link to="/review">Xem lịch ôn</Link></>}
      {(preview || busy || error) && <p><button type="button" onClick={e=>{dismissFocus.current=captureBackupDismissFocus(e.currentTarget,fileInput.current);clear()}}>Xóa bản xem</button></p>}
    </section>
  </>;
}

function NotFound() {
  return <><h1>Không tìm thấy trang</h1><Link to="/">Về Hôm nay</Link></>;
}

function App() {
  const [study,setStudy]=useState<StudyStore|null>(null);
  const studyRef=useRef<StudyStore|null>(null);
  const [checkpoint,setCheckpoint]=useState<{revision:number;localRevision:number|null}>({revision:0,localRevision:null});
  const [checkpointBusy,setCheckpointBusy]=useState(false);
  const [checkpointMessage,setCheckpointMessage]=useState('');
  const [checkpointError,setCheckpointError]=useState('');
  const operation=useRef(false);
  const [autoSave,setAutoSave]=useState(false);
  const autoSaveRef=useRef(false);
  function stopAutoSave(){autoSaveRef.current=false;setAutoSave(false)}
  function toggleAutoSave(enabled:boolean){
    if(enabled&&(!studyRef.current||operation.current||checkpoint.revision===0||checkpointError))return;
    autoSaveRef.current=enabled;setAutoSave(enabled);
  }
  const localCheckpoint=checkpointAvailable();
  function startStudy(source?:StateV3,revision=0){
    if(studyRef.current)return;
    const next=createStudyStore(catalog,source);
    stopAutoSave();
    studyRef.current=next;setStudy(next);
    setCheckpoint({revision,localRevision:revision>0?0:null});
    setCheckpointMessage('');setCheckpointError('');
  }
  function endStudy(){
    const current=studyRef.current;
    if(!current||operation.current)return;
    if(!window.confirm('Kết thúc sẽ bỏ phiên trong bộ nhớ; bản đã lưu (nếu có) vẫn giữ nguyên. Bạn đã lưu hoặc tải JSON cần thiết?'))return;
    stopAutoSave();
    current.close();studyRef.current=null;setStudy(null);
    setCheckpoint({revision:0,localRevision:null});setCheckpointMessage('');setCheckpointError('');
  }
  async function resumeCheckpoint(){
    if(operation.current||studyRef.current||!localCheckpoint)return;
    operation.current=true;setCheckpointBusy(true);setCheckpointError('');setCheckpointMessage('');
    try{
      const saved=await loadCheckpoint(catalog);
      if(!saved){setCheckpointMessage('Chưa có tiến độ lưu trên thiết bị.');return}
      startStudy(saved.state,saved.revision);
      setCheckpointMessage('Đã mở tiến độ lưu trên thiết bị.');
    }catch{setCheckpointError('Không đọc được kho thử nghiệm. Không tạo phiên thay thế hoặc sửa dữ liệu. Hãy giữ bản JSON dự phòng.')}
    finally{operation.current=false;setCheckpointBusy(false)}
  }
  const checkpointStudy=useCallback(async()=>{
    const current=studyRef.current;
    if(!current||current!==study||operation.current||!localCheckpoint)return;
    if(current.getSnapshot().revision===checkpoint.localRevision)return;
    operation.current=true;setCheckpointBusy(true);setCheckpointError('');setCheckpointMessage('');
    try{
      // Capture the exact RAM revision being saved. Changes during this write
      // remain dirty and are eligible for a later checkpoint, never marked saved.
      const base=structuredClone(current.getSnapshot());
      const saved=await saveCheckpoint(catalog,checkpoint.revision,base.state);
      setCheckpoint({revision:saved.revision,localRevision:base.revision});
      setCheckpointMessage('Đã lưu tiến độ trên thiết bị.');
    }catch(e){
      autoSaveRef.current=false;setAutoSave(false);
      setCheckpointError((e instanceof Error&&e.name==='RevisionConflict'
        ?'Xung đột tiến độ: bản lưu đã thay đổi hoặc phiên này chưa mở bản đã lưu. Không ghi đè. Hãy tải JSON phiên này, kết thúc rồi mở tiến độ đã lưu.'
        :'Không lưu được tiến độ. Phiên trong bộ nhớ vẫn còn; hãy tải JSON dự phòng.')+' Tự động lưu đã tắt.');
    }finally{operation.current=false;setCheckpointBusy(false)}
  },[study,localCheckpoint,checkpoint.revision,checkpoint.localRevision]);
  const saveAutomatically=useCallback(async()=>{
    if(autoSaveRef.current)await checkpointStudy();
  },[checkpointStudy]);
  const [preview,setPreview]=useState<StateV3 | null>(null);
  const [busy,setBusy]=useState(false);
  const [message,setMessage]=useState('');
  const [error,setError]=useState('');
  const [reader]=useState(createBackupPreviewReader);
  async function open(file: File) {
    setBusy(true);setError('');setMessage('');
    await reader.open(file,MAX_BACKUP_BYTES,bytes=>validatePreserved(parseStrict(bytes),catalog),outcome=>{
      setBusy(false);
      if(outcome.kind==='oversize'){
        setError('Tệp quá 5 MiB, vượt giới hạn của trình xem bản sao hiện tại. Chưa kiểm tra nội dung; hãy giữ nguyên tệp gốc. Bản xem trước (nếu có) được giữ nguyên.');
      }else if(outcome.kind==='invalid'){
        setError('Tệp không hợp lệ, có dữ liệu không được hỗ trợ hoặc không đọc được. Hãy giữ bản gốc. Bản xem trước (nếu có) được giữ nguyên.');
      }else{
        setPreview(outcome.preview);
        setMessage('Bản sao hợp lệ. Chỉ xem trong bộ nhớ.');
      }
    });
  }
  function cancelOpen(){
    if(!reader.cancel())return;
    setBusy(false);setError('');setMessage('Đã hủy kiểm tra tệp. Bản xem trước (nếu có) được giữ nguyên.');
  }
  function clear() {
    reader.cancel();setPreview(null);setBusy(false);setMessage('');setError('');
  }
  return <>
    <button type="button" className="skip-to-main" onClick={focusMain}>Bỏ qua điều hướng, tới nội dung chính</button>
    <header><img src={logo} alt="" width="44" height="44"/><div><strong>PHAN VĂN THẮNG</strong><small>{PREVIEW_BUILD_ID.toUpperCase()} · Architecture Preview</small></div></header>
    <aside className="notice">Bản thử nghiệm độc lập · Tự động lưu chỉ khi được bật · Chưa phải bản phát hành.</aside>
    {import.meta.env.MODE==='pwa'&&<PwaStatus/>}
    <nav aria-label="Điều hướng chính">{navigation.map(([url,label])=><NavLink key={url} to={url} end={url==='/'}>{label}</NavLink>)}</nav>
    {study&&<StudyGuard store={study} savedLocalRevision={checkpoint.localRevision} available={localCheckpoint} enabled={autoSave} busy={checkpointBusy} error={checkpointError} save={saveAutomatically}/>}
    <RouteFocus/>
    <main id="main" tabIndex={-1} aria-label="Nội dung chính">
      <Routes>
        <Route path="/" element={<><Today preview={preview}/><section className="panel"><h2>Học thử tương tác</h2><p>Học, kiểm tra và ôn FSRS trên phiên riêng. Không thay đổi bản sao gốc hay kho học cũ.</p><Link className="primary" to="/study">{study?"Tiếp tục phiên học":"Mở phiên học thử"}</Link></section></>}/>
        <Route path="/path" element={<PathView/>}/>
        <Route path="/lesson/:lessonId" element={<LessonRoute/>}/>
        <Route path="/writing/:wordId" element={<WritingRoute studyActive={study!==null}/>}/>
        <Route path="/review" element={<><Review preview={preview}/><section className="panel"><h2>Ôn tương tác</h2><Link to="/study">Ôn FSRS trong phiên học thử</Link></section></>}/>
        <Route path="/assessment" element={<AssessmentList/>}/>
        <Route path="/assessment/:lessonId" element={<QuizRoute/>}/>
        <Route path="/profile" element={<><Profile preview={preview} busy={busy} message={message} error={error} open={open} clear={clear} cancel={cancelOpen}/><section className="panel"><h2>Phiên học thử</h2><Link to="/study">{study?"Tiếp tục phiên học":"Mở phiên học thử"}</Link></section></>}/>
        <Route path="/study" element={study?<StudyHub catalog={catalog} store={study} end={endStudy} checkpoint={{available:localCheckpoint,busy:checkpointBusy,revision:checkpoint.revision,localRevision:checkpoint.localRevision,message:checkpointMessage,error:checkpointError,save:checkpointStudy,autoSave,toggleAutoSave}}/>:<><h1>Phiên học thử</h1><section className="panel"><p>Chỉ học trong bộ nhớ cho đến khi chủ động lưu vào kho thử nghiệm. Không truy cập kho học cũ. Hãy tải JSON dự phòng.</p><div className="study-actions"><button disabled={checkpointBusy} onClick={()=>startStudy()}>Bắt đầu phiên trống</button>{preview&&<button disabled={checkpointBusy} onClick={()=>startStudy(preview)}>Học thử từ bản sao</button>}{localCheckpoint&&<button disabled={checkpointBusy} onClick={()=>void resumeCheckpoint()}>Mở tiến độ đã lưu</button>}</div>{!localCheckpoint&&<p>Lưu trên thiết bị chỉ khả dụng trong preview localhost.</p>}{checkpointBusy&&<p role="status">Đang mở kho thử nghiệm...</p>}{checkpointMessage&&<p role="status">{checkpointMessage}</p>}{checkpointError&&<p role="alert">{checkpointError}</p>}</section><Link to="/profile">Chọn bản sao lưu</Link></>}/>
        <Route path="*" element={<NotFound/>}/>
      </Routes>
    </main>
    <footer>Giáo trình thử nghiệm · Không có chứng nhận HSK.</footer>
  </>;
}

createRoot(document.getElementById('root')!).render(<StrictMode><HashRouter><App/></HashRouter></StrictMode>);
