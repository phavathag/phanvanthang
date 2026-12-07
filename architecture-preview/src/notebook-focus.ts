/** A bounded, read-only cursor for optional one-question notebook practice. */
export function notebookFocus<T>(items:readonly T[],requestedIndex:number){
  const total=items.length;
  const index=Number.isSafeInteger(requestedIndex)&&requestedIndex>=0?
    Math.min(requestedIndex,Math.max(0,total-1)):0;
  return {index,total,item:items[index],canPrevious:index>0,canNext:index+1<total};
}
