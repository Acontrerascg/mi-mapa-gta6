// Local routing. The source supplies geometry, not traffic rules or elevation.
const trip=$('trip'),plan=$('plan'),itinerary=L.layerGroup().addTo(map);
let stops=[],origin=null,network,tripMessage='';
const tripKey=key+'-trip';
function keepTrip(){
 try{localStorage.setItem(tripKey,JSON.stringify({origin,stops}))}catch{}
 $('nav').textContent='↝ Ruta'+(stops.length?' · '+stops.length:'')
}
function clearTrip(){origin=null;stops=[];itinerary.clearLayers();keepTrip()}
function graph(){
 if(network)return network;
 const nodes=new Map(),id=(x,y)=>Math.round(x*4)*8192+Math.round(y*4);
 function get(x,y){
 const k=id(x,y);if(!nodes.has(k))nodes.set(k,{x,y,edges:new Set()});return nodes.get(k)
 }
 function link(a,b){if(a&&b&&a!==b){a.edges.add(b);b.edges.add(a)}}
 const ends=[];
 for(const line of roadLines){
 let prev;for(const [u,v] of line){
 const x=u-202,y=206-v;
 if(prev){
 const steps=Math.ceil(Math.hypot(x-prev.x,y-prev.y)*4),{x:a,y:b}=prev;
 for(let i=1;i<steps;i++){const mid=get(a+(x-a)*i/steps,b+(y-b)*i/steps);link(prev,mid);prev=mid}
 }
 const n=get(x,y);if(!prev)ends.push(n);link(prev,n);prev=n
 }if(prev)ends.push(prev)
 }
 for(const p of ends)for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++){
 const q=nodes.get(id(p.x+a/4,p.y+b/4));if(q&&Math.hypot(q.x-p.x,q.y-p.y)<.46)link(p,q)
 }
 network=[...nodes.values()];return network
}
function snap(pos){
 let node,best=Infinity;for(const n of graph()){
 const d=(pos[0]-n.y)**2+(pos[1]-n.x)**2;if(d<best){best=d;node=n}
 }return node
}
const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
function shortest(start,end){
 const costs=new Map([[start,0]]),prev=new Map(),heap=[];
 function push(n,g){
 const item={n,g,f:g+distance(n,end)};let i=heap.length;
 while(i){const p=(i-1)>>1;if(heap[p].f<=item.f)break;heap[i]=heap[p];i=p}heap[i]=item
 }
 function pop(){
 const root=heap[0],last=heap.pop();if(heap.length){
 let i=0;while(i*2+1<heap.length){
 let c=i*2+1;if(heap[c+1]?.f<heap[c].f)c++;
 if(heap[c].f>=last.f)break;heap[i]=heap[c];i=c
 }heap[i]=last}return root
 }
 push(start,0);while(heap.length){
 const {n,g}=pop();if(costs.get(n)!==g)continue;
 if(n===end){const path=[];for(let v=n;v;v=prev.get(v))path.push([v.y,v.x]);return path.reverse()}
 for(const q of n.edges){const d=g+distance(n,q);if(d<(costs.get(q)??Infinity)){costs.set(q,d);prev.set(q,n);push(q,d)}}
 }return null
}
function drawTrip(zoom=true){
 itinerary.clearLayers();keepTrip();if(!origin)return;
 let pos=origin,missing=0;const coords=[pos];
 const line=(arr,dash)=>L.polyline(arr,{color:dash?'#fff3bf':'#ff4d9c',weight:dash?3:5,dashArray:dash?'5 7':null,interactive:false,opacity:.95}).addTo(itinerary);
 L.circleMarker(pos,{radius:8,color:'white',fillColor:'#ef3686',fillOpacity:1,interactive:false}).addTo(itinerary);
 for(const id of stops){
 const next=byId.get(id).pos,path=shortest(snap(pos),snap(next));
 if(path){line([pos,path[0]],true);line(path,false);line([path.at(-1),next],true);coords.push(...path)}
 else{missing++;line([pos,next],true)}
 pos=next;coords.push(pos)
 }
 if(zoom&&coords.length>1)map.fitBounds(coords,{padding:[54,75],animate:false,maxZoom:6});
 tripMessage=missing?missing+' tramo(s) sin conexión vial. La línea discontinua solo indica dirección.':'Rosa: vía aproximada. Punteado: acceso directo.';
 if(zoom&&stops.length)message(tripMessage)
}
function near(pos,items){let best=Infinity,selected;for(const p of items){
 const d=Math.hypot(pos[0]-p.pos[0],pos[1]-p.pos[1]);if(d<best){best=d;selected=p}
 }return selected}
function optimize(){
 if(!origin)return;
 let pos=origin,remaining=stops.map(id=>byId.get(id));stops=[];
 while(remaining.length){const p=near(pos,remaining);stops.push(p.id);pos=p.pos;remaining.splice(remaining.indexOf(p),1)}
}
function chooseStart(l){picking=false;$('cancel').hidden=true;tip.hidden=true;origin=[l.lat,l.lng];drawTrip(false);showTrip()}
function completeStop(p){if(!found.has(p.id)||!stops.includes(p.id))return;origin=p.pos;stops=stops.filter(id=>id!==p.id);optimize();drawTrip()}
function showTrip(){
 if(!trip.open)trip.showModal();plan.replaceChildren();
 btn(origin?'Cambiar punto de partida':'Elegir inicio en el mapa',()=>{trip.close();moving=null;picking=true;$('cancel').hidden=false;message('Toca tu posición en el mapa',true)},plan);
 plan.append(el('p','Añade hasta 12 paradas desde sus fichas. Se ordenan por proximidad en línea recta. Las vías son aproximadas y no distinguen sentidos ni pasos elevados.'));
 if(origin&&stops.length<12)btn('+ Pendiente más cercano',()=>{
 const p=near(origin,visible().filter(p=>!found.has(p.id)&&!stops.includes(p.id)));
 if(!p){plan.append(el('p','No quedan pendientes en los filtros activos.'));return}
 stops.unshift(p.id);keepTrip();showTrip()
 },plan);
 for(const [i,id] of stops.entries()){
 const p=byId.get(id),row=el('div','','item');row.append(el('span',(i+1)+'. '+labels[p.g]+' #'+p.n));
 btn('Quitar',()=>{stops.splice(i,1);drawTrip(false);showTrip()},row,'');plan.append(row)
 }
 if(stops.length&&origin)btn('Ordenar y calcular ruta',()=>{trip.close();optimize();drawTrip()},plan,'primary');
 if(tripMessage&&stops.length)plan.append(el('p',tripMessage));
 if(stops.length||origin)btn('Borrar ruta',()=>{clearTrip();showTrip()},plan)
}
$('nav').onclick=showTrip;
$('cancel').addEventListener('click',()=>picking=false);
$('addroute').onclick=()=>{
 if(stops.includes(chosen.id))stops=stops.filter(id=>id!==chosen.id);
 else if(stops.length<12)stops.push(chosen.id);
 else{$('warning').textContent='Límite de 12 paradas.';return}
 info.close();itinerary.clearLayers();keepTrip();message('Ruta · '+stops.length+' paradas')
};
const savedTrip=read(tripKey);
if(Array.isArray(savedTrip.stops)){
 stops=savedTrip.stops.filter(id=>known.has(id)&&allowed(byId.get(id))).slice(0,12);
 if(savedTrip.origin?.length===2&&savedTrip.origin.every(Number.isFinite))origin=savedTrip.origin;
 keepTrip()
}
