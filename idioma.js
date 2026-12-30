/* My Leonida · idioma.js · revision 7.1.0
   Español o inglés. El programa se escribe en español; en inglés se sustituye cada texto
   al mostrarse con datos-idioma-en.json, que solo se descarga si se elige ese idioma. */
'use strict';
const en7=(()=>{
 const store=key+'-idioma',lang=(()=>{try{return localStorage.getItem(store)==='en'?'en':'es'}catch{return 'es'}})();
 const api={lang,ready:false,tr:s=>s,set(v){if(v===lang)return;try{localStorage.setItem(store,v)}catch{}location.reload()}};
 const before=settings;settings=()=>{
  before();const box=el('section','','lang7');box.append(el('h3','Idioma · Language'));options65(box,'Idioma',[['es','Español'],['en','English']],lang,api.set);results.prepend(el('p','Versión '+version65.replace(/\.0$/,''),'version7'),box)
 };
 if(lang!=='en')return api;
 document.documentElement.lang='en';
 let dict={},rules=[];const cache=new Map(),missing=new Set();api.missing=missing;
 const plain=s=>s.replace(/\d{1,3}(?:\.\d{3})+(?!\d)/g,n=>n.replaceAll('.',','));
 function exact(s){
  if(Object.hasOwn(dict,s))return dict[s];
  // Misma frase con otros números: «12 de 30» usa la entrada «# de #».
  const nums=[],shape=s.replace(/\d[\d.,]*\d|\d/g,n=>{nums.push(n);return '#'});
  if(nums.length&&Object.hasOwn(dict,shape)){let i=0;return dict[shape].replace(/#/g,()=>plain(nums[i++]??''))}
  for(const [re,to] of rules){const m=s.match(re);if(m)return to.replace(/\$(\d)/g,(_,i)=>part(m[i]||''))}
  return null
 }
 // El punto final no cambia la frase.
 const known=t=>{let r=exact(t);if(r===null&&t.endsWith('.')){r=exact(t.slice(0,-1));if(r!==null)r+='.'}else if(r===null){r=exact(t+'.');if(r!==null)r=r.replace(/\.$/,'')}return r};
 function part(s){
  const t=s.trim();if(!t||!/\p{L}/u.test(t))return plain(s);
  let r=known(t);
  if(r===null){const m=t.match(/^([^\p{L}\d¿¡«"'($]+)(.+)$/su);if(m){const q=part(m[2]);if(q!==m[2])r=m[1]+q}}
  // De lo grande a lo pequeño: tramos con « · », frases y, al final, comas.
  const cut=(a,sep)=>{if(a.length<2)return;const b=a.map(part);if(b.some((x,i)=>x!==a[i]))r=b.join(sep)};
  for(const sep of [' · ',' → '])if(r===null)cut(t.split(sep),sep);
  if(r===null)cut(t.split(/(?<=[.!?;:]) +/),' ');
  if(r===null)for(let i=t.indexOf(', ');i>0&&r===null;i=t.indexOf(', ',i+1)){const q=known(t.slice(i+2));if(q!==null)r=part(t.slice(0,i))+', '+q}
  if(r===null)cut(t.split(', '),', ');
  if(r===null){const m=t.match(/^(.+?)(\s*[×✓★↗]|:)$/s);if(m){const q=part(m[1]);if(q!==m[1])r=q+m[2]}}
  if(r===null){missing.add(t);return plain(s)}
  return s.replace(t,()=>r)
 }
 api.tr=s=>{if(typeof s!=='string')return s;let r=cache.get(s);if(r===undefined){r=part(s);if(cache.size>40000)cache.clear();cache.set(s,r)}return r};
 const attrs=['aria-label','placeholder','title','alt','label'],skip=n=>n.nodeType===1?n.closest('[translate=no],script,style,textarea'):n.parentElement?.closest('[translate=no],script,style,textarea');
 // Recuerda lo que escribió el traductor para no traducir dos veces lo mismo.
 const wrote=new WeakMap();
 const text=n=>{const v=n.nodeValue;if(v&&wrote.get(n)!==v&&!skip(n)){const t=api.tr(v);if(t!==v){wrote.set(n,t);n.nodeValue=t}}};
 const attr=n=>{let w=wrote.get(n);for(const a of attrs){const v=n.getAttribute(a);if(v&&w?.[a]!==v&&!(a!=='label'&&skip(n)&&n.tagName!=='TEXTAREA')){const t=api.tr(v);if(t!==v){if(!w)wrote.set(n,w={});w[a]=t;n.setAttribute(a,t)}}}};
 function walk(root){
  if(root.nodeType===3)return text(root);if(root.nodeType!==1)return;
  const w=document.createTreeWalker(root,5);for(let n=root;n;n=w.nextNode())n.nodeType===3?text(n):attr(n)
 }
 for(const k of ['alert','confirm','prompt']){const f=window[k].bind(window);window[k]=(m,...a)=>f(api.tr(String(m)),...a)}
 fetch('datos-idioma-en.json?h=ed954efe5b73').then(r=>{if(!r.ok)throw Error();return r.json()}).then(o=>{
  dict=o.d;rules=o.r.map(([a,b])=>[RegExp('^'+a+'$','su'),b]);api.ready=true;cache.clear();missing.clear();walk(document.body);
  new MutationObserver(list=>{for(const m of list){if(m.type==='characterData')text(m.target);else if(m.type==='attributes')attr(m.target);else for(const n of m.addedNodes)walk(n)}}).observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:attrs})
 }).catch(()=>message('English could not be loaded. Check your connection.'));
 return api
})();
