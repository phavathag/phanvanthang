import {useEffect,useId,useRef,useState,useSyncExternalStore} from 'react';
import {Link,useLocation} from 'react-router';
import {gradeLesson,isUnlocked,mistakeNotebook,planSession,recordAttempt,type Catalog,type Lesson} from '../../src/core/learning';
import {enrollWord,reviewStats,type Rating,type StateV3} from '../../src/review/state';
import type {Snapshot} from '../../src/review/storage';
import {createSession,type ReviewView} from './runtime';
import {learningProjection,type StudyStore} from './study-store';
import {ContentFeedback} from './content-feedback-view';
import {LocalSpeech} from './local-speech';
import {AssessmentQuestions,useAssessmentResultFocus} from './assessment-questions';
import {newAssessmentSeed} from './assessment-order';
import {clearAssessmentChoice} from './assessment-draft';
import {createAssessmentSubmission} from './assessment-submission';
import {FormativePractice} from './formative-practice';
import {emptyFormativeDraft} from './formative-draft';
import type {FormativeRound} from './formative-round';
import {ListeningPractice} from './listening-practice';
import {focusLessonHeading,focusRequestedLesson,focusStudyStatus,studyStatusTarget,focusHistoryBoundary} from './lesson-navigation';
import {reviewProgress,reviewOutcome,reviewUnfinished} from './review-presentation';
import {reviewRatingSummary} from './review-rating-summary';
import {reviewReadiness} from './review-readiness';
import {lessonProgress} from './lesson-progress';
import {wordEnrolled,nextEnrollmentWord,focusWordEnrollment} from './lesson-vocabulary-navigation';
import {nextLessonAfterAssessment} from './next-lesson';
import {assessmentResultText} from './assessment-result';
import {assessmentVocabularyRequirement} from './assessment-vocabulary';
import {focusEnrolledWord} from './enrollment-focus';
import {assessmentHistory,assessmentHistoryPage} from './assessment-history';
import {notebookCoverage} from './notebook-coverage';
import {notebookSelection} from './notebook-selection';
import {notebookFocus,captureNotebookMoveFocus,restoreNotebookMoveFocus} from './notebook-focus';
import {mistakeRecallFeedback} from './mistake-recall';
import {focusClearedChoice} from './choice-clear-focus';
import {reviewStartBlocked,reviewRoundStale,reviewPredictionAllowed,readReviewPredictions} from './review-controls';
import {requestStudyBackup,type BackupRequestOutcome} from './study-backup';
import {MAX_BACKUP_BYTES} from '../../src/backup-input';

const ratings:readonly [Rating,string][]=[[1,'Quên'],[2,'Khó'],[3,'Tốt'],[4,'Dễ']];
const date=(time:number)=>new Date(time).toLocaleString('vi-VN');

/** Mounted above Routes, so navigating between screens never cancels an
 * opted-in save. Timers are cancelled on new revisions, disable or unmount.
 * A failed write disables autosave in App; there is no retry/rebase loop. */
