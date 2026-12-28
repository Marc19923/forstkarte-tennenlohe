const C='forst-v13',T='forst-kacheln-2'; // T nur hochzählen, wenn sich die Karte ändert
const SHELL=['./','index.html','manifest.json','icon.png','icon192.png','vendor/leaflet.js','vendor/leaflet.css','wege.json','punkte.json','kacheln.json','umrisse.json'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const n of await caches.keys()){if(n===C||n===T)continue;
  if(n==='forst-v8'||n==='forst-kacheln-1'){const old=await caches.open(n),t=await caches.open(T); // Relief ist unverändert
   for(const r of await old.keys())if(r.url.includes('/tiles/relief/'))await t.put(r,await old.match(r));}
  await caches.delete(n)}
 await self.clients.claim()})()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
