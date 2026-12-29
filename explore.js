const labels=['The Final Flush','Murales 1010','No Flushers · Extra'];
const totals=[0,0,0];
for(const p of locations){
 const suffix=p.id.slice(-3);
 p.g=p.id.startsWith('mural')?1:['waink-noflusher-003','waink-noflusher-004'].includes(p.id)?2:0;
 p.pos=[206-p.y,p.x-202];
 if(p.g===1){
 p.title=p.name.split(': ')[1];p.hint=['Vice Beach','Vice City','Vice City','Vice City · Frente al edificio BuckMe, junto a un puesto de estacionamiento','Vice City'][Number(suffix)-1]+'. Busca el mural en la pared.';
 }else if(clues[suffix]) [p.title,p.hint]=clues[suffix];
 else {p.title='Marca en el pavimento';p.hint='Mira el suelo y escanea el símbolo con WAiNK. Puede estar pintado sobre la acera.'}
}
locations.sort((a,b)=>a.g-b.g||(a.g===1?a.id.localeCompare(b.id):a.y-b.y));
for(const p of locations)p.n=++totals[p.g];
const keys=['flush','mural','extra','flamingo','easteregg','vehicle','weapon','package','stunt','smash','event','treasure','loot','safe','basejump','card','streetart','underwater'];
labels.push('Flamingos','Easter eggs','Vehículos','Armas','Paquetes ocultos','Saltos acrobáticos','Robos','Eventos aleatorios','Tesoros','Cajas de botín','Cajas fuertes','Saltos BASE','Cartas','Arte urbano','Bajo el agua');
const symbols=['F','M','+','🦩','👽','🚘','🎯','📦','🏍️','💎','⚡','🧭','💰','🔐','🪂','🃏','🎨','🤿'];
for(const p of locations){p.photo='screenshots/gta6-'+p.id+'.webp';p.region=p.x>540?'Vice Beach':'Vice City';p.chapter=p.g===2?0:3}
for(const [id,k,x,y,title,desc,photo,region,edition] of atlasRows){
 const g=keys.indexOf(k);if(g<0)continue;
 const chapter=Number(desc.match(/(?:from|after reaching|unlocks in|unlocked:|available in|starting in) chapter (\d+)/i)?.[1])||0;
 locations.push({id,g,x,y,pos:[206-y,x-202],title,desc,photo,region,edition,chapter,n:totals[g]=(totals[g]||0)+1})
}
const byId=new Map(locations.map(p=>[p.id,p])),known=new Set(byId.keys());
const tags=L.layerGroup().addTo(map),names=L.layerGroup().addTo(map);
const catalog=$('catalog'),info=$('info'),results=$('results'),prefKey=key+'-preferences';
function unpack(data){
 const o=JSON.parse(data||'{}'),valid=a=>new Set(Array.isArray(a)?a.filter(i=>known.has(i)):[]);
 return {stars:valid(o.favorites),found:valid(o.found),notes:Object.fromEntries(Object.entries(o.notes||{}).filter(([id,v])=>known.has(id)&&typeof v==='string'&&v.length<=500))}
}
function read(k){try{return JSON.parse(localStorage.getItem(k))||{}}catch{return {}}}
const initial=unpack(blocked?null:raw),oldPrefs=read(prefKey);
let found=initial.found,favorites=initial.stars,notes=initial.notes,chosen,picking=false;
const opts={personal:true,pending:false,labels:true,stars:false,chapter:3,unknown:false,only:[0,1],...oldPrefs.opts};
if(!oldPrefs.opts&&oldPrefs.filters){opts.only=[0,1,2].filter(i=>oldPrefs.filters[i+1]);opts.personal=oldPrefs.filters[4];opts.pending=oldPrefs.filters[0]}
function storePrefs(){
 try{localStorage.setItem(prefKey,JSON.stringify({opts,theme,center:map.getCenter(),zoom:map.getZoom()}))}catch{}
}
function allowed(p){return opts.chapter===0|| (p.chapter?p.chapter<=opts.chapter:opts.unknown)}
function eligible(p){return allowed(p)&&(!opts.pending||!found.has(p.id))&&(!opts.stars||favorites.has(p.id))}
function visible(){return locations.filter(p=>eligible(p)&&(opts.stars||opts.only.includes(p.g)))}
function el(type,value,cls=''){const e=document.createElement(type);e.textContent=value;e.className=cls;return e}
function btn(value,fn,parent=results,cls='item'){const b=el('button',value,cls);b.onclick=fn;parent.append(b);return b}
function heading(value){results.append(el('h3',value))}
function focusTags(a){
 if(!a.length){fit();return}
 map.fitBounds(a.map(p=>p.pos),{paddingTopLeft:[42,Math.min(100,innerHeight*.24)],paddingBottomRight:[74,Math.min(112,innerHeight*.28)],maxZoom:5.5,animate:false})
}
function textKey(s){return s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()}
function locate(p){
 if(!opts.only.includes(p.g))opts.only.push(p.g);
 opts.pending=false;opts.stars=false;catalog.close();info.close();applyFilters();focusTags([p])
}
function detail(p){
 if(!allowed(p))return;
 chosen=p;catalog.close();tip.hidden=true;
 $('kind').textContent=labels[p.g]+' · '+p.n+' / '+totals[p.g];
 $('tagname').textContent=opts.chapter&&p.g>2?labels[p.g]+' #'+p.n:p.title;
 $('hint').textContent=p.hint||[p.region,p.edition].filter(Boolean).join(' · ')||'Ubicación comunitaria';
 $('check').textContent=found.has(p.id)?'Desmarcar':'✓ Encontrado';
 $('star').textContent=favorites.has(p.id)?'★ Favorito':'☆ Favorito';
 $('addroute').textContent=stops.includes(p.id)?'Quitar de ruta':'+ Ruta';
 $('memo').value=notes[p.id]||'';$('more').open=false;$('extra').replaceChildren();$('warning').textContent='';info.showModal()
}
$('more').ontoggle=()=>{
 const p=chosen;if(!$('more').open||!p)return;
 const extra=$('extra');extra.replaceChildren(el('p',p.title));
 if(p.desc)extra.append(el('p',p.desc));
 if(p.g===1)extra.append(el('p','Busca la publicación de Snapmatic del capítulo 3 y escanea el mural. Recompensa de la serie: Cheetah.'));
 if(p.g===0)extra.append(el('p','Escanea la marca con WAiNK y revisa los mensajes del grupo. La pista final permite buscar un Thrax.'));
 if(p.photo&&/^screenshots\/[a-zA-Z0-9._-]+$/.test(p.photo)){
 const img=new Image();img.alt='Referencia de '+p.title;img.referrerPolicy='no-referrer';
 img.onerror=()=>img.replaceWith(el('p','La foto no está disponible en este momento.'));
 img.src='https://gta6.fbritoferreira.com/'+p.photo;extra.append(img,el('small','Open GTA 6 Map · captura comunitaria'))
 }else extra.append(el('p','Sin fotografía en la fuente.'))
};
function change(fn){
 const prev=unpack(pack(points));try{fn();save(points);refresh();return true}
 catch(e){found=prev.found;favorites=prev.stars;notes=prev.notes;$('warning').textContent=e.message;return false}
}
function toggle(set,id){if(set.has(id))set.delete(id);else set.add(id)}
$('memo').onchange=()=>change(()=>{if($('memo').value.trim())notes[chosen.id]=$('memo').value.trim();else delete notes[chosen.id]});
$('check').onclick=()=>{if(change(()=>toggle(found,chosen.id))){info.close();completeStop(chosen)}};
$('star').onclick=()=>{if(change(()=>toggle(favorites,chosen.id)))$('star').textContent=favorites.has(chosen.id)?'★ Favorito':'☆ Favorito'};
$('locate').onclick=()=>locate(chosen);
function plot(){
 tags.clearLayers();names.clearLayers();const occupied=[],cells=new Map(),groups=[];
 const inside=map.getBounds().pad(.18),cell=46;
 for(const p of visible()){
 if(!inside.contains(p.pos))continue;
 const pt=map.latLngToContainerPoint(p.pos),x=Math.floor(pt.x/cell),y=Math.floor(pt.y/cell);let group;
 for(let i=x-1;i<=x+1&&!group;i++)for(let j=y-1;j<=y+1&&!group;j++)group=cells.get(i+','+j)?.find(g=>g.pt.distanceTo(pt)<cell);
 if(group)group.items.push(p);else{
 const g={pt,items:[p]},k=x+','+y;groups.push(g);if(!cells.has(k))cells.set(k,[]);cells.get(k).push(g);occupied.push([pt,28])
 }}
 for(const {items} of groups){
 const p=items[0],many=items.length>1,done=found.has(p.id);
 const icon=L.divIcon({className:'tag '+(many?'group':(done?'done':p.g>2?'extraPin':'g'+p.g)),iconSize:many?[42,42]:[35,35],html:many?'+'+items.length:done?'✓':p.g>2?symbols[p.g]:String(p.n)});
 const title=many?items.length+' lugares':labels[p.g]+' '+p.n;
 const marker=L.marker(p.pos,{icon,title,bubblingMouseEvents:false,zIndexOffset:-100}).addTo(tags);
 marker.getElement().setAttribute('aria-label',title);
 marker.on('click',()=>{if(!many)return detail(p);
 if(map.getZoom()>=5.4||items.every(i=>i.x===p.x&&i.y===p.y)){openCatalog('cluster');list(items)}else focusTags(items)})
 }
 if(!opts.labels)return;
 for(const [name,x,y,z] of atlasNames){
 const pos=[206-y,x-202];if(map.getZoom()<z-.7||!inside.contains(pos))continue;
 const pt=map.latLngToContainerPoint(pos),w=Math.max(40,name.length*(z===0?5.6:4));
 if(pt.x<w||pt.x>innerWidth-w||pt.y<75||pt.y>innerHeight-72)continue;
 if(occupied.some(([q,r])=>Math.abs(pt.x-q.x)<w+r&&Math.abs(pt.y-q.y)<31))continue;
 occupied.push([pt,w]);const icon=L.divIcon({className:'placeName '+(z===0?'city':''),html:el('span',name).outerHTML,iconSize:[w*2+18,24]});
 L.marker(pos,{interactive:false,keyboard:false,icon,zIndexOffset:-1200}).addTo(names)
 }
}
function applyFilters(){
 if(opts.personal)markers.addTo(map);else markers.remove();
 refresh();storePrefs()
}
function refresh(){
 const total=locations.filter(p=>allowed(p)&&(opts.stars?favorites.has(p.id):opts.only.includes(p.g)));
 $('score').textContent=total.filter(p=>found.has(p.id)).length+' / '+total.length;plot()
}
function checkLabel(title,value,change,small=''){
 const l=el('label','','switch'),i=el('input','');i.type='checkbox';i.checked=value;
 i.onchange=()=>{change(i.checked);applyFilters()};l.append(i,document.createTextNode(title),el('small',small));results.append(l)
}
function list(rows){
 for(const p of rows.slice(0,100)){
 const b=btn((found.has(p.id)?'✓ ':symbols[p.g]+' ')+(opts.chapter&&p.g>2?labels[p.g]+' #'+p.n:p.title),()=>detail(p));b.append(el('small',labels[p.g]+' · '+p.n))
 }
 if(rows.length>100)results.append(el('p','Primeros 100 resultados. Refina la búsqueda.'))
}
function renderLayers(){
 checkLabel('Solo favoritos',opts.stars,v=>opts.stars=v,'★ '+favorites.size);
 checkLabel('Ocultar encontrados',opts.pending,v=>opts.pending=v);
 checkLabel('Mis puntos',opts.personal,v=>opts.personal=v,points.length);
 if(opts.chapter){
 btn('Cap. '+opts.chapter+' · Protección de spoilers',()=>openCatalog('settings'));
 checkLabel('Ver puntos sin capítulo confirmado',opts.unknown,v=>{opts.unknown=v;clearTrip();openCatalog('layers')})
 }
 labels.forEach((l,g)=>{
 const rows=locations.filter(p=>p.g===g&&allowed(p));
 if(!rows.length)return;
 checkLabel(symbols[g]+'  '+l,opts.only.includes(g),v=>{opts.only=v?[...opts.only,g]:opts.only.filter(i=>i!==g)},rows.filter(p=>found.has(p.id)).length+' / '+rows.length)
 });
 btn('Ocultar todas las categorías',()=>{opts.only=[];opts.stars=false;applyFilters();openCatalog('layers')});
 btn('Lista de la selección',()=>{openCatalog('cluster');list(visible())});
}
function renderStats(){
 const a=locations.filter(allowed);function bar(label,rows){if(!rows.length)return;
 const n=rows.filter(p=>found.has(p.id)).length;const pct=Math.round(100*n/rows.length);
 const progress=el('progress','');progress.max=rows.length;progress.value=n;
 results.append(el('p',label+' · '+n+' / '+rows.length+' · '+pct+' %'),progress)}
 heading('Exploración del catálogo desbloqueado');bar('Total',a);
 labels.forEach((l,i)=>bar(l,a.filter(p=>p.g===i)));
 heading('Por región de la fuente');for(const r of new Set(a.map(p=>p.region||'Sin región')))bar(r,a.filter(p=>(p.region||'Sin región')===r))
}
function settings(){
 heading('Protección de spoilers');const select=el('select','');select.id='chapter';select.setAttribute('aria-label','Capítulo');
 for(const i of [1,2,3,4,5,0])select.add(new Option(i?'Capítulo '+i:'Sin protección',i));
 select.value=opts.chapter;select.onchange=()=>{opts.chapter=Number(select.value);opts.unknown=false;applyFilters();clearTrip();openCatalog('settings')};results.append(select);
 results.append(el('p','Las marcas de No Flushers y los murales 1010 se muestran desde el capítulo 3. Los demás puntos sin fecha confirmada quedan ocultos hasta que los habilites.'));
 if(opts.chapter)checkLabel('Mostrar puntos sin capítulo confirmado',opts.unknown,v=>{opts.unknown=v;clearTrip()});
 checkLabel('Nombres del mapa',opts.labels,v=>opts.labels=v);
 heading('Copias de seguridad');btn('Restaurar guardado anterior',restorePrevious);
 cloudSettings(results)
}
function search(){
 const q=textKey($('query').value.trim());if(!q){openCatalog('layers');return}
 results.replaceChildren();$('controls').hidden=true;
 const match=s=>textKey(s).includes(q);
 for(const [name,x,y] of atlasNames.filter(row=>match(row[0])))btn('⌖ '+name,()=>{catalog.close();map.setView([206-y,x-202],4)});
 for(const p of points.filter(p=>match(p.name+' '+p.note)))btn('● '+p.name,()=>{catalog.close();map.setView(coord(p),5);openPoint(p)});
 list(locations.filter(p=>eligible(p)&&match([labels[p.g],p.n,p.region,notes[p.id],opts.chapter&&p.g>2?'':p.title].join(' '))));
 if(!results.children.length)results.append(el('p','Sin resultados. Revisa tu capítulo y los filtros.'))
}
function openCatalog(tab){
 if(!catalog.open)catalog.showModal();tip.hidden=true;$('query').value='';results.replaceChildren();results.scrollTop=0;
 $('controls').hidden=tab!=='layers';
 for(const id of ['layers','stats','settings'])$(id).classList.toggle('on',id===tab);
 if(tab==='layers')renderLayers();if(tab==='stats')renderStats();if(tab==='settings')settings()
}
$('query').oninput=search;
for(const id of ['layers','stats','settings'])$(id).onclick=()=>openCatalog(id);
$('guide').onclick=()=>openCatalog('layers');$('lookup').onclick=()=>{openCatalog('layers');$('query').focus()};
$('focus').onclick=()=>{catalog.close();focusTags(visible())};
$('theme').onclick=()=>{setTheme(1-theme);storePrefs()};
if(oldPrefs.theme===0)setTheme(0);
if(oldPrefs.center&&Number.isFinite(oldPrefs.zoom))map.setView(oldPrefs.center,oldPrefs.zoom,{animate:false});else focusTags(visible());
map.on('moveend',()=>{plot();storePrefs()});applyFilters();
