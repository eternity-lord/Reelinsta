from PIL import Image,ImageDraw,ImageFont
im=Image.new('RGB',(1350,528),'#222');d=ImageDraw.Draw(im)
for j,t in enumerate(['00:00','00:03','00:09','00:14','17.817s']):
 im.paste(Image.open(f'out/sample{j+1}.png').resize((270,480)),(270*j,0));d.text((270*j+100,490),t,fill='white',font=ImageFont.load_default(size=20))
im.save('out/samples.png');im.resize((900,352)).save('out/qc.png')
