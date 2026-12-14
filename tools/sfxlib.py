import numpy as np
SR=48000; rng=np.random.default_rng(3)
def init(T):
    global L; L=np.zeros(int(T*SR)+SR); return L
def tt(d): return np.arange(int(d*SR))/SR
def add(x,t,g):
    i=int(t*SR); 
    if i<0 or i>=len(L): return
    n=min(len(x),len(L)-i); L[i:i+n]+=x[:n]*g
def lp(x,k): return np.convolve(x,np.ones(k)/k,'same')
def env(d,a=0.005,r=None):
    q=tt(d); e=np.minimum(1,q/a); 
    return e*np.exp(-q*(r if r else 6/d))
def whoosh(t,d,g,rev=False):
    q=tt(d); n=lp(rng.standard_normal(len(q)),12); e=np.sin(np.pi*q/d)**2; 
    if rev: e=e*(q/d)
    add(n*e*0.6,t,g)
def click(t,g,f=1500):
    q=tt(0.03); add(np.sin(2*np.pi*f*q)*np.exp(-q*220),t,g)
def key(t,g):
    q=tt(0.05); add(lp(rng.standard_normal(len(q)),3)*np.exp(-q*120)*0.6,t,g)
def pop(t,g):
    q=tt(0.12); f=900-500*q/0.12; add(np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-q*35),t,g)
def ding(t,g,f=1318.5):
    q=tt(0.8); add((np.sin(2*np.pi*f*q)+0.4*np.sin(2*np.pi*2*f*q))*np.exp(-q*5)*0.6,t,g)
def beep(t,g,f=880):
    q=tt(0.12); add(np.sin(2*np.pi*f*q)*np.minimum(1,(0.12-q)*60)*0.6,t,g)
def err(t,g):
    q=tt(0.25); add(np.sign(np.sin(2*np.pi*180*q))*np.exp(-q*8)*0.35,t,g)
def boom(t,g):
    q=tt(1.2); add((np.sin(2*np.pi*np.cumsum(70*np.exp(-q*3)+30)/SR)+0.3*lp(rng.standard_normal(len(q)),30))*np.exp(-q*3.5),t,g)
def thud(t,g):
    q=tt(0.3); add(np.sin(2*np.pi*np.cumsum(120*np.exp(-q*12)+45)/SR)*np.exp(-q*14),t,g)
def chime(t,g):
    for i,f in enumerate([1046.5,1318.5,1568,2093]): ding(t+i*0.07,g*0.7,f)
def rise(t,d,g,f0,f1):
    q=tt(d); f=f0+(f1-f0)*(q/d)**2; add(np.sin(2*np.pi*np.cumsum(f)/SR)*(q/d)*0.4,t,g); whoosh(t,d,g*0.5,True)
def swarm(t,d,g):
    q=tt(d); n=lp(rng.standard_normal(len(q)),40)*(1+0.5*np.sin(2*np.pi*7*q)); e=np.minimum(1,q/0.4)*np.minimum(1,(d-q)/0.4); add(n*e*0.5,t,g)
def sparkle(t,g):
    for i in range(10): ding(t+i*0.035,g*0.25,2000+rng.random()*2500)
def crack(t,g):
    q=tt(0.4); add(rng.standard_normal(len(q))*np.exp(-q*14)*0.7,t,g); thud(t,g*0.8)
def buzz(t,d,g):
    q=tt(d); add(np.sign(np.sin(2*np.pi*110*q))*0.3*np.minimum(1,(d-q)*20),t,g)
def firework(t,g):
    whoosh(t-0.6,0.6,g*0.5,True); q=tt(1.5); add((lp(rng.standard_normal(len(q)),2)*np.exp(-q*3.2))*0.9,t,g); boom(t,g*0.5)
    for i in range(14): click(t+0.15+rng.random()*1.0,g*0.18,2500+rng.random()*3000)
