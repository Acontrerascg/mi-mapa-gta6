/* My Leonida · build.js · revision 8.3.0
   Build: carros, armas y outfits. Se elige la base, sus piezas, y salen el resumen, lo que falta por pagar y dónde comprarlo.
   Las bases son las fichas de la Guía; las piezas y los looks están en datos-build.json, y el menú del
   taller de cada carro en datos-taller.json y las estadísticas en datos-stats.json. Se piden al abrir la sección.
   Lo que no está verificado se ofrece igual, con la marca «Por confirmar», y se anota en pendientes.json.
   Los builds guardados viajan dentro de las notas del progreso (cat:build-…): así usan el guardado y la sincronización que ya
   existían, y una versión anterior de la app los conserva aunque no los entienda. */
const build7=(()=>{
const MAX=60,PRE='cat:build-';
const partes=[
 ['Versiones','🎨',['Variants']],['Mira óptica','🔭',['Optics']],['Miras de hierro','🎯',['Iron Sights']],['Mira delantera','🎯',['Sight_front']],['Mira trasera','🎯',['Sight_rear']],
 ['Cañón','➖',['Barrels','Barrel']],['Boca y silenciador','🔇',['Muzzles & Suppressors','Muzzles','Muzzle']],['Silenciador','🔇',['Suppressors']],
 ['Cargador','🔋',['Magazines','Magazine']],['Tubo de cartuchos','🔋',['Magtube']],['Elevador del cargador','🌀',['Follower']],['Boca del cargador','🔋',['Magwells']],['Portacartuchos','🎒',['Saddles']],
 ['Luz y láser','🔦',['Lights']],['Empuñadura delantera','✊',['Foregrips']],['Empuñadura','✊',['Pistol Grips','Pgrip','Grips','Grip']],['Culata','🪵',['Stocks','Stock']],
 ['Guardamanos','🛡️',['Handguards','Handguard','Hguard']],['Delantera','🛡️',['Forends']],['Corredera','⚙️',['Slides','Slide']],['Cerrojo','⚙️',['Bolt','Bolts']],['Gatillo','⚙️',['Trigger','Triggers']],
 ['Receptor','⚙️',['Receiver','Receivers']],['Armazón','⚙️',['Frame','Frames']],['Fiador','⚙️',['Sear']],['Palanca de carga','⚙️',['Handles']],['Bomba','⚙️',['Pump']],['Tapa','⚙️',['Lid']],['Guardapolvo','⚙️',['Dustcover']],['Protector térmico','🛡️',['Heatshield']],['Accesorio','🔧',['Accessory']]
];
const de=k=>partes.find(p=>p[2].includes(k))||[k,'🔧',[k]],orden=k=>{const i=partes.findIndex(p=>p[2].includes(k));return i<0?99:i};
const dinero=t=>{const m=/\$([\d,]+)/.exec(t||'');return m?+m[1].replaceAll(',',''):null},pesos=n=>'$'+n.toLocaleString('en-US'),nombrePieza=t=>t.split(' · ')[0];
// Une las categorías que son la misma con otro nombre (Barrel y Barrels) y quita repetidas. Se guarda en la ficha la primera vez.
const grupos=f=>{
 if(f.grupos7)return f.grupos7;const g=new Map();
 for(const k of Object.keys(f.piezas).sort((a,b)=>orden(a)-orden(b))){const n=de(k)[0];g.set(n,[...new Set([...(g.get(n)||[]),...f.piezas[k]])])}
 return f.grupos7=g
};
const categorias=f=>[...grupos(f).keys()],icono=n=>partes.find(p=>p[0]===n)?.[1]||'🔧';
const C=catalogo65;
// El menú del taller en el orden del juego: seis pestañas y sus categorías.
const menu7=[
 ['Kits','🧰',['Kit completo','Suspensión y ruedas']],
 ['Estética','🎨',['Pintura','Diseño','Vinilo','Pintura de Willie','Calcomanía del parabrisas','Placa','Marco de placa','Neón delantero','Neón lateral','Neón trasero']],
 ['Carrocería','🚘',['Capó','Material del capó','Seguros del capó','Alerón','Defensa delantera','Splitter','Canards','Defensa trasera','Difusor','Material de las defensas','Faldones','Estribos','Tumbaburros','Placa protectora','Toma de techo','Techo','Molduras','Espejos','Tinte de lunas','Focos','Luces','Escape','Llama del escape','Remolque','Jaula de la caja','Snorkel','Antena','Barra antivuelco','Jaula antivuelco','Accesorios']],
 ['Rendimiento','⚙️',['Motor','Toma de aire','Inducción','Transmisión','Tracción','Nitro']],
 ['Ruedas','🛞',['Neumáticos','Rines','Tamaño del rin','Color de los rines','Distribución del color del rin','Pinzas de freno','Discos de freno','Rueda de repuesto']],
 ['Interior','💺',['Volante','Asientos','Tapicería','Color de la tapicería','Costuras','Molduras interiores','Palanca de cambios','Placa de club']]
];
const iconos7={'Pintura':'🎨','Pintura de Willie':'🖌️','Calcomanía del parabrisas':'🏷️','Placa':'🔖','Marco de placa':'🔖','Neón delantero':'💡','Neón lateral':'💡','Neón trasero':'💡','Material del capó':'🔲','Seguros del capó':'📎','Canards':'🔺','Difusor':'🔻','Material de las defensas':'🛡️','Faldones':'➖','Estribos':'🪜','Placa protectora':'🛡️','Toma de techo':'💨','Techo':'🧳','Molduras':'✨','Tinte de lunas':'🪟','Focos':'🔦','Luces':'🔦','Llama del escape':'🔥','Jaula de la caja':'🧱','Snorkel':'🤿','Antena':'📡','Barra antivuelco':'🏁','Accesorios':'🔧','Color de los rines':'🎨','Distribución del color del rin':'🎨','Pinzas de freno':'🔴','Discos de freno':'💿','Tamaño del rin':'📏','Rueda de repuesto':'🛞','Tracción':'⚙️','Molduras interiores':'✨','Asientos':'💺','Color de la tapicería':'🎨','Costuras':'🧵','Palanca de cambios':'🕹️','Placa de club':'🪧'};
const carro7=[
 ['Kit completo','🧰',['Full Kits']],['Motor','⚙️',['Full Engine']],['Inducción','🌀',['Induction']],['Toma de aire','💨',['Intakes']],['Transmisión','🕹️',['Transmission']],['Nitro','🚀',['Boost']],
 ['Suspensión y ruedas','🛞',['Wheel Kits']],['Rines','🛞',['Rims']],['Neumáticos','⚫',['Tires']],['Capó','🔲',['Hood']],['Alerón','🪽',['Spoiler']],['Splitter','🔻',['Splitter']],['Defensa delantera','🛡️',['Front Bumper / Style']],['Defensa trasera','🛡️',['Rear Bumper']],['Tumbaburros','🐂',['Bull Bars']],['Espejos','🪞',['Mirrors']],['Escape','💨',['Exhaust / Style']],['Jaula antivuelco','🏁',['Roll Cage']],['Remolque','🪝',['Towing']],
 ['Diseño','🎨',['Livery']],['Vinilo','🌈',['Wrap']],['Volante','🎛️',['Steering Wheel']],['Tapicería','💺',['Upholstery']]
];
const zonas7=[['Prendas','👕',i=>i[0]==='prenda'],['Accesorios','🕶️',i=>i[0]==='accesorio'],['Pelo, barba y maquillaje','💇',i=>i[0]==='peinado'||i[0]==='estilo_otro'],['Tatuajes','🖋️',i=>i[0]==='tatuaje']];
const tipos7={carro:['Carros','🚘'],arma:['Armas','🎯'],outfit:['Outfits','👕']};
let B=null,T=null,S=null,pidiendo=null,actual=null;
// Dónde se quedó cada lista, para volver al mismo punto.
const lista7={tipo:'carro',carro:{q:'',f:'todos',c:'',n:40,y:0},arma:{q:'',f:'todos',c:'',n:80,y:0},outfit:{q:'',f:'todos',c:'',n:80,y:0,v:'crear'}};
const pedir=(f,h)=>fetch('./'+f+'?h='+h).then(r=>{if(!r.ok)throw Error('build');return r.json()}).then(d=>{if(d.v!==1)throw Error('build');return d});
const cargar=()=>B?Promise.resolve(B):pidiendo||=Promise.all([pedir('datos-build.json',catalogoDatos.build),pedir('datos-taller.json',catalogoDatos.taller),pedir('datos-stats.json',catalogoDatos.stats)]).then(([d,t,e])=>{T=t;S=e;for(const l of d.looks)l.tipo='outfit';return B=d}).finally(()=>pidiendo=null);

// ---------------------------------------------------------------- guardado ---
const limpio=b=>{
 if(!b||typeof b!=='object'||!Object.hasOwn(tipos7,b.tipo)||typeof b.base!=='string'||!/^[a-z0-9-]{3,90}$/.test(b.base))return null;
 const o=b.piezas&&typeof b.piezas==='object'&&!Array.isArray(b.piezas)?b.piezas:{},arr=v=>(Array.isArray(v)?v:[]).filter(x=>typeof x==='string'&&x.length<=90).slice(0,60);
 return {id:/^[a-z0-9]{4,24}$/.test(b.id)?b.id:nuevo(),tipo:b.tipo,base:b.base,nombre:String(b.nombre||'').slice(0,60),piezas:Object.fromEntries(Object.entries(o).filter(([k,v])=>k.length<=60&&typeof v==='string'&&v.length<=120).slice(0,80)),tengo:arr(b.tengo),quita:arr(b.quita),mas:arr(b.mas)}
};
const nuevo=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
// Cada build ocupa una o más notas de hasta 480 caracteres: cat:build-<id>-<revisión>-<parte>, con el texto «parte/total|…».
function leer(){
 const m=new Map();
 for(const [k,v] of Object.entries(notes)){
  if(!k.startsWith(PRE))continue;const q=/^([a-z0-9]+)-(\d+)-(\d+)$/.exec(k.slice(PRE.length)),t=/^(\d+)\/(\d+)\|/.exec(v);if(!q||!t)continue;
  const r=m.get(q[1])||m.set(q[1],new Map()).get(q[1]),n=+q[2];(r.get(n)||r.set(n,[]).get(n))[+q[3]]=v
 }
 const out=[];
 for(const [id,revs] of m)for(const [n,partes] of [...revs].sort((a,b)=>b[0]-a[0])){
  const total=+/^\d+\/(\d+)/.exec(partes.find(Boolean)||'')?.[1];if(!total||partes.filter(Boolean).length!==total)continue;
  try{const o=JSON.parse(partes.map(t=>t.slice(t.indexOf('|')+1)).join('')),b=limpio({id,tipo:{c:'carro',a:'arma',o:'outfit'}[o.t],base:o.b,nombre:o.n,piezas:o.p,tengo:o.g,quita:o.q,mas:o.m});if(b){b.id=id;b.rev=n;b.t=o.d||0;out.push(b)}break}catch{}
 }
 return out.sort((a,b)=>b.t-a.t).slice(0,MAX)
}
const llaves=id=>Object.keys(notes).filter(k=>k.startsWith(PRE+id+'-'));
function escribir(b,borrar=false){
 const antes=llaves(b.id),rev=Math.max(0,...antes.map(k=>+k.split('-').at(-2)||0))+1,ok=change(()=>{
  for(const k of antes)delete notes[k];if(borrar)return;
  const o={t:b.tipo[0],b:b.base,n:b.nombre,p:b.piezas,d:Math.floor(Date.now()/1000)};for(const [k,v] of [['g',b.tengo],['q',b.quita],['m',b.mas]])if(v?.length)o[k]=v;
  // Se corta por caracteres completos para no partir un emoji.
  const partes=[''];for(const c of JSON.stringify(o)){if(partes.at(-1).length+c.length>480)partes.push('');partes[partes.length-1]+=c}
  partes.forEach((t,i)=>notes[PRE+b.id+'-'+rev+'-'+i]=i+1+'/'+partes.length+'|'+t)
 });
 if(!ok)alert('No se pudo guardar. Este navegador no tiene espacio o lo bloquea.');return ok
}
function exportar(){
 const a=document.createElement('a');a.download='Leonida-builds.json';a.href=URL.createObjectURL(new Blob([JSON.stringify({app:'my-leonida-builds',v:1,builds:leer().map(({rev,t,...b})=>b)},null,1)],{type:'application/json'}));document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),1000)
}
async function importar(file){
 try{
  if(file.size>400000)throw 0;const o=JSON.parse(await file.text());if(o?.app!=='my-leonida-builds'||!Array.isArray(o.builds))throw 0;
  const v=o.builds.map(limpio).filter(Boolean),hay=leer().length;if(!v.length)throw 0;let n=0;
  for(const b of v){if(hay+n>=MAX)break;if(!escribir({...b,id:nuevo()}))break;n++}
  inicio();message(n===1?'1 build importado':n+' builds importados')
 }catch{alert('Este archivo no es una copia de builds válida. No se importó nada.')}
}

