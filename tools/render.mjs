import {chromium} from 'playwright-core';
import c from '@sparticuz/chromium';
import fs from 'node:fs';
import {spawn} from 'node:child_process';
import {once} from 'node:events';
const browser=await chromium.launch({args:c.args, executablePath:await c.executablePath()});
const page=await browser.newPage({viewport:{width:1080,height:1920}});
page.on('pageerror',console.error);
await page.goto(new URL('../src/index.html',import.meta.url).href);
await page.addScriptTag({path:'out/gsap.js'});
const load=p=>fs.readFileSync(p,'utf8');
await page.evaluate(([logo,motion,beats])=>Object.assign(window,{logo,motion,beats}),[load('assets/logo/logo-mark.svg'),JSON.parse(load('out/motion.json')),JSON.parse(load('beats.json')).beats]);
await page.addScriptTag({path:'src/v3.js'});
const enc=spawn('bash',['tools/encode.sh'],{stdio:['pipe','inherit','inherit']});
const done=once(enc,'exit');
const session=await page.context().newCDPSession(page);
for(let i=0;i<4280;i++){
 if(i%400===0) console.log(i);
 await page.evaluate(t=>window.seek(t),i/240);
 const {data}=await session.send('Page.captureScreenshot',{format:'jpeg',quality:100});
 if(!enc.stdin.write(Buffer.from(data,'base64')))await once(enc.stdin,'drain');
}
enc.stdin.end();await browser.close();if((await done)[0])throw Error('encode');
