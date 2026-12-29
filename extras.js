/* My Leonida · extras.js · revision 6.7.1
   Zonas, completados, ruta por vías, enlaces para compartir y creación de cuenta.
   Amplía routes.js y cloud.js sin modificarlos. No cambia el formato del guardado. */
'use strict';
// ------------------------------------------------------------- zonas ---
const zones65=(()=>{
 const inside=(ring,x,y)=>{let c=false;for(let i=0,j=ring.length-1;i<ring.length;j=i++){const [a,b]=ring[i],[u,v]=ring[j];if(b>y!==v>y&&x<(u-a)*(y-b)/(v-b)+a)c=!c}return c};
 const big=(window.districts65||[]).map(([name,rings])=>({name,test:p=>rings.some(r=>inside(r,p.x,p.y))}));
 const road=/\b(blvd|boulevard|ave|avenue|dr|drive|road|route|st|street)\b/i,wide=/county|^leonida$/i;
 const small=atlasNames.filter(a=>a[3]===2&&!road.test(a[0])&&!wide.test(a[0]));
 const cache=new Map();
 // Barrio: el nombre aparece en la fuente o es el rótulo de barrio más cercano (≤ 12 unidades).
 function near(p){
  const k=p.x+','+p.y;if(cache.has(k))return cache.get(k);
  let best=12,name='';for(const [n,x,y] of small){const d=Math.hypot(x-p.x,y-p.y);if(d<best){best=d;name=n}}
  cache.set(k,name);return name
 }
 const list=[...big.map(z=>({id:'c:'+z.name,name:z.name,test:z.test})),...small.map(a=>({id:'b:'+a[0],name:a[0],test:p=>near(p)===a[0]||textKey(p.region||'').split(/\s*,\s*/).includes(textKey(a[0]))}))];
 const byName=new Map(list.map(z=>[z.id,z]));
 // Nombre corto para las fichas: barrio cercano o ciudad que contiene el punto.
 const name=p=>{const c=big.find(z=>z.test(p));const n=near(p);return n||(c?c.name:'')};
 return {name,big:list.filter(z=>z.id[0]==='c'),small:list.filter(z=>z.id[0]==='b').sort((a,b)=>a.name.localeCompare(b.name,'es')),get:id=>byName.get(id)}
})();
if(!zones65.get(opts.zone))opts.zone='';
if(opts.onlyDone)opts.pending=false;
const zoneSets65=new Map();
function inZone65(p){
 if(!opts.zone)return true;const z=zones65.get(opts.zone);if(!z)return true;
 if(!p.id)return z.test(p);
 let set=zoneSets65.get(z.id);if(!set)zoneSets65.set(z.id,set=new Set(locations.filter(q=>z.test(q)).map(q=>q.id)));
 return set.has(p.id)
}
const eligibleBefore65=eligible;eligible=p=>eligibleBefore65(p)&&(!opts.onlyDone||found.has(p.id))&&inZone65(p);
const zoneChip65=el('button','','');zoneChip65.id='zoneChip65';const chips65=el('div','');chips65.id='chips65';document.body.append(chips65);chips65.append(zoneChip65,$('pinChip65'));
zoneChip65.onclick=()=>{opts.zone='';applyFilters()};
const refreshBefore65=refresh;refresh=()=>{
 refreshBefore65();document.documentElement.dataset.done=opts.doneLook==='gray'?'gray':'check';
 const z=zones65.get(opts.zone);zoneChip65.hidden=!z;zoneChip65.textContent=z?z.name+' ×':'';zoneChip65.setAttribute('aria-label',z?'Quitar la zona '+z.name:'')
};
const locateBefore65=locate;locate=p=>{if(!inZone65(p))opts.zone='';opts.onlyDone=false;locateBefore65(p)};
function options65(parent,label,items,value,fn){
 const g=el('div','','qualityOptions62');g.setAttribute('role','group');g.setAttribute('aria-label',label);parent.append(g);
 for(const [id,name] of items){const b=btn(name,()=>{fn(id);for(const c of g.children)c.setAttribute('aria-pressed',c===b)},g,'');b.setAttribute('aria-pressed',id===value)}
}
const layersBefore65=renderLayers;renderLayers=()=>{
 layersBefore65();
 const box=el('section','','zone65'),pick=el('select','');pick.setAttribute('aria-label','Zona del mapa');
 box.append(el('h3','Zona'),pick);pick.add(new Option('Toda Leonida',''));
 for(const [name,list] of [['Ciudades y regiones',zones65.big],['Barrios y lugares',zones65.small]]){const g=el('optgroup','');g.label=name;for(const z of list)g.append(new Option(z.name,z.id));pick.append(g)}
 pick.value=opts.zone||'';const info65=el('p','');
 const rows=()=>locations.filter(p=>allowed(p)&&inZone65(p));
 const count=()=>{const a=rows(),n=a.filter(p=>found.has(p.id)).length;info65.textContent=a.length.toLocaleString('es')+' lugares disponibles · '+n+' completados'+(opts.zone?' · Límites aproximados':'')};
 pick.onchange=()=>{opts.zone=pick.value;applyFilters();count();const a=rows();if(opts.zone&&a.length)focusTags(a)};
 const row=el('div','','row');box.append(row);
 btn('Mostrar todo aquí',()=>{
  const a=rows();if(!a.length){alert('No hay lugares disponibles en esta zona con tu capítulo.');return}
  opts.only=[...new Set(a.map(p=>p.g))];opts.stars=opts.pending=opts.onlyDone=false;applyFilters();catalog.close();focusTags(a)
 },row,'primary');
 btn('Solo coleccionables',()=>{const a=rows().filter(p=>categories6[p.g].section===families[5]);if(!a.length){alert('No hay coleccionables disponibles aquí con tu capítulo.');return}opts.only=[...new Set(a.map(p=>p.g))];opts.stars=false;applyFilters();catalog.close();focusTags(a)},row,'');
 box.append(info65,el('h3','Completados'));count();
 options65(box,'Qué mostrar',[['all','Todos'],['pending','Pendientes'],['done','Completados']],opts.onlyDone?'done':opts.pending?'pending':'all',v=>{opts.pending=v==='pending';opts.onlyDone=v==='done';applyFilters()});
 box.append(el('h3','Aspecto al completar'));
 // Cada opción enseña un marcador pendiente y el mismo ya completado.
 const looks=el('div','','looks67');looks.setAttribute('role','group');looks.setAttribute('aria-label','Aspecto de los completados');box.append(looks);
 for(const [id,name] of [['check','Con ✓'],['gray','En gris']]){
  const b=btn('',()=>{opts.doneLook=id;applyFilters();for(const c of looks.children)c.setAttribute('aria-pressed',c===b)},looks,''),s=el('span','');s.setAttribute('aria-hidden','true');
  s.append(el('i','💎','tag glow65'),el('em','→'),el('i','✓','tag glow65 '+(id==='gray'?'gray67':'done')));b.append(s,name);b.setAttribute('aria-pressed',(opts.doneLook==='gray'?'gray':'check')===id)
 }
 // El interruptor antiguo queda cubierto por «Completados».
 for(const l of results.querySelectorAll(':scope>.switch'))if(l.textContent.startsWith('Ocultar encontrados'))l.remove();
 results.prepend(box)
};

