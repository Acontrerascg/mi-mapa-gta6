// Only a project URL and its browser publishable key belong here.
const cloudConfig = { url: 'https://olrrbasihbeiromsczjl.supabase.co', publishable: 'sb_publishable_sK0kzVuahxDcUsuRa_nUtA_z7W09yOn' };
const cloudReady=/^https:\/\/[a-z0-9]+\.supabase\.co$/.test(cloudConfig.url)&&cloudConfig.publishable.startsWith('sb_publishable_');
let session=null,busy=false,baseline=null,version=null,conflict=null,cloudTimer;
function restorePrevious(){
 const previous=localStorage.getItem(key+'-previous');
 if(!previous){alert('Aún no hay una copia anterior.');return}
 if(confirm('¿Restaurar el guardado anterior en este dispositivo?'))loadSnapshot(previous)
}
function loadSnapshot(s){
 const a=parse(s),d=unpack(s),before=[found,favorites,notes];
 try{found=d.found;favorites=d.stars;notes=d.notes;save(a);refresh()}
 catch(e){[found,favorites,notes]=before;throw e}
}
function cloudStatus(t){if($('cloudStatus'))$('cloudStatus').textContent=t}
async function api(path,method='GET',body){
 const headers={apikey:cloudConfig.publishable,'Content-Type':'application/json',Prefer:'return=representation'};
 if(session)headers.Authorization='Bearer '+session.access_token;
 const response=await fetch(cloudConfig.url+path,{method,headers,body:body&&JSON.stringify(body),cache:'no-store',redirect:'error',signal:AbortSignal.timeout(12000)});
 if(!response.ok)throw Error(response.status===401?'Vuelve a iniciar sesión.':'No se pudo sincronizar. Revisa cuenta, conexión y configuración.');
 return response.status===204?null:response.json()
}
function state(){return pack(points)}
async function synchronize(){
 if(!session||busy||conflict||blocked)return;
 busy=true;
 try{
 const id=session.user.id,path='/rest/v1/rosa_progress',filter='?owner=eq.'+encodeURIComponent(id);
 const rows=await api(path+filter+'&select=revision,body'),row=rows[0],local=state();
 if(row){
 const remote=JSON.stringify(row.body);parse(remote);
 const d=unpack(remote),canonical=JSON.stringify({version:1,base:'vector-1',points:parse(remote),found:[...d.found],favorites:[...d.stars],notes:d.notes});
 if(local===canonical){baseline=local;version=row.revision;cloudStatus('Sincronizado');return}
 if(version!==row.revision){
 if(local!==baseline&&(baseline!==null||points.length||found.size||favorites.size||Object.keys(notes).length)){
 conflict={remote,revision:row.revision};cloudStatus('Hay dos versiones. Elige cuál conservar.');if($('resolve'))$('resolve').hidden=false;return
 }
 if(info.open||edit.open)return;
 loadSnapshot(remote);baseline=state();version=row.revision;cloudStatus('Descargado');return
 }
 }
 if(!row&&version!==null)throw Error('La copia remota cambió. Vuelve a iniciar sesión.');
 const next=(version||0)+1;
 const written=await api(path+(row?filter+'&revision=eq.'+version:''),row?'PATCH':'POST',{owner:id,revision:next,body:JSON.parse(local)});
 if(written.length!==1)throw Error('Otra sesión guardó antes. Se revisará en el próximo intento.');
 version=next;baseline=local;cloudStatus('Sincronizado')
 }catch(e){cloudStatus(e.message)}finally{busy=false}
}
window.addEventListener('rosa-save',()=>{if(!session)return;clearTimeout(cloudTimer);cloudTimer=setTimeout(synchronize,1100)});
setInterval(()=>{if(session&&!document.hidden)synchronize()},30000);
window.addEventListener('online',synchronize);
function cloudSettings(parent){
 const box=el('div','');box.id='cloud';parent.append(box);box.append(el('h3','Sincronización privada'));
 if(!cloudReady){box.append(el('p','Solo en este dispositivo. Falta conectar el proyecto de Supabase. Usa Mis puntos → Exportar para llevar una copia.'));return}
 const status=el('p',session?'Sesión activa':'Al iniciar sesión se sincronizarán puntos, notas, favoritos y progreso durante esta sesión.');status.id='cloudStatus';box.append(status);
 if(!session){
 const email=el('input',''),password=el('input','');email.type='email';email.placeholder='Correo';password.type='password';password.autocomplete='current-password';password.placeholder='Contraseña de Leonida';box.append(email,password);
 btn('Iniciar sesión',async()=>{
 if(busy)return;busy=true;
 try{session=await api('/auth/v1/token?grant_type=password','POST',{email:email.value.trim(),password:password.value});password.value='';openCatalog('settings')}
 catch{status.textContent='No se pudo iniciar sesión.'}finally{busy=false}
 if(session)synchronize()
 },box);return
 }
 const resolve=el('div','');resolve.id='resolve';box.append(resolve);resolve.hidden=!conflict;
 if(conflict)cloudStatus('Hay dos versiones. Elige cuál conservar.');
 for(const remote of [true,false])btn(remote?'Usar copia de la nube':'Usar copia de este dispositivo',()=>{
 if(!conflict||busy||!confirm('Se reemplazará la otra versión. ¿Continuar?'))return;
 if(remote)loadSnapshot(conflict.remote);version=conflict.revision;baseline=remote?state():null;conflict=null;resolve.hidden=true;synchronize()
 },resolve);
 btn('Sincronizar ahora',synchronize,box);
 btn('Cerrar sesión',()=>{if(busy)return;session=baseline=version=conflict=null;openCatalog('settings')},box)
}