export function StudyGuard({store,savedLocalRevision,available,enabled,busy,error,save}:{
  store:StudyStore;savedLocalRevision:number|null;available:boolean;enabled:boolean;busy:boolean;error:string;save:()=>Promise<void>
}) {
  const base=useSyncExternalStore(store.subscribe,store.getSnapshot);
  const dirty=savedLocalRevision!==base.revision;
  const {pathname}=useLocation();
  const target=studyStatusTarget(available);
  useEffect(()=>{
    if(!dirty&&!busy)return;
    const warn=(e:BeforeUnloadEvent)=>{e.preventDefault();e.returnValue='';};
    window.addEventListener('beforeunload',warn);
    return ()=>window.removeEventListener('beforeunload',warn);
  },[dirty,busy]);
  useEffect(()=>{
    if(!available||!enabled||busy||!dirty||error)return;
    const timer=window.setTimeout(()=>void save(),1000);
    return ()=>window.clearTimeout(timer);
  },[available,enabled,busy,dirty,error,base.revision,save]);
  return <aside className="notice save-notice" aria-label="Trạng thái lưu phiên">
    <p data-testid="global-save-state" role="status" aria-atomic="true">
      {!available?'Chỉ lưu trong bộ nhớ — hãy tải JSON dự phòng.':error?'Lưu lỗi — phiên trong bộ nhớ vẫn còn.':busy?'Đang lưu tiến độ...':savedLocalRevision===null?'Phiên chưa được lưu trên thiết bị.':dirty?'Có thay đổi chưa lưu.':'Đã lưu tiến độ.'}
      {' · '}{available?(enabled?'Tự động lưu bật.':'Tự động lưu tắt.'):'Không hỗ trợ lưu thiết bị tại địa chỉ này.'}
    </p>
    <Link className="save-status-link" to="/study" state={{studyStatusTarget:target}} onClick={event=>{
      // Stay in the mounted StudyHub and keep unsubmitted practice drafts.
      if(pathname==='/study'&&!event.defaultPrevented&&event.button===0&&!event.metaKey&&!event.altKey&&!event.ctrlKey&&!event.shiftKey&&
        focusStudyStatus(document.getElementById('main'),target))event.preventDefault();
    }}>Kiểm tra trạng thái lưu</Link>
  </aside>;
}
function StudyLesson({catalog,store,base,lesson,active,focusRequest,onOpenLesson}:{catalog:Catalog;store:StudyStore;base:Snapshot;lesson:Lesson;active:boolean;focusRequest:number;onOpenLesson:(id:string)=>void}) {
  const lessonRoot=useRef<HTMLElement>(null);
  const headingPrefix=useId();
  const headings={top:headingPrefix+'-top',words:headingPrefix+'-words',practice:headingPrefix+'-practice',listen:headingPrefix+'-listen',assessment:headingPrefix+'-assessment'};
  const jump=(id:string)=>focusLessonHeading(lessonRoot.current,id);
  const returnTop=()=>jump(headings.top);
  const [seed,setSeed]=useState(()=>newAssessmentSeed());
  const [submission]=useState(createAssessmentSubmission);
  const formativeDraft=useRef(emptyFormativeDraft<FormativeRound>());
  const [answers,setAnswers]=useState<Record<string,number>>({});
  const [result,setResult]=useState<ReturnType<typeof gradeLesson>|null>(null);
  const [historyPage,setHistoryPage]=useState(0);
  const historyStatusRef=useRef<HTMLParagraphElement>(null);
  const resultFocus=useAssessmentResultFocus<HTMLParagraphElement>(result);
  const handledLessonFocus=useRef(0);
  useEffect(()=>{
    handledLessonFocus.current=focusRequestedLesson(lessonRoot.current,headings.top,active,focusRequest,handledLessonFocus.current);
  },[active,focusRequest,headings.top]);
  const [error,setError]=useState('');
  const state=base.state;
  const progress=learningProjection(catalog,state);
  // Retain assessment and the parked formative draft; unmount DOM, speech and IME.
  if(!active)return null;
  if(!isUnlocked(catalog,progress,lesson.id))return <p role="alert">Bài học đang khóa.</p>;
  const history=assessmentHistoryPage(lesson.id,state.attempts,historyPage);
  function moveHistory(step:-1|1,origin:HTMLButtonElement){
    const next=history.page+step;
    if(next<0||next>=history.pageCount)return;
    focusHistoryBoundary(historyStatusRef.current,origin,history.page,history.pageCount,step);
    setHistoryPage(next);
  }
  const vocabProgress=lessonProgress(lesson,state,true);
  const nextWord=nextEnrollmentWord(lesson.words,state);
  const nextLesson=nextLessonAfterAssessment(catalog.lessons,lesson.id,state.completed,result!==null,id=>isUnlocked(catalog,progress,id));
  const nextLessonDescription=headingPrefix+'-next-lesson';
  const enrollmentProgressId=headingPrefix+'-enrollment-progress';
  const assessmentVocabularyId=headingPrefix+'-assessment-vocabulary';
  const assessmentWords=assessmentVocabularyRequirement(lesson.words,state.seen);
  const enrollmentId=(id:string)=>headingPrefix+'-enroll-'+id;
  function enroll(id:string,origin:HTMLButtonElement) {
    const wasFocused=origin.ownerDocument.activeElement===origin;
    setError('');
    try{store.commit(base,s=>enrollWord(catalog,s,id,Date.now()))}
    catch{setError('Không cập nhật được phiên. Hãy thử lại.');return;}
    focusEnrolledWord(lessonRoot.current,origin,wasFocused);
  }
  function submit(){
    if(!active||result!==null||!submission.canEdit()||lesson.questions.some(q=>answers[q.id]===undefined))return;
    setError('');
    try{
      const written=submission.run(()=>{
        const picks=lesson.questions.map(q=>answers[q.id]);
        const grade=gradeLesson(lesson,picks);
        store.commit(base,s=>{
          const next=recordAttempt(catalog,learningProjection(catalog,s),lesson.id,picks,Date.now(),true).state;
          return {...s,attempts:next.attempts,completed:next.completed};
        });
        return grade;
      });
      if(written.ok){setResult(written.result);setHistoryPage(0);}
    }catch{setError('Không ghi được bài kiểm tra vào phiên. Hãy thử lại.')}
  }
  function retryAssessment(){
    if(!active||result===null)return;
    const next=newAssessmentSeed(seed);
    if(!submission.reset())return;
    setError('');setSeed(next);setResult(null);setAnswers({});
  }
  return <section className="panel" ref={lessonRoot} aria-labelledby={headings.top} data-testid="study-lesson">
    <h2 id={headings.top} tabIndex={-1} data-lesson-heading="">{lesson.title}</h2>
    <p>{lesson.objective}</p>
    <div className="study-actions lesson-jump" role="group" aria-label="Đi nhanh trong bài học">
      <button type="button" onClick={()=>jump(headings.words)}>Đến từ vựng</button>
      <button type="button" onClick={()=>jump(headings.practice)}>Đến luyện tập</button>
      <button type="button" onClick={()=>jump(headings.listen)}>Đến luyện nghe</button>
      <button type="button" onClick={()=>jump(headings.assessment)}>Đến kiểm tra cuối bài</button>
    </div>
    {lesson.intro?.map((line,i)=><p key={i}>{line}</p>)}
    <h3 id={headings.words} tabIndex={-1} data-lesson-heading="">Từ vựng và nghe mẫu</h3>
    <LocalSpeech words={lesson.words}/>
    <p>Đã gặp {vocabProgress.seen}/{vocabProgress.total} mẫu từ. Đánh dấu đã học để đưa từ vào lịch ôn.</p>
    <p id={enrollmentProgressId} role="status" aria-atomic="true" data-testid="study-vocab-enrollment">Đã đánh dấu {vocabProgress.scheduled}/{vocabProgress.total} mẫu từ.</p>
    <p>Đi nhanh chỉ chuyển đến nút đánh dấu tiếp theo, không tự ghi tiến độ.</p>
    <button type="button" aria-describedby={enrollmentProgressId} disabled={nextWord===null} onClick={()=>{if(nextWord!==null)focusWordEnrollment(lessonRoot.current,enrollmentId(nextWord));}}>Đến mẫu từ chưa đánh dấu</button>
    {lesson.words.map(w=><article className="study-word" key={w.id}>
      <strong id={headingPrefix+'-word-'+w.id} className="hanzi" lang="zh-Hans" tabIndex={-1} data-enrollment-focus="">{w.hanzi}</strong>
      {state.pinyin&&<p className="pinyin" lang="zh-Latn-pinyin">{w.pinyin}</p>}<p>{w.meaning} · {w.note}</p>
      <p><Link to={'/writing/'+w.id}>Luyện viết {w.hanzi}</Link></p>
      <button id={enrollmentId(w.id)} data-word-enrollment="" aria-describedby={headingPrefix+'-word-'+w.id} disabled={wordEnrolled(state,w.id)} onClick={event=>enroll(w.id,event.currentTarget)}>{wordEnrolled(state,w.id)?'Đã học':'Đánh dấu đã học'}</button>
    </article>)}
    <button className="lesson-return" type="button" aria-label="Về đầu bài từ phần từ vựng" onClick={returnTop}>Về đầu bài</button>
    <FormativePractice key={lesson.id+'-formative'} lesson={lesson} headingId={headings.practice} draft={formativeDraft}/>
    <button className="lesson-return" type="button" aria-label="Về đầu bài từ phần luyện tập" onClick={returnTop}>Về đầu bài</button>
    <ListeningPractice key={lesson.id+'-listening'} lesson={lesson} headingId={headings.listen}/>
    <button className="lesson-return" type="button" aria-label="Về đầu bài từ phần luyện nghe" onClick={returnTop}>Về đầu bài</button>
    <h3 id={headings.assessment} tabIndex={-1} data-lesson-heading="">Kiểm tra cuối bài</h3>
    <p>Hoàn thành khi đã học đủ từ và đạt ít nhất {lesson.passCount}/{lesson.questions.length} câu. Chỉ ghi vào phiên thử.</p>
    <p id={assessmentVocabularyId} role="status" aria-atomic="true" data-testid="assessment-vocabulary-requirement">Điều kiện từ vựng: Đã gặp {assessmentWords.seen}/{assessmentWords.total} mẫu từ. {assessmentWords.missing>0?`Còn thiếu ${assessmentWords.missing} mẫu từ. Bạn vẫn có thể làm kiểm tra.`:'Đã đủ điều kiện từ vựng; điều kiện điểm được xét riêng.'}</p>
    {assessmentWords.firstUnseenId!==null&&<button type="button" aria-describedby={assessmentVocabularyId} onClick={()=>{const id=assessmentWords.firstUnseenId;if(id!==null)focusWordEnrollment(lessonRoot.current,enrollmentId(id));}}>Đến mẫu từ chưa gặp</button>}
    <p data-testid="assessment-draft-help">Bản nháp kiểm tra giữ trong RAM khi chuyển chức năng trong cùng phiên học và cùng bài. Đổi bài, luyện lại từ sổ tay lỗi sai, rời màn hình hoặc tải lại sẽ bỏ bản nháp; JSON không chứa đáp án chưa ghi. Luyện tập giữ bản nháp riêng trong RAM; luyện nghe bắt đầu lại khi rời khu vực học.</p>
    <AssessmentQuestions lesson={lesson} answers={answers} result={result} seed={seed} namePrefix="study-" onAnswer={(id,n)=>{if(active&&submission.canEdit())setAnswers(old=>({...old,[id]:n}))}} onClear={id=>{if(active&&result===null&&submission.canEdit())setAnswers(old=>clearAssessmentChoice(old,id))}}/>
    {result?<><p role="status" aria-atomic="true" tabIndex={-1} ref={resultFocus} data-testid="study-assessment-result">{assessmentResultText(result,state.completed.includes(lesson.id))}</p><button onClick={retryAssessment}>Làm lại bài trong phiên</button></>:<button disabled={lesson.questions.some(q=>answers[q.id]===undefined)} onClick={submit}>Ghi kết quả bài thử</button>}
    {nextLesson&&<div className="study-actions" data-testid="next-lesson-after-completion">
      <p id={nextLessonDescription}>Bài kế tiếp đã mở khóa: {nextLesson.title}. Hãy ôn từ đến hạn trước khi học tiếp.</p>
      <button type="button" aria-describedby={nextLessonDescription} onClick={()=>onOpenLesson(nextLesson.id)}>Học bài kế tiếp</button>
    </div>}
    <section aria-label="Lịch sử kiểm tra đã ghi">
      <h4>Lịch sử kiểm tra đã ghi</h4>
      <p data-testid="assessment-history-summary">{history.text}</p>
      {history.count>0&&<><p>Tối đa 3 bản ghi mỗi trang, từ lần ghi mới nhất đến cũ nhất. Đây không phải điểm thi HSK.</p>
        <ul data-testid="assessment-history-recent">{history.recent.map(entry=><li key={entry.number}>{entry.text}</li>)}</ul>
        {history.pageCount>1&&<>
          <p role="status" aria-atomic="true" ref={historyStatusRef} tabIndex={-1} data-testid="assessment-history-page">Trang {history.page+1}/{history.pageCount}</p>
          <div className="study-actions" role="group" aria-label="Chuyển trang lịch sử kiểm tra">
            <button type="button" disabled={history.page===0} onClick={event=>moveHistory(-1,event.currentTarget)}>Xem bản ghi mới hơn</button>
            <button type="button" disabled={history.page+1>=history.pageCount} onClick={event=>moveHistory(1,event.currentTarget)}>Xem bản ghi cũ hơn</button>
          </div>
        </>}</>}
    </section>
    {error&&<p role="alert">{error}</p>}
    <ContentFeedback lesson={lesson} kind="word"/>
    <ContentFeedback lesson={lesson} kind="question"/>
    <button className="lesson-return" type="button" aria-label="Về đầu bài từ phần kiểm tra" onClick={returnTop}>Về đầu bài</button>
  </section>;
}

