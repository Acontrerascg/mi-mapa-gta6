// My Leonida · service worker 8.2.0
const prefix='puntos-'+self.registration.scope+'-',revision='8.2.0',version=prefix+revision,datos=prefix+'datos';
// Entrega de la 8.2.0. Cambiar esta línea hace que se revise todo y se descargue lo que cambió.
const entrega='2';
const files=['./','./index.html','./app.webmanifest','./icon-192.png','./icon-512.png','./atlas-data.js','./edificios.js','./entradas.js','./explore.js','./mallas.js','./routes.js','./cloud.js','./catalogo-datos.js','./catalogo.js','./build.js','./extras.js','./idioma.js','./rosa.css','./LICENCIAS.txt','./fuente-barlow-400.woff2','./fuente-barlow-600.woff2','./fuente-barlow-semi-condensed-500.woff2','./fuente-barlow-semi-condensed-600.woff2','./fuente-barlow-condensed-600.woff2','./fuente-barlow-condensed-700.woff2','./fuente-outfit-600.woff2'];
// Huella de cada archivo. Lo que no cambió se copia de la caché anterior y no se vuelve a descargar.
const huellas={"./":"fdac75b7c376c551","./index.html":"fdac75b7c376c551","./app.webmanifest":"0f21602bc34d4cb2","./icon-192.png":"b03dc0df451c6243","./icon-512.png":"dbe5b3cb8de1ede6","./atlas-data.js":"c77cad7fbe6c6334","./edificios.js":"3ee48650ed27b3f7","./entradas.js":"8321b30cc0b011bd","./explore.js":"b6b190462690203c","./mallas.js":"0f236850c76d1312","./routes.js":"2d5c2b957949d8f4","./cloud.js":"81419da116e1487f","./catalogo-datos.js":"158b2c8a4d818988","./catalogo.js":"d0bbbd63fb24a53b","./build.js":"54d9d62a384bdf93","./extras.js":"9f1114b486d6ba3b","./idioma.js":"54d5a190cbe9e9b2","./rosa.css":"434a338152d4ec70","./LICENCIAS.txt":"97315d0e8701c89a","./fuente-barlow-400.woff2":"ecda3dececea6918","./fuente-barlow-600.woff2":"87bea23eaaaeb69e","./fuente-barlow-semi-condensed-500.woff2":"8f2a870811f1f343","./fuente-barlow-semi-condensed-600.woff2":"45e423d6c56a508c","./fuente-barlow-condensed-600.woff2":"1db1bfc7c7e6edde","./fuente-barlow-condensed-700.woff2":"7b0a1a64379e0903","./fuente-outfit-600.woff2":"5bfedc3097b26c54"};
const conVersion=new Set(['./edificios.js','./entradas.js','./explore.js','./mallas.js','./catalogo-datos.js','./catalogo.js','./build.js','./extras.js','./idioma.js','./rosa.css']);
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
const huella=async b=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',b))].map(x=>x.toString(16).padStart(2,'0')).join('').slice(0,16);
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const previas=[];for(const k of await caches.keys())if(k.startsWith(prefix)&&k!==datos)previas.push(await caches.open(k));
 const tipo=r=>r.headers.get('Content-Type')||'application/octet-stream';
 // Busca el archivo exacto en lo que este dispositivo ya tiene: una caché anterior o la descarga que acaba de hacer la página.
 async function guardado(name,key){
  const h=huellas[name];if(!h)return;
  for(const c of previas){const r=await c.match(key);if(r){const t=tipo(r),b=await r.arrayBuffer();if(await huella(b)===h)return [b,t]}}
  try{const r=await fetch(key+(conVersion.has(name)?'?v='+revision:''),{cache:'force-cache'});if(r.ok){const t=tipo(r),b=await r.arrayBuffer();if(await huella(b)===h)return [b,t]}}catch{}
 }
 async function traer(name,key){
  const listo=await guardado(name,key);if(listo)return listo;
  const response=await fetch(key+'?release='+revision+'-'+entrega,{cache:'no-store'});
  if(!response.ok)throw new Error('No se pudo actualizar '+key);
  // Lee el cuerpo entero ahora. Dejarlo a medias ocupa la conexión y bloquea las demás.
  const body=await response.arrayBuffer();
  if(marks[name]){
   const text=new TextDecoder().decode(body);
   for(const mark of marks[name])if(!text.includes(mark))throw new Error('Versión anterior de '+name)
  }
  return [body,tipo(response)]
 }
 // Descarga y comprueba todo antes de escribir. Nunca queda una caché a medias. La portada se pide una sola vez.
 const pedidos=new Map(),ready=await Promise.all(files.map(async(name,i)=>{
  const real=name==='./index.html'?'./':name;if(!pedidos.has(real))pedidos.set(real,traer(real,urls[files.indexOf(real)]));
  const [body,type]=await pedidos.get(real);
  return [urls[i],new Response(body,{status:200,headers:{'Content-Type':type}})]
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
