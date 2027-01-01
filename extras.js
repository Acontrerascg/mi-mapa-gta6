/* My Leonida · extras.js · revision 8.3.0
   Zonas, completados, ruta por vías, enlaces para compartir y creación de cuenta.
   Amplía routes.js y cloud.js sin modificarlos. No cambia el formato del guardado. */
'use strict';
// La fuente abrevia algunas regiones; se muestran con su nombre completo.
for(const p of locations){const r={mariana:'Mariana County',lummox:'Lummox County',leonard:'Leonard County',kelly:'Kelly County',vice:'Vice City',keys:'Leonida Keys',grassrivers:'Grassrivers'}[p.region];if(r){p.hint=(p.hint||'').replace(p.region,()=>r);p.region=r}}
// ------------------------------------------------------------- zonas ---
const zones65=(()=>{
 const inside=(ring,x,y)=>{let c=false;for(let i=0,j=ring.length-1;i<ring.length;j=i++){const [a,b]=ring[i],[u,v]=ring[j];if(b>y!==v>y&&x<(u-a)*(y-b)/(v-b)+a)c=!c}return c};
 // Primero el rectángulo que encierra cada contorno: evita recorrerlo si el punto queda fuera.
 const big=(window.districts65||[]).map(([name,rings])=>{
  const boxed=rings.map(r=>{let a=Infinity,b=Infinity,c=-Infinity,d=-Infinity;for(const [x,y] of r){a=Math.min(a,x);b=Math.min(b,y);c=Math.max(c,x);d=Math.max(d,y)}return [r,a,b,c,d]});
  return {name,test:p=>boxed.some(([r,a,b,c,d])=>p.x>=a&&p.x<=c&&p.y>=b&&p.y<=d&&inside(r,p.x,p.y))}
 });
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
 const nombres=new Map(),name=p=>{const k=p.x+','+p.y;let n=nombres.get(k);if(n===undefined)nombres.set(k,n=near(p)||big.find(z=>z.test(p))?.name||'');return n};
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
  s.append(el('i','💎','tag glow65'),el('em','→'),el('i','💎','tag glow65 '+(id==='gray'?'gray67':'')));if(id==='check')s.lastChild.append(el('b','✓','ok7'));b.append(s,name);b.setAttribute('aria-pressed',(opts.doneLook==='gray'?'gray':'check')===id)
 }
 // El interruptor antiguo queda cubierto por «Completados».
 for(const l of results.querySelectorAll(':scope>.switch'))if(l.textContent.startsWith('Ocultar encontrados'))l.remove();
 results.prepend(box)
};