/** Read-only estimate for an idle review round; refresh never touches the store. */
function ReviewReadinessPanel({catalog,progress}:{catalog:Catalog;progress:ReturnType<typeof learningProjection>}) {
  const [,refresh]=useState(0);
  const now=Date.now();
  const readiness=reviewReadiness(planSession(catalog,progress,now),progress.cards,now);
  return <div data-testid="review-readiness">
    <div role="status" aria-atomic="true" data-testid="review-readiness-status">
      <p data-testid="review-due-estimate">Có {readiness.due} thẻ đến hạn; dự kiến {readiness.planned} thẻ trong lượt mới.</p>
      {readiness.remaining>0&&<p>Còn {readiness.remaining} thẻ đến hạn ngoài lượt dự kiến.</p>}
      {readiness.due===0&&<p data-testid="review-next-due">{readiness.nextDue===null?'Chưa có thẻ ôn đủ điều kiện.':`Lịch ôn tiếp theo: ${date(readiness.nextDue)}.`}</p>}
      <p data-testid="review-estimate-at">Tính lúc: {date(now)}.</p>
    </div>
    <p>Ước tính theo thời điểm hiển thị; lượt ôn được xác định lại khi bắt đầu. Luyện tự do không phụ thuộc ngày đến hạn.</p>
    <button type="button" onClick={()=>refresh(n=>n+1)}>Cập nhật ước tính</button>
  </div>;
}

