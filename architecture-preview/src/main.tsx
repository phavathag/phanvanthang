import { StrictMode, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter, Link, NavLink, Route, Routes, useLocation, useParams } from 'react-router';
import rawCatalog from '../../content/foundation.json';
import { gradeLesson, readCatalog, type Lesson } from '../../src/core/learning';
import logo from '../../assets/app-icon.svg';
import './style.css';

const catalog = readCatalog(rawCatalog);
const navigation = [
  ['/', 'Hôm nay'], ['/path', 'Lộ trình'], ['/review', 'Ôn tập'],
  ['/assessment', 'Kiểm tra'], ['/profile', 'Cá nhân'],
] as const;

function RouteFocus() {
  const { pathname } = useLocation();
  useEffect(() => { document.getElementById('main')?.focus(); }, [pathname]);
  return null;
}

function Today() {
  return <>
    <h1>Hôm nay</h1>
    <p>Khám phá tiếng Trung từ nền tảng. Đây là bản thử nghiệm kiến trúc, không đọc hoặc lưu tiến độ thật.</p>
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
    {lesson.words.map(w => <article className="panel word" key={w.id} data-word-id={w.id}>
      <div lang="zh-Hans" className="hanzi">{w.hanzi}</div>
      {showPinyin && <div className="pinyin">{w.pinyin}</div>}
      <strong>{w.meaning}</strong><p>{w.note}</p>
      <details><summary>Nguồn đối chiếu</summary>{w.source.map(i=><p key={i}><a href={catalog.sources[i].url} target="_blank" rel="noreferrer">{catalog.sources[i].title}</a></p>)}</details>
    </article>)}
    <Link className="primary" to={'/assessment/' + lesson.id}>Làm bài thử</Link>
  </>;
}

function LessonRoute() {
  const { lessonId } = useParams();
  const lesson = catalog.lessons.find(l => l.id === lessonId);
  return lesson ? <LessonView key={lesson.id} lesson={lesson}/> : <NotFound/>;
}

function AssessmentList() {
  return <><h1>Kiểm tra</h1><p>Bài thử trong bộ nhớ, không phải đề thi HSK; không ghi vào lịch sử học.</p>
    {catalog.lessons.map(l => <section className="panel" key={l.id}><h2><Link to={'/assessment/' + l.id}>{l.title}</Link></h2><p>{l.questions.length} câu hỏi</p></section>)}
  </>;
}

function Quiz({lesson}: {lesson: Lesson}) {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [result, setResult] = useState<ReturnType<typeof gradeLesson> | null>(null);
  return <>
    <Link to="/assessment">← Kiểm tra</Link><h1>{lesson.title} – bài thử</h1>
    <p>Không lưu tiến độ. Bạn có thể làm lại bất cứ lúc nào.</p>
    {lesson.questions.map((q, i) => <fieldset className="panel" key={q.id} disabled={result !== null}>
      <legend>{i+1}. {q.prompt}</legend>
      {q.options.map((option, index) => <label className="option" key={index}>
        <input type="radio" name={q.id} value={index} checked={answers[q.id]===index} onChange={()=>setAnswers(old=>({...old,[q.id]:index}))}/>
        <span>{option}</span>
      </label>)}
      {result && <p>{result.mistakes.includes(q.id)?'Chưa đúng. ':'Đúng. '}{q.explanation}</p>}
    </fieldset>)}
    {result ? <section className="panel" role="status"><h2>Kết quả: {result.score}/{result.total}</h2>
      <p>{result.passed?'Đạt ngưỡng bài thử.':'Cần luyện thêm.'} Không ghi vào dữ liệu học.</p>
      <button onClick={()=>{setAnswers({});setResult(null)}}>Làm lại</button>
    </section> : <button className="primary" disabled={lesson.questions.some(q=>answers[q.id]===undefined)} onClick={()=>setResult(gradeLesson(lesson,lesson.questions.map(q=>answers[q.id])))}>Chấm bài</button>}
  </>;
}

function QuizRoute() {
  const {lessonId}=useParams();
  const lesson=catalog.lessons.find(l=>l.id===lessonId);
  return lesson ? <Quiz key={lesson.id} lesson={lesson}/> : <NotFound/>;
}

function Review() {
  return <><h1>Ôn tập</h1><section className="panel"><h2>Smart Review chưa kết nối</h2><p>FSRS-6 và lịch ôn thật vẫn thuộc V3 Preview đã nghiệm thu. Bản kiến trúc này không tạo thẻ, không tính lịch đến hạn và không ghi đè dữ liệu.</p></section></>;
}

function Profile() {
  return <><h1>Cá nhân</h1><section className="panel"><h2>DEV.15.1 Architecture Preview</h2><p>Không tài khoản, không theo dõi, không đọc/ghi IndexedDB hoặc localStorage. Sao lưu và phục hồi chưa kết nối. Chưa hỗ trợ PWA ngoại tuyến.</p><p>Chỉ sử dụng để kiểm tra giao diện và kiến trúc.</p></section></>;
}

function NotFound() {
  return <><h1>Không tìm thấy trang</h1><Link to="/">Về Hôm nay</Link></>;
}

function App() {
  return <>
    <header><img src={logo} alt="" width="44" height="44"/><div><strong>PHAN VĂN THẮNG</strong><small>DEV.15.1 · Architecture Preview</small></div></header>
    <aside className="notice">Bản thử nghiệm độc lập · Không lưu tiến độ · Chưa phải bản phát hành.</aside>
    <nav aria-label="Điều hướng chính">{navigation.map(([url,label])=><NavLink key={url} to={url} end={url==='/'}>{label}</NavLink>)}</nav>
    <RouteFocus/>
    <main id="main" tabIndex={-1}>
      <Routes>
        <Route path="/" element={<Today/>}/>
        <Route path="/path" element={<PathView/>}/>
        <Route path="/lesson/:lessonId" element={<LessonRoute/>}/>
        <Route path="/review" element={<Review/>}/>
        <Route path="/assessment" element={<AssessmentList/>}/>
        <Route path="/assessment/:lessonId" element={<QuizRoute/>}/>
        <Route path="/profile" element={<Profile/>}/>
        <Route path="*" element={<NotFound/>}/>
      </Routes>
    </main>
    <footer>Giáo trình thử nghiệm · Không có chứng nhận HSK.</footer>
  </>;
}

createRoot(document.getElementById('root')!).render(<StrictMode><HashRouter><App/></HashRouter></StrictMode>);
