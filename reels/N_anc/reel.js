import {THREE,L,T,icons,P,eo,eio,back,lerp,V,scene,cam,glowS,camRig,el,pop,out,centered,big,ic,dyn,flashes,frame} from './kit.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
await icons(['send','user-plus']);
const A=L.map(x=>x[0]);
// headphones
const HP=new THREE.Group();HP.position.set(0,1.75,0);scene.add(HP);
const mat=new THREE.MeshStandardMaterial({color:0x1f2937,roughness:0.35,metalness:0.4});const pad=new THREE.MeshStandardMaterial({color:0x111827,roughness:0.9});
const band=new THREE.Mesh(new THREE.TorusGeometry(0.55,0.045,16,80,Math.PI),mat);band.position.y=0.05;HP.add(band);
const CUPS=[];for(const s of [-1,1]){const g=new THREE.Group();g.position.set(s*0.55,0,0);const c=new THREE.Mesh(new THREE.CylinderGeometry(0.24,0.24,0.16,48),mat);c.rotation.z=Math.PI/2;g.add(c);const p=new THREE.Mesh(new THREE.TorusGeometry(0.19,0.06,16,48),pad);p.rotation.y=Math.PI/2;p.position.x=-s*0.09;g.add(p);
 const ring=new THREE.Mesh(new THREE.TorusGeometry(0.2,0.012,8,64),new THREE.MeshBasicMaterial({color:0x60a5fa,toneMapped:false}));ring.rotation.y=Math.PI/2;ring.position.x=s*0.085;g.add(ring);
 const mic=glowS(0xfbbf24,0.22,0);mic.position.set(s*0.1,0.12,0.12);g.add(mic);g.userData={ring,mic};HP.add(g);CUPS.push(g);}
