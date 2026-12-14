import {THREE,TL,L,T,icons,P,eo,eio,back,lerp,V,scene,cam,glowS,camRig,el,pop,out,centered,big,ic,dyn,flashes,frame,rnd} from './kit.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
await icons(['send','message-circle','bot','calendar-check','file-text','table']);
const A=L.map(x=>x[0]);const CO=TL.C;const MK=A[0]+CO[0][3];
// buildings
const CITY=new THREE.Group();CITY.position.set(0,0,-1.6);scene.add(CITY);
for(let i=0;i<9;i++){const h=0.8+rnd()*1.6;const b=new THREE.Mesh(new RoundedBoxGeometry(0.42,h,0.42,2,0.03),new THREE.MeshStandardMaterial({color:[0x334155,0x1e293b,0x475569][i%3],roughness:0.6,emissive:0x0b1220}));b.position.set(-2.0+i*0.5,h/2,-(i%2)*0.5);CITY.add(b);
 for(let w=0;w<Math.floor(h/0.22);w++){const win=new THREE.Mesh(new THREE.PlaneGeometry(0.28,0.08),new THREE.MeshBasicMaterial({color:rnd()<0.5?0xfde68a:0x1e293b,toneMapped:false}));win.position.set(b.position.x,0.2+w*0.22,b.position.z+0.215);CITY.add(win);}}