// -------------------------------------------------------------- ruta ---
// Red de vías: cada vértice compartido entre dos líneas es un cruce. Un paso por debajo de la autopista no comparte vértice,
// así que nunca se dobla donde no hay salida. Se busca por tiempo, para preferir calles y autopistas a callejones y senderos.
const roads65=(()=>{
 let g=null;const M=32,A_PIE=1.4;                       // metros por unidad y metros por segundo a pie
 const clases=[['highway',30],['main',17],['street',12.5],['minor',7],['trail',3.5]];
 function build(){
  if(g)return g;
  const usos=new Map(),clave=(x,y)=>x*131072+y,lineas=[];
  for(const [k] of clases)for(const f of features[k])for(const [de,a] of f.rings){
   lineas.push([k,f.at,de,a]);for(let i=de;i<a;i+=2){const c=clave(f.at[i],f.at[i+1]);usos.set(c,(usos.get(c)||0)+(i===de||i===a-2?2:1))}
  }
  // Tramos entre cruces. Cada tramo da dos arcos: 2n de ida y 2n+1 de vuelta.
  const nodos=new Map(),T=[],salen=[],nodo=c=>{let n=nodos.get(c);if(n===undefined){nodos.set(c,n=nodos.size);salen.push([])}return n};
  lineas.forEach(([k,at,de,a])=>{
   const v=clases.findIndex(c=>c[0]===k);let ini=de,L=0;
   for(let i=de+2;i<a;i+=2){
    L+=Math.hypot(at[i]-at[i-2],at[i+1]-at[i-1])/100;const c=clave(at[i],at[i+1]);
    if(usos.get(c)>1){const p=nodo(clave(at[ini],at[ini+1])),q=nodo(c),n=T.length;T.push({at,de:ini,a:i,v,L,p,q});salen[p].push(2*n);salen[q].push(2*n+1);ini=i;L=0}
   }
  });
  // Zonas conectadas entre sí.
  const zona=new Int32Array(salen.length).fill(-1),talla=[];
  for(let n=0;n<zona.length;n++)if(zona[n]<0){const z=talla.length,pila=[n];talla.push(0);zona[n]=z;while(pila.length){const m=pila.pop();for(const e of salen[m]){const t=T[e>>1],o=e&1?t.p:t.q;talla[z]+=t.L/2;if(zona[o]<0){zona[o]=z;pila.push(o)}}}}
  // En un cruce solo de autopista no se gira en seco: ahí un tramo pasa por encima del otro.
  const libre=salen.map(s=>s.some(e=>T[e>>1].v));
  const rumbo=(e,sale)=>{const {at,de,a}=T[e>>1],atras=(e&1)===1;let i,j;if(sale!==atras){i=de;j=Math.min(a,de+6)}else{i=a;j=Math.max(de,a-6)}return Math.atan2(at[j+1]-at[i+1],at[j]-at[i])};
  // Rejilla de 4 unidades para encontrar la vía más cercana.
  const celdas=new Map();T.forEach((t,n)=>{for(let i=t.de;i<t.a;i+=2){const x0=t.at[i],y0=t.at[i+1],x1=t.at[i+2],y1=t.at[i+3];for(let x=Math.floor(Math.min(x0,x1)/400);x<=Math.floor(Math.max(x0,x1)/400);x++)for(let y=Math.floor(Math.min(y0,y1)/400);y<=Math.floor(Math.max(y0,y1)/400);y++){const c=x*4096+y;(celdas.get(c)||celdas.set(c,[]).get(c)).push(n,i)}}});
  return g={T,salen,zona,talla,libre,rumbo,celdas,n:nodos.size}
 }
 // Accesos a la red desde un punto: el mejor de cada zona conectada, a 1 km como mucho.
 function accesos(pos){
  const {T,zona,celdas}=build(),X=(pos[1]+202)*100,Y=(206-pos[0])*100,cx=Math.floor(X/400),cy=Math.floor(Y/400),out=new Map();
  for(let r=0;r<=8;r++){
   for(let x=cx-r;x<=cx+r;x++)for(let y=cy-r;y<=cy+r;y++){
    if(Math.max(Math.abs(x-cx),Math.abs(y-cy))!==r)continue;const l=celdas.get(x*4096+y);if(!l)continue;
    for(let k=0;k<l.length;k+=2){
     const n=l[k],i=l[k+1],t=T[n],ax=t.at[i],ay=t.at[i+1],bx=t.at[i+2]-ax,by=t.at[i+3]-ay,q=Math.max(0,Math.min(1,((X-ax)*bx+(Y-ay)*by)/(bx*bx+by*by||1))),px=ax+bx*q,py=ay+by*q,d=Math.hypot(X-px,Y-py)/100;
     // A una autopista no se entra a pie si hay una calle cerca.
     const peso=d+(t.v===0?3:0),z=zona[t.p],o=out.get(z);if(!o||peso<o.peso)out.set(z,{n,i,px,py,d,peso,z})
    }
   }
   // Otra vuelta solo si lo encontrado aún podría mejorar.
   if(out.size&&r>1&&Math.min(...[...out.values()].map(o=>o.peso))<(r-1)*4&&[...out.keys()].some(z=>build().talla[z]>300))break
  }
  // Si el punto está junto a las calles de su isla, no se salta el agua para usar las de otra.
  const propio=Math.min(...[...out.values()].filter(o=>g.talla[o.z]>12).map(o=>o.d));for(const [z,o] of out)if(o.d>propio+6)out.delete(z);
  for(const s of out.values()){const t=T[s.n];let L=0;for(let i=t.de;i<s.i;i+=2)L+=Math.hypot(t.at[i+2]-t.at[i],t.at[i+3]-t.at[i+1]);s.s=(L+Math.hypot(s.px-t.at[s.i],s.py-t.at[s.i+1]))/100}
  return out
 }
 // Dijkstra sobre arcos con montículo. Devuelve, para cada destino, el tiempo, los metros y cómo reconstruir el camino.
 function desde(s,fines){
  const {T,salen,libre,rumbo}=build(),N=T.length*2,D=new Float64Array(N).fill(Infinity),K=new Float32Array(N),de=new Int32Array(N).fill(-2),fin=new Map(),hn=[],hd=[];
  const push=(n,d)=>{let i=hn.length;while(i){const p=(i-1)>>1;if(hd[p]<=d)break;hn[i]=hn[p];hd[i]=hd[p];i=p}hn[i]=n;hd[i]=d};
  const seg=(t,L)=>L*M/clases[t.v][1],mejor=fines.map(()=>null);let faltan=fines.length,tope=Infinity;
  fines.forEach((f,j)=>(fin.get(f.n)||fin.set(f.n,[]).get(f.n)).push(j));
  const llega=(j,c,k,arco)=>{if(!mejor[j]||c<mejor[j].t){if(!mejor[j])faltan--;mejor[j]={t:c,k,arco};if(!faltan)tope=Math.max(...mejor.map(m=>m.t))}};
  const sigue=(e,d,k)=>{
   const t=T[e>>1],n=e&1?t.p:t.q,s=salen[n],h=s.length>2&&!t.v&&!libre[n]?rumbo(e^1,true):null;
   for(const q of s){
    if(q===(e^1)&&s.length>1)continue;
    if(h!==null){const g=Math.abs(((rumbo(q,true)-h)%(2*Math.PI)+3*Math.PI)%(2*Math.PI)-Math.PI);if(Math.PI-g>1.05)continue}
    if(d<D[q]){D[q]=d;K[q]=k;de[q]=e;push(q,d)}
   }
  };
  // Los arcos de salida quedan fijos: marcan el principio al reconstruir.
  const t0=T[s.n];D[2*s.n]=D[2*s.n+1]=0;
  for(const j of fin.get(s.n)||[]){const L=Math.abs(fines[j].s-s.s);llega(j,seg(t0,L),L,-1)}
  sigue(2*s.n,seg(t0,t0.L-s.s),t0.L-s.s);sigue(2*s.n+1,seg(t0,s.s),s.s);
  while(hn.length){
   const e=hn[0],d=hd[0],ln=hn.pop(),ld=hd.pop();
   if(hn.length){let i=0;for(;;){let c=2*i+1;if(c>=hn.length)break;if(c+1<hn.length&&hd[c+1]<hd[c])c++;if(hd[c]>=ld)break;hn[i]=hn[c];hd[i]=hd[c];i=c}hn[i]=ln;hd[i]=ld}
   if(d>D[e])continue;if(d>tope)break;const t=T[e>>1];
   for(const j of fin.get(e>>1)||[]){const L=e&1?t.L-fines[j].s:fines[j].s;llega(j,d+seg(t,L),K[e]+L,e)}
   sigue(e,d+seg(t,t.L),K[e]+t.L)
  }
  return {mejor,de}
 }
 const punto=(at,i)=>[206-at[i+1]/100,at[i]/100-202],cerca=s=>[206-s.py/100,s.px/100-202];
 function trazo(s,f,m,de){
  const {T}=build(),out=[cerca(f)],t=T[f.n];
  if(m.arco===-1){const [x,y]=s.s<f.s?[s,f]:[f,s],medio=[];for(let i=x.i+2;i<=y.i;i+=2)medio.push(punto(t.at,i));if(s.s<f.s)medio.reverse();return [...out,...medio,cerca(s)].reverse()}
  let e=m.arco;if(e&1)for(let i=f.i+2;i<=t.a;i+=2)out.push(punto(t.at,i));else for(let i=f.i;i>=t.de;i-=2)out.push(punto(t.at,i));
  for(e=de[e];e>=0;e=de[e]){
   const q=T[e>>1],sale=e>>1===s.n&&de[e]===-2;
   if(sale){if(e&1)for(let i=q.de;i<=s.i;i+=2)out.push(punto(q.at,i));else for(let i=q.a;i>s.i;i-=2)out.push(punto(q.at,i));break}
   if(e&1)for(let i=q.de;i<=q.a;i+=2)out.push(punto(q.at,i));else for(let i=q.a;i>=q.de;i-=2)out.push(punto(q.at,i))
  }
  out.push(cerca(s));return out.reverse().filter((p,i,l)=>!i||p[0]!==l[i-1][0]||p[1]!==l[i-1][1])
 }
 // Tiempo y distancia entre todos los puntos. Sin calle que los una, k queda en NaN y nunca se inventa un camino.
 function matrix(points){
  const S=points.map(accesos),n=points.length,W=points.map(()=>Array(n).fill(0)),KM=points.map(()=>Array(n).fill(NaN));
  S.forEach((acc,i)=>{
   KM[i][i]=0;for(let j=0;j<n;j++)if(j!==i)W[i][j]=1e7+Math.hypot(points[i][0]-points[j][0],points[i][1]-points[j][1]);
   for(const [z,s] of acc){const js=points.map((_,j)=>j).filter(j=>j!==i&&S[j].has(z));if(!js.length)continue;const r=desde(s,js.map(j=>S[j].get(z)));
    js.forEach((j,q)=>{const m=r.mejor[q];if(!m)return;const f=S[j].get(z),c=m.t+(s.d+f.d)*M/A_PIE;if(c<W[i][j]){W[i][j]=c;KM[i][j]=m.k+s.d+f.d}})}
  });
  return {W,K:KM}
 }
 function camino(a,b){
  const A=accesos(a),B=accesos(b);let r=null;
  for(const [z,s] of A){const f=B.get(z);if(!f)continue;const q=desde(s,[f]),m=q.mejor[0];if(!m)continue;const c=m.t+(s.d+f.d)*M/A_PIE;if(!r||c<r.c)r={c,s,f,m,de:q.de}}
  return r&&{linea:trazo(r.s,r.f,r.m,r.de),pie:[r.s.d,r.f.d],largo:r.m.k,tiempo:r.m.t}
 }
 // Orden óptimo exacto (Held-Karp) para un inicio fijo y hasta 12 paradas.
 function best(M){
  const n=M.length-1;if(n<1)return [];const full=1<<n,C=new Float64Array(full*n).fill(Infinity),P=new Int8Array(full*n).fill(-1);
  for(let i=0;i<n;i++)C[(1<<i)*n+i]=M[0][i+1];
  for(let s=1;s<full;s++)for(let i=0;i<n;i++){const c=C[s*n+i];if(c===Infinity)continue;for(let j=0;j<n;j++)if(!(s>>j&1)){const t=(s|1<<j)*n+j,v=c+M[i+1][j+1];if(v<C[t]){C[t]=v;P[t]=i}}}
  let s=full-1,i=0;for(let j=1;j<n;j++)if(C[s*n+j]<C[s*n+i])i=j;
  const out=[];while(i>=0){out.push(i);const q=P[s*n+i];s^=1<<i;i=q}return out.reverse()
 }
 return {matrix,best,camino,red:build}
})();
const length65=(K,order)=>order.reduce((a,i,k)=>a+(K[k?order[k-1]+1:0][i+1]||0),0);
const km65=u=>(u*32/1000).toLocaleString('es',{maximumFractionDigits:1})+' km';
let trip65=null;
function measure65(){
 if(!origin||!stops.length)return null;
 const tag=origin.join()+'|'+stops.join();if(trip65?.tag===tag)return trip65;
 const {W,K}=roads65.matrix([origin,...stops.map(id=>byId.get(id).pos)]),order=stops.map((_,i)=>i);
 return trip65={tag,W,K,total:length65(K,order),saved:0}
}
optimize=()=>{
 if(!origin||!stops.length)return;
 const {W,total}=measure65(),order=roads65.best(W);stops=order.map(i=>stops[i]);trip65=null;
 const now=measure65();now.saved=Math.max(0,total-now.total)
};
// Más lejos de 6 unidades (unos 190 m) de una calle ya no se traza el acceso: se avisa.
const CERCA7=6;
drawTrip=(zoom=true)=>{
 itinerary.clearLayers();keepTrip();if(!origin)return;
 let pos=origin;const coords=[pos],sin=[],lejos=[];
 const pie=(a,b)=>L.polyline([a,b],{color:'#fff3bf',weight:3,dashArray:'2 7',lineCap:'round',interactive:false,opacity:.95}).addTo(itinerary);
 for(const id of stops){
  const p=byId.get(id),c=roads65.camino(pos,p.pos);
  if(!c)sin.push(name65(p));
  else{
   // Los accesos cortos no se dibujan: caen dentro de la propia calle o la acera.
   if(c.pie[0]>.6&&c.pie[0]<=CERCA7)pie(pos,c.linea[0]);if(c.pie[1]>CERCA7)lejos.push(name65(p)+' ('+km65(c.pie[1])+')');else if(c.pie[1]>.6)pie(c.linea.at(-1),p.pos);
   for(const [color,weight] of [['#5b1238',8],['#ff4d9c',5]])L.polyline(c.linea,{color,weight,interactive:false,opacity:.95,lineJoin:'round',lineCap:'round',smoothFactor:.6}).addTo(itinerary);
   coords.push(...c.linea)
  }
  pos=p.pos;coords.push(pos)
 }
 L.circleMarker(origin,{radius:8,color:'white',fillColor:'#ef3686',fillOpacity:1,interactive:false}).addTo(itinerary);
 if(zoom&&coords.length>1)map.fitBounds(coords,{padding:[54,75],animate:false,maxZoom:6});
 tripMessage=[sin.length&&'Sin calle hasta: '+sin.join(', ')+'. No se dibuja ese tramo.',lejos.length&&'La calle más cercana queda lejos de: '+lejos.join(', ')+'.',!sin.length&&!lejos.length&&'Rosa: por calles y caminos. Puntos: fuera de la calle, a pie.'].filter(Boolean).join(' ');
 if(zoom&&stops.length)message(tripMessage)
};
const name65=p=>p.ficha?catalogo65.ruta.nombre(p):p.title||labels[p.g]+' #'+p.n;
showTrip=()=>{
 if(!trip.open)trip.showModal();plan.replaceChildren();
 btn(origin?'Cambiar punto de partida':'1. Elegir inicio en el mapa',()=>{trip.close();moving=null;picking=true;$('cancel').hidden=false;message('Toca tu posición en el mapa',true)},plan,origin?'item':'primary');
 if(!stops.length)plan.append(el('p',(origin?'':'2. ')+'Añade hasta 12 paradas con «+ Ruta» en la ficha de cada lugar, o pide el pendiente más cercano.'));
 const m=origin&&stops.length?measure65():null;
 if(m){const box=el('div','','trip65'),l=el('span','Distancia aproximada'),r=el('b',km65(m.total));if(m.saved*32>50)l.append(el('small',' Ahorra '+km65(m.saved)));box.append(l,r);plan.append(box)}
 for(const [i,id] of stops.entries()){
  const p=byId.get(id),row=el('div','','stop65'),t=el('span',(i+1)+'. '+name65(p));t.append(el('small',(p.ficha?catalogo65.ruta.tipo(p):labels[p.g])+(m?' · '+(Number.isNaN(m.K[i][i+1])?'sin calle hasta aquí':km65(m.K[i][i+1])):'')));row.append(t);plan.append(row);
  const tool=(s,label,fn,off)=>{const b=btn(s,fn,row,'');b.setAttribute('aria-label',label+' '+name65(p));b.disabled=!!off};
  tool('↑','Subir',()=>{[stops[i-1],stops[i]]=[stops[i],stops[i-1]];drawTrip(false);showTrip()},!i);
  tool('✓','Completar',async()=>{if(p.ficha)try{await catalogo65.ruta.preparar(p)}catch{alert('Sin conexión. No se pudo marcar esta ficha.');return}if(p.ficha?catalogo65.ruta.completar(p):found.has(id)||change(()=>found.add(id))){origin=p.pos;stops=stops.filter(s=>s!==id);drawTrip(false);showTrip()}});
  tool('×','Quitar',()=>{stops.splice(i,1);drawTrip(false);showTrip()})
 }
 if(stops.length&&origin){
  btn(stops.length>1?'Optimizar y ver ruta':'Ver ruta',()=>{trip.close();optimize();drawTrip()},plan,'primary');
  if(stops.length>1)btn('Ver en este orden',()=>{trip.close();drawTrip()},plan)
 }
 if(origin&&stops.length<12){
  // Busca en todo lo que está encendido en Capas, o solo en la capa elegida.
  const capas=catalogo65.ruta.capas(),normales=opts.stars?[]:opts.only.map(g=>['g'+g,symbols[g]+' '+labels[g]]),valores=['*',...normales.map(c=>c[0]),...capas.map(c=>c[0])];
  if(!valores.includes(opts.near7))opts.near7='*';
  const s=el('select','','near7');s.setAttribute('aria-label','Buscar el más cercano entre');s.add(new Option('Todas mis capas activas','*'));
  const grupo=(titulo,lista)=>{if(!lista.length)return;const g=el('optgroup','');g.label=titulo;for(const [v,t] of lista)g.append(new Option(t,v));s.append(g)};
  grupo('Capas activas',[...normales,...capas.filter(c=>c[2])]);grupo('Otras de la Guía',capas.filter(c=>!c[2]));
  s.value=opts.near7;s.onchange=()=>{opts.near7=s.value;storePrefs()};
  plan.append(el('h3','Buscar el más cercano entre'),s);
  const go=btn('+ Pendiente más cercano',async()=>{
   const v=opts.near7,uno=v!=='*'&&v[0]!=='g',libres=(v==='*'?visible():uno?[]:locations.filter(p=>p.g===+v.slice(1)&&eligible(p))).filter(p=>!found.has(p.id)&&!stops.includes(p.id));
   go.disabled=true;let p;
   try{p=await catalogo65.ruta.cerca(origin,libres,uno?[v]:v==='*'?opts.catOn:[],v==='*')}catch{alert('No se pudo cargar esa capa. Revisa la conexión.');return}finally{go.disabled=false}
   if(!p){alert(v==='*'?'No quedan pendientes en las capas activas.':'No quedan pendientes en esa capa.');return}
   if(stops.includes(p.id))return;stops.push(p.id);optimize();drawTrip(false);showTrip()
  },plan)
 }
 if(stops.length)btn('Compartir ruta',()=>compartir65({ruta:stops.join('~'),...(origin?{desde:origin.map(v=>v.toFixed(2)).join('~')}:{})},'Mi ruta'),plan);
 if(stops.length||origin)btn('Borrar ruta',()=>{clearTrip();trip65=null;showTrip()},plan);
 plan.append(el('p','Sigue las autopistas, calles, callejones y senderos del mapa, y respeta los pasos por debajo. No conoce sentidos ni tráfico.'))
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
const sharePoint65=btn('Compartir punto y nota',()=>{const p=active;compartir65({punto:p.x.toFixed(5)+'~'+p.y.toFixed(5),nombre:p.name,tipo:p.category,...(p.note?{nota:p.note}:{}),...(p.icon?{icono:p.icon}:{}),...(p.color?{color:p.color.slice(1)}:{})},p.name)},$('form'),'');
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
  const tipo=q.get('tipo'),p={x,y,name,note:(q.get('nota')||'').slice(0,500),category:Object.hasOwn(colors,tipo)?tipo:'Personalizado',...(Object.hasOwn(looks7,q.get('icono'))?{icon:q.get('icono')}:{}),...(/^[0-9a-f]{6}$/i.test(q.get('color')||'')?{color:'#'+q.get('color')}:{})};
  map.setView(coord(p),5.4,{animate:false});openPoint(p);message('Punto compartido. Guárdalo si quieres conservarlo.');return
 }
 abrirRuta7(q)
}
async function abrirRuta7(q){
 const pedidas=[...new Set(q.get('ruta').split('~'))].slice(0,12);await catalogo65.ruta.abrir(pedidas);
 const ids65=pedidas.filter(id=>byId.has(id)&&allowed(byId.get(id)));
 if(!ids65.length){message('La ruta no tiene lugares disponibles con tu capítulo.');return}
 if(stops.length&&!confirm('¿Reemplazar tu ruta actual por la compartida?'))return;
 const from=(q.get('desde')||'').split('~').map(Number);
 stops=ids65;origin=from.length===2&&bounds.contains(from)?from:null;trip65=null;drawTrip();showTrip()
}
window.addEventListener('hashchange',openLink65);

