import {THREE,L,T,icons,P,eo,eio,back,lerp,V,scene,cam,glowS,camRig,el,pop,out,centered,big,ic,dyn,flashes,frame} from './kit.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
await icons(['send','user-plus']);
const A=L.map(x=>x[0]);
function cv(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;t.userData.g=c.getContext('2d');return t;}
// charger brick
const CH=new THREE.Group();CH.position.set(-0.62,0.55,0);scene.add(CH);
const chM=new THREE.MeshStandardMaterial({color:0xf1f5f9,roughness:0.35});const chBody=new THREE.Mesh(new RoundedBoxGeometry(0.5,0.62,0.32,5,0.07),chM);CH.add(chBody);
const chL=cv(256,128);const chLab=new THREE.Mesh(new THREE.PlaneGeometry(0.4,0.2),new THREE.MeshBasicMaterial({map:chL,transparent:true,toneMapped:false}));chLab.position.z=0.161;CH.add(chLab);
function drawCh(txt,col){const g=chL.userData.g;g.clearRect(0,0,256,128);g.fillStyle=col;g.font='800 64px IDX';g.textAlign='center';g.fillText(txt,128,84);chL.needsUpdate=true;}
for(const s of [-1,1]){const p=new THREE.Mesh(new THREE.BoxGeometry(0.04,0.14,0.04),new THREE.MeshStandardMaterial({color:0x94a3b8,metalness:1,roughness:0.2}));p.position.set(s*0.09,0.38,0);CH.add(p);}
// phone
const PH=new THREE.Group();PH.position.set(0.5,1.05,0);scene.add(PH);
PH.add(new THREE.Mesh(new RoundedBoxGeometry(0.62,1.24,0.06,6,0.08),new THREE.MeshStandardMaterial({color:0x1b2029,metalness:1,roughness:0.25})));
const ps=cv(320,640);const pscr=new THREE.Mesh(new THREE.PlaneGeometry(0.57,1.17),new THREE.MeshBasicMaterial({map:ps,toneMapped:false}));pscr.position.z=0.031;PH.add(pscr);
function drawPh(pct,mode,hot){const g=ps.userData.g;g.fillStyle=hot?'#450a0a':'#0b1220';g.fillRect(0,0,320,640);g.textAlign='center';
 g.strokeStyle=hot?'#ef4444':'#5ef2b0';g.lineWidth=8;g.beginPath();g.roundRect(90,170,140,250,22);g.stroke();g.fillStyle='#94a3b8';g.fillRect(135,152,50,18);
 const h=230*pct/100;g.fillStyle=hot?'#ef4444':(pct<20?'#f59e0b':'#5ef2b0');g.beginPath();g.roundRect(100,410-h,120,h,14);g.fill();
 g.fillStyle='#fff';g.font='800 64px JBB';g.fillText(Math.round(pct)+'%',160,520);g.fillStyle=hot?'#fca5a5':'#86efac';g.font='800 30px IDX';g.fillText(mode,160,580);ps.needsUpdate=true;}
