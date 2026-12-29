/* My Leonida · catalogo.js · revision 6.6.0
   Catálogo por categorías, cargadas solo al abrirlas. El progreso usa el mismo guardado del
   mapa (encontrados y favoritos), así que entra en la copia, en Restaurar y en Supabase.
   Una ficha enlazada con un marcador existente comparte su estado y nunca lo duplica. */
const catalogo65=(()=>{
'use strict';
const tipos={carro:['Carros','🚘'],moto:['Motos','🏍️'],barco:['Barcos','🚤'],aereo:['Aéreos','✈️'],arma:['Armas','🎯'],accesorio:['Accesorios de armas','🔧'],ropa:['Ropa','👕'],lentes:['Lentes','🕶️'],gorra:['Gorras','🧢'],calzado:['Calzado','👟'],peinado:['Peinados','💇'],tatuaje:['Tatuajes','🖋️'],tuneo:['Talleres y tuneo','🛠️'],encuentro:['Encuentros aleatorios','⚡'],easteregg:['Easter eggs','👽'],misterio:['Misterios','🔎'],coleccionable:['Coleccionables','💎'],oceano:['Puntos del océano','🤿'],snapmatic:['Snapmatic y perdibles','📸'],interior:['Valor en interiores','💰'],entrada:['Entradas de edificios','🚪'],mejora:['Mejoras permanentes','💪']};
const quien={jason:'Jason',lucia:'Lucia',ambos:'Ambos'},confianza={confirmado:'Confirmado',probable:'Probable','sin-confirmar':'Sin confirmar'};
// La palabra cambia según el tipo: se encuentra, se consigue, se visita o se completa.
const verbo=t=>['coleccionable','oceano','easteregg'].includes(t)?['encontrado','Marcar encontrado','Encontrado']:['tuneo','interior','entrada'].includes(t)?['visitado','Marcar visitado','Visitado']:['encuentro','misterio','snapmatic','mejora'].includes(t)?['completado','Marcar completado','Completado']:['conseguido','Marcar conseguido','Conseguido'];
// Tipos cuyo nombre ya puede revelar historia.
const sensible=new Set(['encuentro','easteregg','misterio','snapmatic','interior','entrada','mejora']);
const libre=new Set(['carro','moto','barco','aereo','arma','accesorio']);
const dataKey=key+'-catalogo-fichas-v1',oldKey=key+'-catalogo-v1',LIMIT=2500000;
const datos=typeof catalogoDatos==='object'&&Array.isArray(catalogoDatos.categorias)?catalogoDatos:{categorias:[],origenes:{}};
const cats=new Map(datos.categorias.map(c=>[c.id,c])),loaded=new Map(),waiting=new Map(),byRow=new Map(),byOrigin=new Map(),units=new Map();
if(!['mask','show','hide'].includes(opts.catUnknown))opts.catUnknown='mask';
const text=(v,n)=>typeof v==='string'?v.trim().slice(0,n):'';
const https=v=>{try{const u=new URL(v);return u.protocol==='https:'?u.href:''}catch{return ''}};
const zoneCache=new Map();
function zoneName(u){
 const k=u.x+','+u.y;if(!zoneCache.has(k))zoneCache.set(k,typeof zones65==='object'?zones65.name(u):'');
 return zoneCache.get(k)
}
// ------------------------------------------------------- carga bajo demanda ---
function expand(o,cat){
 if(o?.v!==1||!Array.isArray(o.r))throw Error('Formato de datos no válido');
 return o.r.map(r=>{
  const {s,u,...f}=r;f.cat=cat;f.capitulo??=null;f.confianza||='probable';f.obtener||=[];
  f.fuentes=s.map(i=>({url:o.s[i][0],nombre:o.s[i][1],oficial:!!o.s[i][2]}));
  f.ubicaciones=u.map(a=>({x:a[0],y:a[1],zona:a[2],origen:a[3],unico:!!a[4]}));return f
 })
}
function index(rows,cat){
 loaded.set(cat,rows);
 for(const f of rows){
  byRow.set(f.id,f);f.unit=/ card$/.test(f.clase||'')&&f.nombre.includes(':')?f.clase+'|'+f.nombre:f.id;
  if(!units.has(f.unit))units.set(f.unit,[]);units.get(f.unit).push(f);
  for(const u of f.ubicaciones)if(u.origen){if(!byOrigin.has(u.origen))byOrigin.set(u.origen,[]);byOrigin.get(u.origen).push(f)}
 }
 return rows
}
function load(id){
 if(loaded.has(id))return Promise.resolve(loaded.get(id));
 if(!waiting.has(id)){
  const c=cats.get(id);
  waiting.set(id,(async()=>{
   const r=await fetch(c.archivo+'?h='+c.hash,{signal:AbortSignal.timeout(25000)});
   if(!r.ok)throw Error('HTTP '+r.status);
   return index(expand(await r.json(),id),id)
  })().finally(()=>waiting.delete(id)))
 }
 return waiting.get(id)
}
const loadAll=()=>Promise.all([...cats.keys()].map(load));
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
const own=f=>f.ubicaciones.filter(u=>u.unico&&byId.has(u.origen)).map(u=>u.origen);
const links=f=>{const a=own(f);return f.ubicaciones.length===1&&a.length===1||libre.has(f.tipo)?a:[]};
const has=(set,f)=>units.get(f.unit).some(g=>set.has(cid(g))||links(g).some(id=>set.has(id)));
const done=f=>has(found,f),starred=f=>has(favorites,f);
function mark(set,f){
 const on=has(set(),f),family=units.get(f.unit);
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
const revealed=new Set();
const future=f=>opts.chapter!==0&&f.capitulo!==null&&f.capitulo>opts.chapter;
const unknown=f=>opts.chapter!==0&&f.capitulo===null;
const seen=f=>!future(f)&&!(unknown(f)&&opts.catUnknown==='hide');
const masked=f=>unknown(f)&&opts.catUnknown==='mask'&&sensible.has(f.tipo)&&!revealed.has(f.id);
const title=f=>masked(f)?tipos[f.tipo][0]+' · nombre oculto':f.nombre;
const where=f=>f.ubicaciones.length?[...new Set(f.ubicaciones.map(u=>zoneName(u)||u.zona||'Leonida'))]:[];

// ----------------------------------------------------------- interfaz ---
const d=el('dialog','');d.id='catalogo65';d.setAttribute('aria-label','Catálogo');document.body.append(d);
let page=0,view=null;
const fresh=cat=>({cat,q:'',tipo:'',serie:'',estado:'todos',zona:'',conf:'',limit:40});
function top(name,back){
 page++;d.replaceChildren();const h=el('header','');if(back){const b=btn('‹',back,h,'close');b.setAttribute('aria-label','Volver')}
 h.append(el('h2',name));const c=btn('×',()=>d.close(),h,'close');c.setAttribute('aria-label','Cerrar catálogo');d.append(h);if(!d.open)d.showModal();d.scrollTop=0;return page
}
const credit=()=>{const p=el('p','Datos del mapa: ','credit66');for(const [t,u] of [['Open GTA 6 Map (fbritoferreira)','https://github.com/fbritoferreira/gta6'],['CC BY 4.0','https://creativecommons.org/licenses/by/4.0/']]){const a=el('a',t);a.href=u;a.target='_blank';a.rel='noopener noreferrer';p.append(a,' · ')}p.append('Selección, traducción y agrupación adaptadas.');return p};
function count(id){
 const rows=loaded.get(id);if(!rows)return '';
 const p=pieces(rows),n=p.filter(done).length;return id==='E'?n+' vistos':n+' de '+p.length
}
function home(){
 top('Catálogo');view=null;
 const find=el('input','');find.type='search';find.placeholder='Buscar en todo el catálogo';find.setAttribute('aria-label','Buscar en todo el catálogo');d.append(find);
 const run=()=>{if(find.value.trim().length>1){view={...fresh('*'),q:find.value.trim()};list()}};
 let wait;find.oninput=()=>{clearTimeout(wait);wait=setTimeout(()=>{if(d.contains(find))run()},450)};find.onkeydown=e=>{if(e.key==='Enter'){clearTimeout(wait);run()}};
 const row=el('div','','row');d.append(row);
 btn('★ Favoritos',()=>{view={...fresh('*'),estado:'favoritos'};list()},row,'');btn('⚠ Perdibles',()=>{view={...fresh('*'),estado:'perdibles'};list()},row,'');
 const grid=el('div','','cats66');d.append(grid);
 for(const c of cats.values()){
  const b=btn('',()=>{view=fresh(c.id);list()},grid,''),i=el('i',c.icono);i.setAttribute('aria-hidden','true');
  b.append(i,el('b',c.nombre),el('small',count(c.id)||c.fichas.toLocaleString('es')+' fichas'));b.dataset.cat=c.id
 }
 const box=el('section','','zone65');d.append(box);box.append(el('h3','Spoilers'));
 box.append(el('p',opts.chapter?'Vas por el capítulo '+opts.chapter+'. Lo confirmado para después queda oculto. Cámbialo en Ajustes.':'Ves todos los capítulos. Cámbialo en Ajustes.'));
 if(opts.chapter){
  box.append(el('h3','Fichas de capítulo desconocido'));const s=el('select','');s.setAttribute('aria-label','Fichas de capítulo desconocido');
  for(const [v,t] of [['mask','Tapar nombres que revelan historia'],['show','Mostrar todo'],['hide','Ocultar las fichas']])s.add(new Option(t,v));
  s.value=opts.catUnknown;s.onchange=()=>{opts.catUnknown=s.value;revealed.clear();storePrefs();drawPins()};box.append(s);
  const all=[...cats.values()].filter(c=>c.id!=='X'),n=all.reduce((a,c)=>a+c.sinCapitulo,0);if(n)box.append(el('p',n.toLocaleString('es')+' de '+all.reduce((a,c)=>a+c.fichas,0).toLocaleString('es')+' fichas no tienen capítulo conocido.'))
 }
 const tools=el('details','','family6');tools.append(el('summary','Sin conexión y fichas propias'));d.append(tools);manage(tools);d.append(credit())
}
async function list(){
 const v=view,id=v.cat,name=id==='*'?(v.estado==='favoritos'?'Favoritos':v.estado==='perdibles'?'Perdibles':'Resultados'):cats.get(id).nombre,at=top(name,home);
 const need=id==='*'?[...cats.keys()]:[id];
 if(need.some(i=>!loaded.has(i))){
  const p=el('p','Cargando…');p.setAttribute('role','status');d.append(p);
  try{await Promise.all(need.map(load))}
  catch{if(at!==page)return;p.textContent=navigator.onLine?'No se pudo cargar. Revisa la conexión.':'Esta categoría aún no está guardada en el dispositivo. Ábrela una vez con conexión.';btn('Reintentar',list,d,'primary wide5');return}
  if(at!==page)return;p.remove()
 }
 const all=need.flatMap(i=>loaded.get(i)),open=all.filter(seen),hidden=all.length-open.length;
 const find=el('input','');find.type='search';find.placeholder='Nombre, marca, tienda o zona';find.setAttribute('aria-label','Buscar en '+name);find.value=v.q;d.append(find);
 let wait;find.oninput=()=>{clearTimeout(wait);wait=setTimeout(()=>{v.q=find.value;v.limit=40;draw()},140)};
 const chips=el('div','','qualityOptions62');chips.setAttribute('role','group');chips.setAttribute('aria-label','Estado');d.append(chips);
 for(const [k,t] of [['todos','Todos'],['faltan','Faltan'],['tengo','Hechos'],['favoritos','★'],['perdibles','⚠']]){const b=btn(t,()=>{v.estado=k;v.limit=40;draw()},chips,'');b.dataset.k=k;if(k==='favoritos'||k==='perdibles')b.setAttribute('aria-label',k==='favoritos'?'Favoritos':'Perdibles')}
 const more=el('details','','family6'),sum=el('summary','Filtros');more.append(sum);d.append(more);more.open=!!(v.tipo||v.serie||v.zona||v.conf);
 const tally=(rows,fn)=>{const m=new Map();for(const f of rows)for(const k of fn(f))m.set(k,(m.get(k)||0)+1);return m};
 function choose(label,prop,entries){
  if(entries.length<2&&!v[prop])return;const s=el('select','');s.setAttribute('aria-label',label);s.add(new Option(label+' · todos',''));
  for(const [k,t] of entries)s.add(new Option(t,k));s.value=v[prop];if(s.value!==v[prop])v[prop]='';s.onchange=()=>{v[prop]=s.value;v.limit=40;draw()};more.append(s)
 }
 choose('Tipo','tipo',[...tally(open,f=>[f.tipo])].map(([k,n])=>[k,tipos[k][0]+' · '+n]));
 if(id!=='*'){const s=[...tally(open.filter(f=>f.clase&&!masked(f)),f=>[f.clase])].sort((a,b)=>a[0].localeCompare(b[0],'es'));if(s.length<150)choose('Serie o clase','serie',s.map(([k,n])=>[k,k+' · '+n]))}
 choose('Zona','zona',[...tally(open,where)].sort((a,b)=>a[0].localeCompare(b[0],'es')).map(([k,n])=>[k,k+' · '+n]));
 choose('Confianza','conf',Object.entries(confianza).filter(([k])=>open.some(f=>f.confianza===k)));
 const info=el('p','');info.setAttribute('role','status');const pin=btn('',()=>showPins(shown,name),d,'wide5');d.append(info);d.insertBefore(info,pin);
 const box=el('div','','list65');d.append(box);let shown=[];
 function draw(){
  for(const b of chips.children)b.setAttribute('aria-pressed',b.dataset.k===v.estado);
  const n=['tipo','serie','zona','conf'].filter(k=>v[k]).length;sum.textContent=n?'Filtros · '+n:'Filtros';
  const words=textKey(v.q.trim()).split(/\s+/).filter(Boolean);
  shown=open.filter(f=>{
   if(v.tipo&&f.tipo!==v.tipo||v.serie&&f.clase!==v.serie||v.conf&&f.confianza!==v.conf||v.zona&&!where(f).includes(v.zona))return false;
   if(v.estado==='perdibles'?!f.perdible:v.estado==='favoritos'?!starred(f):v.estado==='tengo'?!done(f):v.estado==='faltan'&&done(f))return false;
   if(!words.length)return true;
   if(masked(f))return words.every(w=>textKey(tipos[f.tipo][0]+' '+where(f).join(' ')).includes(w));
   f.key??=textKey([f.nombre,f.marca,f.clase,f.tienda,f.exclusivo,f.edificio,f.descripcion].filter(Boolean).join(' '));
   const z=textKey(where(f).join(' '));return words.every(w=>f.key.includes(w)||z.includes(w))
  });
  const p=pieces(shown),n1=p.filter(done).length;
  info.textContent=!shown.length?'Sin resultados con estos filtros.':id==='E'?shown.length+' avistamientos · '+n1+' completados':n1+' de '+p.length+(p.length<shown.length?' piezas · '+shown.length+' ubicaciones':' hechos');
  if(hidden)info.textContent+=' · '+hidden+' ocultas por spoilers';
  const located=shown.filter(f=>f.ubicaciones.length).length;pin.hidden=!located;pin.textContent='Ver '+located.toLocaleString('es')+' en el mapa';
  box.replaceChildren();
  for(const f of shown.slice(0,v.limit)){
   const ok=done(f),b=btn('',()=>show(f),box);b.append(el('i',ok?'✓':tipos[f.tipo][1]),el('span',title(f)));b.classList.toggle('done66',ok);
   b.append(el('small',[masked(f)?'':f.clase||f.marca||tipos[f.tipo][0],where(f).slice(0,2).join(', '),f.capitulo?'Cap. '+f.capitulo:'',f.perdible?'⚠ Perdible':'',starred(f)?'★':''].filter(Boolean).join(' · ')))
  }
  if(shown.length>v.limit)btn('Ver más · '+(shown.length-v.limit).toLocaleString('es'),()=>{v.limit+=60;const y=d.scrollTop;draw();d.scrollTop=y},box)
 }
 if(id!=='*'&&cats.get(id).nota)d.append(el('p',cats.get(id).nota));d.append(credit());draw();if(v.y){d.scrollTop=v.y;v.y=0}
}
const back=()=>view?list():home();
function show(f){
 if(view&&d.querySelector('.list65'))view.y=d.scrollTop;
 top(title(f),back);
 if(masked(f)){
  d.append(el('p',tipos[f.tipo][0]+' de capítulo desconocido. Puede revelar historia.'));if(f.perdible)d.append(el('p','⚠ Marcado como perdible.','miss65'));
  btn('Revelar esta ficha',()=>{revealed.add(f.id);drawPins();show(f)},d,'primary wide5');return
 }
 const [word,action,label]=verbo(f.tipo),ok=done(f),fav=starred(f);
 d.append(el('p',[tipos[f.tipo][0],f.marca,f.clase].filter(Boolean).join(' · ')));
 const badges=el('div','','badges66');d.append(badges);badges.append(el('span',f.capitulo?'Capítulo '+f.capitulo:'Capítulo desconocido'),el('span',confianza[f.confianza],f.confianza));
 const line=(name,v)=>{if(v){const p=el('p','');p.append(el('b',name+': '),v);d.append(p)}};
 if(f.perdible)d.append(el('p','⚠ Perdible. '+(f.perdibleHasta||'La fuente no indica el momento exacto.'),'miss65'));
 const row=el('div','','row');d.append(row);
 btn(ok?'✓ '+label:action,()=>{if(mark(()=>found,f))show(f)},row,'primary').setAttribute('aria-pressed',ok);
 btn(fav?'★ Favorito':'☆ Favorito',()=>{if(mark(()=>favorites,f))show(f)},row,'').setAttribute('aria-pressed',fav);
 const same=units.get(f.unit);if(same.length>1)d.append(el('p',(ok?'Ya tienes esta pieza. ':'')+'Tiene '+same.length+' ubicaciones conocidas y cuenta una sola vez.'));
 if(f.descripcion)d.append(el('p',f.descripcion));
 line('Exclusivo',f.exclusivo);line('Tienda o taller',f.tienda);line('Precio',f.precio);line('Se activa',f.activador);line('Edificio',f.edificio);line('Acceso',f.acceso);
 if(f.mejora)line('Mejora',[f.mejora.stat,f.mejora.cantidad,quien[f.mejora.personaje]].filter(Boolean).join(' · '));
 if(f.resultados?.length){
  d.append(el('h3','Qué cambia según quién lo hace'));const g=el('div','','outcome65');d.append(g);
  for(const v of f.resultados){const c=el('section','',v.con);c.append(el('b',quien[v.con]));if(v.texto)c.append(el('p',v.texto));if(v.recompensa)c.append(el('small','Recompensa: '+v.recompensa));g.append(c)}
 }
 if(f.obtener.length===1)line('Cómo conseguirlo',f.obtener[0]);
 else if(f.obtener.length){d.append(el('h3','Cómo conseguirlo'));const o=el('ol','');for(const s of f.obtener)o.append(el('li',s));d.append(o)}
 if(f.fotos?.length)btn('Ver '+(f.fotos.length===1?'foto':f.fotos.length+' fotos'),e=>{const box=el('div','','photos65');for(const p of f.fotos){const i=new Image();i.alt=f.nombre;i.loading='lazy';i.referrerPolicy='no-referrer';i.onerror=()=>i.replaceWith(el('p','Foto no disponible.'));i.src=p.url;box.append(i,el('small',p.credito+' · '+p.permiso))}e.currentTarget.replaceWith(box)},d,'wide5');
 if(f.ubicaciones.length){
  btn(f.ubicaciones.length===1?'Mostrar en el mapa':'Mostrar '+f.ubicaciones.length+' lugares en el mapa',()=>showPins([f],f.nombre),d,'primary wide5');
  d.append(el('p',(f.ubicaciones.length===1?'':'Lugares alternativos o avistamientos. ')+where(f).slice(0,6).join(', ')+'. El punto es el que marcó la fuente.'))
 }else{d.append(el('p','La fuente no publica un punto exacto.'));btn('Marcar un lugar yo mismo',()=>{d.close();moving={name:f.nombre.slice(0,80),category:'Personalizado',note:[tipos[f.tipo][0],f.tienda].filter(Boolean).join(' · ').slice(0,500)};$('cancel').hidden=false;message('Toca el lugar para guardarlo en Mis puntos',true)},d,'wide5')}
 if(f.cat!=='X')btn('Compartir ficha',()=>compartir65({ficha:f.id},f.nombre),d,'wide5');
 const src=el('details','','family6');src.append(el('summary','Fuentes · '+f.fuentes.length));d.append(src);
 src.append(el('p',{confirmado:'Respaldo oficial o dos fuentes independientes sobre el dato principal.',probable:'Una fuente útil o respaldo parcial. No certifica cada detalle.','sin-confirmar':'Dato dudoso o con poco contexto.'}[f.confianza]));
 for(const s of f.fuentes){const p=el('p',''),a=el('a',s.nombre+(s.oficial?' (oficial)':''));a.href=s.url;a.target='_blank';a.rel='noopener noreferrer';p.append(a);src.append(p)}
 d.append(credit())
}
function manage(box){
 const p=el('p','Cada categoría se guarda al abrirla. Guarda todo si vas a estar sin conexión.');p.setAttribute('role','status');box.append(p);
 btn('Guardar todo el catálogo',async e=>{const b=e.currentTarget;b.disabled=true;p.textContent='Guardando…';try{await loadAll();p.textContent='Catálogo completo guardado en este dispositivo.'}catch{p.textContent='No se pudo guardar todo. Revisa la conexión.'}b.disabled=false},box,'wide5');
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
let pins=null,covered=new Set();const pinLayer=L.layerGroup().addTo(map),chip=el('button','');chip.id='pinChip65';chip.hidden=true;document.body.append(chip);
chip.onclick=()=>{pins=null;covered=new Set();refresh()};
function showPins(rows,name){
 pins=rows.filter(f=>f.ubicaciones.length);if(!pins.length){pins=null;return}
 // El marcador resaltado sustituye al que ya existe en ese punto.
 covered=new Set(pins.flatMap(f=>f.ubicaciones.map(u=>u.origen)));
 chip.textContent=(name.length>26?name.slice(0,25)+'…':name)+' ×';chip.setAttribute('aria-label','Quitar del mapa '+name);
 d.close();catalog.close();info.close();
 const at=pins.flatMap(f=>f.ubicaciones);map.fitBounds(at.map(u=>[206-u.y,u.x-202]),{paddingTopLeft:[42,120],paddingBottomRight:[70,110],maxZoom:5.5,animate:false});refresh()
}
function drawPins(){
 pinLayer.clearLayers();chip.hidden=!pins;if(!pins)return;
 const area=map.getBounds().pad(.12),cell=48,grid=new Map(),groups=[];
 for(const f of pins){
  if(!seen(f))continue;const ok=done(f);
  if(pins.length>1&&(ok&&opts.pending||!ok&&opts.onlyDone))continue;
  for(const u of f.ubicaciones){
   const at=[206-u.y,u.x-202];if(!area.contains(at))continue;
   const p=map.latLngToContainerPoint(at),x=Math.floor(p.x/cell),y=Math.floor(p.y/cell);let g;
   for(let i=x-1;i<=x+1&&!g;i++)for(let j=y-1;j<=y+1&&!g;j++)g=grid.get(i+','+j)?.find(q=>q.p.distanceTo(p)<cell);
   if(g){g.items.push({f,u,ok});continue}
   g={p,at,items:[{f,u,ok}]};groups.push(g);const k=x+','+y;if(!grid.has(k))grid.set(k,[]);grid.get(k).push(g)
  }
 }
 for(const {at,items} of groups){
  const rows=[...new Set(items.map(i=>i.f))],one=rows.length===1,{f,ok}=items[0],name=one?title(f):rows.length+' fichas';
  const m=L.marker(at,{title:name,bubblingMouseEvents:false,icon:L.divIcon({className:'tag glow65'+(one&&ok?' done':'')+(one?'':' group'),iconSize:[38,38],html:one?ok?'✓':tipos[f.tipo][1]:'+'+rows.length})}).addTo(pinLayer);
  m.getElement()?.setAttribute('aria-label',name+(one&&ok?' · hecho':''));
  m.on('click',()=>{
   if(one){view=null;show(f);return}
   const spread=items.some(i=>i.u.x!==items[0].u.x||i.u.y!==items[0].u.y);
   if(spread&&map.getZoom()<6){map.fitBounds(items.map(i=>[206-i.u.y,i.u.x-202]),{padding:[70,70],maxZoom:Math.max(6,map.getZoom()+1),animate:false});return}
   top(zoneName(items[0].u)||'En este lugar');const box=el('div','','list65');d.append(box);let n=0;
   const add=()=>{for(const r of rows.slice(n,n+50)){const b=btn('',()=>{view=null;show(r)},box);b.append(el('i',done(r)?'✓':tipos[r.tipo][1]),el('span',title(r)),el('small',masked(r)?'':r.clase||tipos[r.tipo][0]))}n+=50;if(n<rows.length){const b=btn('Ver más · '+(rows.length-n),()=>{b.remove();add()},box)}};add()
  })
 }
}
map.on('moveend',drawPins);const refreshBefore=refresh;refresh=()=>{refreshBefore();drawPins()};
// Oculta el marcador repetido solo al dibujar, y las demás capas si se resaltan varias fichas. Las listas y la búsqueda no cambian.
let drawing=false;const plotBefore=plot,eligibleBefore=eligible;plot=()=>{drawing=true;try{plotBefore()}finally{drawing=false}};
eligible=p=>eligibleBefore(p)&&!(drawing&&pins&&(pins.length>1||covered.has(p.id)));
// Desde un marcador del mapa se llega a su ficha.
const link=btn('Ver ficha del catálogo',async()=>{
 const p=chosen;link.disabled=true;
 try{for(const id of datos.origenes[/^L\d+$/.test(p.id)?'L':p.id.replace(/-[^-]*$/,'')]||[])await load(id);const rows=(byOrigin.get(p.id)||[]).filter(seen);if(!rows.length)$('warning').textContent='No hay una ficha visible para este lugar.';else{info.close();view=null;if(rows.length===1)show(rows[0]);else{top(p.title);const box=el('div','','list65');d.append(box);for(const r of rows.slice(0,200)){const b=btn('',()=>{view=null;show(r)},box);b.append(el('i',done(r)?'✓':tipos[r.tipo][1]),el('span',title(r)),el('small',masked(r)?'':r.clase||''))}}}}
 catch{$('warning').textContent='No se pudo cargar el catálogo. Revisa la conexión.'}finally{link.disabled=false}
},$('addroute').closest('.row').parentElement,'');link.id='verFicha66';$('more').before(link);
const detailBefore=detail;detail=p=>{detailBefore(p);link.hidden=!datos.origenes[/^L\d+$/.test(p.id)?'L':p.id.replace(/-[^-]*$/,'')]||/^L\d+$/.test(p.id)&&![32,46,47,49,51].includes(p.g)};
loadOwn();
const layersBefore=renderLayers;renderLayers=()=>{const b=btn('📖 Catálogo · Carros, armas, ropa y más',()=>{catalog.close();home()});b.id='abrirCatalogo65';layersBefore()};
async function openId(id){
 let f=byRow.get(id);
 if(!f)for(const c of cats.values()){if(c.id==='X'||!Object.keys(c.tipos).some(t=>id.startsWith(t+'-')))continue;try{await load(c.id)}catch{return 'offline'}f=byRow.get(id);if(f)break}
 if(!f)return 'missing';if(!seen(f))return 'hidden';view=null;show(f);return 'ok'
}
return {open:home,openId,load,loadAll,clean,done,find:id=>byRow.get(id),rows:id=>loaded.get(id),pieces,zoneName,get loaded(){return [...loaded.keys()]},get size(){return datos.categorias.reduce((n,c)=>n+c.fichas,0)}}
})();
