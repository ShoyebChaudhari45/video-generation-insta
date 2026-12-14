import sys,glob
from PIL import Image,ImageDraw
d=sys.argv[1]; fs=sorted(glob.glob(d+'/test_*.jpg'),key=lambda f:float(f.split('test_')[1][:-4]))
W,H=200,356; cols=9; rows=(len(fs)+cols-1)//cols
im=Image.new('RGB',(W*cols,(H+18)*rows),'black'); dr=ImageDraw.Draw(im)
for i,f in enumerate(fs):
    x,y=(i%cols)*W,(i//cols)*(H+18); im.paste(Image.open(f).resize((W,H)),(x,y+18)); dr.text((x+4,y+2),f.split('test_')[1][:-4],fill='yellow')
im.save(sys.argv[2],quality=85)
