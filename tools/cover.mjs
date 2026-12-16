import {chromium} from 'playwright-core';
import c from '@sparticuz/chromium';
const browser=await chromium.launch({args:c.args,executablePath:await c.executablePath()});
const page=await browser.newPage({viewport:{width:1080,height:1920}});
await page.goto(new URL('../src/index.html?cover=1',import.meta.url).href);
await page.evaluate(async()=>{
document.body.innerHTML=`<style>body{background:radial-gradient(ellipse at 50% 34%,#302321,transparent 40%),#0b0b0f;color:white;display:grid;place-content:center;height:1920px}main{width:1080px;position:relative}img{width:388px;display:block;margin:auto}header{font:900 78px l;margin:-44px 0 92px}h1{font:900 115px/1 l;letter-spacing:-5px;margin:0;display:flex;align-items:center;justify-content:center;gap:28px}svg{position:static}footer{display:flex;gap:6px;justify-content:center;align-items:center;height:160px;margin-top:68px}em{width:6px;background:#ff5a1f;border-radius:5px}</style><main><img src="../assets/logo/logo-mark.svg"><header>Sync <b>Forge</b></header><h1 aria-label="PluralEyes ➜ Edius">PluralEyes <svg width="104" height="90" viewBox="0 0 104 90"><path fill="#ff5a1f" d="M0 34H54L34 13L49 0L101 45L49 90L34 77L54 56H0Z"/></svg>Edius</h1><footer>${Array.from({length:81},(_,i)=>`<em style="opacity:${1-Math.abs(i-40)/44};height:${6+Math.exp(-((i-40)**2)/360)*(32+90*Math.cos(i*.76)**4)}px"></em>`).join('')}</footer></main>`;
await document.images[0].decode();await document.fonts.ready});
await page.screenshot({path:'out/cover.png'});await browser.close();
