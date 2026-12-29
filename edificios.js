/* My Leonida · edificios.js · revision 6.6.0
   Motor WebGL2 propio para la vista de edificios y ampliador de teselas.
   Sin dependencias remotas. Incluye earcut 2.2.4 (Mapbox, licencia ISC, ver LICENCIAS.txt).
   Si este archivo falta o WebGL2 no existe, explore.js dibuja la misma escena en Canvas 2D. */
const earcut65=(()=>{const module={exports:{}},exports=module.exports;
!function(e){"object"==typeof exports&&"undefined"!=typeof module?module.exports=e():"function"==typeof define&&define.amd?define([],e):("undefined"!=typeof window?window:"undefined"!=typeof global?global:"undefined"!=typeof self?self:this).earcut=e()}(function(){return function r(x,i,u){function f(n,e){if(!i[n]){if(!x[n]){var t="function"==typeof require&&require;if(!e&&t)return t(n,!0);if(o)return o(n,!0);throw(e=new Error("Cannot find module '"+n+"'")).code="MODULE_NOT_FOUND",e}t=i[n]={exports:{}},x[n][0].call(t.exports,function(e){return f(x[n][1][e]||e)},t,t.exports,r,x,i,u)}return i[n].exports}for(var o="function"==typeof require&&require,e=0;e<u.length;e++)f(u[e]);return f}({1:[function(e,n,t){"use strict";function r(e,n,t){t=t||2;var r,x,i,u,f,o=n&&n.length,v=o?n[0]*t:e.length,p=s(e,0,v,t,!0),y=[];if(p&&p.next!==p.prev){if(o&&(p=function(e,n,t,r){var x,i,u,f,o=[];for(x=0,i=n.length;x<i;x++)f=n[x]*r,u=x<i-1?n[x+1]*r:e.length,(f=s(e,f,u,r,!1))===f.next&&(f.steiner=!0),o.push(function(e){var n=e,t=e;for(;(n.x<t.x||n.x===t.x&&n.y<t.y)&&(t=n),n=n.next,n!==e;);return t}(f));for(o.sort(c),x=0;x<o.length;x++)t=function(e,n){var t=function(e,n){var t,r=n,x=e.x,i=e.y,u=-1/0;do{if(i<=r.y&&i>=r.next.y&&r.next.y!==r.y){var f=r.x+(i-r.y)*(r.next.x-r.x)/(r.next.y-r.y);if(f<=x&&u<f&&(u=f,t=r.x<r.next.x?r:r.next,f===x))return t}}while(r=r.next,r!==n);if(!t)return null;var o,v=t,p=t.x,y=t.y,a=1/0;r=t;for(;x>=r.x&&r.x>=p&&x!==r.x&&D(i<y?x:u,i,p,y,i<y?u:x,i,r.x,r.y)&&(o=Math.abs(i-r.y)/(x-r.x),_(r,e)&&(o<a||o===a&&(r.x>t.x||r.x===t.x&&function(e,n){return E(e.prev,e,n.prev)<0&&E(n.next,e,e.next)<0}(t,r)))&&(t=r,a=o)),r=r.next,r!==v;);return t}(e,n);if(!t)return n;n=j(t,e);return q(n,n.next),q(t,t.next)}(o[x],t);return t}(e,n,p,t)),e.length>80*t){for(var a=r=e[0],l=x=e[1],h=t;h<v;h+=t)(i=e[h])<a&&(a=i),(u=e[h+1])<l&&(l=u),r<i&&(r=i),x<u&&(x=u);f=0!==(f=Math.max(r-a,x-l))?32767/f:0}O(p,y,t,a,l,f,0)}return y}function s(e,n,t,r,x){var i,u;if(x===0<d(e,n,t,r))for(i=n;i<t;i+=r)u=f(i,e[i],e[i+1],u);else for(i=t-r;n<=i;i-=r)u=f(i,e[i],e[i+1],u);return u&&N(u,u.next)&&(C(u),u=u.next),u}function q(e,n){if(!e)return e;n=n||e;var t,r=e;do{if(t=!1,r.steiner||!N(r,r.next)&&0!==E(r.prev,r,r.next))r=r.next;else{if(C(r),(r=n=r.prev)===r.next)break;t=!0}}while(t||r!==n);return n}function O(e,n,t,r,x,i,u){if(e){if(!u&&i){for(var f=e,o=r,v=x,p=i,y=f;0===y.z&&(y.z=k(y.x,y.y,o,v,p)),y.prevZ=y.prev,y.nextZ=y.next,(y=y.next)!==f;);y.prevZ.nextZ=null,y.prevZ=null;var a,l,h,s,c,d,Z,g,w=y,M=1;do{for(l=w,c=w=null,d=0;l;){for(d++,h=l,a=Z=0;a<M&&(Z++,h=h.nextZ);a++);for(g=M;0<Z||0<g&&h;)0!==Z&&(0===g||!h||l.z<=h.z)?(l=(s=l).nextZ,Z--):(h=(s=h).nextZ,g--),c?c.nextZ=s:w=s,s.prevZ=c,c=s;l=h}}while(c.nextZ=null,M*=2,1<d)}for(var b,m,z=e;e.prev!==e.next;)if(b=e.prev,m=e.next,i?function(e,n,t,r){var x=e.prev,i=e,u=e.next;if(0<=E(x,i,u))return;var f=x.x,o=i.x,v=u.x,p=x.y,y=i.y,a=u.y,l=f<o?f<v?f:v:o<v?o:v,h=p<y?p<a?p:a:y<a?y:a,s=o<f?v<f?f:v:v<o?o:v,c=y<p?a<p?p:a:a<y?y:a,d=k(l,h,n,t,r),Z=k(s,c,n,t,r),g=e.prevZ,w=e.nextZ;for(;g&&g.z>=d&&w&&w.z<=Z;){if(g.x>=l&&g.x<=s&&g.y>=h&&g.y<=c&&g!==x&&g!==u&&D(f,p,o,y,v,a,g.x,g.y)&&0<=E(g.prev,g,g.next))return;if(g=g.prevZ,w.x>=l&&w.x<=s&&w.y>=h&&w.y<=c&&w!==x&&w!==u&&D(f,p,o,y,v,a,w.x,w.y)&&0<=E(w.prev,w,w.next))return;w=w.nextZ}for(;g&&g.z>=d;){if(g.x>=l&&g.x<=s&&g.y>=h&&g.y<=c&&g!==x&&g!==u&&D(f,p,o,y,v,a,g.x,g.y)&&0<=E(g.prev,g,g.next))return;g=g.prevZ}for(;w&&w.z<=Z;){if(w.x>=l&&w.x<=s&&w.y>=h&&w.y<=c&&w!==x&&w!==u&&D(f,p,o,y,v,a,w.x,w.y)&&0<=E(w.prev,w,w.next))return;w=w.nextZ}return 1}(e,r,x,i):function(e){var n=e.prev,t=e,e=e.next;if(0<=E(n,t,e))return;var r=n.x,x=t.x,i=e.x,u=n.y,f=t.y,o=e.y,v=r<x?r<i?r:i:x<i?x:i,p=u<f?u<o?u:o:f<o?f:o,y=x<r?i<r?r:i:i<x?x:i,a=f<u?o<u?u:o:o<f?f:o,l=e.next;for(;l!==n;){if(l.x>=v&&l.x<=y&&l.y>=p&&l.y<=a&&D(r,u,x,f,i,o,l.x,l.y)&&0<=E(l.prev,l,l.next))return;l=l.next}return 1}(e))n.push(b.i/t|0),n.push(e.i/t|0),n.push(m.i/t|0),C(e),e=m.next,z=m.next;else if((e=m)===z){u?1===u?O(e=function(e,n,t){var r=e;do{var x=r.prev,i=r.next.next}while(!N(x,i)&&U(x,r,r.next,i)&&_(x,i)&&_(i,x)&&(n.push(x.i/t|0),n.push(r.i/t|0),n.push(i.i/t|0),C(r),C(r.next),r=e=i),r=r.next,r!==e);return q(r)}(q(e),n,t),n,t,r,x,i,2):2===u&&function(e,n,t,r,x,i){var u=e;do{for(var f,o=u.next.next;o!==u.prev;){if(u.i!==o.i&&function(e,n){return e.next.i!==n.i&&e.prev.i!==n.i&&!function(e,n){var t=e;do{if(t.i!==e.i&&t.next.i!==e.i&&t.i!==n.i&&t.next.i!==n.i&&U(t,t.next,e,n))return 1}while(t=t.next,t!==e);return}(e,n)&&(_(e,n)&&_(n,e)&&function(e,n){var t=e,r=!1,x=(e.x+n.x)/2,i=(e.y+n.y)/2;for(;t.y>i!=t.next.y>i&&t.next.y!==t.y&&x<(t.next.x-t.x)*(i-t.y)/(t.next.y-t.y)+t.x&&(r=!r),t=t.next,t!==e;);return r}(e,n)&&(E(e.prev,e,n.prev)||E(e,n.prev,n))||N(e,n)&&0<E(e.prev,e,e.next)&&0<E(n.prev,n,n.next))}(u,o))return f=j(u,o),u=q(u,u.next),f=q(f,f.next),O(u,n,t,r,x,i,0),O(f,n,t,r,x,i,0);o=o.next}}while(u=u.next,u!==e)}(e,n,t,r,x,i):O(q(e),n,t,r,x,i,1);break}}}function c(e,n){return e.x-n.x}function k(e,n,t,r,x){return(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-t)*x|0)|e<<8))|e<<4))|e<<2))|e<<1))|(n=1431655765&((n=858993459&((n=252645135&((n=16711935&((n=(n-r)*x|0)|n<<8))|n<<4))|n<<2))|n<<1))<<1}function D(e,n,t,r,x,i,u,f){return(e-u)*(i-f)<=(x-u)*(n-f)&&(t-u)*(n-f)<=(e-u)*(r-f)&&(x-u)*(r-f)<=(t-u)*(i-f)}function E(e,n,t){return(n.y-e.y)*(t.x-n.x)-(n.x-e.x)*(t.y-n.y)}function N(e,n){return e.x===n.x&&e.y===n.y}function U(e,n,t,r){var x=v(E(e,n,t)),i=v(E(e,n,r)),u=v(E(t,r,e)),f=v(E(t,r,n));return x!==i&&u!==f||(0===x&&o(e,t,n)||(0===i&&o(e,r,n)||(0===u&&o(t,e,r)||!(0!==f||!o(t,n,r)))))}function o(e,n,t){return n.x<=Math.max(e.x,t.x)&&n.x>=Math.min(e.x,t.x)&&n.y<=Math.max(e.y,t.y)&&n.y>=Math.min(e.y,t.y)}function v(e){return 0<e?1:e<0?-1:0}function _(e,n){return E(e.prev,e,e.next)<0?0<=E(e,n,e.next)&&0<=E(e,e.prev,n):E(e,n,e.prev)<0||E(e,e.next,n)<0}function j(e,n){var t=new u(e.i,e.x,e.y),r=new u(n.i,n.x,n.y),x=e.next,i=n.prev;return(e.next=n).prev=e,(t.next=x).prev=t,(r.next=t).prev=r,(i.next=r).prev=i,r}function f(e,n,t,r){e=new u(e,n,t);return r?(e.next=r.next,(e.prev=r).next.prev=e,r.next=e):(e.prev=e).next=e,e}function C(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function u(e,n,t){this.i=e,this.x=n,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function d(e,n,t,r){for(var x=0,i=n,u=t-r;i<t;i+=r)x+=(e[u]-e[i])*(e[i+1]+e[u+1]),u=i;return x}n.exports=r,(n.exports.default=r).deviation=function(e,n,t,r){var x=n&&n.length,i=x?n[0]*t:e.length,u=Math.abs(d(e,0,i,t));if(x)for(var f=0,o=n.length;f<o;f++){var v=n[f]*t,p=f<o-1?n[f+1]*t:e.length;u-=Math.abs(d(e,v,p,t))}for(var y=0,f=0;f<r.length;f+=3){var a=r[f]*t,l=r[f+1]*t,h=r[f+2]*t;y+=Math.abs((e[a]-e[h])*(e[1+l]-e[1+a])-(e[a]-e[l])*(e[1+h]-e[1+a]))}return 0===u&&0===y?0:Math.abs((y-u)/u)},r.flatten=function(e){for(var n=e[0][0].length,t={vertices:[],holes:[],dimensions:n},r=0,x=0;x<e.length;x++){for(var i=0;i<e[x].length;i++)for(var u=0;u<n;u++)t.vertices.push(e[x][i][u]);0<x&&(r+=e[x-1].length,t.holes.push(r))}return t}},{}]},{},[1])(1)});

