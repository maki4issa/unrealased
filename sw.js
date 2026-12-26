const CACHE='unreleased-v13';
const FILES=['./','./index.html','./manifest.webmanifest','./icon.svg'];
self.addEventListener('install',event=>event.waitUntil((async()=>{const cache=await caches.open(CACHE);await cache.addAll(FILES);await self.skipWaiting()})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{const keys=await caches.keys();await Promise.all(keys.filter(key=>key!==CACHE).map(key=>caches.delete(key)));await self.clients.claim()})()));
self.addEventListener('fetch',event=>{
  if(event.request.method!=='GET')return;
  const url=new URL(event.request.url);
  if(url.origin!==self.location.origin)return;
  const isPage=event.request.mode==='navigate'||url.pathname.endsWith('/index.html');
  event.respondWith((async()=>{
    const cache=await caches.open(CACHE);
    if(isPage){
      try{const response=await fetch(event.request,{cache:'no-cache'});if(response.ok)cache.put(event.request,response.clone());return response}
      catch(error){return (await cache.match(event.request))||(await cache.match('./index.html'))||Response.error()}
    }
    const cached=await cache.match(event.request);if(cached)return cached;
    try{const response=await fetch(event.request);if(response.ok)cache.put(event.request,response.clone());return response}
    catch(error){return (await cache.match('./index.html'))||Response.error()}
  })())
});
