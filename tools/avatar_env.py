"""Talking-avatar support. (1) voice loudness per frame -> env.json (drives the mouth).
  python tools/avatar_env.py reels/Y_pharma
(2) cut a white background off an avatar image -> avatar.png:
  python tools/avatar_env.py reels/Y_pharma --cutout path/to/avatar.jpg
The avatar() function + jaw clip-path to copy is in reels/Y_pharma/reel.js (search 'talking avatar')."""
import sys,json,numpy as np,soundfile as sf,os
d=sys.argv[1]
if '--cutout' in sys.argv:
    import cv2;src=sys.argv[sys.argv.index('--cutout')+1];im=cv2.imread(src);h,w=im.shape[:2];mask=np.zeros((h+2,w+2),np.uint8)
    for p in [(0,0),(w-1,0),(0,h-1),(w-1,h-1),(w//2,0),(5,h//2),(w-5,h//2)]:
        cv2.floodFill(im.copy(),mask,p,(0,0,0),(12,12,12),(12,12,12),cv2.FLOODFILL_MASK_ONLY|(255<<8)|4)
    a=np.where(mask[1:-1,1:-1]>0,0,255).astype(np.uint8);a=cv2.GaussianBlur(cv2.erode(a,np.ones((3,3),np.uint8)),(5,5),0)
    cv2.imwrite(os.path.join(d,'avatar.png'),np.dstack([im,a]));print('avatar.png written');sys.exit()
x,sr=sf.read(os.path.join(d,'voice.wav'));x=x if x.ndim==1 else x.mean(1);n=int(len(x)/sr*30)+2;env=[]
for i in range(n):
    s=x[max(0,int((i/30-0.02)*sr)):int((i/30+0.033)*sr)];env.append(float(np.sqrt((s**2).mean())) if len(s) else 0)
e=np.clip(np.array(env)/np.percentile(env,95),0,1.2);json.dump([round(float(v),3) for v in e],open(os.path.join(d,'env.json'),'w'));print('env.json',len(e),'frames')
