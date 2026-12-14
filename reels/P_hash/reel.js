import {THREE,TL,L,T,icons,P,eo,eio,back,lerp,V,scene,cam,glowS,camRig,el,pop,out,centered,big,ic,dyn,flashes,frame} from './kit.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
await icons(['send','bookmark','lock','database']);
const A=L.map(x=>x[0]);const M=TL.M;
async function sha(s){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');}
const H1=await sha('chai123'),H2=await sha('chai124'),HS1=await sha('x9#Q'+'chai123'),HS2=await sha('k2@M'+'chai123');
// machine
const MC=new THREE.Group();MC.position.set(0,1.05,0);scene.add(MC);
const box=new THREE.Mesh(new RoundedBoxGeometry(0.9,0.75,0.6,6,0.08),new THREE.MeshStandardMaterial({color:0x312e81,metalness:0.6,roughness:0.3}));MC.add(box);
const lab=(()=>{const c=document.createElement('canvas');c.width=512;c.height=200;const g=c.getContext('2d');g.fillStyle='#0b1220';g.beginPath();g.roundRect(0,0,512,200,30);g.fill();g.fillStyle='#a5b4fc';g.font='800 70px IDX';g.textAlign='center';g.fillText('# HASH',256,95);g.fillStyle='#64748b';g.font='600 34px JBB';g.fillText('SHA-256 · one-way',256,160);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t;})();
const lb=new THREE.Mesh(new THREE.PlaneGeometry(0.7,0.27),new THREE.MeshBasicMaterial({map:lab,toneMapped:false}));lb.position.z=0.301;MC.add(lb);
const gear=new THREE.Mesh(new THREE.TorusGeometry(0.11,0.035,8,12),new THREE.MeshStandardMaterial({color:0xfbbf24,metalness:0.9,roughness:0.3}));gear.position.set(0,0.26,0.31);MC.add(gear);
const inPipe=new THREE.Mesh(new THREE.CylinderGeometry(0.1,0.16,0.3,24),new THREE.MeshStandardMaterial({color:0x475569,metalness:0.8}));inPipe.rotation.z=Math.PI/2;inPipe.position.set(-0.6,0,0);MC.add(inPipe);
const outPipe=inPipe.clone();outPipe.rotation.z=-Math.PI/2;outPipe.position.x=0.6;MC.add(outPipe);
const arrowBlock=glowS(0xef4444,0.9,0);arrowBlock.position.set(-0.75,0,0.3);MC.add(arrowBlock);
const core=glowS(0x818cf8,1.4,0.4);core.position.z=0.35;MC.add(core);

function tokTex(txt,col,bg){const c=document.createElement('canvas');c.width=640;c.height=140;const g=c.getContext('2d');g.fillStyle=bg;g.beginPath();g.roundRect(4,4,632,132,66);g.fill();g.fillStyle=col;g.font='700 64px JBB';g.textAlign='center';g.fillText(txt,320,92);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t;}
const TIN=new THREE.Sprite(new THREE.SpriteMaterial({map:tokTex('chai123','#fde68a','#1e293b'),transparent:true,toneMapped:false,fog:false}));TIN.scale.set(0.8,0.175,1);scene.add(TIN);
const TOUT=new THREE.Sprite(new THREE.SpriteMaterial({map:tokTex(H1.slice(0,12)+'…','#a5b4fc','#1e1b4b'),transparent:true,toneMapped:false,fog:false}));TOUT.scale.set(0.95,0.21,1);scene.add(TOUT);
const K=[[0,[0,1.25,4.3],[0,1.1,0]],[A[2],[0,1.15,4.0],[0,1.0,0]],[A[5],[0.4,1.3,4.3],[0,1.1,0]],[A[9],[0,1.25,4.4],[0,1.1,0]]];
const cr=camRig(K,[0.05,M.yakeen,A[1],A[2],A[3],A[4],A[5],M.match,A[6],M.salt,A[7],A[8],M.redflag,A[9]]);
const short=h=>h.slice(0,8)+'…'+h.slice(-6);
const hx=(h,col,sz=34)=>`<span style="font:${sz}px JBB;color:${col};word-break:break-all">${h.slice(0,32)}<br>${h.slice(32)}</span>`;
function chip(txt,col){return `<span class="pill dark" style="font:44px JBB;color:${col}">${txt}</span>`;}
function ui(t){let h='';
 if(t<A[1]){h+=big('ENGINEER BHI<br>NAHI DEKH SAKTA 🔐','#fff',140,t,0.05,A[1],82);if(t>=M.yakeen)h+=centered(t,M.yakeen,A[1],`<span class="pill amber" style="font:44px IDX">yakeen nahi hota? 🤔</span>`,1450);}
 if(t>=A[1]&&t<A[2]){h+=big('PASSWORD ❌ · HASH ✅','#a5b4fc',140,t,A[1],A[2],80);const p=pop(t,A[1]+1.6);h+=el(`<div style="font:28px JBB;color:#94a3b8;margin-bottom:10px">${ic('database','#94a3b8',30)} users table</div><div style="display:flex;justify-content:space-between;font:30px JBB;color:#e2e8f0;border-bottom:1px solid #334155;padding-bottom:8px"><span>user</span><span>password_hash</span></div><div style="display:flex;justify-content:space-between;font:30px JBB;margin-top:10px"><span style="color:#fff">rahul</span><span style="color:#a5b4fc">${short(H1)}</span></div><div style="display:flex;justify-content:space-between;font:30px JBB;margin-top:6px"><span style="color:#fff">priya</span><span style="color:#a5b4fc">${short(HS2)}</span></div>`,`left:70px;right:70px;top:1380px;opacity:${p.a};transform:scale(${p.s})`,'glass card');}
 if(t>=A[2]&&t<A[3]){h+=big('ONE-WAY MACHINE ➡️','#fff',140,t,A[2],A[3],80);h+=el(chip('chai123','#fde68a'),`left:40px;top:${700}px;opacity:${eo(P(t,A[2]+0.4,0.3))*(1-P(t,A[2]+1.5,0.4))}`);if(t>=A[2]+2.2)h+=el(`<div class="glass card" style="text-align:center">${hx(H1,'#a5b4fc',36)}</div>`,`left:80px;right:80px;top:1380px;opacity:${eo(P(t,A[2]+2.2,0.3))}`);}
 if(t>=A[3]&&t<A[4]){h+=big('ULTA? ❌ NAMUMKIN','#ff6b5f',140,t,A[3],A[4],84);}
 if(t>=A[4]&&t<A[5]){h+=big('✨ MAGIC: 1 LETTER<br>= POORA CODE BADLA','#fde68a',140,t,A[4],A[5],70);h+=el(`<div class="glass card"><div style="font:36px JBB;color:#fde68a">chai12<span style="color:#fff">3</span> →</div>${hx(H1,'#a5b4fc',30)}<div style="font:36px JBB;color:#fde68a;margin-top:14px">chai12<span style="color:#f87171">4</span> →</div>${hx(H2,'#f472b6',30)}</div>`,`left:60px;right:60px;top:1250px;opacity:${eo(P(t,A[4]+0.3,0.3))}`);}
 if(t>=A[5]&&t<A[6]){h+=big(t<M.match?'LOGIN KAISE? 🤔':'✅ MATCH = ANDAR','#5ef2b0',140,t,t<M.match?A[5]:M.match,t<M.match?M.match:A[6],80);const m=t>=M.match;h+=el(`<div class="glass card"><div style="font:28px JBB;color:#94a3b8">tumne type kiya: chai123 → hash</div><div style="font:34px JBB;color:#a5b4fc;margin:6px 0 14px">${short(H1)}</div><div style="font:28px JBB;color:#94a3b8">database mein save:</div><div style="font:34px JBB;color:#a5b4fc;margin:6px 0">${short(H1)}</div>${m?`<div style="text-align:center;margin-top:10px"><span class="pill mint" style="font:40px IDX">✅ MATCH · ANDAR AAO</span></div>`:''}</div>`,`left:70px;right:70px;top:1250px;opacity:${eo(P(t,A[5]+0.6,0.3))}`);}
 if(t>=A[6]&&t<A[7]){h+=big(t<M.salt?'EK TWIST… 😏':'🧂 + SALT','#fff',140,t,t<M.salt?A[6]:M.salt,t<M.salt?M.salt:A[7],96);h+=el(`<div class="glass card"><div style="font:32px JBB;color:#fde68a">rahul: x9#Q + chai123 →</div><div style="font:32px JBB;color:#a5b4fc;margin:4px 0 12px">${short(HS1)}</div><div style="font:32px JBB;color:#fde68a">priya: k2@M + chai123 →</div><div style="font:32px JBB;color:#f472b6;margin-top:4px">${short(HS2)}</div><div style="font:30px IDB;color:#86efac;margin-top:12px">same password, alag hash ✅</div></div>`,`left:60px;right:60px;top:1250px;opacity:${eo(P(t,A[6]+0.8,0.3))}`);}
 if(t>=A[7]&&t<A[8]){h+=big('FORGOT PASSWORD? 🔁','#fff',140,t,A[7],A[8],76);h+=el(`<div class="glass card" style="text-align:center"><div style="font:40px IDX;color:#fff">🔑 Naya password banao</div><div style="font:32px IDB;color:#94a3b8;margin-top:8px">purana koi dikha hi nahi sakta</div></div>`,`left:110px;right:110px;top:1330px;opacity:${eo(P(t,A[7]+1.0,0.3))}`);}
 if(t>=A[8]&&t<A[9]){if(t>=M.redflag)h+=big('🚩 RED FLAG!','#ff6b5f',140,t,M.redflag,A[9],100);else h+=big('📧 PURANA PASSWORD<br>EMAIL PE?','#fff',140,t,A[8],M.redflag,72);if(t>=M.redflag+2.4)h+=centered(t,M.redflag+2.4,A[9],`<span class="pill coral" style="font:42px IDX">🔁 turant password badlo</span>`,1640);h+=el(`<div style="background:#fff;border-radius:24px;padding:22px;color:#111827"><div style="font:28px ISB;color:#6b7280">📧 support@somesite</div><div style="font:36px IDB;margin:8px 0">Aapka password hai:</div><div style="font:46px JBB;color:#dc2626">chai123</div></div><div style="text-align:center;margin-top:14px"><span class="pill coral" style="font:36px IDX">= plain text mein save ❌</span></div>`,`left:110px;right:110px;top:1240px;opacity:${eo(P(t,A[8]+0.6,0.3))}`);}
 if(t>=A[9]){const p=pop(t,A[9],0.35);h+=el(`<div style="font:30px JBB;color:#a5b4fc;letter-spacing:3px">SYSTEM DESIGN INTERVIEW</div><div style="font:76px/1.05 IDX;color:#fff;margin-top:8px">Password kaise<br>store karoge? 🔐</div>`,`left:0;right:0;top:140px;text-align:center;opacity:${p.a};transform:scale(${p.s})`);
  h+=el(`<div style="display:flex;gap:14px;justify-content:center"><span class="pill blue" style="font:40px IDX">${ic('bookmark','#fff',38)}SAVE</span>${t>=A[9]+2.8?`<span class="pill amber" style="font:36px IDX">${ic('send','#1c1206',34)}1-password wale dost ko</span>`:''}</div>`,`left:0;right:0;top:1500px;opacity:${eo(P(t,A[9]+0.5,0.3))}`);}
 h+=bar(t);
 dyn.innerHTML=h;}

function bar(t){return el(`<div style="height:10px;border-radius:5px;background:linear-gradient(90deg,#818cf8,#fde047);width:${(t/T*100).toFixed(2)}%"></div>`,'left:0;right:0;top:0;background:rgba(255,255,255,.08);height:10px');}
const BURST=[];for(let i=0;i<26;i++){const m=glowS([0x818cf8,0xfde047,0x5ef2b0][i%3],0.1,0);scene.add(m);BURST.push({m,a:Math.random()*6.28,v:0.9+Math.random()*1.3});}
function extras(t){let bt=-1;for(const x of [...A,M.match,M.redflag,M.salt]){const d=t-x;if(d>=0&&d<0.7)bt=d;}BURST.forEach(b=>{if(bt<0){b.m.material.opacity=0;return;}b.m.position.set(Math.cos(b.a)*b.v*bt,MC.position.y+Math.sin(b.a)*b.v*bt,0.5);b.m.material.opacity=0.9*(1-bt/0.7);});
 MC.rotation.x=0.08*Math.sin(t*0.8);core.scale.setScalar(1.4*(1+0.15*Math.sin(t*5)));if(t>=M.redflag&&t<M.redflag+0.6){box.material.color.set(0x7f1d1d);}else if(t>=M.match&&t<M.match+0.6){box.material.color.set(0x14532d);}else box.material.color.set(0x312e81);}

window.renderAt=(t)=>{cr(t);
 MC.scale.setScalar(back(P(t,0.05,0.5)));MC.rotation.y=0.25*Math.sin(t*0.5);gear.rotation.z=t*4;
 core.material.opacity=0.3+0.3*Math.abs(Math.sin(t*3));
 const on=t>=A[2]&&t<A[8];const cyc=2.6;const u=on?((t-A[2])%cyc)/cyc:0;
 TIN.visible=TOUT.visible=on;const by=MC.position.y;
 if(on){const back3=t>=A[3]&&t<A[4];TIN.position.set(lerp(-1.25,-0.55,eio(Math.min(1,u/0.35))),by-0.02,0.45);TIN.material.opacity=u<0.38?1:Math.max(0,1-(u-0.38)*8);
  TOUT.position.set(lerp(0.5,1.15,eio(Math.max(0,(u-0.45)/0.35))),by-0.02,0.45);TOUT.material.opacity=u>0.45?Math.min(1,(u-0.45)*6):0;
  if(back3){TOUT.position.x=lerp(1.15,0.6,eio(u));TOUT.material.opacity=1;TIN.material.opacity=0;}
  MC.position.x=u>0.35&&u<0.5?0.015*Math.sin(t*80):0;}
 arrowBlock.material.opacity=t>=A[3]&&t<A[4]?0.6+0.4*Math.sin(t*8):0;
 flashes(t,[[M.match,0.3,'#86efac'],[M.redflag,0.35,'#ef4444'],[A[4]+0.2,0.2,'#fde68a']]);
 extras(t);ui(t);frame(t);};
window.ready=true;