// bot core
const BOT=new THREE.Group();BOT.position.set(0,1.45,0);scene.add(BOT);
const head=new THREE.Mesh(new RoundedBoxGeometry(0.6,0.46,0.4,5,0.1),new THREE.MeshStandardMaterial({color:0xe2e8f0,roughness:0.35,metalness:0.2}));BOT.add(head);
for(const s of [-1,1]){const e=glowS(0x22c55e,0.22,1);e.position.set(s*0.13,0.04,0.21);BOT.add(e);}
const ant=new THREE.Mesh(new THREE.CylinderGeometry(0.015,0.015,0.18,8),new THREE.MeshStandardMaterial({color:0x64748b}));ant.position.y=0.32;BOT.add(ant);const tip=glowS(0x22c55e,0.18,1);tip.position.y=0.42;BOT.add(tip);
// bins
const BINS=[[-0.7,0xef4444,'🔥 HOT'],[0,0xf59e0b,'🌤️ WARM'],[0.7,0x3b82f6,'❄️ COLD']].map(([x,c])=>{const b=new THREE.Mesh(new THREE.CylinderGeometry(0.24,0.19,0.28,32,1,true),new THREE.MeshStandardMaterial({color:c,roughness:0.4,side:THREE.DoubleSide,emissive:c,emissiveIntensity:0.25}));b.position.set(x,0.42,0.2);scene.add(b);return b;});
// leads (message bubbles)
function bubTex(){const c=document.createElement('canvas');c.width=128;c.height=100;const g=c.getContext('2d');g.fillStyle='#25d366';g.beginPath();g.roundRect(4,4,120,72,24);g.fill();g.beginPath();g.moveTo(24,70);g.lineTo(14,96);g.lineTo(44,72);g.fill();g.fillStyle='#fff';g.font='800 44px IDX';g.textAlign='center';g.fillText('💬',64,56);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t;}
const BT=bubTex();const LEADS=[];for(let i=0;i<14;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:BT,transparent:true,toneMapped:false,fog:false}));s.scale.set(0.17,0.13,1);scene.add(s);LEADS.push({s,off:i/14,bin:i%5===0?0:(i%5<3?1:2),x0:(rnd()-0.5)*2.2,y0:2.05+rnd()*0.35});}
const K=[[0,[0,1.45,4.6],[0,1.25,-0.4]],[A[2],[0,1.35,4.3],[0,1.1,0]],[A[5],[-0.3,1.3,4.1],[-0.15,1.0,0]],[A[7],[0,1.35,4.4],[0,1.1,0]],[A[9],[0,1.4,4.6],[0,1.1,0]]];
const cr=camRig(K,[0.05,MK,A[1],A[2],A[3],A[4],A[5],A[6],A[7],A[8],A[9]]);
function ui(t){let h='';
 if(t<A[1]){h+=big('🏠 1 AD = 50 MESSAGES','#fff',140,t,0.05,MK,74);if(t>=MK)h+=big('KAUN SERIOUS? 🤔','#fbbf24',140,t,MK,A[1],90);}
 if(t>=A[1]&&t<A[2]){h+=big('📞 × 50 = PURA DIN','#fca5a5',140,t,A[1],A[2],80);if(t>=A[1]+3.0)h+=centered(t,A[1]+3.0,A[2],`<span class="pill coral" style="font:38px IDX">serious buyer kahin aur 🚶</span>`,270);}
 if(t>=A[2]&&t<A[3])h+=big('🤖 LEAD QUALIFIER BOT','#5ef2b0',140,t,A[2],A[3],70);
 if(t>=A[3]&&t<A[4]){h+=el(['💰 Budget kitna?','📍 Kaunsa area?','📅 Kab tak lena hai?'].map((q,i)=>`<div style="display:flex;justify-content:flex-end;margin:10px 0;opacity:${eo(P(t,A[3]+[2.2,CO[3][1],CO[3][3]][i],0.25))}"><div style="padding:16px 22px;border-radius:22px;background:#005c4b;color:#e9edef;font:38px IDX">🤖 ${q}</div></div>`).join(''),`left:90px;right:90px;top:140px`);}
 if(t>=A[4]&&t<A[5])h+=el(`<div style="display:flex;gap:14px;justify-content:center"><span class="pill coral" style="font:42px IDX">🔥 HOT</span><span class="pill amber" style="font:42px IDX">🌤️ WARM</span><span class="pill blue" style="font:42px IDX">❄️ COLD</span></div>`,`left:0;right:0;top:150px;opacity:${eo(P(t,A[4]+0.4,0.3))}`);
 if(t>=A[5]&&t<A[6]){h+=big('🔥 HOT = TURANT ALERT','#ff6b5f',140,t,A[5],A[6],72);if(t>=A[5]+2.4)h+=el(`<div class="glass card" style="text-align:center"><div style="font:30px JBB;color:#86efac">${ic('calendar-check','#86efac',32)} SITE VISIT BOOKED</div><div style="font:44px IDX;color:#fff;margin-top:6px">Shanivaar · 11:00 AM</div></div>`,`left:140px;right:140px;top:290px;opacity:${eo(P(t,A[5]+2.4,0.3))}`);}
 if(t>=A[6]&&t<A[7]){h+=big('🌤️❄️ → AUTO INFO','#fde68a',140,t,A[6],A[7],76);h+=el(`<div style="display:flex;gap:12px;justify-content:center">${['📄 Brochure','🖼️ Photos','💰 Price list'].map((x,i)=>`<span class="pill dark" style="font:34px IDX;opacity:${eo(P(t,A[6]+0.6+i*0.5,0.3))}">${x}</span>`).join('')}</div>`,`left:0;right:0;top:270px`);}
 if(t>=A[7]&&t<A[8]){const rows=[['Amit','₹60L','Wakad','🔥 Hot'],['Neha','₹45L','Baner','🌤️ Warm'],['Ravi','₹80L','Hinjewadi','❄️ Cold']];h+=el(`<div style="font:30px JBB;color:#94a3b8;margin-bottom:10px">${ic('table','#94a3b8',30)} LEADS SHEET (example)</div>`+rows.map((r,i)=>`<div style="display:grid;grid-template-columns:1.1fr 1fr 1.3fr 1.2fr;gap:8px;font:34px IDX;color:#fff;padding:10px 0;border-top:1px solid #334155;opacity:${eo(P(t,A[7]+0.5+i*0.5,0.3))}">${r.map(x=>`<span>${x}</span>`).join('')}</div>`).join(''),`left:60px;right:60px;top:130px`,'glass card');}
 if(t>=A[8]&&t<A[9]){h+=big('BUILDER · BROKER · RENTAL','#fff',140,t,A[8],A[9],64);}
 if(t>=A[9]){const p=pop(t,A[9],0.35);const pl=1+0.05*Math.sin(t*6);
  h+=el(`<div class="label" style="color:#86efac;text-align:center">REAL ESTATE LEAD BOT</div><div style="font:84px/1.04 IDX;color:#fff;text-align:center;margin-top:10px">Comment<br><span style="color:#fbbf24">"PROPERTY"</span></div><div style="text-align:center;margin-top:18px"><span class="pill mint" style="font:42px IDX;transform:scale(${pl})">${ic('message-circle','#06210f',40)}PROPERTY</span></div>${t>=A[9]+2.6?`<div style="text-align:center;margin-top:20px;font:38px IDX;color:#fde68a;opacity:${eo(P(t,A[9]+2.6,0.3))}">ya seedha DM 📩</div>`:''}${t>=A[9]+CO[9][4]?`<div style="text-align:center;margin-top:12px;font:34px IDB;color:#e2e8f0;opacity:${eo(P(t,A[9]+CO[9][4],0.3))}">${ic('send','#e2e8f0',32)} property wale dost ko bhejo</div>`:''}`,`left:60px;right:60px;top:150px;padding:40px;opacity:${p.a};transform:scale(${p.s})`,'glass');}
 h+=sub(t)+bar(t);
 dyn.innerHTML=h;}

