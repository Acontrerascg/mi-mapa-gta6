const prefix='puntos-'+self.registration.scope+'-',version=prefix+'5.1.1';
const files=['./','./index.html','./app.webmanifest','./icon-192.png','./icon-512.png','./atlas-data.js','./explore.js','./routes.js','./cloud.js','./rosa.css'];
self.addEventListener('install',e=>e.waitUntil(caches.open(version).then(c=>c.addAll(files.map(f=>new Request(f,{cache:'reload'}))))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==version).map(k=>caches.delete(k))))));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const url=new URL(e.request.url);url.search='';url.hash='';
 if(!files.some(f=>new URL(f,self.registration.scope).href===url.href))return;
 e.respondWith(caches.open(version).then(async c=>(await c.match(url.href))||fetch(e.request)))
});
