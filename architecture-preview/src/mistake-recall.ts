/** Optional, transient self-check; never records a grade or reveals feedback early. */
export function mistakeRecallFeedback(choice:number|null,answer:number,revealed:boolean):string|null {
  if(!revealed||choice===null)return null;
  return choice===answer?'Bạn chọn đúng trong lượt tự luyện.':'Bạn chọn chưa đúng. Hãy xem giải thích và thử lại.';
}
