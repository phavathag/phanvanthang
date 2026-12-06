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
