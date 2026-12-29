// VEZQORA mini apps PWA - network first, sem prender versao antiga
const CACHE="vezqora-mini-apps-v10-relatorio-gerente";
const CORE=["./mini-app.html","./mini-app-moto-eletrica.html","./manifest-mini-app.webmanifest","./manifest-moto.webmanifest","./icon-vezqora.svg","./icon-moto.svg","./mini-app-tatuador.html","./manifest-tatuador.webmanifest","./icon-tatuador.svg","./mini-app-jiu-jitsu.html","./manifest-jiu-jitsu.webmanifest","./icon-jiu-jitsu.svg","./mini-app-mesas-camera.html","./manifest-mesas-camera.webmanifest","./icon-mesas-camera.svg","./mini-app-estoque-camera.html","./manifest-estoque-camera.webmanifest","./icon-estoque-camera.svg","./sistema-estoque-vivo.html","./manifest-sistema-estoque.webmanifest"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(CACHE).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
