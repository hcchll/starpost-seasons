const key='seasons-four-240-v1',scope=self.registration.scope;
const files=['index.html','cat-180.png','cat-192.png','cat-512.png','seasons.webmanifest'].map(p=>new URL(p,scope).href);
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(key);
 await c.addAll(files.map(u=>new Request(u,{cache:'reload'})));
 const body=await (await c.match(files[0])).text();
 if(!body.includes('post-season-expanded-1'))throw Error('wrong release');
 await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);u.search='';u.hash='';
 if(e.request.method!=='GET'||!u.href.startsWith(scope))return;
 const f=u.href===scope?files[0]:u.href;
 if(!files.includes(f))return;
 e.respondWith((async()=>{
 const c=await caches.open(key);
 if(f===files[0]){
 try{const r=await fetch(e.request,{cache:'no-cache'});if(r.ok&&(await r.clone().text()).includes('post-season-expanded-1')){await c.put(f,r.clone());return r}}catch{}
 }
 return await c.match(f)||fetch(e.request);
 })());
});