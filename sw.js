const version="v1.5.0";
const prefix="rilievo:"+self.registration.scope+":";
const name=prefix+version;
const files=["index.html","manifest.webmanifest","icon-192.png","icon-512.png"].map(f=>new URL(f,self.registration.scope).href);
self.addEventListener("install",event=>event.waitUntil((async()=>{
 const cache=await caches.open(name);
 await cache.addAll(files.map(url=>new Request(url,{cache:"reload"})));
 const html=await (await cache.match(files[0])).text();
 if(!html.includes('APP_VERSION="'+version+'"'))throw Error("Versione incompleta");
})()));
self.addEventListener("activate",event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==name)await caches.delete(key);
 await self.clients.claim();
})()));
self.addEventListener("message",event=>{
 if(event.data!=="verify")return;
 event.waitUntil((async()=>{
  const cache=await caches.open(name);
  const hits=await Promise.all(files.map(url=>cache.match(url)));
  event.ports[0].postMessage(hits.every(r=>r&&r.ok)?version:false);
 })());
});
self.addEventListener("fetch",event=>{
 if(event.request.method!=="GET")return;
 const url=new URL(event.request.url);
 url.search="";url.hash="";
 const key=url.href===self.registration.scope?files[0]:url.href;
 if(files.includes(key))event.respondWith((async()=>{
  const cache=await caches.open(name);
  return await cache.match(key)||fetch(event.request);
 })());
});
