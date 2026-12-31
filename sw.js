// Aşiyan Evleri: önce ağdan dener, bağlantı yoksa son kaydedilen sürümü açar; telefon bildirimlerini gösterir.
const C="asiyan-v12",CORE=["./","./index.html","./app.js?v=20261231b","./lib/xlsx-0.18.5.min.js","./manifest.webmanifest","./icon-192.png","./icon-512.png","./icon-180.png","./icon-maskable-512.png","./badge-96.png","./favicon-32.png","./img/bina-960.webp","./img/bina.webp","./img/fiup-logo.webp","./img/fiup-maskot.webp"];
// Bildirimin telefona ulaştığını / açıldığını yönetime bildirmek için (yalnızca imzalı bildirim kimliği gider)
const API="https://script.google.com/macros/s/AKfycbzj2aC5lYaXTwm0O3IiD1RYQQHl8-pJPtia8LPfGmwBfnNW33fEDnWy-ZTlaJL4DgB9/exec";
function iz(x,t){if(!x||!x.b||!x.s||!x.r)return Promise.resolve();
  return fetch(API,{method:"POST",mode:"no-cors",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify({op:"pushIz",b:x.b,s:x.s,r:x.r,t})}).catch(()=>{})}
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)).catch(()=>{}));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok&&new URL(e.request.url).origin===location.origin){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}return r})
    .catch(()=>caches.match(e.request).then(r=>r||(e.request.mode==="navigate"?caches.match("./index.html"):undefined))))});
self.addEventListener("push",e=>{let d={};try{d=e.data?e.data.json():{}}catch(x){d={body:e.data?e.data.text():""}}
  e.waitUntil(Promise.all([
    self.registration.showNotification(d.title||"Aşiyan Evleri",{body:d.body||"",icon:"icon-192.png",badge:"badge-96.png",tag:d.tag||undefined,data:{url:d.url||"./",iz:d.iz||null}}),
    iz(d.iz,"u")]))});
self.addEventListener("notificationclick",e=>{e.notification.close();const dt=e.notification.data||{},url=new URL(dt.url||"./",self.registration.scope).href;
  e.waitUntil(Promise.all([iz(dt.iz,"a"),
    self.clients.matchAll({type:"window",includeUncontrolled:true}).then(cs=>{for(const c of cs)if(c.url.startsWith(self.registration.scope)&&"focus" in c)return c.focus();return self.clients.openWindow(url)})]))});
