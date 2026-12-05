// QA-only static HTML; do not publish or import as a learner exam.
import {loadRenderInputs} from './check-hsk1-learner-preview.mjs';
function checkGeometrySvg(svg){
 const root='<svg xmlns="http://www.w3.org/2000/svg" width="240" height="200" viewBox="0 0 240 200">';
 const fail=()=>{throw Error("Preview renderer: non-geometric SVG")};
 if(typeof svg!=="string"||svg.length>20000||!svg.startsWith(root)||!svg.trimEnd().endsWith("</svg>")||!(/^[\x09\x0a\x0d\x20-\x7e]+$/).test(svg))fail();
 const tags=new Set(["g","path","rect","circle","ellipse","line","polyline","polygon"]);
 const numbers=new Set(["x","y","x1","y1","x2","y2","cx","cy","r","rx","ry","width","height","stroke-width","stroke-dasharray","stroke-dashoffset","opacity","fill-opacity","stroke-opacity","stroke-miterlimit","points"]);
 const stack=["svg"];let rest=svg.slice(root.length).trim(),elements=0;
 while(rest){
  const m=rest.match(/^<([a-z]+)((?:\s+[a-zA-Z-]+="[^"]*")*)\s*(\/?)>/);
  const close=rest.match(/^<\/([a-z]+)>/);
  if(close){if(stack.pop()!==close[1]||(!stack.length&&rest.slice(close[0].length).trim()))fail();rest=rest.slice(close[0].length).trim();continue}
  if(!m||!stack.length||!tags.has(m[1])||++elements>500)fail();
  const seen=new Set();
  for(const [,name,value] of m[2].matchAll(/\s+([a-zA-Z-]+)="([^"]*)"/g)){
   if(seen.has(name))fail();seen.add(name);
   let ok=false;
   if(numbers.has(name))ok=/^[\d., +\-]+$/.test(value);
   else if(name==="fill"||name==="stroke")ok=/^(?:#[\da-fA-F]{3}(?:[\da-fA-F]{3})?|none|black|white)$/.test(value);
   else if(name==="stroke-linejoin")ok=/^(round|miter|bevel)$/.test(value);
   else if(name==="stroke-linecap")ok=/^(round|butt|square)$/.test(value);
   else if(name==="fill-rule"||name==="clip-rule")ok=/^(nonzero|evenodd)$/.test(value);
   else if(name==="d")ok=/^[MmLlHhVvCcSsQqTtAaZz\d., +\-]+$/.test(value);
   else if(name==="transform")ok=/^(?:(?:translate|scale|rotate|matrix|skewX|skewY)\([\d., +\-]+\)\s*)+$/.test(value);
   if(!ok)fail();
  }
  if(!m[3])stack.push(m[1]);
  rest=rest.slice(m[0].length).trim();
 }
 if(stack.length||!elements)fail();
}
function renderPreview(preview,images){
 const req=(v,m)=>{if(!v)throw Error("Preview renderer: "+m)};
 const exact=(x,k)=>x&&typeof x==="object"&&!Array.isArray(x)&&Object.keys(x).sort().join("|")===k.split("|").sort().join("|");
 const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
 const han=s=>typeof s==="string"&&s.length>0&&s.length<=240&&/^[\p{Script=Han}，。！？、；：□]+$/u.test(s);
 const kinds=["per-item-three-picture-choice","per-item-three-text-response-choice","shared-picture-bank-dialogue-matching","per-item-spoken-passage-and-question","shared-picture-bank-matching","response-matching","shared-word-bank-cloze","short-text-mcq"];
 const instructions=["Nghe và chọn hình phù hợp trong ba phương án.","Nghe câu hỏi và chọn lời đáp phù hợp trong ba phương án.","Nghe hội thoại và chọn hình phù hợp trong sáu phương án.","Nghe đoạn nói và câu hỏi, chọn một trong ba phương án phù hợp.","Đọc câu và ghép với hình phù hợp.","Đọc câu hỏi hoặc lời thoại, chọn câu đáp phù hợp.","Chọn từ thích hợp để điền vào chỗ trống.","Đọc câu hoặc đoạn ngắn, chọn đáp án phù hợp."];
 req(exact(preview,"format|status|interactionEnabled|scoringEnabled|noticeVi|parts")&&preview.format==="pvt-hsk1-preview-layout-qa-v1"&&preview.status==="layout-only-not-an-exam"&&preview.interactionEnabled===false&&preview.scoringEnabled===false&&preview.noticeVi==="Bản xem trước bố cục; chưa làm bài, chưa phát âm thanh. Ví dụ chưa hiển thị lời giải. Hình ảnh cần bộ kết xuất QA riêng."&&Array.isArray(preview.parts)&&preview.parts.length===8,"root");
 req(images instanceof Map&&images.size===30,"image registry");
 const ids=new Set(),tokens=new Set();let total=0,demos=0,choices=0,reading=0;
 function choice(o,label,isImage){
  req(o.label===label&&o.kind===(isImage?"image":"text"),"choice order/kind");choices++;
  if(isImage){
   req(exact(o,"label|kind|imageToken|accessibleLabel")&&o.accessibleLabel==="Hình "+label&&o.imageToken==="img-"+String(tokens.size+1).padStart(3,"0")&&images.has(o.imageToken)&&!tokens.has(o.imageToken),"image token");
   tokens.add(o.imageToken);
   const svg=images.get(o.imageToken);checkGeometrySvg(svg);
   return '<li class="choice picture"><span class="choice-label">'+label+'</span><img alt="'+esc(o.accessibleLabel)+'" width="240" height="200" src="data:image/svg+xml,'+esc(encodeURIComponent(svg))+'"></li>';
  }
  req(exact(o,"label|kind|zh")&&han(o.zh)&&!o.zh.includes("□"),"text choice");
  return '<li class="choice"><span class="choice-label">'+label+'</span><span class="choice-text" lang="zh-Hans">'+esc(o.zh)+'</span></li>';
 }
 function list(opts,n,isImage,bank){
  req(Array.isArray(opts)&&opts.length===n,"choice count");
  return '<ul class="choices'+(bank?' bank':'')+'">'+opts.map((o,i)=>choice(o,"ABCDEF"[i],isImage)).join("")+'</ul>';
 }
 const body=preview.parts.map((p,n)=>{
  const l=n<4,part=n%4+1,shared=[2,4,5,6].includes(n),pic=[0,2,4].includes(n);
  req(exact(p,"section|part|kind|instructionVi|audioAvailable|sharedBank|example|items")&&p.section===(l?"listening":"reading")&&p.part===part&&p.kind===kinds[n]&&p.instructionVi===instructions[n]&&p.audioAvailable===false&&Array.isArray(p.items)&&p.items.length===5&&Boolean(p.example)===(n!==7),"part");
  req(shared?Array.isArray(p.sharedBank):p.sharedBank===null,"bank");
  const bank=shared?'<h3>Ngân hàng phương án</h3>'+list(p.sharedBank,6,pic,true):"";
  const items=[...(p.example?[p.example]:[]),...p.items].map((i,k)=>{
   const demo=!!p.example&&k===0,slot=demo?null:n*5+(p.example?k:k+1);
   req(exact(i,"itemId|slot|example|visible|choices")&&i.example===demo&&i.slot===slot&&typeof i.itemId==="string"&&/^pvt-hsk1-(listening|reading)-pilot0[1-4]-[lr][1-4]-(?:example|\d{2})$/.test(i.itemId)&&!ids.has(i.itemId)&&i.itemId.endsWith(demo?"-example":"-"+String(slot).padStart(2,"0"))&&i.itemId.startsWith("pvt-hsk1-"+p.section)&&i.itemId.includes("-"+(l?"l":"r")+part+"-"),"item identity");
   ids.add(i.itemId);total++;if(demo)demos++;
   const roles=l?[]:n===7?["passage","question"]:["prompt"];
   req(Array.isArray(i.visible)&&eq(i.visible.map(f=>f.role),roles)&&i.visible.every(f=>exact(f,"role|zh")&&han(f.zh)&&(f.zh.match(/□/g)||[]).length===(n===6?1:0)),"visible fields");
   reading+=i.visible.length;
   req(shared?i.choices===null:Array.isArray(i.choices),"item choices");
   const visible=i.visible.map(f=>'<p class="visible '+f.role+'" lang="zh-Hans">'+esc(f.zh)+'</p>').join("");
   const responses=shared?'<p class="shared-note">Dùng ngân hàng phương án ở đầu phần.</p>':list(i.choices,3,pic,false);
   return '<article class="item'+(demo?' demo':'')+'"><h3>'+(demo?'Ví dụ (không tính điểm)':'Câu '+slot)+'</h3>'+visible+responses+'</article>';
  }).join("");
  return '<section class="part '+p.section+'"><h2>'+(l?'Nghe':'Đọc')+' · Phần '+part+'</h2><p class="instruction">'+esc(p.instructionVi)+'</p>'+(l?'<p class="listen-note">Chưa có âm thanh; không thể làm phần nghe.</p>':'')+bank+items+'</section>';
 }).join("");
 req(total===47&&demos===7&&choices===93&&reading===28&&tokens.size===30&&[...images.keys()].every(k=>tokens.has(k)),"coverage");
 return '<!doctype html>\n<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; img-src data:; style-src \'unsafe-inline\'; base-uri \'none\'; form-action \'none\'"><title>HSK 1 — Xem trước bố cục</title><style>*{box-sizing:border-box}body{margin:0;background:#faf7f2;color:#392b29;font:1rem/1.6 system-ui,sans-serif;overflow-wrap:anywhere}main{max-width:54rem;padding:12px;margin:auto}h1{font-size:1.5rem;margin:.4em 0}h2{font-size:1.25rem;margin:0 0 .5em}h3{font-size:1rem;margin:0 0 .4em}p{margin:.4em 0}.notice{padding:12px;background:#fff3e2;border:1px solid #9b8155;border-radius:8px}.part{background:#fff;border:1px solid #c9c9c9;border-radius:12px;padding:12px;margin:18px 0;min-width:0}.item{border-top:1px solid #d8d8d8;padding:12px 0;min-width:0}.demo{background:#f0f6ed;padding:12px;border-radius:8px}.listen-note,.shared-note{color:#4d5551}.choices{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,8rem),1fr));gap:8px;list-style:none;padding:0;margin:8px 0}.choice{min-width:0;display:flex;align-items:flex-start;gap:8px;border:1px solid #9db0c6;padding:8px;border-radius:8px;background:white}.choice-label{font-weight:600;flex:none}.picture{flex-direction:column;align-items:center}.picture img{display:block;width:100%;max-width:240px;height:auto;aspect-ratio:6/5}.visible,.choice-text{font-size:1.15rem;line-height:1.7;overflow-wrap:anywhere;min-width:0}.question{font-weight:600}</style></head><body><main><h1>HSK 1 — Xem trước bố cục</h1><p class="notice">Chỉ kiểm tra bố cục. Không phải đề thi. Chưa thể chọn đáp án, chấm điểm hay nghe âm thanh. Ví dụ chưa hiển thị lời giải.</p>'+body+'</main></body></html>\n';
}
function rendererTests(preview,images){
 const html=renderPreview(preview,images),assert=(v,m)=>{if(!v)throw Error("renderer test: "+m)};
 const count=s=>html.split(s).length-1;
 assert(html===renderPreview(preview,images)&&count('<article class="item')===47&&count('<li class="choice')===93&&count('<img alt="Hình ')===30&&count('<p class="visible ')===28&&count('class="listen-note"')===4,"counts/determinism");
 assert(!/answerId|sourceOptionId|feedbackVi|referenceIds|gitBlob|itemId|imageToken|pinyin|<script|<input|<button|<form|https?:\/\/|docs\//i.test(html),"operator/active content");
 const clone=x=>JSON.parse(JSON.stringify(x));let rejected=0;
 function reject(fn){let failed=false;try{fn()}catch{failed=true}assert(failed,"invalid control "+rejected);rejected++}
 for(const edit of [
  p=>p.scoringEnabled=true,p=>p.parts.reverse(),p=>p.parts[0].items[0].answerId="C",
  p=>p.parts[0].items[0].visible=[{role:"prompt",zh:"你好"}],p=>p.parts[0].items[0].choices[0].imageToken="img-999",
  p=>p.parts[0].items[0].choices[0].accessibleLabel="Một cái cốc",p=>p.parts[1].items[0].choices[0].zh="<script>",
  p=>p.parts[7].items[0].visible[0].role="transcript",p=>p.parts[5].example.choices=[],p=>p.parts[6].items[0].visible[0].zh="你好"
 ]){const p=clone(preview);edit(p);reject(()=>renderPreview(p,images))}
 for(const mutate of [
  m=>m.delete("img-001"),m=>m.set("img-001",m.get("img-001").replace("</svg>","<text>answer</text></svg>")),
  m=>m.set("img-001",m.get("img-001").replace("<rect ","<rect onload=\"x\" ")),
  m=>m.set("img-001",m.get("img-001").replace("</svg>","<image href=\"https://example.com/x\"/></svg>")),
  m=>m.set("img-001",m.get("img-001").replace("</svg>","<!--hidden--></svg>")),
  m=>m.set("img-001",m.get("img-001").replace("</svg>","<path fill=\"url(#x)\" d=\"M0 0\"/></svg>"))
 ]){const m=new Map(images);mutate(m);reject(()=>renderPreview(preview,m))}
 return {parts:8,items:47,choices:93,images:30,visibleReadingFields:28,negativeControls:rejected,deterministic:true};
}
function renderNavigation(preview,images){
 const html=renderPreview(preview,images);
 const sections=Array.from({length:8},(_,n)=>({id:"part-"+(n<4?"l":"r")+(n%4+1),label:(n<4?"Nghe":"Đọc")+" "+(n%4+1),first:n*5+1,last:n*5+5}));
 const change=(s,a,b)=>{if(s.split(a).length!==2)throw Error("navigation markup mismatch");return s.replace(a,b)};
 const menu='<nav class="review-nav" aria-label="Mục lục kiểm định"><h2 id="review-menu" tabindex="-1">Mục lục kiểm định</h2><ul class="review-links">'+sections.map(s=>'<li><a class="review-link" href="#'+s.id+'">'+s.label+' · Câu '+s.first+'–'+s.last+'</a></li>').join("")+'</ul></nav>';
 let result=change(html,"</style>",'.review-links{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,10rem),1fr));gap:8px;list-style:none;padding:0;margin:8px 0}.review-link{display:flex;align-items:center;min-height:44px;padding:8px 12px;color:#285c43;background:#eef5ea;border:1px solid #7fb77e;border-radius:8px;font-weight:600;text-decoration:underline;overflow-wrap:anywhere}.review-link:focus-visible,[tabindex="-1"]:focus-visible{outline:3px solid #285c43;outline-offset:3px}h2[id]{scroll-margin-top:12px}.return-link{margin:12px 0 0}</style>');
 const notice='Ví dụ chưa hiển thị lời giải.</p>';
 result=change(result,notice,notice+menu);
 for(const [n,s] of sections.entries()){
  const title=(n<4?"Nghe":"Đọc")+" · Phần "+(n%4+1);
  result=change(result,'<h2>'+title+'</h2>','<h2 id="'+s.id+'" tabindex="-1">'+title+'</h2>');
 }
 const back='<p class="return-link"><a class="review-link" href="#review-menu">Về mục lục</a></p>';
 const count=result.split("</section>").length-1;if(count!==8)throw Error("section count");
 return result.replaceAll("</section>",back+"</section>");
}
function navigationTests(preview,images){
 const html=renderNavigation(preview,images),base=renderPreview(preview,images);
 const assert=(v,m)=>{if(!v)throw Error("navigation test: "+m)};
 const links=[...html.matchAll(/<a class="review-link" href="#([^"]+)">([^<]+)<\/a>/g)];
 const ids=[...html.matchAll(/<h2 id="([^"]+)" tabindex="-1">/g)].map(m=>m[1]);
 const expected=Array.from({length:8},(_,n)=>"part-"+(n<4?"l":"r")+(n%4+1));
 assert(html===renderNavigation(preview,images)&&links.length===16&&JSON.stringify(ids)===JSON.stringify(["review-menu",...expected]),"determinism/targets");
 assert(JSON.stringify(links.slice(0,8).map(m=>m[1]))===JSON.stringify(expected)&&links.slice(8).every(m=>m[1]==="review-menu"),"fragment order");
 assert(links.slice(0,8).every((m,n)=>m[2]===(n<4?"Nghe":"Đọc")+" "+(n%4+1)+" · Câu "+(n*5+1)+"–"+(n*5+5)),"link names");
 const stripped=html.replace(/\.review-links\{[\s\S]*?\.return-link\{margin:12px 0 0\}/,"").replace(/<nav class="review-nav"[\s\S]*?<\/nav>/,"").replace(/<h2 id="part-[lr][1-4]" tabindex="-1">/g,"<h2>").replaceAll('<p class="return-link"><a class="review-link" href="#review-menu">Về mục lục</a></p>',"");
 assert(stripped===base,"non-navigation content unchanged");
 assert(!/answerId|sourceOptionId|feedbackVi|referenceIds|gitBlob|itemId|imageToken|pinyin|<script|<input|<button|<form|https?:\/\/|docs\//i.test(html),"operator/active content");
 return {links:16,targets:9,contentUnchanged:true,deterministic:true};
}
try{const args=process.argv.slice(2);if(args.length!==1||!['--html','--navigation-html','--self-test'].includes(args[0]))throw Error('usage: --html, --navigation-html or --self-test');const {preview,images}=loadRenderInputs();if(args[0]==='--self-test')console.log(JSON.stringify({...rendererTests(preview,images),navigation:navigationTests(preview,images)},null,2));else process.stdout.write(args[0]==='--navigation-html'?renderNavigation(preview,images):renderPreview(preview,images));}catch(e){console.error('FAIL: '+e.message);process.exitCode=2;}
