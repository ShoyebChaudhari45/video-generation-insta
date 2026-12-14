import {THREE,L,T,icons,P,eo,eio,back,lerp,V,scene,cam,glowS,camRig,el,pop,out,centered,big,ic,dyn,flashes,frame} from './kit.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
await icons(['send','user-plus','lock']);
const A=L.map(x=>x[0]);const M7=(L[7][1]-L[7][0])*0.78;
// fingerprint texture
const N=512;const FC=document.createElement('canvas');FC.width=FC.height=N;const fg=FC.getContext('2d');const img=fg.createImageData(N,N);const field=new Float32Array(N*N);
for(let y=0;y<N;y++)for(let x=0;x<N;x++){const u=(x-N/2)/N,v=(y-N*0.55)/N;const r=Math.hypot(u*1.0,v*0.8);const ang=Math.atan2(v,u);const warp=0.04*Math.sin(ang*2+r*6)+0.02*Math.sin(u*14);const val=Math.sin((r+warp)*95-(v<0?0:v*30));field[y*N+x]=val;const inside=((u/0.36)**2+((v+0.02)/0.46)**2)<1;const ridge=val>0.15&&inside;const i=(y*N+x)*4;img.data[i]=ridge?34:15;img.data[i+1]=ridge?211:23;img.data[i+2]=ridge?238:42;img.data[i+3]=inside?255:0;}
fg.putImageData(img,0,0);const FT=new THREE.CanvasTexture(FC);FT.colorSpace=THREE.SRGBColorSpace;
const FP=new THREE.Mesh(new THREE.PlaneGeometry(1.5,1.5),new THREE.MeshBasicMaterial({map:FT,transparent:true,toneMapped:false}));FP.position.set(0,1.25,0);scene.add(FP);
// minutiae points
const MP=[[0.18,0.22],[-0.2,0.15],[0.05,-0.1],[-0.12,-0.25],[0.22,-0.18],[-0.25,0.35],[0.1,0.4],[-0.05,0.05],[0.28,0.05],[-0.3,-0.05],[0.0,-0.35],[0.15,0.1]];
const MS=MP.map(([x,y],i)=>{const s=glowS(i%2?0xf43f5e:0xfbbf24,0.12,0);s.position.set(x,1.25+y,0.02);scene.add(s);return s;});
const ringM=MP.map(([x,y],i)=>{const r=new THREE.Mesh(new THREE.TorusGeometry(0.045,0.006,6,32),new THREE.MeshBasicMaterial({color:i%2?0xf43f5e:0xfbbf24,transparent:true,opacity:0,toneMapped:false}));r.position.set(x,1.25+y,0.02);scene.add(r);return r;});
const LN=new THREE.LineSegments(new THREE.BufferGeometry(),new THREE.LineBasicMaterial({color:0xfbbf24,transparent:true,opacity:0,toneMapped:false}));{const pts=[];for(let i=0;i<MP.length;i++)for(let j=i+1;j<MP.length;j++){const d=Math.hypot(MP[i][0]-MP[j][0],MP[i][1]-MP[j][1]);if(d<0.28){pts.push(V(MP[i][0],MP[i][1],0.02),V(MP[j][0],MP[j][1],0.02));}}LN.geometry.setFromPoints(pts);}LN.position.y=1.25;scene.add(LN);
// cross-section (ridges + cells)
const XS=new THREE.Group();XS.position.set(0,0.75,0.2);scene.add(XS);
const skinGeo=new THREE.PlaneGeometry(2.2,0.6,200,1);{const p=skinGeo.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i);if(p.getY(i)<0)p.setY(i,-0.3+0.06*Math.max(0,Math.sin(x*14)));}}
const skin=new THREE.Mesh(skinGeo,new THREE.MeshStandardMaterial({color:0xf1c29a,roughness:0.6,side:THREE.DoubleSide}));skin.position.y=0.35;XS.add(skin);
const CELLS=[];for(let i=0;i<22;i++){const c=new THREE.Mesh(new RoundedBoxGeometry(0.085,0.06,0.2,2,0.01),new THREE.MeshStandardMaterial({color:0x334155,emissive:0x000000}));c.position.set(-1.05+i*0.1,-0.05,0);XS.add(c);CELLS.push(c);}
const glassS=new THREE.Mesh(new THREE.BoxGeometry(2.2,0.02,0.22),new THREE.MeshPhysicalMaterial({color:0x93c5fd,transparent:true,opacity:0.3}));glassS.position.y=0.0;XS.add(glassS);
// chip
const CHIP=new THREE.Group();CHIP.position.set(0,0.25,0);scene.add(CHIP);CHIP.add(new THREE.Mesh(new RoundedBoxGeometry(0.5,0.08,0.5,3,0.02),new THREE.MeshStandardMaterial({color:0x111827,metalness:0.8,roughness:0.3})));
for(let i=0;i<8;i++){for(const s of [-1,1]){const pin=new THREE.Mesh(new THREE.BoxGeometry(0.03,0.02,0.08),new THREE.MeshStandardMaterial({color:0xd1d5db,metalness:1}));pin.position.set(-0.21+i*0.06,0,s*0.29);CHIP.add(pin);}}
const chipG=glowS(0x22c55e,0.9,0);chipG.position.y=0.1;CHIP.add(chipG);
const DROPS=[];for(let i=0;i<8;i++){const d=new THREE.Mesh(new THREE.SphereGeometry(0.06,16,12),new THREE.MeshPhysicalMaterial({color:0xdbeafe,transparent:true,opacity:0.6,roughness:0,transmission:0.5}));d.scale.z=0.4;d.position.set((Math.random()-0.5)*0.6,1.25+(Math.random()-0.5)*0.7,0.05);scene.add(d);DROPS.push(d);}
const K=[[0,[0,1.25,3.0],[0,1.15,0]],[A[1],[0,1.3,2.5],[0,1.2,0]],[A[2],[0,1.0,2.6],[0,0.85,0]],[A[3],[0,1.25,3.0],[0,1.15,0]],[A[6],[0,1.0,3.2],[0,0.85,0]],[A[8],[0,1.25,3.0],[0,1.15,0]],[A[9],[0,1.25,3.2],[0,1.1,0]]];
const cr=camRig(K,[A[0]+2.0,A[5]+1.2,A[7]+M7,0.05,A[0]+2.4,A[1],A[2],A[3],A[4],A[5],A[6],A[7],A[8],A[9]]);
function ui(t){let h='';
 if(t<A[1]){h+=big(t<A[0]+2.0?'🔓 0.5 SEC MEIN':'PAR DEKHTA KYA HAI? 🤔','#fff',140,t,t<A[0]+2.0?0.05:A[0]+2.0,t<A[0]+2.0?A[0]+2.0:A[1],80);}
 if(t>=A[1]&&t<A[2]){h+=big('RIDGES ⛰️ + VALLEYS 🕳️','#67e8f9',140,t,A[1],A[2],70);if(t>=A[1]+4.2)h+=centered(t,A[1]+4.2,A[2],`<span class="pill dark" style="font:40px IDX">🧬 har insaan ka alag</span>`,1290);}
 if(t>=A[2]&&t<A[3])h+=big('⚡ CAPACITIVE CELLS','#fde68a',140,t,A[2],A[3],80);
 if(t>=A[3]&&t<A[4])h+=el(`<div style="display:flex;gap:16px;justify-content:center"><div class="glass card" style="text-align:center"><div style="font:84px IDX">💡</div><div style="font:38px IDX;color:#fff">OPTICAL</div><div style="font:30px IDB;color:#94a3b8">light se photo</div></div><div class="glass card" style="text-align:center;opacity:${eo(P(t,A[3]+2.6,0.3))}"><div style="font:84px IDX">🔊</div><div style="font:38px IDX;color:#fff">ULTRASONIC</div><div style="font:30px IDB;color:#94a3b8">awaaz se 3D map</div></div></div>`,`left:0;right:0;top:140px;opacity:${eo(P(t,A[3],0.3))}`);
 if(t>=A[4]&&t<A[5])h+=big('📸 PHOTO SAVE? ❌','#ff6b5f',140,t,A[4],A[5],92);
 if(t>=A[5]&&t<A[6]){h+=big('📍 MINUTIAE','#fbbf24',140,t,A[5],A[6],96);h+=el(`<div style="display:flex;gap:12px;justify-content:center"><span class="pill dark" style="font:34px IDX">🟡 line khatam</span><span class="pill dark" style="font:34px IDX">🔴 line bati</span></div>`,`left:0;right:0;top:270px;opacity:${eo(P(t,A[5]+1.2,0.3))}`);}
 if(t>=A[6]&&t<A[7]){h+=big('🔢 TEMPLATE → 🔒 CHIP','#5ef2b0',140,t,A[6],A[7],78);}
 if(t>=A[7]&&t<A[8]){h+=big(t<A[7]+M7?'NAYA TEMPLATE ↔ MATCH?':'✅ MATCH = UNLOCK','#5ef2b0',140,t,t<A[7]+M7?A[7]:A[7]+M7,t<A[7]+M7?A[7]+M7:A[8],72);}
 if(t>=A[8]&&t<A[9]){h+=big('💧 GEELI UNGLI = ❌','#93c5fd',140,t,A[8],A[9],80);if(t>=A[8]+1.6)h+=centered(t,A[8]+1.6,A[9],`<span class="pill coral" style="font:42px IDX">Try again 😩</span>`,1290);}
 if(t>=A[9]){const p=pop(t,A[9],0.35);h+=el(`<div style="font:76px/1.05 IDX;color:#fff">PHOTO NAHI,<br><span style="color:#fbbf24">POINTS</span> 📍</div>`,`left:0;right:0;top:140px;text-align:center;opacity:${p.a};transform:scale(${p.s})`);
  h+=el(`<div style="display:flex;gap:14px;justify-content:center"><span class="pill blue" style="font:40px IDX">${ic('user-plus','#fff',40)}FOLLOW</span>${t>=A[9]+2.6?`<span class="pill amber" style="font:36px IDX">${ic('send','#1c1206',34)}"try again" dost ko</span>`:''}</div>`,`left:0;right:0;top:1500px;opacity:${eo(P(t,A[9]+0.5,0.3))}`);}
 h+=sub(t)+bar(t);
 dyn.innerHTML=h;}