return module.exports})();
const Edificios65=(()=>{
'use strict';
// ---------------------------------------------------------------- shaders ---
// Proyección ortográfica compartida con Canvas. Para un vértice (X,Y,Z):
//   u=X-cx, v=Y-cy, q=u*sin(a)+v*cos(a)
//   x=w/2+s*(u*cos(a)-v*sin(a)),  y=h/2+s*(q*cos(tilt)-Z*sin(tilt))
//   profundidad = s*(Z*cos(tilt)+q*sin(tilt)), crece hacia la cámara
const project=`
uniform vec2 uCenter,uSize;uniform vec4 uCam;uniform float uScale,uFar;
vec3 toScreen(vec3 P){
 vec2 d=P.xy-uCenter;float q=d.x*uCam.y+d.y*uCam.x;
 return vec3(uSize.x*.5+uScale*(d.x*uCam.x-d.y*uCam.y),uSize.y*.5+uScale*(q*uCam.z-P.z*uCam.w),uScale*(P.z*uCam.z+q*uCam.w));
}
vec4 toClip(vec3 S){return vec4(2.*S.x/uSize.x-1.,1.-2.*S.y/uSize.y,clamp(-S.z/uFar,-1.,1.),1.);}`;
// Ampliación con borde definido. Suaviza con B-spline y vuelve a separar los dos
// colores vecinos. No crea información nueva, solo evita el borrón al ampliar.
const crisp=`
vec3 crisp(sampler2D t,vec2 uv,float e){
 ivec2 N=textureSize(t,0);vec2 p=uv*vec2(N)-.5,i=floor(p),f=p-i;ivec2 b=ivec2(i);
 vec2 g=1.-f,w0=g*g*g/6.,w1=(4.-6.*f*f+3.*f*f*f)/6.,w2=(4.-6.*g*g+3.*g*g*g)/6.,w3=f*f*f/6.;
 vec4 wx=vec4(w0.x,w1.x,w2.x,w3.x),wy=vec4(w0.y,w1.y,w2.y,w3.y);
 vec3 m=vec3(0.),lo=vec3(1.),hi=vec3(0.);float a=9.,z=-9.;
 for(int y=0;y<4;y++)for(int x=0;x<4;x++){
  vec3 c=texelFetch(t,clamp(b+ivec2(x-1,y-1),ivec2(0),N-1),0).rgb;
  m+=c*wx[x]*wy[y];
  if(x>0&&x<3&&y>0&&y<3||wx[x]*wy[y]>.035){float l=dot(c,vec3(.3,.59,.11));if(l<a){a=l;lo=c;}if(l>z){z=l;hi=c;}}
 }
 vec3 d=hi-lo;float n=dot(d,d);if(n<.0009)return m;
 float q=clamp(dot(m-lo,d)/n,0.,1.),k=clamp(1.15/max(e,.01),1.,3.6);
 float r=clamp((q-.5)*k+.5,0.,1.);
 return m+d*(r-q)*smoothstep(.03,.09,sqrt(n));
}`;
const head='#version 300 es\nprecision highp float;precision highp int;precision highp sampler2D;\n';
const src={
 ground:[head+project+`
in vec2 aPos;uniform vec4 uRect,uTex;out vec2 vUV;
void main(){vUV=uTex.xy+aPos*uTex.zw;gl_Position=toClip(toScreen(vec3(uRect.xy+aPos*uRect.zw,0.)));gl_Position.z=.9999;}`,
 head+crisp+`
in vec2 vUV;uniform sampler2D uMap;uniform float uCrisp;out vec4 o;
void main(){
 vec2 N=vec2(textureSize(uMap,0)),fx=dFdx(vUV)*N,fy=dFdy(vUV)*N;float e=max(length(fx),length(fy));
 vec3 c=texture(uMap,vUV).rgb;if(uCrisp>0.&&e<.95)c=mix(crisp(uMap,vUV,e),c,smoothstep(.75,.95,e));
 o=vec4(c,1.);}`],
 mesh:[head+project+`
in vec3 aPos;uniform float uBias;out float vDepth;
void main(){vec3 S=toScreen(aPos);vDepth=S.z;S.z+=uBias;gl_Position=toClip(S);}`,
 head+`
in float vDepth;uniform vec3 uLo,uHi;uniform float uRatio,uFlat,uAlpha;out vec4 o;
void main(){
 float nx=-dFdx(vDepth)*uRatio,ny=dFdy(vDepth)*uRatio;
 float l=(6.+(.62-.47*nx-.65*ny)*61./sqrt(1.+nx*nx+ny*ny))/65.;
 o=vec4(uFlat>.5?uLo:mix(uLo,uHi,clamp(l,-.12,1.12)),uAlpha);}`],
 shape:[head+project+`
in vec3 aPos;in vec4 aKind;uniform vec2 uShadow;uniform float uBias;out vec4 vKind;out float vDepth;
void main(){
 vec3 P=aPos;if(uShadow!=vec2(0.)){P.xy+=uShadow*aKind.w;P.z=0.;}
 vec3 S=toScreen(P);vDepth=S.z;S.z+=uBias;gl_Position=toClip(S);vKind=aKind;}`,
 head+`
in vec4 vKind;in float vDepth;uniform vec4 uCam;uniform vec3 uRoof,uLight,uDark,uEdge;uniform float uMode;out vec4 o;
void main(){
 if(uMode>1.5){o=vec4(uEdge,.62);return;}
 if(uMode>.5){o=vec4(.067,.035,.129,.26);return;}
 vec3 c=uRoof;
 if(vKind.z<.5){float side=vKind.x*uCam.x-vKind.y*uCam.y;c=mix(uLight,uDark,smoothstep(-.75,.75,side));}
 o=vec4(c,1.);}`],
 relief:[head+project+`
in vec3 aPos;in vec2 aNormal;uniform vec4 uRect;uniform float uRise,uBias;out vec2 vUV,vN;
void main(){
 vec3 S=toScreen(vec3(uRect.xy+aPos.xy*uRect.zw/256.,aPos.z*uRise));S.z+=uBias;gl_Position=toClip(S);
 vUV=(aPos.xy-aNormal*2.2)/256.;vN=aNormal;}`,
 head+crisp+`
in vec2 vUV,vN;uniform sampler2D uMap,uMask;uniform vec4 uCam;uniform float uMode,uCrisp;uniform vec3 uEdge;out vec4 o;
void main(){
 if(uMode>1.5){o=vec4(uEdge,.55);return;}
 if(uMode>.5){
  // Techo: la máscara recorta la misma tesela y la pared cierra el volumen.
  float f=texture(uMask,vUV).r,a=clamp((f-.5)/max(fwidth(f),.0001)+.5,0.,1.);if(a<.04)discard;
  vec2 fx=dFdx(vUV)*256.,fy=dFdy(vUV)*256.;float e=max(length(fx),length(fy));
  vec3 c=texture(uMap,vUV).rgb;if(uCrisp>0.&&e<.95)c=mix(crisp(uMap,vUV,e),c,smoothstep(.75,.95,e));
  o=vec4(c,a);return;
 }
 float side=vN.x*uCam.x-vN.y*uCam.y;
 o=vec4(textureLod(uMap,vUV,1.).rgb*mix(.82,.6,smoothstep(-.8,.8,side)),1.);}`],
 pad:[head+project+`
in vec2 aPos;uniform vec3 uAt;uniform float uR,uSquash;out vec2 vUV;
void main(){vUV=aPos;vec2 k=aPos*2.-1.;vec3 S=toScreen(uAt);
 float dy=k.y*uR*uSquash;S.xy+=vec2(k.x*uR,dy);S.z+=dy*uCam.w/uCam.z+4.;gl_Position=toClip(S);}`,
 head+`
in vec2 vUV;uniform sampler2D uMap;out vec4 o;
void main(){vec4 c=texture(uMap,vUV);if(c.a<.02)discard;o=c;}`]
};
function build(gl,name){
 const [vs,fs]=src[name],p=gl.createProgram();
 for(const [type,text] of [[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){
  const sh=gl.createShader(type);gl.shaderSource(sh,text);gl.compileShader(sh);gl.attachShader(p,sh);
  if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS)&&!gl.isContextLost())throw Error(name+': '+gl.getShaderInfoLog(sh));
  gl.deleteShader(sh)
 }
 ['aPos','aNormal','aKind'].forEach((a,i)=>gl.bindAttribLocation(p,i,a));
 gl.linkProgram(p);
 if(!gl.getProgramParameter(p,gl.LINK_STATUS)&&!gl.isContextLost())throw Error(name+': '+gl.getProgramInfoLog(p));
 const u={};
 for(let i=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS)||0;i--;){const n=gl.getActiveUniform(p,i).name;u[n]=gl.getUniformLocation(p,n)}
 return {p,u}
}
const rgb=h=>typeof h==='string'?[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255):h.map(v=>v/255);

// Aristas donde cambia la pendiente. Se calcula una vez por modelo.
function creases(v,ix){
 const weld=new Map(),id=new Uint32Array(v.length/3);
 for(let i=0;i<id.length;i++){
  const k=Math.round(v[3*i]*1600)+'_'+Math.round(v[3*i+1]*1600)+'_'+Math.round(v[3*i+2]*1600);
  let n=weld.get(k);if(n===undefined)weld.set(k,n=i);id[i]=n
 }
 const nt=ix.length/3,N=new Float32Array(ix.length),edges=new Map(),n0=id.length,out=[];
 for(let t=0;t<nt;t++){
  const a=3*id[ix[3*t]],b=3*id[ix[3*t+1]],c=3*id[ix[3*t+2]];
  const x=v[b]-v[a],y=v[b+1]-v[a+1],z=v[b+2]-v[a+2],p=v[c]-v[a],q=v[c+1]-v[a+1],r=v[c+2]-v[a+2];
  const nx=y*r-z*q,ny=z*p-x*r,nz=x*q-y*p,l=Math.hypot(nx,ny,nz);
  if(l<1e-9)continue;
  N[3*t]=nx/l;N[3*t+1]=ny/l;N[3*t+2]=nz/l;
  for(let e=0;e<3;e++){
   const i=id[ix[3*t+e]],j=id[ix[3*t+(e+1)%3]];if(i===j)continue;
   const k=i<j?i*n0+j:j*n0+i,o=edges.get(k);
   if(o===undefined)edges.set(k,t);
   else if(o>=0){
    const d=Math.abs(N[3*t]*N[3*o]+N[3*t+1]*N[3*o+1]+N[3*t+2]*N[3*o+2]);
    if(d<.82)out.push(i,j);edges.set(k,-1)
   }
  }
 }
 for(const [k,t] of edges)if(t>=0)out.push(Math.floor(k/n0),k%n0);
 // Descarta trazos menores de 0,6 m para no ensuciar las fachadas.
 const keep=[];
 for(let i=0;i<out.length;i+=2){
  const a=3*out[i],b=3*out[i+1];
  if(Math.hypot(v[a]-v[b],v[a+1]-v[b+1],v[a+2]-v[b+2])>.019)keep.push(out[i],out[i+1])
 }
 return keep
}

function context(canvas,force,options){
 const attrs={alpha:false,depth:true,stencil:false,antialias:true,premultipliedAlpha:true,preserveDrawingBuffer:false,failIfMajorPerformanceCaveat:!force,...options};
 try{return canvas.getContext('webgl2',attrs)}catch{return null}
}

function create(canvas,{force=false,onchange=()=>{}}={}){
 const gl=context(canvas,force);
 if(!gl)return null;
 let P,quad,scene=null,shapes=null,padTex=null,lost=false,tick=0,bytes=0,samples=0,aniso=null,failed=false;
 const textures=new Map(),reliefs=new Map(),meshes=[],LIMIT=62e6;
 let source={models:[],shapes:[]};
 const stats={draws:0,triangles:0,textures:0,bytes:0,frame:0};
 function vao(attrs,index){
  const a=gl.createVertexArray();gl.bindVertexArray(a);const bufs=[];
  for(const [slot,data,n,stride,offset,type,norm] of attrs){
   let b=data==='same'?bufs[0]:data;if(!(b instanceof WebGLBuffer)){b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW);bufs.push(b)}
   gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.enableVertexAttribArray(slot);gl.vertexAttribPointer(slot,n,type||gl.FLOAT,!!norm,stride||0,offset||0)
  }
  if(index){const b=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,b);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,index,gl.STATIC_DRAW);bufs.push(b)}
  gl.bindVertexArray(null);return {a,bufs}
 }
 function free(o){if(!o)return;gl.deleteVertexArray(o.a);o.bufs.forEach(b=>gl.deleteBuffer(b));if(o.mask)gl.deleteTexture(o.mask)}
 function setup(){
  P={};for(const k of Object.keys(src))P[k]=build(gl,k);
  quad=vao([[0,new Float32Array([0,0,1,0,0,1,1,1]),2]]);
  aniso=gl.getExtension('EXT_texture_filter_anisotropic');samples=gl.getParameter(gl.SAMPLES)||0;
  textures.clear();reliefs.clear();bytes=0;
  meshes.length=0;for(const m of source.models)meshes.push(mesh(m));
  shapes=source.shapes.length?blocks(source.shapes):null;
  // Un solo símbolo H reutilizado por todos los helipuertos.
  const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');
  g.fillStyle='#34597eeb';g.strokeStyle='#fff';g.lineWidth=10;g.beginPath();g.arc(64,64,56,0,7);g.fill();g.stroke();
  g.fillStyle='#fff';g.fillRect(40,34,13,60);g.fillRect(75,34,13,60);g.fillRect(48,58,32,12);
  padTex=upload(c,true)
 }
 function mesh(m){
  const o=vao([[0,m.v,3]],m.ix);return {...o,count:m.ix.length,v:m.v,ix:m.ix,lines:null}
 }
 function lineSet(o){
  if(!o.lines){const list=creases(o.v,o.ix);o.lines={...vao([[0,o.bufs[0],3]],new Uint16Array(list)),count:list.length}}
  return o.lines
 }
 // Bloques ilustrativos: huella con huecos, paredes continuas y techo triangulado.
 function blocks(list){
  const pos=[],kind=[],ix=[],lines=[],ranges=[];
  const put=(x,y,z,a,b,c,d)=>{pos.push(x,y,z);kind.push(a,b,c,d);return pos.length/3-1};
  for(const f of list){
   const r={at:ix.length,line:lines.length},flat=[],holes=[];
   for(const ring of f.walls){
    const pts=ring.slice();if(pts.length>1&&pts[0][0]===pts.at(-1)[0]&&pts[0][1]===pts.at(-1)[1])pts.pop();
    if(pts.length<3)continue;
    if(flat.length)holes.push(flat.length/2);
    for(const p of pts)flat.push(p[0],p[1]);
    let area=0;for(let i=0,j=pts.length-1;i<pts.length;j=i++)area+=pts[j][0]*pts[i][1]-pts[i][0]*pts[j][1];
    const sign=(area>0?1:-1)*(holes.length?-1:1);
    for(let i=0,j=pts.length-1;i<pts.length;j=i++){
     const [x,y]=pts[j],[u,v]=pts[i],l=Math.hypot(u-x,v-y);if(l<1e-6)continue;
     const nx=sign*(v-y)/l,ny=-sign*(u-x)/l;
     const a=put(x,y,0,nx,ny,0,f.rise),b=put(u,v,0,nx,ny,0,f.rise),c=put(u,v,f.rise,nx,ny,0,f.rise),d=put(x,y,f.rise,nx,ny,0,f.rise);
     ix.push(a,b,c,a,c,d);lines.push(d,c)
    }
   }
   r.roof=ix.length;const base=pos.length/3,tri=earcut65(flat,holes);
   for(let i=0;i<flat.length;i+=2)put(flat[i],flat[i+1],f.rise,0,0,1,f.rise);
   for(const t of tri)ix.push(base+t);
   r.end=ix.length;r.lineEnd=lines.length;ranges.push(r)
  }
  const p=new Float32Array(pos),k=new Float32Array(kind),o=vao([[0,p,3],[2,k,4]],new Uint32Array(ix));
  const l=vao([[0,o.bufs[0],3],[2,o.bufs[1],4]],new Uint32Array(lines));
  return {...o,ranges,l}
 }
 function upload(image,mips){
  const t=gl.createTexture();gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,t);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,gl.RGBA,gl.UNSIGNED_BYTE,image);
  for(const [k,v] of [[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_MIN_FILTER,mips?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,k,v);
  if(mips){gl.generateMipmap(gl.TEXTURE_2D);if(aniso)gl.texParameterf(gl.TEXTURE_2D,aniso.TEXTURE_MAX_ANISOTROPY_EXT,4)}
  return t
 }
 const has=key=>{const e=textures.get(key);if(e)e.used=tick+1;return !!e};
 function texture(key,make,after){
  let e=textures.get(key);
  if(!e){
   const image=make();if(!image)return null;
   e={t:upload(image,true),bytes:Math.round(image.width*image.height*5.34)};bytes+=e.bytes;textures.set(key,e);after?.()
  }
  e.used=tick;return e
 }
 function relief(key,data){
  let e=reliefs.get(key);
  if(!e){
   // Posición y normal comparten un solo búfer intercalado.
   e=vao([[0,data.verts,3,20,0],[1,'same',2,20,12]],data.index);
   e.count=data.index.length;e.lines={...vao([[0,e.bufs[0],3,20,0],[1,e.bufs[0],2,20,12]],data.rim),count:data.rim.length};
   e.mask=gl.createTexture();gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,e.mask);gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);
   gl.texImage2D(gl.TEXTURE_2D,0,gl.R8,256,256,0,gl.RED,gl.UNSIGNED_BYTE,data.field);
   for(const [k,v] of [[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_MIN_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,k,v);
   reliefs.set(key,e)
  }
  e.used=tick;return e
 }
 function trim(limit=LIMIT,count=130){
  if(bytes>limit)for(const [k,e] of [...textures].sort((a,b)=>a[1].used-b[1].used)){
   if(bytes<=limit||e.used===tick)break;gl.deleteTexture(e.t);bytes-=e.bytes;textures.delete(k)
  }
  if(reliefs.size>count)for(const [k,e] of [...reliefs].sort((a,b)=>a[1].used-b[1].used)){
   if(reliefs.size<=count||e.used===tick)break;free(e.lines);free(e);reliefs.delete(k)
  }
 }
 function draw(f){
  if(lost||failed)return false;
  if(!P)setup();
  const start=performance.now(),W=Math.round(f.w*f.ratio),H=Math.round(f.h*f.ratio);
  if(canvas.width!==W||canvas.height!==H){canvas.width=W;canvas.height=H}
  tick++;stats.draws=stats.triangles=0;
  const cam=[Math.cos(f.a),Math.sin(f.a),Math.cos(f.tilt),Math.sin(f.tilt)];
  const far=f.h*.5*cam[3]/cam[2]+f.s*14+600;
  let now=null;
  const use=name=>{
   const p=P[name],u=p.u;if(now!==p){gl.useProgram(p.p);now=p;
    gl.uniform2f(u.uCenter,f.cx,f.cy);gl.uniform2f(u.uSize,f.w,f.h);gl.uniform4fv(u.uCam,cam);gl.uniform1f(u.uScale,f.s);gl.uniform1f(u.uFar,far)}
   return u
  };
  const elements=(mode,n,type,at=0)=>{if(n){gl.drawElements(mode,n,type,at);stats.draws++;if(mode===gl.TRIANGLES)stats.triangles+=n/3}};
  gl.viewport(0,0,canvas.width,canvas.height);
  const sea=rgb(f.sea);gl.clearColor(...sea,1);gl.clearDepth(1);gl.depthMask(true);gl.colorMask(true,true,true,true);
  gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  gl.disable(gl.CULL_FACE);gl.disable(gl.BLEND);gl.disable(gl.SAMPLE_ALPHA_TO_COVERAGE);gl.disable(gl.DEPTH_TEST);gl.depthMask(false);
  // 1. Suelo. Primero el respaldo general y luego la tesela más detallada.
  let u=use('ground');gl.uniform1i(u.uMap,0);gl.uniform1f(u.uCrisp,f.crisp?1:0);gl.bindVertexArray(quad.a);
  for(const g of f.ground){
   const t=texture(g.key,g.make,g.after);if(!t)continue;
   gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,t.t);
   gl.uniform4f(u.uRect,g.x,g.y,g.w,g.h);gl.uniform4fv(u.uTex,g.uv||[0,0,1,1]);
   gl.drawArrays(gl.TRIANGLE_STRIP,0,4);stats.draws++
  }
  gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);
  const blend=on=>{if(on){gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE);gl.depthMask(false)}else{gl.disable(gl.BLEND);gl.depthMask(true)}};
  // 2. Bloques ilustrativos donde no hay tesela.
  if(shapes&&f.shapes.length){
   u=use('shape');gl.bindVertexArray(shapes.a);
   const runs=(key,end)=>{const out=[];for(const i of f.shapes){const r=shapes.ranges[i],q=out.at(-1);if(q&&q[1]===r[key])q[1]=r[end];else out.push([r[key],r[end]])}return out};
   for(const [k,n] of [['uRoof','roof'],['uLight','light'],['uDark','dark'],['uEdge','edge']])gl.uniform3fv(u[k],rgb(f.block[n]));
   gl.uniform1f(u.uBias,0);gl.uniform1f(u.uMode,1);gl.uniform2f(u.uShadow,(cam[0]+cam[1])*.68,(cam[0]-cam[1])*.68);blend(true);
   for(const [a,b] of runs('roof','end'))elements(gl.TRIANGLES,b-a,gl.UNSIGNED_INT,4*a);
   gl.uniform1f(u.uMode,0);gl.uniform2f(u.uShadow,0,0);blend(false);
   for(const [a,b] of runs('at','end'))elements(gl.TRIANGLES,b-a,gl.UNSIGNED_INT,4*a);
   if(f.lines){gl.bindVertexArray(shapes.l.a);gl.uniform1f(u.uMode,2);gl.uniform1f(u.uBias,1.2);blend(true);for(const [a,b] of runs('line','lineEnd'))elements(gl.LINES,b-a,gl.UNSIGNED_INT,4*a);blend(false)}
  }
  // 3. Relieve cerrado de los techos dibujados en las teselas.
  if(f.relief.length){
   u=use('relief');gl.uniform1i(u.uMap,0);gl.uniform1i(u.uMask,1);gl.uniform1f(u.uRise,f.rise);gl.uniform1f(u.uBias,0);gl.uniform1f(u.uCrisp,f.crisp?1:0);gl.uniform3fv(u.uEdge,rgb(f.edge));
   const items=[];
   for(const r of f.relief){const t=textures.get(r.key);if(!t)continue;t.used=tick;items.push([r,t,relief(r.id,r.data)])}
   for(const pass of [0,1,2]){
    if(pass===2&&!f.lines)break;
    gl.uniform1f(u.uMode,pass);
    if(pass===1&&samples>1)gl.enable(gl.SAMPLE_ALPHA_TO_COVERAGE);
    if(pass===2){blend(true);gl.uniform1f(u.uBias,1)}
    for(const [r,t,e] of items){
     gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,t.t);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,e.mask);
     gl.uniform4f(u.uRect,r.x,r.y,r.w,r.h);
     if(pass===2){gl.bindVertexArray(e.lines.a);elements(gl.LINES,e.lines.count,gl.UNSIGNED_INT)}
     else{gl.bindVertexArray(e.a);if(pass===0)elements(gl.TRIANGLES,e.count-6,gl.UNSIGNED_INT,24);else elements(gl.TRIANGLES,6,gl.UNSIGNED_INT,0)}
    }
    if(pass===1)gl.disable(gl.SAMPLE_ALPHA_TO_COVERAGE)
   }
   blend(false)
  }
  // 4. Modelos con mallas completas y profundidad real.
  if(f.models.length){
   u=use('mesh');gl.uniform1f(u.uRatio,f.ratio);gl.uniform1f(u.uBias,0);gl.uniform1f(u.uFlat,0);gl.uniform1f(u.uAlpha,1);
   for(const {i,lo,hi} of f.models){const m=meshes[i];gl.uniform3fv(u.uLo,rgb(lo));gl.uniform3fv(u.uHi,rgb(hi));gl.bindVertexArray(m.a);elements(gl.TRIANGLES,m.count,gl.UNSIGNED_SHORT)}
   if(f.lines&&f.s>=16){
    blend(true);gl.uniform1f(u.uFlat,1);gl.uniform1f(u.uBias,1.1);
    let budget=f.busy?1:6;
    for(const {i,edge,accent} of f.models){
     const m=meshes[i];if(!m.lines&&budget--<=0){stats.pending=true;continue}
     const l=lineSet(m);gl.uniform1f(u.uAlpha,accent?1:Math.min(.6,(f.s-10)/34));gl.uniform3fv(u.uLo,rgb(edge));gl.bindVertexArray(l.a);elements(gl.LINES,l.count,gl.UNSIGNED_SHORT)
    }
    blend(false)
   }
  }
  // 5. Helipuertos sobre la azotea, ocultos por los edificios que estén delante.
  if(f.pads.length){
   u=use('pad');gl.uniform1i(u.uMap,0);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,padTex);
   gl.uniform1f(u.uR,Math.min(15,Math.max(5,f.s*.23))*1.1);gl.uniform1f(u.uSquash,Math.max(.58,cam[2]));
   gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);gl.bindVertexArray(quad.a);
   for(const [e,x,y] of f.pads){gl.uniform3f(u.uAt,x,y,e/32);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);stats.draws++}
   gl.disable(gl.BLEND);gl.depthMask(true)
  }
  gl.bindVertexArray(null);trim();
  stats.textures=textures.size;stats.bytes=bytes;stats.reliefs=reliefs.size;stats.frame=performance.now()-start;
  return !gl.isContextLost()
 }
 const onLost=e=>{e.preventDefault();lost=true;P=null;onchange('lost')};
 const onBack=()=>{lost=false;P=null;onchange('restored')};
 canvas.addEventListener('webglcontextlost',onLost);canvas.addEventListener('webglcontextrestored',onBack);
 return {
  gl,stats,has,
  // Sube una tesela por adelantado, sin dibujarla.
  warm(key,make,after){if(P&&!lost&&!failed){const e=texture(key,make,after);if(e)e.used=tick+1}},
  get ready(){return !lost&&!failed},
  get pending(){const p=stats.pending;stats.pending=false;return p},
  scene(models,list){source={models,shapes:list}},
  draw(f){try{return draw(f)}catch(e){failed=true;console.warn('Motor 3D: '+e.message);return false}},
  // Al cerrar conserva las mallas y suelta teselas, relieve y framebuffer.
  rest(){if(!P||lost)return;tick++;trim(0,0);canvas.width=canvas.height=1;stats.textures=textures.size;stats.bytes=bytes;stats.reliefs=reliefs.size},
  finish(){gl.finish()}
 }
}

