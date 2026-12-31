/* My Leonida · catalogo.js · revision 8.2.0
   Catálogo por categorías, cargadas solo al abrirlas. El progreso usa el mismo guardado del
   mapa (encontrados y favoritos), así que entra en la copia, en Restaurar y en Supabase.
   Una ficha enlazada con un marcador existente comparte su estado y nunca lo duplica. */
const catalogo65=(()=>{
'use strict';
const tipos={carro:['Carros','🚘'],moto:['Motos','🏍️'],barco:['Barcos','🚤'],aereo:['Aéreos','✈️'],arma:['Armas','🎯'],accesorio:['Accesorios de armas','🔧'],ropa:['Ropa','👕'],lentes:['Lentes','🕶️'],gorra:['Gorras','🧢'],calzado:['Calzado','👟'],peinado:['Peinados','💇'],tatuaje:['Tatuajes','🖋️'],tuneo:['Talleres y tuneo','🛠️'],encuentro:['Encuentros aleatorios','⚡'],easteregg:['Easter eggs','👽'],misterio:['Misterios','🔎'],coleccionable:['Coleccionables','💎'],oceano:['Puntos del océano','🤿'],snapmatic:['Snapmatic y perdibles','📸'],interior:['Valor en interiores','💰'],entrada:['Entradas de edificios','🚪'],mejora:['Mejoras permanentes','💪'],guarida:['Guaridas de bandas','🏴'],base:['Base militar','🪖'],cita:['Romance y citas','💞'],mision:['Misiones escondidas','🗝️'],guia:['Guías y tips','💡']};
const quien={jason:'Jason',lucia:'Lucia',ambos:'Ambos'},confianza={confirmado:'Confirmado',probable:'Probable','sin-confirmar':'Sin confirmar'};
// La palabra cambia según el tipo: se encuentra, se consigue, se visita o se completa.
const verbo=t=>t==='guia'?['leído','Marcar leído','Leído']:['coleccionable','oceano','easteregg'].includes(t)?['encontrado','Marcar encontrado','Encontrado']:['tuneo','interior','entrada','base'].includes(t)?['visitado','Marcar visitado','Visitado']:['encuentro','misterio','snapmatic','mejora','guarida','cita','mision'].includes(t)?['completado','Marcar completado','Completado']:['conseguido','Marcar conseguido','Conseguido'];
// Tipos cuyo nombre ya puede revelar historia.
const libre=new Set(['carro','moto','barco','aereo','arma','accesorio']);
const dataKey=key+'-catalogo-fichas-v1',oldKey=key+'-catalogo-v1',LIMIT=2500000;
const datos=typeof catalogoDatos==='object'&&Array.isArray(catalogoDatos.categorias)?catalogoDatos:{categorias:[],origenes:{}};
const cats=new Map(datos.categorias.map(c=>[c.id,c])),loaded=new Map(),waiting=new Map(),byRow=new Map(),byOrigin=new Map(),units=new Map();
// Nivel de spoilers: sale del capítulo y de catUnknown, sin ajustes nuevos. Todos empiezan en Balanceado, el recomendado.
if(opts.catNames!==3||!['mask','show'].includes(opts.catUnknown)){opts.catUnknown='show';opts.catNames=3}
const niveles7=[
 ['extremo','🔒','Extremo','Oculta lo de capítulos más adelante del tuyo y también todo lo que no tiene capítulo confirmado. Puede tapar cosas que no son spoilers y deja menos puntos en el mapa.'],
 ['balanceado','⚖️','Balanceado','Oculta solo lo confirmado para capítulos más adelante del tuyo. Lo que no tiene capítulo confirmado se ve.'],
 ['todo','👁️','Ver todo','No oculta nada, aunque sea de capítulos que no has jugado.']],
 nivel7=()=>opts.chapter===0?'todo':opts.catUnknown==='mask'?'extremo':'balanceado';
const text=(v,n)=>typeof v==='string'?v.trim().slice(0,n):'';
const https=v=>{try{const u=new URL(v);return u.protocol==='https:'?u.href:''}catch{return ''}};
const zoneCache=new Map();
function zoneName(u){
 const k=u.x+','+u.y;if(!zoneCache.has(k))zoneCache.set(k,typeof zones65==='object'?zones65.name(u):'');
 return zoneCache.get(k)
}
// ------------------------------------------------------- carga bajo demanda ---
// Capítulo deducido de una regla general y no de la fuente de la ficha. Lo calcula capitulos.py.
const fuentesCap7=(()=>{const a=['https://gtaculture.com/guides/gta-6-can-you-go-to-vice-city-chapter-1','GTA Culture · Vice City in Chapter 1'],b=['https://games.gg/grand-theft-auto-vi/guides/grand-theft-auto-6-map-unlock-how-to-reveal-full-map/','GAMES.GG · Map unlock'],c=['https://gta6gang.com/guides/gta6-what-unlocks-when.html','GTA6Gang · What unlocks when'];
 return {m:[a,b],t:[['https://gta6guides.cc/guides/gta-6-shops-and-services/','GTA6Guides · Shops and services'],['https://gtaculture.com/guides/gta-6-how-to-get-sniper-rocket-launcher','GTA Culture · Gun stores']],v:[['https://gta.guide/gta-6/guides/rare-vehicles','gta.guide · Rare vehicles'],b],l:[['https://games.gg/grand-theft-auto-vi/guides/grand-theft-auto-6-how-to-get-the-key-cloner/','GAMES.GG · Key Cloner'],['https://leonidamotorclub.com/gta-6/cars/key-cloner/','Leonida Motor Club · Key Cloner']],d:[c],x:[c,['https://www.vice-atlas.com/briefings/gta6-chapter-unlocks/','Vice Atlas · Chapter unlocks']],g:[['https://gtascoop.com/guides/gta-6-random-encounters/','GTA Scoop · Random encounters'],c]}})();
const porque7=f=>f.regla[0]==='x'?'Se abre con la misión «'+f.regla.slice(2)+'».':{m:'Regla general: al terminar «Gone Fishing» se abre todo el mapa. Puede haber excepciones.',t:'Regla general: las tiendas abren desde el capítulo 1. Parte del surtido puede llegar después.',v:'Regla general: puedes robar vehículos desde el capítulo 1. Registrarlos llega en el 2.',l:'Se abre sin llave: necesitas el clonador, que llega en el capítulo 3.',d:'Necesitas a Lucia, que se juega desde el capítulo 2.',g:'Lo sitúan ahí las guías de encuentros.'}[f.regla];
function expand(o,cat){
 if(o?.v!==1||!Array.isArray(o.r))throw Error('Formato de datos no válido');
 return o.r.map(r=>{
  const {s,u,...f}=r;f.cat=cat;f.capitulo??=null;f.confianza||='probable';f.obtener||=[];
  f.fuentes=s.map(i=>({url:o.s[i][0],nombre:o.s[i][1],oficial:!!o.s[i][2]}));
  if(f.regla)for(const [url,nombre] of fuentesCap7[f.regla[0]])f.fuentes.push({url,nombre,oficial:false});
  f.ubicaciones=u.map(a=>({x:a[0],y:a[1],zona:a[2],origen:a[3],unico:!!a[4],aprox:!!a[5]}));return f
 })
}
function index(rows,cat){
 loaded.set(cat,rows);
 for(const f of rows){
  byRow.set(f.id,f);f.unit=/ card$/.test(f.clase||'')&&f.nombre.includes(':')?f.clase+'|'+f.nombre:f.id;
  if(!units.has(f.unit))units.set(f.unit,[]);units.get(f.unit).push(f);
  for(const o of new Set([...f.ubicaciones.map(u=>u.origen),...origenesRuta(f)]))if(o){if(!byOrigin.has(o))byOrigin.set(o,[]);byOrigin.get(o).push(f)}
 }
 return rows
}
function load(id){
 if(loaded.has(id))return Promise.resolve(loaded.get(id));
 if(!waiting.has(id)){
  const c=cats.get(id);
  waiting.set(id,(async()=>{
   const fotos=loadFotos(),r=await fetch(c.archivo+'?h='+c.hash,{signal:AbortSignal.timeout(25000)});
   if(!r.ok)throw Error('HTTP '+r.status);
   const o=await r.json();await fotos;return index(expand(o,id),id)
  })().finally(()=>waiting.delete(id)))
 }
 return waiting.get(id)
}
const loadAll=()=>Promise.all([...cats.keys()].map(load)),loadExtra=()=>Promise.all([loadRadio(),loadFotos()]);
// Fichas propias cargadas a mano desde un archivo JSON.
function clean(r){
 if(!r||typeof r!=='object')return 'no es una ficha';
 if(typeof r.id!=='string'||!/^[a-z0-9][a-z0-9-]{2,79}$/.test(r.id))return 'id no válido';
 if(!Object.hasOwn(tipos,r.tipo))return 'tipo desconocido';
 const nombre=text(r.nombre,120);if(!nombre)return 'falta el nombre';
 const list=v=>Array.isArray(v)?v:[],fuentes=list(r.fuentes).slice(0,12).map(f=>({url:https(f?.url),nombre:text(f?.nombre,160),oficial:f?.oficial===true})).filter(f=>f.url);
 if(!fuentes.length)return 'falta una fuente https';
 const cap=r.capitulo;if(cap!=null&&!(Number.isInteger(cap)&&cap>=1&&cap<=5))return 'capítulo no válido';
 const f={id:r.id,tipo:r.tipo,nombre,capitulo:cap??null,perdible:r.perdible===true,obtener:list(r.obtener).map(s=>text(s,500)).filter(Boolean).slice(0,20),fuentes,confianza:Object.hasOwn(confianza,r.confianza)?r.confianza:'sin-confirmar',
  ubicaciones:list(r.ubicaciones).slice(0,60).filter(u=>Number.isFinite(u?.x)&&Number.isFinite(u?.y)&&u.x>=202&&u.x<=202+W&&u.y>=206&&u.y<=206+H).map(u=>({x:u.x,y:u.y,zona:text(u.zona,120)})),
  fotos:list(r.fotos).slice(0,8).map(f=>({url:https(f?.url),credito:text(f?.credito,160),permiso:text(f?.permiso,160)})).filter(f=>f.url&&f.credito&&f.permiso),
  resultados:list(r.resultados).slice(0,6).filter(v=>Object.hasOwn(quien,v?.con)).map(v=>({con:v.con,texto:text(v.texto,600),recompensa:text(v.recompensa,200)}))};
 for(const [k,n] of [['marca',80],['clase',120],['perdibleHasta',300],['exclusivo',200],['descripcion',2000],['activador',600],['precio',80],['tienda',160],['edificio',160],['acceso',500]])if(text(r[k],n))f[k]=text(r[k],n);
 if(text(r.mejora?.stat,60))f.mejora={stat:text(r.mejora.stat,60),cantidad:text(r.mejora.cantidad,120),personaje:Object.hasOwn(quien,r.mejora.personaje)?r.mejora.personaje:''};
 return f
}
function parseRows(o){
 const rows=Array.isArray(o)?o:o?.fichas;if(!Array.isArray(rows)||rows.length>6000)throw Error('El archivo no tiene una lista de fichas válida.');
 const good=new Map(),bad=[];
 for(const r of rows){const c=clean(r);if(typeof c==='string')bad.push(String(r?.id||'sin id').slice(0,60)+': '+c);else if(good.has(c.id))bad.push(c.id+': id repetido');else good.set(c.id,c)}
 return {good,bad}
}
let warn='';
function loadOwn(){
 try{const raw=localStorage.getItem(dataKey);if(!raw)return;const rows=[...parseRows(JSON.parse(raw)).good.values()].map(f=>({...f,cat:'X'}));index(rows,'X');cats.set('X',{id:'X',nombre:'Mis fichas',icono:'📁',nota:'Cargadas por ti en este dispositivo.',fichas:rows.length,piezas:rows.length,tipos:{}})}
 catch{warn='No se pudieron leer tus fichas cargadas.'}
}
// ----------------------------------------------------------- progreso ---
const cid=f=>'cat:'+f.id;
// Marcadores del mapa que representan justo esta ficha y ninguna otra.
const comoTitulo=f=>['mision','cita','encuentro','misterio','mejora','guia','snapmatic'].includes(f.tipo)?'Qué hacer':'Cómo conseguirlo';
const own=f=>f.ubicaciones.filter(u=>u.unico&&byId.has(u.origen)).map(u=>u.origen);
const links=f=>{const a=own(f);return f.ubicaciones.length===1&&a.length===1||libre.has(f.tipo)?a:[]};
// Misiones y easter eggs con varios puntos: una ficha y sus lugares numerados, cada uno con su marca.
function origenesRuta(f){return (f.ruta||[]).flatMap(p=>[p.o,...(p.k||[]).filter(k=>!k.startsWith('cat:'))])}
const claves=p=>p.claves||=[byId.has(p.o)?p.o:'cat:paso-'+(p.o||p.c),...(p.k||[]),...(p.o?['cat:encuentro-'+p.o]:[])];
const pasoHecho=(f,p)=>found.has(cid(f))||claves(p).some(k=>found.has(k));
const hechos=f=>f.ruta.filter(p=>pasoHecho(f,p)).length,siguiente=f=>f.ruta.find(p=>!pasoHecho(f,p));
const puntos=f=>f.ruta?f.ruta.filter(p=>p.x!=null):f.ubicaciones;
function marcarPaso(f,p){
 const todo=found.has(cid(f)),on=pasoHecho(f,p),ok=change(()=>{
  if(on){if(todo){found.delete(cid(f));for(const q of f.ruta)found.add(claves(q)[0])}for(const k of claves(p))found.delete(k)}
  else{found.add(claves(p)[0]);if(f.ruta.every(q=>pasoHecho(f,q)))found.add(cid(f))}
 });
 if(!ok)alert($('warning').textContent||'No se pudo guardar.');else if(!on&&done(f))message('¡Completado! '+f.nombre);return ok
}
const has=(set,f)=>(units.get(f.unit)||[]).some(g=>set.has(cid(g))||(g.ruta&&set===found?g.ruta.every(p=>pasoHecho(g,p)):links(g).some(id=>set.has(id))));
const done=f=>has(found,f),starred=f=>has(favorites,f);
function mark(set,f){
 const on=has(set(),f),family=units.get(f.unit);
 if(f.ruta&&set()===found){
  if(on&&!confirm('¿Desmarcar también todos sus puntos?'))return false;
  const ok=change(()=>{if(on){found.delete(cid(f));for(const p of f.ruta)for(const k of claves(p))found.delete(k)}else{found.add(cid(f));for(const p of f.ruta)found.add(claves(p)[0])}});
  if(!ok)alert($('warning').textContent||'No se pudo guardar.');return ok
 }
 const ok=change(()=>{
  const target=set();
  if(on)for(const g of family){target.delete(cid(g));for(const id of links(g))target.delete(id)}
  else{const a=links(f);target.add(a.length===1&&f.ubicaciones.length===1?a[0]:cid(f))}
 });
 if(!ok)alert($('warning').textContent||'No se pudo guardar.');return ok
}
const pieces=rows=>{const m=new Map();for(const f of rows)if(!m.has(f.unit))m.set(f.unit,f);return [...m.values()]};
try{
 // Progreso del catálogo de pruebas anterior, una sola vez.
 const raw=localStorage.getItem(oldKey);
 if(raw&&!blocked){const o=JSON.parse(raw),ok=v=>(Array.isArray(v)?v:[]).filter(i=>/^[a-z0-9][a-z0-9-]{2,79}$/.test(i));if(change(()=>{for(const i of ok(o.have))found.add('cat:'+i);for(const i of ok(o.star))favorites.add('cat:'+i)}))localStorage.removeItem(oldKey)}
}catch{}
// ----------------------------------------------------------- spoilers ---
const revealed=new Set(),abiertos7=new Set(),conVelo=f=>f.obtener.length>0&&(f.tipo==='mision'||!!f.pasos);
const future=f=>opts.chapter!==0&&f.capitulo!==null&&f.capitulo>opts.chapter;
const unknown=f=>f.capitulo===null;
const seen=f=>!future(f);
// Sin capítulo no quiere decir spoiler: solo se tapa en el nivel Extremo.
const masked=f=>unknown(f)&&nivel7()==='extremo'&&!revealed.has(f.id);
const title=f=>masked(f)?tipos[f.tipo][0]+' · nombre oculto':f.nombre;
const where=f=>f.ubicaciones.length?[...new Set(f.ubicaciones.map(u=>zoneName(u)||u.zona||'Leonida'))]:[];

// ----------------------------------------------------------- interfaz ---
const d=el('dialog','');d.id='catalogo65';d.setAttribute('aria-label','Guía');document.body.append(d);
let page=0,view=null;
const fresh=cat=>({cat,q:'',tipo:'',serie:'',estado:'todos',zona:'',conf:'',limit:40});
// Al volver, cada pantalla recupera el punto donde se dejó.
const alturas7=new Map();
function top(name,back){
 if(d.open&&d.dataset.pagina7)alturas7.set(d.dataset.pagina7,d.scrollTop);d.dataset.pagina7=name;d.rehacer7=null;
 page++;d.replaceChildren();const h=el('header','');if(back){const b=btn('‹',()=>{const antes=page;back();let n=0;const poner=()=>{const y=alturas7.get(d.dataset.pagina7);if(page===antes||!y||!d.open)return;if(!d.scrollTop)d.scrollTop=y;if(!d.scrollTop&&++n<30)requestAnimationFrame(poner)};requestAnimationFrame(poner)},h,'close');b.setAttribute('aria-label','Volver')}
 h.append(el('h2',name));const c=btn('×',()=>d.close(),h,'close');c.setAttribute('aria-label','Cerrar guía');d.append(h);if(!d.open)d.showModal();d.scrollTop=0;return page
}
const credit=()=>{const p=el('p','Map data: ','credit66');for(const [t,u] of [['Open GTA 6 Map (fbritoferreira)','https://github.com/fbritoferreira/gta6'],['CC BY 4.0','https://creativecommons.org/licenses/by/4.0/']]){const a=el('a',t);a.href=u;a.target='_blank';a.rel='noopener noreferrer';p.append(a,' · ')}p.append('Selection, translation and grouping adapted.');p.lang='en';return p};
function count(id){
 const rows=loaded.get(id);if(!rows)return '';
 const p=pieces(rows),n=p.filter(done).length;return id==='E'?n+' vistos':n+' de '+p.length
}
// Clases de guías que son listas del juego, no consejos: van en Catálogo.
const listas=[['Historia principal','📜','Misiones principales'],['Pedido de vehículo','📋','Pedidos de vehículos'],['Venta de botín','💵','Dónde vender botín'],['Vivienda','🏠','Viviendas']];
const claseIcono={'Controles ocultos':'🎮','Consejos ocultos':'🤫','Perfil profesional':'🕴️',Dinero:'💰',Romance:'💞',Progreso:'🏆',Pesca:'🎣',Armas:'🎯',Snapmatic:'📸','Exploración':'🧭','Ultimate Edition':'◆'};
let tab='catalogo';
function tabs(){
 const t=el('div','','tabs7');t.setAttribute('role','tablist');d.append(t);
 for(const [k,n] of [['catalogo','📖 Catálogo'],['tips','💡 Tips'],['ayuda','❓ Cómo usar']]){const b=btn(n,()=>{tab=k;home()},t,'');b.setAttribute('role','tab');b.setAttribute('aria-selected',tab===k)}
}
function steps(f,box){
 if(f.descripcion)box.append(el('p',f.descripcion));
 if(f.obtener.length===1)box.append(el('p',f.obtener[0]));
 else if(f.obtener.length){const o=el(f.clase==='Pesca'||f.id==='guia-trofeos'?'ul':'ol','');for(const s of f.obtener)o.append(el('li',s));box.append(o)}
}
// Todos los consejos en una página: se abren ahí mismo, sin entrar en otra ficha.
async function tips(){
 const at=top('Guía');view=null;tabs();
 const p=el('p','Cargando…');p.setAttribute('role','status');d.append(p);
 try{await load('N')}catch{if(at!==page)return;p.textContent=navigator.onLine?'No se pudo cargar. Revisa la conexión.':'Los tips aún no están guardados en el dispositivo. Ábrelos una vez con conexión.';btn('Reintentar',tips,d,'primary wide5');return}
 if(at!==page)return;p.remove();
 const big=el('div','','cats66 big7');d.append(big);for(const [i,n,x,fn] of [['📺','TV y consola','Tu configuración ideal',pantalla],['📻','Radio','Emisoras y canciones',radios]]){const b=btn('',fn,big,''),k=el('i',i);k.setAttribute('aria-hidden','true');b.append(k,el('b',n),el('small',x))}
 const find=el('input','');find.type='search';find.placeholder='Buscar en los tips';find.setAttribute('aria-label','Buscar en los tips');d.append(find);
 const none=el('p','Sin resultados.');none.hidden=true;const fuera=new Set(listas.map(l=>l[0])),groups=[];
 const rows=loaded.get('N').filter(f=>!fuera.has(f.clase)&&seen(f)),orden=Object.keys(claseIcono);
 for(const c of [...new Set(rows.map(f=>f.clase))].sort((a,b)=>orden.indexOf(a)-orden.indexOf(b))){
  const g=el('section','');g.append(el('h3',(claseIcono[c]||'💡')+' '+c));const cards=[];
  for(const f of rows.filter(f=>f.clase===c)){
   const t=el('details','','tip7'),s=el('summary',(done(f)?'✓ ':'')+f.nombre);t.append(s);steps(f,t);
   const row=el('div','','row');t.append(row);const b=btn(done(f)?'✓ Leído':'Marcar leído',()=>{if(mark(()=>found,f)){const ok=done(f);b.textContent=ok?'✓ Leído':'Marcar leído';b.setAttribute('aria-pressed',ok);s.textContent=(ok?'✓ ':'')+f.nombre}},row,'');b.setAttribute('aria-pressed',done(f));
   btn('Fuentes y más',()=>show(f,tips),row,'');cards.push([t,keyOf(f)]);g.append(t)
  }
  groups.push([g,cards]);d.append(g)
 }
 d.append(none);
 find.oninput=()=>{const w=textKey(find.value.trim()).split(/\s+/).filter(Boolean);let n=0;for(const [g,cards] of groups){let k=0;for(const [t,key] of cards){const ok=w.every(x=>key.includes(x));t.hidden=!ok;if(ok)k++}g.hidden=!k;n+=k}none.hidden=!!n;if(w.length&&n<=4)for(const [,cards] of groups)for(const [t] of cards)t.open=!t.hidden}
}
const keyOf=f=>{
 if(f.key)return f.key;const t=[f.tipo==='aereo'?isHeli(f)?'helicoptero':'avion':'',...(f.objetos||[]).map(o=>o[0]),...(f.ruta||[]).flatMap(p=>[p.n,p.d]),f.nombre,f.marca,f.clase,f.tienda,f.exclusivo,f.edificio,f.descripcion,...(f.cat==='N'?f.obtener:[])].filter(Boolean);
 // En inglés se puede buscar con las palabras de los dos idiomas.
 return f.key=textKey((window.en7?.ready?[...t,...t.map(en7.tr)]:t).join(' '))
};
// ------------------------------------------------------------- radio ---
let radio=null;
const loadRadio=async()=>{if(radio)return radio;const r=await fetch('datos-radio.json?h=172708ef9264',{signal:AbortSignal.timeout(25000)});if(!r.ok)throw Error('HTTP '+r.status);const o=await r.json();if(o?.v!==1)throw Error();return radio=o};
const abreRadio={'The Vault Radio':'Visita la discoteca The Vault, busca el cartel de la máscara de gas rosa y escanéalo con el teléfono.','The Sniper of La Perle':'Encuentra y escanea sus cuatro carteles.'};
async function radios(){
 const at=top('Radio',home);view=null;const p=el('p','Cargando…');p.setAttribute('role','status');d.append(p);
 try{await loadRadio()}catch{if(at!==page)return;p.textContent=navigator.onLine?'No se pudo cargar. Revisa la conexión.':'La radio aún no está guardada en el dispositivo. Ábrela una vez con conexión.';btn('Reintentar',radios,d,'primary wide5');return}
 if(at!==page)return;
 const find=el('input','');find.type='search';find.placeholder='Artista, canción o emisora';find.setAttribute('aria-label','Buscar en la radio');d.append(find);d.append(p);
 const box=el('div','');d.append(box);let wait;
 function draw(){
  const w=textKey(find.value.trim()).split(/\s+/).filter(Boolean),out=[];let n=0;
  for(const e of radio.e){
   const whole=w.length&&w.every(x=>textKey(e.n).includes(x)),rows=!w.length||whole?e.c:e.c.filter(c=>w.every(x=>textKey(c[0]+' '+c[1]).includes(x)));
   if(w.length&&!rows.length&&!whole)continue;n+=rows.length;
   const b=el('details','','tip7 radio7'),s=el('summary',''),name=el('span',(e.n==='Fuera de la radio'?'🎬 ':abreRadio[e.n]?'🔒 ':'📻 ')+e.n);if(e.n!=='Fuera de la radio')name.translate=false;
   s.append(name,el('small',e.c.length?rows.length+(rows.length===1?' canción':' canciones'):'Hablada'));b.append(s);b.open=!!w.length&&(whole||n<=40);
   // El contenido se crea al abrir: son casi 900 canciones.
   const fill=()=>{if(b.dataset.ok||!b.open)return;b.dataset.ok=1;
    b.append(el('p',e.g));if(e.h){const q=el('p',''),names=el('span',e.h);names.translate=false;q.append(el('b','Locutores: '),names);b.append(q)}
    if(abreRadio[e.n]){const q=el('p','');q.append(el('b','Cómo desbloquearla: '),abreRadio[e.n]);b.append(q)}
    const l=el('ul','','songs7');l.translate=false;for(const [a,t,nueva] of rows){const i=el('li','');i.append(el('b',t),el('small',a));if(nueva)i.append(el('u','★'));l.append(i)}if(rows.length)b.append(l)};
   b.ontoggle=fill;fill();out.push(b)
  }
  p.textContent=w.length?n+' resultados':radio.e.reduce((a,e)=>a+e.c.length,0)+' canciones · '+radio.e.filter(e=>e.n!=='Fuera de la radio').length+' emisoras · ★ inédita hasta el juego';
  box.replaceChildren(...(out.length?out:[el('p','Sin resultados.')]))
 }
 find.oninput=()=>{clearTimeout(wait);wait=setTimeout(draw,160)};draw();
 const c=el('p','Titles and artists from the credits collected by ','credit66'),a=el('a',radio.fuente[0]);a.href=radio.fuente[1];a.target='_blank';a.rel='noopener noreferrer';c.append(a,'.');d.append(c)
}
// ------------------------------------------------------ TV y consola ---
// [modelo, panel, brillo medido en nits (ventana del 10 %), 120 Hz con VRR: 1 sí, 0 no, 2 sin comprobar]
const teles={
 LG:[['B4','OLED',656,1],['B5','OLED',632,1],['B6','OLED',780,1],['C4','OLED',1100,1],['C5','OLED',1200,1],['C6','OLED',1355,1],['G4','OLED',1600,1],['G5','OLED',2200,1],['QNED80T','LED',591,0]],
 Samsung:[['S85F','OLED',777,1],['S90D','OLED',1187,1],['S90F','OLED',1155,1],['S90H','OLED',1497,1],['S95F','OLED',2000,1],['QN90D','Mini LED',2192,1],['QN90F','Mini LED',2109,1],['Q80D','LED',1000,1],['Q60D','LED',384,0],['DU8000','LED',324,0],['DU7200','LED',268,0]],
 Sony:[['A95L','OLED',1400,1],['Bravia 8','OLED',815,1],['Bravia 8 II','OLED',1800,1],['Bravia 7','Mini LED',1355,1],['Bravia 9','Mini LED',2400,1],['X90L','LED',1200,1]],
 TCL:[['QM8K / C8K','Mini LED',2000,1],['QM7K','Mini LED',1733,1],['QM7 (QM751G)','Mini LED',1732,1],['QM7L','Mini LED',2270,2],['QM6K','Mini LED',700,1],['Q6 (Q650G)','LED',498,2]],
 Hisense:[['U8N','Mini LED',2851,1],['U8QG','Mini LED',3685,1],['U7N','Mini LED',1074,1],['U7SG','Mini LED',2867,2],['U6N','Mini LED',651,2],['U6SF Pro','Mini LED',1265,2]],
 Panasonic:[['Z95A','OLED',1700,1]],
 'Otra TV':[['OLED de 2022 o antes','OLED',750,2],['Mini LED','Mini LED',1200,2],['LED 4K económica','LED',400,0],['Sin HDR','SDR',0,0]]
};
const consolas={ps5:['PS5','1440p escalado a 4K. Casi siempre a 30 fps, con bajadas leves en la acción.'],pro:['PS5 Pro','1440p con PSSR a 4K y sombras con trazado de rayos. La imagen más limpia y estable.'],xsx:['Xbox Series X','1440p escalado a 4K. 30 fps con bajadas en peleas grandes, que el VRR disimula.'],xss:['Xbox Series S','720p escalado a 1080p. Es la que más baja de 30 fps, así que el VRR ayuda más.']};
const menuTele={
 LG:['Modo de imagen: Optimizador de juegos (Game Optimizer).','Mapeo de tonos HDR: HGIG.','TruMotion: apagado.'],
 Samsung:['Conexión → Modo Juego: encendido.','En los ajustes del Modo Juego, HGiG: encendido.','Auto Motion Plus: apagado.'],
 Sony:['Modo de imagen: Juego.','HGiG si aparece. Si no, mapeo de tonos dinámico apagado.','Motionflow: apagado.'],
 otra:['Modo de imagen: Juego.','HGiG si aparece. Si no, mapeo de tonos dinámico apagado.','Suavizado de movimiento: apagado.']
};
const teleKey=key+'-tv',tv=(()=>{const base={t:[],c:['ps5'],luz:'oscura'};try{const o=JSON.parse(localStorage.getItem(teleKey));if(o&&Array.isArray(o.t)&&Array.isArray(o.c))return {t:o.t.filter(i=>buscaTele(i)).slice(0,6),c:o.c.filter(i=>Object.hasOwn(consolas,i)),luz:o.luz==='clara'?'clara':'oscura'}}catch{}return base})();
function buscaTele(id){const [m,n]=String(id).split('|');const r=Object.hasOwn(teles,m)&&teles[m].find(x=>x[0]===n);return r?{marca:m,nombre:n,panel:r[1],nits:r[2],hz:r[3]}:null}
// HDTVTest midió que con Paper White 35 el juego entrega cerca de la mitad de Max Brightness; con 50 lo respeta.
function valores(t,luz){
 const cap=v=>Math.min(2000,Math.round(v/50)*50);
 return luz==='clara'?{max:cap(t.nits),papel:50,negro:20}:{max:t.nits>=1000?2000:cap(t.nits*2),papel:35,negro:20}
}
function pantalla(){
 top('TV y consola',home);view=null;const guarda=()=>{try{localStorage.setItem(teleKey,JSON.stringify(tv))}catch{}};
 d.append(el('p','Elige una o varias TVs y consolas. Cada combinación tiene su configuración.'));
 const pick=el('select','');pick.setAttribute('aria-label','Añadir una TV');pick.add(new Option('+ Añadir una TV',''));
 for(const [m,list] of Object.entries(teles)){const g=el('optgroup','');g.label=m;for(const x of list)g.append(new Option(x[0]+' · '+x[1],m+'|'+x[0]));pick.append(g)}
 pick.onchange=()=>{const v=pick.value;pick.value='';if(!v||tv.t.includes(v))return;if(tv.t.length>=6){alert('Puedes comparar hasta 6 TVs. Quita una para añadir otra.');return}tv.t.push(v);guarda();draw()};
 d.append(pick);const mine=el('div','','chips7 wrap7');d.append(mine);
 d.append(el('h3','Consolas'));const cons=el('div','','chips7 wrap7');cons.setAttribute('role','group');cons.setAttribute('aria-label','Consolas');d.append(cons);
 for(const [id,[n]] of Object.entries(consolas)){const b=btn(n,()=>{tv.c=tv.c.includes(id)?tv.c.filter(x=>x!==id):[...tv.c,id];guarda();draw()},cons,'');b.dataset.c=id;b.translate=false}
 d.append(el('h3','Luz de la habitación'));options65(d,'Luz de la habitación',[['oscura','🌙 Oscura'],['clara','☀️ Con luz']],tv.luz,v=>{tv.luz=v;guarda();draw()});
 const box=el('div','');d.append(box);
 const lista=(host,title,rows)=>{host.append(el('h4',title));const u=el('ul','');for(const r of rows.filter(Boolean))u.append(el('li',r));host.append(u)};
 function draw(){
  mine.replaceChildren();for(const id of tv.t){const b=btn(id.replace('|',' ')+' ×',()=>{tv.t=tv.t.filter(x=>x!==id);guarda();draw()},mine,'');b.setAttribute('aria-pressed','true');b.setAttribute('aria-label','Quitar '+id.replace('|',' '))}
  for(const b of cons.children)b.setAttribute('aria-pressed',tv.c.includes(b.dataset.c));
  box.replaceChildren();
  if(!tv.t.length||!tv.c.length){box.append(el('p',!tv.t.length?'Añade tu TV para ver la configuración. Si no está, usa «Otra TV».':'Elige al menos una consola.'));return}
  let first=true;
  for(const id of tv.t)for(const c of Object.keys(consolas).filter(x=>tv.c.includes(x))){
   const t=buscaTele(id),xbox=c[0]==='x',v=valores(t,tv.luz),a=el('details','','tip7 tv7');a.open=first;first=false;
   const s=el('summary',(t.marca==='Otra TV'?t.nombre:t.marca+' '+t.nombre)+' + '+consolas[c][0]);a.append(s,el('p',consolas[c][1]));
   if(t.nits){
    a.append(el('h4','En el juego · Settings → Display → HDR Calibration'));const g=el('div','','nums7');a.append(g);
    for(const [n,x] of [['Max Brightness',v.max],['Paper White',v.papel],['Black Levels',v.negro]]){const q=el('div','');q.translate=false;q.append(el('small',n),el('b',x));g.append(q)}
    a.append(el('p','Black Levels: con la luz apagada, bájalo a 0 y súbelo hasta que el dibujo del fondo apenas se vea. Suele quedar cerca de 20.'))
   }else a.append(el('p','Sin HDR, usa Brightness Calibration y súbelo hasta que el símbolo apenas se vea.'));
   lista(a,'En la TV',[...(menuTele[t.marca]||menuTele.otra),'Nitidez baja y reducción de ruido apagada.']);
   lista(a,'En la consola',xbox?[t.nits?'Permitir HDR10: activado.':'','Modo automático de baja latencia: activado.',t.hz===1?'Frecuencia de 120 Hz y frecuencia variable (VRR): activadas. El juego sigue a 30 fps, pero las bajadas se notan menos.':t.hz===2?'Si tu TV admite 120 Hz con VRR, activa los dos. Las bajadas de fps se notan menos.':'Deja 60 Hz. Esta TV no ofrece 120 Hz con VRR.']:[t.nits?'HDR: activado cuando sea compatible.':'','ALLM: automático.','120 Hz y VRR no cambian nada: el juego va a 30 fps y el VRR de PS5 empieza a 48.',c==='pro'?'Mejorar la calidad de imagen PSSR: activado.':'']);
   if(t.nits)a.append(el('p',(t.marca==='Otra TV'?'Cálculo para unos ':'Brillo medido por laboratorios: unos ')+t.nits+' nits. El juego ignora la calibración HDR de la consola y usa la suya.','credit66'));
   box.append(a)
  }
  const note=el('section','','zone65');note.append(el('h3','Vale para todas'));const u=el('ul','');for(const x of ['El juego no tiene modo de 40 ni de 60 fps en ninguna consola.','Motion Blur viene en 3. Bájalo a 0–2 si la imagen te parece borrosa al girar.','Son puntos de partida, no valores oficiales de Rockstar. Ajusta a tu gusto.'])u.append(el('li',x));note.append(u);
  const f=el('p','Fuentes: ','credit66');for(const [n,url] of [['HDTVTest','https://www.hdtvtest.co.uk/news/gta-6-in-hdr-appears-too-dark-but-is-it-broken-or-not'],['CouchSetup','https://couchsetup.com/gta-6-best-tv-settings/'],['Six Star Base','https://www.sixstarbase.com/app/tools/hdr-settings'],['Digital Foundry (Endgame Tools)','https://endgametools.com/en/gta-6/news/gta-6-30-fps-target']]){const l=el('a',n);l.href=url;l.target='_blank';l.rel='noopener noreferrer';f.append(l,' · ')}
  note.append(f);box.append(note)
 }
 draw()
}
// Ayuda. Usa los mismos iconos que hay en pantalla, copiados de sus botones.
const ayudas=[
 ['👋','Empieza aquí',[
  ['1','Mueve el mapa','Arrastra con el dedo o el ratón. Pellizca, usa la rueda o los botones + y − para acercarte.'],
  ['2','Elige qué quieres ver','En Capas activas o quitas categorías: tiendas, cajas fuertes, coleccionables y más.','capas'],
  ['3','Toca un símbolo','Se abre su ficha con el nombre, pistas y botones para marcarlo o guardarlo.'],
  ['4','Marca lo que ya hiciste','Tu avance se guarda solo en este dispositivo y se ve en Capas → Progreso.','progreso'],
  ['5','Pon tu capítulo','En Ajustes, di por dónde vas en la historia para no ver spoilers de más adelante.','ajustes']]],
 ['🧭','La barra de abajo',[
  ['#guide','Capas','Decide qué aparece en el mapa. También filtra por ciudad o barrio y por pendientes o completados.','capas'],
  ['#abrirCatalogo65','Guía','Todas las fichas del juego por secciones, los tips y esta ayuda.'],
  ['#abrirBuild7','Build','Arma tu carro, tu arma o tu outfit: elige las piezas y mira el precio y dónde comprarlas.'],
  ['#menu','Puntos','Los lugares que marcas tú, con nombre, nota, icono y color.','puntos'],
  ['#nav','Ruta','Une hasta 12 paradas en el mejor orden, siguiendo las calles.','ruta'],
  ['#prefs','Ajustes','Idioma, capítulo, calidad gráfica, apariencia, copias y cuenta.','ajustes']]],
 ['🖐️','Los botones sobre el mapa',[
  ['#lookup','Buscar','Encuentra lugares, calles, categorías o tus notas.','buscar'],
  ['#theme','Apariencia','Cambia el estilo del mapa, el color de los controles y el tamaño de los símbolos.','apariencia'],
  ['0 %','Territorio','Toca «My Leonida», arriba a la izquierda. Pinta las zonas que ya recorriste; el porcentaje es lo que llevas explorado.','territorio'],
  ['📍','Añadir punto','Púlsalo y luego toca el lugar. En PC también sirve el clic derecho y en teléfono mantener pulsado.','punto'],
  ['3D','Vista 3D','Muestra la ciudad con edificios en relieve. El interruptor 2D y 3D te lleva de un mapa al otro.','3d'],
  ['+ −','Acercar y alejar','Hacen lo mismo que pellizcar la pantalla.'],
  ['#fit','Mapa completo','Vuelve a mostrar toda Leonida.','todo'],
  ['#full7','Pantalla completa','Solo en computadora. Quita las barras del navegador. También con la tecla F; Escape para salir.'],
  ['#hide67','Ocultar interfaz','Quita los botones para ver solo el mapa. El ojo que queda los devuelve.']]],
 ['🗺️','Los símbolos del mapa',[
  ['tag:+6','Círculo con +','Hay varios lugares juntos. Tócalo para acercarte y separarlos.'],
  ['tag:💰','Círculo con dibujo','Un lugar. El dibujo indica su categoría, la misma que ves en Capas.'],
  ['tag:✓','Círculo con ✓','Ya lo completaste. En Capas puedes ocultarlos o verlos en gris.','capas'],
  ['star','Estrella o icono con borde de color','Es un punto tuyo. Tócalo para editarlo.','puntos'],
  ['box:#5470b8','Edificio azul oscuro','El mapa del juego lo dibuja como entrable. Puede haber errores.'],
  ['box:#a9bbe2','Edificio azul claro','No consta que se pueda entrar.'],
  ['🚪','Puerta','Señala un edificio entrable. Actívala en Capas → Entradas a edificios y acércate.','capas']]],
 ['📇','La ficha de un lugar',[
  ['✓','Marcar','Lo cuenta como hecho, encontrado o conseguido. Púlsalo otra vez para deshacer.'],
  ['★','Favorito','Lo guarda aparte. En Capas, «Solo favoritos» los deja solos en el mapa.','capas'],
  ['#nav','+ Ruta','Añade el lugar como parada de tu ruta.'],
  ['📝','Mi nota','Escribe lo que quieras recordar de ese lugar.'],
  ['🔗','Compartir','Crea un enlace que abre ese mismo lugar en otro teléfono o PC.'],
  ['‹','Volver','Regresa a la lista de donde venías, en el mismo punto. La × cierra todo.']]],
 ['🔖','Las etiquetas de la Guía',[
  ['⚠','Perdible','Puedes perderlo si avanzas en la historia. La ficha dice hasta cuándo, si se sabe.','perdibles'],
  ['◆','Ultimate','Depende de la edición Ultimate del juego.','ultimate'],
  ['dot:#19e3c5','Confirmado','Lo respalda Rockstar o dos fuentes distintas.'],
  ['dot:#ffc861','Probable','Viene de una buena fuente, sin segunda confirmación.'],
  ['dot:#ff8d8d','Sin confirmar','Dato dudoso. Tómalo como una pista.'],
  ['🔒','Ocultar spoilers','Extremo tapa también lo que no tiene capítulo confirmado. Balanceado, el recomendado, solo lo confirmado para después de tu capítulo. Ver todo no oculta nada.']]],
 ['🏙️','Los botones de la vista 3D',[
  ['2D','Interruptor 2D y 3D','Toca 2D para volver al mapa normal en el mismo lugar.'],
  ['🚁','Helipuertos','Muestra las H y los helicópteros que se han visto ahí.'],
  ['↶ ↷','Girar','Gira la cámara. También puedes hacerlo con dos dedos.'],
  ['N','Norte','Vuelve a poner el norte arriba.'],
  ['↓ ↑','Inclinar','↓ mira más desde arriba. ↑ mira más de lado.'],
  ['⌖','Edificio cercano','Te lleva al edificio más próximo si te perdiste.'],
  ['Mid','Calidad','Low va más fluido. High se ve más nítido y gasta más batería.']]],
 ['🎨','Territorio y Ruta',[
  ['🖌️','Pintar recorrido','Acerca el mapa y pasa el dedo por donde ya estuviste. Pulsa Listo al terminar.','territorio'],
  ['🌫️','Niebla','Oscurece lo que aún no has visitado.'],
  ['🔥','Calor','Colorea según cuántas veces pasaste por cada zona.'],
  ['✅','Completar visitadas','Marca de una vez los lugares que están en lo que pintaste.'],
  ['#nav','Hacer una ruta','Añade paradas con + Ruta, elige dónde empiezas y pulsa Optimizar y ver ruta.','ruta']]],
 ['💾','Guardar, instalar y usar sin internet',[
  ['💾','Guardado automático','Todo queda en este navegador. Si borras sus datos, se pierde.'],
  ['↓','Exportar','Descarga una copia con tus puntos y progreso. Hazlo antes de cambiar de teléfono.','puntos'],
  ['↑','Importar','Recupera esa copia en otro dispositivo sin borrar lo que ya tengas.','puntos'],
  ['📱','Instalar en el teléfono','En Ajustes, Agregar a la pantalla de inicio explica los pasos para iPhone y Android.','ajustes'],
  ['💻','App de escritorio','En la computadora, Ajustes → Instalar en la computadora la instala con su propio icono y ventana.'],
  ['✈️','Sin conexión','Lo que ya abriste sigue disponible. Al final del Catálogo puedes guardar todas las fichas.']]]];
function signo(k){
 const s=el('span','','sign7');s.setAttribute('aria-hidden','true');const [kind,v]=k.split(/:(.+)/);
 if(k[0]==='#'){const svg=document.querySelector(k+' svg');if(svg)s.append(svg.cloneNode(true));else s.textContent=document.querySelector(k)?.textContent.trim().slice(0,2)||'•'}
 else if(kind==='tag'){const i=el('i',v==='✓'?'💎':v,'tag '+(v[0]==='+'?'group':'extraPin new6'));if(v==='✓')i.append(el('b','✓','ok7'));s.append(i)}
 else if(k==='star')s.append(badge7({icon:'estrella',color:'#ffd23f'}));
 else if(kind==='box'||kind==='dot'){const i=el('i','',kind+'7');i.style.background=v;s.append(i)}
 else s.textContent=k;
 return s
}
const irA={capas:()=>$('guide').click(),progreso:()=>{$('guide').click();$('stats').click()},ajustes:()=>$('prefs').click(),puntos:()=>$('menu').click(),territorio:()=>$('area').click(),ruta:()=>$('nav').click(),buscar:()=>$('lookup').click(),apariencia:()=>$('theme').click(),punto:()=>$('add7').click(),'3d':()=>$('orbitOpen').click(),todo:()=>$('fit').click()};
function ayuda(){
 top('Guía');view=null;tabs();
 d.append(el('p','Toca un tema para abrirlo. «Probar» te lleva a esa parte de la app.'));
 ayudas.forEach(([icon,name,rows],n)=>{
  const t=el('details','','tip7 help7');t.open=!n;t.append(el('summary',icon+' '+name));d.append(t);
  for(const [k,title,text,go] of rows){
   const r=el('div','','use7'),c=el('div','');c.append(el('b',title),el('p',text));r.append(signo(k),c);t.append(r);
   if(go)btn('Probar',()=>{if(['favoritos','perdibles','ultimate'].includes(go)){tab='catalogo';view={...fresh('*'),estado:go};list();return}d.close();irA[go]()},r,'try7').setAttribute('aria-label','Probar: '+title)
  }
 })
}
function home(){
 if(tab==='tips')return tips();if(tab==='ayuda')return ayuda();
 top('Guía');view=null;tabs();
 const find=el('input','');find.type='search';find.placeholder='Buscar en toda la guía';find.setAttribute('aria-label','Buscar en toda la guía');d.append(find);
 const run=()=>{if(find.value.trim().length>1){view={...fresh('*'),q:find.value.trim()};list()}};
 let wait;find.oninput=()=>{clearTimeout(wait);wait=setTimeout(()=>{if(d.contains(find))run()},450)};find.onkeydown=e=>{if(e.key==='Enter'){clearTimeout(wait);run()}};
 d.append(spoilers7(()=>{const y=d.scrollTop;home();d.scrollTop=y}));
 const row=el('div','','row');d.append(row);
 btn('★ Favoritos',()=>{view={...fresh('*'),estado:'favoritos'};list()},row,'');btn('⚠ Perdibles',()=>{view={...fresh('*'),estado:'perdibles'};list()},row,'');btn('◆ Ultimate',()=>{view={...fresh('*'),estado:'ultimate'};list()},row,'');
 // Todas las categorías pesan igual y se reparten en cuatro secciones.
 let grid;const seccion=(name,ids)=>{const g=el('section','','sec7');g.append(el('h3',name));grid=el('div','','cats66');g.append(grid);d.append(g);for(const id of ids)poner[id]?.()};
 const tile=(icon,name,note,id,fn)=>{const b=btn('',fn,grid,''),i=el('i',icon);i.setAttribute('aria-hidden','true');b.append(i,el('b',name),el('small',note));b.dataset.cat=id};
 const fichas=n=>(n||0).toLocaleString('es')+' fichas',poner={};
 for(const c of cats.values())if(c.id!=='N')poner[c.id]=()=>tile(c.icono,c.nombre,count(c.id)||fichas(c.fichas),c.id,()=>{view=fresh(c.id);list()});
 for(const [cat,tipo,icon,name] of [['I','entrada','🚪','Entradas a edificios'],['A','aereo','🚁','Helicópteros y aviones'],['A','barco','🚤','Vehículos acuáticos']])if(cats.has(cat))poner[tipo]=()=>tile(icon,name,fichas(cats.get(cat).tipos[tipo]),tipo,()=>{view={...fresh(cat),tipo,nombre:name};list()});
 if(cats.has('N'))for(const [serie,icon,name] of listas)poner[serie]=()=>tile(icon,name,fichas(cats.get('N').clases?.[serie]),serie,()=>{view={...fresh('N'),serie,nombre:name};list()});
 poner.radio=()=>tile('📻','Radio','Emisoras y canciones','radio',radios);
 poner.mios=()=>tile('📍','Mis puntos marcados',points.length+' puntos','mios',()=>{d.close();$('menu').click()});
 seccion('🛍️ Tiendas',['A','aereo','barco','B','C','D','Venta de botín','Vivienda']);
 seccion('🎯 Actividades',['G','L','J','H','radio']);
 seccion('📜 Misiones y encuentros',['Historia principal','M','E','K','Pedido de vehículo']);
 seccion('👽 Secretos',['F','I','entrada']);
 seccion('📍 Mis puntos',['mios','X']);
 const box=el('section','','zone65');d.append(box);box.append(el('h3','Tu capítulo'));
 {
  const g=el('div','','caps7 caps73');g.setAttribute('role','group');g.setAttribute('aria-label','Tu capítulo');box.append(g);
  for(const c of [1,2,3,4,5,0]){const b=btn(c?String(c):'Todos',()=>{if(opts.chapter)opts.capAnt=opts.chapter;opts.chapter=c;applyFilters();clearTrip();const y=d.scrollTop;home();d.scrollTop=y},g,'');b.setAttribute('aria-pressed',opts.chapter===c);if(c)b.setAttribute('aria-label','Capítulo '+c)}
  const all=[...cats.values()].filter(c=>c.id!=='X'),sum=(a,b)=>all.reduce((n,c)=>n+(c.capitulos||[]).slice(a,b).reduce((x,y)=>x+y,0),0),sin=all.reduce((n,c)=>n+c.sinCapitulo,0),N=n=>n.toLocaleString('es');
  if(opts.chapter){
   const u=el('ul','','cuentaCap7');box.append(u);
   u.append(el('li','✅ '+N(sum(0,opts.chapter))+' fichas ya disponibles'));const l=sum(opts.chapter,5);if(l)u.append(el('li','🔒 '+N(l)+' fichas ocultas hasta más adelante'));
   u.append(el('li','❔ '+N(sin)+' fichas sin capítulo confirmado, siempre visibles'));
   btn('⚠ Perdibles de este capítulo',()=>{view={...fresh('*'),estado:'perdibles',cap:opts.chapter};list()},box,'wide5')
  }else box.append(el('p','Ves todos los capítulos.'))
 }
 const tools=el('details','','family6');tools.append(el('summary','Sin conexión y fichas propias'));d.append(tools);manage(tools);d.append(credit())
}
async function list(){
 const v=view,id=v.cat,name=id==='*'?(v.estado==='favoritos'?'Favoritos':v.estado==='perdibles'?(v.cap?'Perdibles · capítulo '+v.cap:'Perdibles'):v.estado==='ultimate'?'Edición Ultimate':'Resultados'):v.nombre||cats.get(id).nombre,at=top(name,home);
 // Una ficha puede salir también en otra lista (Wyman, en Pedidos de vehículos).
 const otra=!v.serie?null:datos.tambien?.[v.serie],enSerie=f=>!v.serie||f.clase===v.serie||otra?.[1]===f.id;
 const need=id==='*'?[...cats.keys()]:otra?[id,otra[0]]:[id];
 if(need.some(i=>!loaded.has(i))){
  const p=el('p','Cargando…');p.setAttribute('role','status');d.append(p);
  try{await Promise.all(need.map(load))}
  catch{if(at!==page)return;p.textContent=navigator.onLine?'No se pudo cargar. Revisa la conexión.':'Esta categoría aún no está guardada en el dispositivo. Ábrela una vez con conexión.';btn('Reintentar',list,d,'primary wide5');return}
  if(at!==page)return;p.remove()
 }
 const all=need.flatMap(i=>loaded.get(i)).filter(f=>id==='*'||f.cat===id||otra?.[1]===f.id),open=all.filter(seen),hidden=all.filter(f=>!seen(f)&&(!v.nombre||(!v.tipo||f.tipo===v.tipo)&&enSerie(f))).length;
 const find=el('input','');find.type='search';find.placeholder='Nombre, marca, tienda o zona';find.setAttribute('aria-label','Buscar en '+name);find.value=v.q;d.append(find);
 let wait;find.oninput=()=>{clearTimeout(wait);wait=setTimeout(()=>{v.q=find.value;v.limit=40;draw()},140)};
 const chips=el('div','','qualityOptions62');chips.setAttribute('role','group');chips.setAttribute('aria-label','Estado');d.append(chips);
 for(const [k,t] of [['todos','Todos'],['faltan','Faltan'],['tengo','Hechos'],['favoritos','★'],['perdibles','⚠'],['ultimate','◆']]){const b=btn(t,()=>{v.estado=k;v.limit=40;draw()},chips,'');b.dataset.k=k;if(t.length===1)b.setAttribute('aria-label',{favoritos:'Favoritos',perdibles:'Perdibles',ultimate:'Edición Ultimate'}[k])}
 if(all.some(unknown)||all.length>open.length)d.append(spoilers7(()=>{v.limit=40;list()}));
 const more=el('details','','family6'),sum=el('summary','Filtros');more.append(sum);d.append(more);more.open=!!((v.tipo||v.serie&&id!=='K')&&!v.nombre||v.zona||v.conf);
 const tally=(rows,fn)=>{const m=new Map();for(const f of rows)for(const k of fn(f))m.set(k,(m.get(k)||0)+1);return m};
 function choose(label,prop,entries){
  if(entries.length<2&&!v[prop])return;const s=el('select','');s.setAttribute('aria-label',label);s.add(new Option(label==='Banda'?'Todas las bandas':label+' · todos',''));
  for(const [k,t] of entries)s.add(new Option(t,k));s.value=v[prop];if(s.value!==v[prop])v[prop]='';s.onchange=()=>{v[prop]=s.value;v.limit=40;draw()};id==='K'&&prop==='serie'?d.insertBefore(s,more):more.append(s)
 }
 choose('Tipo','tipo',[...tally(open,f=>[f.tipo])].map(([k,n])=>[k,tipos[k][0]+' · '+n]));
 if(id!=='*'){const s=[...tally(open.filter(f=>f.clase&&!masked(f)),f=>[f.clase])].sort((a,b)=>a[0].localeCompare(b[0],'es'));if(s.length<150)choose(id==='K'?'Banda':'Serie o clase','serie',s.map(([k,n])=>[k,k+' · '+n]))}
 choose('Zona','zona',[...tally(open,where)].sort((a,b)=>a[0].localeCompare(b[0],'es')).map(([k,n])=>[k,k+' · '+n]));
 choose('Confianza','conf',Object.entries(confianza).filter(([k])=>open.some(f=>f.confianza===k)));
 const info=el('p','');info.setAttribute('role','status');const pin=btn('',()=>showPins(shown,name),d,'wide5');d.append(info);d.insertBefore(info,pin);
 if(id==='A'&&v.tipo==='aereo')d.append(padList());
 const box=el('div','','list65 cards66');d.append(box);let shown=[];const fotos=el('p','','credit66 fotos7');fotos.lang='en';
 const propias=open.filter(f=>!v.nombre||(!v.tipo||f.tipo===v.tipo)&&enSerie(f));if(id!=='*')setTimeout(()=>creditoFotos(fotos,propias));
 function draw(){
  for(const b of chips.children)b.setAttribute('aria-pressed',b.dataset.k===v.estado);
  const n=['tipo','serie','zona','conf'].filter(k=>v[k]&&!(v.nombre&&(k==='tipo'||k==='serie'))).length;sum.textContent=n?'Filtros · '+n:'Filtros';
  const words=textKey(v.q.trim()).split(/\s+/).filter(Boolean);
  shown=open.filter(f=>{
   if(v.tipo&&f.tipo!==v.tipo||!enSerie(f)||v.conf&&f.confianza!==v.conf||v.zona&&!where(f).includes(v.zona))return false;
   if(v.cap&&f.capitulo!==v.cap)return false;
   if(v.estado==='ultimate'?!ultimate(f):v.estado==='perdibles'?!f.perdible:v.estado==='favoritos'?!starred(f):v.estado==='tengo'?!done(f):v.estado==='faltan'&&done(f))return false;
   if(!words.length)return true;
   if(masked(f))return words.every(w=>textKey(tipos[f.tipo][0]+' '+where(f).join(' ')).includes(w));
   const k=keyOf(f),z=textKey(where(f).join(' '));return words.every(w=>k.includes(w)||z.includes(w))
  });
  if(id==='B'||id==='C')shown=[...shown.filter(articulo),...shown.filter(f=>!articulo(f))];
  if(id==='*')creditoFotos(fotos,shown);
  const p=pieces(shown),n1=p.filter(done).length;
  info.textContent=!shown.length?'Sin resultados con estos filtros.':id==='E'?shown.length+' avistamientos · '+n1+' completados':n1+' de '+p.length+(p.length<shown.length?' piezas · '+shown.length+' ubicaciones':' hechos');
  if(hidden)info.textContent+=' · '+hidden+' más de capítulos posteriores';
  const located=shown.filter(f=>f.ubicaciones.length).length;pin.hidden=!located;pin.textContent='Ver '+located.toLocaleString('es')+' en el mapa';
  box.replaceChildren();box.classList.toggle('dense67',id==='K');if(id==='K'){hideouts(shown,box);return}
  tarjetas(0)
 }
 // «Ver más» añade tarjetas al final; las que ya están no se rehacen.
 function tarjetas(from){
  for(const f of shown.slice(from,v.limit)){
   const ok=done(f),b=btn('',()=>show(f),box),t=el('div','','text67');b.append(media(f),t);t.append(el('span',title(f)));b.classList.toggle('done66',ok);
   t.append(el('small',[masked(f)?'':f.tipo==='aereo'?(isHeli(f)?'Helicóptero':'Avión')+(/Aeronave/.test(f.clase)?'':' · '+f.clase):f.clase||f.marca||tipos[f.tipo][0],where(f).slice(0,2).join(', '),f.ruta&&!masked(f)?hechos(f)+' de '+f.ruta.length+' puntos':'',f.capitulo?'Cap. '+f.capitulo:'',f.perdible?'⚠ Perdible':''].filter(Boolean).join(' · ')))
  }
  if(shown.length>v.limit)btn('Ver más · '+(shown.length-v.limit).toLocaleString('es'),e=>{const n=v.limit;v.limit+=60;e.currentTarget.remove();tarjetas(n);box.children[n]?.focus({preventScroll:true})},box)
 }
 if(id!=='*'&&id!=='N'&&cats.get(id).nota)d.append(el('p',cats.get(id).nota));d.append(credit(),fotos);draw();if(v.y){d.scrollTop=v.y;v.y=0}
}
// Captura comunitaria del marcador enlazado, si la fuente del mapa la tiene.
const fotos67=new Map(typeof atlasRows==='object'?atlasRows.filter(r=>r[6]).map(r=>[r[0],r[6]]):[]);
let extra67={a:{},b:{},e:{},d:{},l:{},n:{}};const GH='https://gta6help.com/images/';
const loadFotos=(()=>{let job;return()=>job||=fetch('datos-fotos.json?h=38c1900fc5dc',{signal:AbortSignal.timeout(25000)}).then(r=>{if(!r.ok)throw Error('HTTP '+r.status);return r.json()}).then(o=>{
 for(const [k,v] of Object.entries(o.g))for(const n of v.split(' '))fotos67.set(k+'-'+n,'screenshots/gta6-'+k+'-'+n+'.webp');
 for(const [k,v] of Object.entries(o.o))fotos67.set(k,'screenshots/'+v);
 for(const k in extra67)extra67[k]=o[k]||{}
}).catch(()=>{job=null})})();
const photo67=id=>{const p=fotos67.get(id);return p&&/^screenshots\/[a-zA-Z0-9._-]+$/.test(p)?{url:'https://gta6.fbritoferreira.com/'+p}:null};
// En estas fichas el punto es la tienda: la captura enseña el lugar, no el artículo.
const deTienda=new Set(['ropa','gorra','calzado','lentes','peinado','tatuaje','accesorio','tuneo','arma']);
const shot=ids=>{for(const id of ids){const p=photo67(id);if(p)return p}return null};
function goTo(p){d.close();catalog.close();map.setView([206-p.y,p.x-202],5.8,{animate:false});refresh();
 spot67.clearLayers();L.marker([206-p.y,p.x-202],{interactive:false,zIndexOffset:900,icon:L.divIcon({className:'spot67',iconSize:[58,58],html:''})}).addTo(spot67);message(p.name);clearTimeout(goTo.t);goTo.t=setTimeout(()=>spot67.clearLayers(),15000)}
const spot67=L.layerGroup().addTo(map);
const icon67=name=>/Caja|Efectivo/.test(name)?'🔐':/^(Rifle|Pistola|Escopeta|Subfusil|Rev|Lanza|Mediator|Bombas|Cóct)/.test(name)?'🎯':/^Reloj/.test(name)?'⌚':/Coca|Past|Hierba|Ladrillo|Bolsa/.test(name)?'📦':/^Entrada/.test(name)?'🚧':/^Boti/.test(name)?'🩹':/Aviones/.test(name)?'✈️':/Helic|Valkyrie|Mule|Buzzard/.test(name)?'🚁':'🚘';
// Vista de guaridas: agrupadas por banda, con sus objetos a la vista.
function hideouts(rows,box){
 const bands=new Map();for(const f of rows){if(!bands.has(f.clase))bands.set(f.clase,[]);bands.get(f.clase).push(f)}
 for(const [band,list] of bands){
  const g=el('section','','band67'),h=el('h3',(band==='Base militar'?'🪖 ':'🏴 ')+band);h.append(el('small',list.filter(done).length+' de '+list.length));g.append(h);box.append(g);
  const grid=el('div','','dens67');g.append(grid);
  for(const f of list){
   const c=el('article','','den67'+(done(f)?' done66':'')),top=btn('',()=>show(f),c,'item head67'),t=el('span',''),keys=el('ul','');
   t.append(el('small',band+(ultimate(f)?' · ◆ Ultimate':'')),el('b',f.nombre),el('small',f.descripcion.split('. ')[0].replace(/\.$/,'')));top.append(media(f),t);
   for(const [name,at,id,code] of f.objetos){
    const li=el('li',''),p=id&&byId.get(id),row=p?btn('',()=>goTo(p),li,''):li.appendChild(el('div','')),i=el('i',found.has(id)?'✓':icon67(name)),x=el('span',name);
    i.setAttribute('aria-hidden','true');if(at)x.append(el('small',at));row.append(i,x);if(code)row.append(el('em',code,'code67'));
    if(p){row.append(el('u','📍'));row.setAttribute('aria-label',name+(at?', '+at:'')+(code?', código '+code:'')+'. Ver en el mapa')}
    keys.append(li)
   }
   c.append(el('h4','Objetos clave · '+f.objetos.length),keys);grid.append(c)
  }
 }
}
// Objetos clave de una guarida: foto, lugar, código y marcador propio.
function objects(f){
 const got=f.objetos.filter(o=>o[2]&&found.has(o[2])).length,n=f.objetos.filter(o=>o[2]).length;
 d.append(el('h3',(f.tipo==='mision'?'Lugares y objetos':'Objetos clave')+(n?' · '+got+' de '+n:'')));const box=el('div','','keys67');d.append(box);
 for(const [name,at,id,code] of f.objetos){
  const c=el('section',''),pic=el('div','','pic67'),p=id&&byId.get(id),src=p&&photo67(id),t=el('div','');pic.append(el('i',f.tipo==='mision'?'📍':icon67(name)));
  if(src){const g=new Image();g.alt=name;g.loading='lazy';g.decoding='async';g.referrerPolicy='no-referrer';g.onerror=()=>g.remove();g.src=src.url;pic.append(g)}
  t.append(el('b',name));if(at)t.append(el('p',at));if(code)t.append(el('span','Código '+code,'code67'));
  c.append(pic,t);
  if(p){const r=el('div','','row67'),on=found.has(id);btn('Ver en el mapa',()=>goTo(p),r,'');btn(on?'✓ Tengo':'Marcar',()=>{const y=d.scrollTop;if(change(()=>{if(on)found.delete(id);else found.add(id)})){show(f);d.scrollTop=y}},r,on?'primary':'').setAttribute('aria-pressed',on);t.append(r)}
  else t.append(el('small','Sin punto exacto publicado'));
  box.append(c)
 }
}
// Helipuertos: modelos que la comunidad vio justo encima. Un avistamiento no garantiza que aparezca.
const heli=/Maverick|Super ?Volito|Swift|Volatus|Crake|Sea Sparrow|Buzzard|Cargobob|Valkyrie|Iron Mule/i,isHeli=f=>f.tipo==='aereo'&&heli.test(f.nombre);
const pads=(()=>{
 const seen=locations.filter(p=>/vehicle/.test(p.id)&&(heli.test(p.title)||/helicopter/i.test(p.title)));
 return locations.filter(p=>p.g===43).map(p=>{
  const near=seen.filter(v=>Math.hypot(v.x-p.x,v.y-p.y)<1.5),names=[...new Set(near.map(v=>(v.title.match(heli)?.[0]||'').replace(/super ?volito/i,'SuperVolito')).filter(Boolean))],other=near.length&&!names.length;
  p.hint=names.length?'Helicópteros vistos aquí: '+names.join(', ')+'. Puede no aparecer siempre.':other?'Aquí se ha visto un helicóptero, sin modelo identificado.':'Helipuerto. Todavía sin helicóptero registrado.';
  return {p,names,other}
 })
})();
window.pads67=pads.filter(q=>q.names.length).map(q=>['🚁 '+q.names.join(' · '),q.p.x,q.p.y,5]);
function padList(){
 const known=pads.filter(q=>q.names.length).sort((a,b)=>a.names[0].localeCompare(b.names[0])),box=el('details','','family6 pads67');box.append(el('summary','🚁 Helipuertos con modelo visto · '+known.length+' de '+pads.length));
 for(const {p,names} of known){const b=btn('',()=>goTo(p),box),t=el('span',names.join(', '));t.append(el('small',p.title));b.append(t,el('u','📍'));b.setAttribute('aria-label',names.join(', ')+', '+p.title+'. Ver en el mapa')}
 box.append(el('p','Son avistamientos de la comunidad. La H marca el helipuerto; el helicóptero puede no estar.'));return box
}
// Edición Ultimate. La fuente distingue lo exclusivo de lo que solo viene incluido.
const ultimate=f=>!/ultimate/i.test(f.exclusivo||'')?'':/sin afirmar/.test(f.exclusivo)?'Incluido con la edición Ultimate. La fuente no confirma que sea exclusivo.':'Exclusivo de la edición Ultimate.';
for(const p of locations)if(p.edition==='ultimate'||p.title&&/rideout customs|one.eyed willie|sara.s unisex|stock 305|goodtime gear|illegal goods store/i.test(p.title))p.hint='Exclusivo de la edición Ultimate'+(p.region?' · '+p.region:'');
// Hueco de foto. Mientras no haya una con permiso, muestra el icono del tipo.
function ponerNivel7(n){
 const antes=nivel7();if(n===antes)return;
 if(opts.chapter)opts.capAnt=opts.chapter;
 if(n==='todo')opts.catUnknown='show';else{opts.catUnknown=n==='extremo'?'mask':'show';if(!opts.chapter)opts.chapter=[1,2,3,4,5].includes(opts.capAnt)?opts.capAnt:3}
 if(n==='todo')opts.chapter=0;revealed.clear();if(n==='todo'||antes==='todo')clearTrip();applyFilters();drawPins()
}
// El mismo control en la Guía, en cada lista y en Ajustes: las tres opciones, cada una con lo que hace.
let abiertoNivel7=false;
function spoilers7(al,fijo){
 const s=el(fijo?'section':'details','','niveles7'),hoy=niveles7.find(n=>n[0]===nivel7());
 if(fijo)s.append(el('h3','Spoilers'));else{const h=el('summary',''),i=el('i',hoy[1]);i.setAttribute('aria-hidden','true');h.append(i,el('span','Spoilers'),el('small',hoy[2]));s.append(h);s.open=abiertoNivel7;s.ontoggle=()=>abiertoNivel7=s.open}
 const g=el('div','');g.setAttribute('role','radiogroup');g.setAttribute('aria-label','Nivel de spoilers');s.append(g);const grupo='nivel7'+(fijo?'a':'b');
 for(const [k,i,n,t] of niveles7){
  const l=el('label',''),r=el('input',''),x=el('span',''),b=el('b',i+' '+n);r.type='radio';r.name=grupo;r.value=k;r.checked=k===hoy[0];r.onchange=()=>{ponerNivel7(k);al?.()};
  if(k==='balanceado')b.append(el('em','Recomendado'));x.append(b,el('small',t));l.append(r,x);g.append(l)
 }
 g.append(el('p',opts.chapter?'Tu capítulo ahora: '+opts.chapter+'.':'Sin capítulo elegido: se muestra todo.'));return s
}
// Imagen del artículo en su fuente: se muestra desde allí, no se copia al sitio.
const articulo=f=>(f=>f&&GH+f)(extra67.a[f.id]||extra67.b[f.id])||f.ver?.map(v=>v[0]).find(u=>/^https:\/\/gta6help\.com\/images\/[\w./-]+\.(webp|png|jpe?g)$/.test(u))||'';
// Imágenes de una ficha, por orden de preferencia: [dirección, pie, es la foto del artículo].
function imagenes(f,hero){
 const lista=[];
 if(!masked(f)){
  const a=articulo(f),l=(hero||!deTienda.has(f.tipo))&&shot(f.ubicaciones.map(u=>u.origen));
  if(a)lista.push([a,(extra67.b[f.id]?'Modelo base, no esta versión · ':/\/wildlife\//.test(a)?'La especie de este punto · ':'')+'GTA6Help · imagen del juego',/\/images\/(clothing|weapons)\//.test(a)]);
  if(f.fotos?.[0])lista.push([f.fotos[0].url,'']);
  if(l)lista.push([l.url,(deTienda.has(f.tipo)?'Foto del lugar donde se consigue · ':'')+'Open GTA 6 Map · captura comunitaria']);
  if(!lista.length)for(const [k,texto] of [['d','Open GTA 6 Map · captura comunitaria'],['l','Foto del lugar · Open GTA 6 Map'],['e','Ejemplo de otro punto igual · Open GTA 6 Map'],['n','Foto de un punto cercano · Open GTA 6 Map']]){const o=photo67(extra67[k][f.id]);if(o){lista.push([o.url,texto]);break}}
 }
 return lista
}
// Créditos de las fotos al final de cada sección: solo las fuentes que esa sección usa, siempre en inglés.
const temas67=new Set(['clothing','weapons','vehicles','map','wildlife']);
function creditoFotos(p,rows){
 let mapa=false;const temas=new Set();
 const mira=u=>{if(u.startsWith(GH))temas.add(u.slice(GH.length).split('/')[0]);else if(/^https:\/\/(gta6\.fbritoferreira\.com|raw\.githubusercontent\.com\/fbritoferreira\/gta6)\//.test(u))mapa=true};
 for(const f of rows){
  if(masked(f))continue;
  for(const q of imagenes(f,true))mira(q[0]);
  for(const q of f.fotos||[])mira(q.url);
  if(f.objetos)for(const o of f.objetos){const q=o[2]&&photo67(o[2]);if(q)mira(q.url)}
  for(const o of f.ruta||[]){const q=photo67(o.o);if(q)mira(q.url)}
 }
 const [tema]=temas,una=temas.size===1&&temas67.has(tema),de=[];
 if(mapa)de.push(['Open GTA 6 Map','https://github.com/fbritoferreira/gta6']);
 if(temas.size)de.push(['GTA6Help',GH.replace('images/',una?tema+'/':'')]);
 p.hidden=!de.length;p.replaceChildren('Image credits: ');
 de.forEach(([n,u],i)=>{const a=el('a',n);a.href=u;a.target='_blank';a.rel='noopener noreferrer';if(i)p.append(' · ');p.append(a)})
}
// El pie de la foto grande enlaza a su fuente original.
const deMapa=/^https:\/\/(gta6\.fbritoferreira\.com|raw\.githubusercontent\.com\/fbritoferreira\/gta6)\//;
function firmar(pie,url,texto){
 const mapa=deMapa.test(url),ayuda=url.startsWith(GH);texto||=mapa?'Open GTA 6 Map · captura comunitaria':ayuda?'GTA6Help · imagen del juego':'';
 if(!mapa&&!ayuda){pie.textContent=texto;return}
 const a=el('a',texto);a.href=mapa?'https://github.com/fbritoferreira/gta6':GH.replace('images/','');a.target='_blank';a.rel='noopener noreferrer';pie.replaceChildren(a)
}
function media(f,hero){
 const m=el('div','','media67 t-'+f.tipo+(hero?' hero':'')),i=el('i',isHeli(f)?'🚁':tipos[f.tipo][1]),lista=imagenes(f,hero),pie=hero&&el('small','');i.setAttribute('aria-hidden','true');m.append(i);
 // Si una imagen no carga, prueba la siguiente; al final queda el icono.
 const poner=()=>{
  const q=lista.shift();m.classList.toggle('pieza',!!q?.[2]);
  if(!q){if(pie)pie.textContent=masked(f)?'Foto oculta por spoiler':f.ver?.length?'Foto en la fuente, más abajo':'Sin foto publicada';return}
  const g=new Image();g.alt=f.nombre;g.loading='lazy';g.decoding='async';g.referrerPolicy='no-referrer';g.onerror=()=>{g.remove();m.classList.remove('chica');poner()};
  // Muchas capturas miden 320 × 180: en pantallas anchas se enseñan cerca de su tamaño en vez de estirarse.
  if(hero&&!q[2])g.onload=()=>{const ajustar=()=>m.classList.toggle('chica',m.clientWidth>g.naturalWidth*1.45);m.style.setProperty('--ancho',Math.round(g.naturalWidth*1.4)+'px');m.style.setProperty('--foto','url("'+g.src+'")');ajustar();new ResizeObserver((_,o)=>m.isConnected?ajustar():o.disconnect()).observe(m)};
  g.src=q[0];i.after(g);if(pie)firmar(pie,q[0],q[1])
 };
 if(pie)m.append(pie);poner();
 if(done(f))m.append(el('b','✓'));if(starred(f))m.append(el('b','★','star'));if(ultimate(f)&&!masked(f))m.append(el('u','ULTIMATE'));return m
}
const back=()=>{const r=d.regreso7;if(r&&!view){d.close();r();return}return view?list():home()};
// Lista de lugares de una ficha: número, foto, qué hacer, ver en el mapa y marcar.
function recorrido(f){
 const sig=siguiente(f),n=hechos(f);let grupo='';
 d.append(el('h3',(f.libre?'Puntos':'Puntos en orden')+' · '+n+' de '+f.ruta.length));
 btn('Ver los puntos en el mapa',()=>showPins([f],f.nombre),d,'primary wide5');
 let o;const nueva=()=>{o=el('ol','','ruta7');d.append(o)};nueva();
 f.ruta.forEach((p,i)=>{
  if(p.g&&p.g!==grupo){grupo=p.g;if(o.children.length)nueva();o.before(el('h4',grupo))}
  const on=pasoHecho(f,p),li=el('li','',(on?'hecho7':'')+(p===sig?' sig7':'')),num=el('b',String(i+1)),t=el('div',''),src=photo67(p.o),r=el('div','','row67');
  li.id='paso7-'+i;num.setAttribute('aria-hidden','true');t.append(el('strong',p.n));if(p===sig)t.append(el('em','Siguiente'));if(p.d)t.append(el('p',p.d));
  li.append(num,t);
  if(src){const g=new Image();g.alt='';g.loading='lazy';g.decoding='async';g.referrerPolicy='no-referrer';g.onerror=()=>g.remove();g.src=src.url;li.append(g)}
  if(p.x!=null)btn('📍 Ver',()=>verPaso(f,p),r,'').setAttribute('aria-label','Ver en el mapa: '+p.n);else r.append(el('small','Sin punto fijo en el mapa'));
  const b=btn(on?'✓ Hecho':'Marcar',()=>{const y=d.scrollTop;if(marcarPaso(f,p)){show(f,volver);d.scrollTop=y;d.querySelector('#paso7-'+i+' [aria-pressed]')?.focus({preventScroll:true})}},r,on?'primary':'');b.setAttribute('aria-pressed',on);b.setAttribute('aria-label',(on?'Hecho: ':'Marcar: ')+p.n);
  li.append(r);o.append(li)
 })
}
function verPaso(f,p){showPins([f],f.nombre);map.setView([206-p.y,p.x-202],5.8,{animate:false});refresh()}
function abrirPaso(f,i){view=null;show(f);d.querySelector('#paso7-'+i)?.scrollIntoView({block:'center'})}
let volver=null,detalle7=false;
// Lo que hay en un sitio del mapa: foto pequeña y nombre. Al volver de una ficha se regresa aquí, a la misma altura.
// Lo que vende una tienda: primero lo ligado a esa sucursal y luego lo que la fuente atribuye a la cadena por su nombre.
// Antes solo salía lo primero, y muchas sucursales aparecían vacías o a medias.
const claveTienda7=s=>textKey(s).replace(/[^a-z0-9]/g,''),seisArmas7=new Set(['001','004','009','010','018','021'].map(n=>'ammu-nation-'+n));
let porNombre7=null,cuantas7=0;
function deCadena(p,ya){
 const g=/^(clothing|footwear|haircut|tattoo|ammu-nation)-\d/.exec(p.id)?.[1];if(!g)return [];
 const filas=[...(loaded.get('C')||[]),...(loaded.get('B')||[])];
 if(!porNombre7||cuantas7!==filas.length){porNombre7=new Map();cuantas7=filas.length;for(const f of filas)for(const t of (f.tienda||'').split(' · ')){const k=claveTienda7(t);if(k)(porNombre7.get(k)||porNombre7.set(k,[]).get(k)).push(f)}}
 const claves=new Set([claveTienda7(p.title),claveTienda7(p.title.split(' - ')[0])]);if(g==='haircut')claves.add('salonesybarberias');if(g==='ammu-nation'){claves.add('ammunation');if(seisArmas7.has(p.id))claves.add('catalogoampliado')}
 const va=new Set(ya.map(f=>f.id)),out=[];
 for(const k of claves)for(const f of porNombre7.get(k)||[])if(!va.has(f.id)&&!(k==='ammunation'&&/ampliado/.test(f.tienda)&&!seisArmas7.has(p.id))){va.add(f.id);out.push(f)}
 return out
}
function enLugar(nombre,rows,atras,desde=rows.length,surtido=null){
 let hasta=50,y=0;
 const pintar=()=>{
  view=null;top(nombre,atras);d.rehacer7=()=>{const s=y;pintar();y=s};const box=el('div','','list65'),fotos=el('p','','credit66 fotos7');fotos.lang='en';if(surtido&&desde){const s=el('p','','cadena7');s.append(el('b','✓ Confirmado en esta sucursal'),el('small','Prendas y colores vistos en esta tienda del mapa.'));d.append(s)}d.append(box,fotos);let k=0;
  const add=()=>{
   for(;k<Math.min(hasta,rows.length);k++){const r=rows[k];if(k===desde){const s=el('p','','cadena7');s.append(el('b',desde?'También las vende esta cadena':'Las vende esta cadena'),el('small','Las fuentes no confirman que estén en esta sucursal.'));box.append(s)}
    const aqui=surtido?.vars.get(r),b=btn('',()=>{if(r.abrir){d.close();r.abrir();return}y=d.scrollTop;if(aqui?.length)desde7={id:r.id,vars:aqui};show(r,pintar)},box);
    let nota=[r.clase||tipos[r.tipo][0],r.tienda&&r.precio,cuantos7(r)];
    if(aqui?.length&&r.var){const p=aqui.map(n=>r.var[n]?.[1]).filter(p=>p!=null),lo=Math.min(...p),hi=Math.max(...p);nota=[r.clase,p.length?lo===hi?dinero7(lo):dinero7(lo)+'–'+dinero7(hi):'Precio por confirmar',aqui.length+' de '+r.var.length+' colores']}
    b.append(mini(r,aqui),el('span',title(r)),el('small',masked(r)?'':nota.filter(Boolean).join(' · ')))}
   if(surtido?.otros.length&&k>=rows.length&&!box.querySelector('.otros7')){const s=el('details','','family6 otros7'),u=el('ul','');u.translate=false;for(const n of surtido.otros)u.append(el('li',n));s.append(el('summary','También aquí, sin ficha todavía · '+surtido.otros.length),u);box.append(s)}
   if(k<rows.length){const b=btn('Ver más · '+(rows.length-k),()=>{b.remove();hasta+=50;add()},box)}
   creditoFotos(fotos,rows.slice(0,k))
  };add();d.scrollTop=y
 };pintar()
}
function mini(f,vars){
 const i=el('i','','mini7'),v=vars?.length&&variante7(f,vars[0]),q=!masked(f)&&(v?.foto?[v.foto,'GTA6Help',1]:imagenes(f)[0]);i.setAttribute('aria-hidden','true');i.append(el('span',tipos[f.tipo][1]));
 if(q){const g=new Image();g.alt='';g.loading='lazy';g.decoding='async';g.referrerPolicy='no-referrer';g.onload=()=>i.classList.add(q[2]?'pieza':'foto');g.onerror=()=>g.remove();g.src=q[0];i.append(g)}
 if(done(f))i.append(el('b','✓'));return i
}
// Colores y variantes de una prenda. Cada una trae su foto, precio, personaje, tienda, conjunto y forma de conseguirla.
// Fila de «var»: nombre, precio, foto (vacía si sale del nombre), tiendas, J o L si es de uno solo, conjunto, cómo se consigue, precio de Jason si cambia.
const prenda7=f=>/\/clothing\/items\/([a-z0-9-]+)\//.exec(f.ver?.[0]?.[0]||'')?.[1]||'';
const cuantos7=f=>f.varTodo?(f.var.length===1?'1 color':f.var.length+' colores'):prenda7(f)&&/–/.test(f.precio||'')?'varios colores':'';
const slug7=n=>n.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[',&’]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const variante7=(f,n)=>{
 const v=f.var?.[n];if(!v)return null;const [nombre,precio,a='',tiendas='',q='',conjunto='',como='',jason=null]=v,k=prenda7(f);
 return {n,nombre,precio,foto:k?GH+'clothing/items/'+k+'/'+(a||slug7(nombre))+'.webp':'',tiendas:tiendas?tiendas.split(' · '):[],quien:q==='J'?'Jason':q==='L'?'Lucia':/^(Jason|Lucia)$/.test(f.exclusivo||'')?f.exclusivo:'Jason y Lucia',conjunto,como,jason}
};
const dinero7=n=>'$'+n.toLocaleString('en-US');
const precioVar7=v=>v.precio===null?v.conjunto?'Con conjunto':v.como&&!/por confirmar/i.test(v.como)?'No se vende':'Precio por confirmar':dinero7(v.precio)+(v.jason?' · Jason '+dinero7(v.jason):'');
// La variante elegida de cada prenda se recuerda mientras la app está abierta: así volver de otra pantalla la conserva.
const elegida7=new Map();let desde7=null;
function colores7(f){
 const k=prenda7(f);
 if(!f.varTodo||!f.var?.length){
  if(!k)return false;if(/–/.test(f.precio||''))d.append(el('p','Hay más colores de los que se ven aquí. El precio cambia según el color.'));
  const a=el('a','Ver todos los colores en GTA6Help ↗','enlace7');a.href='https://gta6help.com/clothing/'+k+'/';a.target='_blank';a.rel='noopener noreferrer';d.append(a);return false
 }
 const todas=f.var.map((_,n)=>variante7(f,n)),aqui=desde7?.id===f.id?desde7:null,tiendas=[...new Set(todas.flatMap(v=>v.tiendas))].sort((a,b)=>a.localeCompare(b));
 const base=(f.ver?.[0]?.[0]||'').split('/').pop();
 let filtro=aqui?'aqui':'',n=elegida7.get(f.id);if(n===undefined||n>=todas.length)n=aqui?aqui.vars[0]:Math.max(0,todas.findIndex(v=>v.foto.endsWith('/'+base)));
 if(aqui&&!aqui.vars.includes(n))n=aqui.vars[0];
 const caja=el('section','','variante7');caja.setAttribute('role','status');caja.setAttribute('aria-label','Color elegido');d.append(caja);
 d.append(el('h3','Colores · '+todas.length));
 const chips=el('div','','qualityOptions62 filtros7');chips.setAttribute('role','group');chips.setAttribute('aria-label','Tiendas');
 const poner=(k,t,propio)=>{const b=btn(t,()=>{filtro=k;pintar()},chips,'');b.dataset.k=k;b.translate=!propio};
 if(aqui||tiendas.length>1){poner('','Todos');if(aqui)poner('aqui','En esta sucursal · '+aqui.vars.length);if(tiendas.length>1)for(const t of tiendas)poner(t,t,true);d.append(chips)}
 const g=el('div','','colores7');d.append(g);
 const foto=v=>{const w=d.querySelector('.media67.hero');if(!w||!v.foto)return;let h=w.querySelector('img');if(!h){h=new Image();h.decoding='async';h.referrerPolicy='no-referrer';w.append(h)}w.classList.add('pieza');if(h.src!==v.foto){h.onerror=()=>h.removeAttribute('src');h.src=v.foto}h.alt=f.nombre+' · '+v.nombre};
 function elegir(i,mover){
  n=i;elegida7.set(f.id,n);const v=todas[n];foto(v);caja.replaceChildren();
  const nom=el('b',v.nombre),pre=el('strong',precioVar7(v));nom.translate=false;caja.append(nom,pre);
  const fila=(a,b,propio)=>{const p=el('p',''),x=el('span',b);if(propio)x.translate=false;p.append(el('b',a+': '),x);caja.append(p)};
  fila('Personaje',v.quien);
  if(v.tiendas.length)fila('Tienda',v.tiendas.join(', '),true);else if(!v.como&&!v.conjunto)fila('Tienda','Por confirmar');
  if(v.conjunto==='1')fila('Conjunto','Solo se vende con el conjunto completo');else if(v.conjunto)fila('Conjunto',v.conjunto,true);
  if(v.como)fila('Cómo conseguirla',v.como);
  if(aqui)caja.append(el('p',aqui.vars.includes(n)?'✓ Confirmado en esta sucursal':'Este color no consta en esta sucursal.',aqui.vars.includes(n)?'si7':'no7'));
  const w=btn('👕 Usar en un outfit',()=>build7.usar(f,n,()=>show(f,volver)),caja,'');w.className='usar7';
  for(const x of g.children)x.setAttribute('aria-pressed',+x.dataset.n===n);
  if(mover)d.querySelector('.media67.hero')?.scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})
 }
 function pintar(){
  for(const b of chips.children)b.setAttribute('aria-pressed',b.dataset.k===filtro);
  g.replaceChildren();const ver=todas.filter(v=>!filtro||(filtro==='aqui'?aqui.vars.includes(v.n):v.tiendas.includes(filtro)));
  for(const v of ver){
   const c=el('button',''),q=el('span','','texto7'),b=el('b',v.nombre);b.translate=false;c.type='button';c.dataset.n=v.n;
   if(v.foto){const m=new Image();m.alt=v.nombre;m.loading='lazy';m.decoding='async';m.referrerPolicy='no-referrer';m.onerror=()=>m.remove();m.src=v.foto;c.append(m)}
   q.append(b,el('span',precioVar7(v)));if(v.tiendas.length){const s=el('small',v.tiendas.join(', '));s.translate=false;q.append(s)}
   if(aqui&&filtro!=='aqui'&&aqui.vars.includes(v.n))q.append(el('small','✓ En esta sucursal'));
   c.onclick=()=>elegir(v.n,true);c.append(q);g.append(c)
  }
  elegir(ver.length&&!ver.some(v=>v.n===n)?ver[0].n:n)
 }
 pintar();return true
}
// Surtido confirmado por sucursal (datos-sucursales.json): qué prenda y qué colores hay en cada tienda del mapa.
let surtido7=null;
const conSurtido7=new Set(datos.sucursales?.puntos||[]);
const cargarSurtido7=()=>surtido7?Promise.resolve(surtido7):fetch('./datos-sucursales.json?h='+datos.sucursales.hash).then(r=>{if(!r.ok)throw Error('sucursales');return r.json()}).then(o=>{if(o.v!==1)throw Error('sucursales');return surtido7=o});
function enSucursal7(id){
 const i=surtido7?.p[id],c=loaded.get('C');if(i===undefined||!c)return null;const vars=new Map();
 for(const [n,...v] of surtido7.i[i][0])if(c[n])vars.set(c[n],v.map(x=>x-1));return {vars,otros:surtido7.i[i][1]}
}
function show(f,from){
 if(show.id!==f.id){show.id=f.id;detalle7=false}
 if(desde7?.id!==f.id)desde7=null;
 volver=from||null;
 if(view&&d.querySelector('.list65'))view.y=d.scrollTop;
 top(title(f),volver||back);d.rehacer7=()=>show(f,from);
 if(masked(f)){
  d.append(el('p',tipos[f.tipo][0]+' de capítulo desconocido. Puede revelar historia.'));if(f.perdible)d.append(el('p','⚠ Marcado como perdible.','miss65'));
  btn('Revelar esta ficha',()=>{revealed.add(f.id);drawPins();show(f)},d,'primary wide5');return
 }
 const [word,action,label]=verbo(f.tipo),ok=done(f),fav=starred(f);
 d.append(media(f,true),el('p',[f.tipo==='aereo'?isHeli(f)?'Helicóptero':'Avión':tipos[f.tipo][0],f.marca,f.clase].filter(Boolean).join(' · ')));
 if(ultimate(f))d.append(el('p','◆ '+ultimate(f),'ultimate67'));
 const badges=el('div','','badges66');d.append(badges);badges.append(el('span',f.capitulo?(f.regla?'Desde el capítulo ':'Capítulo ')+f.capitulo:'Capítulo sin confirmar'),el('span',confianza[f.confianza],f.confianza));
 const line=(name,v)=>{if(v){const p=el('p','');p.append(el('b',name+': '),v);d.append(p)}};
 if(f.regla)line('Por qué ese capítulo',porque7(f));
 if(f.perdible)d.append(el('p','⚠ Perdible. '+(f.perdibleHasta||'La fuente no indica el momento exacto.'),'miss65'));
 const row=el('div','','row');d.append(row);
 btn(ok?'✓ '+label:action,()=>{if(mark(()=>found,f))show(f,volver)},row,'primary').setAttribute('aria-pressed',ok);
 btn(fav?'★ Favorito':'☆ Favorito',()=>{if(mark(()=>favorites,f))show(f,volver)},row,'').setAttribute('aria-pressed',fav);
 const same=units.get(f.unit);if(same.length>1)d.append(el('p',(ok?'Ya tienes esta pieza. ':'')+'Tiene '+same.length+' ubicaciones conocidas y cuenta una sola vez.'));
 if(f.descripcion)d.append(el('p',f.descripcion));
 if(f.exclusivo&&f.exclusivo.replace(/[·,]?\s*ultimate edition.*$/i,'').trim())line('Exclusivo',f.exclusivo.replace(/[·,]?\s*ultimate edition.*$/i,'').trim());if(!colores7(f)){line('Tienda o taller',f.tienda);line('Precio',f.precio)}line('Se activa',f.activador);line('Edificio',f.edificio);line('Acceso',f.acceso);
 // Encuentros que en realidad abren una misión escondida, y al revés.
 const inicia=datos.inicia||{},ir=async(id,cat)=>{try{await load(cat);const g=byRow.get(id);if(g)show(g,()=>show(f,from))}catch{}};
 if(inicia[f.id]){d.append(el('p','🗝️ Forma parte de una misión escondida, no es solo un encuentro aleatorio.','ultimate67'));btn('Ver misión escondida',()=>ir(inicia[f.id],'M'),d,'wide5')}
 else if(f.tipo==='encuentro')d.append(el('p','⚡ Encuentro aleatorio. No consta que inicie una misión escondida.'));
 if(f.tipo==='mision')for(const [e,m] of Object.entries(inicia))if(m===f.id)btn('Ver el encuentro con el que empieza',()=>ir(e,'E'),d,'wide5');
 if(f.ruta)recorrido(f);
 if(f.objetos&&f.tipo!=='mision')objects(f);
 if(f.id.startsWith('arma-base')||f.tipo==='carro')btn(f.tipo==='carro'?'🛠️ Armar un build con este carro':'🛠️ Armar un build con esta arma',()=>{const y=d.scrollTop;build7.abrir(f.id,()=>{show(f,from);d.scrollTop=y})},d,'primary wide5');
 if(f.piezas){
  d.append(el('h3','Accesorios compatibles'));const g=el('div','','parts7');d.append(g);
  for(const [slot,list] of Object.entries(f.piezas)){const c=el('section','');c.append(el('b',slot));const u=el('ul','');for(const x of list)u.append(el('li',x));c.append(u);g.append(c)}
 }
 if(f.mejora)line('Mejora',[f.mejora.stat,f.mejora.cantidad,quien[f.mejora.personaje]].filter(Boolean).join(' · '));
 if(f.resultados?.length){
  d.append(el('h3','Qué cambia según quién lo hace'));const g=el('div','','outcome65');d.append(g);
  for(const v of f.resultados){const c=el('section','',v.con);c.append(el('b',quien[v.con]));if(v.texto)c.append(el('p',v.texto));if(v.recompensa)c.append(el('small','Recompensa: '+v.recompensa));g.append(c)}
 }
 const velo=conVelo(f);
 if(velo||f.pasos){
  d.append(el('h3',comoTitulo(f)));const caja=el('section','',velo?'velo7':''),g=el('div','','qualityOptions62 pasos7'),o=el('ol','');g.setAttribute('role','group');g.setAttribute('aria-label','Nivel de detalle');d.append(caja);caja.append(g,o);
  // Los pasos empiezan tapados: el título se ve, y cada quien decide si los abre. Tocar otra vez el mismo botón los tapa.
  const aviso=el('p','🔒 Los pasos están ocultos porque pueden revelar la historia.');if(velo)g.before(aviso);
  const poner=()=>{const v=!velo||abiertos7.has(f.id);aviso.hidden=v;o.hidden=!v;o.replaceChildren(...(v?detalle7&&f.pasos||f.obtener:[]).map(s=>el('li',s)));[...g.children].forEach((b,i)=>b.setAttribute('aria-pressed',v&&(!f.pasos||!!i===detalle7)));for(const p of d.querySelectorAll('.ruta7 p'))p.hidden=!v};
  const elegir=on=>{if(velo&&abiertos7.has(f.id)&&(!f.pasos||detalle7===on))abiertos7.delete(f.id);else{abiertos7.add(f.id);detalle7=on}poner()};
  if(f.pasos){btn('Pasos superficiales',()=>elegir(false),g,'');btn('Pasos detallados',()=>elegir(true),g,'')}else btn('Ver los pasos',()=>elegir(false),g,'');poner()
 }
 else if(f.obtener.length===1)line(comoTitulo(f),f.obtener[0]);
 else if(f.obtener.length){d.append(el('h3',comoTitulo(f)));const o=el('ol','');for(const s of f.obtener)o.append(el('li',s));d.append(o)}
 if(f.objetos&&f.tipo==='mision')objects(f);
 if(f.fotos?.length)btn('Ver '+(f.fotos.length===1?'foto':f.fotos.length+' fotos'),e=>{const box=el('div','','photos65');for(const p of f.fotos){const i=new Image();i.alt=f.nombre;i.loading='lazy';i.referrerPolicy='no-referrer';i.onerror=()=>i.replaceWith(el('p','Foto no disponible.'));i.src=p.url;box.append(i,el('small',[p.credito,p.permiso].filter(Boolean).join(' · ')))}e.currentTarget.replaceWith(box)},d,'wide5');
 for(const [url,name] of f.ver||[]){const p=el('p',''),a=el('a','Ver foto en '+name.split(' · ')[0]+' ↗');a.href=url;a.target='_blank';a.rel='noopener noreferrer';p.append(a);d.append(p)}
 if(f.ruta){}
 else if(f.ubicaciones.length){
  btn(f.ubicaciones.length===1?'Mostrar en el mapa':'Mostrar '+f.ubicaciones.length+' lugares en el mapa',()=>showPins([f],f.nombre),d,'primary wide5');
  d.append(el('p',(f.ubicaciones.length===1?'':'Lugares alternativos o avistamientos. ')+where(f).slice(0,6).join(', ')+'. '+(f.ubicaciones.some(u=>u.aprox)?f.tipo==='entrada'?'Marca el edificio, no la puerta.':'Zona aproximada, no un punto exacto.':'El punto es el que marcó la fuente.')))
 }else{d.append(el('p','La fuente no publica un punto exacto.'));btn('Marcar un lugar yo mismo',()=>{d.close();moving={name:f.nombre.slice(0,80),category:'Personalizado',note:[tipos[f.tipo][0],f.tienda].filter(Boolean).join(' · ').slice(0,500)};$('cancel').hidden=false;message('Toca el lugar para guardarlo en Mis puntos',true)},d,'wide5')}
 if(f.ubicaciones.length&&f.cat!=='X'){
  const puesta=()=>stops.find(id=>byId.get(id)?.ficha===f.id),b=btn('',()=>{
   const id=puesta();if(id)stops=stops.filter(s=>s!==id);
   else if(stops.length>=12){alert('Límite de 12 paradas.');return}
   else{const c=map.getCenter(),desde=origin||[c.lat,c.lng],q=near(desde,f.ubicaciones.map((u,i)=>({i,pos:[206-u.y,u.x-202]})));stops.push(parada(f,q.i).id)}
   trip65=null;drawTrip(false);b.textContent=puesta()?'Quitar de ruta':'+ Ruta'
  },d,'wide5');b.textContent=puesta()?'Quitar de ruta':'+ Ruta'
 }
 if(f.cat!=='X')btn('Compartir ficha',()=>compartir65({ficha:f.id},f.nombre),d,'wide5');
 if(f.cat!=='X')btn('⚑ Reportar un error',()=>reportar7(f.nombre,['Ficha: '+f.id,'Tipo: '+f.tipo]),d,'wide5');
 const src=el('details','','family6');src.append(el('summary','Fuentes · '+f.fuentes.length));d.append(src);
 src.append(el('p',{confirmado:'Respaldo oficial o dos fuentes independientes sobre el dato principal.',probable:'Una fuente útil o respaldo parcial. No certifica cada detalle.','sin-confirmar':'Dato dudoso o con poco contexto.'}[f.confianza]));
 for(const s of f.fuentes){const p=el('p',''),a=el('a',s.nombre+(s.oficial?' (oficial)':''));a.href=s.url;a.target='_blank';a.rel='noopener noreferrer';p.append(a);src.append(p)}
 d.append(credit());
 // Las fotos pequeñas de puntos y objetos no llevan pie: una sola línea al final, como en las secciones.
 if(f.objetos||f.ruta){const p=el('p','','credit66 fotos7');p.lang='en';creditoFotos(p,[f]);d.append(p)}
}
function manage(box){
 const p=el('p','Cada categoría se guarda al abrirla. Guarda todo si vas a estar sin conexión.');p.setAttribute('role','status');box.append(p);
 btn('Guardar todo el catálogo',async e=>{const b=e.currentTarget;b.disabled=true;p.textContent='Guardando…';try{await Promise.all([loadAll(),loadExtra(),cargarSurtido7(),build7.datos()]);p.textContent='Catálogo completo guardado en este dispositivo.'}catch{p.textContent='No se pudo guardar todo. Revisa la conexión.'}b.disabled=false},box,'wide5');
 if(warn)box.append(el('p',warn));
 const file=el('input','');file.type='file';file.accept='.json,application/json';file.hidden=true;box.append(file);btn('Cargar fichas propias (JSON)',()=>file.click(),box,'wide5');
 file.onchange=async()=>{
  const f=file.files[0];file.value='';if(!f)return;
  try{
   if(f.size>LIMIT)throw Error('El archivo supera 2,5 MB.');
   const {good,bad}=parseRows(JSON.parse(await f.text()));await loadAll().catch(()=>{});
   for(const id of [...good.keys()])if(byRow.has(id)&&byRow.get(id).cat!=='X'){good.delete(id);bad.push(id+': ya está en el catálogo')}
   if(!confirm(good.size+' fichas válidas y '+bad.length+' rechazadas.'+(bad.length?'\n'+bad.slice(0,6).join('\n'):'')+'\n¿Cargar las válidas? Sustituyen a tus fichas anteriores.'))return;
   localStorage.setItem(dataKey,JSON.stringify({version:1,fichas:[...good.values()]}));location.reload()
  }catch(e){alert('No se cargó el archivo. '+(e.name==='QuotaExceededError'?'No hay espacio.':e.message))}
 };
 if(cats.has('X'))btn('Quitar mis fichas',()=>{if(confirm('¿Quitar tus fichas cargadas? Tu progreso se conserva.')){localStorage.removeItem(dataKey);location.reload()}},box,'wide5')
}
// -------------------------------------------------------------- mapa ---
let pins=null,covered=new Set(),active=[];if(!Array.isArray(opts.catOn))opts.catOn=[];opts.catOn=opts.catOn.filter(i=>cats.has(i));
const pinLayer=L.layerGroup().addTo(map),chip=el('button','');chip.id='pinChip65';chip.hidden=true;document.body.append(chip);
chip.onclick=()=>{pins=null;useLayers();refresh()};
// Capas del catálogo activadas en Capas. Se combinan con las demás.
function useLayers(){
 active=opts.catOn.flatMap(id=>loaded.get(id)||[]).filter(f=>f.ubicaciones.length);
 covered=new Set(active.flatMap(f=>f.ubicaciones.map(u=>u.origen)))
}
async function setLayer(id,on){
 opts.catOn=opts.catOn.filter(i=>i!==id);if(on)opts.catOn.push(id);storePrefs();
 if(on)await load(id);if(!pins)useLayers();refresh()
}
function showPins(rows,name){
 pins=rows.filter(f=>f.ubicaciones.length);if(!pins.length){pins=null;return}
 // El marcador resaltado sustituye al que ya existe en ese punto.
 covered=new Set(pins.flatMap(f=>[...f.ubicaciones.map(u=>u.origen),...origenesRuta(f)]));
 chip.textContent=(name.length>26?name.slice(0,25)+'…':name)+' ×';chip.setAttribute('aria-label','Quitar del mapa '+name);
 d.close();catalog.close();info.close();
 const at=pins.length===1?puntos(pins[0]):pins.flatMap(f=>f.ubicaciones);map.fitBounds(at.map(u=>[206-u.y,u.x-202]),{paddingTopLeft:[42,120],paddingBottomRight:[70,110],maxZoom:5.5,animate:false});refresh()
}
// Una misión con varios puntos se dibuja con números; el que toca, más grande. Los que se pisan se juntan: «8·10».
const solo=()=>pins?.length===1&&!!pins[0].ruta,etiqueta=a=>a.length<3?a.join('·'):a[0]+'+';
const puestosGuia=new Map();
function drawRuta(f,quiere){
 const sig=siguiente(f),grupos=[];
 f.ruta.forEach((p,i)=>{
  if(p.x==null)return;const at=[206-p.y,p.x-202],q=map.latLngToContainerPoint(at),g=grupos.find(g=>g.q.distanceTo(q)<32),e={p,i,at};
  if(g){g.items.push(e);if(p===sig){g.at=at;g.q=q}}else grupos.push({q,at,items:[e]})
 });
 for(const {at,items} of grupos){
  const ok=items.every(e=>pasoHecho(f,e.p)),s=items.some(e=>e.p===sig),name=items.map(e=>e.i+1+' · '+e.p.n).join(' / '),z=s?48:38;
  quiere.set(['r',at,name,ok,s,items.map(e=>pasoHecho(f,e.p))].join('|'),[()=>{const m=L.marker(at,{title:name,bubblingMouseEvents:false,zIndexOffset:s?900:ok?0:400,icon:L.divIcon({className:'tag paso7'+(ok?' hecho7':'')+(s?' sig7':''),iconSize:[z,z],html:etiqueta((ok?items:items.filter(e=>!pasoHecho(f,e.p))).map(e=>e.i+1))+(ok?'<b class="ok7">✓</b>':'')})}).addTo(pinLayer);
  m.getElement()?.setAttribute('aria-label',name+(ok?' · hecho':s?' · siguiente':''));return m},
  ()=>{if(items.length>1&&map.getZoom()<6)map.fitBounds(items.map(e=>e.at),{padding:[70,70],maxZoom:Math.max(6,map.getZoom()+1),animate:false});else abrirPaso(f,items[0].i)}])
 }
}
function drawPins(){
 chip.hidden=!pins;const quiere=new Map();juntar(quiere);renovar7(pinLayer,puestosGuia,quiere)
}
function juntar(quiere){
 const list=pins||active;if(!list.length)return;
 if(solo())return drawRuta(pins[0],quiere);
 const area=map.getBounds().pad(.12),S=area.getSouth(),N=area.getNorth(),O=area.getWest(),E=area.getEast(),cell=48,grid=new Map(),groups=[];
 for(const f of list){
  if(!seen(f))continue;const ok=done(f);
  if(list.length>1&&(ok&&opts.pending||!ok&&opts.onlyDone))continue;
  for(const u of f.ubicaciones){
   const at=[206-u.y,u.x-202];if(at[0]<S||at[0]>N||at[1]<O||at[1]>E||!pins&&!inZone65({x:u.x,y:u.y}))continue;
   const p=map.latLngToContainerPoint(at),x=Math.floor(p.x/cell),y=Math.floor(p.y/cell);let g;
   for(let i=x-1;i<=x+1&&!g;i++)for(let j=y-1;j<=y+1&&!g;j++)g=grid.get(i+','+j)?.find(q=>q.p.distanceTo(p)<cell);
   if(g){g.items.push({f,u,ok});continue}
   g={p,at,items:[{f,u,ok}]};groups.push(g);const k=x+','+y;if(!grid.has(k))grid.set(k,[]);grid.get(k).push(g)
  }
 }
 for(const {at,items} of groups){
  const rows=[...new Set(items.map(i=>i.f))],one=rows.length===1,{f,ok}=items[0],name=one?title(f):rows.length+' fichas';
  quiere.set(['f',at,name,f.id,rows.length,ok].join('|'),[()=>{const m=L.marker(at,{title:name,bubblingMouseEvents:false,icon:L.divIcon({className:'tag glow65'+(one&&ok?' hecho7':'')+(one?'':' group'),iconSize:[38,38],html:one?tipos[f.tipo][1]+(ok?'<b class="ok7">✓</b>':''):'+'+rows.length})}).addTo(pinLayer);
  m.getElement()?.setAttribute('aria-label',name+(one&&ok?' · hecho':''));return m},
  ()=>{
   if(one){if(f.abrir)f.abrir();else{view=null;show(f)}return}
   const spread=items.some(i=>i.u.x!==items[0].u.x||i.u.y!==items[0].u.y);
   if(spread&&map.getZoom()<6){map.fitBounds(items.map(i=>[206-i.u.y,i.u.x-202]),{padding:[70,70],maxZoom:Math.max(6,map.getZoom()+1),animate:false});return}
   enLugar(zoneName(items[0].u)||'En este lugar',rows)
  }])
 }
}
map.on('moveend',drawPins);const refreshBefore=refresh;refresh=()=>{refreshBefore();drawPins()};
// Oculta el marcador repetido solo al dibujar, y las demás capas si se resaltan varias fichas. Las listas y la búsqueda no cambian.
let drawing=false;const plotBefore=plot,eligibleBefore=eligible;plot=()=>{drawing=true;try{plotBefore()}finally{drawing=false}};
eligible=p=>eligibleBefore(p)&&!(drawing&&(pins&&(pins.length>1||solo())||covered.has(p.id)));
// Desde un marcador del mapa se llega a su ficha.
const link=btn('Ver ficha del catálogo',async()=>{
 const p=chosen;link.disabled=true;
 try{for(const id of datos.origenes[/^L\d+$/.test(p.id)?'L':p.id.replace(/-[^-]*$/,'')]||[])await load(id);const surte=conSurtido7.has(p.id);if(surte||/^(clothing|footwear|haircut|tattoo|ammu-nation)-/.test(p.id))await Promise.all([load('C'),/^ammu/.test(p.id)?load('B'):0,surte?cargarSurtido7().catch(()=>0):0]);const s=surte?enSucursal7(p.id):null,propias=(byOrigin.get(p.id)||[]).filter(f=>!s||!f.varTodo),aqui=[...new Set([...(/^ammu/.test(p.id)?propias:[]),...(s?s.vars.keys():[]),...propias])].filter(seen),rows=[...aqui,...deCadena(p,aqui).filter(seen)];if(!rows.length)$('warning').textContent='No hay una ficha visible para este lugar.';else{info.close();view=null;const atras=()=>{d.close();detail(p)};if(rows.length===1&&!s?.otros.length){const v=s?.vars.get(rows[0]);if(v?.length)desde7={id:rows[0].id,vars:v};show(rows[0],atras)}else enLugar(p.title,rows,atras,aqui.length,s)}}
 catch{$('warning').textContent='No se pudo cargar el catálogo. Revisa la conexión.'}finally{link.disabled=false}
},$('addroute').closest('.row').parentElement,'');link.id='verFicha66';$('more').before(link);
const detailBefore=detail;detail=p=>{detailBefore(p);
 const emo=el('i',''),sign=symbols[p.g]||'📍';emo.setAttribute('aria-hidden','true');if(/\p{Extended_Pictographic}/u.test(sign))emo.textContent=sign;else if(window.rosaArtwork?.[p.g])emo.innerHTML=rosaArtwork[p.g];else emo.textContent='📍';$('kind').prepend(emo);
 link.hidden=!conSurtido7.has(p.id)&&(!datos.origenes[/^L\d+$/.test(p.id)?'L':p.id.replace(/-[^-]*$/,'')]||/^L\d+$/.test(p.id)&&![32,46,47,49,51].includes(p.g))};
// ---------------------------------------------------- edificios entrables ---
// Puerta sobre cada edificio que el mapa dibuja como entrable. Señala el edificio, no la
// puerta exacta, y no lo confirma: se deduce de la imagen.
const doorLayer=L.layerGroup().addTo(map);let doorTurn=0;
async function drawDoors(){
 const turn=++doorTurn;if(!opts.doors){doorLayer.clearLayers();return}
 if(map.getZoom()<4.4){doorLayer.clearLayers();return}
 const b=map.getBounds(),z=map.getZoom()<5.2?5:6,rows=atlas61.grid(z,b.getWest(),-b.getNorth(),b.getEast(),-b.getSouth());if(rows.length>110)return;
 const got=await Promise.all(rows.map(async r=>[r,await atlas61.get(r.path)]));if(turn!==doorTurn||!opts.doors)return;
 doorLayer.clearLayers();let n=0;const near=[];
 for(const [r,e] of got){
  if(!e)continue;const k=r.size/256;
  for(const l of atlas61.loops(e)){
   if(l.kind!==1||l.hole||l.x<0||l.y<0||l.x>=256||l.y>=256||l.size*k*k<.028||n>220)continue;
   const x=r.x+l.x*k,y=r.y+l.y*k,p=map.latLngToContainerPoint([-y,x]);if(!inZone65({x:x+202,y:y+206})||near.some(q=>q.distanceTo(p)<30))continue;near.push(p);n++;
   L.marker([-y,x],{title:'Edificio entrable según el mapa',bubblingMouseEvents:false,zIndexOffset:-300,icon:L.divIcon({className:'tag door67',iconSize:[28,28],html:'🚪'})}).addTo(doorLayer).on('click',()=>message('Edificio entrable según el mapa. La puerta exacta no está confirmada.'))
  }
 }
}
map.on('moveend',drawDoors);const refreshDoors=refresh;refresh=()=>{refreshDoors();drawDoors()};
loadOwn();
const book='<path d="M4 5a3 3 0 0 1 3-3h13v17H7a3 3 0 0 0-3 3zM4 19a3 3 0 0 1 3-3h13M9 7h6"/>',nav=el('button','','dockButton');nav.id='abrirCatalogo65';nav.innerHTML=art65.svg(book)+'<span>Guía</span>';nav.onclick=()=>{view=null;tab='catalogo';home()};$('guide').after(nav);
const layersBefore=renderLayers;renderLayers=()=>{
 layersBefore();const box=el('section','','layers67');box.append(el('h3','Lo más buscado'));
 const row=(icon,name,note,on,flip,open)=>{
  const r=el('div','','poi6'),l=el('label','','switch'),i=el('input',''),t=el('small',note);i.type='checkbox';i.checked=on;i.setAttribute('aria-label',name+' en el mapa');
  i.onchange=async()=>{i.disabled=true;try{await flip(i.checked,t)}catch{i.checked=false;await flip(false,t).catch(()=>{});t.textContent='Sin conexión'}i.disabled=false};
  l.append(i,el('span',icon),el('span',name),t);r.append(l);const b=btn('Lista',open,r,'open67');b.setAttribute('aria-label','Abrir lista de '+name);box.append(r)
 };
 const go=(id,tipo='')=>()=>{catalog.close();view={...fresh(id),tipo};list()};
 for(const [id,name] of [['F','Easter eggs y misterios'],['M','Misiones escondidas'],['E','Encuentros aleatorios'],['L','Romance y citas'],['H','Snapmatic y perdibles'],['I','Interiores con algo de valor']])if(cats.has(id))row(cats.get(id).icono,name,cats.get(id).conPunto.toLocaleString('es'),opts.catOn.includes(id),on=>setLayer(id,on),go(id));
 row('🚪','Entradas a edificios','al acercar',!!opts.doors,async on=>{opts.doors=on;storePrefs();await drawDoors();if(on&&map.getZoom()<4.4)message('Acerca el mapa para ver las puertas')},go('I','entrada'));
 if(cats.has('K'))row('🏴','Guaridas y bases',cats.get('K').conPunto,opts.catOn.includes('K'),on=>setLayer('K',on),go('K'));
 for(const [id,name] of [['J','Mejoras permanentes'],['G','Coleccionables y océano']])if(cats.has(id))row(cats.get(id).icono,name,cats.get(id).conPunto.toLocaleString('es'),opts.catOn.includes(id),on=>setLayer(id,on),go(id));
 box.append(el('p','🚪 marca los edificios que el mapa dibuja como entrables. Señala el edificio, no la puerta exacta.'));
 results.prepend(box);
 for(const b of results.querySelectorAll('.quick6 button'))if(b.textContent==='Limpiar capas'){const f=b.onclick;b.onclick=()=>{opts.catOn=[];opts.doors=false;pins=null;useLayers();f()}}
};
// Restaura las capas activadas en la visita anterior.
if(opts.catOn.length||opts.doors)Promise.allSettled(opts.catOn.filter(i=>cats.has(i)).map(load)).then(()=>{if(!pins)useLayers();refresh()});
// --------------------------------------------------------------- ruta ---
// Las fichas viven aparte de los marcadores. Para usarlas como parada se crea un lugar por ubicación,
// con id f7:<categoría>:<ficha>:<posición>. routes.js los trata como a cualquier otro.
const rutaKey=key+'-trip-fichas',rutaId=(f,i)=>'f7:'+f.cat+':'+f.id+':'+i;
function parada(f,i){
 const id=rutaId(f,i),u=f.ubicaciones[i];let p=byId.get(id);
 if(!p){p={id,x:u.x,y:u.y,pos:[206-u.y,u.x-202],poi:true,g:0,n:0,region:u.zona};byId.set(id,p);known.add(id)}
 p.ficha=f.id;p.tipo=f.tipo;p.title=title(f);return p
}
const keepSolo=keepTrip;keepTrip=()=>{
 keepSolo();const o={};
 for(const id of stops){const p=byId.get(id);if(!p?.ficha)continue;const f=byRow.get(p.ficha);o[id]=[p.x,p.y,f?title(f):p.title,p.ficha,p.tipo]}
 try{localStorage.setItem(rutaKey,JSON.stringify(o))}catch{}
};
// Lugares pendientes de una o varias categorías. Si una ficha ya está en la ruta, sus otros puntos no cuentan.
function pendientes(rows){
 const puestas=new Set(stops.map(id=>byId.get(id)?.ficha).filter(Boolean)),out=[];
 for(const f of rows)if(seen(f)&&!done(f)&&!puestas.has(f.id))f.ubicaciones.forEach((u,i)=>{if((!u.origen||!stops.includes(u.origen))&&inZone65({x:u.x,y:u.y}))out.push({f,i,origen:u.origen,pos:[206-u.y,u.x-202]})});
 return out
}
const ruta={
 capas:()=>['F','M','E','L','H','I','K','J','G'].filter(id=>cats.has(id)).map(id=>[id,cats.get(id).icono+' '+cats.get(id).nombre,opts.catOn.includes(id)]),
 // Devuelve el punto más cercano entre los marcadores dados y las categorías pedidas.
 async cerca(desde,puntos,ids,resaltadas){
  await Promise.all(ids.map(load));
  const fichas=pendientes([...new Set([...ids.flatMap(i=>loaded.get(i)||[]),...(resaltadas&&pins||[])])]),tapa=new Set(fichas.map(q=>q.origen));
  const p=near(desde,[...puntos.filter(p=>!tapa.has(p.id)),...fichas]);return p?.f?parada(p.f,p.i):p
 },
 nombre(p){const f=byRow.get(p.ficha);return f?title(f):p.title},tipo:p=>tipos[p.tipo]?.[0]||'Ficha',
 completar(p){const f=byRow.get(p.ficha);return !f||done(f)||mark(()=>found,f)},
 async preparar(p){await load(p.id.split(':')[1])},
 // Recupera paradas compartidas en un enlace.
 async abrir(ids){
  for(const id of ids){
   const m=/^f7:([A-Z]):([a-z0-9][a-z0-9-]{2,79}):(\d{1,3})$/.exec(id);if(!m||byId.has(id)||!cats.has(m[1]))continue;
   try{await load(m[1])}catch{continue}const f=byRow.get(m[2]);if(f&&f.cat===m[1]&&seen(f)&&f.ubicaciones[+m[3]])parada(f,+m[3])
  }
 }
};
async function openId(id,desde){
 id=datos.une?.[id]||id;let f=byRow.get(id);
 if(!f)for(const c of cats.values()){if(c.id==='X'||!Object.keys(c.tipos).some(t=>id.startsWith(t+'-')))continue;try{await load(c.id)}catch{return 'offline'}f=byRow.get(id);if(f)break}
 if(!f)return 'missing';if(!seen(f))return 'hidden';view=null;show(f,desde);return 'ok'
}
// Para la vista 3D: lo mismo que se dibuja en 2D, sin repetir los marcadores que tapa una ficha.
const tapa=p=>pins&&(pins.length>1||solo())||covered.has(p.id);
function marcas(){
 const list=pins||active,out=[];
 if(solo()){const f=pins[0],sig=siguiente(f);f.ruta.forEach((p,i)=>{if(p.x!=null)out.push({x:p.x-202,y:p.y-206,f,ok:pasoHecho(f,p),num:i+1,sig:p===sig,titulo:i+1+' · '+p.n,abrir:()=>abrirPaso(f,i)})});return out}
 for(const f of list){
  if(!seen(f))continue;const ok=done(f);if(list.length>1&&(ok&&opts.pending||!ok&&opts.onlyDone))continue;
  for(const u of f.ubicaciones)if(pins||inZone65({x:u.x,y:u.y}))out.push({x:u.x-202,y:u.y-206,f,ok,titulo:title(f),icono:tipos[f.tipo][1],abrir:f.abrir||(()=>{view=null;show(f)})})
 }
 return out
}
// Lo que usa build.js: la misma ventana, las mismas fotos y el mismo resaltado en el mapa.
const pagina=(nombre,atras)=>{view=null;top(nombre,atras);return d};
return {pagina,surtido:enSucursal7,cargarSurtido:cargarSurtido7,spoilers7,nivel7,variante7,prenda7,mini,firmar,creditoFotos,fotos:f=>imagenes(f),resaltar:showPins,tapa,marcas,deCadena,porOrigen:id=>byOrigin.get(id)||[],elegidas:()=>!!pins||active.length>0,ruta,open:home,help(){tab='ayuda';home()},openId,load,loadAll,clean,done,find:id=>byRow.get(id),rows:id=>loaded.get(id),pieces,zoneName,get loaded(){return [...loaded.keys()]},get size(){return datos.categorias.reduce((n,c)=>n+c.fichas,0)}}
})();