// ===== attention upgrades =====
const SUB=['Ungli pehchaani… par <b>DEKHTA</b> kya hai? 🤔','<b>RIDGES</b> ⛰️ + <b>VALLEYS</b> 🕳️ = tumhara pattern','Chhote <b>CELLS</b> charge ka farq naapte hain ⚡','Light se <b>PHOTO</b> 💡 · Awaaz se <b>3D MAP</b> 🔊','Photo <b>SAVE NAHI</b> hoti ❌','Line khatam 🟡 · Line bati 🔴 = <b>MINUTIAE</b>','Points → <b>TEMPLATE</b> → secure <b>CHIP</b> 🔒','Naya ↔ purana · <b>MATCH = UNLOCK</b> ✅','Geeli / kati ungli = pattern <b>SAAF NAHI</b> 💧','<b>FOLLOW</b> + "try again" wale dost ko bhejo 📤'];
function sub(t){if(t>=L[L.length-1][0])return '';let i=-1;for(let k=0;k<L.length;k++)if(t>=L[k][0]-0.05&&t<L[k][1]+0.25)i=k;if(i<0)return '';const p=pop(t,L[i][0]-0.05,0.2);return el(`<div style="display:inline-block;padding:16px 26px;border-radius:22px;background:rgba(5,8,16,.78);border:1px solid rgba(255,255,255,.15);font:46px/1.2 IDX;color:#fff">${SUB[i].replace(/<b>/g,'<span style="color:#fde047">').replace(/<\/b>/g,'</span>')}</div>`,`left:40px;right:40px;top:1480px;text-align:center;opacity:${p.a*out(t,L[i][1]+0.25)};transform:translateY(${(1-p.a)*30}px) scale(${p.s})`);}
function bar(t){return el(`<div style="height:10px;border-radius:5px;background:linear-gradient(90deg,#22d3ee,#fde047);width:${(t/T*100).toFixed(2)}%"></div>`,'left:0;right:0;top:0;background:rgba(255,255,255,.08);height:10px');}
const BURST=[];for(let i=0;i<26;i++){const m=glowS([0x22d3ee,0xfde047,0xf43f5e][i%3],0.1,0);scene.add(m);BURST.push({m,a:Math.random()*6.28,v:0.8+Math.random()*1.2});}
function burst(t){let bt=-1;for(const l of L){const d=t-l[0];if(d>=0&&d<0.7)bt=d;}BURST.forEach(b=>{if(bt<0){b.m.material.opacity=0;return;}b.m.position.set(FP.position.x+Math.cos(b.a)*b.v*bt,FP.position.y+Math.sin(b.a)*b.v*bt,0.3);b.m.material.opacity=0.9*(1-bt/0.7);});}
const BEAM=new THREE.Mesh(new THREE.PlaneGeometry(0.85,0.025),new THREE.MeshBasicMaterial({color:0x4ade80,transparent:true,opacity:0,toneMapped:false,blending:THREE.AdditiveBlending}));scene.add(BEAM);const BEAMG=glowS(0x4ade80,0.5,0);scene.add(BEAMG);
const HALO=glowS(0x22d3ee,2.6,0);HALO.position.z=-0.2;scene.add(HALO);
function extras(t){const scanOn=(t<L[1][0])||(t>=L[7][0]&&t<L[8][0]);const k=((t*0.9)%1);BEAM.visible=BEAMG.visible=scanOn&&FP.visible;const y=FP.position.y+0.6*FP.scale.x-1.2*FP.scale.x*k;BEAM.position.set(0,y,0.05);BEAM.scale.x=FP.scale.x;BEAM.material.opacity=scanOn?0.9:0;BEAMG.position.set(0,y,0.06);BEAMG.material.opacity=scanOn?0.5:0;
 HALO.visible=FP.visible;HALO.position.set(0,FP.position.y,-0.2);HALO.scale.setScalar(2.4*FP.scale.x*(1+0.08*Math.sin(t*4)));HALO.material.opacity=0.22+0.12*Math.sin(t*4);
 FP.rotation.set(0.12*Math.sin(t*0.9),0.22*Math.sin(t*0.6),0);burst(t);}

