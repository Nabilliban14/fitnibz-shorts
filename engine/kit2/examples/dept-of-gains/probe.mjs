import { chromium } from 'playwright';
const br = await chromium.launch({ args: ['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'] });
const p = await br.newPage({ viewport: { width: 1080, height: 1920 } });
await p.goto('http://localhost:8784/index.html'); await p.waitForFunction('window.ready', null, { timeout: 180000 });
for (const f of process.argv.slice(2)) { const r = await p.evaluate((f) => window.checkFrame(+f), f); console.log(f, JSON.stringify(r.heads.map(h=>({id:h.id,x0:Math.round(h.cx-h.hw),x1:Math.round(h.cx+h.hw),b0:Math.round(h.cx-1.35*h.hw),b1:Math.round(h.cx+1.35*h.hw)}))), JSON.stringify(r.boxes.filter(b=>b.name!=='caption'))); }
await br.close();
