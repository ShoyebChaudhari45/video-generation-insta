import {THREE,TL,L,T,icons,P,eo,eio,back,lerp,V,scene,cam,glowS,camRig,el,pop,out,centered,big,ic,dyn,flashes,frame,rnd} from './kit.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
await icons(['send','bookmark','pin','book-open','external-link','git-commit-horizontal']);
const A=L.map(x=>x[0]);
// contribution grid (3D)
const GW=20,GH=7;const GR=new THREE.InstancedMesh(new RoundedBoxGeometry(0.085,0.085,0.085,2,0.015),new THREE.MeshStandardMaterial({roughness:0.5}),GW*GH);GR.position.set(0,0.35,0);scene.add(GR);
const dm=new THREE.Object3D(),col=new THREE.Color();const LV=[];for(let i=0;i<GW*GH;i++)LV.push(rnd());
const K=[[0,[0,1.6,2.7],[0,0.55,0]],[A[3],[0,1.4,2.8],[0,0.62,0]],[A[8],[0.5,1.2,2.3],[0,0.5,0]],[A[9],[0,1.5,2.8],[0,0.55,0]]];
const CO=TL.C;
const cr=camRig(K,[0.05,A[1],A[2],A[3],A[4],A[5],A[6],A[7],A[8],A[9]]);
function card(inner,top,t0,t1,t){if(t<t0||t>=t1)return '';const p=pop(t,t0);return el(inner,`left:60px;right:60px;top:${top}px;opacity:${p.a*out(t,t1)};transform:scale(${p.s})`,'glass card');}
function ui(t){let h='';
 if(t<A[1]){h+=big('GITHUB LINK PE<br>CLICK KIYA… 👀','#fff',140,t,0.05,A[1],84);}
 if(t>=A[1]&&t<A[2]){h+=el(`<div style="text-align:center"><div style="font:110px IDX">🫥</div><div style="font:44px IDX;color:#fca5a5">Khaali profile · copy projects</div><div style="font:36px IDB;color:#94a3b8;margin-top:8px">"No repositories pinned"</div></div>`,`left:60px;right:60px;top:150px;opacity:${eo(P(t,A[1],0.3))}`,'glass card');}
 if(t>=A[2]&&t<A[3])h+=big('4 FIXES 🛠️','#5ef2b0',140,t,A[2],A[3],110);
 h+=card(`<div style="font:30px JBB;color:#86efac">${ic('book-open','#86efac',30)} 1 · PROFILE README</div><div style="font:44px/1.3 IDX;color:#fff;margin-top:12px">👋 Hi, main Rahul<br>🛠️ React + Node apps banata hoon<br>📩 rahul@email · 🔗 portfolio</div>`,130,A[3],A[4],t);
 if(t>=A[4]&&t<A[5]){const pins=[['🏪 shop-billing-app','React · Node'],['🎓 attendance-bot','Python'],['🍔 food-order-site','Next.js']];h+=el(`<div style="font:30px JBB;color:#86efac;margin-bottom:10px">${ic('pin','#86efac',30)} 2 · PINNED (best 3–4)</div>`+pins.map(([n,l],i)=>`<div style="border:2px solid #334155;border-radius:18px;padding:14px 18px;margin:10px 0;opacity:${eo(P(t,A[4]+0.4+i*0.4,0.3))}"><div style="font:40px IDX;color:#60a5fa">${n}</div><div style="font:28px ISB;color:#94a3b8">${l}</div></div>`).join(''),`left:60px;right:60px;top:130px`,'glass card');}
 h+=card(`<div style="font:30px JBB;color:#86efac">${ic('book-open','#86efac',30)} 3 · PROJECT README</div><div style="font:40px/1.35 IDX;color:#fff;margin-top:10px">🎯 Problem: dukaan ka billing slow<br>🖼️ Screenshot<br>${ic('external-link','#5ef2b0',36)} <span style="color:#5ef2b0">Live demo link</span></div>`,130,A[5],A[6],t);
 if(t>=A[6]&&t<A[7])h+=big('🔗 LIVE LINK > CODE','#5ef2b0',140,t,A[6],A[7],86);
 if(t>=A[7]&&t<A[8]){h+=el(`<div style="font:30px JBB;color:#86efac;margin-bottom:12px">${ic('git-commit-horizontal','#86efac',30)} 4 · COMMIT MESSAGES</div><div style="font:38px JBB;color:#fca5a5;text-decoration:line-through">"final final 2"</div><div style="font:38px JBB;color:#fca5a5;text-decoration:line-through;margin-top:6px">"changes"</div><div style="font:36px JBB;color:#86efac;margin-top:14px;opacity:${eo(P(t,A[7]+CO[7][3]-0.1,0.3))}">✅ "Login page pe validation add kiya"</div>`,`left:60px;right:60px;top:130px;opacity:${eo(P(t,A[7],0.3))}`,'glass card');}
 if(t>=A[8]&&t<A[9]){h+=big('📋 TUTORIAL COPY ❌<br>🧩 REAL PROBLEM ✅','#fff',140,t,A[8],A[9],74);}
 if(t>=A[9]){const p=pop(t,A[9],0.35);h+=el(`<div style="font:76px/1.05 IDX;color:#fff">GITHUB =<br><span style="color:#5ef2b0">PORTFOLIO</span> 💼</div>`,`left:0;right:0;top:140px;text-align:center;opacity:${p.a};transform:scale(${p.s})`);
  h+=el(`<div style="display:flex;gap:14px;justify-content:center"><span class="pill blue" style="font:40px IDX">${ic('bookmark','#fff',38)}SAVE</span>${t>=A[9]+CO[9][1]?`<span class="pill amber" style="font:36px IDX">${ic('send','#1c1206',34)}khaali-GitHub dost ko</span>`:''}</div>`,`left:0;right:0;top:1500px;opacity:${eo(P(t,A[9]+0.4,0.3))}`);}
 h+=sub(t)+bar(t);
 dyn.innerHTML=h;}