window.renderAt=(t)=>{cr(t);
 const fpOn=!(t>=A[2]&&t<A[3]);FP.visible=fpOn;
 const sc=t<A[1]?1:1;FP.scale.setScalar(back(P(t,0.05,0.5))*(t>=A[6]&&t<A[8]?lerp(1,0.55,eio(P(t,A[6],0.6))):1));FP.position.y=t>=A[6]&&t<A[8]?lerp(1.25,1.6,eio(P(t,A[6],0.6))):1.25;
 FP.material.opacity=t>=A[5]&&t<A[8]?lerp(1,0.25,eo(P(t,A[5]+0.6,0.8))):1;
 if(t>=A[4]&&t<A[5]){FP.material.opacity=0.6+0.4*Math.sin(t*10);}
 // minutiae
 const mOn=t>=A[5]&&t<A[8];MS.forEach((s,i)=>{s.material.opacity=mOn?eo(P(t,A[5]+0.4+i*0.15,0.2)):0;s.position.y=FP.position.y+MP[i][1]*FP.scale.x;s.position.x=MP[i][0]*FP.scale.x;});
 ringM.forEach((r,i)=>{r.material.opacity=mOn?eo(P(t,A[5]+0.4+i*0.15,0.2)):0;r.position.copy(MS[i].position);r.scale.setScalar(FP.scale.x);});
 LN.material.opacity=t>=A[6]&&t<A[8]?0.8:0;LN.position.y=FP.position.y;LN.scale.setScalar(FP.scale.x);LN.position.x=0;
 // cross-section
 const xsOn=t>=A[2]&&t<A[3];XS.visible=xsOn;XS.scale.setScalar(xsOn?0.42*back(P(t,A[2],0.5)):0.001);
 CELLS.forEach((c,i)=>{const x=-1.05+i*0.1;const ridge=Math.sin(x*14)>0;const scan=((t-A[2])*6)%22;const on=t>=A[2]+1.0&&i<=scan;c.material.emissive.set(on?(ridge?0x22d3ee:0x1e3a8a):0x000000);c.material.emissiveIntensity=on?1:0;});
 // chip
 const chipOn=t>=A[6]&&t<A[8]+0.5;CHIP.visible=chipOn;CHIP.scale.setScalar(chipOn?back(P(t,A[6]+0.6,0.4)):0.001);CHIP.rotation.set(0.9,t*0.5,0);chipG.material.opacity=t>=A[7]+M7&&t<A[8]?0.8:0.25;
 DROPS.forEach((d,i)=>{d.visible=t>=A[8]&&t<A[9];d.scale.setScalar(back(P(t,A[8]+0.2+i*0.1,0.3)));d.scale.z=0.4;});
 flashes(t,[[A[0]+0.8,0.3,'#86efac'],[A[7]+M7,0.3,'#86efac'],[A[8]+1.6,0.25,'#ef4444']]);
 extras(t);ui(t);frame(t);};
window.ready=true;
