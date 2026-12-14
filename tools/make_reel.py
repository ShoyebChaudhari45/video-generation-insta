"""One command: sound -> frames -> final MP4s.   (cross-platform replacement for the old q.sh)
  python tools/make_reel.py reels/Y_pharma Y_pharmacy_website_rule [--workers 2] [--fresh] [--skip-sound]
Needs in the reel folder: scene.html, reel.js, tl.json, music.json, sfx.json, voice.wav (or voice.flac).
Writes out/VOICED_<name>.mp4 and out/VL_<name>_NO_VOICE.mp4."""
import sys,os,json,subprocess,shutil,argparse
ROOT=os.path.abspath(os.path.join(os.path.dirname(__file__),'..')); PY=sys.executable
ap=argparse.ArgumentParser();ap.add_argument('reel');ap.add_argument('name');ap.add_argument('--workers',type=int,default=2);ap.add_argument('--fresh',action='store_true');ap.add_argument('--skip-sound',action='store_true')
a=ap.parse_args(); d=os.path.abspath(a.reel)
def run(*c): print('>',' '.join(map(str,c)),flush=True); subprocess.run(list(c),check=True)
if not os.path.exists(f'{d}/voice.wav') and os.path.exists(f'{d}/voice.flac'): run('ffmpeg','-v','error','-y','-i',f'{d}/voice.flac',f'{d}/voice.wav')
if not a.skip_sound:
    run(PY,f'{ROOT}/engine/music.py',d); run(PY,f'{ROOT}/engine/mixbed.py',d)
    if os.path.exists(f'{d}/voice.wav'): run(PY,f'{ROOT}/engine/mixvoice.py',d)
if a.fresh: shutil.rmtree(f'{d}/frames',ignore_errors=True)
N=int(json.load(open(f'{d}/tl.json'))['total']*30); step=(N+a.workers-1)//a.workers
ps=[subprocess.Popen([PY,f'{ROOT}/engine/render.py',d,'full',str(i*step),str(min(N,(i+1)*step))]) for i in range(a.workers)]
for p in ps: p.wait()
missing=[n for n in range(N) if not os.path.exists(f'{d}/frames/{n:05d}.jpg')]
if missing: run(PY,f'{ROOT}/engine/render.py',d,'full','0',str(N))
os.makedirs(f'{ROOT}/out',exist_ok=True); V=f'{ROOT}/out/VOICED_{a.name}.mp4'
aud=f'{d}/mix_voice.wav' if os.path.exists(f'{d}/mix_voice.wav') else f'{d}/bed.wav'
run('ffmpeg','-v','error','-y','-framerate','30','-i',f'{d}/frames/%05d.jpg','-i',aud,'-vf','scale=1080:1920:flags=lanczos','-c:v','libx264','-preset','faster','-crf','19','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart',V)
run('ffmpeg','-v','error','-y','-i',V,'-i',f'{d}/bed.wav','-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','192k','-shortest',f'{ROOT}/out/VL_{a.name}_NO_VOICE.mp4')
print('DONE',V)
