# usage: python music.py REELDIR  (reads music.json: {"bpm":112,"key":"minor|major","sections":[[t,"hook|drive|soft|lift"]],"booms":[t..],"risers":[[t,d]..]})
import json,numpy as np,soundfile as sf,sys
d=sys.argv[1]; cfg=json.load(open(d+'/music.json')); T=json.load(open(d+'/tl.json'))['total']; SR=48000
t=np.arange(int(T*SR))/SR; L=np.zeros_like(t); R=np.zeros_like(t)
b=60/cfg['bpm']; rng=np.random.default_rng(cfg.get('seed',3)); semi=cfg.get('semi',0); fm=2**(semi/12)
def add(x,t0,g=1,pan=0):
    i=int(t0*SR); n=min(len(x),len(t)-i)
    if n<=0 or i<0: return
    L[i:i+n]+=x[:n]*g*(1-max(0,pan)); R[i:i+n]+=x[:n]*g*(1+min(0,pan))
def tt(x): return np.arange(int(x*SR))/SR
def kick(): x=tt(0.35); f=50+90*np.exp(-x*30); return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-x*9)
def hat(): x=tt(0.06); return rng.standard_normal(len(x))*np.exp(-x*70)*0.5
def clap(): x=tt(0.2); return rng.standard_normal(len(x))*np.exp(-x*22)*0.6
def tick(): x=tt(0.03); return np.sin(2*np.pi*3200*x)*np.exp(-x*200)
def saw(f,dur,att=0.01,rel=0.2):
    x=tt(dur); y=sum(np.sin(2*np.pi*f*k*x)/k for k in range(1,7)); e=np.minimum(1,x/att)*np.minimum(1,(dur-x)/rel); return y*np.clip(e,0,1)
def pad(fs,dur):
    x=tt(dur); y=sum(np.sin(2*np.pi*f*x+0.4*np.sin(2*np.pi*0.3*x))+0.3*np.sin(2*np.pi*f*2.003*x) for f in fs); e=np.minimum(1,x/0.5)*np.minimum(1,(dur-x)/0.6); return y*np.clip(e,0,1)/len(fs)
def boom():
    x=tt(2.0); return np.sin(2*np.pi*(40+40*np.exp(-x*4))*x)*np.exp(-x*2.2)+rng.standard_normal(len(x))*np.exp(-x*6)*0.3
def riser(dur):
    x=tt(dur); k=x/dur; return rng.standard_normal(len(x))*k**2*0.4+np.sin(2*np.pi*(200+1200*k**2)*x)*k**2*0.2
A=[220,261.63,329.63];F=[174.61,220,261.63];C=[261.63,329.63,392];G=[196,246.94,293.66]
prog=[A,F,C,G] if cfg.get('key','minor')=='minor' else [C,G,A,F]
secs=cfg['sections']
def sec(x):
    s=secs[0][1]
    for a,m in secs:
        if x>=a: s=m
    return s
bar=4*b; k=0; x0=0
while x0<T:
    s=sec(x0); ch=[f*fm for f in prog[k%4]]; g={'hook':0.25,'drive':0.3,'soft':0.36,'lift':0.4}[s]
    add(pad([f/2 for f in ch]+[ch[0]],2*bar+0.6),x0,g)
    if s!='soft': add(saw(ch[0]/4,2*bar,0.02,0.1)*0.5,x0,0.35)
    k+=1; x0+=2*bar
n=0; x0=0
while x0<T:
    s=sec(x0); beat=n%4; ch=[f*fm for f in prog[int(x0/(2*bar))%4]]
    if s in('drive','lift'):
        if beat in(0,2) or s=='lift': add(kick(),x0,0.9)
        if beat in(1,3): add(clap(),x0,0.45)
        add(hat(),x0+b/2,0.35,0.3); add(hat(),x0,0.2,-0.3)
        for j in range(2): add(saw(ch[(n*2+j)%3]*2,b/2*0.9,0.005,0.08)*0.12,x0+j*b/2,1,0.4 if j else -0.4)
    elif s=='hook':
        if x0>0.3: add(kick(),x0,0.55)
        add(tick(),x0,0.3); add(tick(),x0+b/2,0.2)
    else: add(tick(),x0,0.3)
    n+=1; x0+=b
for x in cfg.get('booms',[]): add(boom(),x,0.8)
for x,dd in cfg.get('risers',[]): add(riser(dd),x-dd,0.5)
fade=np.ones_like(t); i=int((T-1.5)*SR); fade[i:]=np.linspace(1,0,len(t)-i)
y=np.stack([L*fade,R*fade],1); y/=np.abs(y).max()/0.9
sf.write(d+'/_music.wav',y,SR); print('music ok')
