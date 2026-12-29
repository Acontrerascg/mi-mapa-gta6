const prefix='puntos-'+self.registration.scope,version=prefix+'-1';
const files=['./','./index.html','./leonida-map.jpg','./app.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(version).then(c=>c.addAll(files))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix+'-')&&k!==version).map(k=>caches.delete(k))))));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!files.some(f=>new URL(f,self.registration.scope).href===e.request.url))return;
 e.respondWith((async()=>{const c=await caches.open(version);try{const r=await fetch(e.request);if(r.ok)await c.put(e.request,r.clone());return r}catch{return c.match(e.request)}})())
});
