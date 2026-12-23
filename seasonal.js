(() => {
  'use strict';
  const app=document.getElementById('app');
  const modal=document.getElementById('modal');
  const dialog=document.getElementById('seasonDialog');
  const home=document.getElementById('seasonHome');
  const field=home.querySelector('.season-field');
  const dispose=VietThemes.mount(document.body,'studyroom.vn.theme');

  const sky=document.createElement('div');
  sky.className='vn-sky';
  sky.setAttribute('aria-hidden','true');
  document.body.append(sky);
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  // Names match the calendar labels, independent of the order in the picker.
  const motifs={
  "Mùa xuân": ["🌸","🌿"],
  "Mùa hè": ["☀️","💧"],
  "Mùa thu": ["🍁","🍂"],
  "Mùa đông": ["❄","✧"],
  "Tết Dương lịch": ["🎉","✨"],
  "Ngày Học sinh, Sinh viên": ["🎓","📖"],
  "Ngày thành lập Đảng": ["⭐","🌿"],
  "Lễ Tình nhân": ["💗","🌹"],
  "Ngày Thầy thuốc Việt Nam": ["✚","💙"],
  "Quốc tế Phụ nữ": ["🌷","🌸"],
  "Quốc tế Hạnh phúc": ["🌈","💛"],
  "Ngày Nước thế giới": ["💧","🫧"],
  "Ngày thành lập Đoàn": ["🌱","⭐"],
  "Ngày Thể thao Việt Nam": ["⚽","🏅"],
  "Cá tháng Tư": ["🐟","🫧"],
  "Tiết Thanh minh": ["🌿","🍃"],
  "Ngày Sức khỏe Thế giới": ["✚","💚"],
  "Ngày Sách Việt Nam": ["📚","📖"],
  "Ngày Trái Đất": ["🌍","🌱"],
  "Ngày Thống nhất": ["⭐","🕊️"],
  "Quốc tế Lao động": ["⚙️","🌟"],
  "Chiến thắng Điện Biên Phủ": ["⭐","🌺"],
  "Ngày thành lập Đội": ["🪁","⭐"],
  "Ngày sinh Chủ tịch Hồ Chí Minh": ["🪷","🌿"],
  "Quốc tế Thiếu nhi": ["🎈","🪁"],
  "Ngày Môi trường Thế giới": ["🍃","🌱"],
  "Ngày Đại dương Thế giới": ["🐚","🫧"],
  "Báo chí cách mạng Việt Nam": ["📰","✒️"],
  "Ngày Gia đình Việt Nam": ["🏡","💗"],
  "Ngày Dân số Thế giới": ["💙","🌍"],
  "Tri ân thương binh, liệt sĩ": ["🕯️","🌼"],
  "Ngày Công đoàn Việt Nam": ["⚙️","🌿"],
  "Cách mạng Tháng Tám": ["⭐","🍂"],
  "Quốc khánh": [
    "⭐",
    "🇻",
    "🇳"
  ],
  "Ngày hội đến trường": ["✏️","📘"],
  "Quốc tế Người cao tuổi": ["🌼","🍃"],
  "Giải phóng Thủ đô": ["🕊️","⭐"],
  "Ngày Doanh nhân Việt Nam": ["🌱","💡"],
  "Phụ nữ Việt Nam": ["🌹","🌷"],
  "Halloween": ["🎃","🦇"],
  "Ngày Pháp luật Việt Nam": ["⚖️","📜"],
  "Ngày hội Đại đoàn kết": ["🌺","⭐"],
  "Quốc tế Nam giới": ["💙","✦"],
  "Ngày Nhà giáo Việt Nam": ["📚","🌷"],
  "Ngày Di sản văn hóa": ["🏺","🍂"],
  "Ngày Chữ thập đỏ Việt Nam": ["✚","❤️"],
  "Ngày Văn hóa Việt Nam": ["🎨","🌸"],
  "Thế giới phòng chống AIDS": ["🎗️","❤️"],
  "Toàn quốc kháng chiến": ["🕯️","⭐"],
  "Ngày Quân đội Nhân dân": ["⭐","🌿"],
  "Đêm Giáng sinh": ["❄","🌟"],
  "Giáng sinh": ["❄","🎄"],
  "Đón năm mới": ["🎊","✨"],
  "Ngày của Mẹ": ["🌷","💗"],
  "Ngày của Cha": ["💙","⭐"],
  "Tết Nguyên Đán": ["🧧","🌸"],
  "Khai hội Chùa Hương": ["🪷","🌱"],
  "Ngày vía Thần Tài": ["🪙","🧧"],
  "Hội Lim": ["🎶","🌿"],
  "Tết Nguyên Tiêu": ["🏮","✨"],
  "Tết Hàn thực": ["🌸","🍡"],
  "Giỗ Tổ Hùng Vương": ["🌾","🌿"],
  "Hội Gióng": ["🐎","⭐"],
  "Lễ Phật Đản": ["🪷","✨"],
  "Tết Đoan Ngọ": ["🍒","🌾"],
  "Lễ Thất Tịch": ["💗","🌙"],
  "Lễ Vu Lan": ["🌹","🕯️"],
  "Tết Trung thu": ["🌙","⭐"],
  "Tết Trùng Cửu": ["🌼","🍁"],
  "Tết Trùng Thập": ["🌾","🍂"],
  "Tết Hạ Nguyên": ["🌾","🌕"],
  "Ông Công ông Táo": ["🐟","✨"],
  "Giao thừa âm lịch": ["🏮","🎆"]
};
  const compact=matchMedia('(max-width:960px)');
  function particles(){
    const name=document.body.dataset.vnScene;
    sky.replaceChildren();
    delete sky.dataset.theme;
    if(!name||motion.matches)return;
    const pair=motifs[name]||['✦','✧'];
    const snow=document.body.hasAttribute('data-vn-winter');
    const count=compact.matches?(snow?50:24):(snow?108:54);
    const fragment=document.createDocumentFragment();
    for(let i=0;i<count;i++){
      const item=document.createElement('i');
      const symbol=i%(snow?7:3)===0;
      const size=symbol?13+i%8:2+i%4;
      item.className=symbol?'motif':'grain';
      if(symbol)item.textContent=pair[i%2];
      const duration=12+(i*7)%13;
      item.style.cssText='left:'+((i*61.803+4)%100)+'%;font-size:'+size+'px;animation-duration:'+duration+'s;animation-delay:-'+((i*7.23+3)%duration)+'s;opacity:'+(symbol ? .65:.32+i%5*.09);
      fragment.append(item);
    }
    sky.dataset.theme=name;
    sky.append(fragment);
  }
  new MutationObserver(particles).observe(document.body,{attributes:true,attributeFilter:['data-vn-scene']});
  motion.addEventListener('change',particles);
  compact.addEventListener('change',particles);
  particles();

  function decorate(){
    const settings=document.getElementById('seasonSettings');
    const parent=modal.open && settings ? settings : home;
    if(field.parentNode!==parent)parent.append(field);
    if(modal.open && !modal.querySelector('[data-vn-art]')){
      const art=document.createElement('div');
      art.dataset.vnArt='';
      art.setAttribute('aria-hidden','true');
      modal.prepend(art);
    }
    const nav=app.querySelector(".sidebar nav");
    if(nav&&!nav.querySelector("[data-vn-art]"))nav.insertAdjacentHTML("beforeend",'<div data-vn-art aria-hidden="true"></div>');
    dispose.sync();
  }
  const observer=new MutationObserver(decorate);
  observer.observe(app,{childList:true});
  observer.observe(modal,{childList:true,attributes:true,attributeFilter:['open']});
  document.addEventListener('click',event=>{
    if(!event.target.closest('.season-trigger'))return;
    home.append(field);
    dialog.showModal();
    dispose.sync();
    field.querySelector('select').focus();
  });
  decorate();
})();
