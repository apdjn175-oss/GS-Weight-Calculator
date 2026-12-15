'use strict';
// Scope-specific cache prevents interfering with other GitHub Pages projects.
const SCOPE = self.registration.scope;
const PREFIX = 'gs-weight:' + SCOPE + ':';
const CACHE = PREFIX + '1.2.0';
const url = path => new URL(path, SCOPE).href;
const HOME = url('./');
const INDEX = url('./index.html');
const ASSETS = ['./manifest.json','./icon-192.png','./icon-512.png','./icon-maskable.png'].map(url);
const FILES = [HOME, INDEX, ...ASSETS];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES.map(file => new Request(file,{cache:'reload'})))));
});
self.addEventListener('activate', event => {
  event.waitUntil((async()=>{
    for (const name of await caches.keys()) if(name.startsWith(PREFIX)&&name!==CACHE) await caches.delete(name);
    await self.clients.claim();
  })());
});
self.addEventListener('message',event=>{if(event.data?.type==='ACTIVATE_UPDATE')self.skipWaiting();});
self.addEventListener('fetch',event=>{
  const request=event.request;
  if(request.method!=='GET'||!request.url.startsWith(SCOPE))return;
  const parsed=new URL(request.url);
  const canonical=parsed.origin+parsed.pathname;
  if(request.mode==='navigate'&&(canonical===HOME||canonical===INDEX)){
    event.respondWith((async()=>{
      const cache=await caches.open(CACHE);
      // A versioned cached app shell keeps working offline; online visits get new HTML.
      try{
        const response=await fetch(request,{cache:'no-cache'});
        if(response.ok){await cache.put(HOME,response.clone());await cache.put(INDEX,response.clone());return response;}
        return (await cache.match(canonical))||response;
      }catch{ return (await cache.match(canonical))||(await cache.match(HOME))||new Response('Connect to the internet and open GS Weight Calculator again.',{status:503,headers:{'Content-Type':'text/plain'}}); }
    })());
  } else if(ASSETS.includes(canonical)){
    event.respondWith(caches.open(CACHE).then(async cache=>(await cache.match(canonical))||fetch(request)));
  }
});
