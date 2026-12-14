# usage: python mixvoice.py REELDIR -> mix_voice.wav (voice + music + sfx, ducked, -14 LUFS)
import sys,subprocess
d=sys.argv[1]
subprocess.run(['ffmpeg','-v','error','-y','-i',d+'/voice.wav','-i',d+'/_sfx.wav','-i',d+'/_music.wav','-filter_complex',
 '[0:a]aformat=channel_layouts=stereo,highpass=f=80,acompressor=threshold=-20dB:ratio=3:attack=5:release=80,volume=3dB,asplit=3[v][sc][sc2];[1:a]volume=-9dB[s];[s][sc]sidechaincompress=threshold=0.05:ratio=2.5:attack=10:release=250[sd];[2:a]volume=-13dB[m];[m][sc2]sidechaincompress=threshold=0.03:ratio=4:attack=15:release=350[md];[v][sd][md]amix=inputs=3:normalize=0:duration=longest,loudnorm=I=-14:TP=-1.5:LRA=7',
 '-ar','48000','-ac','2',d+'/mix_voice.wav'],check=True); print('mix ok')
