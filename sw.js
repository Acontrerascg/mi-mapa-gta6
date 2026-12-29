const prefix='puntos-'+self.registration.scope+'-',revision='6.2.1',version=prefix+revision;
const files=['./','./index.html','./app.webmanifest','./icon-192.png','./icon-512.png','./atlas-data.js','./explore.js','./routes.js','./cloud.js','./rosa.css'];
const urls=files.map(f=>new URL(f,self.registration.scope).href);
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(version);
 // Request a fresh release even if an intermediate cache still holds the old files.
 await Promise.all(urls.map(async key=>{
  const response=await fetch(key+'?release='+revision,{cache:'no-store'});
  if(!response.ok)throw new Error('No se pudo actualizar '+key);
  if(key.endsWith('/explore.js')&&!(await response.clone().text()).includes('const bridgeBounds63='))throw new Error('Catálogo 3D pendiente');
  if(key.endsWith('/rosa.css')&&!(await response.clone().text()).includes('.offer62'))throw new Error('Estilos 3D pendientes');
  if(key.endsWith('/explore.js')||key===urls[0]||key===urls[1]){
   if(!(await response.clone().text()).includes('My Leonida'))throw new Error('Versión anterior del mapa');
  }
  await cache.put(key,response);
 }));
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 await self.clients.claim();
 const keys=await caches.keys();
 await Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==version).map(k=>caches.delete(k)));
})()));
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET')return;
 const url=new URL(event.request.url);
 url.search='';url.hash='';
 if(!urls.includes(url.href))return;
 event.respondWith((async()=>{
  const cache=await caches.open(version);
  return (await cache.match(url.href))||fetch(event.request);
 })());
});