function SmartReview({catalog,store,active,baseRevision,projection}:{catalog:Catalog;store:StudyStore;active:boolean;baseRevision:number;projection:ReturnType<typeof learningProjection>}) {
  const [session,setSession]=useState<ReturnType<typeof createSession>|null>(null);
  const [view,setView]=useState<ReviewView|null>(null);
  const [choices,setChoices]=useState<{rating:Rating;due:number}[]>([]);
  const [busy,setBusy]=useState(false);
  const [stopped,setStopped]=useState(false);
  const [roundRevision,setRoundRevision]=useState<number|null>(null);
  const pending=useRef(false);
  const [error,setError]=useState('');
  const cardRef=useRef<HTMLElement>(null);
  const answerFocus=useRef<HTMLDivElement>(null);
  const nextFocus=useRef<HTMLButtonElement>(null);
  const doneFocus=useRef<HTMLParagraphElement>(null);
  const focusRequested=useRef(false);
  const modeHelpId=useId();
  const startBlocked=reviewStartBlocked(view,stopped,busy);
  const stale=reviewRoundStale(view,stopped,busy,roundRevision,baseRevision);
  const unavailable=!!view?.conflict||stale;
  const predictionAllowed=reviewPredictionAllowed(view,stopped,busy,stale);
  const changed=()=>reviewRoundStale(view,stopped,busy,roundRevision,store.getSnapshot().revision);
  useEffect(()=>{
    if(!active){focusRequested.current=false;return;}
    if(!focusRequested.current||busy||!view)return;
    focusRequested.current=false;
    // Do not steal focus from another control while an async rating completes.
    const target=stopped||view.done?doneFocus.current:view.revealed?answerFocus.current:nextFocus.current;
    target?.focus();
  },[view,busy,stopped,active]);
  function start(mode:'due'|'free'){
    if(!active||pending.current||startBlocked)return;
    setError('');
    try{const initialSnapshot=store.getSnapshot();const next=createSession(catalog,initialSnapshot,store,mode);const initial=next.view();setRoundRevision(initialSnapshot.revision);setChoices([]);setStopped(false);setSession(next);focusRequested.current=true;setView(initial)}
    catch{setError('Không thể mở phiên ôn. Kiểm tra dữ liệu và đồng hồ thiết bị.')}
  }
  function stop(){
    if(!active||pending.current||busy||!view||view.done||stopped)return;
    // Keep the completed results visible; abandoning the current card is not a rating.
    setSession(null);setChoices([]);setStopped(true);setError('');focusRequested.current=true;
  }
  function loadPredictions(current:NonNullable<typeof session>):boolean {
    setChoices([]);
    try{setChoices(readReviewPredictions(current.preview()));return true}
    catch{setError('Không thể dự báo lịch ôn. Hãy kiểm tra đồng hồ thiết bị rồi thử lại. Chưa ghi đánh giá.');return false}
  }
  function reveal(){
    if(!active||!session||pending.current||unavailable||changed()||!view||view.done||view.revealed||stopped)return;
    setError('');setChoices([]);
    try{
      const next=session.reveal();focusRequested.current=true;setView(next);
      if(next.mode==='due')loadPredictions(session);
    }catch{setError('Không thể mở đáp án.')}
  }
  function retryPredictions(){
    if(!active||!session||pending.current||!predictionAllowed||changed()||choices.length!==0)return;
    setError('');
    if(loadPredictions(session))answerFocus.current?.focus();
  }
  async function rate(rating:Rating){
    if(!active||!session||pending.current||!predictionAllowed||changed()||choices.length!==4||!choices.some(c=>c.rating===rating))return;
    pending.current=true;setBusy(true);setError('');
    try{
      const next=await session.rate(rating);
      // Bind to the transaction's own snapshot, not a later store revision.
      setRoundRevision(session.snapshot().revision);
      const active=document.activeElement;
      focusRequested.current=active===document.body||!!cardRef.current?.contains(active);
      setView(next);setChoices([]);
    }
    catch{
      // The previous prediction may no longer be valid (for example, clock rollback).
      // A failed rating must not leave old predictions available for another write.
      setChoices([]);setView(session.view());
      const active=document.activeElement;
      focusRequested.current=active===document.body||!!cardRef.current?.contains(active);
      setError('Chưa ghi được đánh giá. Không tự chuyển sang thẻ tiếp theo. Nếu lượt ôn còn hợp lệ, hãy thử lại dự báo lịch ôn.');
    }
    finally{pending.current=false;setBusy(false)}
  }
  function nextFree(){
    if(!active||pending.current||unavailable||changed())return;
    try{if(session){const next=session.nextFree();focusRequested.current=true;setView(next)}}
    catch{setError('Hãy xem đáp án trước khi tiếp tục.')}
  }
  // The review view deliberately hides the answer until reveal. Resolve the
  // speech text from the validated catalog, never from learner-supplied text.
  const speechWord=active&&view?.revealed&&!view.done&&!stopped&&!busy&&!unavailable
    ?catalog.lessons.flatMap(l=>l.words).find(w=>w.id===view.word?.id)
    :undefined;
  const progress=view?reviewProgress(view):null;
  const ratingSummary=view&&(view.done||stopped)?reviewRatingSummary(view):null;
  const unfinished=view&&stopped?reviewUnfinished(view):null;
  // Retain only round state within the mounted StudyHub. Unmount speech and all controls while away.
  if(!active)return null;
  return <section className="panel">
    <h2>Smart Review · FSRS-6</h2>
    <p>Ôn đến hạn dùng lịch thật từ ts-fsrs 5.4.2 trong phiên thử. Luyện tự do không đổi lịch. Chuyển chức năng trong phiên này giữ lượt ôn trong RAM; nếu tiến độ thay đổi, cần kết thúc lượt cũ. Rời màn hình Phiên học thử hoặc tải lại trang không khôi phục lượt ôn. Các đánh giá đã ghi vẫn được giữ khi kết thúc lượt.</p>
    {!startBlocked&&<ReviewReadinessPanel catalog={catalog} progress={projection}/>}
    <p id={modeHelpId} data-testid="review-mode-help">{startBlocked?'Hãy hoàn tất hoặc kết thúc lượt ôn hiện tại trước khi bắt đầu lượt mới.':'Chọn chế độ để bắt đầu lượt ôn.'}</p>
    <div className="study-actions" role="group" aria-label="Bắt đầu lượt ôn" aria-describedby={modeHelpId}><button disabled={startBlocked} onClick={()=>start('due')}>Ôn đến hạn</button><button disabled={startBlocked} onClick={()=>start('free')}>Luyện tự do</button></div>
    {view&&<section className="review-card" aria-label="Thẻ ôn" ref={cardRef}>
      <p className="review-mode">{view.mode==='due'?'Ôn đến hạn · FSRS-6':'Luyện tự do · Không đổi lịch'}</p>
      {progress&&<div className="review-progress">
        <p data-testid="review-progress">{progress.text}</p>
        {progress.total>0&&<progress aria-label="Tiến độ lượt ôn" max={progress.total} value={progress.completed}/>}
      </div>}
      {view.done||stopped?<><p role="status" tabIndex={-1} ref={doneFocus}>{stopped?'Đã kết thúc lượt ôn.':view.total===0?'Không có thẻ phù hợp.':'Đã hoàn thành phiên ôn.'}</p><p data-testid="review-outcome">{reviewOutcome(view)}</p>
        {unfinished&&<p data-testid="review-unfinished">{unfinished}</p>}
        {ratingSummary&&<section aria-label="Tự đánh giá lượt ôn" data-testid="review-rating-summary">
          <h3>Tự đánh giá trong lượt ôn này</h3>
          <ul aria-label="Số lượt theo mức tự đánh giá">
            {ratings.map(([rating,label])=><li key={rating} data-rating={rating}>{label}: {ratingSummary.counts[rating]} lượt</li>)}
          </ul>
          <p data-testid="review-rating-earliest">Mốc ôn sớm nhất được ghi khi đánh giá trong lượt này: {date(ratingSummary.earliestDue)}.</p>
          <p>Đây là các mức nhớ bạn đã chọn, không phải điểm trình độ hay lịch ôn hiện tại của toàn bộ thẻ.</p>
        </section>}</>:<>
        <p>Thẻ {view.index+1}/{view.total}</p>
        <div className="hanzi" lang="zh-Hans">{view.word?.hanzi}</div>
        {!view.revealed?<button ref={nextFocus} disabled={busy||unavailable} onClick={reveal}>Hiện đáp án</button>:<>
          <div role="group" aria-label="Đáp án thẻ ôn" tabIndex={-1} ref={answerFocus}>
            <p className="pinyin" lang="zh-Latn-pinyin">{view.word?.pinyin}</p><p><strong>{view.word?.meaning}</strong></p><p>{view.word?.note}</p>
          </div>
          {view.mode==='free'?<button disabled={busy||unavailable} onClick={nextFree}>Thẻ tiếp theo</button>:<>
            <p>Chọn mức nhớ: Quên (không nhớ), Khó (nhớ nhưng khó), Tốt (nhớ được), Dễ (nhớ dễ dàng). Thời điểm dưới mỗi nút là dự kiến; FSRS tính lại khi đánh giá.</p>
            <div className="study-actions review-ratings" role="group" aria-label="Đánh giá mức nhớ">
              {ratings.map(([rating,label])=><button key={rating} disabled={!predictionAllowed||choices.length!==4} onClick={()=>void rate(rating)}>{label}{choices.find(c=>c.rating===rating)&&<small>{date(choices.find(c=>c.rating===rating)!.due)}</small>}</button>)}
            </div>
            {predictionAllowed&&choices.length===0&&<button type="button" onClick={retryPredictions}>Thử lại dự báo lịch ôn</button>}
          </>}
          {speechWord&&<LocalSpeech key={speechWord.id} words={[speechWord]}/>}
        </>}
        {unavailable&&<p role="status" data-testid="review-round-conflict">Tiến độ phiên đã thay đổi. Hãy kết thúc lượt này và bắt đầu lượt ôn mới.</p>}
        <button className="review-stop" type="button" disabled={busy} onClick={stop}>Kết thúc lượt ôn</button>
        {busy&&<p role="status">Đang ghi vào phiên...</p>}
      </>}
    </section>}
    {error&&<p role="alert">{error}</p>}
  </section>;
}

