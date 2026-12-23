const CACHE='studyroom-web-v39';const FILES=['./','index.html','styles.css','themes.css','themes.js','seasonal.js','garland.svg','winter.svg','streak.css','android.css','web.css','ocr-shuffle.js','practice-v2.js','practice-v2.css','core.js','app.js','app.js?v=1.8.0','android.js','bridge.js','web.js','zip-worker.js','vendor/fflate.js','ite-hints.json','manifest.webmanifest','icon.png','icon-180.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('studyroom-web-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return;e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)));});


