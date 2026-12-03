// HB Bio · Rotina de Produção — funciona offline.
// Página: busca a versão nova quando há internet; sem internet usa a cópia guardada.
// Só guarda arquivos do próprio app (nunca login da Microsoft nem dados do OneDrive).
const C="rotina-v15";const F=["./","./index.html","./manifest.webmanifest","./icon-192.png","./icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting();});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim();});
self.addEventListener("fetch",e=>{const r=e.request,u=new URL(r.url);
  if(r.method!=="GET"||u.origin!==self.location.origin)return;
  if(r.mode==="navigate"||u.pathname.endsWith("/")||u.pathname.endsWith(".html")){
    e.respondWith(fetch(r).then(n=>{const cp=n.clone();caches.open(C).then(c=>c.put("./index.html",cp));return n;}).catch(()=>caches.match("./index.html").then(x=>x||caches.match("./"))));return;}
  e.respondWith(caches.match(r).then(x=>x||fetch(r).then(n=>{const cp=n.clone();caches.open(C).then(c=>c.put(r,cp));return n;})));});
