import numpy as np, json, subprocess,glob
from PIL import Image
from pathlib import Path
ff='node_modules/@ffmpeg-installer/linux-x64/ffmpeg'
def read(file,args):return subprocess.check_output([ff,'-loglevel','error','-i',glob.glob(file)[0],*args,'-f','rawvideo','-'])
a=np.frombuffer(read('assets/reference/*',['-map','0:v:0','-vf','scale=128:72','-pix_fmt','gray']),np.uint8).reshape(-1,72,128)
lum=a.mean((1,2))
def curve(x):return ((x-x[0])/(x[-1]-x[0])).round(4).tolist()
def center(frames,threshold):return curve(np.array([np.where(f<threshold)[0].mean() for f in frames]))
json.dump(dict(rise=center(a[:23],160),pointer=center(a[140:156,:,72:],100),halo=curve(lum[158:177]),wipe=curve(lum[322:330])),open('out/motion.json','w'))
Path('out/frames').mkdir(exist_ok=True)
for name,start,end,step in [('ERROR',0,80,1),('CONVERT',115,278,1),('SUCCESS',238,312,1)]:
 data=read('assets/recordings/*'+name+'*',['-vf',f'trim=start_frame={start}:end_frame={end},select=not(mod(n\\,{step}))','-vsync','0','-pix_fmt','rgb24'])
 for j,f in enumerate(np.frombuffer(data,np.uint8).reshape(-1,1080,1920,3)):
  i=start+j*step
  if name=='ERROR': box=(588,697,898,867) if i>=76 else (0,0,1200,615) if i<34 else (365,64,1075,454)
  elif name=='SUCCESS':box=(0,186,620,591)
  else:
   if 169<=i<218:continue
   if i<169:
    y=int(285*min(1,max(0,(i-133)/18)))
    box=(0,y,1220,y+732)
   else:
    j=i-218+54
    u=min(1,(i-218)/39);u=u*u*(3-2*u)
    w=int(1420-986*u);h=round(w*.6)
    y=min(1080-h,round(664-h/2))
    box=(1920-w,y,1920,y+h)
  Image.fromarray(f).crop(box).save(f'out/frames/{name}{j}.jpg',quality=97)
