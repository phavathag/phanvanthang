/** Transient practice draft; never a study-store or backup field. */
export type FormativeDraft<Round>={round:Round|null;choice:number|null;matching:number[];ordering:number[];typed:string;error:string};
export type FormativeUIState<Round>=FormativeDraft<Round>&{compositionBase:string|null};
export function emptyFormativeDraft<Round>():FormativeDraft<Round>{
  return {round:null,choice:null,matching:[],ordering:[],typed:'',error:''};
}
export function resumeFormativeDraft<Round>(draft:FormativeDraft<Round>):FormativeUIState<Round>{
  return {...draft,compositionBase:null};
}
export function parkFormativeDraft<Round>(state:FormativeUIState<Round>):FormativeDraft<Round>{
  const {compositionBase,...draft}=state;
  // A still-open IME composition belongs to the removed input, not the draft.
  return {...draft,typed:compositionBase??draft.typed};
}

/** Clear only the selected Pinyin choice of the current, unresolved round. */
export function clearFormativePinyinChoice<Round extends {tasks:readonly {kind:string}[];index:number;feedback:unknown}>(state:FormativeUIState<Round>,round:Round):FormativeUIState<Round>|null{
  if(state.round!==round||round.feedback!==null||round.tasks[round.index]?.kind!=='pinyin'||state.choice===null||state.compositionBase!==null)return null;
  return {...state,choice:null,error:''};
}

/** Clear all chosen meanings, keeping the same unresolved matching task. */
export function clearFormativeMatching<Round extends {tasks:readonly {kind:string}[];index:number;feedback:unknown}>(state:FormativeUIState<Round>,round:Round):FormativeUIState<Round>|null{
  if(state.round!==round||round.feedback!==null||round.tasks[round.index]?.kind!=='match'||state.compositionBase!==null||!state.matching.some(value=>value>=0))return null;
  return {...state,matching:[],error:''};
}

/** Clear confirmed text only, never interrupt an open IME composition. */
export function clearFormativeTyped<Round extends {tasks:readonly {kind:string}[];index:number;feedback:unknown}>(state:FormativeUIState<Round>,round:Round):FormativeUIState<Round>|null{
  if(state.round!==round||round.feedback!==null||round.tasks[round.index]?.kind!=='type'||state.compositionBase!==null||state.typed.length===0)return null;
  return {...state,typed:'',error:''};
}