// Ampliador para las teselas 2D de High. Comparte un único contexto pequeño.
function scaler({force=false}={}){
 const c=document.createElement('canvas');c.width=c.height=768;
 const gl=context(c,force,{antialias:false,depth:false});if(!gl)return null;
 let p=null,tex=null,buf=null,lost=false,last=null;
 c.addEventListener('webglcontextlost',e=>{e.preventDefault();lost=true;p=null});
 c.addEventListener('webglcontextrestored',()=>{lost=false;last=null});
 const vs=head+'in vec2 aPos;uniform vec4 uTex;out vec2 vUV;void main(){vUV=uTex.xy+aPos*uTex.zw;gl_Position=vec4(aPos.x*2.-1.,1.-aPos.y*2.,0.,1.);}';
 const fs=head+crisp+'in vec2 vUV;uniform sampler2D uMap;uniform float uE;out vec4 o;void main(){o=vec4(crisp(uMap,vUV,uE),1.);}';
 function ready(){
  if(p)return;src.scale=[vs,fs];p=build(gl,'scale');delete src.scale;
  buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
  tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);
  for(const [k,v] of [[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_MIN_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,k,v)
 }
 // Recorta (sx,sy,sw,sh) en píxeles de origen y lo pinta en (dx,dy,dw,dh) del destino.
 return function(g,image,sx,sy,sw,sh,dx,dy,dw,dh){
  if(lost||gl.isContextLost()||dw>1536||dh>1536)return false;
  try{
   ready();if(c.width<dw)c.width=dw;if(c.height<dh)c.height=dh;
   gl.viewport(0,c.height-dh,dw,dh);gl.useProgram(p.p);
   gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,gl.RGBA,gl.UNSIGNED_BYTE,image);
   gl.uniform4f(p.u.uTex,sx/256,sy/256,sw/256,sh/256);gl.uniform1f(p.u.uE,sw/dw);
   gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
   g.drawImage(c,0,0,dw,dh,dx,dy,dw,dh);return true
  }catch(e){lost=true;console.warn('Ampliador: '+e.message);return false}
 }
}
return {revision:'6.6.0',create,scaler,creases}
})();