// cable
const cablePts=t=>{const a=V(-0.62,0.25,0.0),b=V(0.5,0.42,0.02);return new THREE.CubicBezierCurve3(a,V(-0.62,-0.35,0.15),V(0.5,-0.3,0.15),b);};
const curve=cablePts();const cable=new THREE.Mesh(new THREE.TubeGeometry(curve,80,0.025,10,false),new THREE.MeshStandardMaterial({color:0xe2e8f0,roughness:0.4}));scene.add(cable);
const EN=[];for(let i=0;i<20;i++){const m=glowS(0xfde047,0.12,0);scene.add(m);EN.push(m);}
const heat=glowS(0xef4444,1.6,0);heat.position.set(0.5,1.05,0.1);scene.add(heat);
const K=[[0,[0,1.15,4.3],[0,1.0,0]],[A[1],[0.3,1.2,4.1],[0,1.0,0]],[A[4],[-0.25,1.15,4.2],[0,1.0,0]],[A[6],[0.2,1.2,4.4],[0,1.0,0]],[A[9],[0,1.15,4.4],[0,1.0,0]]];
const cr=camRig(K,[0.05,A[0]+3.0,A[1],A[2],A[3],A[4],A[5],A[6],A[7],A[8],A[9]]);
function meter(v,a){const w=v*a;return `<div class="glass card" style="text-align:center"><div style="display:flex;align-items:center;justify-content:center;gap:16px;font:64px JBB;color:#fff"><span style="color:#fde047">${v}V</span><span style="color:#64748b">×</span><span style="color:#60a5fa">${a}A</span><span style="color:#64748b">=</span><span style="color:#5ef2b0">${Math.round(w)}W</span></div><div style="height:26px;border-radius:13px;background:rgba(255,255,255,.08);margin-top:16px"><div style="height:26px;border-radius:13px;width:${Math.min(100,w/65*100)}%;background:linear-gradient(90deg,#5ef2b0,#fde047,#f97316)"></div></div></div>`;}
function curveSvg(t){const k=eio(P(t,A[6]+0.3,4.5));const pts=[];const N=Math.floor(k*60);for(let i=0;i<=N;i++){const x=i/60;const y=x<0.4?x*1.6:(x<0.7?0.64+(x-0.4)*0.6:0.82+(x-0.7)*0.55);pts.push(`${60+x*620},${360-Math.min(1,y)*300}`);}
 return `<div class="glass card"><div style="font:30px JBB;color:#94a3b8;letter-spacing:2px">CHARGING CURVE</div><svg width="720" height="400"><line x1="60" y1="360" x2="690" y2="360" stroke="#475569" stroke-width="3"/><line x1="60" y1="60" x2="60" y2="360" stroke="#475569" stroke-width="3"/><line x1="60" y1="${360-0.8*300}" x2="690" y2="${360-0.8*300}" stroke="#f59e0b" stroke-dasharray="12 10" stroke-width="3"/><text x="690" y="${350-0.8*300}" text-anchor="end" font-family="JBB" font-size="26" fill="#f59e0b">80% → slow 🐢</text><text x="200" y="250" font-family="IDX" font-size="34" fill="#5ef2b0">0–50% ⚡ fast</text><polyline points="${pts.join(' ')}" fill="none" stroke="#5ef2b0" stroke-width="9" stroke-linecap="round"/><text x="60" y="395" font-family="JBB" font-size="22" fill="#64748b">time →</text></svg></div>`;}
function ui(t){let h='';
 if(t<A[1]){h+=big(t<A[0]+3.0?'⚡ 30 MIN = 50%':'🐢 GHANTON…','#fff',140,t,t<A[0]+3.0?0.05:A[0]+3.0,t<A[0]+3.0?A[0]+3.0:A[1],92);if(t>=A[0]+4.0)h+=centered(t,A[0]+4.0,A[1],`<span class="pill amber" style="font:44px IDX">farq kya hai? 🤔</span>`,290);}
 if(t>=A[1]&&t<A[2])h+=el(`<div style="font:90px IDX;color:#fff;text-align:center">POWER =</div><div style="font:84px JBB;text-align:center"><span style="color:#fde047">VOLT</span> <span style="color:#64748b">×</span> <span style="color:#60a5fa">AMP</span></div>`,`left:0;right:0;top:150px;opacity:${eo(P(t,A[1],0.3))}`);
 if(t>=A[2]&&t<A[3]){h+=el(`<div style="font:34px JBB;color:#94a3b8;text-align:center;margin-bottom:10px">NORMAL CHARGER</div>`+meter(5,2),`left:90px;right:90px;top:140px;opacity:${eo(P(t,A[2],0.3))}`);}
 if(t>=A[3]&&t<A[4]){const k=P(t,A[3]+0.6,3.5);const v=k<0.33?9:(k<0.66?12:20);const a=v===20?3.25:(v===12?2.5:2);h+=el(`<div style="font:34px JBB;color:#fde047;text-align:center;margin-bottom:10px">⚡ FAST CHARGER</div>`+meter(v,a),`left:90px;right:90px;top:140px;opacity:${eo(P(t,A[3],0.3))}`);}
 if(t>=A[4]&&t<A[6]){const b=(txt,who,t0)=>`<div style="display:flex;justify-content:${who==='p'?'flex-end':'flex-start'};margin:10px 0;opacity:${eo(P(t,t0,0.25))}"><div style="max-width:620px;padding:18px 24px;border-radius:26px;font:40px IDX;background:${who==='p'?'#1d4ed8':'#334155'};color:#fff">${who==='p'?'📱':'🔌'} ${txt}</div></div>`;
  h+=el(b('Tum kitna le sakte ho?','c',A[4]+0.3)+b('9V chalega! 👍','p',A[4]+2.6)+(t>=A[5]?b('OK, 9V bhej raha hoon ⚡','c',A[5]+0.2):''),`left:60px;right:60px;top:130px`);
  if(t>=A[5])h+=centered(t,A[5]+0.4,A[6],`<span class="pill mint" style="font:40px IDX">🤝 POWER DELIVERY PROTOCOL</span>`,1470);}
 if(t>=A[6]&&t<A[7])h+=el(curveSvg(t),`left:70px;right:70px;top:130px;opacity:${eo(P(t,A[6],0.3))}`);
 if(t>=A[7]&&t<A[8])h+=big('🔥 GARMI = SLOW','#ff6b5f',140,t,A[7],A[8],90);
 if(t>=A[8]&&t<A[9]){h+=big('SASTA CHARGER? 🤨','#fff',140,t,A[8],A[9],84);if(t>=A[8]+2.4)h+=centered(t,A[8]+2.4,A[9],`<span class="pill dark" style="font:40px IDX">🛡️ phone → safe slow mode</span>`,280);}
 if(t>=A[9]){const p=pop(t,A[9],0.35);h+=el(`<div style="font:76px/1.05 IDX;color:#fff">PHONE DECIDE<br><span style="color:#5ef2b0">KARTA HAI</span> 🧠</div>`,`left:0;right:0;top:140px;text-align:center;opacity:${p.a};transform:scale(${p.s})`);
  h+=el(`<div style="display:flex;gap:14px;justify-content:center"><span class="pill blue" style="font:40px IDX">${ic('user-plus','#fff',40)}FOLLOW</span>${t>=A[9]+2.6?`<span class="pill amber" style="font:38px IDX">${ic('send','#1c1206',36)}🔌 DOST KO BHEJO</span>`:''}</div>`,`left:0;right:0;top:1500px;opacity:${eo(P(t,A[9]+0.5,0.3))}`);}
 dyn.innerHTML=h;}
