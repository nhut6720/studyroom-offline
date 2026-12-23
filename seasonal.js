(() => {
  'use strict';
  const app=document.getElementById('app');
  const modal=document.getElementById('modal');
  const dialog=document.getElementById('seasonDialog');
  const home=document.getElementById('seasonHome');
  const field=home.querySelector('.season-field');
  const dispose=VietThemes.mount(document.body,'studyroom.vn.theme');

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
