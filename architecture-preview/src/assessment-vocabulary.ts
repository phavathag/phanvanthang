/** Read-only view of the existing assessment vocabulary requirement (seen IDs only). */
export function assessmentVocabularyRequirement(words:readonly {id:string}[],seen:readonly string[]){
  const seenIds=new Set(seen);
  const missing=words.filter(word=>!seenIds.has(word.id));
  return {total:words.length,seen:words.length-missing.length,missing:missing.length,firstUnseenId:missing[0]?.id??null};
}
