import {THREE,TL,L,T,icons,P,eo,eio,back,lerp,V,scene,cam,glowS,camRig,el,pop,out,centered,big,ic,dyn,flashes,frame} from './kit.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
await icons(['send','user-plus']);
const A=L.map(x=>x[0]);
const HW=1.6; // half width of house
const HOUSE=new THREE.Group();scene.add(HOUSE);
// heat floor
const HC=document.createElement('canvas');HC.width=HC.height=128;const hg=HC.getContext('2d');const HT=new THREE.CanvasTexture(HC);HT.colorSpace=THREE.SRGBColorSpace;HT.magFilter=THREE.LinearFilter;
const floor=new THREE.Mesh(new THREE.PlaneGeometry(2*HW,2*HW),new THREE.MeshBasicMaterial({map:HT,toneMapped:false}));floor.rotation.x=-Math.PI/2;HOUSE.add(floor);
const wallM=new THREE.MeshStandardMaterial({color:0xcbd5e1,roughness:0.7});const metalM=new THREE.MeshStandardMaterial({color:0x64748b,metalness:0.8,roughness:0.3});
function wall(x1,z1,x2,z2,m=wallM){const len=Math.hypot(x2-x1,z2-z1);const w=new THREE.Mesh(new THREE.BoxGeometry(len,0.42,0.06),m);w.position.set((x1+x2)/2,0.21,(z1+z2)/2);w.rotation.y=-Math.atan2(z2-z1,x2-x1);HOUSE.add(w);return w;}
// outer
wall(-HW,-HW,HW,-HW);wall(-HW,HW,HW,HW);wall(-HW,-HW,-HW,HW);wall(HW,-HW,HW,HW);
// inner cross with doors (gaps): x=0 wall from z=-HW..-0.25 and 0.35..HW ; z=0 wall from x=-HW..-0.9, -0.5..0.5? keep simple
const IW=[[0,-HW,0,-0.25],[0,0.35,0,HW],[-HW,0,-1.0,0],[-0.6,0,HW,0]];IW.forEach(w=>wall(...w));
const almirah=new THREE.Mesh(new THREE.BoxGeometry(0.5,0.6,0.25),metalM);almirah.position.set(1.15,0.3,-1.3);HOUSE.add(almirah);
// router
const RT=new THREE.Group();HOUSE.add(RT);RT.add(new THREE.Mesh(new RoundedBoxGeometry(0.34,0.08,0.22,3,0.03),new THREE.MeshStandardMaterial({color:0xf8fafc,roughness:0.4})));for(const s of [-1,1]){const a=new THREE.Mesh(new THREE.CylinderGeometry(0.012,0.012,0.22,8),new THREE.MeshStandardMaterial({color:0x1f2937}));a.position.set(s*0.12,0.14,-0.08);RT.add(a);}
const rled=glowS(0x22c55e,0.25,1);rled.position.set(0,0.05,0.12);RT.add(rled);
const RINGS=[];for(let i=0;i<5;i++){const r=new THREE.Mesh(new THREE.TorusGeometry(1,0.012,6,120),new THREE.MeshBasicMaterial({color:0x60a5fa,transparent:true,opacity:0,toneMapped:false,blending:THREE.AdditiveBlending}));r.rotation.x=Math.PI/2;HOUSE.add(r);RINGS.push(r);}
function crosses(x1,z1,x2,z2){let n=0;for(const [a,b,c,d] of IW){ // segment intersection
 const den=(x2-x1)*(d-b)-(z2-z1)*(c-a);if(Math.abs(den)<1e-9)continue;const ua=((a-x1)*(d-b)-(b-z1)*(c-a))/den,ub=((a-x1)*(z2-z1)-(b-z1)*(x2-x1))/den;if(ua>0&&ua<1&&ub>0&&ub<1)n++;}return n;}
function sig(x,z,rx,rz,band){const d=Math.hypot(x-rx,z-rz);const w=crosses(rx,rz,x,z);let s=band==='5'?1.15-0.42*d-0.38*w:0.95-0.22*d-0.18*w;if(band==='low')s-=0.25;const ax=Math.abs(x-1.15),az=Math.abs(z+1.3);if(ax<0.25&&az<0.13)s-=0.3;return s;}
function drawHeat(rx,rz,band,a){const img=hg.createImageData(128,128);for(let j=0;j<128;j++)for(let i=0;i<128;i++){const x=-HW+2*HW*(i+0.5)/128,z=-HW+2*HW*(j+0.5)/128;let s=a>0?sig(x,z,rx,rz,band):-1;s=Math.max(0,Math.min(1,s));const k=(j*128+i)*4;
 let r,g,b;if(a<=0){r=24;g=31;b=46;}else if(s>0.6){r=34;g=197;b=94;}else if(s>0.35){const f=(s-0.35)/0.25;r=lerp(250,34,f);g=lerp(204,197,f);b=lerp(21,94,f);}else if(s>0.1){const f=(s-0.1)/0.25;r=lerp(239,250,f);g=lerp(68,204,f);b=lerp(68,21,f);}else{r=60;g=24;b=30;}
 const mix=a;img.data[k]=lerp(24,r,mix);img.data[k+1]=lerp(31,g,mix);img.data[k+2]=lerp(46,b,mix);img.data[k+3]=255;}hg.putImageData(img,0,0);HT.needsUpdate=true;}
