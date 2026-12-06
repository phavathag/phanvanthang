/** Build an optional public issue draft from catalog IDs only. No network or learner state. */
import type {Lesson} from '../../src/core/learning.ts';

export const PREVIEW_BUILD_ID='dev.20.41';
const ISSUE_URL='https://github.com/phavathag/phanvanthang/issues/new';
export type FeedbackKind='word'|'question';

export function contentIssueUrl(lesson:Pick<Lesson,'id'|'words'|'questions'>,kind:FeedbackKind,itemId=''):string {
  if(kind!=='word'&&kind!=='question')throw Error('Unknown content type');
  const items=kind==='word'?lesson.words:lesson.questions;
  if(itemId&&!items.some(item=>item.id===itemId))throw Error('Unknown content ID');
  const type=itemId?(kind==='word'?'Từ vựng':'Câu hỏi'):'Bài học';
  const id=itemId||lesson.id;
  const query=new URLSearchParams({
    title:`[Giáo trình] ${lesson.id}${itemId?' / '+itemId:''}`,
    body:[
      `Phiên bản preview: ${PREVIEW_BUILD_ID}`,
      `Bài: ${lesson.id}`,
      `Loại: ${type}`,
      `ID: ${id}`,
      '', 'Mô tả lỗi:', '', 'Nguồn đối chiếu (nếu có):', '',
      'Chỉ gửi thông tin giáo trình công khai. Không đính kèm dữ liệu học, bản sao lưu hoặc thông tin cá nhân.'
    ].join('\n')
  });
  return ISSUE_URL+'?'+query.toString();
}
