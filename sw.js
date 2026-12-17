/* keeps a copy so the app works offline */
const CACHE='aurebesh';
const FILES=['./','css/style.css','js/sky.js','js/letters.js','js/aurebesh.js','js/main.js','fonts/AurebeshAF-Legends.woff2','images/icon.svg'];

self.addEventListener('install',e=>{
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));

/* newest version first, saved copy when offline */
self.addEventListener('fetch',e=>{
  const url=new URL(e.request.url);
  if(e.request.method!=='GET'||url.origin!==location.origin)return;
  const key=url.origin+url.pathname;
  e.respondWith((async()=>{
    const cache=await caches.open(CACHE);
    try{
      const r=await fetch(e.request);
      if(r.ok&&r.status===200)e.waitUntil(cache.put(key,r.clone()));
      return r;
    }catch(err){
      return await cache.match(key)||Response.error();
    }
  })());
});