const SUB=['1 ad = <b>50 MESSAGES</b>… kaun serious? 🤔','Sabko call = <b>PURA DIN</b> barbaad 📞','Fix: <b>LEAD QUALIFIER BOT</b> 🤖','Bot poochhe: <b>BUDGET · AREA · KAB TAK</b>','Tag: <b>HOT 🔥 · WARM 🌤️ · COLD ❄️</b>','Hot = <b>TURANT ALERT</b> + site visit 📅','Warm/cold = <b>AUTO</b> brochure + photos 📄','Sab ek <b>SHEET</b> mein 📋','Builders · brokers · <b>RENTAL AGENTS</b> ✅',''];
function sub(t){let i=-1;for(let k=0;k<L.length;k++)if(t>=L[k][0]-0.05&&t<L[k][1]+0.25)i=k;if(i<0||!SUB[i])return '';const p=pop(t,L[i][0]-0.05,0.2);return el(`<div style="display:inline-block;padding:16px 26px;border-radius:22px;background:rgba(5,8,16,.8);border:1px solid rgba(255,255,255,.15);font:46px/1.2 IDX;color:#fff">${SUB[i].replace(/<b>/g,'<span style="color:#fde047">').replace(/<\/b>/g,'</span>')}</div>`,`left:40px;right:40px;top:1500px;text-align:center;opacity:${p.a*out(t,L[i][1]+0.25)};transform:translateY(${(1-p.a)*30}px) scale(${p.s})`);}
function bar(t){return el(`<div style="height:10px;border-radius:5px;background:linear-gradient(90deg,#f59e0b,#22c55e);width:${(t/T*100).toFixed(2)}%"></div>`,'left:0;right:0;top:0;background:rgba(255,255,255,.08);height:10px');}
const BURST=[];for(let i=0;i<26;i++){const m=glowS([0xef4444,0xf59e0b,0x3b82f6][i%3],0.12,0);scene.add(m);BURST.push({m,a:Math.random()*6.28,v:1.0+Math.random()*1.5});}
function extras(t){let bt=-1;for(const x of A){const d=t-x;if(d>=0&&d<0.7)bt=d;}BURST.forEach(b=>{if(bt<0){b.m.material.opacity=0;return;}b.m.position.set(Math.cos(b.a)*b.v*bt,1.45+Math.sin(b.a)*b.v*bt,0.4);b.m.material.opacity=0.9*(1-bt/0.7);});}

window.renderAt=(t)=>{cr(t);
 CITY.scale.setScalar(back(P(t,0.05,0.6)));
 const botOn=t>=A[2];BOT.visible=botOn;BOT.scale.setScalar(botOn?back(P(t,A[2],0.45)):0.001);BOT.rotation.y=0.3*Math.sin(t*0.8);tip.material.opacity=0.5+0.5*Math.sin(t*6);
 const binOn=t>=A[4];BINS.forEach((b,i)=>{b.visible=binOn;b.scale.setScalar(binOn?back(P(t,A[4]+i*0.15,0.4)):0.001);b.material.emissiveIntensity=(t>=A[5]&&t<A[6]&&i===0)?0.6+0.3*Math.sin(t*8):0.25;});
 LEADS.forEach((l,i)=>{const per=4;const u=((t/per)+l.off)%1;let p;
  if(t<A[2]){p=V(l.x0,lerp(l.y0,0.3,u),0.3+((i%3)*0.1));l.s.material.opacity=u<0.85?1:(1-u)*6;}
  else if(t<A[4]){const k=u;p=V(lerp(l.x0,0,eio(Math.min(1,k*1.6))),lerp(l.y0,1.45,eio(Math.min(1,k*1.6))),0.3);l.s.material.opacity=k<0.6?1:Math.max(0,1-(k-0.6)*5);}
  else{const bx=[-0.7,0,0.7][l.bin];if(u<0.4){const k=u/0.4;p=V(lerp(l.x0,0,eio(k)),lerp(l.y0,1.45,eio(k)),0.3);}else{const k=(u-0.4)/0.6;p=V(lerp(0,bx,eio(k)),lerp(1.45,0.5,eio(k))+Math.sin(Math.PI*k)*0.3,0.3);}l.s.material.opacity=u>0.95?0:1;}
  l.s.position.copy(p);l.s.visible=t<A[9];});
 flashes(t,[[A[2],0.25,'#86efac'],[A[5]+0.3,0.2,'#ef4444']]);
 extras(t);ui(t);frame(t);};
window.ready=true;
