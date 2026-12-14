"""Step 4: place voice on the tightened timeline, add soft music bed + key-hit SFX, keep true silences, master to -14 LUFS.
Usage: python tools/mix.py episodes/EP27 [sfx_events.json]
sfx_events.json (optional) = [["pop", 4.2, 0.35], ["boom", 7.0, 0.5], ["ding", 16.0, 0.25, 1318.5], ...]  (name, time_sec, gain, [extra args])
Silences: any line listed in phrases.json gap_after_line with value >= 0.5 becomes a TRUE silence (music + sfx muted)."""
import sys, json, os, subprocess, numpy as np, soundfile as sf
sys.path.insert(0, os.path.dirname(__file__)); import sfxlib as X
d=sys.argv[1]; ev=json.load(open(sys.argv[2])) if len(sys.argv)>2 else []
tl=json.load(open(os.path.join(d,'tl.json'))); chunks=json.load(open(os.path.join(d,'chunks.json'),encoding='utf-8')); ph=json.load(open(os.path.join(d,'phrases.json'),encoding='utf-8'))
S,C,END=tl['S'],tl['C'],tl['E']['total']
a,sr=sf.read(os.path.join(d,'voice.wav')); N=int(END*sr); v=np.zeros(N)
for c in chunks:
    s0=max(0,int((c['o0']-0.03)*sr)); e0=min(len(a),int((c['o1']+0.08)*sr)); x=a[s0:e0].copy(); f=int(0.008*sr); x[:f]*=np.linspace(0,1,f); x[-f:]*=np.linspace(1,0,f)
    p=max(0,int((c['n0']-0.03)*sr)); v[p:p+len(x)]+=x[:N-p]
sf.write(os.path.join(d,'_voice_placed.wav'),v,sr)
# silence windows
sil=[]
for k,val in ph.get('gap_after_line',{}).items():
    if val>=0.5:
        last=max(i for i,c in enumerate(chunks) if c['line']==int(k)); sil.append((C[last][1],S[last+1]))
X.init(END)
for e in ev: getattr(X,e[0])(*e[1:])
SR=X.SR; L=X.L[:int(END*SR)]
for a0,b0 in sil: L[int(a0*SR):int(b0*SR)]=0
if np.abs(L).max()>0: L=L/np.abs(L).max()*0.9
sf.write(os.path.join(d,'_sfx.wav'),np.stack([L,L],1),SR)
t=np.arange(int(END*SR))/SR; mus=np.zeros_like(t); prog=[[220,261.6,329.6],[174.6,220,261.6],[130.8,164.8,196],[196,246.9,293.7]]; seg=2.6
for k in range(int(END/seg)+1):
    chd=prog[k%4]; t0=k*seg; i0=int(t0*SR); i1=min(len(t),int((t0+seg+0.6)*SR)); tt=t[i0:i1]-t0; env=np.minimum(1,tt/0.8)*np.exp(-np.maximum(0,tt-seg)/0.3)
    for fq in chd: mus[i0:i1]+=np.sin(2*np.pi*fq*tt+0.3*np.sin(2*np.pi*0.2*tt))*env*0.12
for b in np.arange(0,END,60/92):
    i0=int(b*SR); tt=np.arange(int(0.25*SR))/SR; n=min(len(tt),len(mus)-i0); mus[i0:i0+n]+=np.sin(2*np.pi*55*tt[:n])*np.exp(-tt[:n]*14)*0.25
cm=os.path.join(d,'music_custom.wav')
if os.path.exists(cm):
    mm,_=sf.read(cm); mm=mm.mean(1) if mm.ndim>1 else mm; mus=np.zeros_like(t); n=min(len(t),len(mm)); mus[:n]=mm[:n]
g=np.ones_like(t)
for a0,b0 in sil:
    i0=int((a0-0.05)*SR); i1=int(b0*SR); g[i0:i1]=0; r=int(0.15*SR); g[i1:i1+r]=np.linspace(0,1,r)
g[-int(1.2*SR):]*=np.linspace(1,0,int(1.2*SR)); mus*=g; mus=np.convolve(mus,np.ones(8)/8,'same'); mus=mus/np.abs(mus).max()*0.5
sf.write(os.path.join(d,'_music.wav'),np.stack([mus,mus],1),SR)
j=lambda n: os.path.join(d,n)
subprocess.run(['ffmpeg','-v','error','-y','-i',j('_voice_placed.wav'),'-af','volume=4dB,highpass=f=70,equalizer=f=150:t=q:w=1:g=1.5,equalizer=f=380:t=q:w=1.4:g=-1.5,equalizer=f=3500:t=q:w=1:g=1.5,deesser=i=0.3,acompressor=threshold=-22dB:ratio=3:attack=6:release=100:makeup=2,alimiter=limit=0.9','-ar','48000','-ac','2',j('_voice.wav')],check=True)
subprocess.run(['ffmpeg','-v','error','-y','-i',j('_voice.wav'),'-i',j('_sfx.wav'),'-i',j('_music.wav'),'-filter_complex','[0:a]asplit=3[v][sc][sc2];[1:a]volume=-9dB[s];[s][sc]sidechaincompress=threshold=0.05:ratio=2.5:attack=10:release=250[sd];[2:a]volume='+os.environ.get('MUSIC_DB','-17')+'dB[m];[m][sc2]sidechaincompress=threshold=0.03:ratio=4:attack=15:release=350[md];[v][sd][md]amix=inputs=3:normalize=0:duration=first,loudnorm=I=-14:TP=-1.5:LRA=7','-ar','48000','-ac','2',j('mix_final.wav')],check=True)
print('wrote', j('mix_final.wav'), ' silences:', [(round(a,2),round(b,2)) for a,b in sil])
