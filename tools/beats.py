import librosa,json,glob
y,s=librosa.load(glob.glob('assets/music/*.mp3')[0])
b,t=librosa.beat.beat_track(y=y,sr=s,units='time')
json.dump(dict(bpm=float(b.item()),beats=t.round(4).tolist()),open('beats.json','w'))