// -------------------------------------------------------------- ruta ---
const roads65=(()=>{
 let g=null;
 function build(){
  if(g)return g;
  const nodes=graph(),id=new Map(nodes.map((n,i)=>[n,i])),at=new Uint32Array(nodes.length+1);let m=0;
  nodes.forEach((n,i)=>{at[i]=m;m+=n.edges.size});at[nodes.length]=m;
  const to=new Uint32Array(m),cost=new Float32Array(m);let k=0;
  for(const n of nodes)for(const q of n.edges){to[k]=id.get(q);cost[k++]=distance(n,q)}
  return g={nodes,id,at,to,cost}
 }
 // Dijkstra con montículo sobre arreglos. Se detiene al alcanzar todas las paradas.
 function from(start,targets){
  const {at,to,cost,nodes}=build(),D=new Float64Array(nodes.length).fill(Infinity),left=new Set(targets),hn=[],hd=[];
  const push=(n,d)=>{let i=hn.length;while(i){const p=(i-1)>>1;if(hd[p]<=d)break;hn[i]=hn[p];hd[i]=hd[p];i=p}hn[i]=n;hd[i]=d};
  D[start]=0;push(start,0);
  while(hn.length&&left.size){
   const n=hn[0],d=hd[0],ln=hn.pop(),ld=hd.pop();
   if(hn.length){let i=0;for(;;){let c=2*i+1;if(c>=hn.length)break;if(c+1<hn.length&&hd[c+1]<hd[c])c++;if(hd[c]>=ld)break;hn[i]=hn[c];hd[i]=hd[c];i=c}hn[i]=ln;hd[i]=ld}
   if(d>D[n])continue;left.delete(n);
   for(let e=at[n];e<at[n+1];e++){const v=d+cost[e];if(v<D[to[e]]){D[to[e]]=v;push(to[e],v)}}
  }
  return D
 }
 // Distancia por vías entre todos los puntos. Sin conexión vial cuenta el triple en línea recta.
 function matrix(points){
  const {id}=build(),snaps=points.map(p=>snap(p)),n=snaps.map(s=>id.get(s)),walk=points.map((p,i)=>Math.hypot(p[0]-snaps[i].y,p[1]-snaps[i].x));
  return points.map((p,i)=>{const D=from(n[i],n);return points.map((q,j)=>i===j?0:Number.isFinite(D[n[j]])?D[n[j]]+walk[i]+walk[j]:3*Math.hypot(p[0]-q[0],p[1]-q[1]))})
 }
 // Orden óptimo exacto (Held-Karp) para un inicio fijo y hasta 12 paradas.
 function best(M){
  const n=M.length-1;if(n<1)return [];const full=1<<n,C=new Float64Array(full*n).fill(Infinity),P=new Int8Array(full*n).fill(-1);
  for(let i=0;i<n;i++)C[(1<<i)*n+i]=M[0][i+1];
  for(let s=1;s<full;s++)for(let i=0;i<n;i++){const c=C[s*n+i];if(c===Infinity)continue;for(let j=0;j<n;j++)if(!(s>>j&1)){const t=(s|1<<j)*n+j,v=c+M[i+1][j+1];if(v<C[t]){C[t]=v;P[t]=i}}}
  let s=full-1,i=0;for(let j=1;j<n;j++)if(C[s*n+j]<C[s*n+i])i=j;
  const out=[];while(i>=0){out.push(i);const q=P[s*n+i];s^=1<<i;i=q}return out.reverse()
 }
 return {matrix,best}
})();
const length65=(M,order)=>order.reduce((a,i,k)=>a+M[k?order[k-1]+1:0][i+1],0);
const km65=u=>(u*32/1000).toLocaleString('es',{maximumFractionDigits:1})+' km';
let trip65=null;
function measure65(){
 if(!origin||!stops.length)return null;
 const tag=origin.join()+'|'+stops.join();if(trip65?.tag===tag)return trip65;
 const M=roads65.matrix([origin,...stops.map(id=>byId.get(id).pos)]),order=stops.map((_,i)=>i);
 return trip65={tag,M,total:length65(M,order),saved:0}
}
optimize=()=>{
 if(!origin||!stops.length)return;
 const {M,total}=measure65(),order=roads65.best(M);stops=order.map(i=>stops[i]);trip65=null;
 const now=measure65();now.saved=Math.max(0,total-now.total)
};
const name65=p=>opts.chapter&&p.g>2&&!p.poi?labels[p.g]+' #'+p.n:p.title||labels[p.g]+' #'+p.n;
showTrip=()=>{
 if(!trip.open)trip.showModal();plan.replaceChildren();
 btn(origin?'Cambiar punto de partida':'1. Elegir inicio en el mapa',()=>{trip.close();moving=null;picking=true;$('cancel').hidden=false;message('Toca tu posición en el mapa',true)},plan,origin?'item':'primary');
 if(!stops.length)plan.append(el('p',(origin?'':'2. ')+'Añade hasta 12 paradas con «+ Ruta» en la ficha de cada lugar, o pide el pendiente más cercano.'));
 const m=origin&&stops.length?measure65():null;
 if(m){const box=el('div','','trip65'),l=el('span','Distancia aproximada'),r=el('b',km65(m.total));if(m.saved*32>50)l.append(el('small',' Ahorra '+km65(m.saved)));box.append(l,r);plan.append(box)}
 for(const [i,id] of stops.entries()){
  const p=byId.get(id),row=el('div','','stop65'),t=el('span',(i+1)+'. '+name65(p));t.append(el('small',labels[p.g]+(m?' · '+km65(m.M[i][i+1]):'')));row.append(t);plan.append(row);
  const tool=(s,label,fn,off)=>{const b=btn(s,fn,row,'');b.setAttribute('aria-label',label+' '+name65(p));b.disabled=!!off};
  tool('↑','Subir',()=>{[stops[i-1],stops[i]]=[stops[i],stops[i-1]];drawTrip(false);showTrip()},!i);
  tool('✓','Completar',()=>{if(found.has(id)||change(()=>found.add(id))){origin=p.pos;stops=stops.filter(s=>s!==id);drawTrip(false);showTrip()}});
  tool('×','Quitar',()=>{stops.splice(i,1);drawTrip(false);showTrip()})
 }
 if(stops.length&&origin){
  btn(stops.length>1?'Optimizar y ver ruta':'Ver ruta',()=>{trip.close();optimize();drawTrip()},plan,'primary');
  if(stops.length>1)btn('Ver en este orden',()=>{trip.close();drawTrip()},plan)
 }
 if(origin&&stops.length<12)btn('+ Pendiente más cercano',()=>{
  const p=near(origin,visible().filter(p=>!found.has(p.id)&&!stops.includes(p.id)));
  if(!p){alert('No quedan pendientes en las capas activas.');return}stops.push(p.id);optimize();drawTrip(false);showTrip()
 },plan);
 if(stops.length)btn('Compartir ruta',()=>compartir65({ruta:stops.join('~'),...(origin?{desde:origin.map(v=>v.toFixed(2)).join('~')}:{})},'Mi ruta'),plan);
 if(stops.length||origin)btn('Borrar ruta',()=>{clearTrip();trip65=null;showTrip()},plan);
 plan.append(el('p','El orden usa la distancia por vías comunitarias. No conoce sentidos, tráfico ni pasos elevados.'))
};
$('nav').onclick=showTrip;
// routes.js escribe texto plano en el botón y borraba su icono: se vuelve a componer.
const keepBefore65=keepTrip;keepTrip=()=>{
 keepBefore65();const b=$('nav');b.innerHTML=art65.svg(art65.icons.nav)+'<span>Ruta</span>';
 if(stops.length)b.append(el('span',stops.length,'badge67'));b.setAttribute('aria-label','Ruta'+(stops.length?', '+stops.length+' paradas':''))
};
keepTrip();

