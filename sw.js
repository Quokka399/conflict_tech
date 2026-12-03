const CACHE='conflict-tech-v3.0';
const BASE=self.registration.scope;
const FILES=['index.html','lite.html','manifest.json','icon.svg','icon-192.png','icon-512.png'];
self.addEventListener('install',event=>{event.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(FILES.map(f=>new Request(new URL(f,BASE),{cache:'reload'})));await self.skipWaiting()})())});
self.addEventListener('activate',event=>{event.waitUntil((async()=>{for(const k of await caches.keys()){if(k.startsWith('conflict-tech-')&&k!==CACHE)await caches.delete(k)}await self.clients.claim()})())});
self.addEventListener('fetch',event=>{const req=event.request,url=new URL(req.url);if(req.method!=='GET'||!url.href.startsWith(BASE))return;const relative=url.pathname.slice(new URL(BASE).pathname.length);const file=relative===''?'index.html':relative;if(!FILES.includes(file))return;const key=new URL(file,BASE).href;event.respondWith((async()=>{const cache=await caches.open(CACHE);const cached=await cache.match(key);if(cached)return cached;try{return await fetch(req)}catch{return new Response('Offline: resource unavailable',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}})}})())});
