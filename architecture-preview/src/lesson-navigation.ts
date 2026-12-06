/** Jump within the current lesson, without changing HashRouter or study state. */
export function focusLessonHeading(root:HTMLElement|null,id:string):boolean {
  if(!root)return false;
  const heading=root.ownerDocument.getElementById(id);
  if(!heading||!root.contains(heading)||!heading.matches('h2,h3')||heading.tabIndex!==-1)return false;
  heading.focus({preventScroll:true});
  if(root.ownerDocument.activeElement!==heading)return false;
  heading.scrollIntoView({block:'start'});
  return true;
}