// --------------------------------------------------------- compartir ---
async function compartir65(data,title){
 const base=location.protocol==='https:'?location.origin+location.pathname.replace(/index\.html$/,''):'https://acontrerascg.github.io/mi-mapa-gta6/',url=base+'#'+new URLSearchParams(data);
 try{if(navigator.share&&matchMedia('(pointer: coarse)').matches){await navigator.share({title:'My Leonida · '+title,url});return}}catch(e){if(e.name==='AbortError')return}
 try{await navigator.clipboard.writeText(url);alert('Enlace copiado.')}catch{prompt('Copia el enlace:',url)}
}
const shareRow65=el('div','','row');$('addroute').closest('.row').after(shareRow65);btn('Compartir',()=>compartir65({lugar:chosen.id},name65(chosen)),shareRow65,'');
const sharePoint65=btn('Compartir punto y nota',()=>{const p=active;compartir65({punto:p.x.toFixed(5)+'~'+p.y.toFixed(5),nombre:p.name,tipo:p.category,...(p.note?{nota:p.note}:{})},p.name)},$('form'),'');
sharePoint65.type='button';sharePoint65.style.width='100%';sharePoint65.style.marginTop='9px';
const openPointBefore65=openPoint;openPoint=p=>{openPointBefore65(p);sharePoint65.hidden=!p.id};
let guest65=null;const allowedBefore65=allowed;allowed=p=>allowedBefore65(p)||p===guest65&&!p.suppressed;
function openLink65(){
 const raw=location.hash.slice(1);if(!raw||raw.length>4000)return;
 const q=new URLSearchParams(raw),clean=()=>history.replaceState(null,'',location.pathname+location.search);
 // Regreso desde el correo de confirmación: no conserva credenciales en la dirección.
 if(q.has('access_token')||q.has('error_description')){clean();message(q.has('access_token')?'Correo confirmado. Inicia sesión en Ajustes.':'El enlace del correo no es válido o caducó.',true);return}
 if(!['lugar','ficha','punto','ruta'].some(k=>q.has(k)))return;
 clean();
 for(const x of document.querySelectorAll('dialog[open]'))x.close();
 if(q.has('lugar')){
  const p=byId.get(q.get('lugar'));if(!p||p.suppressed){message('Ese lugar no está disponible en este mapa.');return}
  if(!allowedBefore65(p)&&!confirm('Este lugar puede revelar contenido posterior a tu capítulo. ¿Abrirlo?'))return;
  guest65=p;opts.zone='';map.setView(p.pos,5.4,{animate:false});applyFilters();detail(p);return
 }
 if(q.has('ficha')){catalogo65.openId(q.get('ficha').slice(0,90)).then(s=>{if(s!=='ok')message(s==='hidden'?'Tu protección de spoilers oculta esa ficha.':s==='offline'?'No se pudo cargar la ficha. Revisa la conexión.':'Esa ficha no existe en este catálogo.')});return}
 if(q.has('punto')){
  const [x,y]=q.get('punto').split('~').map(Number),name=(q.get('nombre')||'').trim().slice(0,80);
  if(![x,y].every(v=>Number.isFinite(v)&&v>=0&&v<=1)||!name){message('El enlace del punto no es válido.');return}
  const tipo=q.get('tipo'),p={x,y,name,note:(q.get('nota')||'').slice(0,500),category:Object.hasOwn(colors,tipo)?tipo:'Personalizado'};
  map.setView(coord(p),5.4,{animate:false});openPoint(p);message('Punto compartido. Guárdalo si quieres conservarlo.');return
 }
 const ids65=[...new Set(q.get('ruta').split('~'))].filter(id=>byId.has(id)&&allowed(byId.get(id))).slice(0,12);
 if(!ids65.length){message('La ruta no tiene lugares disponibles con tu capítulo.');return}
 if(stops.length&&!confirm('¿Reemplazar tu ruta actual por la compartida?'))return;
 const from=(q.get('desde')||'').split('~').map(Number);
 stops=ids65;origin=from.length===2&&bounds.contains(from)?from:null;trip65=null;drawTrip();showTrip()
}
window.addEventListener('hashchange',openLink65);

