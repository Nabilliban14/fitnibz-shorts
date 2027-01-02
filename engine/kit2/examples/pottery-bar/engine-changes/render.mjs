// node tools/render.mjs <outDir> <frames: "a-b" | "a,b,c" | "a-b:step"> ; RESUME=1 skips existing
import { chromium } from 'playwright';
import fs from 'fs';
const [,, outDir, spec] = process.argv;
fs.mkdirSync(outDir, { recursive: true });
const frames = [];
for (const part of spec.split(',')) {
  const [r, st] = part.split(':'); const [a, b] = r.split('-').map(Number);
  for (let f = a; f <= (b ?? a); f += Number(st ?? 1)) frames.push(f);
}
const br = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const p = await br.newPage({ viewport: { width: 1080, height: 1920 } });
p.on('pageerror', (e) => console.log('ERR', e.message)); p.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') console.log('LOG', m.text().slice(0, 300)); });
await p.goto('http://localhost:' + (process.env.PORT || 8765) + '/index.html'); await p.waitForFunction('window.ready', null, { timeout: 180000 });
const t0 = Date.now(); let n = 0;
for (const f of frames) {
  const file = `${outDir}/f${String(f).padStart(4, '0')}.jpg`;
  if (process.env.RESUME && fs.existsSync(file)) continue;
  const url = await p.evaluate((f) => window.renderFrame(f), f);
  fs.writeFileSync(file, Buffer.from(url.split(',')[1], 'base64')); n++;
  if (n % 10 === 0) console.log(`frame ${f} (${((Date.now() - t0) / n / 1000).toFixed(2)} s/frame)`);
}
console.log('done', n, 'frames', ((Date.now() - t0) / 1000).toFixed(0), 's');
await br.close();