window.renderAt=(t)=>{cr(t);
 const fill=t<A[2]?0.04:eio(P(t,A[2],A[9]-A[2]))*0.85+0.04;
 for(let x=0;x<GW;x++)for(let y=0;y<GH;y++){const i=x*GH+y;const on=LV[i]<fill*(0.5+x/GW);const lvl=on?Math.min(3,Math.floor(LV[(i*7)%LV.length]*4)):-1;const hgt=lvl<0?0.02:0.04+lvl*0.05;
  dm.position.set((x-GW/2+0.5)*0.105,hgt/2,(y-GH/2+0.5)*0.105);dm.scale.set(1,Math.max(0.2,hgt/0.085),1);dm.updateMatrix();GR.setMatrixAt(i,dm.matrix);
  GR.setColorAt(i,col.set(lvl<0?0x1e293b:[0x0e4429,0x006d32,0x26a641,0x39d353][lvl]));}
 GR.instanceMatrix.needsUpdate=true;GR.instanceColor.needsUpdate=true;GR.rotation.y=0.25*Math.sin(t*0.4);GR.scale.setScalar(back(P(t,0.05,0.6))*0.62);
 flashes(t,[[A[2],0.25,'#86efac']]);
 extras(t);ui(t);frame(t);};
window.ready=true;

const SUB=['Resume pe GitHub… recruiter ko <b>KYA DIKHEGA?</b> 👀','Khaali profile · <b>COPY</b> projects = baat khatam ❌','<b>4 CHEEZEIN</b> theek karo 🛠️','1 · <b>PROFILE README</b>: kaun · kya · contact','2 · Best <b>3–4 PROJECTS PIN</b> 📌','3 · Har project ka <b>README</b> 📄','<b>LIVE LINK</b> sabse zaroori 🔗','4 · <b>COMMIT MESSAGES</b> saaf ✍️','Tutorial copy nahi · <b>REAL PROBLEM</b> solve karo 💡',''];
function sub(t){let i=-1;for(let k=0;k<L.length;k++)if(t>=L[k][0]-0.05&&t<L[k][1]+0.25)i=k;if(i<0||!SUB[i])return '';const p=pop(t,L[i][0]-0.05,0.2);return el(`<div style="display:inline-block;padding:16px 26px;border-radius:22px;background:rgba(5,8,16,.8);border:1px solid rgba(255,255,255,.15);font:46px/1.2 IDX;color:#fff">${SUB[i].replace(/<b>/g,'<span style="color:#fde047">').replace(/<\/b>/g,'</span>')}</div>`,`left:40px;right:40px;top:1500px;text-align:center;opacity:${p.a*out(t,L[i][1]+0.25)};transform:translateY(${(1-p.a)*30}px) scale(${p.s})`);}
function bar(t){return el(`<div style="height:10px;border-radius:5px;background:linear-gradient(90deg,#22c55e,#fde047);width:${(t/T*100).toFixed(2)}%"></div>`,'left:0;right:0;top:0;background:rgba(255,255,255,.08);height:10px');}
const BURST=[];for(let i=0;i<26;i++){const m=glowS([0x60a5fa,0xfde047,0x22c55e][i%3],0.12,0);scene.add(m);BURST.push({m,a:Math.random()*6.28,v:1.2+Math.random()*1.6});}
function extras(t){let bt=-1;for(const x of A){const d=t-x;if(d>=0&&d<0.7)bt=d;}BURST.forEach(b=>{if(bt<0){b.m.material.opacity=0;return;}b.m.position.set(Math.cos(b.a)*b.v*bt,0.6+Math.abs(Math.sin(b.a))*b.v*bt*0.6,Math.sin(b.a)*b.v*bt*0.6);b.m.material.opacity=0.9*(1-bt/0.7);});}