// ------------------------------------------------------------ cuenta ---
const cloudBefore65=cloudSettings;cloudSettings=parent=>{
 cloudBefore65(parent);if(!cloudReady||session)return;
 const box=el('details','','account65');box.append(el('summary','Crear cuenta'));$('cloud').append(box);
 const field=(type,label,auto)=>{const i=el('input','');i.type=type;i.placeholder=label;i.setAttribute('aria-label',label);i.autocomplete=auto;box.append(i);return i};
 const mail=field('email','Correo','email'),pass=field('password','Contraseña nueva (8 o más)','new-password'),again=field('password','Repite la contraseña','new-password');
 box.append(el('p','Se guardan en tu cuenta los puntos, notas, favoritos y progreso del mapa y del catálogo. El territorio, la ruta y tus fichas propias siguen solo en este dispositivo.'));
 const state65=el('p','');state65.setAttribute('role','status');
 const make=btn('Crear cuenta',async()=>{
  if(busy)return;const email=mail.value.trim();
  if(!mail.checkValidity()||!email){state65.textContent='Escribe un correo válido.';return}
  if(pass.value.length<8){state65.textContent='Usa al menos 8 caracteres.';return}
  if(pass.value!==again.value){state65.textContent='Las contraseñas no coinciden.';return}
  busy=true;make.disabled=true;state65.textContent='Creando cuenta…';let created=false;
  try{
   const back=location.protocol==='https:'?'?redirect_to='+encodeURIComponent(location.origin+location.pathname):'';
   const r=await fetch(cloudConfig.url+'/auth/v1/signup'+back,{method:'POST',headers:{apikey:cloudConfig.publishable,'Content-Type':'application/json'},body:JSON.stringify({email,password:pass.value}),cache:'no-store',redirect:'error',signal:AbortSignal.timeout(15000)});
   const o=await r.json().catch(()=>({}));
   if(!r.ok)state65.textContent={signup_disabled:'El registro está cerrado en este proyecto.',weak_password:'La contraseña es demasiado débil.',user_already_exists:'Ese correo ya tiene cuenta. Inicia sesión.',email_exists:'Ese correo ya tiene cuenta. Inicia sesión.',over_email_send_rate_limit:'Se enviaron demasiados correos. Prueba más tarde.',over_request_rate_limit:'Demasiados intentos. Prueba más tarde.'}[o.error_code||o.code]||'No se pudo crear la cuenta.';
   else if(o.access_token&&o.user?.id){session=o;created=true}
   else state65.textContent='Revisa tu correo y confirma la cuenta. Después inicia sesión aquí. Si ya tenías cuenta, no llegará un correo nuevo.'
  }catch{state65.textContent='Sin conexión con el servicio. Inténtalo de nuevo.'}
  finally{pass.value=again.value='';busy=false;make.disabled=false}
  if(created){openCatalog('settings');synchronize()}
 },box,'primary');box.append(state65)
};
// ----------------------------------------------------------- emblema ---
// Dibujo original de My Leonida. Se ve con el mapa quieto y se aparta al moverlo.
const seal67=(()=>{
 const store=key+'-emblema';let on=true,timer;try{on=localStorage.getItem(store)!=='0'}catch{}
 const rays=[...Array(9)].map((_,i)=>{const a=Math.PI*(1+i/8),c=Math.cos(a),s=Math.sin(a);return 'M'+(60+27*c).toFixed(1)+' '+(66+27*s).toFixed(1)+'L'+(60+37*c).toFixed(1)+' '+(66+37*s).toFixed(1)}).join('');
 const box=el('div','');box.id='seal67';box.setAttribute('aria-hidden','true');
 box.innerHTML='<svg viewBox="0 0 120 120" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path stroke-width="3" d="M60 5 108 26v40c0 26-22 41-48 49C34 107 12 92 12 66V26Z"/><path d="'+rays+'"/><path fill="#fff" stroke="none" d="M39 66a21 21 0 0 1 42 0z"/><path d="M26 74q8.500-6 17 0t17 0 17 0 17 0M32 84q7-5 14 0t14 0 14 0 14 0M43 94q5.500-4 11 0t11 0 11 0"/></svg><b>MY LEONIDA</b><small>MAPA DE FANS</small>';
 document.body.append(box);
 const show=()=>{clearTimeout(timer);timer=setTimeout(()=>box.classList.add('on'),450)},hide=()=>{clearTimeout(timer);box.classList.remove('on')};
 map.on('movestart zoomstart dragstart',hide);map.on('moveend zoomend dragend',show);$('map').addEventListener('pointerdown',hide,{passive:true});for(const e of ['pointerup','pointercancel'])window.addEventListener(e,show,{passive:true});
 function set(v){on=v;box.hidden=!v;try{localStorage.setItem(store,v?'1':'0')}catch{}}
 // En teléfono va junto a «My Leonida»: más cerca de la marca que del buscador, sin tocar ninguno.
 const place=()=>{const b=$('brand5').getBoundingClientRect(),q=$('lookup').getBoundingClientRect();if(!b.width||!q.width)return;const gap=q.left-b.right,w=Math.min(30,Math.max(18,gap-16));box.style.setProperty('--w67',w+'px');box.style.setProperty('--x67',b.right+Math.max(8,Math.min(20,(gap-w)*.35))+'px');box.style.setProperty('--y67',b.top+b.height/2+'px')};
 new ResizeObserver(place).observe($('brand5'));addEventListener('resize',place);document.fonts?.ready.then(place);place();
 box.hidden=!on;show();return {get on(){return on},set}
})();
const settings67=settings;settings=()=>{
 settings67();const l=el('label','','switch'),i=el('input','');i.type='checkbox';i.checked=seal67.on;i.onchange=()=>seal67.set(i.checked);l.append(i,el('span','Emblema sobre el mapa'));
 const at=[...results.children].find(e=>e.textContent.startsWith('Apariencia'));if(at)at.after(l);else results.append(l)
};
// ------------------------------------------------- ocultar la interfaz ---
const eye67='<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>';
function clean67(on){document.body.classList.toggle('clean67',on);back67.hidden=!on;(on?back67:hide67).focus({preventScroll:true});if(on)message('Toca el ojo para volver a mostrar la interfaz')}
const hide67=el('button','');hide67.id='hide67';hide67.innerHTML=art65.svg(eye67+'<path d="M4 20 20 4"/>');hide67.setAttribute('aria-label','Ocultar interfaz');hide67.title='Ocultar interfaz';hide67.onclick=()=>clean67(true);$('zoom').append(hide67);
const back67=el('button','');back67.id='show67';back67.hidden=true;back67.innerHTML=art65.svg(eye67);back67.setAttribute('aria-label','Mostrar interfaz');back67.title='Mostrar interfaz';back67.onclick=()=>clean67(false);document.body.append(back67);
addEventListener('keydown',e=>{if(e.key==='Escape'&&!back67.hidden&&!document.querySelector('dialog[open]'))clean67(false)});
refresh();openLink65();