// ------------------------------------------------------------------ bases ---
const dinero7=n=>n===null?'Sin precio':pesos(n);
// a: 0 leído en el menú del juego · 1 es el precio más bajo · 2 orientativo, cambia según el carro.
const precio7=o=>o.p===null?o.pc?'Por confirmar':'Sin precio':o.h?pesos(o.p)+'–'+pesos(o.h):o.a===1?'desde '+pesos(o.p):o.a===2?'≈ '+pesos(o.p):pesos(o.p);
const color7=new Map();
const tono=n=>{if(!color7.size)for(const [k,c] of T.col)color7.set(k,'#'+c);return color7.get(n)};
// Una opción por su id. En pintura el id es «Color · Acabado», así no hay que crear miles de combinaciones.
const opcion=(s,id)=>{
 if(!id)return;if(!s.col)return s.ops.find(o=>o.id===id);
 const [c,a]=id.split(' · ');if(!tono(c))return;
 if(s.col==='tapiz'){const z=T.zonas.find(z=>z[0]===a);return z&&{id,n:id,p:z[1],h:0,a:0,t:[],tono:tono(c),pc:!T.tonos.includes(c)}}
 if(s.col==='rin')return T.acabRin.includes(a)?{id,n:id,p:175,h:400,a:2,t:[],tono:tono(c)}:undefined;
 const f=T.acab.find(x=>x[0]===a);return f&&{id,n:id,p:Math.abs(f[1]),h:0,a:f[1]<0?1:0,t:f[2],tono:tono(c)}
};
const esFutura=f=>opts.chapter!==0&&(f.capitulo!=null?f.capitulo>opts.chapter:opts.catUnknown==='mask');
const fichaRopa=i=>({id:i[7],tipo:i[7].split('-')[0]||'ropa',nombre:i[1],ubicaciones:[],capitulo:1,obtener:[],...(i[10]?{ver:[[i[10],'GTA6Help']]}:{})});
const unica=f=>/^Variante/.test(f.descripcion||'');
// Todo lo que necesita una pantalla, igual para los tres tipos.
const comunes7=new Map();
function base(b){
 if(propio7(b))return basePropia(b);
 if(b.tipo==='outfit'){const l=B.looks.find(l=>l.id===b.base);return l?{f:l,nombre:l.n,look:l,sec:[]}:null}
 const f=C.find(b.base);if(!f)return null;
 if(f.base7)return f.base7;
 if(b.tipo==='arma'){
  const p=dinero(f.precio),x=B.precioArma[f.id],sec=f.piezas?categorias(f).map(k=>({k,icono:icono(k),ops:grupos(f).get(k).map(t=>({id:t,n:nombrePieza(t),p:dinero(t),t:[]}))})):[];
  return f.base7={f,nombre:f.nombre,precio:p??x?.[0]??null,nota:p===null&&x?(x[1]>1?'Precio de varias guías de la comunidad.':'Precio de una sola fuente. Compruébalo en la tienda.'):B.mundo.includes(f.id)?'Las guías no le dan precio de tienda: se encuentra por el mapa.':'',sec}
 }
 const m=new Map(),pon=(c,o)=>{const q=carro7.find(q=>q[2].includes(c))||[c,'🔧',[c]];(m.get(q)||m.set(q,[]).get(q)).push(o)};
 // Vehículos especiales: solo las categorías que las fuentes documentan. Los demás aceptan el menú común.
 const solo=T.solo[f.id]?.map(i=>T.nk[i]),cabe=k=>!solo||solo.includes(k),pend=T.pend[f.id],nada=pend===4||!solo&&B.sinComun.includes(f.id)&&!T.libre.includes(f.id);
 for(const [c,n,p,t,ue,inv] of B.m[f.id]||[])pon(c,{id:n,n,p,t,ue:!!ue,inv:!!inv});
 if(!nada)for(const [c,n,p] of B.comun)if(cabe(carro7.find(q=>q[2].includes(c))?.[0])&&![...m].some(([q,v])=>q[2].includes(c)&&v.some(o=>o.n===n)))pon(c,{id:n,n,p,t:[],comun:true});
 const por=new Map([...m].map(([q,ops])=>[q[0],{k:q[0],icono:q[1],ops}])),de7=k=>por.get(k)||por.set(k,{k,icono:carro7.find(q=>q[0]===k)?.[1]||iconos7[k]||'🔧',ops:[]}).get(k);
 // Piezas propias del modelo. Si tu base ya trae el precio exacto en este carro, manda ese.
 const modelo=T.car[f.id],esp=T.esp[modelo],taller=menu7[2][2],soloUE=t=>t.length>0&&t.every(x=>x===3||x===8);
 let propias=(B.m[f.id]||[]).length;
 for(const i of T.mod[modelo]||[]){
  const [c,n,p=null,h=0]=T.pz[i],k=T.sec[c],s=de7(k);if(s.ops.some(o=>o.n===n))continue;
  const t=esp!==undefined&&taller.includes(k)?[esp]:[];s.ops.push({id:n,n,p,h,a:2,t,ue:soloUE(t)});propias++
 }
 // Lo que cualquier taller, o el de su estilo, vende para todos los carros.
 if(!nada){
  for(const [,k,a,gr] of T.uni){
   if(!cabe(k))continue;
   const s=de7(k),grupos=[];
   // Si el carro no trae piezas propias aquí, comparte la lista ya hecha: son las mismas opciones para todos.
   const libre7=!s.ops.length;if(libre7&&comunes7.has(k)){Object.assign(s,comunes7.get(k));continue}
   for(const [n,t,ops] of gr){
    const g=[];for(const [on,p=null,h=0] of ops){let o=s.ops.find(o=>o.n===on&&!o.g);if(o){o.g=n||'·';if(!o.t.length)o.t=t}else{o={id:s.ops.some(o=>o.id===on)?on+' · '+n:on,n:on,p,h,a:p===null?0:a,t,ue:soloUE(t),g:n||'·'};s.ops.push(o)}g.push(o)}
    if(gr.length>1&&k!=='Suspensión y ruedas')grupos.push({n,t,ops:g})
   }
   if(grupos.length){const sueltas=s.ops.filter(o=>!o.g);if(sueltas.length)grupos.unshift({n:'De este modelo',t:[],ops:sueltas});s.grupos=grupos}
   if(libre7)comunes7.set(k,s.grupos?{ops:s.ops,grupos:s.grupos}:{ops:s.ops});
  }
  if(cabe('Pintura'))de7('Pintura').col='carro';if(cabe('Color de los rines'))de7('Color de los rines').col='rin';if(!solo)de7('Color de la tapicería').col='tapiz';
  // Opciones confirmadas después para un vehículo concreto (qa/pendientes.py).
  for(const [k,v] of Object.entries(T.extra?.[f.id]||{}))for(const [n,p=null,h=0] of v){const s=de7(k);if(!s.ops.some(o=>o.n===n))s.ops=[...s.ops,{id:n,n,p,h,a:h?2:0,t:[]}]}
  // Categorías documentadas para este vehículo de las que nadie ha publicado las opciones.
  for(const i of [...(T.solo[f.id]||[]),...(T.mas[f.id]||[])]){const s=de7(T.nk[i]);if(!s.ops.length&&!s.col)s.ops.push({id:T.otra,n:T.otra,p:null,h:0,a:0,t:[]})}
 }
 for(const s of por.values())for(const o of s.ops)if(o.n===T.otra||T.pc[s.k]?.includes(o.id))o.pc=true;
 const sec=menu7.flatMap(([pest,,ks])=>ks.flatMap(k=>{const s=por.get(k);return s?[Object.assign(s,{pest})]:[]}));
 return f.base7={f,nombre:f.nombre,precio:dinero(f.precio),sec,propias,esp,aviso:pend===undefined?'':T.notas[pend]}
}

