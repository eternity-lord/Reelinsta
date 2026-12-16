import {chromium} from 'playwright-core';
import c from '@sparticuz/chromium';
const browser=await chromium.launch({args:c.args, executablePath:await c.executablePath()});
const page=await browser.newPage({viewport:{width:1080,height:1920}});
await page.goto(new URL('../src/index.html',import.meta.url).href);
await page.evaluate(()=>document.fonts.ready);
for(let i=0;i<6;i++) await page.locator('section').nth(i).screenshot({path:`out/story-${i+1}.png`});
await browser.close();