window.renderAt=(t)=>{cr(t);
 let speed=0.4,col=0xfde047,pct=12,mode='charging',hot=false,label='5V',lcol='#475569',cheap=false;
 if(t<A[0]+3.0){speed=1.6;pct=lerp(5,50,eio(P(t,0.3,2.6)));mode='⚡ FAST';label='20V';lcol='#16a34a';}
 else if(t<A[1]){speed=0.3;pct=lerp(5,9,P(t,A[0]+3.0,2.5));mode='🐢 slow';label='5V';}
 else if(t<A[3]){speed=0.45;pct=20;mode='10W';label='5V';}
 else if(t<A[6]){const k=P(t,A[3]+0.6,3.5);speed=t<A[4]?(k<0.33?0.8:(k<0.66?1.1:1.6)):1.2;pct=lerp(20,45,P(t,A[3],8));mode='⚡ FAST';label=t<A[4]?(k<0.33?'9V':(k<0.66?'12V':'20V')):'9V';lcol='#16a34a';}
 else if(t<A[7]){const k=eio(P(t,A[6]+0.3,4.5));pct=k*100;speed=pct<50?1.6:(pct<80?1.0:0.4);mode=pct<80?'⚡ FAST':'🐢 80%+ slow';label='9V';lcol='#16a34a';}
 else if(t<A[8]){pct=62;hot=t>=A[7]+0.8;speed=hot?0.35:1.2;mode=hot?'🔥 garam · slow':'⚡ FAST';col=hot?0xef4444:0xfde047;label='9V';}
 else if(t<A[9]){cheap=true;pct=40;speed=0.3;mode='🛡️ safe · slow';label='?';lcol='#ef4444';}
 else {pct=100;speed=0.6;mode='✓ FULL';label='9V';lcol='#16a34a';}
 drawPh(pct,mode,hot);drawCh(label,lcol);chM.color.set(cheap?0x6b7280:0xf1f5f9);
 EN.forEach((m,i)=>{const k=((t*speed*0.6)+i/20)%1;m.position.copy(curve.getPoint(k));m.material.color.set(col);m.material.opacity=0.9;m.scale.setScalar(0.08+0.06*Math.min(1,speed));});
 heat.material.opacity=hot?0.5+0.2*Math.sin(t*6):0;
 CH.scale.setScalar(back(P(t,0.05,0.5)));PH.scale.setScalar(back(P(t,0.15,0.5)));PH.rotation.y=-0.25+0.08*Math.sin(t*0.7);CH.rotation.y=0.3+0.05*Math.sin(t*0.5);
 flashes(t,[[A[3]+0.6,0.25,'#fde047'],[A[7]+0.8,0.3,'#ef4444']]);
 ui(t);frame(t);};
window.ready=true;
