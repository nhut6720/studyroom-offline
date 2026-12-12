importScripts('vendor/fflate.js');
self.onmessage=e=>{
 try{
  let total=0,count=0;
  const files=fflate.unzipSync(new Uint8Array(e.data),{filter:item=>{
   const p=item.name.replace(/\\/g,'/');
   if(p.startsWith('/')||p.includes(':')||p.split('/').includes('..'))throw Error('ZIP có đường dẫn không hợp lệ');
   if(!/\.(json|png|jpe?g|webp|svg)$/i.test(p))return false;
   if(++count>10000||item.originalSize>64*1024*1024||(total+=item.originalSize)>512*1024*1024)throw Error('ZIP quá lớn. Hãy chia mỗi lần nhập thành một vài đề.');
   return true;
  }});
  const list=Object.entries(files).map(([path,bytes])=>({path,bytes}));self.postMessage({list},list.map(x=>x.bytes.buffer));
 }catch(err){self.postMessage({error:err.message});}
};
