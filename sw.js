const CACHE='studyroom-web-v32';const FILES=['./','index.html','styles.css','streak.css','android.css','web.css','ocr-shuffle.js','core.js','app.js','app.js?v=1.7.1','android.js','bridge.js','web.js','zip-worker.js','vendor/fflate.js','ite-hints.json','manifest.webmanifest','icon.png','icon-180.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('studyroom-web-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return;e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)));});


