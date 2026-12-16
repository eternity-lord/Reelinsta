import {chromium} from 'playwright-core';
import c from '@sparticuz/chromium';
import fs from 'node:fs';
import {spawn} from 'node:child_process';
import {once} from 'node:events';
const browser=await chromium.launch({args:c.args, executablePath:await c.executablePath()});
const page=await browser.newPage({viewport:{width:540,height:960}});
page.on('pageerror',console.error);
await page.goto(new URL('../src/index.html',import.meta.url).href);
await page.addScriptTag({path:'out/gsap.js'});
const load=p=>fs.readFileSync(p,'utf8');
await page.evaluate(([logo,motion,beats])=>Object.assign(window,{logo,motion,beats}),[load('assets/logo/logo-mark.svg'),JSON.parse(load('out/motion.json')),JSON.parse(load('beats.json')).beats]);
await page.addScriptTag({path:'src/v3.js'});
const enc=spawn('node_modules/@ffmpeg-installer/linux-x64/ffmpeg',['-loglevel','error','-y','-f','image2pipe','-framerate','120','-i','-','-i','out/mix.wav','-map','0:v','-map','1:a','-vf',String.raw`tmix=frames=4,select=eq(mod(n\,4)\,3),settb=1/30,setpts=N,noise=alls=4:allf=t+u`,'-r','30','-af','volume=0.45dB','-b:a','192k','-c:v','libx264','-preset','veryfast','-crf','18','-pix_fmt','yuv420p','-c:a','aac','-movflags','+faststart','out/preview-v3.mp4'],{stdio:['pipe','inherit','inherit']});
const done=once(enc,'exit');
const session=await page.context().newCDPSession(page);
for(let i=0;i<2140;i++){
 await page.evaluate(t=>window.seek(t),i/120);
 const {data}=await session.send('Page.captureScreenshot',{format:'jpeg',quality:97});
 if(!enc.stdin.write(Buffer.from(data,'base64')))await once(enc.stdin,'drain');
}
enc.stdin.end();await browser.close();if((await done)[0])throw Error('encode');