// ---------------------------------------------------------- estadísticas ---
// Los nombres van como en el juego y sin traducir. «est» marca lo que no se ha leído en el menú con esa pieza puesta.
const decimo=n=>Math.round(n*10)/10,limite=n=>decimo(Math.max(0,Math.min(10,n))),reglas7=new Map(),regla7=(r,k,n)=>{if(r[0]!==k)return false;let x=reglas7.get(r[1]);if(!x)reglas7.set(r[1],x=new RegExp(r[1],'i'));return x.test(n)};
// Efecto de una pieza sobre cada barra: {v:[…], est} o null si ninguna fuente lo da.
function efecto(b,k,o){
 if(b.tipo==='arma'){const e=S.e[S.p[b.base]?.[o.id]];return e?{v:[0,e[0],e[1],e[2]],est:!!e[3]}:null}
 if(!conBarras7.has(k))return null;
 const m=S.med[b.base]?.find(r=>regla7(r,k,o.n));if(m)return {v:[...m[2],0],est:false};
 const i=S.g.findIndex(r=>regla7(r,k,o.n));return i<0?null:{v:[...S.g[i][2],0],est:!S.todo[b.base]?.includes(i)}
}
const conBarras7=new Set(['Motor','Inducción','Transmisión','Nitro','Escape','Toma de aire','Alerón','Neumáticos','Suspensión y ruedas','Kit completo']);
function estadisticas(b){
 if(!S||b.tipo==='outfit')return null;const q=base(b),x=S.x[b.base],a=(b.tipo==='arma'?S.a[b.base]:S.c[b.base]||x);if(!a)return null;
 const nombres=S[b.tipo],d=nombres.map(()=>0),sin=[],dentro=choca(b);let est=false,n=0;
 for(const s of q.sec){
  const o=opcion(s,b.piezas[s.k]);if(!o||dentro.includes(s.k))continue;const e=efecto(b,s.k,o);
  if(!e){if(b.tipo==='arma'||conBarras7.has(s.k))sin.push(o.n);continue}
  if(e.v.some(Boolean)){n++;e.v.forEach((v,i)=>d[i]+=v);if(e.est)est=true}
 }
 // Medido en el juego: el motor al máximo con inducción y la mejor transmisión rinde más que la suma de las partes.
 const p=b.piezas;if(b.tipo==='carro'&&!p['Kit completo']&&/Stage 4/.test(p.Motor)&&p['Inducción']&&/Level 3/.test(p['Transmisión'])){d[0]+=2;est=true}
 return {filas:nombres.map((k,i)=>({k,base:a[i],final:limite(a[i]+d[i]),d:decimo(limite(a[i]+d[i])-a[i])})),est:est||n>1,modelo:!!x&&b.tipo==='carro'&&!S.c[b.base],sin,puntos:b.tipo==='carro'?[a[5],a[6]]:null,aprox:b.tipo==='carro'&&(!!x||!!S.r?.includes(b.base)),choque:!!S.ch?.[b.base],n}
}
function panelStats(b){
 const s=el('section','','stats7'),e=estadisticas(b),h=el('h3','Estadísticas');s.append(h);s.setAttribute('aria-label','Estadísticas');
 if(!e){s.append(el('p',S?.nb?.includes(b.base)?'Esta arma no tiene barras de estadísticas en el juego.':b.tipo==='arma'&&!base(b).sec.length?'El juego no publica barras para esta arma en ninguna fuente. Por confirmar.':'Estadísticas por confirmar: ninguna fuente las publica todavía.'));return s}
 for(const f of e.filas){
  const x=el('div','','fila7'),n=el('b',f.k),v=el('span',f.final.toFixed(1)),b=el('div','','barra77'),i=el('i','');n.translate=false;v.translate=false;
  if(f.d)v.append(el('em',(f.d>0?'+':'−')+Math.abs(f.d).toFixed(1),f.d>0?'sube7':'baja7'));
  i.style.width=Math.min(f.base,f.final)*10+'%';b.append(i);if(f.d){const c=el('i','',f.d>0?'mas7':'menos7');c.style.left=Math.min(f.base,f.final)*10+'%';c.style.width=Math.abs(f.d)*10+'%';b.append(c)}
  b.setAttribute('role','img');b.setAttribute('aria-label',f.k+' '+f.final.toFixed(1)+' / 10');x.append(n,v,b);s.append(x)
 }
 if(e.choque)s.append(el('p','≈ Dos fuentes dan barras de fábrica un poco distintas. Por confirmar.'));
 else if(e.modelo)s.append(el('p','≈ Las barras de fábrica son las del mismo modelo sin esta versión. Por confirmar.'));
 if(e.est)s.append(el('p','≈ Estimado: el efecto de alguna pieza, o de llevarlas juntas, no está comprobado en el juego.'));
 else if(e.n)s.append(el('p','✓ Leído en el juego con esta pieza.'));
 if(e.sin.length){const p=el('p','Sin efecto publicado: '),u=el('span',e.sin.join(', '));u.translate=false;p.append(u);s.append(p)}
 if(e.puntos?.[0]){const p=el('p',''),u=el('b',(e.aprox?'≈ ':'')+'RATING '+e.puntos[0]+' / '+e.puntos[1]);u.translate=false;p.append(u,el('span',e.aprox?' · de fábrica, calculado con sus barras':' · de fábrica'));s.append(p)}
 return s
}
// Lo que cambia cada opción, en una línea y con los nombres del juego.
const cambio7=(b,k,o)=>{const e=efecto(b,k,o);if(!e||!e.v.some(Boolean))return '';return (e.est?'≈ ':'')+e.v.flatMap((v,i)=>v?[(v>0?'+':'−')+Math.abs(v).toFixed(1)+' '+S[b.tipo][i]]:[]).join(' · ')};

// ------------------------------------------------------- outfits propios ---
// Se guardan como un build más: base «mi-outfit-jason» o «mi-outfit-lucia» y, en cada ranura, «ficha#color».
const PROPIO='mi-outfit-',propio7=b=>b.tipo==='outfit'&&/^mi-outfit-(jason|lucia)$/.test(b.base),dueno7=b=>b.base===PROPIO+'lucia'?'Lucia':'Jason';
const ranuras7=[['cabeza','Cabeza','🧢',['Cabeza']],['lentes','Lentes','🕶️',['Lentes']],['mascara','Máscara','🎭',['Máscara']],['chaqueta','Chaqueta','🧥',['Chaqueta']],['arriba','Parte superior','👕',['Parte superior']],['abajo','Pantalón, falda o short','👖',['Pantalón o falda','Pantalón corto']],['entero','Una pieza o traje de baño','👗',['Una pieza','Baño']],['conjunto','Conjunto completo','🤵',['Conjunto']],['calzado','Calzado','👟',['Calzado']],['reloj','Reloj','⌚',['Reloj']],['joya','Joyería','📿',['Joyería']],['joya2','Otra joya','💍',['Joyería']],['extra','Accesorio','🎒',['Accesorio','Equipo']]];
const plano7=s=>textKey(s).replace(/[^a-z0-9]/g,'');let tiendas7=null;
// Tienda por su nombre: usa la que Build ya conoce o la crea con los puntos del mapa que se llaman igual.
function tienda7(n){
 if(!tiendas7){tiendas7=new Map(B.s.map((t,i)=>[plano7(t[0]),i]))}
 const k=plano7(n);if(!tiendas7.has(k)){const pts=locations.filter(p=>p.title&&!p.suppressed&&(plano7(p.title)===k||plano7(p.title.split(' - ')[0])===k)).map(p=>[p.x,p.y,p.id]);tiendas7.set(k,B.s.push([n,pts])-1)}
 return tiendas7.get(k)
}
const prendaDe=t=>{const i=t.indexOf('#'),f=C.find(t.slice(0,i)),n=f?.var?.findIndex(v=>v[0]===t.slice(i+1));return f&&n>=0?{f,v:C.variante7(f,n)}:null};
function basePropia(b){
 const quien=dueno7(b),i=[],pagados=new Set();
 for(const [k] of ranuras7){
  const x=b.piezas[k]&&prendaDe(b.piezas[k]);if(!x)continue;const {f,v}=x;let p=quien==='Jason'&&v.jason?v.jason:v.precio,nota='',tiendas=v.tiendas;
  // Un conjunto se paga una sola vez aunque aporte varias prendas.
  const c=/^(.*) · \$([\d,]+)$/.exec(v.conjunto||'');
  if(p===null&&c){if(pagados.has(v.conjunto)){p=0;nota='Incluido en el conjunto que ya cuentas'}else{p=+c[2].replaceAll(',','');pagados.add(v.conjunto);nota='Precio del conjunto completo'}if(!tiendas.length){const q=plano7(c[1]),t=nombresTienda7().find(t=>q.startsWith(plano7(t)));if(t)tiendas=[t]}}
  else if(v.conjunto==='1')nota='Solo se vende con el conjunto completo';
  else if(v.como)nota=v.como;
  const venta=tiendas.length||!v.como||/por confirmar/i.test(v.como);
  const o=[['Lentes','Joyería','Reloj','Máscara','Accesorio','Equipo'].includes(f.clase)?'accesorio':'prenda',f.nombre,v.nombre,p,tiendas.map(tienda7),[],venta?0:1,f.id,f.clase,'',v.foto,''];o.k='r-'+k;o.nota=nota;o.pc=!venta?false:!tiendas.length;i.push(o)
 }
 const l={id:b.base,n:'Mi outfit',p:quien,tipo:'outfit',i};return {f:l,nombre:l.n,look:l,sec:[],propio:quien}
}
let nombresT7=null;const nombresTienda7=()=>nombresT7||=[...new Set([...B.s.map(t=>t[0]),'Aline\'s Thrift',...(C.rows('C')||[]).flatMap(f=>(f.tienda||'').split(' · '))])].filter(t=>t.length>2).sort((a,b)=>b.length-a.length);
const llaveLook=(i,n)=>i.k||i[0][0]+n;
// Líneas del resumen. «falta» es lo que aún hay que pagar; un precio desconocido nunca cuenta como cero.
function cuenta(b){
 const q=base(b),L=[],tengo=new Set(b.tengo);if(!q)return {L,total:0,falta:0,sin:0};
 if(q.look)q.look.i.forEach((i,n)=>{const k=llaveLook(i,n),extra=!['prenda','accesorio'].includes(i[0]);if(extra?b.mas.includes(k):!b.quita.includes(k))L.push({k,cat:zonas7.find(z=>z[2](i))[0],n:i[1],sub:i[2],p:i[3],t:i[4],otras:i[5],des:i[6],rango:i[9],nota:i.nota,pc:i.pc,i,tengo:tengo.has(k)})});
 else{
  L.push({k:'base',cat:b.tipo==='carro'?'Registro en el juego':'Arma',n:q.nombre,p:q.precio,base:true,tengo:tengo.has('base')});
  for(const s of q.sec){const o=opcion(s,b.piezas[s.k]);if(o)L.push({k:s.k,cat:s.k,n:o.n,p:o.p,h:o.h,a:o.a,tono:o.tono,t:o.t,ue:o.ue,comun:o.comun,pc:o.pc,tengo:tengo.has(s.k)})}
 }
 return {L,total:L.reduce((n,x)=>n+(x.p||0),0),falta:L.reduce((n,x)=>n+(x.tengo?0:x.p||0),0),aprox:L.some(x=>x.a||x.h),aproxFalta:L.some(x=>!x.tengo&&(x.a||x.h)),sin:L.filter(x=>x.p===null).length}
}
const suma=c=>(c.aprox?'≈ ':'')+pesos(c.total)+(c.sin?' +':'');
// Un kit cambia varias piezas de golpe: lo que se sabe de cada nivel, según las guías que lo desarmaron.
const enKit={Elite:['Motor','Inducción','Transmisión','Suspensión y ruedas','Neumáticos','Alerón','Escape'],Advanced:['Motor'],Standard:['Diseño','Tapicería']};
const kit=b=>b.tipo==='carro'&&b.piezas['Kit completo']||'',choca=b=>{const n=/ - (Elite|Advanced|Standard)$/.exec(kit(b))?.[1];return n?enKit[n].filter(k=>b.piezas[k]):[]};

