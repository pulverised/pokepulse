const CACHE='pokepulse-v5';self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['./index.html','./manifest.webmanifest','./icon.svg','./volt-180.png','./volt-192.png','./volt-512.png','./news.json'])).then(()=>self.skipWaiting())));self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('pokepulse-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));self.addEventListener('fetch',e=>{if(e.request.mode==='navigate')e.respondWith(fetch(e.request).catch(()=>caches.match('./index.html')));else if(e.request.method==='GET'&&new URL(e.request.url).origin===self.location.origin)e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)));});
const ART_CACHE='pokepulse-v5-art';
self.addEventListener('fetch',e=>{
 const url=new URL(e.request.url);
 if(e.request.method!=='GET'||e.request.destination!=='image'||!['cdn.leekduck.com','raw.githubusercontent.com'].includes(url.hostname)||url.protocol!=='https:')return;
 e.respondWith((async()=>{
 const cache=await caches.open(ART_CACHE);
 const hit=await cache.match(e.request);
 if(hit)return hit;
 const res=await fetch(e.request);
 if(res.ok||res.type==='opaque'){
 try{
 await cache.put(e.request,res.clone());
 const keys=await cache.keys();
 await Promise.all(keys.slice(0,Math.max(0,keys.length-50)).map(k=>cache.delete(k)))
 }catch{}
 }
 return res
 })())
});
self.addEventListener('notificationclick',e=>{
 e.notification.close();
 e.waitUntil(self.clients.openWindow('./#events'))
});
