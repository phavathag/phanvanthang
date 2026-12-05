/** DOM adapter for the Smart Review session. Does not own persistent state. */
import type { createReviewSession } from './session';
import type { Rating } from './state.ts';
export type ReviewSession = ReturnType<typeof createReviewSession>;
const labels:Record<Rating,string>={1:'Quên',2:'Khó',3:'Nhớ',4:'Dễ'};
export function formatReviewInterval(due:number,now:number){
  const minutes=Math.max(1,Math.ceil((due-now)/60000));
  return minutes<60?`${minutes} phút`:minutes<1440?`${Math.round(minutes/60)} giờ`:`${Math.round(minutes/1440)} ngày`;
}
export function mountReviewPanel(host:HTMLElement,session:ReviewSession,onExit:()=>void,now:()=>number=Date.now){
  let active=true,message='';
  function node(tag:string,text:string,cls=''){
    const el=host.ownerDocument.createElement(tag);el.textContent=text;if(cls)el.className=cls;return el;
  }
  function action(text:string,run:()=>void,cls='btn',disabled=false){
    const el=host.ownerDocument.createElement('button');el.type='button';el.className=cls;el.textContent=text;el.disabled=disabled;el.addEventListener('click',()=>{if(active&&!el.disabled)run();});return el;
  }
  function render(){
    if(!active)return;
    const v=session.view();host.replaceChildren();
    const card=node('section','','card');card.setAttribute('aria-label','Ôn tập thông minh');
    card.append(node('p',v.mode==='due'?'Ôn đến hạn · FSRS-6':'Luyện tự do · Không đổi lịch','eyebrow'));
    const status=node('p',v.busy?'Đang lưu lịch ôn…':message,'muted');status.setAttribute('role','status');
    if(v.done){
      card.append(node('h2','Hoàn thành lượt ôn'),node('p',v.mode==='due'?`Đã lưu ${v.results.length} lượt đánh giá.`:`Đã xem lại ${v.total} từ; lịch ôn không thay đổi.`));
      for(const r of v.results)card.append(node('p',`${labels[r.rating]} · Ôn lại ${new Date(r.nextDue).toLocaleString('vi-VN')}`));
      card.append(action('Kết thúc',onExit,'btn full'));
    }else if(v.word){
      card.append(node('p',`${v.index+1} / ${v.total}`,'muted'));
      const hanzi=node('h2',v.word.hanzi,'hanzi');hanzi.lang='zh-CN';card.append(hanzi);
      if(!v.revealed)card.append(action('Mở đáp án',()=>{message='';session.reveal();render();},'btn full',v.busy||v.conflict));
      else{
        card.append(node('p',v.word.pinyin??''),node('h3',v.word.meaning??''),node('p',v.word.note??'','muted'));
        if(v.conflict)card.append(action('Tải lại tiến độ',onExit,'btn full'));
        else if(v.mode==='free')card.append(action('Tiếp tục',()=>{session.nextFree();render();},'btn full'));
        else if(v.busy)card.append(node('p','Vui lòng không đóng trang khi đang lưu.','muted'));
        else{
          try{
            const at=now();const grid=node('div','','actions');
            for(const p of session.preview()){
              const rating=p.rating as Rating;
              const b=action(`${labels[rating]} · ${formatReviewInterval(p.due,at)}`,()=>{void rate(rating);},'btn secondary');b.dataset.rating=String(rating);grid.append(b);
            }
            card.append(grid,node('p','Khoảng thời gian dự kiến; FSRS tính lại tại lúc đánh giá.','muted'));
          }catch{message='Không thể tính lịch ôn. Kiểm tra đồng hồ hoặc tải lại tiến độ.';status.textContent=message;}
        }
      }
      if(!v.busy&&!v.conflict)card.append(action('Thoát lượt ôn',onExit,'btn secondary'));
    }
    card.append(status);host.append(card);
  }
  async function rate(rating:Rating){
    if(!active||session.view().busy)return;
    message='';const pending=session.rate(rating);render();
    try{await pending;message='Đã lưu lịch ôn.';}
    catch{message=session.view().conflict?'Tiến độ đã đổi ở phiên khác. Hãy tải lại trước khi ôn.':'Không lưu được lịch ôn. Bạn có thể thử lại.';}
    render();
  }
  render();return {destroy(){active=false;host.replaceChildren();}};
}
