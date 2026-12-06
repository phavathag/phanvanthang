/** Derive both PWA variants from the single checked-out preview declaration. */
export function pwaBuildId(source,variant){
  if(variant!==undefined&&variant!=='1')throw Error('Unknown PWA QA variant');
  const declarations=source.match(/^[ \t]*export[ \t]+const[ \t]+PREVIEW_BUILD_ID\b[^\r\n]*/gm)??[];
  if(declarations.length!==1)throw Error('Expected exactly one PREVIEW_BUILD_ID declaration');
  const match=/^[ \t]*export[ \t]+const[ \t]+PREVIEW_BUILD_ID[ \t]*=[ \t]*(['"])(dev\.[0-9]+\.[0-9]+)\1[ \t]*;[ \t]*$/.exec(declarations[0]);
  if(!match)throw Error('Invalid PREVIEW_BUILD_ID declaration');
  return match[2]+(variant==='1'?'-update-qa':'');
}