// --------------------------------------------------------------- pantallas ---
// Prenda con la foto de su color. Si esa no existe, queda la conocida del mismo modelo.
function ponerRopa(m,i,clase){
 if(!i[10])return;const g=new Image();g.alt='';g.loading='lazy';g.decoding='async';g.referrerPolicy='no-referrer';g.onload=()=>m.classList.add(clase);
 g.onerror=()=>{if(i[11]&&g.src!==i[11])g.src=i[11];else g.remove()};g.src=i[10];m.append(g)
}
function miniRopa(i){const m=el('i','','mini7'),z=zonas7.find(z=>z[2](i));m.setAttribute('aria-hidden','true');m.append(el('span',/^(calzado)/.test(i[7])?'👟':/^gorra/.test(i[7])?'🧢':/^lentes/.test(i[7])?'🕶️':z[1]));ponerRopa(m,i,'pieza');return m}
function poner(m,f){const q=C.fotos(f)[0];if(!q)return null;const g=new Image();g.alt=f.nombre;g.loading='lazy';g.decoding='async';g.referrerPolicy='no-referrer';g.onload=()=>m.classList.add('pieza');g.onerror=()=>g.remove();g.src=q[0];m.append(g);return q}
function foto(tipo,f,clase=''){
 if(tipo==='outfit'){
  const m=el('div','','look7 '+clase),v=f.i.filter(i=>i[10]&&['prenda','accesorio'].includes(i[0])).sort((a,b)=>(a[0]==='accesorio')-(b[0]==='accesorio')).slice(0,4);
  for(const i of v){const x=el('div','','media67 t-ropa');x.append(el('i','👕'));ponerRopa(x,i,'pieza');m.append(x)}if(!v.length)m.append(el('i','👕'));m.dataset.n=v.length;return m
 }
 const m=el('div','','media67 t-'+tipo+' '+clase),i=el('i',tipos7[tipo][1]);i.setAttribute('aria-hidden','true');m.append(i);const q=poner(m,f);
 if(/hero/.test(clase)){const p=el('small','');if(q)C.firmar(p,q[0],q[1]);else p.textContent='Sin foto publicada';m.append(p)}
 return m
}
const nombre7=(b,q)=>b.nombre||(q.look?q.look.n+' · '+q.look.p:q.nombre);
const subtitulo=(b,q,c)=>[tipos7[b.tipo][0],b.nombre?(q.look?q.look.n:q.nombre):'',suma(c)].filter(Boolean).join(' · ');
const creditos=rows=>{const p=el('p','','credit66 fotos7');p.lang='en';C.creditoFotos(p,rows.filter(Boolean));return p};
const enlaces7=(p,t,v)=>{p.append(t);v.forEach(([n,u],i)=>{const a=el('a',n);a.href=u;a.target='_blank';a.rel='noopener';p.append(i?' · ':'',a)})};
const fuentesStats7=arma=>{const p=el('p','','credit66');p.lang='en';p.translate=false;enlaces7(p,'Stats: ',arma?[['allthings.how','https://allthings.how/gta-6-weapon-attachments-mods/'],['GAMES.GG','https://games.gg/grand-theft-auto-vi/guides/gta-6-weapon-stats-explained/']]:[['allthings.how','https://allthings.how/gta-6-car-comparison-tool/'],['Dexerto','https://www.dexerto.com/wikis/gta-6/best-vehicles/'],['GTA 6 Bible','https://gta6bible.com/vehicles/'],['GTA6Info','https://gta6info.com/pages/gta-6-car-stats.html']]);return p};
const fuentes7=()=>{const p=el('p','','credit66');p.lang='en';p.translate=false;p.append('Parts: ');[['Real Garages VI','https://github.com/korpsicle/real-garages-vi'],['Kerosene','https://github.com/ACDevkit/Kerosene'],['Data: GTA Town','https://gtatown.com/shops/mod-shops'],['vice-city.app','https://vice-city.app/vehicles'],['GTA6 Pocket','https://gta6pocket.com/en/mod-shops/'],['RankedBoost','https://rankedboost.com/gta/car-customization/'],['Leonida Racing','https://leonidaracing.com/guide/mod-shops/'],['allthings.how','https://allthings.how/gta-6-mod-shop-locations/']].forEach(([n,u],i)=>{const a=el('a',n);a.href=u;a.target='_blank';a.rel='noopener';p.append(i===2?' · Prices: ':i?' · ':'',a)});return p};
// Vuelve a una pantalla y al mismo punto de la página.
const regreso=(fn,y=document.querySelector('#catalogo65').scrollTop)=>()=>Promise.resolve(fn()).then(()=>{document.querySelector('#catalogo65').scrollTop=y});

async function inicio(tipo,vista){
 if(Object.hasOwn(tipos7,tipo||''))lista7.tipo=tipo;if(vista)lista7.outfit.v=vista;
 const d=C.pagina('Build'),turno=d.firstChild;tipo=lista7.tipo;
 const tabs=el('div','','qualityOptions62');tabs.setAttribute('role','group');tabs.setAttribute('aria-label','Qué quieres armar');
 for(const [k,[n,i]] of Object.entries(tipos7)){const b=btn(i+' '+n,()=>{lista7[lista7.tipo].y=d.scrollTop;inicio(k)},tabs,'');b.dataset.tipo=k;b.setAttribute('aria-pressed',k===tipo)}
 d.append(tabs);const espera=el('p','Cargando…');espera.setAttribute('role','status');d.append(espera);
 try{await Promise.all([cargar(),C.load('A'),C.load('B'),leer().some(propio7)?C.load('C'):0])}catch{if(d.firstChild===turno){espera.textContent=navigator.onLine?'No se pudo cargar. Revisa la conexión.':'Build aún no está guardado en el dispositivo. Ábrelo una vez con conexión.';btn('Reintentar',()=>inicio(),d,'primary wide5')}return}
 if(d.firstChild!==turno)return;espera.remove();
 guardados(d);const v=lista7[tipo];
 if(tipo==='outfit'&&pestanasOutfit(d,v))return;
 const rows=tipo==='outfit'?B.looks:tipo==='arma'?C.rows('B').filter(f=>f.id.startsWith('arma-base')):C.rows('A').filter(f=>f.tipo==='carro');
 const fuera=rows.filter(esFutura).length,todas=rows.filter(f=>!esFutura(f)),con=f=>tipo==='outfit'||(tipo==='arma'?!!f.piezas:!!(B.m[f.id]||T.mod[T.car[f.id]]?.length));
 todas.sort((a,b)=>con(b)-con(a)||(a.nombre||a.n).localeCompare(b.nombre||b.n,'es'));
 d.append(el('h3',{carro:'Elige un carro',arma:'Elige un arma',outfit:'Elige un look'}[tipo]+' · '+todas.length));
 if(tipo==='carro')d.append(el('p','Elige uno y ármalo con el mismo menú del taller: kits, estética, carrocería, rendimiento, ruedas e interior.'));
 if(tipo==='outfit')d.append(el('p','Looks completos, prenda por prenda, con su color, su precio y su tienda.'));
 const busca=el('input','');busca.type='search';busca.value=v.q;busca.placeholder={carro:'Buscar un carro',arma:'Buscar un arma',outfit:'Buscar una prenda, color o tienda'}[tipo];busca.setAttribute('aria-label',busca.placeholder);d.append(busca);
 const chips=el('div','','qualityOptions62 filtros7');chips.setAttribute('role','group');chips.setAttribute('aria-label','Filtros');d.append(chips);
 for(const [k,n] of tipo==='outfit'?[['todos','Todos'],['Jason','Jason'],['Lucia','Lucia']]:[['todos','Todos'],['piezas','Con piezas'],['fav','★']]){const b=btn(n,()=>{v.f=k;v.n=40;pintar()},chips,'');b.dataset.k=k;if(k==='fav')b.setAttribute('aria-label','Favoritos')}
 if(tipo!=='outfit'){const clases=[...new Set(todas.map(f=>f.clase).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'es')),s=el('select','');s.setAttribute('aria-label','Clase');s.add(new Option('Todas las clases',''));for(const c of clases)s.add(new Option(c,c));s.value=v.c;s.onchange=()=>{v.c=s.value;v.n=40;pintar()};d.append(s)}
 const info=el('p','');info.setAttribute('role','status');const box=el('div','','list65 cards66 build7'),pie=el('div','');d.append(info,box,pie);
 const texto=f=>f.busca7||=textKey(tipo==='outfit'?[f.n,f.p,...f.i.flatMap(i=>[i[1],i[2],...i[4].map(t=>B.s[t][0])])].join(' '):[f.nombre,f.marca,f.clase].join(' '));
 function pintar(){
  const w=textKey(busca.value.trim()).split(/\s+/),x=todas.filter(f=>(v.f==='todos'||(v.f==='piezas'?con(f):v.f==='fav'?favorites.has('cat:'+f.id):f.p===v.f))&&(!v.c||f.clase===v.c)&&w.every(q=>texto(f).includes(q)));
  for(const b of chips.children)b.setAttribute('aria-pressed',b.dataset.k===v.f);
  info.textContent=(x.length?x.length+' resultados':'Sin resultados con estos filtros.')+(fuera?' · '+fuera+' más de capítulos posteriores':'');box.replaceChildren();pie.replaceChildren();let k=0;
  const mas=()=>{
   for(;k<Math.min(v.n,x.length);k++){
    const f=x[k],b=btn('',()=>{v.y=d.scrollTop;actual=vacio(tipo,f.id);editar(volverLista)},box),t=el('span','','text67'),n=el('span',tipo==='outfit'?f.n+' · '+f.p:f.nombre);n.translate=tipo==='outfit';
    let s;if(tipo==='outfit'){const c=cuenta(vacio(tipo,f.id));s=c.L.length+' piezas · '+suma(c)}
    else{const q=base({tipo,base:f.id}),z=tipo==='arma'?q.sec.reduce((n,s)=>n+s.ops.length,0):q.propias;s=(q.precio===null?'Precio desconocido':pesos(q.precio))+' · '+(z===1?'1 pieza':z?z+' piezas':tipo==='arma'?'sin piezas documentadas':q.sec.length?'mejoras comunes':'piezas pendientes')}
    t.append(n,el('small',s));b.append(foto(tipo,f),t)
   }
   pie.replaceChildren();if(k<x.length)btn('Ver más · '+(x.length-k),()=>{v.n+=40;mas()},pie,'wide5');const c=creditos(tipo==='outfit'?x.slice(0,k).flatMap(l=>l.i.filter(i=>i[7]).map(fichaRopa)):x.slice(0,k));pie.append(c)
  };mas()
 }
 let espera7;busca.oninput=()=>{clearTimeout(espera7);espera7=setTimeout(()=>{v.q=busca.value;v.n=40;pintar()},120)};pintar();
 d.scrollTop=v.y;v.y=0
}
const volverLista=()=>inicio();
const vacio=(tipo,id)=>({id:'',tipo,base:id,nombre:'',piezas:{},tengo:[],quita:[],mas:[]});
const copia=b=>({...b,piezas:{...b.piezas},tengo:[...b.tengo],quita:[...b.quita],mas:[...b.mas]});
function guardados(d){
 const v=leer().filter(b=>base(b));
 const s=el('details','','family6 mios7'),h=el('summary','💾 Mis builds · '+v.length);s.append(h);s.open=v.length>0;d.append(s);
 if(!v.length)s.append(el('p','Todavía no has guardado ninguno. Se guardan con tu progreso y, si inicias sesión, van a tu cuenta.'));
 const box=el('div','','list65');s.append(box);
 for(const b of v){const q=base(b),x=btn('',()=>{lista7[lista7.tipo].y=d.scrollTop;actual=validar(copia(b));resumen(volverLista)},box),n=el('span',nombre7(b,q));n.translate=!b.nombre&&!!q.look;x.append(q.look?miniRopa(q.look.i.find(i=>i[10])||q.look.i[0]||['prenda','','',null,[],[],0,'']):C.mini(q.f),n,el('small',subtitulo(b,q,cuenta(b))))}
 const r=el('div','','row');s.append(r);if(v.length)btn('Exportar',exportar,r,'');
 const f=el('input','');f.type='file';f.accept='application/json,.json';f.hidden=true;f.id='importa-build7';f.onchange=()=>{if(f.files[0])importar(f.files[0]);f.value=''};r.append(f);btn('Importar',()=>f.click(),r,'')
}
// Si los datos cambian, no se arrastra una pieza que ya no existe.
function validar(b){const q=base(b);if(q&&!q.look)for(const k of Object.keys(b.piezas))if(!q.sec.some(s=>s.k===k&&opcion(s,b.piezas[k])))delete b.piezas[k];return b}

