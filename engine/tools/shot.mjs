import { chromium } from 'playwright';
const [,, url, out, w='3000', h='2200'] = process.argv;
const b = await chromium.launch({ args: ['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: +w, height: +h } });
p.on('console', m => console.log('LOG', m.text())); p.on('pageerror', e => console.log('ERR', e.message));
await p.goto(url); await p.waitForFunction('window.done', null, { timeout: 120000 });
await p.screenshot({ path: out }); await b.close();