/** Active recall without writing a new assessment or review event. */
function MistakePractice({lessonTitle,question,retry,cardRef}:{lessonTitle:string;question:Lesson['questions'][number];retry:()=>void;cardRef?:(node:HTMLElement|null)=>void}) {
  const [revealed,setRevealed]=useState(false);
  const [choice,setChoice]=useState<number|null>(null);
  const answerId=useId();
  const questionId=answerId+'-question',hintId=answerId+'-hint';
  const feedback=mistakeRecallFeedback(choice,question.answer,revealed);
  function clearChoice(button:HTMLButtonElement){
    if(revealed||choice===null)return;
    focusClearedChoice(button,'radio');
    setChoice(null);
  }
  function toggleAnswer(){
    if(revealed)setChoice(null);
    setRevealed(v=>!v);
  }
  return <article ref={cardRef} className="study-word" data-question-id={question.id}>
    <strong>{lessonTitle}</strong>
    <fieldset className="mistake-options" aria-describedby={hintId} disabled={revealed}>
      <legend id={questionId}>{question.prompt}</legend>
      <p id={hintId}>Chọn đáp án để tự kiểm tra (không bắt buộc)</p>
      <ol>{question.options.map((option,i)=><li key={i}><label className="option"><input type="radio" name={answerId+'-choice'} value={i} checked={choice===i} onChange={()=>setChoice(i)}/><span>{option}</span></label></li>)}</ol>
      <button type="button" aria-describedby={questionId} disabled={choice===null||revealed} onClick={e=>clearChoice(e.currentTarget)}>Bỏ chọn đáp án</button>
    </fieldset>
    <div className="study-actions">
      <button type="button" aria-expanded={revealed} aria-controls={answerId} aria-describedby={questionId} onClick={toggleAnswer}>{revealed?'Ẩn đáp án và giải thích':'Hiện đáp án và giải thích'}</button>
      <button type="button" aria-describedby={questionId} onClick={retry}>Luyện lại bài</button>
    </div>
    <div role="status" aria-atomic="true" data-testid="mistake-recall-status">
      {feedback&&<p data-testid="mistake-recall-feedback">{feedback}</p>}
    </div>
    <div id={answerId} hidden={!revealed}>
      {revealed&&<><p>Đáp án: {question.options[question.answer]}</p><p>{question.explanation}</p></>}
    </div>
  </article>;
}