// Barra fija con el total, siempre a la vista mientras se eligen piezas.
function editar(atras){
 const b=actual,q=base(b),d=C.pagina(q.look?q.look.n+' · '+q.look.p:q.nombre,atras);d.append(foto(b.tipo,q.f,'hero'));let barras=null;if(!q.look){barras=panelStats(b);d.append(barras)}const abiertas=b.abiertas||=new Set();
 const barra=el('div','','barra7'),total=el('div',''),cifra=el('strong',''),detalle=el('small','');total.append(cifra,detalle);total.setAttribute('aria-live','polite');
 const pintar=()=>{const c=cuenta(b),n=c.L.length-(q.look?0:1);cifra.textContent=suma(c);detalle.textContent=(n===1?'1 pieza':n+' piezas')+(c.sin?' · '+c.sin+' sin precio':'');if(barras){const n=panelStats(b);barras.replaceWith(n);barras=n}};
 if(q.propio)editorPropio(b,d,atras);
 else if(q.look){
  d.append(el('p','Marca lo que quieres llevar. El pelo, el maquillaje y los tatuajes son opcionales.'));
  for(const [n,i,es] of zonas7){
   const v=q.look.i.map((x,k)=>[x,llaveLook(x,k)]).filter(([x])=>es(x));if(!v.length)continue;const extra=n==='Tatuajes'||/^Pelo/.test(n);
   d.append(el('h3',i+' '+n));const g=el('div','','prendas7');d.append(g);
   for(const [x,k] of v){
    const l=el('label',''),c=el('input','');c.type='checkbox';c.checked=extra?b.mas.includes(k):!b.quita.includes(k);
    c.onchange=()=>{const s=new Set(extra?b.mas:b.quita);if(c.checked===extra)s.add(k);else s.delete(k);b[extra?'mas':'quita']=[...s];pintar()};
    const t=el('span',''),nn=el('b',x[1]);nn.translate=false;t.append(nn);const sub=el('small','');if(x[2]){const cc=el('span',x[2]);cc.translate=false;sub.append(cc)}
    const w=x[4].length?x[4].slice(0,2).map(t=>B.s[t][0]).join(', ')+(x[4].length>2?' +'+(x[4].length-2):''):'';if(w){const ww=el('span',(x[2]?' · ':'')+w);ww.translate=false;sub.append(ww)}t.append(sub);
    if(x[6])t.append(el('small','🔓 Desbloqueo especial'));if(x[3]===null&&x[9])t.append(el('small','Según el color: '+x[9]));
    l.append(c,miniRopa(x),t,el('em',dinero7(x[3])));g.append(l)
   }
  }
 }else{
  const intro=el('p','');intro.append(el('b',b.tipo==='carro'?'Registro en el juego: ':'Arma: '),q.precio===null?'Precio desconocido':pesos(q.precio));d.append(intro);if(q.nota)d.append(el('p',q.nota));
  if(b.tipo==='carro'){
   d.append(el('p',q.sec.length?'«Desde» sube con el tamaño o el estilo. «≈» y los rangos cambian según el carro.':'Todavía no hay piezas documentadas para este vehículo. Puedes guardarlo y ver los talleres.'));if(q.aviso){const p=el('p','','aviso7');p.append(el('b','Por confirmar'),el('br',''),el('span',q.aviso));d.append(p)}
   if(q.esp!==undefined){const p=el('p','Su taller especialista, con toda su carrocería: '),t=el('b',B.s[q.esp][0]);t.translate=false;p.append(t);d.append(p)}
   if(unica(q.f))d.append(el('p','⚠ Es una versión única. Un kit completo o cambiarle el diseño borra sus piezas de fábrica para siempre.','miss65'))
  }else d.append(el('p',q.sec.length?'Toca una categoría y elige una pieza. Lo que no cambies se queda de fábrica, sin costo.':'Las fuentes no documentan piezas para esta arma.'));
  const caja=el('div','','taller7'),pests=b.tipo==='carro'?menu7.filter(([p])=>q.sec.some(s=>s.pest===p)):[];
  if(pests.length>1){
   const t=el('div','','pest7');t.setAttribute('role','tablist');t.setAttribute('aria-label','Secciones del taller');d.append(t);if(!pests.some(([p])=>p===b.pest))b.pest=pests[0][0];
   const botones=pests.map(([p,i])=>{const x=btn('',()=>{b.pest=p;const y=caja.offsetTop-t.offsetHeight+6;pestana();if(d.scrollTop>y)d.scrollTop=y},t,'');x.setAttribute('role','tab');x.dataset.p=p;const n=el('i',i);n.setAttribute('aria-hidden','true');x.append(n,el('span',p),el('em',''));return x});
   var contar=()=>{for(const x of botones){const n=q.sec.filter(s=>s.pest===x.dataset.p&&b.piezas[s.k]).length;x.lastChild.textContent=n||'';x.setAttribute('aria-selected',x.dataset.p===b.pest)}};
   t.onkeydown=e=>{const i=botones.indexOf(document.activeElement),k=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(i>=0&&k){e.preventDefault();const x=botones[(i+k+botones.length)%botones.length];x.click();x.focus()}}
  }else var contar=()=>{};
  d.append(caja);
  const pestana=()=>{caja.replaceChildren();contar();q.sec.forEach((s,n)=>{if(pests.length<2||s.pest===b.pest)categoria(s,n)});d.querySelector('.pest7 [aria-selected=true]')?.scrollIntoView({block:'nearest',inline:'center'})};
  const categoria=(s,n)=>{
   const x=el('details','','family6 pieza7'),h=el('summary',''),elegido=el('small','');h.append(el('i',s.icono),el('span',s.k),elegido);h.firstChild.setAttribute('aria-hidden','true');x.append(h);x.open=abiertas.has(s.k);
   const ver=()=>{const o=opcion(s,b.piezas[s.k]);elegido.textContent=o?o.n+(o.p===null?'':' · '+pesos(o.p)):'De fábrica';elegido.translate=!o;if(o?.tono){const c=el('i','','tono7');c.style.background=o.tono;elegido.prepend(c)}x.classList.toggle('puesta7',!!o)};
   const elegir=o=>{if(o)b.piezas[s.k]=o.id;else delete b.piezas[s.k];b.tengo=b.tengo.filter(k=>k!==s.k);ver();contar();pintar();aviso()};
   // Las opciones se crean al abrir la categoría: un arma puede tener más de cincuenta.
   const llenar=()=>{
    if(x.children.length>1)return;if(s.col){pintura(x,s,b,elegir);return}
    const g=el('div','');g.setAttribute('role','radiogroup');g.setAttribute('aria-label',s.k);
    let grupo=s.grupos?.find(z=>z.ops.some(o=>o.id===b.piezas[s.k]))||s.grupos?.[0],busca=null;
    const donde=el('p','','donde7');
    if(s.grupos){
     const t=el('div','','qualityOptions62 grupos7');t.setAttribute('role','group');t.setAttribute('aria-label','Estilos');x.append(t);
     for(const z of s.grupos){const q=btn(z.n,()=>{grupo=z;if(busca)busca.value='';for(const y of t.children)y.setAttribute('aria-pressed',y===q);listar()},t,'');q.setAttribute('aria-pressed',z===grupo)}
     if(s.ops.length>60){busca=el('input','');busca.type='search';busca.placeholder='Buscar por nombre';busca.setAttribute('aria-label',busca.placeholder+': '+s.k);busca.oninput=()=>listar();x.append(busca)}
     x.append(donde)
    }
    x.append(g);
    const listar=()=>{
    g.replaceChildren();const w=textKey(busca?.value.trim()||''),v=w?s.ops.filter(o=>textKey(o.n).includes(w)):grupo?grupo.ops:s.ops;
    if(s.grupos){donde.replaceChildren();if(!w&&grupo.t.length){const u=el('span',grupo.t.map(t=>B.s[t][0]).join(', '));u.translate=false;donde.append(el('span',grupo.t.length===1?'Exclusivo de ':'Solo en '),u);if(grupo.t.every(t=>t===3||t===8))donde.append(el('span',' · ◆ Edición Ultimate'))}else if(w)donde.textContent=v.length?v.length+' resultados':'Sin resultados con estos filtros.'}
    for(const o of [null,...v]){
     const l=el('label',''),r=el('input','');r.type='radio';r.name='pieza7-'+n;r.checked=(b.piezas[s.k]||'')===(o?.id||'');
     r.onchange=()=>elegir(o);
     const t=el('span',o?o.n:'De fábrica');if(o)t.translate=false;const w=el('span','');w.append(t);if(o?.comun&&q.propias)w.append(el('small','Común a todos los carros'));if(o?.t.length&&(!s.grupos||busca?.value)&&b.tipo==='carro'&&!(o.t.length===1&&o.t[0]===q.esp)){const u=el('small',(o.t.length>2?o.t.slice(0,2).map(t=>B.s[t][0]).join(', ')+' +'+(o.t.length-2):o.t.map(t=>B.s[t][0]).join(', ')));u.translate=false;w.append(u)}if(o?.ue)w.append(el('small','◆ Solo edición Ultimate'));if(o){const z=cambio7(b,s.k,o);if(z){const u=el('small',z,'cambio7');u.translate=false;w.append(u)}if(o.pc)w.append(el('small',o.n===T.otra?'Por confirmar: existe, pero nadie publicó cuáles son':'Por confirmar','pend7'))}
     l.append(r,w,el('b',o?precio7(o):'$0'));g.append(l)
    }};listar()
   };
   x.ontoggle=()=>{if(x.open){abiertas.add(s.k);llenar()}else abiertas.delete(s.k)};if(x.open)llenar();ver();caja.append(x)
  };pestana();
  d.append(el('p','Las piezas sueltas todavía no tienen foto.'))
 }
 const nota=el('div','');nota.setAttribute('role','status');d.append(nota);
 const aviso=()=>{nota.replaceChildren();if(choca(b).length)avisoKit(nota,b,()=>{const y=d.scrollTop;editar(atras);d.scrollTop=y})};aviso();
 d.append(creditos(q.look?q.look.i.filter(i=>i[7]).map(fichaRopa):[q.f]));if(b.tipo==='carro')d.append(fuentes7());if(!q.look)d.append(fuentesStats7(b.tipo==='arma'));
 barra.append(total);btn('Ver resumen',()=>resumen(regreso(()=>editar(atras)),atras),barra,'primary');d.append(barra);pintar()
}
// Pintura y color de rines: acabado, familia y muestra de cada color, como en el taller.
function pintura(x,s,b,elegir){
 const rin=s.col==='rin',tapiz=s.col==='tapiz',[c0,a0]=(b.piezas[s.k]||'').split(' · '),acabados=rin?T.acabRin.map(n=>[n]):tapiz?T.zonas:T.acab;let ac=a0||acabados[0][0],color=c0||'';
 let fam=Math.max(0,T.fam.findIndex(([,v])=>v.some(i=>T.col[i][0]===color)));
 const nombres={'Whites & Creams':'Blancos y cremas','Grays':'Grises','Blacks':'Negros','Reds':'Rojos','Pinks':'Rosas','Oranges & Coppers':'Naranjas y cobres','Browns & Tans':'Marrones','Yellows & Golds':'Amarillos y dorados','Greens':'Verdes','Teals':'Turquesas','Blues':'Azules','Purples':'Morados'};
 const l=el('label',tapiz?'Zona':'Acabado'),sel=el('select','');sel.id='acabado7-'+s.col;l.htmlFor=sel.id;sel.translate=false;for(const f of acabados)sel.add(new Option(f[0]+(rin?'':' · '+(f[1]<0?'≥ ':'')+pesos(Math.abs(f[1]))),f[0]));sel.value=ac;
 const donde=el('p','','donde7'),t=el('div','','qualityOptions62 grupos7'),g=el('div','','tonos7'),pie=el('p','','donde7');t.setAttribute('role','group');t.setAttribute('aria-label','Familia de color');g.setAttribute('role','group');g.setAttribute('aria-label','Colores');pie.setAttribute('role','status');
 const poner=()=>{elegir(color?opcion(s,color+' · '+ac):null);listar()};
 sel.onchange=()=>{ac=sel.value;if(color)poner();else listar()};
 T.fam.forEach(([n],i)=>{const q=btn(nombres[n]||n,()=>{fam=i;listar()},t,'');q.dataset.i=i});
 const quitar=el('button','De fábrica','fabrica7');quitar.type='button';quitar.onclick=()=>{color='';poner()};
 function listar(){
  for(const q of t.children)q.setAttribute('aria-pressed',+q.dataset.i===fam);
  donde.replaceChildren();const f=T.acab.find(f=>f[0]===ac);if(tapiz)donde.textContent='El precio depende de cuánta tapicería tiñas.';else if(rin)donde.textContent='Entre $175 y $400 según el acabado.';else if(f){const u=el('span',f[2].map(t=>B.s[t][0]).join(', '));u.translate=false;donde.append(el('span','Lo aplican: '),u)}
  g.replaceChildren();for(const i of T.fam[fam][1]){const [n,h]=T.col[i],q=el('button','');q.type='button';q.setAttribute('aria-pressed',n===color);const m=el('i','');m.style.background='#'+h;const e=el('span',(tapiz&&T.tonos.includes(n)?'✓ ':'')+n);e.translate=false;q.append(m,e);q.onclick=()=>{color=n;poner()};g.append(q)}
  quitar.setAttribute('aria-pressed',!color);pie.textContent=tapiz?'✓ Tono visto en la tapicería. Los demás salen de la paleta de pintura y están por confirmar.':'La muestra es el color base. El acabado cambia el brillo en el juego.'
 }
 x.append(l,sel,donde,quitar,t,g,pie);listar()
}
function avisoKit(d,b,al){
 const k=choca(b),s=el('section','','aviso7');s.append(el('b','El kit ya puede traer esto'),el('p','Al desarmar kits como este se encontró dentro: '+k.map(x=>x.toLowerCase()).join(', ')+'. Si compras las dos cosas podrías pagar doble.'));
 btn('Quitar esas piezas sueltas',()=>{for(const x of k)delete b.piezas[x];b.tengo=b.tengo.filter(x=>!k.includes(x));al()},s,'');btn('Quitar el kit',()=>{delete b.piezas['Kit completo'];al()},s,'');d.append(s)
}
function resumen(atras,lista){
 const b=actual,q=base(b),c=cuenta(b),d=C.pagina(nombre7(b,q),atras);d.append(foto(b.tipo,q.f,'hero'));if(!q.look)d.append(panelStats(b));const otra=()=>{const y=d.scrollTop;resumen(atras,lista);d.scrollTop=y};
 const t=el('ul','','cuenta7');t.setAttribute('aria-label','Lo que lleva');
 for(const x of c.L){
  const f=el('li','',x.tengo?'tengo7':''),l=el('label',''),i=el('input','');i.type='checkbox';i.checked=x.tengo;i.onchange=()=>{b.tengo=i.checked?[...b.tengo,x.k]:b.tengo.filter(k=>k!==x.k);otra()};
  const s=el('span',''),n=el('b',x.n);n.translate=false;s.append(el('small',x.cat),n);if(x.sub){const u=el('small',x.sub);u.translate=false;s.append(u)}
  if(x.des&&!x.nota)s.append(el('small','🔓 Desbloqueo especial'));if(x.p===null&&x.rango)s.append(el('small','Según el color: '+x.rango));if(x.ue)s.append(el('small','◆ Solo edición Ultimate'));if(x.nota)s.append(el('small',x.nota));if(x.pc)s.append(el('small','Por confirmar','pend7'));
  i.setAttribute('aria-label','Ya lo tengo: '+x.n);if(x.tono){const c=el('i','','tono7');c.style.background=x.tono;n.prepend(c)}l.append(i,s,el('em',precio7(x)));f.append(l);t.append(f)
 }
 d.append(el('p',c.L.length?'Marca lo que ya tienes y se descuenta de lo que falta.':'Todavía no elegiste ninguna prenda.'),t);if(c.L.some(x=>x.pc)||q.aviso)d.append(el('p',q.aviso||'«Por confirmar» es una opción que ofrecemos sin haberla comprobado en el juego.'));
 const z=el('dl','','totales7'),fila=(a,v,k='')=>{const x=el('div','',k);x.append(el('dt',a),el('dd',v));z.append(x)};
 fila('Total conocido',suma(c));if(c.L.some(x=>x.tengo))fila('Ya lo tienes','− '+pesos(c.total-c.falta));if(c.sin)fila('Precios pendientes',String(c.sin));fila('Te falta por pagar',(c.aproxFalta?'≈ ':'')+pesos(c.falta)+(c.L.some(x=>x.p===null&&!x.tengo)?' +':''),'total7');d.append(z);
 if(c.sin)d.append(el('p','El «+» significa que falta algún precio que las fuentes no publican.'));
 if(c.aprox)d.append(el('p','El «≈» suma el precio más bajo publicado de cada pieza: puede subir según el carro, el tamaño o el estilo.'));
 if(choca(b).length)avisoKit(d,b,otra);
 if(b.tipo==='carro'){
  d.append(el('p','El registro se paga una vez, al hacer tuyo el carro. No incluye comprarlo ni repararlo.'));
  if(b.piezas['Kit completo']||c.L.length>2)d.append(el('p','Combinación sin verificar en el juego: el taller puede no dejarte poner todo junto.'));
  if(unica(q.f)&&(b.piezas['Kit completo']||b.piezas['Diseño']||b.piezas['Vinilo']))d.append(el('p','⚠ Es una versión única. Un kit completo o cambiarle el diseño borra sus piezas de fábrica para siempre.','miss65'))
 }
 d.append(el('p','Precios de la comunidad, sin el descuento de GTA+. Pueden cambiar según tu progreso.'));
 const m=btn(b.tipo==='carro'?'📍 Ver los talleres en el mapa':'📍 Ver las tiendas en el mapa',()=>mapa(atras,lista),d,'primary wide5 grande7');m.id='tiendas7';
 const pp=paradas(b),pl=el('div','','paradas7');d.append(pl);
 for(const s of pp.stops){const x=el('section','');const n=el('b','📍 '+s.n);n.translate=false;const u=el('small',s.piezas.join(', '));u.translate=false;x.append(n,u);if(s.pts.length>1)x.append(el('small',s.pts.length+' sucursales'));pl.append(x)}
 if(pp.nota)d.append(el('p',pp.nota));
 if(pp.sinLugar.length){const p=el('p','Sin tienda confirmada: '),u=el('span',pp.sinLugar.join(', '));u.translate=false;p.append(u);d.append(p)}
 const l=el('label','Nombre del build'),n=el('input','');n.type='text';n.maxLength=60;n.value=b.nombre||'';n.placeholder=q.look?q.look.n:q.nombre;n.id='nombre7';l.htmlFor='nombre7';d.append(l,n);
 const aviso=el('p','');aviso.setAttribute('role','status');aviso.id='aviso-build7';
 const guardar=(x,texto)=>{
  if(!x.id){if(leer().length>=MAX){aviso.textContent='Ya tienes 60 builds. Borra uno para guardar otro.';return}x.id=nuevo()}
  if(!escribir(x))return;actual=x;resumen(volverLista,lista);const a=document.querySelector('#aviso-build7');if(a){a.textContent=texto;a.scrollIntoView({block:'center'})}
 };
 btn(b.id?'Guardar cambios':'Guardar build',()=>guardar({...copia(b),nombre:n.value.trim()},'✓ Guardado con tu progreso.'),d,'wide5 primary');d.append(aviso);
 const r=el('div','','row');d.append(r);btn('✏️ Cambiar piezas',()=>editar(regreso(()=>resumen(atras,lista))),r,'');if(b.id)btn('Duplicar',()=>guardar({...copia(b),id:'',nombre:((n.value.trim()||nombre7(b,q))+' (2)').slice(0,60)},'✓ Copia creada.'),r,'');
 if(!q.look)btn(b.tipo==='carro'?'Ver ficha del carro':'Ver ficha del arma',()=>C.openId(q.f.id,regreso(()=>resumen(atras,lista))),d,'wide5');
 else{const s=el('details','','family6');s.append(el('summary','Fichas de cada prenda'));const g=el('div','','list65');s.append(g);for(const x of c.L)if(x.i[7]){const f=fichaRopa(x.i),y=btn('',()=>C.openId(f.id,regreso(()=>resumen(atras,lista))),g),nn=el('span',x.n);nn.translate=false;y.append(miniRopa(x.i),nn)}d.append(s)}
 if(b.id)btn('Borrar este build',()=>{if(!confirm('¿Borrar este build?'))return;if(escribir(b,true))inicio()},d,'wide5');
 d.append(creditos(q.look?q.look.i.filter(i=>i[7]).map(fichaRopa):[q.f]));if(b.tipo==='carro')d.append(fuentes7());if(!q.look)d.append(fuentesStats7(b.tipo==='arma'))
}