// room phones
function emo(e,s){const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');g.font='200px IDX';g.textAlign='center';g.fillText(e,128,200);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;const m=new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true,toneMapped:false,fog:false}));m.scale.set(s,s,1);HOUSE.add(m);return m;}
const PNEAR=emo('📱',0.35),PFAR=emo('💻',0.4);
const K=[[0,[0,6.2,4.6],[0,0,-0.5]],[A[2],[1.0,2.2,2.6],[0,0.2,-0.4]],[A[4],[0,6.2,4.6],[0,0,-0.5]],[A[8],[0,6.4,4.6],[0,0,-0.5]],[A[9],[0,6.4,4.9],[0,0,-0.4]]];
const cr=camRig(K,[A[0]+1.3,A[3]+1.28,0.05,A[1],A[2],A[3],A[4],A[5],A[6],A[7],A[8],A[9]],0.9);
function ui(t){let h='';
 if(t<A[1]){h+=big('📶 DEEWAR KE PAAR?','#fff',140,t,0.05,A[1],86);}
 if(t>=A[1]&&t<A[2])h+=big('〰️ RADIO WAVE','#93c5fd',140,t,A[1],A[2],92);
 if(t>=A[2]&&t<A[3])h+=big('KUCH NIKLA ✅<br>KUCH ATKA 🧱','#fff',140,t,A[2],A[3],84);
 if(t>=A[3]&&t<A[4]){h+=big('HAR DEEWAR = KAMZOR','#fca5a5',140,t,A[3],A[4],74);if(t>=A[3]+2.4)h+=centered(t,A[3]+2.4,A[4],`<div style="display:flex;gap:12px"><span class="pill dark" style="font:36px IDX">🧱 concrete</span><span class="pill dark" style="font:36px IDX">🔩 metal</span></div>`,260);}
 if(t>=A[4]&&t<A[5])h+=el(`<div style="display:flex;gap:18px;justify-content:center"><span class="pill amber" style="font:52px IDX">2.4 GHz</span><span style="font:52px IDX;color:#fff;align-self:center">vs</span><span class="pill blue" style="font:52px IDX">5 GHz</span></div>`,`left:0;right:0;top:150px;opacity:${eo(P(t,A[4]+0.3,0.3))}`);
 if(t>=A[5]&&t<A[6])h+=el(`<div class="glass card" style="text-align:center;border-color:#fbbf24"><div style="font:56px IDX;color:#fbbf24">2.4 GHz</div><div style="font:40px IDX;color:#fff;margin-top:8px">📏 range: zyada ✅</div><div style="font:40px IDX;color:#fff">🧱 deewar: better ✅</div><div style="font:40px IDX;color:#fca5a5">⚡ speed: kam</div></div>`,`left:170px;right:170px;top:130px;opacity:${eo(P(t,A[5],0.3))}`);
 if(t>=A[6]&&t<A[7])h+=el(`<div class="glass card" style="text-align:center;border-color:#60a5fa"><div style="font:56px IDX;color:#60a5fa">5 GHz</div><div style="font:40px IDX;color:#fff;margin-top:8px">⚡ speed: zyada ✅</div><div style="font:40px IDX;color:#fca5a5">📏 range: kam</div><div style="font:40px IDX;color:#fca5a5">🧱 deewar: kamzor</div></div>`,`left:170px;right:170px;top:130px;opacity:${eo(P(t,A[6],0.3))}`);
 if(t>=A[7]&&t<A[8])h+=big('PAAS = 5 ⚡ · DOOR = 2.4 📏','#fff',140,t,A[7],A[8],64);
 if(t>=A[8]&&t<A[9]){h+=big('ROUTER: BEECH + UPAR ⬆️','#5ef2b0',140,t,A[8],A[9],66);if(t>=A[8]+2.4)h+=centered(t,A[8]+2.4,A[9],`<span class="pill coral" style="font:36px IDX">❌ floor · ❌ almari ke andar</span>`,250);}
 if(t>=A[9]){const p=pop(t,A[9],0.35);h+=el(`<div style="font:76px/1.05 IDX;color:#fff">PURE GHAR MEIN<br><span style="color:#5ef2b0">WI-FI</span> 📶</div>`,`left:0;right:0;top:140px;text-align:center;opacity:${p.a};transform:scale(${p.s})`);
  h+=el(`<div style="display:flex;gap:14px;justify-content:center"><span class="pill blue" style="font:40px IDX">${ic('user-plus','#fff',40)}FOLLOW</span>${t>=A[9]+2.6?`<span class="pill amber" style="font:36px IDX">${ic('send','#1c1206',34)}1-kamre-WiFi dost ko</span>`:''}</div>`,`left:0;right:0;top:1500px;opacity:${eo(P(t,A[9]+0.5,0.3))}`);}
 h+=sub(t)+bar(t);
 dyn.innerHTML=h;}
let lastKey='';

const SUB=['Router ek kamre mein… signal <b>DEEWAR KE PAAR</b> kaise? 🤔','Wi-Fi = <b>RADIO WAVE</b> 〰️','Kuch <b>NIKAL</b> jaata ✅ · kuch <b>ATAK</b> jaata 🧱','Har deewar = signal <b>KAMZOR</b> · concrete + metal 🔩','<b>2.4 GHz</b> vs <b>5 GHz</b> 📶','2.4 = <b>DOOR TAK</b> 📏 · par speed kam','5 GHz = <b>FAST</b> ⚡ · par range kam','Paas = <b>5</b> · Door = <b>2.4</b> 🏠','Router <b>BEECH + UPAR</b> ⬆️ · almari mein nahi ❌',''];
function sub(t){let i=-1;for(let k=0;k<L.length;k++)if(t>=L[k][0]-0.05&&t<L[k][1]+0.25)i=k;if(i<0||!SUB[i])return '';const p=pop(t,L[i][0]-0.05,0.2);return el(`<div style="display:inline-block;padding:16px 26px;border-radius:22px;background:rgba(5,8,16,.8);border:1px solid rgba(255,255,255,.15);font:46px/1.2 IDX;color:#fff">${SUB[i].replace(/<b>/g,'<span style="color:#fde047">').replace(/<\/b>/g,'</span>')}</div>`,`left:40px;right:40px;top:1480px;text-align:center;opacity:${p.a*out(t,L[i][1]+0.25)};transform:translateY(${(1-p.a)*30}px) scale(${p.s})`);}
function bar(t){return el(`<div style="height:10px;border-radius:5px;background:linear-gradient(90deg,#22c55e,#fde047);width:${(t/T*100).toFixed(2)}%"></div>`,'left:0;right:0;top:0;background:rgba(255,255,255,.08);height:10px');}
const BURST=[];for(let i=0;i<26;i++){const m=glowS([0x60a5fa,0xfde047,0x22c55e][i%3],0.12,0);scene.add(m);BURST.push({m,a:Math.random()*6.28,v:1.2+Math.random()*1.6});}
function extras(t){let bt=-1;for(const x of A){const d=t-x;if(d>=0&&d<0.7)bt=d;}BURST.forEach(b=>{if(bt<0){b.m.material.opacity=0;return;}b.m.position.set(Math.cos(b.a)*b.v*bt,0.6+Math.abs(Math.sin(b.a))*b.v*bt*0.6,Math.sin(b.a)*b.v*bt*0.6);b.m.material.opacity=0.9*(1-bt/0.7);});HOUSE.rotation.y=0.12*Math.sin(t*0.5);}

window.renderAt=(t)=>{cr(t);
 HOUSE.scale.setScalar(back(P(t,0.05,0.6)));
 const moveK=eio(P(t,A[8]+0.3,1.2));const rx=lerp(-1.15,0,moveK),rz=lerp(-1.15,0,moveK),ry=lerp(0.04,0.35,moveK);RT.position.set(rx,ry,rz);
 let band='24',col=0x60a5fa,a=t>=A[0]+0.6?eo(P(t,A[0]+0.6,0.8)):0;
 if(t>=A[5]&&t<A[6]){band='24';col=0xfbbf24;} else if(t>=A[6]&&t<A[7]){band='5';col=0x60a5fa;} else if(t>=A[7]&&t<A[8]){band=(t-A[7])%2<1?'5':'24';col=band==='5'?0x60a5fa:0xfbbf24;} else if(t>=A[8]){band='24';col=0x22c55e;}
 if(t>=A[8]&&moveK<0.01)band='low';
 const key=[band,rx.toFixed(2),rz.toFixed(2),a.toFixed(2)].join();if(key!==lastKey){drawHeat(rx,rz,band,a);lastKey=key;}
 RINGS.forEach((r,i)=>{const k=((t*0.5)+i/5)%1;r.position.set(rx,0.06,rz);r.scale.setScalar(0.1+k*(band==='5'?2.0:3.2));r.material.color.set(col);r.material.opacity=(t>=A[1]&&t<A[4])||(t>=A[5]&&t<A[9])?0.7*(1-k):0;});
 PNEAR.visible=PFAR.visible=t>=A[7]&&t<A[9];PNEAR.position.set(-0.7,0.35+0.03*Math.sin(t*3),-0.7);PFAR.position.set(1.0,0.35+0.03*Math.sin(t*3+1),1.0);
 flashes(t,[[A[8]+1.5,0.25,'#86efac']]);
 extras(t);ui(t);frame(t);};
window.ready=true;
