/** Synchronous UI gate; store validation and CAS remain the write authority. */
export function createAssessmentSubmission(){
  let phase:'ready'|'writing'|'recorded'='ready';
  return {
    canEdit:()=>phase==='ready',
    run<T>(write:()=>T):{ok:true;result:T}|{ok:false}{
      if(phase!=='ready')return {ok:false};
      phase='writing';
      try{const result=write();phase='recorded';return {ok:true,result};}
      catch(error){phase='ready';throw error;}
    },
    reset(){if(phase!=='recorded')return false;phase='ready';return true;}
  };
}
