import {useId,useState} from 'react';
import type {Lesson} from '../../src/core/learning';
import {contentIssueUrl,type FeedbackKind} from './content-feedback';

export function ContentFeedback({lesson,kind}:{lesson:Lesson;kind:FeedbackKind}){
  const control=useId();
  const [itemId,setItemId]=useState('');
  const word=kind==='word';
  const label=word?'Mục từ cần báo lỗi':'Câu hỏi cần báo lỗi';
  return <details className="content-feedback">
    <summary>{word?'Báo lỗi từ vựng / bài học':'Báo lỗi câu hỏi / bài học'} (tự nguyện)</summary>
    <p>Chỉ tạo đường dẫn với mã giáo trình công khai. Ứng dụng không tự gửi báo cáo, tiến độ hay bản sao lưu.</p>
    <label htmlFor={control}>{label}</label>
    <select id={control} value={itemId} onChange={e=>setItemId(e.target.value)}>
      <option value="">Toàn bộ bài học</option>
      {word?lesson.words.map(w=><option key={w.id} value={w.id}>{w.hanzi} · {w.id}</option>):
        lesson.questions.map((q,i)=><option key={q.id} value={q.id}>Câu {i+1} · {q.id}</option>)}
    </select>
    <p>Mã báo lỗi: <code>{lesson.id}{itemId?' / '+itemId:''}</code></p>
    <p>Báo cáo trên GitHub là công khai và có thể cần đăng nhập. Không cần tài khoản để học. Không đính kèm dữ liệu cá nhân hoặc tệp sao lưu.</p>
    <a className="feedback-link" href={contentIssueUrl(lesson,kind,itemId)} target="_blank" rel="noopener noreferrer" referrerPolicy="no-referrer">Mở biểu mẫu GitHub (tab mới)</a>
  </details>;
}