/** A presentation-only mode; remount on scope/tab changes, never persist a cursor. */
function NotebookPractice({items,countText,detailText,totalMistakes,retry}:{items:ReturnType<typeof mistakeNotebook>;countText:string;detailText:string;totalMistakes:number;retry:(id:string)=>void}){
  const [single,setSingle]=useState(false);
  const [index,setIndex]=useState(0);
  const positionRef=useRef<HTMLParagraphElement>(null);
  const currentCard=useRef<HTMLElement|null>(null);
  const requestFocus=useRef<{index:number;previous:Element}|null>(null);
  const focus=notebookFocus(items,index);
  const visible=single?(focus.item?[focus.item]:[]):items;
  useEffect(()=>{
    const request=requestFocus.current;
    requestFocus.current=null;
    if(single&&request?.index===focus.index)restoreNotebookMoveFocus(positionRef.current,request.previous);
  },[focus.index,single]);
  function changeMode(next:boolean){
    if(next===single)return;
    requestFocus.current=null;
    setIndex(0);
    setSingle(next);
  }
  function move(step:-1|1,button:HTMLButtonElement){
    if(!single||(step===-1?!focus.canPrevious:!focus.canNext))return;
    const next=focus.index+step;
    const previous=captureNotebookMoveFocus(button,currentCard.current);
    requestFocus.current=previous?{index:next,previous}:null;
    setIndex(next);
  }
  return <>
    <div role="status" aria-atomic="true" data-testid="notebook-filter-status">
      <p>{single&&items.length>0?`Phạm vi lọc: ${items.length}/${totalMistakes} câu lỗi sai.`:countText}</p>{detailText&&<p>{detailText}</p>}
    </div>
    {items.length>0&&<>
      <p>Thử nhớ hoặc chọn đáp án trước khi mở giải thích. Ẩn đáp án để thử lại từ đầu. Tự luyện ở đây không ghi điểm hay thay đổi lịch ôn.</p>
      <div className="study-actions" role="group" aria-label="Cách xem câu lỗi sai">
        <button type="button" aria-pressed={!single} onClick={()=>changeMode(false)}>Hiện tất cả câu</button>
        <button type="button" aria-pressed={single} onClick={()=>changeMode(true)}>Ôn từng câu</button>
      </div>
      {single&&<>
        <p>Chuyển câu hoặc chế độ sẽ bỏ lựa chọn và phần giải thích đang mở.</p>
        <p ref={positionRef} tabIndex={-1} role="status" aria-atomic="true" data-testid="notebook-focus-position">Câu {focus.index+1}/{focus.total} trong phạm vi lọc</p>
        <div className="study-actions" role="group" aria-label="Điều hướng ôn từng câu">
          <button type="button" disabled={!focus.canPrevious} onClick={e=>move(-1,e.currentTarget)}>Câu trước</button>
          <button type="button" disabled={!focus.canNext} onClick={e=>move(1,e.currentTarget)}>Câu tiếp</button>
        </div>
      </>}
      {visible.map(({lessonId,lessonTitle,question})=><MistakePractice key={JSON.stringify([single,lessonId,question.id])} lessonTitle={lessonTitle} question={question} retry={()=>retry(lessonId)} cardRef={single?node=>{currentCard.current=node}:undefined}/>)}
    </>}
  </>;
}