// waves
const NP=200,W=2.0;function waveLine(col,w){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(NP*3),3));const l=new THREE.Line(g,new THREE.LineBasicMaterial({color:col,transparent:true,opacity:0,toneMapped:false,linewidth:w}));scene.add(l);return l;}
// use tubes look via multiple offset lines for thickness
function thick(col){const arr=[];for(let k=0;k<4;k++){arr.push(waveLine(col));}return arr;}
const WN=thick(0xef4444),WA=thick(0x3b82f6),WS=thick(0x22c55e);
const glowN=glowS(0xef4444,0.0,0),glowS2=glowS(0x22c55e,0,0);
function setWave(arr,y,amp,ph,op,fn){arr.forEach((l,k)=>{const p=l.geometry.attributes.position.array;for(let i=0;i<NP;i++){const x=-W/2+W*i/(NP-1);const yy=fn?fn(x):amp*Math.sin(x*9-ph);p[i*3]=x;p[i*3+1]=y+yy+(k-1.5)*0.004;p[i*3+2]=0.3+(k%2)*0.003;}l.geometry.attributes.position.needsUpdate=true;l.material.opacity=op;});}
// icons sprites
function emo(e,s){const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');g.font='200px IDX';g.textAlign='center';g.fillText(e,128,200);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;const m=new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true,toneMapped:false,fog:false}));m.scale.set(s,s,1);scene.add(m);return m;}
const PLANE=emo('✈️',0.55),FAN=emo('❄️',0.45),ENG=emo('⚙️',0.5),TALK=emo('🗣️',0.5),HORN=emo('📯',0.45),EAR=emo('👂',0.5);
const K=[[0,[0,1.45,3.6],[0,1.35,0]],[A[1],[0,1.25,3.2],[0,1.05,0]],[A[2],[0.6,1.7,2.4],[0,1.7,0]],[A[3],[0,1.25,3.2],[0,1.05,0]],[A[9],[0,1.45,3.6],[0,1.35,0]]];
const cr=camRig(K,[0.05,A[0]+2.8,A[1],A[2],A[3],A[4],A[4]+2.0,A[5],A[6],A[7],A[8],A[9]]);
function ui(t){let h='';
 if(t<A[1]){h+=big(t<A[0]+2.8?'✈️ SHOR… 😫':'🎧 ON = SANNATA 🤫','#fff',140,t,t<A[0]+2.8?0.05:A[0]+2.8,t<A[0]+2.8?A[0]+2.8:A[1],90);}
 if(t>=A[1]&&t<A[2])h+=big('AWAAZ = HAWA KI LEHREIN 🌊','#fca5a5',140,t,A[1],A[2],66);
 if(t>=A[2]&&t<A[3])h+=big('🎤 BAHAR MICS<br>SHOR SUNTE HAIN','#fde68a',140,t,A[2],A[3],76);
 if(t>=A[3]&&t<A[4]){h+=big('ULTI LEHAR 🔄','#93c5fd',140,t,A[3],A[4],92);}
 if(t>=A[4]&&t<A[5]){h+=big('🔴 + 🔵 = 🟢 SANNATA','#5ef2b0',140,t,A[4],A[5],74);if(t>=A[4]+2.6)h+=centered(t,A[4]+2.6,A[5],`<span class="pill dark" style="font:38px IDX">destructive interference</span>`,260);}
 if(t>=A[5]&&t<A[6])h+=big('⚡ HAR PAL, LAGAATAAR','#fff',140,t,A[5],A[6],74);
 if(t>=A[6]&&t<A[7])h+=big('⚙️ ENGINE GHOON = ✅','#5ef2b0',140,t,A[6],A[7],74);
 if(t>=A[7]&&t<A[8])h+=big('🗣️ BOLNA / 📯 HORN<br>= POORA NAHI ⚠️','#fbbf24',140,t,A[7],A[8],70);
 if(t>=A[8]&&t<A[9])h+=big('👂 TRANSPARENCY MODE','#67e8f9',140,t,A[8],A[9],70);
 // labels for waves
 const lab=(txt,col,y,t0,t1)=>t>=t0&&t<t1?el(`<span style="font:34px IDX;color:${col}">${txt}</span>`,`left:60px;top:${y}px;opacity:${eo(P(t,t0,0.3))}`):'';
 h+=lab('🔴 SHOR','#fca5a5',1010,A[1]+0.3,A[6]);h+=lab('🔵 ULTI LEHAR','#93c5fd',1230,A[3]+0.3,A[6]);h+=lab('🟢 RESULT','#86efac',1450,A[4]+0.3,A[6]);
 if(t>=A[9]){const p=pop(t,A[9],0.35);h+=el(`<div style="font:76px/1.05 IDX;color:#fff">SHOR KO SHOR SE<br><span style="color:#5ef2b0">KAATA</span> 🎧</div>`,`left:0;right:0;top:140px;text-align:center;opacity:${p.a};transform:scale(${p.s})`);
  h+=el(`<div style="display:flex;gap:14px;justify-content:center"><span class="pill blue" style="font:40px IDX">${ic('user-plus','#fff',40)}FOLLOW</span>${t>=A[9]+2.6?`<span class="pill amber" style="font:38px IDX">${ic('send','#1c1206',36)}🚇 METRO DOST KO</span>`:''}</div>`,`left:0;right:0;top:1500px;opacity:${eo(P(t,A[9]+0.5,0.3))}`);}
 dyn.innerHTML=h;}
window.renderAt=(t)=>{cr(t);
 const ph=t*6;
 const wv=(t>=A[1]&&t<A[2])||(t>=A[3]&&t<A[9]);const kk=eio(P(t,wv?(t>=A[3]?A[3]:A[1]):(t>=A[9]?A[9]:A[2]),0.6));const sc0=wv?lerp(1,0.6,kk):lerp(0.6,1,kk);HP.scale.setScalar(back(P(t,0.05,0.5))*(t<A[1]?1:sc0));HP.position.y=t<A[1]?1.75:(wv?lerp(1.75,1.5,kk):lerp(1.5,1.75,kk));HP.rotation.y=0.25*Math.sin(t*0.5);
 const anc=(t>=A[0]+2.8&&t<A[1])||t>=A[3];
 CUPS.forEach(c=>{c.userData.ring.material.color.set(anc?0x22c55e:0x60a5fa);c.userData.mic.material.opacity=(t>=A[2]&&t<A[3])||(t>=A[8]&&t<A[9])?0.6+0.4*Math.sin(t*10):0;});
 // waves
 const wOn=t>=A[1]&&t<A[9];const steady=t<A[7];
 const noiseFn=steady?null:(x)=>{const b=Math.sin(x*9-ph)*0.12+((Math.sin(x*37-ph*4)>0.6)?0.12*Math.sin(x*60-ph*5):0);return b;};
 const residual=steady?0.006:0.05;
 setWave(WN,0.98,0.13,ph,wOn?eo(P(t,A[1]+0.2,0.5)):0,noiseFn);
 setWave(WA,0.7,0.13,ph+Math.PI,t>=A[3]&&t<A[9]?eo(P(t,A[3]+0.3,0.5)):0,steady?null:(x)=>-Math.sin(x*9-ph)*0.12);
 const sumAmp=t<A[4]+0.5?0.13:lerp(0.13,0,eio(P(t,A[4]+0.5,1.2)));
 setWave(WS,0.42,0,ph,t>=A[4]&&t<A[9]?eo(P(t,A[4]+0.3,0.5)):0,(x)=>{if(!steady)return ((Math.sin(x*37-ph*4)>0.6)?0.1*Math.sin(x*60-ph*5):0)+residual*Math.sin(x*20-ph);return sumAmp*Math.sin(x*9-ph);});
 if(t>=A[8]){[WN,WA,WS].forEach(a=>a.forEach(l=>l.material.opacity*=1-P(t,A[8],0.4)));}
 // sprites
 const show=(m,x,y,on)=>{m.visible=on;if(on){m.position.set(x,y+0.03*Math.sin(t*3+x),0.2);}};
 show(PLANE,-0.7,0.75,t<A[1]);show(FAN,0.7,0.8,t<A[1]);show(ENG,-0.75,1.25,t>=A[6]&&t<A[7]);show(TALK,-0.75,1.25,t>=A[7]&&t<A[8]);show(HORN,0.75,1.25,t>=A[7]+1.2&&t<A[8]);show(EAR,0,1.0,t>=A[8]&&t<A[9]);
 if(t<A[1]){const shake=t<A[0]+2.8?0.05*Math.sin(t*40):0;PLANE.position.x+=shake;FAN.position.x-=shake;PLANE.material.opacity=FAN.material.opacity=t<A[0]+2.8?1:0.25;}
 flashes(t,[[A[0]+2.8,0.3,'#86efac'],[A[4]+1.7,0.25,'#86efac']]);
 ui(t);frame(t);};
window.ready=true;
