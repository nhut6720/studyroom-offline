(()=>{
  'use strict';
  const native=window.AndroidStudy;if(!native)return;
  const root=document.documentElement,modal=document.getElementById('modal');
  const compacted=new WeakSet();
  window.androidCloseSheet=()=>{const sheet=document.querySelector('.phone-sheet.open');if(!sheet)return false;sheet.classList.remove('open');return true;};
  function compactPhone(){
    if(!root.classList.contains('android')||root.classList.contains('tv'))return;
    const page=document.querySelector('.session-page');if(!page||compacted.has(page))return;compacted.add(page);
    const header=page.querySelector('.session-header'),side=page.querySelector('.session-side'),nav=page.querySelector('.session-navigation');
    if(!header||!side||!nav)return;
    const title=page.querySelector('.session-title'),clock=document.getElementById('clock');
    const menu=document.createElement('section');menu.className='phone-sheet phone-menu';menu.innerHTML='<div class="row space"><strong>Tùy chọn bài học</strong><button class="sheet-close">Đóng</button></div>';
    for(const id of ['exitSession','restart','submit','toggleTheme','toggleSound']){const b=document.getElementById(id);if(b)menu.append(b);}
    const panel=side.querySelector('.side-panel'),options=panel.querySelector('.options'),check=document.getElementById('checkAnswer');
    const extras=[...panel.children].filter(e=>e!==options&&e!==check&&!e.matches('.eyebrow,h3,.kbd-hints'));
    for(const e of extras)menu.append(e);
    panel.replaceChildren(options,...(check?[check]:[]));
    options.querySelectorAll('.option').forEach(b=>{b.setAttribute('aria-label','Chọn '+b.dataset.option);b.querySelectorAll('span:not(.letter)').forEach(s=>s.remove());});
    if(check){check.textContent=check.textContent.includes('tiếp')?'→':'✓';check.setAttribute('aria-label',check.textContent==='→'?'Câu tiếp theo':'Kiểm tra đáp án');check.title=check.getAttribute('aria-label');}
    page.querySelector('.session-footer>.small')?.remove();
    const menuButton=document.createElement('button');menuButton.textContent='•••';menuButton.setAttribute('aria-label','Tùy chọn, nộp bài và làm lại');menuButton.onclick=()=>{nav.classList.remove('open');menu.classList.toggle('open');};
    const navButton=document.createElement('button');navButton.textContent='Các câu';navButton.onclick=()=>{menu.classList.remove('open');nav.classList.toggle('open');};
    const streak=header.querySelector('#practiceStreak');header.replaceChildren(title,...(streak?[streak]:[]),clock,navButton,menuButton);page.append(menu);
    const bar=page.querySelector('.question-bar'),qLabel=bar?.querySelector('strong'),zoom=document.getElementById('zoomQuestion');
    if(qLabel){const tag=document.createElement('span');tag.className='phone-q-label';tag.textContent=qLabel.textContent;header.prepend(tag);}
    if(zoom)menu.append(zoom);bar?.remove();
    const floating=document.createElement('div');floating.className='phone-floating';
    floating.append(options);
    for(const [id,label] of [['previous','←'],['next','→']]){const b=document.getElementById(id);if(b){b.textContent=label;b.setAttribute('aria-label',id==='previous'?'Câu trước':'Câu tiếp');floating.append(b);}}
    if(check)floating.append(check);page.append(floating);page.querySelector('.session-footer')?.remove();
    const feedback=page.querySelector('.answer-feedback');
    if(feedback){
      const result=document.createElement('button');result.className='phone-result';result.textContent=feedback.classList.contains('wrong')?'Sai · Xem đáp án':feedback.classList.contains('unknown')?'Chưa rõ đáp án':'Đúng · Xem đáp án';
      const detail=document.createElement('section');detail.className='phone-sheet phone-feedback';const closeDetail=document.createElement('button');closeDetail.textContent='×';closeDetail.className='feedback-close';closeDetail.setAttribute('aria-label','Đóng đáp án');closeDetail.onclick=()=>detail.classList.remove('open');detail.append(closeDetail,feedback);const board=page.querySelector('#speedBoard');if(board)detail.append(board);page.append(detail);
      result.onclick=()=>detail.classList.toggle('open');menu.append(result);
      if(window.androidFreshFeedback!=null){
        window.androidFreshFeedback=null;
        if(feedback.classList.contains('correct')){const toast=document.createElement('div');toast.className='phone-correct-toast';toast.innerHTML='<strong>✓</strong><span>Đúng rồi!</span>';page.append(toast);setTimeout(()=>toast.remove(),350);}
        else{detail.classList.add('open');}
      }
    }
    const main=page.querySelector('.session-main');if(main)main.scrollTop=0;
    nav.classList.add('phone-sheet');const close=document.createElement('button');close.textContent='Đóng điều hướng';close.className='sheet-close';nav.prepend(close);
    menu.querySelector('.sheet-close').onclick=()=>menu.classList.remove('open');close.onclick=()=>nav.classList.remove('open');
  }
  window.addEventListener('resize',()=>{if(root.classList.contains('tv'))return;document.querySelectorAll('.session-main,.question-image').forEach(e=>{e.scrollTop=0;e.scrollLeft=0;});});
  root.classList.toggle('android',native.getDevice()!=='desktop');root.classList.toggle('tv',native.isTV());
  let busy=false,lastFocus='';
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  function show(html){modal.innerHTML=html;if(!modal.open)modal.showModal();}
  window.androidPick=()=>{
    if(busy)return;
    show('<h2>Thêm bộ đề</h2><p>Chép thư mục đề hoặc file ZIP từ máy tính sang điện thoại / USB. Giữ manifest.json và thư mục ảnh bên trong.</p><div class="stack"><button id="nativeFolder" class="primary">Chọn thư mục đề</button><button id="nativeZip">Chọn file ZIP (dùng được trên TV)</button></div><p class="small">Có thể chứa một đề, nhiều đề hoặc nhiều môn. Đề đã có sẽ được kiểm tra để cập nhật.</p><div class="modal-actions"><button id="nativeClose">Đóng</button></div>');
    document.getElementById('nativeFolder').onclick=()=>native.pick('folder');document.getElementById('nativeZip').onclick=()=>native.pick('zip');document.getElementById('nativeClose').onclick=()=>modal.close();
  };
  window.androidImportCancelled=()=>{};
  window.androidImportProgress=text=>{busy=true;show('<h2>Đang đọc bộ đề…</h2><p>'+esc(text)+'</p>');};
  window.androidImportError=text=>{busy=false;show('<h2>Chưa nhập được đề</h2><p>'+esc(text)+'</p><div class="modal-actions"><button id="nativeRetry">Chọn lại</button><button id="nativeDismiss">Đóng</button></div>');document.getElementById('nativeRetry').onclick=window.androidPick;document.getElementById('nativeDismiss').onclick=()=>modal.close();};
  window.androidImportReady=async list=>{
    busy=true;
    try{
      const entries=list.map(x=>({path:x.path,file:{name:x.path.split('/').pop(),size:x.size,lastModified:x.lastModified,nativeURL:x.url,text:async()=>{const r=await fetch(x.url);if(!r.ok)throw Error('Không đọc được '+x.path);return r.text();}}}));
      await window.androidImport(entries);
    }catch(e){window.androidImportError(e.message);}finally{busy=false;native.release();}
  };
  function controls(){const scope=modal.open?modal:document;return [...scope.querySelectorAll('button,input,select,a[href],[tabindex="0"]')].filter(e=>!e.disabled&&!e.closest('[hidden]')&&e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden');}
  function id(e){return e.id?'#'+e.id:e.dataset.option?'[data-option="'+e.dataset.option+'"]':e.dataset.jump?'[data-jump="'+e.dataset.jump+'"]':'';}
  document.addEventListener('focusin',e=>{lastFocus=id(e.target);});
  function focus(e){if(e){e.focus({preventScroll:true});e.scrollIntoView({block:'nearest',inline:'nearest'});}}
  function move(key){
    const items=controls(),current=document.activeElement;
    if(!items.includes(current)){focus(items[0]);return;}
    if(current.tagName==='SELECT'&&(key==='ArrowUp'||key==='ArrowDown')){current.selectedIndex=Math.max(0,Math.min(current.options.length-1,current.selectedIndex+(key==='ArrowDown'?1:-1)));current.dispatchEvent(new Event('change',{bubbles:true}));return;}
    const a=current.getBoundingClientRect(),ax=a.x+a.width/2,ay=a.y+a.height/2,vertical=key==='ArrowUp'||key==='ArrowDown',sign=key==='ArrowUp'||key==='ArrowLeft'?-1:1;
    let best=null,score=Infinity;
    for(const e of items){if(e===current)continue;const b=e.getBoundingClientRect(),dx=b.x+b.width/2-ax,dy=b.y+b.height/2-ay,along=(vertical?dy:dx)*sign,across=Math.abs(vertical?dx:dy);if(along<2)continue;const cost=along+across*2.5;if(cost<score){score=cost;best=e;}}
    if(best)focus(best);else if(modal.open)modal.scrollBy({top:sign*180,behavior:'smooth'});else window.scrollBy({top:vertical?sign*200:0,behavior:'smooth'});
  }
  window.androidRemote=key=>{
    const el=document.activeElement;
    if(el?.tagName==='INPUT'&&el.type!=='checkbox'&&/^\d$/.test(key)){el.value+=key;el.dispatchEvent(new Event('input',{bubbles:true}));return;}
    if(window.androidAction?.(key)){if(/^\d$/.test(key))requestAnimationFrame(()=>focus(document.getElementById('checkAnswer')||document.getElementById('next')));return;}
    if(key.startsWith('Arrow')){move(key);return;}
    if(key==='Enter'){if(el?.tagName==='SELECT'){const items=controls();focus(items[items.indexOf(el)+1]||items[0]);}else if(controls().includes(el))el.click();else focus(controls()[0]);}
  };
  // Also support Bluetooth/USB keyboards. Native TV events are consumed before WebView.
  document.addEventListener('keydown',e=>{if(!root.classList.contains('tv'))return;if(e.key.startsWith('Arrow')||e.key==='Enter'||/^[1-6]$/.test(e.key)){e.preventDefault();window.androidRemote(e.key);}},true);
  window.androidChooseDevice=()=>{
    show('<h2>Chọn giao diện thiết bị</h2><div class="stack"><button id="deviceDesktop">Máy tính / Laptop — bố cục ba cột</button><button id="devicePhone">Điện thoại — nút nổi trên ảnh</button><button id="deviceTV">Android TV — remote</button></div>');
    for(const [id,value] of [['deviceDesktop','desktop'],['devicePhone','phone'],['deviceTV','tv']])document.getElementById(id).onclick=()=>{window.androidSave?.();native.setDevice(value);location.reload();};
  };
  document.addEventListener('click',e=>{if(e.target.closest('#navSettings')){const button=document.createElement('button');button.id='chooseDeviceSettings';button.textContent='Thiết bị: '+({desktop:'Máy tính / Laptop',phone:'Điện thoại',tv:'Android TV'}[native.getDevice()])+' · Thay đổi';button.onclick=()=>window.androidChooseDevice();modal.prepend(button);}});
  const ensureChoice=()=>{if(!native.hasDeviceChoice())window.androidChooseDevice(true);};
  modal.addEventListener('close',()=>setTimeout(ensureChoice,0));
  const startup=setInterval(()=>{if(document.getElementById('addExams')){clearInterval(startup);ensureChoice();}},100);
  let scheduled=false;
  new MutationObserver(()=>{if(scheduled)return;scheduled=true;requestAnimationFrame(()=>{scheduled=false;compactPhone();if(!root.classList.contains('tv'))return;if(controls().includes(document.activeElement))return;const saved=lastFocus&&document.querySelector(lastFocus);focus(saved&&controls().includes(saved)?saved:controls()[0]);});}).observe(document.getElementById('app'),{childList:true,subtree:true});
  new MutationObserver(()=>{if(root.classList.contains('tv'))requestAnimationFrame(()=>focus(controls()[0]));}).observe(modal,{childList:true,attributes:true,attributeFilter:['open']});
})();
