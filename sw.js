const CACHE='kasir-v1';
const FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('kasir-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
// Ambil dari internet dulu; kalau offline, pakai cache
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).then(r=>{
    if(r.ok||r.type==='opaque'){const s=r.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(e.request,s)))}
    return r;
  }).catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