// ------------------------------------------------------------ cuenta ---
// Nombre de usuario: vive en los datos de la cuenta y se recuerda aquí para verlo junto a «My Leonida» hasta cerrar sesión.
const llaveUsuario7=key+'-usuario',usuarioVale7=s=>/^[\p{L}\d][\p{L}\d_.-]{2,15}$/u.test(s),reglaUsuario7='De 3 a 16 letras o números. También valen punto, guion y guion bajo.';
function usuario7(v){
 try{if(v===undefined)v=localStorage.getItem(llaveUsuario7)||'';else if(v)localStorage.setItem(llaveUsuario7,v);else localStorage.removeItem(llaveUsuario7)}catch{v||=''}
 $('usuario7').textContent=v&&usuarioVale7(v)?'@'+v:'';return v
}
usuario7();
const cloudBefore65=cloudSettings;cloudSettings=parent=>{
 cloudBefore65(parent);if(!cloudReady)return;
 if(session){
  const actual=session.user?.user_metadata?.username;if(actual&&usuarioVale7(actual))usuario7(actual);
  const caja=el('div','','nombre77'),n=el('input',''),di=el('p','');n.type='text';n.maxLength=16;n.autocomplete='username';n.value=actual||'';n.placeholder='Nombre de usuario';n.setAttribute('aria-label','Nombre de usuario');di.setAttribute('role','status');if(!actual)di.textContent='Elige un nombre de usuario para tu cuenta.';
  const b=btn('Guardar',async()=>{
   const v=n.value.trim();if(!usuarioVale7(v)){di.textContent=reglaUsuario7;return}if(busy)return;busy=true;b.disabled=true;
   try{const u=await api('/auth/v1/user','PUT',{data:{username:v}});session.user={...session.user,...(u?.id?u:{}),user_metadata:{...session.user.user_metadata,...u?.user_metadata,username:v}};usuario7(v);di.textContent='✓ Nombre guardado.'}
   catch(e){di.textContent=e.message==='Vuelve a iniciar sesión.'?e.message:'No se pudo guardar el nombre. Inténtalo más tarde.'}finally{busy=false;b.disabled=false}
  },caja,'primary');caja.prepend(n);const at=$('cloudStatus');at.after(caja,di);
  const salir=[...$('cloud').querySelectorAll('button')].find(b=>b.textContent==='Cerrar sesión'),antes=salir?.onclick;if(antes)salir.onclick=e=>{if(!busy)usuario7('');antes.call(salir,e)};
  return
 }
 const box=el('details','','account65');box.append(el('summary','Crear cuenta'));$('cloud').append(box);
 const field=(type,label,auto)=>{const i=el('input','');i.type=type;i.placeholder=label;i.setAttribute('aria-label',label);i.autocomplete=auto;box.append(i);return i};
 const quien7=field('text','Nombre de usuario','username');quien7.maxLength=16;quien7.autocapitalize='none';quien7.spellcheck=false;const mail=field('email','Correo','email'),pass=field('password','Contraseña nueva (8 o más)','new-password'),again=field('password','Repite la contraseña','new-password');
 box.append(el('p','Se guardan en tu cuenta los puntos, notas, favoritos y progreso del mapa y del catálogo. El territorio, la ruta y tus fichas propias siguen solo en este dispositivo.'));
 const state65=el('p','');state65.setAttribute('role','status');
 const make=btn('Crear cuenta',async()=>{
  if(busy)return;const email=mail.value.trim();
  const nombre=quien7.value.trim();if(!usuarioVale7(nombre)){state65.textContent='Elige un nombre de usuario. '+reglaUsuario7;return}
  if(!mail.checkValidity()||!email){state65.textContent='Escribe un correo válido.';return}
  if(pass.value.length<8){state65.textContent='Usa al menos 8 caracteres.';return}
  if(pass.value!==again.value){state65.textContent='Las contraseñas no coinciden.';return}
  busy=true;make.disabled=true;state65.textContent='Creando cuenta…';let created=false;
  try{
   const back=location.protocol==='https:'?'?redirect_to='+encodeURIComponent(location.origin+location.pathname):'';
   const r=await fetch(cloudConfig.url+'/auth/v1/signup'+back,{method:'POST',headers:{apikey:cloudConfig.publishable,'Content-Type':'application/json'},body:JSON.stringify({email,password:pass.value,data:{username:nombre}}),cache:'no-store',redirect:'error',signal:AbortSignal.timeout(15000)});
   const o=await r.json().catch(()=>({}));
   if(!r.ok)state65.textContent={signup_disabled:'El registro está cerrado en este proyecto.',weak_password:'La contraseña es demasiado débil.',user_already_exists:'Ese correo ya tiene cuenta. Inicia sesión.',email_exists:'Ese correo ya tiene cuenta. Inicia sesión.',over_email_send_rate_limit:'Se enviaron demasiados correos. Prueba más tarde.',over_request_rate_limit:'Demasiados intentos. Prueba más tarde.'}[o.error_code||o.code]||'No se pudo crear la cuenta.';
   else if(o.access_token&&o.user?.id){session=o;session.user.user_metadata={...session.user.user_metadata,username:nombre};usuario7(nombre);created=true}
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
 const place=()=>{const b=$('brand5').getBoundingClientRect(),q=$('lookup').getBoundingClientRect();if(!b.width||!q.width)return;const gap=q.left-b.right;box.classList.toggle('sin7',gap<34);const w=Math.min(30,Math.max(18,gap-16));box.style.setProperty('--w67',w+'px');box.style.setProperty('--x67',b.right+Math.max(8,Math.min(20,(gap-w)*.35))+'px');box.style.setProperty('--y67',b.top+b.height/2+'px')};
 new ResizeObserver(place).observe($('brand5'));addEventListener('resize',place);document.fonts?.ready.then(place);place();
 box.hidden=!on;show();return {get on(){return on},set}
})();
const settings67=settings;settings=()=>{
 settings67();const l=el('label','','switch'),i=el('input','');i.type='checkbox';i.checked=seal67.on;i.onchange=()=>seal67.set(i.checked);l.append(i,el('span','Emblema sobre el mapa'));
 const help=btn('❓ Cómo usar My Leonida',()=>{catalog.close();catalogo65.help()},results,'wide5');results.prepend(help);
 const at=[...results.children].find(e=>e.textContent.startsWith('Apariencia'));if(at)at.after(l);else results.append(l);
 results.querySelector('#chapter').nextElementSibling.after(catalogo65.spoilers7(()=>{const y=results.closest('dialog').scrollTop;openCatalog('settings');results.closest('dialog').scrollTop=y},true))
};
// ------------------------------------------------------- puntos propios ---
// El mapa se mueve con normalidad. Para crear un punto hay que pedirlo: botón «Añadir punto»,
// clic derecho en PC o mantener pulsado en teléfono. El icono separa los puntos por categoría.
const star7='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 1.800 3.100 6.500 7.100.950-5.200 4.950 1.300 7.050L12 17.800l-6.300 3.450L7 14.200 1.800 9.250l7.100-.950z" fill="COLOR" stroke="#fff" stroke-width="1.600" stroke-linejoin="round"/></svg>';
const looks7={pin:['Marcador','📍','Personalizado'],estrella:['Estrella','★','Personalizado'],casa:['Casa o base','🏠','Base'],mision:['Misión','🎯','Misión'],gema:['Coleccionable','💎','Coleccionable'],peligro:['Peligro','⚠️','Peligro'],dinero:['Dinero','💰','Personalizado'],arma:['Arma','🔫','Personalizado'],carro:['Vehículo','🚗','Personalizado'],moto:['Moto','🏍️','Personalizado'],barco:['Barco','🚤','Personalizado'],aereo:['Aéreo','🚁','Personalizado'],tienda:['Tienda','🛒','Personalizado'],foto:['Foto','📸','Personalizado'],pesca:['Pesca','🎣','Personalizado'],cita:['Cita','❤️','Personalizado'],animal:['Animal','🐊','Personalizado'],duda:['Por investigar','❓','Personalizado']};
const tints7=[['#ffd23f','Amarillo'],['#ff8bc4','Rosa'],['#ff5d5d','Rojo'],['#ff9f45','Naranja'],['#5fe08a','Verde'],['#56c7ff','Azul'],['#b78bff','Morado'],['#f4f1f6','Blanco']];
const lookOf7=p=>Object.hasOwn(looks7,p.icon)?p.icon:Object.keys(looks7).find(k=>k!=='estrella'&&looks7[k][2]===p.category)||'pin',tintOf7=p=>p.color||(p.icon==='estrella'?tints7[0][0]:colors[p.category]);
const badge7=p=>{const k=lookOf7(p),s=el('span','','mine7');s.style.setProperty('--c',tintOf7(p));s.setAttribute('aria-hidden','true');if(k==='estrella'){s.classList.add('star7');s.innerHTML=star7.replace('COLOR',tintOf7(p))}else s.textContent=looks7[k][1];return s};
const place7=()=>{panel.close();picking=false;moving={};$('cancel').hidden=false;message('Toca el lugar donde va el punto',true)};
let filter7='';
render=()=>{
 markers.clearLayers();$('count').textContent=points.length;const list=$('list');list.replaceChildren();
 const by=new Map();for(const p of points){const k=lookOf7(p);if(!by.has(k))by.set(k,[]);by.get(k).push(p)}
 if(filter7&&!by.has(filter7))filter7='';
 if(!points.length)list.append(el('p','Todavía no tienes puntos. Pulsa «Añadir punto» y toca el mapa.'));
 if(by.size>1){const c=el('div','','chips7');c.setAttribute('role','group');c.setAttribute('aria-label','Filtrar mis puntos');list.append(c);for(const k of ['',...by.keys()]){const b=btn(k?looks7[k][1]+' '+looks7[k][0]:'Todos',()=>{filter7=k;render()},c,'');b.setAttribute('aria-pressed',filter7===k)}}
 for(const [k,rows] of by){
  if(!filter7||filter7===k){
   const h=el('h3',looks7[k][1]+' '+looks7[k][0]);h.append(el('small',rows.length));list.append(h);
   for(const p of rows){
    const r=el('div','','own7'),go=btn('',()=>{panel.close();map.setView(coord(p),Math.max(map.getZoom(),4.6),{animate:false})},r,''),t=el('span',''),n=el('b',p.name);t.translate=false;t.append(n);if(p.note)t.append(el('small',p.note));go.append(badge7(p),t);go.setAttribute('aria-label','Ver en el mapa: '+p.name);
    btn('✏️',()=>{panel.close();openPoint(p)},r,'').setAttribute('aria-label','Editar '+p.name);
    btn('🗑️',()=>{if(confirm('¿Borrar «'+p.name+'»?'))try{save(points.filter(q=>q.id!==p.id));message('Punto eliminado')}catch(e){$('status').textContent=e.message}},r,'').setAttribute('aria-label','Borrar '+p.name);list.append(r)
   }
  }
  for(const p of rows){
   const m=L.marker(coord(p),{title:p.name,bubblingMouseEvents:false,icon:L.divIcon({className:'',iconSize:[40,46],iconAnchor:[20,k==='estrella'?22:44],html:badge7(p).outerHTML})}).addTo(markers);
   m.on('click',()=>openPoint(p));m.getElement()?.setAttribute('aria-label',p.name+' · '+looks7[k][0])
  }
 }
};
{
 $('heading').textContent='Mis puntos marcados';const add=btn('📍 Añadir punto',place7,panel,'primary wide5');$('list').before(add);
 const plus=el('button','📍');plus.id='add7';plus.title='Añadir punto';plus.setAttribute('aria-label','Añadir punto');plus.onclick=place7;$('zoom').prepend(plus);
 cat.closest('label').style.display='none';
 const field=(name,cls)=>{const f=el('fieldset','','pick7'),g=el('div','',cls);f.append(el('legend',name),g);$('move').before(f);return g};
 const icons=field('Icono · separa tus puntos por categoría','looks7'),dots=field('Color','dots7');
 const paint7=()=>{for(const b of icons.children)b.setAttribute('aria-pressed',b.dataset.k===lookOf7(active));for(const b of dots.children)b.setAttribute('aria-pressed',b.dataset.k===tintOf7(active));icons.children[1].innerHTML=star7.replace('COLOR',tintOf7({...active,icon:'estrella'}))};
 for(const [k,[name,sign,old]] of Object.entries(looks7)){const b=btn(sign,()=>{active.icon=k;active.color??=tintOf7(active);cat.value=old;paint7()},icons,'');b.type='button';b.dataset.k=k;b.title=name;b.setAttribute('aria-label',name)}
 for(const [c,name] of tints7){const b=btn('',()=>{active.icon??=lookOf7(active);active.color=c;paint7()},dots,'');b.type='button';b.dataset.k=c;b.title=name;b.setAttribute('aria-label',name);const i=el('i','');i.style.setProperty('--c',c);b.append(i)}
 // Se edita una copia: cancelar no deja cambios a medias.
 const before=openPoint;openPoint=p=>{p={...p};if(!p.id&&!p.icon&&!p.category){p.icon='pin';p.color=tints7[1][0];p.category='Personalizado'}before(p);paint7()};
 map.on('contextmenu',({latlng:l})=>{if(!bounds.contains(l)||picking)return;$('cancel').click();openPoint({x:l.lng/W,y:-l.lat/H})})
}
render();
// ------------------------------------------------- ocultar la interfaz ---
const eye67='<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>';
function clean67(on){document.body.classList.toggle('clean67',on);back67.hidden=!on;(on?back67:hide67).focus({preventScroll:true});if(on)message('Toca el ojo para volver a mostrar la interfaz')}
const hide67=el('button','');hide67.id='hide67';hide67.innerHTML=art65.svg(eye67+'<path d="M4 20 20 4"/>');hide67.setAttribute('aria-label','Ocultar interfaz');hide67.title='Ocultar interfaz';hide67.onclick=()=>clean67(true);$('zoom').append(hide67);
const back67=el('button','');back67.id='show67';back67.hidden=true;back67.innerHTML=art65.svg(eye67);back67.setAttribute('aria-label','Mostrar interfaz');back67.title='Mostrar interfaz';back67.onclick=()=>clean67(false);document.body.append(back67);
// ---------------------------------------- pantalla completa y escritorio ---
// Una laptop táctil puede decir que su puntero principal es el dedo: basta con que tenga ratón y no sea un teléfono o tableta.
const pc7=matchMedia('(any-pointer: fine)').matches&&!/iPhone|iPad|iPod|Android/i.test(navigator.userAgent)&&!(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1),app7=()=>['standalone','window-controls-overlay'].some(m=>matchMedia('(display-mode: '+m+')').matches);
const full7=el('button','');full7.id='full7';full7.innerHTML=art65.svg('<rect x="2" y="4" width="20" height="14" rx="2"/><path d="M8 21h8M14 8h4v4M18 8l-4 4M10 14H6v-4M6 14l4-4"/>');full7.hidden=!pc7||!document.fullscreenEnabled;$('hide67').before(full7);
const toggle7=()=>{(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>message('Este navegador no permite la pantalla completa. Prueba con F11.'))};full7.onclick=toggle7;
const state7=()=>{const on=!!document.fullscreenElement,t=on?'Salir de pantalla completa':'Pantalla completa';full7.setAttribute('aria-label',t);full7.title=t+' (F)';full7.setAttribute('aria-pressed',on);if(on)message('Pulsa F o Escape para salir de pantalla completa')};document.addEventListener('fullscreenchange',state7);state7();
addEventListener('keydown',e=>{if(!full7.hidden&&(e.key==='f'||e.key==='F')&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!e.target.closest?.('input,textarea,select,[contenteditable]')){e.preventDefault();toggle7()}});
const desk7=el('dialog','');desk7.id='desk7';desk7.setAttribute('aria-label','Instalar en la computadora');document.body.append(desk7);
function desktop7(){
 desk7.replaceChildren();const h=el('header','');h.append(el('h2','App de escritorio'));const x=btn('×',()=>desk7.close(),h,'close');x.setAttribute('aria-label','Cerrar');desk7.append(h);
 if(app7())desk7.append(el('p','Ya estás usando My Leonida como app de escritorio.'));
 else{
  desk7.append(el('p','My Leonida se instala desde el navegador: tiene su icono, se abre en su propia ventana y guarda lo que ya abriste para usarlo sin conexión. No hay que descargar un .exe.'));
  if(window.instalar7){btn('⬇ Instalar ahora',async()=>{const e=window.instalar7;window.instalar7=null;e.prompt();const r=await e.userChoice.catch(()=>null);if(r?.outcome==='accepted'){desk7.close();message('My Leonida se está instalando')}else desktop7()},desk7,'primary wide5')}
  const guides={Edge:['Abre el menú ⋯ de Edge.','Elige Más herramientas → Aplicaciones → Instalar este sitio como aplicación.','Marca anclar al escritorio o a la barra de tareas si quieres.'],Chrome:['Pulsa el icono de instalar en la barra de direcciones.','Si no aparece, abre el menú ⋮ → Enviar, guardar y compartir → Instalar página como app.','Confirma con Instalar.'],Safari:['En Mac, abre el menú Archivo.','Elige Agregar al Dock.','Confirma con Agregar.'],Firefox:['Puede no ofrecer la instalación en tu versión. Usa Edge o Chrome para tener la app.','En Firefox puedes usar la pantalla completa con F11.']};
  const ua=navigator.userAgent,mine=/Edg\//.test(ua)?'Edge':/Firefox/.test(ua)?'Firefox':/Chrome/.test(ua)?'Chrome':/Safari/.test(ua)?'Safari':'Chrome',steps=el('ol','');
  desk7.append(el('h3','Pasos según tu navegador'));options65(desk7,'Navegador',Object.keys(guides).map(k=>[k,k]),mine,k=>steps.replaceChildren(...guides[k].map(s=>el('li',s))));steps.replaceChildren(...guides[mine].map(s=>el('li',s)));desk7.append(steps);
  desk7.append(el('h3','Conserva tu progreso'),el('p','Instálala desde el mismo navegador que usas ahora y verás tus puntos y avance. Si cambias de navegador, usa Puntos → Exportar e Importar.'))
 }
 if(!desk7.open)desk7.showModal();desk7.scrollTop=0
}
// Aviso en PC, una sola vez, cuando el navegador confirma que se puede instalar.
const avisoPC7=()=>{
 const k=key+'-install-pc-v1';try{if(localStorage.getItem(k))return}catch{return}
 if(!pc7||app7()||!window.instalar7||document.querySelector('.offer62'))return;
 const bar=el('aside','','offer62');bar.id='instalaPC7';bar.setAttribute('aria-label','Instalación de My Leonida');const fuera=()=>{bar.remove();try{localStorage.setItem(k,'1')}catch{}};
 bar.append(el('strong','Instala My Leonida en tu computadora'));btn('Instalar',()=>{fuera();desktop7()},bar,'primary');btn('×',fuera,bar,'').setAttribute('aria-label','Ocultar aviso de instalación');document.body.append(bar);addEventListener('appinstalled',fuera,{once:true})
};
addEventListener('instalar7',()=>{if(desk7.open)desktop7();else avisoPC7()});setTimeout(avisoPC7);addEventListener('appinstalled',()=>{window.instalar7=null;if(desk7.open)desktop7()});
const settings7=settings;settings=()=>{
 settings7();if(!pc7)return;const row=el('div','','row');const at=results.querySelector('.lang7')||results.firstElementChild;at.after(row);
 if(!full7.hidden)btn('🖥️ '+(document.fullscreenElement?'Salir de pantalla completa':'Pantalla completa'),()=>{catalog.close();toggle7()},row,'');btn('💻 Instalar en la computadora',()=>{catalog.close();desktop7()},row,'')
};
addEventListener('keydown',e=>{if(e.key==='Escape'&&!back67.hidden&&!document.querySelector('dialog[open]'))clean67(false)});
// ------------------------------------------ lanzamiento: reportes, privacidad y bienvenida ---
const avisos7='https://github.com/Acontrerascg/mi-mapa-gta6/issues/new';
// Abre un aviso ya relleno. Solo lleva datos de la ficha o del punto; nunca notas ni puntos propios.
function reportar7(que,datos=[]){
 const u=new URL(avisos7);u.searchParams.set('title','Error: '+que);
 u.searchParams.set('body',['**¿Qué está mal?**','','','**¿Cómo lo sabes?** (captura o enlace)','','','---',...datos,'Versión: '+version65+' · Idioma: '+document.documentElement.lang,'_Este aviso es público. No escribas datos personales._'].join('\n'));
 window.open(u,'_blank','noopener')
}
const mark7=btn('⚑ Reportar un error',()=>reportar7(chosen.title,['Punto: '+chosen.id,'Coordenadas: '+chosen.x.toFixed(2)+', '+chosen.y.toFixed(2)]),info,'wide5');mark7.id='reportar7';
const aviso7=el('dialog','');aviso7.id='aviso7';aviso7.setAttribute('aria-labelledby','avisoTitulo7');document.body.append(aviso7);
function privacidad7(){
 aviso7.replaceChildren();const h=el('header',''),t=el('h2','Privacidad y aviso legal');t.id='avisoTitulo7';h.append(t);const x=btn('×',()=>aviso7.close(),h,'close');x.setAttribute('aria-label','Cerrar');aviso7.append(h);
 const add=(titulo,...textos)=>{aviso7.append(el('h3',titulo));for(const p of textos)aviso7.append(el('p',p))};
 add('Aviso legal','My Leonida es un proyecto de fans, gratuito y no oficial. No tiene relación con Rockstar Games ni con Take-Two Interactive, que son dueños del juego, sus marcas y sus imágenes.','Los datos vienen de la comunidad y pueden tener errores.');
 add('Lo que se queda en tu dispositivo','Tus puntos, notas, favoritos, progreso y ajustes se guardan en este navegador. Sin cuenta, nadie más los recibe.');
 add('Si creas una cuenta','Se guardan tu correo, tu nombre de usuario, tu contraseña protegida y una copia de tus puntos, notas, favoritos y progreso. Sirven solo para sincronizar tus dispositivos. El servicio que los aloja es Supabase.','Puedes borrar la cuenta y su copia cuando quieras en Ajustes, con la sesión iniciada.');
 add('Otros sitios','La página está en GitHub Pages. El mapa y las fotos se cargan desde GitHub, Open GTA 6 Map y GTA6Help. Como cualquier sitio web, esos servicios reciben tu dirección IP al pedir una imagen.','My Leonida no tiene anuncios ni herramientas de análisis.');
 add('Preguntas y errores','Escríbenos con «Reportar un error». Los avisos son públicos en GitHub y necesitas una cuenta de GitHub. No incluyas datos personales.');
 btn('⚑ Reportar un error',()=>reportar7('general'),aviso7,'wide5');
 if(!aviso7.open)aviso7.showModal();aviso7.scrollTop=0
}
aviso7.onclick=e=>{if(e.target===aviso7)aviso7.close()};
const settingsAntes7=settings;settings=()=>{
 settingsAntes7();const box=el('section','','acerca7');results.append(box);box.append(el('h3','Acerca de My Leonida'),el('p','Mapa de fans gratuito, sin relación con Rockstar Games.'));
 const row=el('div','','row');box.append(row);btn('⚑ Reportar un error',()=>reportar7('general'),row,'');btn('Privacidad y aviso legal',()=>{catalog.close();privacidad7()},row,'');
 // Plegado al final de todo. CC BY 4.0 pide autor, enlace a la licencia y cambios hechos.
 const more=el('details','','creditos7');more.append(el('summary','Licenses & Credits'));more.lang='en';box.append(more);
 // Está al final: al abrirse sube hasta arriba para que se vea el contenido.
 more.ontoggle=()=>{if(more.open)results.scrollTo({top:results.scrollTop+more.getBoundingClientRect().top-results.getBoundingClientRect().top-6,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})};
 const enlace=(t,u)=>{const link=el('a',t);link.href=u;link.target='_blank';link.rel='noopener noreferrer';return link},cc=['CC BY 4.0','https://creativecommons.org/licenses/by/4.0/'],txt='./LICENCIAS.txt';
 for(const [titulo,autor,fuente,licencia,cambios,aviso] of [
  ['Map, names, 3D models and terrain','GTADB.ORG and contributors','https://github.com/rolux/gtadb.org',cc,'Coordinates, colors, geometry and terrain adapted for My Leonida.','Copyright (C) 2025-2026 GTADB.ORG and contributors'],
  ['Places and map data','Open GTA 6 Map (fbritoferreira)','https://github.com/fbritoferreira/gta6',cc,'Selection, translation and grouping adapted.','Copyright (c) 2026 fbritoferreira and contributors'],
  ['Vehicles, weapons, encounters and other points','GTAVIMap by jeanropke','https://jeanropke.github.io/GTAVIMap/',['Reuse allowed by its author','https://jeanropke.github.io/GTAVIMap/'],'Selected, translated and grouped. Its data may be reused, subject to the rights of the game’s owners. Its code is not used.','Location data: GTAVIMap by jeanropke'],
  ['Encounter and entrance areas','GTA6Help','https://gta6help.com/map/data/',cc,'Areas selected and translated for 81 entries. The license covers only that map data. It does not cover the clothing catalog, which is cited as a source on each entry, or game images.','Copyright 2026 GTA6Help'],
  ['Web map adaptation','ViceRoute (lociAI and contributors)','https://github.com/lociAI/gta6-leonida-community-map',['MIT',txt],'Base of the interactive map, redesigned and extended for My Leonida.','Copyright (c) lociAI and contributors'],
  ['Interactive map','Leaflet','https://leafletjs.com',['BSD 2-Clause',txt],'Version 1.6.0, re-minified for this page.','(c) 2010-2019 Vladimir Agafonkin, 2010-2011 CloudMade'],
  ['3D roofs','earcut 2.2.4 (Mapbox)','https://github.com/mapbox/earcut',['ISC',txt],'Unmodified.','Copyright (c) 2016, Mapbox'],
  ['Barlow typeface','The Barlow Project Authors','https://github.com/jpt/barlow',['SIL Open Font License 1.1',txt],'Unmodified.','Copyright 2017 The Barlow Project Authors'],
  ['Outfit typeface','The Outfit Project Authors','https://github.com/Outfitio/Outfit-Fonts',['SIL Open Font License 1.1',txt],'Unmodified.','Copyright 2021 The Outfit Project Authors']
 ]){
  more.append(el('h4',titulo));const lista=el('dl','');more.append(lista);
  for(const [k,v] of [['Author and source',enlace(autor,fuente)],['License',enlace(...licencia)],['Changes',cambios],['Copyright',aviso]]){const dd=el('dd','');dd.append(v);lista.append(el('dt',k),dd)}
 }
 more.append(el('h4','Game images'),el('p','Grand Theft Auto, its trademarks and the game images belong to Rockstar Games and Take-Two Interactive. They are not covered by these licenses. Screenshots are loaded from Open GTA 6 Map and GTA6Help.'));
 const todo=el('p','');todo.append(enlace('Full license texts',txt));more.append(todo);
 // Notas de cada versión: cortas y para quien usa la app.
 const notas=el('details','','creditos7 notas7');notas.append(el('summary','Notas de versión'));box.append(notas);
 for(const [i,[v,lineas]] of versiones7.entries()){const d=el('details',''),h=el('summary','Versión '+v);d.append(h);if(!i){d.open=true;h.append(el('small','Actual'))}const u=el('ul','');for(const l of lineas)u.append(el('li',l));d.append(u);notas.append(d)}
};
const versiones7=[
 ['8.3',['Toda la ropa que no se vende dice cómo se consigue.','Tres tiendas nuevas en el mapa.','Abre y se actualiza descargando mucho menos.','Mapa y 3D más ligeros.']],
 ['8.2',['Casi toda la ropa que no se vende dice ahora cómo se consigue.','Más de 20 tiendas nuevas en el mapa muestran lo que venden.','Precios nuevos de placas, kits, capós y diseños.','Estadísticas más exactas en carros y armas.']],
 ['8.1',['Crea tu propio outfit y mira en el mapa dónde comprar cada prenda.','Todos los colores de la ropa, con su precio y su tienda.','Más opciones para personalizar carros.','Estadísticas en los builds de carros y armas.','Calles, autopistas y senderos mejor trazados, y rutas que los siguen.','Tres niveles de spoilers.','Fichas nuevas: prendas secretas y lugares nudistas.','Nuevo estilo Leonida Sunset.','Territorio más claro y preciso.']],
 ['8.0',['Llega Build: arma carros, armas y outfits.','Barra de abajo nueva.','Más tiendas con su ropa.','Volver te deja justo donde estabas.']],
 ['7.2',['El zoom en 3D va hacia tus dedos.','Casas con mejor forma.','Tiendas con fotos.']],
 ['7.1',['Misiones con todos sus puntos en una sola ficha.','Marcadores en 3D.','Tú eliges cuántos nombres muestra el mapa.']],
 ['7.0',['La Guía, con catálogo y consejos.','Español e inglés.','Tus puntos con iconos y colores.']],
 ['6.0',['Edificios en 3D y tres niveles de calidad.','Estilo Game Style.']],
 ['5.0',['Territorio: pinta por dónde pasaste.','Miles de lugares nuevos y búsqueda.','Diseño nuevo para el teléfono.']],
 ['4.0',['Rutas con varias paradas.','Cuenta para guardar tu progreso.','Funciona sin conexión.']]
];
// Borrar la cuenta necesita la función de supabase-borrar-cuenta.sql en el proyecto.
const cloudAntes7=cloudSettings;cloudSettings=parent=>{
 cloudAntes7(parent);if(!session)return;
 const box=el('details','','borrar7');box.append(el('summary','Borrar mi cuenta'));$('cloud').append(box);
 box.append(el('p','Se borran para siempre tu correo y la copia de la nube. Lo que hay en este dispositivo no se toca.'));
 const word=el('input','');word.placeholder='Escribe BORRAR';word.setAttribute('aria-label','Escribe BORRAR para confirmar');word.autocomplete='off';word.maxLength=12;box.append(word);
 const say=el('p','');say.setAttribute('role','status');
 const go=btn('Borrar mi cuenta para siempre',async()=>{
  if(busy||!session||word.value.trim().toUpperCase()!=='BORRAR')return;
  busy=true;go.disabled=true;say.textContent='Borrando…';let gone=false;
  try{
   const r=await fetch(cloudConfig.url+'/rest/v1/rpc/borrar_mi_cuenta',{method:'POST',headers:{apikey:cloudConfig.publishable,Authorization:'Bearer '+session.access_token,'Content-Type':'application/json'},body:'{}',cache:'no-store',redirect:'error',signal:AbortSignal.timeout(15000)});
   gone=r.ok;if(!gone)say.textContent=r.status===401?'La sesión caducó. Inicia sesión otra vez y repite.':r.status===404?'El borrado todavía no está activado en el servidor. Avísanos con «Reportar un error», sin escribir tu correo.':'No se pudo borrar. Inténtalo más tarde.'
  }catch{say.textContent='Sin conexión con el servicio. Tu cuenta puede seguir activa.'}
  finally{busy=false;go.disabled=word.value.trim().toUpperCase()!=='BORRAR'}
  if(gone){usuario7('');session=baseline=version=conflict=null;clearTimeout(cloudTimer);openCatalog('settings');message('Cuenta borrada. Tus puntos siguen en este dispositivo.')}
 },box,'danger');go.disabled=true;word.oninput=()=>go.disabled=word.value.trim().toUpperCase()!=='BORRAR';box.append(say)
};
// Primera apertura: pregunta por el capítulo. Antes se entraba en el 3 y se ocultaban miles de puntos sin avisar,
// así que también se pregunta una vez a quien sigue con ese ajuste de fábrica. Los demás conservan el suyo.
const hola7=el('dialog','');hola7.id='hola7';hola7.setAttribute('aria-labelledby','holaTitulo7');document.body.append(hola7);
const holaKey7=key+'-bienvenida';
function bienvenida7(){
 let done=null;try{done=localStorage.getItem(holaKey7)}catch{return}
 if(done==='1'||done===null&&oldPrefs.opts&&!(opts.chapter===3&&!opts.unknown)||document.querySelector('dialog[open]'))return;
 const mark=v=>{try{localStorage.setItem(holaKey7,v)}catch{}};mark('0');
 const t=el('h2','¿Por qué capítulo vas?');t.id='holaTitulo7';
 // Primero el idioma: al elegir otro, la página se recarga en ese idioma y vuelve a esta pregunta.
 const lengua=el('section','','lang7');lengua.append(el('h3','Idioma · Language'));options65(lengua,'Idioma',[['es','Español'],['en','English']],document.documentElement.lang==='en'||(()=>{try{return localStorage.getItem(key+'-idioma')==='en'}catch{}})()?'en':'es',v=>en7.set(v));
 hola7.replaceChildren(lengua,t,el('p','Así My Leonida no te arruina la historia. Lo confirmado para después queda oculto: es el nivel Balanceado, el recomendado. En Ajustes puedes pasar a Extremo o a Ver todo. Los pasos de las misiones se abren solo si los tocas.'));
 const pick=(c,texto)=>{if(opts.chapter)opts.capAnt=opts.chapter;opts.chapter=c;opts.unknown=true;opts.catUnknown='show';mark('1');applyFilters();hola7.close();message(texto)};
 const grid=el('div','','caps7');hola7.append(grid);
 for(const c of [1,2,3,4,5]){const b=btn(String(c),()=>pick(c,'Listo. Cámbialo en Ajustes cuando avances de capítulo.'),grid,'');b.setAttribute('aria-label','Capítulo '+c)}
 btn('Ya la terminé, mostrar todo',()=>pick(0,'Listo. Se muestra todo el mapa.'),hola7,'wide5 primary');
 hola7.append(el('p','Puedes cambiarlo cuando quieras en Ajustes.'));
 const foot=el('footer','');hola7.append(foot);foot.append(el('small','Mapa de fans gratuito, sin relación con Rockstar Games.'));btn('Privacidad',privacidad7,foot,'');
 // Cerrarla sin elegir deja los ajustes como estaban; vuelve a preguntar la próxima vez.
 hola7.showModal()
}
// iPhone: la app instalada con el estilo actual empieza debajo de la barra de estado. Una franja opaca arriba
// evita que iOS 26 difumine la cabecera. Las instalaciones viejas conservan su estilo hasta volver a añadirse.
if(navigator.standalone===true){
 const probe=el('div','');probe.style.cssText='position:fixed;visibility:hidden;padding-top:env(safe-area-inset-top,0px)';document.body.append(probe);
 const franja=()=>document.documentElement.classList.toggle('franja7',parseFloat(getComputedStyle(probe).paddingTop)<1&&innerHeight>innerWidth);
 const f=el('div','');f.id='franja7';f.setAttribute('aria-hidden','true');document.body.prepend(f);document.documentElement.classList.add('ios7');franja();addEventListener('resize',franja)
}
// ------------------------------------------ marcadores en la vista 3D ---
// Los mismos que en 2D: capas, fichas de la Guía y puntos propios. El palito señala el suelo en el lugar exacto.
if(window.vista7){
 const v=vista7,box=el('div','');box.id='pines7';v.canvas.after(box);
 let on=true,all=null,groups=[],last=0;
 const colores=['#75ede1','#ffb469','#ff92c8','#f6dd77','#8ee59a','#c39aff','#89bfff'];
 const toggle3=btn('',()=>{on=!on;box.hidden=!on;toggle3.setAttribute('aria-pressed',on);all=null;v.schedule()},v.menu,'');
 toggle3.innerHTML='<i aria-hidden="true">📍</i><span>Puntos</span>';toggle3.title='Puntos en 3D';toggle3.setAttribute('aria-label','Puntos en 3D');toggle3.setAttribute('aria-pressed','true');v.antes.before(toggle3);
 function reunir(){
  const out=[],enabled=new Set(opts.only);
  for(const p of locations){
   if(!opts.stars&&!enabled.has(p.g)||!eligible(p)||catalogo65.tapa(p))continue;
   out.push({x:p.pos[1],y:-p.pos[0],p,ok:found.has(p.id),titulo:labels[p.g]+' '+p.n+(p.poi?' · '+p.title:''),abrir:()=>detail(p)})
  }
  out.push(...catalogo65.marcas());
  if(opts.personal)for(const m of points)out.push({x:m.x*W,y:m.y*H,m,titulo:m.name,abrir:()=>openPoint(m)});
  return out
 }
 function dibujo(q){
  if(q.m)return badge7(q.m);
  const i=el('i','','tag '+(q.f?'glow65':q.p.g>2?'extraPin':'g'+q.p.g)+(q.ok?' hecho7':''));
  if(q.num){i.className='tag paso7'+(q.ok?' hecho7':'')+(q.sig?' sig7':'');i.textContent=q.num}else if(q.f)i.textContent=q.icono;else if(q.p.g>2)i.innerHTML=window.rosaArtwork?.[q.p.g]||symbols[q.p.g];else i.textContent=q.p.n;
  if(q.p?.poi){i.classList.add('new6');i.style.setProperty('--pin6',colores[families.indexOf(meta6[q.p.g-18][0])])}
  if(q.ok)i.append(el('b','✓','ok7'));return i
 }
 function agrupar(){
  last=performance.now();all||=reunir();const w=v.d.clientWidth,h=v.d.clientHeight,cell=46,grid=new Map();groups=[];
  for(const q of all){
   const [X,Y]=v.punto(q.x,q.y);if(X<-50||X>w+50||Y<-20||Y>h+70)continue;
   const i=Math.floor(X/cell),j=Math.floor(Y/cell);let g;
   for(let a=i-1;a<=i+1&&!g;a++)for(let b=j-1;b<=j+1&&!g;b++)g=grid.get(a+','+b)?.find(k=>Math.hypot(k.X-X,k.Y-Y)<cell);
   if(g){g.items.push(q);continue}
   g={X,Y,x:q.x,y:q.y,items:[q]};groups.push(g);const k=i+','+j;if(!grid.has(k))grid.set(k,[]);grid.get(k).push(g)
  }
  box.replaceChildren(...groups.map(g=>{
   const one=g.items.length===1,b=el('button','','pin7'),name=one?g.items[0].titulo+(g.items[0].ok?' · hecho':''):g.items.length+' lugares';
   b.type='button';b.title=name;b.setAttribute('aria-label',name);const nums=!one&&g.items.every(q=>q.num)?(g.items.every(q=>q.ok)?g.items:g.items.filter(q=>!q.ok)).map(q=>q.num):null;b.append(one?dibujo(g.items[0]):nums?el('i',nums.length<3?nums.join('·'):nums[0]+'+','tag paso7'+(g.items.some(q=>q.sig)?' sig7':g.items.every(q=>q.ok)?' hecho7':'')):el('i','+'+g.items.length,'tag group'));b.onclick=()=>tocar(g);g.b=b;return b
  }));
  colocar()
 }
 function colocar(){for(const g of groups){const [X,Y]=v.punto(g.x,g.y);g.X=X;g.Y=Y;g.b.style.transform='translate3d('+X.toFixed(1)+'px,'+Y.toFixed(1)+'px,0)';g.b.style.zIndex=Math.round(Y)+100}}
 function tocar(g){
  if(g.items.length===1){g.items[0].abrir();return}
  const X=g.items.map(q=>q.x),Y=g.items.map(q=>q.y),a=Math.min(...X),b=Math.max(...X),c=Math.min(...Y),e=Math.max(...Y);
  const z=Math.min(v.d.clientWidth*.55/Math.max(b-a,.01),v.d.clientHeight*.4/Math.max((e-c)*Math.cos(v.inclinacion),.01),v.escala*6,160);
  if(z>v.escala*1.2){v.ir((a+b)/2,(c+e)/2,z);return}
  openCatalog('cluster');results.replaceChildren();let k=0;const mas7=()=>{for(const q of g.items.slice(k,k+=80))btn((q.ok?'✓ ':'')+q.titulo,()=>{catalog.close();q.abrir()},results);if(k<g.items.length){const b=btn('Ver más · '+(g.items.length-k),()=>{b.remove();mas7()},results)}};mas7()
 }
 v.mover=()=>{if(on&&v.d.open)colocar()};
 v.pintar=()=>{if(on&&(!v.ocupado||performance.now()-last>160))agrupar();else if(on)colocar()};
 v.amplio=()=>catalogo65.elegidas();
 // Un toque corto abre el marcador; arrastrar o pellizcar encima sigue moviendo el mapa.
 let tap=null;
 v.canvas.addEventListener('pointerdown',e=>{tap=tap||!e.isPrimary?null:{x:e.clientX,y:e.clientY,t:e.timeStamp}});
 v.canvas.addEventListener('pointercancel',()=>tap=null);
 v.canvas.addEventListener('pointerup',e=>{
  const t=tap;tap=null;if(!on||!t||e.timeStamp-t.t>600||Math.hypot(e.clientX-t.x,e.clientY-t.y)>9)return;
  let best=27,hit=null;for(const g of groups){const n=Math.hypot(g.X-e.clientX,g.Y-32-e.clientY);if(n<best){best=n;hit=g}}
  if(hit)tocar(hit)
 });
 const renew=()=>{all=null;if(v.d.open)v.schedule()},refresh3=refresh,render3=render;
 refresh=()=>{refresh3();renew()};render=()=>{render3();renew()};
 v.d.addEventListener('close',()=>{groups=[];all=null;box.replaceChildren()})
}
// ------------------------------------------ volver arriba en listas largas ---
// Safari no avisa a la página cuando se toca la barra de estado: solo sube el documento principal. Con una lista
// abierta, el documento baja 2 px sin que se note; cuando iOS lo sube, se sube la lista.
{
 const up=el('button','↑','arriba7');up.type='button';up.hidden=true;up.setAttribute('aria-label','Volver arriba');
 const ios=/iP(hone|ad|od)/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1,root=document.documentElement;
 let list=null,tall=null,armed=0,quiet=0,fingers=0;
 const topOf=q=>q.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches||q.scrollTop>6000?'auto':'smooth'});
 const disarm=()=>{if(!tall)return;tall.remove();tall=null;armed=0;root.classList.remove('toque7');scrollTo(0,0)};
 const arm=()=>{if(!ios||tall)return;tall=el('div','');tall.id='alto7';document.body.append(tall);root.classList.add('toque7');scrollTo(0,2);armed=Date.now()};
 const hide=()=>{up.remove();up.hidden=true;list=null;disarm()};
 up.onclick=()=>{if(list)topOf(list)};
 document.addEventListener('scroll',e=>{
  const q=e.target;
  if(q===document){
   if(tall&&list&&scrollY<=0&&!fingers&&Date.now()-armed>400&&Date.now()-quiet>500&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName))topOf(list);
   if(tall&&scrollY<=0)setTimeout(()=>{if(tall&&scrollY<=0){scrollTo(0,2);armed=Date.now()}},500);
   return
  }
  const box=q.closest?.('dialog[open]');if(!box||q.clientHeight<200||q.tagName==='TEXTAREA')return;
  if(q.scrollTop<q.clientHeight){if(list===q)hide();return}
  list=q;if(q.lastElementChild!==up)q.append(up);
  up.hidden=false;arm()
 },{capture:true,passive:true});
 addEventListener('touchstart',e=>fingers=e.touches.length,{capture:true,passive:true});
 for(const n of ['touchend','touchcancel'])addEventListener(n,e=>{fingers=e.touches.length;quiet=Date.now()},{capture:true,passive:true});
 addEventListener('resize',()=>quiet=Date.now());
 for(const box of document.querySelectorAll('dialog')){
  box.addEventListener('close',hide);
  // Tocar la cabecera también sube la lista.
  box.addEventListener('click',e=>{if(e.target.closest('header,.grip5')&&!e.target.closest('button,input,select,a')&&list&&box.contains(list))topOf(list)})
 }
}
// ------------------------------------------ versión nueva ---
// El enlace es siempre el mismo. Al abrir o volver a la app se busca una versión nueva. Si la persona aún no ha
// tocado nada se recarga sola; si ya está usándola, se ofrece un botón para no interrumpirla.
if('serviceWorker' in navigator&&location.protocol!=='file:'){
 const sw=navigator.serviceWorker;let before=!!sw.controller,used=false,last=0;
 for(const n of ['pointerdown','keydown'])addEventListener(n,()=>used=true,{capture:true,passive:true});
 const check=()=>{if(Date.now()-last<60000)return;last=Date.now();sw.ready.then(r=>r.update()).catch(()=>{})};
 const recent=()=>{try{const n=+sessionStorage.getItem('leonida-recarga')||0;return Date.now()-n<60000}catch{return true}};
 const reload=()=>{try{sessionStorage.setItem('leonida-recarga',Date.now())}catch{}location.reload()};
 sw.addEventListener('controllerchange',()=>{
  if(!before){before=true;return}
  if(!used&&!recent()){reload();return}
  if($('nueva7'))return;document.querySelector('.offer62')?.remove();
  const bar=el('aside','','offer62');bar.id='nueva7';bar.setAttribute('role','status');document.body.append(bar);bar.append(el('strong','Hay una versión nueva'));
  btn('Actualizar',reload,bar,'primary');btn('×',()=>bar.remove(),bar,'').setAttribute('aria-label','Cerrar aviso')
 });
 check();addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')check()})
}
// ---------------------------------------- volver al mismo sitio ---
// Si desde una lista se abre una ficha, un punto o un aviso, «‹» devuelve a esa lista en el mismo punto. Si lleva al mapa, queda un botón para volver.
{
 const padres=[[catalog,()=>results,'Volver a la lista'],[$('catalogo65'),()=>$('catalogo65'),'Volver a la ficha'],[$('panel'),()=>$('panel'),'Volver a Mis puntos'],[$('zone5'),()=>$('zone5'),'Volver a Territorio']];
 const hijos=[info,$('edit'),$('trip'),$('desk7'),$('aviso7'),$('phone62'),$('shade5')];
 const volver=el('div','');volver.id='volver7';volver.hidden=true;document.body.append(volver);
 const ir=btn('',()=>{const r=volver.r;volver.hidden=true;r?.()},volver,''),quitar=btn('×',()=>{volver.hidden=true},volver,'');quitar.setAttribute('aria-label','Quitar');
 let toque=0,origen=null,pend=null;
 addEventListener('pointerdown',()=>{toque++;origen=null},true);
 addEventListener('keydown',()=>{toque++;origen=null},true);
 addEventListener('click',e=>{toque++;origen=e.target},true);
 const marca=()=>found.size+'/'+favorites.size+'/'+points.length;
 const enMapa=()=>!document.querySelector('dialog[open]:not(#orbitView)');
 const aMapa=(r,texto)=>setTimeout(()=>{if(pend!==r||!enMapa()||moving||picking||!$('cancel').hidden||!$('volverBuild7').hidden||document.body.classList.contains('painting5'))return;pend=null;volver.r=r;ir.textContent='← '+texto;(window.vista7?.d.open?vista7.d:document.body).append(volver);volver.hidden=false},60);
 const cerro=d=>!origen||origen===d||!!origen.closest?.('dialog>header');
 for(const [d,caja,texto] of padres){
  const cerrar=d.close.bind(d),abrir=d.showModal.bind(d);
  d.close=()=>{
   if(!d.open)return;const y=caja().scrollTop,antes=marca(),q=d===catalog?$('query').value:'',mio=toque,previo=d.regreso7;cerrar();
   if(cerro(d))return;
   const r=()=>{
    pend=null;if(antes!==marca()&&d.rehacer7)d.rehacer7();else{abrir();if(q&&antes!==marca())search()}
    d.regreso7=previo;caja().scrollTop=y;requestAnimationFrame(()=>{caja().scrollTop=y})
   };r.toque=mio;pend=r;aMapa(r,d===padres[1][0]&&d.querySelector('.list65')&&!d.querySelector('.badges66')?'Volver a la lista':texto)
  };
  d.showModal=()=>{volver.hidden=true;d.regreso7=pend&&pend.toque===toque?pend:null;pend=null;abrir()}
 }
 for(const d of hijos){
  const cerrar=d.close.bind(d),abrir=d.showModal.bind(d);
  const poner=()=>{
   const h=d.querySelector('header'),b=h?.querySelector('.regreso7');if(!h)return;
   if(!d.regreso7){b?.remove();return}
   if(!b){const n=el('button','‹','close regreso7');n.type='button';n.setAttribute('aria-label','Volver');n.onclick=()=>{const r=d.regreso7;cerrar();r?.()};h.prepend(n)}
  };
  d.showModal=()=>{
   if(pend&&pend.toque===toque){d.regreso7=pend;d.punto7=chosen}else if(d!==info||d.punto7!==chosen||!origen?.closest?.('#catalogo65'))d.regreso7=null;
   pend=null;abrir();poner()
  };
  d.close=()=>{
   if(!d.open)return;const r=d.regreso7;cerrar();if(!r||cerro(d))return;
   if(origen.closest('#check')||d.id==='edit'){setTimeout(()=>{if(enMapa()&&!moving&&!picking)r()},0);return}
   r.toque=toque;pend=r;aMapa(r,'Volver a la lista')
  };
  // Escape y el botón Atrás del teléfono hacen lo mismo que «‹».
  d.addEventListener('cancel',e=>{const r=d.regreso7;if(r){e.preventDefault();cerrar();r()}});
  new MutationObserver(()=>{if(d.open)poner()}).observe(d,{childList:true})
 }
 $('orbitOpen')?.addEventListener('click',()=>setTimeout(()=>{if(!volver.hidden&&window.vista7?.d.open)vista7.d.append(volver)},0));
 window.vista7?.d.addEventListener('close',()=>{if(volver.parentElement!==document.body)document.body.append(volver)});
}
refresh();openLink65();
bienvenida7();
// --------------------------------------- créditos del mapa, 2D y 3D ---
// Completos los primeros 30 segundos; después quedan en una línea pequeña que los vuelve a abrir.
function creditoMapa7(padre){
 const p=el('p','','mapa7'),b=btn('ⓘ GTADB · Open GTA 6 Map',()=>abrir(true),p,''),s=el('span','');let reloj=0;
 p.lang='en';p.translate=false;b.setAttribute('aria-label','Show map data credits');b.setAttribute('aria-expanded','false');s.setAttribute('aria-label','Map data credits');
 [['GTADB.ORG','https://github.com/rolux/gtadb.org'],['Open GTA 6 Map','https://github.com/fbritoferreira/gta6'],['CC BY 4.0','https://creativecommons.org/licenses/by/4.0/']].forEach(([n,u],i)=>{const a=el('a',n);a.href=u;a.target='_blank';a.rel='noopener noreferrer';if(i)s.append(' · ');s.append(a)});p.append(s);
 function abrir(on){clearTimeout(reloj);p.classList.toggle('breve',!on);b.setAttribute('aria-expanded',on);s.inert=!on;b.inert=on;if(on)reloj=setTimeout(()=>abrir(false),30000)}
 padre.append(p);return abrir
}
creditoMapa7(document.body)(true);
if(window.vista7){const abrir3=creditoMapa7(vista7.d);let visto=false;new MutationObserver(()=>{if(vista7.d.open&&!visto){visto=true;abrir3(true)}}).observe(vista7.d,{attributes:true,attributeFilter:['open']})}