// ------------------------------------------------------------------- mapa ---
// Menos paradas posibles: cada vuelta toma la tienda que resuelve más piezas. Devuelve también lo que no tiene tienda conocida.
function paradas(b){
 const c=cuenta(b),pend=c.L.filter(x=>!x.tengo),out={stops:[],sinLugar:[],nota:'',orientativas:[]};
 const lugar=t=>({n:B.s[t][0],pts:B.s[t][1]});
 if(b.tipo==='arma'){
  const exp=B.ampliadas.includes(b.base),seis=new Set(B.seis),t=locations.filter(p=>/^ammu-nation-\d+$/.test(p.id)&&(!exp||seis.has(p.id)));
  if(B.mundo.includes(b.base))out.nota='Las guías no le dan precio de tienda: se encuentra por el mapa.';
  else if(!base(b).f.tienda)out.nota='Las fuentes no confirman que esta arma se venda. Las piezas se compran en Ammu-Nation.';
  else out.nota=exp?'La venden las seis Ammu-Nation de catálogo ampliado. Las piezas pueden estar también en otras.':'Se compra en Ammu-Nation. Lo que hay en cada sucursal puede variar.';
  out.orientativas=t.map(p=>({n:p.title,pts:[[p.x,p.y,p.id]],piezas:[]}));return out
 }
 let falta=pend.filter(x=>!x.base&&x.t?.length),libres=pend.filter(x=>!x.base&&!x.t?.length&&(!x.des||x.nota));
 while(falta.length){
  const n=new Map();for(const x of falta)for(const t of x.t)if(B.s[t][1].length)n.set(t,(n.get(t)||0)+1);
  // Entre iguales gana la que ya no obliga a tener la edición Ultimate ni tiene dudas de sucursal.
  const ue=t=>t===3||t===8,g=[...n].sort((a,b)=>b[1]-a[1]||ue(a[0])-ue(b[0])||B.s[a[0]][1].length-B.s[b[0]][1].length)[0];if(!g){out.sinLugar.push(...falta.map(x=>x.n));break}
  const de=falta.filter(x=>x.t.includes(g[0]));out.stops.push({...lugar(g[0]),t:g[0],piezas:de.map(x=>x.n),prendas:de.map(x=>x.i)});falta=falta.filter(x=>!de.includes(x))
 }
 if(b.tipo==='carro'){
  const ue=t=>/^(Rideout|One-Eyed)/.test(B.s[t][0]);
  if(out.stops.length&&libres.length){out.stops[0].piezas.push(...libres.map(x=>x.n));out.nota='Las mejoras que no tienen un taller propio las vende cualquier taller de carros: van en la primera parada.'}
  else if(!out.stops.length){out.orientativas=B.autos.filter(t=>!ue(t)).map(t=>({...lugar(t),piezas:libres.map(x=>x.n)}));out.nota='Ninguna fuente dice un taller concreto para esto. Se muestran todos los talleres de carros.'}
 }else{
  out.sinLugar.push(...libres.map(x=>x.n));
  if(!out.stops.length)out.nota=pend.length?'Ninguna de estas prendas tiene una tienda confirmada.':c.L.length?'Ya lo tienes todo.':''
 }
 return out
}
const volver7=el('button','← Volver al build');volver7.id='volverBuild7';volver7.hidden=true;document.body.append(volver7);
const soltar=()=>{volver7.hidden=true;volver7.onclick=null};
function mapa(atras,lista){
 const b=actual;if(b.tipo==='outfit')Promise.all([C.load('C'),C.cargarSurtido()]).catch(()=>{});
 const p=paradas(b),dejar=copia(b),v=(p.stops.length?p.stops:p.orientativas).flatMap(s=>s.pts.map(q=>({s,q})));
 if(!v.length){message(p.nota||'No hay tiendas con ubicación conocida para esto.');return}
 const y=document.querySelector('#catalogo65').scrollTop,otra=()=>{actual=dejar;resumen(atras,lista);document.querySelector('#catalogo65').scrollTop=y};
 C.resaltar(v.map(({s,q})=>({id:'parada-'+q[2],tipo:b.tipo==='carro'?'tuneo':b.tipo==='arma'?'arma':'ropa',nombre:s.n,capitulo:1,obtener:[],ubicaciones:[{x:q[0],y:q[1],origen:q[2]}],abrir:()=>parada(s,q,p)})),p.stops.length?(p.stops.length===1?'1 parada':p.stops.length+' paradas'):b.tipo==='carro'?'Talleres de carros':'Ammu-Nation');
 volver7.hidden=false;volver7.onclick=()=>{soltar();document.querySelector('#pinChip65').click();otra()};
 message(p.stops.length?'Toca una parada para ver qué comprar ahí':'Lugares orientativos: confirma en la tienda')
}
function parada(s,q,p){
 const d=C.pagina(s.n,()=>d.close());
 if(s.piezas.length){d.append(el('h3',p.stops.length?'Aquí consigues':'Podrías conseguir aquí'));const u=el('ul','');u.translate=false;const v=C.surtido(q[2]);let si=0;s.piezas.forEach((x,n)=>{const i=s.prendas?.[n],f=i&&C.find(i[7]),k=f?.var?.findIndex(z=>z[0]===i[2]),ok=k>=0&&v?.vars.get(f)?.includes(k);if(ok)si++;u.append(el('li',(ok?'✓ ':'')+x+(i?.[2]?' · '+i[2]:'')))});d.append(u);if(si)d.append(el('p','✓ Confirmado en esta sucursal','si7'))}
 if(s.pts.length>1)d.append(el('p','Tiene '+s.pts.length+' sucursales y todas salen en el mapa. Las fuentes no dicen si el surtido cambia.'));
 if(p.nota)d.append(el('p',p.nota));
 const lugar=byId.get(q[2]);if(lugar)btn('Ver ficha del lugar',()=>{d.close();detail(lugar)},d,'wide5');
 if(p.stops.length>0){
  // Una sucursal por parada: la más cercana a la que se tocó.
  const ids=[...new Set(p.stops.map(x=>[...x.pts].sort((a,b)=>Math.hypot(a[0]-q[0],a[1]-q[1])-Math.hypot(b[0]-q[0],b[1]-q[1]))[0][2]))].filter(id=>byId.has(id)).slice(0,12);
  if(ids.length)btn(ids.length===1?'Crear ruta hasta aquí':'Crear ruta con las '+ids.length+' paradas',()=>{if(stops.length&&!confirm('¿Reemplazar tu ruta actual por esta?'))return;stops=ids;d.close();drawTrip();showTrip()},d,'primary wide5')
 }
 btn('← Volver al build',()=>volver7.click(),d,'wide5')
}
document.querySelector('#pinChip65').addEventListener('click',()=>{if(!volver7.hidden)soltar()});
// Si otra parte de la app cambia lo resaltado, el botón de volver ya no aplica.
new MutationObserver(()=>{if(document.querySelector('#pinChip65').hidden)soltar()}).observe(document.querySelector('#pinChip65'),{attributes:true,attributeFilter:['hidden']});
// Pestañas de Outfits: crear el propio, looks ya armados e ideas de fuera. Devuelve true si la pantalla ya está completa.
function pestanasOutfit(d,v){
 const t=el('div','','pest7 pest3');t.setAttribute('role','tablist');t.setAttribute('aria-label','Outfits');d.append(t);
 for(const [k,i,n] of [['crear','✂️','Crea el tuyo'],['looks','👕','Looks'],['ideas','💡','Ideas']]){const x=btn('',()=>{v.y=0;inicio('outfit',k)},t,'');x.setAttribute('role','tab');x.dataset.v=k;x.setAttribute('aria-selected',k===v.v);const e=el('i',i);e.setAttribute('aria-hidden','true');x.append(e,el('span',n))}
 if(v.v==='looks')return false;
 if(v.v==='ideas'){
  const s=el('section','','idea7'),a=el('a','Abrir GTAFits ↗','boton7');a.href='https://gtafits.com/outfits';a.target='_blank';a.rel='noopener noreferrer';
  const o=el('ol','');for(const x of ['Mira los outfits de la comunidad en GTAFits y elige uno que te guste.','Anota el nombre de las prendas y su color.','Vuelve aquí, toca «Crea el tuyo» y búscalas por su nombre.','Guárdalo: te marcamos en el mapa dónde comprar cada una.'])o.append(el('li',x));
  s.append(el('h3','💡 Inspírate en GTAFits'),el('p','Es una página de fans, aparte de My Leonida. Se abre en otra pestaña.'),a,o);btn('✂️ Crear mi outfit',()=>inicio('outfit','crear'),s,'wide5');d.append(s);return true
 }
 d.append(el('h3','Crea tu outfit'),el('p','Elige las prendas de nuestro catálogo, con su color. Al guardarlo te marcamos en el mapa dónde comprarlas.'));
 const g=el('div','','row');d.append(g);
 for(const q of ['Jason','Lucia'])btn('👕 Para '+q,()=>nuevoOutfit(q),g,'primary').dataset.quien=q;
 d.scrollTop=v.y;v.y=0;return true
}
async function nuevoOutfit(quien,pieza){
 try{await Promise.all([cargar(),C.load('C')])}catch{message('No se pudo cargar. Revisa la conexión.');return}
 actual=vacio('outfit',PROPIO+quien.toLowerCase());if(pieza)poner7(actual,...pieza);editar(()=>inicio('outfit'))
}
const claseDe=f=>ranuras7.filter(r=>r[3].includes(f.clase));
function poner7(b,f,n){const v=claseDe(f),r=v.find(r=>!b.piezas[r[0]])||v[0];if(!r)return false;b.piezas[r[0]]=f.id+'#'+f.var[n][0];b.tengo=b.tengo.filter(k=>k!=='r-'+r[0]);return true}
// Las ranuras del outfit: cada una abre el catálogo ya filtrado por su clase y por el personaje.
function editorPropio(b,d,atras){
 const g=el('div','','ranuras7'),otra=()=>{const y=d.scrollTop;editar(atras);d.scrollTop=y};d.append(el('p','Toca una ranura para elegir la prenda y su color.'),g);
 for(const r of ranuras7){
  const [k,n,ic]=r,i=base(b).look.i.find(i=>i.k==='r-'+k),f=el('div','','ranura7'),y=()=>d.scrollTop,x=btn('',()=>{const s=y();elegirPrenda(b,r,()=>{editar(atras);document.querySelector('#catalogo65').scrollTop=s})},f,'poner7'+(i?'':' vacia7')),t=el('span','');x.dataset.ranura=k;
  if(i){const a=el('b',i[1]),c=el('small',i[2]);a.translate=c.translate=false;t.append(el('small',n),a,c);if(i.nota)t.append(el('small',i.nota));x.append(miniRopa(i),t,el('em',dinero7(i[3])));const z=btn('✕',()=>{delete b.piezas[k];b.tengo=b.tengo.filter(q=>q!=='r-'+k);otra()},f,'quitar7');z.setAttribute('aria-label','Quitar: '+n)}
  else{const m=el('i','','mini7');m.setAttribute('aria-hidden','true');m.append(el('span',ic));t.append(el('b',n),el('small','Elegir'));x.append(m,t);f.style.gridTemplateColumns='1fr'}
  g.append(f)
 }
}
const buscaP7={};
function elegirPrenda(b,r,volver){
 const quien=dueno7(b),[k,titulo,,clases]=r,v=buscaP7[k+quien]||={q:'',t:'',n:40,y:0};
 const hechas=new Map(),vale=f=>hechas.get(f)||hechas.set(f,f.var.map((_,n)=>C.variante7(f,n)).filter(x=>x.quien.includes(quien))).get(f),todas=C.rows('C').filter(f=>f.varTodo&&f.var?.length&&clases.includes(f.clase)&&!esFutura(f)&&vale(f).length).sort((a,b)=>a.nombre.localeCompare(b.nombre));
 const d=C.pagina(titulo,volver);d.append(el('p','Prendas que puede llevar '+quien+'.'));
 const i=el('input','');i.type='search';i.value=v.q;i.placeholder='Buscar prenda, color o tienda';i.setAttribute('aria-label',i.placeholder);d.append(i);
 const s=el('select','');s.setAttribute('aria-label','Tienda');s.add(new Option('Todas las tiendas',''));for(const t of [...new Set(todas.flatMap(f=>vale(f).flatMap(x=>x.tiendas)))].sort((a,b)=>a.localeCompare(b))){const o=new Option(t,t);o.translate=false;s.add(o)}s.value=v.t;d.append(s);
 const info=el('p','');info.setAttribute('role','status');const box=el('div','','list65'),pie=el('div','');d.append(info,box,pie);
 const texto=f=>f.buscaO7||=textKey([f.nombre,f.tienda,...f.var.map(x=>x[0])].join(' '));
 const pintar=()=>{
  const w=textKey(i.value.trim()).split(/\s+/),x=todas.filter(f=>w.every(q=>texto(f).includes(q))&&(!v.t||vale(f).some(z=>z.tiendas.includes(v.t))));info.textContent=x.length?x.length+' resultados':'Sin resultados con estos filtros.';box.replaceChildren();let j=0;
  const mas=()=>{
   for(;j<Math.min(v.n,x.length);j++){const f=x[j],c=vale(f).filter(z=>!v.t||z.tiendas.includes(v.t)),p=c.map(z=>z.precio).filter(z=>z!==null),lo=Math.min(...p),hi=Math.max(...p),y=btn('',()=>{v.y=d.scrollTop;elegirColor(b,r,f,volver,v.t)},box),n=el('span',f.nombre);n.translate=false;y.append(miniRopa(['prenda','','',null,[],[],0,f.id,f.clase,'',c[0].foto,'']),n,el('small',(p.length?lo===hi?pesos(lo):pesos(lo)+'–'+pesos(hi):'Sin precio')+' · '+(c.length===1?'1 color':c.length+' colores')))}
   pie.replaceChildren();if(j<x.length)btn('Ver más · '+(x.length-j),()=>{v.n+=40;mas()},pie,'wide5');pie.append(creditos(x.slice(0,j)))
  };mas()
 };
 let e;i.oninput=()=>{clearTimeout(e);e=setTimeout(()=>{v.q=i.value;v.n=40;pintar()},120)};s.onchange=()=>{v.t=s.value;v.n=40;pintar()};pintar();d.scrollTop=v.y
}
function elegirColor(b,r,f,volver,tienda){
 const quien=dueno7(b),d=C.pagina(f.nombre,()=>elegirPrenda(b,r,volver)),puesta=b.piezas[r[0]],g=el('div','','colores7');d.append(el('p','Elige el color.'),g);
 const v=f.var.map((_,n)=>C.variante7(f,n)).filter(x=>x.quien.includes(quien));if(tienda)v.sort((a,b)=>b.tiendas.includes(tienda)-a.tiendas.includes(tienda));
 for(const x of v){
  const c=el('button',''),q=el('span','','texto7'),n=el('b',x.nombre);n.translate=false;c.type='button';c.setAttribute('aria-pressed',puesta===f.id+'#'+x.nombre);if(x.foto){const m=new Image();m.alt=x.nombre;m.loading='lazy';m.decoding='async';m.referrerPolicy='no-referrer';m.onerror=()=>m.remove();m.src=x.foto;c.append(m)}
  q.append(n,el('span',x.precio!==null?pesos(quien==='Jason'&&x.jason?x.jason:x.precio):x.conjunto?'Con conjunto':'Sin precio'));const t=x.tiendas.length?x.tiendas.join(', '):'';if(t){const u=el('small',t);u.translate=false;q.append(u)}else q.append(el('small',x.como||(x.conjunto?'Viene con un conjunto':'Tienda por confirmar')));
  c.append(q);c.onclick=()=>{b.piezas[r[0]]=f.id+'#'+x.nombre;b.tengo=b.tengo.filter(k=>k!=='r-'+r[0]);volver()};g.append(c)
 }
 d.append(creditos([f]))
}
// Desde la ficha de una prenda: a un outfit nuevo o a uno ya guardado del personaje que puede llevarla.
async function usar(f,n,atras){
 try{await cargar()}catch{message('No se pudo cargar. Revisa la conexión.');return}
 const v=C.variante7(f,n),d=C.pagina('Usar en un outfit',atras),t=el('p',''),a=el('b',f.nombre+' · '+v.nombre);a.translate=false;t.append(a);d.append(t);if(!claseDe(f).length){d.append(el('p','Esta prenda todavía no se puede usar en un outfit.'));return}
 lista7.tipo='outfit';lista7.outfit.v='crear';
 for(const q of ['Jason','Lucia'])if(v.quien.includes(q))btn('✂️ Outfit nuevo para '+q,()=>nuevoOutfit(q,[f,n]),d,'primary wide5');
 const mios=leer().filter(b=>propio7(b)&&v.quien.includes(dueno7(b)));if(!mios.length)return;d.append(el('h3','Añadir a uno guardado'));const g=el('div','','list65');d.append(g);
 for(const b of mios){const q=base(b),x=btn('',()=>{actual=copia(b);poner7(actual,f,n);editar(()=>inicio('outfit'))},g),nn=el('span',nombre7(b,q));nn.translate=!b.nombre;x.append(miniRopa(q.look.i.find(i=>i[10])||['prenda','','',null,[],[],0,'']),nn,el('small',subtitulo(b,q,cuenta(b))))}
}
async function abrir(id,atras){
 try{await Promise.all([cargar(),C.load('A'),C.load('B')])}catch{message('No se pudo cargar. Revisa la conexión.');return}
 const tipo=/^(look|mi-outfit)-/.test(id)?'outfit':id.startsWith('arma-')?'arma':'carro';if(!base({tipo,base:id}))return;actual=vacio(tipo,id);editar(atras||volverLista)
}
// Botón del menú inferior, junto a la Guía.
const b=el('button','','dockButton');b.id='abrirBuild7';b.type='button';b.innerHTML='<i class="lapiz7"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><g transform="rotate(45 12 12)"><path d="M9.500 1.200a1.400 1.400 0 0 1 1.400-1.400h2.200a1.400 1.400 0 0 1 1.400 1.400V19.500L12 24.200 9.500 19.500zM9.500 4.200h5"/></g><g transform="rotate(-45 12 12)"><path d="M9.900 8V7.300A4.700 4.700 0 0 1 9.700-.9V3.200h4.600V-.9a4.700 4.700 0 0 1-.2 8.200V8M9.900 16v6a2.100 2.100 0 0 0 4.200 0v-6"/></g></svg><svg class="e1" viewBox="0 0 10 10" aria-hidden="true"><path d="M5 0c.5 3 2 4.500 5 5-3 .5-4.500 2-5 5-.5-3-2-4.500-5-5 3-.5 4.500-2 5-5z" fill="currentColor"/></svg><svg class="e2" viewBox="0 0 10 10" aria-hidden="true"><path d="M5 0c.5 3 2 4.500 5 5-3 .5-4.500 2-5 5-.5-3-2-4.500-5-5 3-.5 4.500-2 5-5z" fill="currentColor"/></svg><svg class="e3" viewBox="0 0 10 10" aria-hidden="true"><path d="M5 0c.5 3 2 4.500 5 5-3 .5-4.500 2-5 5-.5-3-2-4.500-5-5 3-.5 4.500-2 5-5z" fill="currentColor"/></svg></i><span>Build</span>';b.onclick=()=>inicio();// Capas y Guía quedan al centro. Territorio sigue vivo, pero se abre tocando «My Leonida».
$('guide').before($('menu'),b);document.body.append($('area'));$('brand5').title='Territorio';
return {abrir,usar,nuevo:nuevoOutfit,estadisticas,efecto,stats:()=>S,inicio,leer,escribir,cuenta,base,opcion,menu:menu7,datos:cargar,taller:()=>T,paradas,get actual(){return actual}}
})();
