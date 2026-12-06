/** Presentation only: counts from the existing review session, never a scheduler. */
export type ReviewProgressInput={mode:'due'|'free';index:number;total:number;results:readonly unknown[]};
export function reviewProgress(view:ReviewProgressInput){
  const completed=view.mode==='due'?view.results.length:view.index;
  return {completed,total:view.total,text:`Đã hoàn tất ${completed}/${view.total} thẻ.`};
}
export function reviewOutcome(view:ReviewProgressInput):string {
  return view.mode==='due'
    ?`Đã ghi ${view.results.length} lượt đánh giá vào phiên thử. Hãy kiểm tra trạng thái lưu tiến độ hoặc tải JSON.`
    :`Đã hoàn tất ${view.index} thẻ luyện tự do. Không thay đổi lịch ôn.`;
}
