# usage: python mixbed.py REELDIR  -> bed.wav (music + sfx, no voice) at about -20 LUFS so voice sits on top
import sys,json,os,subprocess,numpy as np,soundfile as sf
import os;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','tools')); import sfxlib as X
d=sys.argv[1]; T=json.load(open(d+'/tl.json'))['total']; L=X.init(T)
for e in json.load(open(d+'/sfx.json')): getattr(X,e[0])(*e[1:])
L=X.L[:int(T*X.SR)]; sf.write(d+'/_sfx.wav',np.stack([L,L],1),X.SR)
subprocess.run(['ffmpeg','-v','error','-y','-i',d+'/_music.wav','-i',d+'/_sfx.wav','-filter_complex','[0:a]volume=-6dB[m];[1:a]volume=-4dB[s];[m][s]amix=inputs=2:normalize=0:duration=first,loudnorm=I=-20:TP=-2:LRA=9','-ar','48000','-ac','2',d+'/bed.wav'],check=True); print('bed ok')
