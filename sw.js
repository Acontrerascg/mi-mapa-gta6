// My Leonida · service worker 8.1.0
const prefix='puntos-'+self.registration.scope+'-',revision='8.1.0',version=prefix+revision,datos=prefix+'datos';
// Entrega de la 8.1.0. Cambiar esta línea hace que se descargue de nuevo todo.
const entrega='2';
const files=['./','./index.html','./app.webmanifest','./icon-192.png','./icon-512.png','./atlas-data.js','./edificios.js','./entradas.js','./explore.js','./mallas.js','./routes.js','./cloud.js','./catalogo-datos.js','./catalogo.js','./build.js','./extras.js','./idioma.js','./rosa.css','./LICENCIAS.txt','./fuente-barlow-400.woff2','./fuente-barlow-600.woff2','./fuente-barlow-semi-condensed-500.woff2','./fuente-barlow-semi-condensed-600.woff2','./fuente-barlow-condensed-600.woff2','./fuente-barlow-condensed-700.woff2','./fuente-outfit-600.woff2'];
const urls=files.map(f=>new URL(f,self.registration.scope).href);
// Texto que solo tiene la versión correcta de cada archivo. Si un intermediario entrega
// uno anterior, la instalación entera se cancela y sigue activa la versión previa.
const marks={
 './':['My Leonida','explore.js?v='+revision,'edificios.js?v='+revision],
 './index.html':['My Leonida','explore.js?v='+revision,'edificios.js?v='+revision],
 './explore.js':['My Leonida','const bridgeBounds63=',"const version65='"+revision+"'"],
 './mallas.js':['window.meshData=','revision '+revision],
 './edificios.js':["revision:'"+revision+"'"],
 './entradas.js':['const entradasVerificadas=','revision '+revision],
 './catalogo-datos.js':['const catalogoDatos=','revision '+revision],
 './catalogo.js':['const catalogo65=','const ayudas=','revision '+revision],
 './build.js':['const build7=','revision '+revision],
 './extras.js':['const zones65=','revision '+revision],
 './idioma.js':['const en7=','revision '+revision],
 './rosa.css':['.offer62','.bluePreview65','#catalogo65','fuente-barlow-400.woff2'],
 './LICENCIAS.txt':['earcut','CC BY 4.0']
};
self.addEventListener('install',event=>event.waitUntil((async()=>{
 // Descarga y comprueba todo antes de escribir. Nunca queda una caché a medias.
 const ready=await Promise.all(files.map(async(name,i)=>{
  const key=urls[i],response=await fetch(key+'?release='+revision+'-'+entrega,{cache:'no-store'});
  if(!response.ok)throw new Error('No se pudo actualizar '+key);
  // Lee el cuerpo entero ahora. Dejarlo a medias ocupa la conexión y bloquea las demás.
  const body=await response.arrayBuffer();
  if(marks[name]){
   const text=new TextDecoder().decode(body);
   for(const mark of marks[name])if(!text.includes(mark))throw new Error('Versión anterior de '+name)
  }
  return [key,new Response(body,{status:200,headers:{'Content-Type':response.headers.get('Content-Type')||'application/octet-stream'}})]
 }));
 await caches.delete(version);
 const cache=await caches.open(version);
 try{for(const [key,response] of ready)await cache.put(key,response)}
 catch(e){await caches.delete(version);throw e}
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 await self.clients.claim();
 // Solo cachés de esta app. Las teselas y las de otros sitios no se tocan.
 const keys=await caches.keys();
 await Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==version&&k!==datos).map(k=>caches.delete(k)));
})()));
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET')return;
 const url=new URL(event.request.url),asked=url.searchParams.get('v');
 if(url.href.startsWith(self.registration.scope+'datos-')&&url.searchParams.has('h')){event.respondWith(category(event.request,url));return}
 url.search='';url.hash='';
 if(!urls.includes(url.href))return;
 // Una página de otra versión pide sus propios archivos a la red, no los de esta caché.
 if(asked&&asked!==revision&&event.request.mode!=='navigate')return;
 event.respondWith((async()=>{
  const cache=await caches.open(version);
  return (await cache.match(url.href))||fetch(event.request);
 })());
});
// Categorías del catálogo: se guardan al abrirlas y su huella (h) cambia con el contenido.
async function category(request,url){
 const cache=await caches.open(datos),saved=await cache.match(url.href);if(saved)return saved;
 const response=await fetch(request.url,{cache:'no-cache'});
 if(response.ok){
  const body=await response.arrayBuffer(),hash=[...new Uint8Array(await crypto.subtle.digest('SHA-256',body))].map(b=>b.toString(16).padStart(2,'0')).join('');
  const copy=()=>new Response(body,{status:200,headers:{'Content-Type':'application/json'}});
  // Solo guarda el archivo que corresponde a esta versión de la app.
  if(hash.startsWith(url.searchParams.get('h'))){
   for(const old of await cache.keys())if(new URL(old.url).pathname===url.pathname)await cache.delete(old);
   await cache.put(url.href,copy()).catch(()=>{})
  }
  return copy()
 }
 return response
}
