/* Single-character local document. No learner-storage access. */
'use strict';
const byId=id=>document.getElementById(id);
const controls=['animate','quiz','reset'].map(byId);
const status=message=>{byId('status').textContent=message;};
const error=message=>{byId('error').textContent=message;byId('error').hidden=false;status('Không thể luyện nét.');};
const setBusy=busy=>controls.forEach(button=>{button.disabled=busy;});
async function json(name){
  const res=await fetch(new URL(name,location.href),{redirect:'error',credentials:'same-origin'});
  if(!res.ok)throw Error('Local data unavailable');
  return res.json();
}
async function main(){
  const code=location.hash.slice(1);
  if(!/^[0-9a-f]{4,6}$/.test(code))throw Error('Invalid codepoint');
  const index=await json('index.json');
  if(index.format!=='pvt-hanzi-v1'||index.library!=='3.7.3'||index.data!=='2.0.1'||!Array.isArray(index.characters))throw Error('Invalid index');
  const row=index.characters.find(r=>r.code===code);
  if(!row||String.fromCodePoint(parseInt(code,16))!==row.character||!/^\p{Script=Han}$/u.test(row.character))throw Error('Outside catalog');
  const glyph=await json(code+'.json');
  if(!Array.isArray(glyph.strokes)||glyph.strokes.length!==row.strokes||row.strokes<1||!glyph.strokes.every(p=>typeof p==='string'&&p.length>0)||!Array.isArray(glyph.medians)||glyph.medians.length!==row.strokes||!glyph.medians.every(m=>Array.isArray(m)&&m.length>=2&&m.every(p=>Array.isArray(p)&&p.length===2&&p.every(Number.isFinite))))throw Error('Invalid glyph');
  byId('character').textContent=row.character;byId('count').textContent=row.strokes+' nét';
  const target=byId('writing-target');
  const size=Math.max(1,Math.min(240,Math.floor(target.clientWidth)));
  const writer=new window.HanziWriter(target,{width:size,height:size,padding:12,showOutline:true,showCharacter:true,strokeColor:'#392b29',outlineColor:'#c3cbd1',drawingColor:'#285c43',highlightColor:'#7fb77e',strokeAnimationSpeed:2,delayBetweenStrokes:120,strokeFadeDuration:100,drawingWidth:5,charDataLoader:(character,onLoad,onError)=>{
    if(character!==row.character){onError(Error('Outside catalog'));return;}onLoad(glyph);
  }});
  await writer.setCharacter(row.character);
  let token=0,busy=false;
  async function action(fn){
    if(busy)return;busy=true;setBusy(true);byId('error').hidden=true;
    const id=++token;
    try{await fn(id);}catch{error('Thao tác luyện viết thất bại. Chọn lại chữ để thử lại.');}
    finally{busy=false;setBusy(false);}
  }
  byId('animate').addEventListener('click',()=>void action(async id=>{
    writer.cancelQuiz();status('Đang mô phỏng thứ tự nét...');await writer.animateCharacter();
    if(token===id)status('Đã xem xong thứ tự '+row.strokes+' nét.');
  }));
  byId('quiz').addEventListener('click',()=>void action(async id=>{
    writer.cancelQuiz();const report=(correct,mistakes)=>{if(token===id)status('Đã đúng '+correct+'/'+row.strokes+' nét · Số lần sai: '+mistakes);};
    report(0,0);
    await writer.quiz({showHintAfterMisses:3,highlightOnComplete:false,acceptBackwardsStrokes:false,onCorrectStroke:r=>report(row.strokes-r.strokesRemaining,r.totalMistakes),onMistake:r=>report(row.strokes-r.strokesRemaining,r.totalMistakes),onComplete:r=>{if(token===id)status('Hoàn thành '+row.strokes+'/'+row.strokes+' nét · Số lần sai: '+r.totalMistakes);}});
  }));
  byId('reset').addEventListener('click',()=>void action(async()=>{writer.cancelQuiz();await writer.showCharacter({duration:0});status('Đang hiện chữ mẫu.');}));
  status('Sẵn sàng luyện '+row.strokes+' nét.');setBusy(false);
}
main().catch(()=>error('Không có dữ liệu nét viết hợp lệ tại thiết bị. Không tải thay thế từ Internet.'));
