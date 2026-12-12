(()=>{
 const modal=document.getElementById('modal'),zip=document.getElementById('zipInput');let busy=false;
 function show(html){modal.innerHTML=html;if(!modal.open)modal.showModal();}
 window.androidPick=()=>{if(busy)return;show('<h2>Thêm đề từ thiết bị</h2><p>Chọn ZIP chứa manifest.json và thư mục originals/. Ảnh và đề được xử lý, lưu ngay trên thiết bị này.</p><div class="stack"><button id="pickZip" class="primary">Chọn ZIP từ Tệp</button><button id="pickFolderWeb">Chọn thư mục (máy tính)</button></div><p class="small">Có thể nhập nhiều đề trong một ZIP. Giữ ZIP gốc để khôi phục khi đổi máy hoặc xóa dữ liệu Safari.</p><div class="modal-actions"><button id="cancelWebImport">Đóng</button></div>');document.getElementById('pickZip').onclick=()=>zip.click();document.getElementById('pickFolderWeb').onclick=()=>document.getElementById('folderInput').click();document.getElementById('cancelWebImport').onclick=()=>modal.close();
 };
 zip.onchange=()=>{const file=zip.files[0];zip.value='';if(file)importZip(file);};
 async function importZip(file){busy=true;let worker;
  try{
   if(file.size>256*1024*1024)throw Error('ZIP trên 256 MB. Hãy chia thành các ZIP nhỏ theo đề để iPhone nhập ổn định.');
   show('<h2>Đang mở ZIP…</h2><p>Đang xử lý ngay trên thiết bị. Không đóng trang trong lúc nhập.</p>');
   const buffer=await file.arrayBuffer();
   const list=await new Promise((resolve,reject)=>{worker=new Worker('zip-worker.js');worker.onmessage=e=>e.data.error?reject(Error(e.data.error)):resolve(e.data.list);worker.onerror=()=>reject(Error('Không giải nén được ZIP. Kiểm tra dung lượng và file ZIP.'));worker.postMessage(buffer,[buffer]);});
   if(!list.length)throw Error('ZIP không có manifest hoặc ảnh được hỗ trợ.');
   const entries=list.map(x=>{const name=x.path.split('/').pop();return {path:'Nhap/'+x.path.replace(/\\/g,'/'),file:new File([x.bytes],name,{lastModified:0,type:/\.json$/i.test(name)?'application/json':/\.svg$/i.test(name)?'image/svg+xml':/\.png$/i.test(name)?'image/png':/\.webp$/i.test(name)?'image/webp':'image/jpeg'})};});
   await window.androidImport(entries);
  }catch(e){show('<h2>Chưa nhập được đề</h2><p id="zipError"></p><button id="zipErrorClose">Đóng</button>');document.getElementById('zipError').textContent=e.message;document.getElementById('zipErrorClose').onclick=()=>modal.close();}
  finally{worker?.terminate();busy=false;}
 };
 document.addEventListener('visibilitychange',()=>{if(document.hidden)window.androidSave?.();});window.addEventListener('pagehide',()=>window.androidSave?.());
 if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
 // iOS does not guarantee a programmatic orientation lock: keep all controls usable in either direction.
 document.addEventListener('click',e=>{if(e.target.closest('#navSettings')){const note=document.createElement('p');note.textContent='iPhone: Safari → Chia sẻ → Thêm vào Màn hình chính. Tắt khóa xoay rồi cầm ngang khi học. Đề lưu riêng trên thiết bị và địa chỉ web này.';modal.append(note);}});
})();
