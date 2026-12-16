import numpy as np,json,glob,subprocess
from scipy.io.wavfile import write
from scipy.signal import butter,sosfilt
R=48000
rng=np.random.default_rng(20)
def time(d):return np.arange(round(R*d))/R
def noise(t):return rng.normal(size=len(t))
def tone(f,t):return np.sin(2*np.pi*f*t)
s={};t=time(.43)
s['whoosh']=sum(sosfilt(butter(2,[f*.66,f*1.4],fs=R,btype='bandpass',output='sos'),noise(t))*np.exp(-((t/.43-i/9)/.16)**2) for i,f in enumerate(np.geomspace(380,5400,10)))*np.sin(np.pi*t/.43)**2
t=time(.5);s['bass']= (tone(64,t)+.03*noise(t))*np.exp(-11*t)
t=time(.2);s['error']=np.concatenate([(tone(f,t)+.37*tone(f*1.066,t))*np.sin(np.pi*t/.2)**1.8 for f in (770,548)])
t=time(.016);s['click']=(tone(3120,t)+.55*noise(t))*np.exp(-300*t)
t=time(.6);s['success']=sum(tone(f,u)*np.exp(-8*u)*np.minimum(u*300,1) for f,u in [(f,np.maximum(0,t-i*.12)) for i,f in enumerate([523.25,659.25,784])])
for k,x in s.items():
 fade=min(400,len(x)//4);x[:48]*=np.linspace(0,1,48);x[-fade:]*=np.linspace(1,0,fade);x*=.89/max(abs(x));write('assets/sfx/'+k+'.wav',R,(x*32767).astype('int16'))
b=json.load(open('beats.json'))['beats'];n=856000
music=np.frombuffer(subprocess.check_output(['node_modules/@ffmpeg-installer/linux-x64/ffmpeg','-loglevel','error','-i',glob.glob('assets/music/*')[0],'-map','0:a','-ar','48000','-ac','2','-f','f32le','-']),np.float32).reshape(-1,2)[:n].copy();music*=.58/abs(music).max()
fx=np.zeros(n);duck=np.ones(n);t=np.arange(n)/R
events=[('bass',0,.49),('error',0,.32),('whoosh',5,.23),('whoosh',8,.32),('bass',9,.4),('whoosh',13,.22),('click',17,.7),('bass',17,.52),('success',20,.38),('whoosh',23,.22),('click',25,.57),('whoosh',28,.24)]
for k,i,g in events:
 a=round(R*(b[i]-(.31 if k=='whoosh' else 0)));x=s[k];end=min(n,a+len(x));fx[a:end]+=x[:end-a]*g;duck=np.minimum(duck,np.interp(t,[a/R-.055,a/R,end/R,end/R+.15],[1,.51,.64,1]))
mix=music*duck[:,None]+fx[:,None];mix*=np.minimum(1,np.minimum(t/.012,(t[-1]-t)/.085))[:,None];mix*=.83/abs(mix).max();write('out/mix.wav',R,mix.astype('float32'))
