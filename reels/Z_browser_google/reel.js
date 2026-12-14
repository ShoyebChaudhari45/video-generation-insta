import {THREE,TL,L,T,icons,P,eo,eio,back,lerp,V,scene,cam,glowS,camRig,el,pop,out,centered,big,ic,dyn,flashes,frame,rnd} from './kit.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
await icons(['lock','monitor','server','arrow-right','bookmark','send','message-circle','check','network']);
const A=L.map(x=>x[0]);
const ENV=await (await fetch('env.json')).json();
const mat=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:0.5},o));
function txtTex(s,w,h,font,col,align='center'){const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');g.fillStyle=col;g.font=font;g.textAlign=align;g.textBaseline='middle';g.fillText(s,align==='left'?20:w/2,h/2);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t;}

// ---------- LAPTOP (left) ----------
const LAP=new THREE.Group();LAP.position.set(-1.5,0,0);scene.add(LAP);
const base=new THREE.Mesh(new RoundedBoxGeometry(1.3,0.08,0.9,3,0.03),mat(0x1e293b));base.position.set(0,0,0.4);LAP.add(base);
const lid=new THREE.Group();lid.position.set(0,0.04,-0.05);lid.rotation.x=-0.35;LAP.add(lid);
const lidBack=new THREE.Mesh(new RoundedBoxGeometry(1.3,0.9,0.05,3,0.04),mat(0x1e293b));lidBack.position.z=-0.025;lid.add(lidBack);
const screenCv=document.createElement('canvas');screenCv.width=520;screenCv.height=360;const sg=screenCv.getContext('2d');
function drawScreen(stage){sg.fillStyle='#0b1220';sg.fillRect(0,0,520,360);
 sg.fillStyle='#1e293b';sg.fillRect(0,0,520,56);
 sg.fillStyle='#64748b';sg.beginPath();sg.roundRect(140,14,300,28,14);sg.fill();
 sg.fillStyle=stage>=5?'#86efac':'#94a3b8';sg.font='22px monospace';sg.textAlign='left';sg.fillText(stage>=2?'🔒 google.com':'google.com',152,34);
 if(stage<5){sg.fillStyle='#334155';sg.font='500 26px sans-serif';sg.textAlign='center';sg.fillText(stage<1?'...':stage<4?'connecting…':'waiting for response…',260,200);}
 else{sg.fillStyle='#fff';sg.fillRect(0,56,520,304);sg.fillStyle='#64748b';sg.beginPath();sg.roundRect(110,110,300,46,23);sg.fill();sg.fillStyle='#1f2937';sg.font='22px sans-serif';sg.textAlign='left';sg.fillText('search engine · google.com',130,133);
  sg.fillStyle='#3b82f6';sg.beginPath();sg.roundRect(150,176,220,16,8);sg.fill();sg.fillStyle='#93c5fd';sg.beginPath();sg.roundRect(150,200,160,16,8);sg.fill();sg.fillStyle='#bfdbfe';sg.beginPath();sg.roundRect(150,224,190,16,8);sg.fill();}
 scrTex.needsUpdate=true;}
const scrTex=new THREE.CanvasTexture(screenCv);scrTex.colorSpace=THREE.SRGBColorSpace;
const screenMesh=new THREE.Mesh(new THREE.PlaneGeometry(1.15,0.8),new THREE.MeshBasicMaterial({map:scrTex,toneMapped:false}));screenMesh.position.set(0,0.47,0.03);lid.add(screenMesh);
const lapGlow=glowS(0x60a5fa,1.3,0.2);lapGlow.position.set(0,0.3,0.1);LAP.add(lapGlow);

// ---------- DNS resolver tower (mid) ----------
const DNS=new THREE.Group();DNS.position.set(0,0,-0.4);DNS.visible=false;scene.add(DNS);
DNS.add(new THREE.Mesh(new RoundedBoxGeometry(0.46,1.0,0.46,3,0.05),mat(0x334155,{emissive:0x0ea5e9,emissiveIntensity:0.12})));
for(let i=0;i<3;i++){const l=new THREE.Mesh(new THREE.BoxGeometry(0.4,0.03,0.48),new THREE.MeshBasicMaterial({color:0x38bdf8,toneMapped:false}));l.position.set(0,-0.35+i*0.3,0);DNS.add(l);}
const dnsTex=txtTex('DNS',360,110,'900 70px IDX','#7dd3fc');const dnsLab=new THREE.Mesh(new THREE.PlaneGeometry(0.7,0.22),new THREE.MeshBasicMaterial({map:dnsTex,transparent:true,toneMapped:false}));dnsLab.position.set(0,0.75,0.24);DNS.add(dnsLab);
const dnsGlow=glowS(0x38bdf8,1.1,0.35);dnsGlow.position.y=0.2;DNS.add(dnsGlow);

// ---------- Google server rack (right) ----------
const SRV=new THREE.Group();SRV.position.set(1.7,0,-0.6);SRV.visible=false;scene.add(SRV);
for(let i=0;i<3;i++){const u=new THREE.Mesh(new RoundedBoxGeometry(0.75,0.34,0.6,3,0.04),mat(0x1e293b,{emissive:0x0a1020}));u.position.set(0,-0.42+i*0.42,0);SRV.add(u);
 for(let k=0;k<4;k++){const d=new THREE.Mesh(new THREE.CircleGeometry(0.025,16),new THREE.MeshBasicMaterial({color:[0x22c55e,0xf59e0b,0x22c55e,0x38bdf8][k],toneMapped:false}));d.position.set(-0.28+k*0.19,-0.42+i*0.42,0.305);SRV.add(d);}}
const srvTex=txtTex('SERVER',420,110,'800 48px IDX','#e2e8f0');const srvLab=new THREE.Mesh(new THREE.PlaneGeometry(0.62,0.17),new THREE.MeshBasicMaterial({map:srvTex,transparent:true,toneMapped:false}));srvLab.position.set(-0.3,0.85,0.31);SRV.add(srvLab);
const srvGlow=glowS(0x818cf8,1.6,0.3);srvGlow.position.y=0.1;SRV.add(srvGlow);

// ---------- travelling packet ----------
const PK=glowS(0xfacc15,0.26,0.95);PK.visible=false;scene.add(PK);
const PK2=glowS(0x5ef2b0,0.22,0.95);PK2.visible=false;scene.add(PK2);
function moveOn(mesh,p0,p1,k){mesh.position.set(lerp(p0[0],p1[0],k),lerp(p0[1],p1[1],k)+Math.sin(k*Math.PI)*0.35,lerp(p0[2],p1[2],k));}
const PT_LAP=[-1.5,0.5,0.3],PT_DNS=[0,0.55,-0.1],PT_SRV=[1.7,0.5,-0.3];

// ---------- lock badge (TLS) ----------
function lockBadge(t,t0,on){if(t<t0)return '';const p=pop(t,t0,0.3);return el(`<div style="width:64px;height:64px;border-radius:50%;background:rgba(34,197,94,.18);border:2px solid #22c55e;display:flex;align-items:center;justify-content:center">${ic('lock','#86efac',32)}</div>`,`right:56px;top:220px;opacity:${p.a};transform:scale(${p.s})`);}

// ---------- step badge ----------
function stepBadge(t,i){if(i<0)return '';const p=pop(t,A[1+i]-0.05,0.25);return el(`<div class="label" style="color:#7dd3fc">STEP</div><div style="font:64px IDX;color:#fff">${i+1}<span style="color:#475569;font-size:40px">/6</span></div>`,`left:56px;top:150px;opacity:${p.a};transform:scale(${p.s})`,'glass card');}

// ---------- camera rig: slow drift across the three stages ----------
const K=[
 [0.05,[0,1.1,3.0],[-1.2,0.3,0]],
 [A[1],[-0.3,1.0,2.6],[-0.4,0.3,-0.1]],
 [A[2],[1.0,1.0,2.2],[1.2,0.35,-0.55]],
 [A[3],[1.05,1.0,2.15],[1.2,0.4,-0.55]],
 [A[4],[1.1,0.95,2.1],[1.25,0.35,-0.55]],
 [A[5],[1.1,1.0,2.15],[1.25,0.3,-0.55]],
 [A[6],[-0.9,1.0,1.75],[-1.5,0.5,-0.15]],
 [A[7],[0.2,1.1,3.1],[-0.8,0.3,0]],
 [A[8],[0,1.15,3.2],[-1.3,0.3,0.1]],
 [A[9],[0,1.15,3.3],[-1.3,0.3,0.1]],
];
const cr=camRig(K,[0.05,A[1],A[2],A[3],A[4],A[5],A[6],A[7],A[8],A[9]]);

const SUB=[
 'Google.com <b>TYPE KIYA</b>… 6 cheezein hui 👀',
 'Step 1 · <b>DNS LOOKUP</b> 🔎',
 'Step 2 · <b>TCP HANDSHAKE</b> 🤝',
 'Step 3 · <b>TLS HANDSHAKE</b> 🔒',
 'Step 4 · <b>HTTP GET</b> request 📨',
 'Step 5 · server <b>RESPONSE</b> 📦',
 'Step 6 · <b>RENDERING</b> 🖥️',
 'In <b>ORDER</b> bolo — extra marks ✅',
 '<b>SAVE</b> karo 💾',
 'Comment <b>"DNS"</b> — free PDF 📄',
];
function sub(t){let i=-1;for(let k=0;k<L.length;k++)if(t>=L[k][0]-0.05&&t<L[k][1]+0.25)i=k;if(i<0||!SUB[i])return '';const p=pop(t,L[i][0]-0.05,0.2);return el(`<div style="display:inline-block;padding:16px 26px;border-radius:22px;background:rgba(5,8,16,.8);border:1px solid rgba(255,255,255,.15);font:44px/1.2 IDX;color:#fff">${SUB[i].replace(/<b>/g,'<span style="color:#fde047">').replace(/<\/b>/g,'</span>')}</div>`,`left:40px;right:40px;top:1480px;text-align:center;opacity:${p.a*out(t,L[i][1]+0.25)};transform:translateY(${(1-p.a)*30}px) scale(${p.s})`);}
function bar(t){return el(`<div style="height:10px;border-radius:5px;background:linear-gradient(90deg,#38bdf8,#5ef2b0);width:${(t/T*100).toFixed(2)}%"></div>`,'left:0;right:0;top:0;background:rgba(255,255,255,.08);height:10px');}

// ---------- talking avatar (sunglasses hide the eyes, so no blink layer) ----------
function avatar(t){const f=Math.min(ENV.length-1,Math.max(0,Math.round(t*30)));const e=Math.min(1,(ENV[f]+(ENV[f-1]||0)*0.5)/1.5);const open=Math.max(0,e-0.08)*1.1;
 const S=360/740;const bob=Math.sin(t*2.2)*4+e*5;const tilt=Math.sin(t*1.3)*2.5;const k=eo(P(t,0.3,0.5));
 const jaw=`<div style="position:absolute;inset:0;background:url(avatar.png) 0 0/740px 740px;clip-path:polygon(258px 528px,295px 483px,372px 485px,449px 483px,486px 523px,468px 615px,278px 615px);transform:translateY(${open*12}px)"></div>`;
 const mouth=`<div style="position:absolute;left:308px;top:490px;width:128px;height:${4+open*22}px;border-radius:0 0 60px 60px;background:radial-gradient(ellipse at 50% 20%,#3a0d0d,#1a0505);opacity:${open>0.03?1:0}"></div>`;
 return el(`<div style="position:absolute;left:-30px;top:-10px;width:420px;height:420px;border-radius:50%;background:radial-gradient(circle,rgba(56,189,248,${0.22+e*0.3}),rgba(56,189,248,0) 65%)"></div><div style="position:relative;width:740px;height:740px;transform:scale(${S});transform-origin:0 0;-webkit-mask-image:linear-gradient(#000 78%,transparent 96%)"><div style="position:absolute;inset:0;background:url(avatar.png) 0 0/740px 740px"></div>${mouth}${jaw}</div>`,`left:-10px;top:1250px;width:360px;height:360px;transform:translateY(${(1-k)*200-bob}px) rotate(${tilt}deg);transform-origin:50% 100%`);}

function ui(t){let h='';
 if(t<A[1]){h+=big('GOOGLE.COM<br>TYPE KIYA…','#fff',150,t,0.05,A[1],84);}
 h+=stepBadge(t, t>=A[1]&&t<A[7]? [1,2,3,4,5,6][Math.min(5,[A[1],A[2],A[3],A[4],A[5],A[6]].filter(x=>t>=x).length-1)]-1 : -1);
 if(t>=A[1]&&t<A[2]){h+=el(`<div class="label" style="color:#7dd3fc">DNS LOOKUP</div><div style="font:34px/1.4 ISB;color:#e2e8f0;margin-top:10px">1 · Browser cache<br>2 · Operating system<br>3 · Resolver → IP address</div>`,`right:56px;left:260px;top:150px;opacity:${eo(P(t,A[1],0.3))}`,'glass card');}
 if(t>=A[2]&&t<A[3]){const steps=['SYN','SYN-ACK','ACK'];h+=el(steps.map((s,i)=>`<span class="pill ${i===1?'amber':'blue'}" style="font:34px IDX;opacity:${eo(P(t,A[2]+i*0.5,0.3))}">${s}</span>`).join(' '),`left:260px;right:56px;top:160px;display:flex;gap:14px;flex-wrap:wrap`);}
 h+=lockBadge(t,A[3],true);
 if(t>=A[3]&&t<A[4]){h+=el(`<div class="label" style="color:#86efac">TLS HANDSHAKE</div><div style="font:34px ISB;color:#e2e8f0;margin-top:10px">Encrypted connection ✅</div>`,`left:260px;right:140px;top:150px;opacity:${eo(P(t,A[3],0.3))}`,'glass card');}
 if(t>=A[4]&&t<A[5]){h+=el(`<div style="font:26px JBM;color:#7dd3fc">GET / HTTP/1.1</div><div style="font:26px JBM;color:#94a3b8;margin-top:6px">Host: google.com</div>`,`left:260px;right:140px;top:160px;opacity:${eo(P(t,A[4],0.3))}`,'glass card');}
 if(t>=A[5]&&t<A[6]){h+=el(`<div style="font:26px JBM;color:#86efac">200 OK</div><div style="font:24px JBM;color:#94a3b8;margin-top:6px">&lt;html&gt;…&lt;/html&gt;<br>+ CSS + JavaScript</div>`,`left:260px;right:140px;top:160px;opacity:${eo(P(t,A[5],0.3))}`,'glass card');}
 if(t>=A[7]&&t<A[8]){h+=big('ORDER MEIN BOLO 📝','#fde047',150,t,A[7],A[8],78);}
 if(t>=A[8]){const p=pop(t,A[8],0.35);
  h+=el(`<div style="font:72px/1.05 IDX;color:#fff;text-align:center">DNS → TCP → TLS<br>→ GET → RESPONSE<br>→ <span style="color:#5ef2b0">RENDER</span></div>`,`left:0;right:0;top:170px;opacity:${p.a};transform:scale(${p.s})`);
  h+=el(`<div style="display:flex;gap:14px;justify-content:center;flex-wrap:wrap">${t>=A[8]?`<span class="pill mint" style="font:38px IDX">${ic('bookmark','#06110c',32)}SAVE</span>`:''}${t>=A[9]?`<span class="pill amber" style="font:34px IDX">${ic('message-circle','#1c1206',30)}"DNS" comment karo</span>`:''}</div>`,`left:0;right:0;top:1150px;opacity:${eo(P(t,A[8]+0.3,0.3))}`);}
 h+=avatar(t)+sub(t)+bar(t);
 dyn.innerHTML=h;}

window.renderAt=(t)=>{cr(t);
 // stage visibility + packet choreography
 DNS.visible = t>=A[1]-0.2 && t<A[2]+1.0;
 SRV.visible = t>=A[2]-0.2;
 let stage=0; if(t>=A[1])stage=1; if(t>=A[2])stage=2; if(t>=A[3])stage=3; if(t>=A[4])stage=4; if(t>=A[5])stage=5; if(t>=A[6])stage=6;
 drawScreen(stage);
 PK.visible=false; PK2.visible=false;
 if(t>=A[1]&&t<A[2]){PK.visible=true; const k=eio(P(t,A[1],1.2)%1); moveOn(PK,PT_LAP,PT_DNS,Math.min(1,P(t,A[1],1.2)));}
 if(t>=A[2]&&t<A[3]){const d=A[3]-A[2]; const seg=d/3;
  if(t<A[2]+seg){PK.visible=true;moveOn(PK,PT_LAP,PT_SRV,P(t,A[2],seg));}
  else if(t<A[2]+2*seg){PK2.visible=true;moveOn(PK2,PT_SRV,PT_LAP,P(t,A[2]+seg,seg));}
  else{PK.visible=true;moveOn(PK,PT_LAP,PT_SRV,P(t,A[2]+2*seg,seg));}}
 if(t>=A[4]&&t<A[5]){PK.visible=true;moveOn(PK,PT_LAP,PT_SRV,P(t,A[4],A[5]-A[4]));}
 if(t>=A[5]&&t<A[6]){PK2.visible=true;moveOn(PK2,PT_SRV,PT_LAP,P(t,A[5],A[6]-A[5]));}
 lapGlow.material.opacity=0.15+ (t>=A[6]?0.25:0);
 flashes(t,[[A[6],0.3,'#93c5fd']]);
 ui(t);frame(t);};
window.ready=true;
