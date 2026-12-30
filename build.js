/* My Leonida · build.js · revision 8.0.0
   Build: carros, armas y outfits. Se elige la base, sus piezas, y salen el resumen, lo que falta por pagar y dónde comprarlo.
   Las bases son las fichas de la Guía; las piezas de carros y los looks están en datos-build.json, que se pide al abrir la sección.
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
const carro7=[
 ['Kit completo','🧰',['Full Kits']],['Motor','⚙️',['Full Engine']],['Inducción','🌀',['Induction']],['Toma de aire','💨',['Intakes']],['Transmisión','🕹️',['Transmission']],['Nitro','🚀',['Boost']],
 ['Suspensión y ruedas','🛞',['Wheel Kits']],['Rines','🛞',['Rims']],['Neumáticos','⚫',['Tires']],['Capó','🔲',['Hood']],['Alerón','🪽',['Spoiler']],['Splitter','🔻',['Splitter']],['Defensa delantera','🛡️',['Front Bumper / Style']],['Defensa trasera','🛡️',['Rear Bumper']],['Tumbaburros','🐂',['Bull Bars']],['Espejos','🪞',['Mirrors']],['Escape','💨',['Exhaust / Style']],['Jaula antivuelco','🏁',['Roll Cage']],['Remolque','🪝',['Towing']],
 ['Diseño','🎨',['Livery']],['Vinilo','🌈',['Wrap']],['Volante','🎛️',['Steering Wheel']],['Tapicería','💺',['Upholstery']]
];
const zonas7=[['Prendas','👕',i=>i[0]==='prenda'],['Accesorios','🕶️',i=>i[0]==='accesorio'],['Pelo, barba y maquillaje','💇',i=>i[0]==='peinado'||i[0]==='estilo_otro'],['Tatuajes','🖋️',i=>i[0]==='tatuaje']];
const tipos7={carro:['Carros','🚘'],arma:['Armas','🎯'],outfit:['Outfits','👕']};
let B=null,pidiendo=null,actual=null;
// Dónde se quedó cada lista, para volver al mismo punto.
const lista7={tipo:'carro',carro:{q:'',f:'todos',c:'',n:40,y:0},arma:{q:'',f:'todos',c:'',n:80,y:0},outfit:{q:'',f:'todos',c:'',n:80,y:0}};
const cargar=()=>B?Promise.resolve(B):pidiendo||=fetch('./datos-build.json?h='+catalogoDatos.build).then(r=>{if(!r.ok)throw Error('build');return r.json()}).then(d=>{if(d.v!==1)throw Error('build');for(const l of d.looks)l.tipo='outfit';return B=d}).finally(()=>pidiendo=null);

// ---------------------------------------------------------------- guardado ---
const limpio=b=>{
 if(!b||typeof b!=='object'||!Object.hasOwn(tipos7,b.tipo)||typeof b.base!=='string'||!/^[a-z0-9-]{3,90}$/.test(b.base))return null;
 const o=b.piezas&&typeof b.piezas==='object'&&!Array.isArray(b.piezas)?b.piezas:{},arr=v=>(Array.isArray(v)?v:[]).filter(x=>typeof x==='string'&&x.length<=90).slice(0,60);
 return {id:/^[a-z0-9]{4,24}$/.test(b.id)?b.id:nuevo(),tipo:b.tipo,base:b.base,nombre:String(b.nombre||'').slice(0,60),piezas:Object.fromEntries(Object.entries(o).filter(([k,v])=>k.length<=60&&typeof v==='string'&&v.length<=120).slice(0,40)),tengo:arr(b.tengo),quita:arr(b.quita),mas:arr(b.mas)}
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
const esFutura=f=>opts.chapter!==0&&f.capitulo!=null&&f.capitulo>opts.chapter;
const fichaRopa=i=>({id:i[7],tipo:i[7].split('-')[0]||'ropa',nombre:i[1],ubicaciones:[],capitulo:1,obtener:[],...(i[10]?{ver:[[i[10],'GTA6Help']]}:{})});
const nivel=o=>{const [,k,n]=/^(.*) - (\w+)$/.exec(o.n)||[,'',''];return (k.charCodeAt(0)||0)*1000+(k.charCodeAt(1)||0)*4+['Standard','Advanced','Elite'].indexOf(n)};
const unica=f=>/^Variante/.test(f.descripcion||'');
// Todo lo que necesita una pantalla, igual para los tres tipos.
function base(b){
 if(b.tipo==='outfit'){const l=B.looks.find(l=>l.id===b.base);return l?{f:l,nombre:l.n,look:l,sec:[]}:null}
 const f=C.find(b.base);if(!f)return null;
 if(f.base7)return f.base7;
 if(b.tipo==='arma'){
  const p=dinero(f.precio),x=B.precioArma[f.id],sec=f.piezas?categorias(f).map(k=>({k,icono:icono(k),ops:grupos(f).get(k).map(t=>({id:t,n:nombrePieza(t),p:dinero(t),t:[]}))})):[];
  return f.base7={f,nombre:f.nombre,precio:p??x?.[0]??null,nota:p===null&&x?(x[1]>1?'Precio de varias guías de la comunidad.':'Precio de una sola fuente. Compruébalo en la tienda.'):B.mundo.includes(f.id)?'Las guías no le dan precio de tienda: se encuentra por el mapa.':'',sec}
 }
 const m=new Map(),pon=(c,o)=>{const q=carro7.find(q=>q[2].includes(c))||[c,'🔧',[c]];(m.get(q)||m.set(q,[]).get(q)).push(o)};
 for(const [c,n,p,t,ue,inv] of B.m[f.id]||[])pon(c,{id:n,n,p,t,ue:!!ue,inv:!!inv});
 if(!B.sinComun.includes(f.id))for(const [c,n,p] of B.comun)if(![...m].some(([q,v])=>q[2].includes(c)&&v.some(o=>o.n===n)))pon(c,{id:n,n,p,t:[],comun:true});
 const sec=[...m].sort((a,b)=>carro7.indexOf(a[0])-carro7.indexOf(b[0])).map(([q,ops])=>({k:q[0],icono:q[1],ops:q[0]==='Kit completo'?ops.sort((a,b)=>nivel(a)-nivel(b)):ops}));
 return f.base7={f,nombre:f.nombre,precio:dinero(f.precio),sec,propias:(B.m[f.id]||[]).length}
}
const llaveLook=(i,n)=>i[0][0]+n;
// Líneas del resumen. «falta» es lo que aún hay que pagar; un precio desconocido nunca cuenta como cero.
function cuenta(b){
 const q=base(b),L=[],tengo=new Set(b.tengo);if(!q)return {L,total:0,falta:0,sin:0};
 if(q.look)q.look.i.forEach((i,n)=>{const k=llaveLook(i,n),extra=!['prenda','accesorio'].includes(i[0]);if(extra?b.mas.includes(k):!b.quita.includes(k))L.push({k,cat:zonas7.find(z=>z[2](i))[0],n:i[1],sub:i[2],p:i[3],t:i[4],otras:i[5],des:i[6],rango:i[9],i,tengo:tengo.has(k)})});
 else{
  L.push({k:'base',cat:b.tipo==='carro'?'Registro en el juego':'Arma',n:q.nombre,p:q.precio,base:true,tengo:tengo.has('base')});
  for(const s of q.sec){const o=s.ops.find(o=>o.id===b.piezas[s.k]);if(o)L.push({k:s.k,cat:s.k,n:o.n,p:o.p,t:o.t,ue:o.ue,comun:o.comun,tengo:tengo.has(s.k)})}
 }
 return {L,total:L.reduce((n,x)=>n+(x.p||0),0),falta:L.reduce((n,x)=>n+(x.tengo?0:x.p||0),0),sin:L.filter(x=>x.p===null).length}
}
const suma=c=>pesos(c.total)+(c.sin?' +':'');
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
// Vuelve a una pantalla y al mismo punto de la página.
const regreso=(fn,y=document.querySelector('#catalogo65').scrollTop)=>()=>Promise.resolve(fn()).then(()=>{document.querySelector('#catalogo65').scrollTop=y});

async function inicio(tipo){
 if(Object.hasOwn(tipos7,tipo||''))lista7.tipo=tipo;
 const d=C.pagina('Build'),turno=d.firstChild;tipo=lista7.tipo;
 const tabs=el('div','','qualityOptions62');tabs.setAttribute('role','group');tabs.setAttribute('aria-label','Qué quieres armar');
 for(const [k,[n,i]] of Object.entries(tipos7)){const b=btn(i+' '+n,()=>{lista7[lista7.tipo].y=d.scrollTop;inicio(k)},tabs,'');b.dataset.tipo=k;b.setAttribute('aria-pressed',k===tipo)}
 d.append(tabs);const espera=el('p','Cargando…');espera.setAttribute('role','status');d.append(espera);
 try{await Promise.all([cargar(),C.load('A'),C.load('B')])}catch{if(d.firstChild===turno){espera.textContent=navigator.onLine?'No se pudo cargar. Revisa la conexión.':'Build aún no está guardado en el dispositivo. Ábrelo una vez con conexión.';btn('Reintentar',()=>inicio(),d,'primary wide5')}return}
 if(d.firstChild!==turno)return;espera.remove();
 guardados(d);const v=lista7[tipo];
 const rows=tipo==='outfit'?B.looks:tipo==='arma'?C.rows('B').filter(f=>f.id.startsWith('arma-base')):C.rows('A').filter(f=>f.tipo==='carro');
 const fuera=rows.filter(esFutura).length,todas=rows.filter(f=>!esFutura(f)),con=f=>tipo==='outfit'||(tipo==='arma'?!!f.piezas:!!B.m[f.id]);
 todas.sort((a,b)=>con(b)-con(a)||(a.nombre||a.n).localeCompare(b.nombre||b.n,'es'));
 d.append(el('h3',{carro:'Elige un carro',arma:'Elige un arma',outfit:'Elige un look'}[tipo]+' · '+todas.length));
 if(tipo==='carro')d.append(el('p','Los que traen más piezas documentadas salen primero. En los demás verás las mejoras que venden todos los talleres.'));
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
 for(const b of v){const q=base(b),x=btn('',()=>{lista7[lista7.tipo].y=d.scrollTop;actual=validar(copia(b));resumen(volverLista)},box),n=el('span',nombre7(b,q));n.translate=!b.nombre&&!!q.look;x.append(q.look?miniRopa(q.look.i.find(i=>i[10])||q.look.i[0]):C.mini(q.f),n,el('small',subtitulo(b,q,cuenta(b))))}
 const r=el('div','','row');s.append(r);if(v.length)btn('Exportar',exportar,r,'');
 const f=el('input','');f.type='file';f.accept='application/json,.json';f.hidden=true;f.id='importa-build7';f.onchange=()=>{if(f.files[0])importar(f.files[0]);f.value=''};r.append(f);btn('Importar',()=>f.click(),r,'')
}
// Si los datos cambian, no se arrastra una pieza que ya no existe.
function validar(b){const q=base(b);if(q&&!q.look)for(const k of Object.keys(b.piezas))if(!q.sec.some(s=>s.k===k&&s.ops.some(o=>o.id===b.piezas[k])))delete b.piezas[k];return b}

// Barra fija con el total, siempre a la vista mientras se eligen piezas.
function editar(atras){
 const b=actual,q=base(b),d=C.pagina(q.look?q.look.n+' · '+q.look.p:q.nombre,atras);d.append(foto(b.tipo,q.f,'hero'));const abiertas=b.abiertas||=new Set();
 const barra=el('div','','barra7'),total=el('div',''),cifra=el('strong',''),detalle=el('small','');total.append(cifra,detalle);total.setAttribute('aria-live','polite');
 const pintar=()=>{const c=cuenta(b),n=c.L.length-(q.look?0:1);cifra.textContent=suma(c);detalle.textContent=(n===1?'1 pieza':n+' piezas')+(c.sin?' · '+c.sin+' sin precio':'')};
 if(q.look){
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
   d.append(el('p',q.propias?'Piezas vistas en este modelo. En el taller puede haber más categorías que las fuentes aún no publican.':q.sec.length?'Nadie ha publicado todavía las piezas propias de este modelo. Estas mejoras las venden todos los talleres de carros y costaron lo mismo en todos los que se revisaron.':'Todavía no hay piezas documentadas para este vehículo. Puedes guardarlo y ver los talleres.'));
   if(unica(q.f))d.append(el('p','⚠ Es una versión única. Un kit completo o cambiarle el diseño borra sus piezas de fábrica para siempre.','miss65'))
  }else d.append(el('p',q.sec.length?'Toca una categoría y elige una pieza. Lo que no cambies se queda de fábrica, sin costo.':'Las fuentes no documentan piezas para esta arma.'));
  q.sec.forEach((s,n)=>{
   const x=el('details','','family6 pieza7'),h=el('summary',''),elegido=el('small','');h.append(el('i',s.icono),el('span',s.k),elegido);h.firstChild.setAttribute('aria-hidden','true');x.append(h);x.open=abiertas.has(s.k);
   const ver=()=>{const o=s.ops.find(o=>o.id===b.piezas[s.k]);elegido.textContent=o?o.n+(o.p===null?'':' · '+pesos(o.p)):'De fábrica';elegido.translate=!o;x.classList.toggle('puesta7',!!o)};
   // Las opciones se crean al abrir la categoría: un arma puede tener más de cincuenta.
   const llenar=()=>{
    if(x.children.length>1)return;const g=el('div','');g.setAttribute('role','radiogroup');g.setAttribute('aria-label',s.k);x.append(g);
    for(const o of [null,...s.ops]){
     const l=el('label',''),r=el('input','');r.type='radio';r.name='pieza7-'+n;r.checked=(b.piezas[s.k]||'')===(o?.id||'');
     r.onchange=()=>{if(o)b.piezas[s.k]=o.id;else delete b.piezas[s.k];b.tengo=b.tengo.filter(k=>k!==s.k);ver();pintar();aviso()};
     const t=el('span',o?o.n:'De fábrica');if(o)t.translate=false;const w=el('span','');w.append(t);if(o?.comun&&q.propias)w.append(el('small','Común a todos los carros'));if(o?.ue)w.append(el('small','◆ Solo edición Ultimate'));
     l.append(r,w,el('b',o?dinero7(o.p):'$0'));g.append(l)
    }
   };
   x.ontoggle=()=>{if(x.open){abiertas.add(s.k);llenar()}else abiertas.delete(s.k)};if(x.open)llenar();ver();d.append(x)
  });
  d.append(el('p','Las piezas sueltas todavía no tienen foto.'))
 }
 const nota=el('div','');nota.setAttribute('role','status');d.append(nota);
 const aviso=()=>{nota.replaceChildren();if(choca(b).length)avisoKit(nota,b,()=>{const y=d.scrollTop;editar(atras);d.scrollTop=y})};aviso();
 d.append(creditos(q.look?q.look.i.filter(i=>i[7]).map(fichaRopa):[q.f]));
 barra.append(total);btn('Ver resumen',()=>resumen(regreso(()=>editar(atras)),atras),barra,'primary');d.append(barra);pintar()
}
function avisoKit(d,b,al){
 const k=choca(b),s=el('section','','aviso7');s.append(el('b','El kit ya puede traer esto'),el('p','Al desarmar kits como este se encontró dentro: '+k.map(x=>x.toLowerCase()).join(', ')+'. Si compras las dos cosas podrías pagar doble.'));
 btn('Quitar esas piezas sueltas',()=>{for(const x of k)delete b.piezas[x];b.tengo=b.tengo.filter(x=>!k.includes(x));al()},s,'');btn('Quitar el kit',()=>{delete b.piezas['Kit completo'];al()},s,'');d.append(s)
}
function resumen(atras,lista){
 const b=actual,q=base(b),c=cuenta(b),d=C.pagina(nombre7(b,q),atras);d.append(foto(b.tipo,q.f,'hero'));const otra=()=>{const y=d.scrollTop;resumen(atras,lista);d.scrollTop=y};
 const t=el('ul','','cuenta7');t.setAttribute('aria-label','Lo que lleva');
 for(const x of c.L){
  const f=el('li','',x.tengo?'tengo7':''),l=el('label',''),i=el('input','');i.type='checkbox';i.checked=x.tengo;i.onchange=()=>{b.tengo=i.checked?[...b.tengo,x.k]:b.tengo.filter(k=>k!==x.k);otra()};
  const s=el('span',''),n=el('b',x.n);n.translate=false;s.append(el('small',x.cat),n);if(x.sub){const u=el('small',x.sub);u.translate=false;s.append(u)}
  if(x.des)s.append(el('small','🔓 Desbloqueo especial'));if(x.p===null&&x.rango)s.append(el('small','Según el color: '+x.rango));if(x.ue)s.append(el('small','◆ Solo edición Ultimate'));
  i.setAttribute('aria-label','Ya lo tengo: '+x.n);l.append(i,s,el('em',dinero7(x.p)));f.append(l);t.append(f)
 }
 d.append(el('p','Marca lo que ya tienes y se descuenta de lo que falta.'),t);
 const z=el('dl','','totales7'),fila=(a,v,k='')=>{const x=el('div','',k);x.append(el('dt',a),el('dd',v));z.append(x)};
 fila('Total conocido',suma(c));if(c.L.some(x=>x.tengo))fila('Ya lo tienes','− '+pesos(c.total-c.falta));if(c.sin)fila('Precios pendientes',String(c.sin));fila('Te falta por pagar',pesos(c.falta)+(c.L.some(x=>x.p===null&&!x.tengo)?' +':''),'total7');d.append(z);
 if(c.sin)d.append(el('p','El «+» significa que falta algún precio que las fuentes no publican.'));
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
 d.append(creditos(q.look?q.look.i.filter(i=>i[7]).map(fichaRopa):[q.f]))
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
 let falta=pend.filter(x=>!x.base&&x.t?.length),libres=pend.filter(x=>!x.base&&!x.t?.length&&!x.des);
 while(falta.length){
  const n=new Map();for(const x of falta)for(const t of x.t)if(B.s[t][1].length)n.set(t,(n.get(t)||0)+1);
  // Entre iguales gana la que ya no obliga a tener la edición Ultimate ni tiene dudas de sucursal.
  const g=[...n].sort((a,b)=>b[1]-a[1]||B.s[a[0]][1].length-B.s[b[0]][1].length)[0];if(!g){out.sinLugar.push(...falta.map(x=>x.n));break}
  const de=falta.filter(x=>x.t.includes(g[0]));out.stops.push({...lugar(g[0]),t:g[0],piezas:de.map(x=>x.n)});falta=falta.filter(x=>!de.includes(x))
 }
 if(b.tipo==='carro'){
  const ue=t=>/^(Rideout|One-Eyed)/.test(B.s[t][0]);
  if(out.stops.length&&libres.length){out.stops[0].piezas.push(...libres.map(x=>x.n));out.nota='Las mejoras que no tienen un taller propio las vende cualquier taller de carros: van en la primera parada.'}
  else if(!out.stops.length){out.orientativas=B.autos.filter(t=>!ue(t)).map(t=>({...lugar(t),piezas:libres.map(x=>x.n)}));out.nota='Ninguna fuente dice un taller concreto para esto. Se muestran todos los talleres de carros.'}
 }else{
  out.sinLugar.push(...libres.map(x=>x.n));
  if(!out.stops.length)out.nota=pend.length?'Ninguna de estas prendas tiene una tienda confirmada.':'Ya lo tienes todo.'
 }
 return out
}
const volver7=el('button','← Volver al build');volver7.id='volverBuild7';volver7.hidden=true;document.body.append(volver7);
const soltar=()=>{volver7.hidden=true;volver7.onclick=null};
function mapa(atras,lista){
 const b=actual,p=paradas(b),dejar=copia(b),v=(p.stops.length?p.stops:p.orientativas).flatMap(s=>s.pts.map(q=>({s,q})));
 if(!v.length){message(p.nota||'No hay tiendas con ubicación conocida para esto.');return}
 const y=document.querySelector('#catalogo65').scrollTop,otra=()=>{actual=dejar;resumen(atras,lista);document.querySelector('#catalogo65').scrollTop=y};
 C.resaltar(v.map(({s,q})=>({id:'parada-'+q[2],tipo:b.tipo==='carro'?'tuneo':b.tipo==='arma'?'arma':'ropa',nombre:s.n,capitulo:1,obtener:[],ubicaciones:[{x:q[0],y:q[1],origen:q[2]}],abrir:()=>parada(s,q,p)})),p.stops.length?(p.stops.length===1?'1 parada':p.stops.length+' paradas'):b.tipo==='carro'?'Talleres de carros':'Ammu-Nation');
 volver7.hidden=false;volver7.onclick=()=>{soltar();document.querySelector('#pinChip65').click();otra()};
 message(p.stops.length?'Toca una parada para ver qué comprar ahí':'Lugares orientativos: confirma en la tienda')
}
function parada(s,q,p){
 const d=C.pagina(s.n,()=>d.close());
 if(s.piezas.length){d.append(el('h3',p.stops.length?'Aquí consigues':'Podrías conseguir aquí'));const u=el('ul','');u.translate=false;for(const x of s.piezas)u.append(el('li',x));d.append(u)}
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
async function abrir(id,atras){
 try{await Promise.all([cargar(),C.load('A'),C.load('B')])}catch{message('No se pudo cargar. Revisa la conexión.');return}
 const tipo=id.startsWith('look-')?'outfit':id.startsWith('arma-')?'arma':'carro';if(!base({tipo,base:id}))return;actual=vacio(tipo,id);editar(atras||volverLista)
}
// Botón del menú inferior, junto a la Guía.
const b=el('button','','dockButton');b.id='abrirBuild7';b.type='button';b.innerHTML='<i class="lapiz7"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><g transform="rotate(45 12 12)"><path d="M9.500 1.200a1.400 1.400 0 0 1 1.400-1.400h2.200a1.400 1.400 0 0 1 1.400 1.400V19.500L12 24.200 9.500 19.500zM9.500 4.200h5"/></g><g transform="rotate(-45 12 12)"><path d="M9.900 8V7.300A4.700 4.700 0 0 1 9.700-.9V3.200h4.600V-.9a4.700 4.700 0 0 1-.2 8.200V8M9.900 16v6a2.100 2.100 0 0 0 4.200 0v-6"/></g></svg><svg class="e1" viewBox="0 0 10 10" aria-hidden="true"><path d="M5 0c.5 3 2 4.500 5 5-3 .5-4.500 2-5 5-.5-3-2-4.500-5-5 3-.5 4.500-2 5-5z" fill="currentColor"/></svg><svg class="e2" viewBox="0 0 10 10" aria-hidden="true"><path d="M5 0c.5 3 2 4.500 5 5-3 .5-4.500 2-5 5-.5-3-2-4.500-5-5 3-.5 4.500-2 5-5z" fill="currentColor"/></svg><svg class="e3" viewBox="0 0 10 10" aria-hidden="true"><path d="M5 0c.5 3 2 4.500 5 5-3 .5-4.500 2-5 5-.5-3-2-4.500-5-5 3-.5 4.500-2 5-5z" fill="currentColor"/></svg></i><span>Build</span>';b.onclick=()=>inicio();// Capas y Guía quedan al centro. Territorio sigue vivo, pero se abre tocando «My Leonida».
$('guide').before($('menu'),b);document.body.append($('area'));$('brand5').title='Territorio';
return {abrir,inicio,leer,escribir,cuenta,base,datos:cargar,paradas,get actual(){return actual}}
})();
