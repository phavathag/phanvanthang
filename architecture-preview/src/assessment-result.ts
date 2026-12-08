/** Display the current grade separately from recorded lesson completion. */
type Grade={score:number;total:number;passed:boolean};
export function assessmentResultText(grade:Grade,completed:boolean):string {
  const threshold=grade.passed?'Lần này đạt ngưỡng kiểm tra':'Lần này chưa đạt ngưỡng kiểm tra';
  const recorded=completed?'Đã hoàn thành bài':'Chưa hoàn thành bài';
  const guidance=grade.passed&&!completed?' Cần học đủ mẫu từ và đạt ngưỡng trong lần kiểm tra tiếp theo để ghi hoàn thành.':'';
  return `Kết quả phiên: ${grade.score}/${grade.total} · ${threshold}. Trạng thái bài đã ghi: ${recorded}.${guidance}`;
}
