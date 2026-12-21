const CACHE='pokepulse-v016', ART_CACHE='pokepulse-v5-art';
const assets=['pulse-016.js','pulse-016.css','index.html','manifest.webmanifest','icon.svg','volt-180.png','volt-192.png','volt-512.png','news.json'];
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 await cache.addAll(assets.map(path=>new Request(new URL(path,self.registration.scope),{cache:'reload'})));
 await self.skipWaiting()
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 // Reuse the existing capped artwork cache during upgrades.
 await Promise.all((await caches.keys()).filter(k=>k.startsWith('pokepulse-')&&![CACHE,ART_CACHE].includes(k)).map(k=>caches.delete(k)));
 await self.clients.claim()
})()));
let writes=Promise.resolve();
async function imageResponse(request){
 const cache=await caches.open(ART_CACHE);
 const hit=await cache.match(request);
 if(hit)return hit;
 try{
  const res=await fetch(request);
  if(res.ok||res.type==='opaque'){
   const copy=res.clone();
   writes=writes.then(async()=>{
    await cache.put(request,copy);
    const keys=await cache.keys();
    await Promise.all(keys.slice(0,-50).map(k=>cache.delete(k)))
   }).catch(()=>{});
   await writes
  }
  return res
 }catch(err){
  throw err
 }
}
self.addEventListener('fetch',e=>{
 const req=e.request,url=new URL(req.url);
 if(req.method!=='GET')return;
 if(req.destination==='image'&&url.protocol==='https:'&&['cdn.leekduck.com','raw.githubusercontent.com'].includes(url.hostname)){
  e.respondWith(imageResponse(req));return
 }
 if(!url.href.startsWith(self.registration.scope))return;
 const path=url.pathname.slice(new URL(self.registration.scope).pathname.length);
 if(req.mode==='navigate'&&(path.startsWith('events/')||path===''||path==='index.html'||["events/", "shundo-hunter/", "stardust-planner/", "raids/", "calendar/", "pokedex/", "updates/", "news/"].includes(path))){
  e.respondWith((async()=>{
   const fallback=await caches.match(new URL('index.html',self.registration.scope).href,{cacheName:CACHE});
   try{
    const res=await fetch(req,typeof AbortSignal.timeout==='function'?{signal:AbortSignal.timeout(4500)}:{});
    return res.status>=500&&fallback?fallback:res
   }catch{return fallback||Response.error()}
  })());return
 }
 if(assets.includes(path))e.respondWith((async()=>{
  const cached=await caches.match(req,{cacheName:CACHE,ignoreSearch:true});
  if(cached&&path!=='news.json')return cached;
  try{const response=await fetch(req);return response.ok?response:cached||response}catch{return cached||Response.error()}
 })())
});
self.addEventListener('push',e=>{
 const m=e.data.json();
 e.waitUntil(self.registration.showNotification(m.title,{body:m.body,tag:m.key,icon:'/volt-192.png',data:{event:m.event}}))
});
self.addEventListener('notificationclick',e=>{
 const id=e.notification.data?.event;
 e.notification.close();
 e.waitUntil(clients.openWindow(id?'/events/?reminder='+encodeURIComponent(id):e.notification.tag==='test'?'/#notifications':'/events/'))
});