type CheckpointControls={available:boolean;busy:boolean;revision:number;localRevision:number|null;message:string;error:string;save:()=>Promise<void>;autoSave:boolean;toggleAutoSave:(enabled:boolean)=>void};
export function StudyHub({catalog,store,end,checkpoint}:{catalog:Catalog;store:StudyStore;end:()=>void;checkpoint:CheckpointControls}) {
  const base=useSyncExternalStore(store.subscribe,store.getSnapshot);
  const [tab,setTab]=useState<'plan'|'learn'|'review'|'mistakes'|'settings'>('plan');
  const [lessonId,setLessonId]=useState(catalog.lessons[0].id);
  const [lessonAttempt,setLessonAttempt]=useState(0);
  const [lessonFocusRequest,setLessonFocusRequest]=useState(0);
  const [mistakeLessonId,setMistakeLessonId]=useState('');
  const [,refreshPlan]=useState(0);
  const pathPrefix=useId();
  const state=base.state;
  const progress=learningProjection(catalog,state);
  const now=Date.now();
  const plan=tab==='plan'?planSession(catalog,progress,now):null;
  // A lesson with no unseen words can still need its assessment before the
  // next lesson unlocks. Keep the planner and persisted state unchanged.
  const pendingAssessment=catalog.lessons.find(l=>isUnlocked(catalog,progress,l.id)&&
    !state.completed.includes(l.id)&&l.words.every(w=>state.seen.includes(w.id)));
  const stats=reviewStats(state,now);
  const lesson=catalog.lessons.find(l=>l.id===lessonId);
  const mistakes=tab==='mistakes'?mistakeNotebook(catalog,progress):[];
  const coverage=tab==='mistakes'?catalog.lessons.map(l=>({lesson:l,detail:notebookCoverage(l.id,state.attempts)})).filter(row=>row.detail.count>0):[];
  const notebook=notebookSelection(coverage,mistakes,mistakeLessonId);
  const [error,setError]=useState('');
  const [backupResult,setBackupResult]=useState<{revision:number;outcome:BackupRequestOutcome}|null>(null);
  const backupOutcome=backupResult?.revision===base.revision?backupResult.outcome:null;
  // Only explicit lesson-entry actions request focus. Generic tab changes retain their focus.
  function openLesson(id:string,retry=false){
    if(!isUnlocked(catalog,progress,id))return;
    setLessonId(id);
    if(retry)setLessonAttempt(n=>n+1);
    setLessonFocusRequest(n=>n+1);
    setTab('learn');
  }
  function exportBackup(){
    const outcome=requestStudyBackup(state,MAX_BACKUP_BYTES);
    setBackupResult({revision:base.revision,outcome});
  }
  function settings(patch:Partial<Pick<StateV3,'minutes'|'pinyin'>>){
    setError('');try{store.commit(base,s=>({...s,...patch}))}catch{setError('Không cập nhật được phiên.')}
  }
  return <>
    <h1>Phiên học thử</h1>
    <p className="notice">Thay đổi nằm trong bộ nhớ đến khi lưu thành công. Hãy kiểm tra trạng thái lưu và tải JSON trước khi thoát. Không thay đổi kho học cũ hay bản sao gốc.</p>
    <p data-testid="study-summary">Đã gặp {state.seen.length} mẫu từ · {state.completed.length} bài hoàn thành · {stats.reviews} lượt ôn FSRS</p>
    <div className="study-actions save-jump" role="group" aria-label="Đi nhanh tới lưu và sao lưu">
      <button type="button" onClick={()=>focusLessonHeading(document.getElementById('main'),'study-save-heading')}>Đến lưu tiến độ</button>
      <button type="button" onClick={()=>focusLessonHeading(document.getElementById('main'),'study-backup-heading')}>Đến sao lưu JSON</button>
    </div>
    <div className="study-actions" role="group" aria-label="Chức năng phiên học">
      {([['plan','Kế hoạch'],['learn','Học bài'],['review','Ôn FSRS'],['mistakes','Lỗi sai'],['settings','Cài đặt']] as const).map(([key,label])=><button key={key} aria-pressed={tab===key} onClick={()=>setTab(key)}>{label}</button>)}
    </div>
    {tab==='plan'&&plan&&<section className="panel"><h2>Kế hoạch hôm nay</h2>
      <div role="status" aria-atomic="true" data-testid="study-plan-status">
        <p data-testid="study-plan-estimate">{state.minutes} phút · {plan.reviewIds.length} thẻ ôn · {plan.newIds.length} từ mới</p>
        <p>Còn {plan.remainingDue} thẻ đến hạn ngoài kế hoạch. Đây là ước tính theo Learning Planner, không phải điểm trình độ.</p>
        <p data-testid="study-plan-at">Tính lúc: {date(now)}.</p>
      </div>
      <p>Hãy cập nhật nếu thời gian đã thay đổi. Lượt ôn được xác định lại khi bắt đầu; cập nhật kế hoạch không thay đổi lượt đang học hoặc ghi tiến độ.</p>
      <button type="button" onClick={()=>refreshPlan(n=>n+1)}>Cập nhật kế hoạch</button>
      {plan.reviewIds.length>0&&<button onClick={()=>setTab('review')}>Ôn trước</button>}
      {plan.lessonId&&<button onClick={()=>openLesson(plan.lessonId!)}>Học bài được đề xuất</button>}
      {pendingAssessment&&<div>
        <p>Đã gặp đủ mẫu từ của {pendingAssessment.title} nhưng chưa hoàn thành bài. Hãy ôn từ đến hạn trước khi kiểm tra.</p>
        <button onClick={()=>openLesson(pendingAssessment.id)}>Tiếp tục bài để kiểm tra</button>
      </div>}
      {!plan.lessonId&&!plan.reviewIds.length&&!pendingAssessment&&<button onClick={()=>setTab('learn')}>Xem bài học</button>}
    </section>}
    {tab==='learn'&&<>
      <section className="panel" aria-label="Lộ trình phiên học"><h2>Lộ trình phiên học</h2>
        <p>Tiến độ phản ánh mẫu từ đã gặp, thẻ ôn hiện có và trạng thái hoàn thành bài trong phiên; không phải mức độ thành thạo hay số thẻ đến hạn.</p>
        {catalog.lessons.map(l=>{
          const unlocked=isUnlocked(catalog,progress,l.id),summary=lessonProgress(l,state,unlocked);
          const history=assessmentHistory(l.id,state.attempts);
          const current=lessonId===l.id,descriptionId=pathPrefix+'-'+l.id,historyId=descriptionId+'-assessment';
          return <div key={l.id} data-testid="study-path-row" data-lesson-id={l.id}>
            <button disabled={!unlocked} aria-current={current?'true':undefined} aria-describedby={descriptionId+' '+historyId} onClick={()=>openLesson(l.id)}>{l.title}{summary.status==='completed'?' · Hoàn thành':summary.status==='locked'?' · Đang khóa':''}</button>
            <p id={descriptionId} data-testid="study-path-progress">{current?'Đang xem · ':''}{summary.text}</p>
            <p id={historyId} data-testid="study-path-assessment">{history.text}</p>
          </div>;
        })}
      </section>
    </>}
    {lesson&&<StudyLesson key={lesson.id+':'+lessonAttempt} catalog={catalog} store={store} base={base} lesson={lesson} active={tab==='learn'} focusRequest={lessonFocusRequest} onOpenLesson={openLesson}/>}
    <SmartReview catalog={catalog} store={store} active={tab==='review'} baseRevision={base.revision} projection={progress}/>
    {tab==='mistakes'&&<section className="panel" aria-label="Sổ tay lỗi sai"><h2>Sổ tay lỗi sai</h2>
      <p>{mistakes.length} câu cần luyện lại từ lần kiểm tra gần nhất có dữ liệu chi tiết.</p>
      <h3>Phạm vi dữ liệu lỗi sai</h3>
      <p>Chỉ liệt kê bài có bản ghi. Không có chi tiết không đồng nghĩa với không mắc lỗi.</p>
      {coverage.length===0?<p data-testid="notebook-coverage-empty">Chưa có lần kiểm tra đã ghi.</p>:<ul aria-label="Dữ liệu lỗi sai theo bài">
        {coverage.map(({lesson:l,detail})=><li key={l.id} data-testid="notebook-coverage-row" data-lesson-id={l.id}><strong>{l.title}</strong><p>{detail.text}</p></li>)}
      </ul>}
      {coverage.length>0&&<label>Lọc câu lỗi theo bài <select value={notebook.lessonId} onChange={e=>setMistakeLessonId(e.target.value)}>
        <option value="">Tất cả bài</option>
        {coverage.map(({lesson:l})=><option key={l.id} value={l.id}>{l.title}</option>)}
      </select></label>}
      <NotebookPractice key={notebook.lessonId} items={notebook.visible} countText={notebook.countText} detailText={notebook.detailText} totalMistakes={mistakes.length} retry={id=>openLesson(id,true)}/>
    </section>}
    {tab==='settings'&&<section className="panel"><h2>Cài đặt phiên</h2><label>Phút mỗi buổi <select value={state.minutes} onChange={e=>settings({minutes:Number(e.target.value)})}>{[10,15,20,25,30].map(n=><option key={n} value={n}>{n}</option>)}</select></label><label className="toggle"><input type="checkbox" checked={state.pinyin} onChange={e=>settings({pinyin:e.target.checked})}/> Hiện Pinyin trong bài học</label>{error&&<p role="alert">{error}</p>}</section>}
    <section className="panel" aria-label="Lưu tiến độ"><h2 id="study-save-heading" tabIndex={-1} data-lesson-heading="">Lưu tiến độ trên thiết bị</h2>
      <p>Kho IndexedDB thử nghiệm riêng, không đồng bộ với Alpha/V3 cũ. Bản lưu có thể bị trình duyệt xóa; luôn giữ JSON dự phòng.</p>
      {checkpoint.available?<><p data-testid="checkpoint-state">{checkpoint.revision>0?'Revision đã lưu: '+checkpoint.revision:'Chưa lưu trên thiết bị'} · {checkpoint.localRevision===base.revision?'Phiên đã được lưu':'Có dữ liệu phiên chưa lưu'}</p>
        <button disabled={checkpoint.busy||checkpoint.localRevision===base.revision} onClick={()=>void checkpoint.save()}>Lưu tiến độ trên thiết bị</button>
        <label className="toggle"><input type="checkbox" checked={checkpoint.autoSave} disabled={checkpoint.busy||checkpoint.revision===0||!!checkpoint.error} onChange={e=>checkpoint.toggleAutoSave(e.target.checked)}/> Tự động lưu trong phiên này</label>
        <p>Tắt mặc định mỗi phiên. Lưu hoặc mở tiến độ trước khi bật; tự động lưu sau khi ngừng thay đổi khoảng 1 giây. Nếu lỗi hoặc xung đột, tự tắt và giữ bản RAM. Không bảo đảm lưu khi tắt ứng dụng đột ngột.</p>
        {checkpoint.busy&&<p role="status">Đang lưu tiến độ...</p>}
        {checkpoint.message&&<p role="status">{checkpoint.message}</p>}
        {checkpoint.error&&<p role="alert">{checkpoint.error}</p>}
      </>:<p>Chỉ khả dụng trong preview localhost. Hãy dùng JSON để lưu phiên.</p>}
    </section>
    <section className="panel"><h2 id="study-backup-heading" tabIndex={-1} data-lesson-heading="">Sao lưu phiên thử</h2><p>Revision phiên {base.revision}. Tệp V3 có lịch sử ôn thật của phiên, có thể kiểm tra bằng trình xem bản sao.</p><div className="study-actions"><button type="button" aria-describedby="study-backup-status" onClick={exportBackup}>Tải JSON phiên học</button><button disabled={checkpoint.busy} onClick={end}>Kết thúc phiên học</button></div>
      <p id="study-backup-status" role="status" aria-atomic="true" data-testid="study-backup-status">{backupOutcome==='requested'?'Đã gửi yêu cầu tải JSON. Hãy kiểm tra tệp đã tải; yêu cầu này không xác nhận đã lưu tiến độ.':backupOutcome==='requested-oversize'?'Đã gửi yêu cầu tải JSON đầy đủ. Tệp vượt giới hạn 5 MiB của trình xem bản sao hiện tại; chưa thể mở lại bằng trình này. Hãy giữ tệp gốc và dữ liệu đã lưu, không cắt hoặc xóa lịch sử. Yêu cầu tải không xác nhận đã lưu tiến độ.':backupOutcome==='failed'?'Chưa gửi được yêu cầu tải JSON. Dữ liệu phiên vẫn còn; hãy kiểm tra trình duyệt và thử lại khi sẵn sàng.':''}</p>
      <p><Link to="/">Về Hôm nay (giữ phiên trong bộ nhớ)</Link></p></section>
  </>;
}
