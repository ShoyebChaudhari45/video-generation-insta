import * as THREE from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
export {THREE};
export const TL=await (await fetch('tl.json')).json(); export const L=TL.L, T=TL.total;
export const ICON={};
export async function icons(names){for(const n of names){ICON[n]=(await (await fetch('node_modules/lucide-static/icons/'+n+'.svg')).text());}}
await document.fonts.load('64px IDX'); await document.fonts.load('40px JBB'); await document.fonts.load('40px IDB'); await document.fonts.load('40px ISB'); await document.fonts.load('30px JBM');
export const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)), P=(t,a,d)=>d>0?cl((t-a)/d):(t>=a?1:0);
export const eo=x=>1-Math.pow(1-cl(x),3), eio=x=>{x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2}, back=(x,s=1.6)=>{x=cl(x);return 1+(s+1)*Math.pow(x-1,3)+s*Math.pow(x-1,2)};
export const lerp=(a,b,x)=>a+(b-a)*x; export const V=(x,y,z)=>new THREE.Vector3(x,y,z);
export const R=new THREE.WebGLRenderer({canvas:document.getElementById('c'),antialias:true,alpha:true,preserveDrawingBuffer:true});
R.setPixelRatio(1); R.setSize(720,1280,false); R.toneMapping=THREE.ACESFilmicToneMapping; R.toneMappingExposure=1.08; R.outputColorSpace=THREE.SRGBColorSpace;
export const scene=new THREE.Scene(); scene.fog=new THREE.Fog(0x05070f,9,26);
const pm=new THREE.PMREMGenerator(R); scene.environment=pm.fromScene(new RoomEnvironment(),0.04).texture; scene.environmentIntensity=0.9;
export const cam=new THREE.PerspectiveCamera(48,720/1280,0.05,100);
const key=new THREE.DirectionalLight(0xfff3e6,2.4); key.position.set(3,6,4); scene.add(key);
const rim=new THREE.DirectionalLight(0x5b8cff,3.0); rim.position.set(-5,3,-4); scene.add(rim);
scene.add(new THREE.AmbientLight(0x8899bb,0.5));
export function radTex(inner,outer){const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');const gr=g.createRadialGradient(128,128,4,128,128,128);gr.addColorStop(0,inner);gr.addColorStop(1,outer);g.fillStyle=gr;g.fillRect(0,0,256,256);return new THREE.CanvasTexture(c);}
export const GLOW=radTex('rgba(255,255,255,1)','rgba(255,255,255,0)');
export const glowS=(col,s,op=0.9)=>{const m=new THREE.Sprite(new THREE.SpriteMaterial({map:GLOW,color:col,transparent:true,opacity:op,depthWrite:false,blending:THREE.AdditiveBlending,toneMapped:false,fog:false}));m.scale.set(s,s,1);return m;};
let sd=7; export const rnd=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};
export const stars=new THREE.Points((()=>{const g=new THREE.BufferGeometry();const n=900,a=new Float32Array(n*3);for(let i=0;i<n;i++){const r=14+rnd()*6,th=rnd()*Math.PI*2,ph=Math.acos(2*rnd()-1);a[i*3]=r*Math.sin(ph)*Math.cos(th);a[i*3+1]=r*Math.cos(ph);a[i*3+2]=r*Math.sin(ph)*Math.sin(th);}g.setAttribute('position',new THREE.BufferAttribute(a,3));return g;})(),new THREE.PointsMaterial({color:0xdbe4f0,size:0.035,transparent:true,opacity:0.8,fog:false,toneMapped:false}));scene.add(stars);
// floating dust
export const dust=(()=>{const g=new THREE.BufferGeometry();const n=260,a=new Float32Array(n*3);for(let i=0;i<n;i++){a[i*3]=(rnd()-0.5)*8;a[i*3+1]=rnd()*5-1;a[i*3+2]=(rnd()-0.5)*6-1;}g.setAttribute('position',new THREE.BufferAttribute(a,3));const m=new THREE.Points(g,new THREE.PointsMaterial({map:GLOW,color:0x93c5fd,size:0.06,transparent:true,opacity:0.5,depthWrite:false,blending:THREE.AdditiveBlending,toneMapped:false}));scene.add(m);return m;})();
// camera keys: [[t,[px,py,pz],[lx,ly,lz]],...]
export function camRig(K,PUNCH,tr=0.7){return (t)=>{let i=0;for(let k=0;k<K.length;k++)if(t>=K[k][0])i=k;let p,q;if(i===0){p=K[0][1];q=K[0][2];}else{const a=K[i-1],b=K[i];const x=eio(Math.min(1,(t-b[0])/tr));p=a[1].map((v,j)=>lerp(v,b[1][j],x));q=a[2].map((v,j)=>lerp(v,b[2][j],x));}
 let f=0;for(const pp of PUNCH){const d=t-pp;if(d>=0&&d<0.45)f=Math.max(f,Math.sin(Math.PI*d/0.45));}
 cam.fov=48-6*f;cam.updateProjectionMatrix();cam.position.set(p[0]+0.06*Math.sin(t*0.5),p[1]+0.03*Math.sin(t*0.8),p[2]-0.08*Math.sin(t*0.3));cam.lookAt(q[0],q[1],q[2]);};}
// DOM helpers
export function el(html,style,cls=''){return `<div class="abs ${cls}" style="${style}">${html}</div>`;}
export function pop(t,t0,dur=0.26){return {a:eo(P(t,t0,dur)),s:0.86+0.14*back(P(t,t0,dur+0.05))};}
export function out(t,t1,d=0.18){return 1-P(t,t1-d,d);}
export function centered(t,t0,t1,html,y,extra=''){if(t<t0||t>t1)return '';const p=pop(t,t0);return el(html,`left:0;right:0;top:${y}px;display:flex;justify-content:center;opacity:${p.a*out(t,t1)};transform:translateY(${(1-p.a)*24}px) scale(${p.s});${extra}`);}
export function big(txt,col,top,t,t0,t1,sz){if(t<t0||t>t1)return '';const p=pop(t,t0,0.22);return el(`<div style="font:${sz||(txt.replace(/<[^>]+>/g,'').length>16?72:94)}px/1.05 IDX;color:${col};text-shadow:0 0 30px ${col}99,0 6px 0 #000;text-align:center">${txt}</div>`,`left:24px;right:24px;top:${top}px;opacity:${p.a*out(t,t1)};transform:scale(${p.s})`);}
export function ic(n,c='currentColor',sz=40,sw=2.4){return (ICON[n]||'').replace(/stroke="currentColor"/,`stroke="${c}"`).replace(/stroke-width="[\d.]+"/,`stroke-width="${sw}"`).replace('<svg',`<svg width="${sz}" height="${sz}"`);}
export const dyn=document.getElementById('dyn'), flash=document.getElementById('flash'), cv=document.getElementById('c');
export function flashes(t,list){let fl=0,col='#fff';for(const [ft,fa,c] of list){const d=t-ft;if(d>=0&&d<0.35&&fa*(1-d/0.35)>fl){fl=fa*(1-d/0.35);col=c||'#fff';}}flash.style.opacity=fl;flash.style.background=col;}
export function frame(t){stars.rotation.y=t*0.01;dust.rotation.y=t*0.03;dust.position.y=Math.sin(t*0.4)*0.1;R.render(scene,cam);}
