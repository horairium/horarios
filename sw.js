const CACHE='horarios-202612171058', APP=["./","index.html","app.dat","manifest.webmanifest","escritorio/icono.png","escritorio/icono-192.png","escritorio/icono-512.png","escritorio/logo.svg"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(APP)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{const r=e.request; if(r.method!=='GET') return;
  e.respondWith(fetch(r).then(res=>{ if(res.ok&&new URL(r.url).origin===location.origin){const c=res.clone(); caches.open(CACHE).then(x=>x.put(r,c));} return res; }).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('index.html'))));});
