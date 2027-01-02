// node tools/check.mjs "a-b" [step] -> prints frames with framing offenders
import { chromium } from 'playwright';
const [,, spec, stepS] = process.argv; const [a, b] = spec.split('-').map(Number); const step = Number(stepS || 1);
const br = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const p = await br.newPage({ viewport: { width: 1080, height: 1920 } });
p.on('pageerror', (e) => console.log('ERR', e.message));
await p.goto('http://localhost:' + (process.env.PORT || 8765) + '/index.html'); await p.waitForFunction('window.ready', null, { timeout: 180000 });
let n = 0; const sum = {};
for (let f = a; f <= b; f += step) { const bad = await p.evaluate((f) => window.checkFrame(f), f); if (bad.length) { n++; for (const x of bad) { const k = x.replace(/[\[(:].*$/, '') + (x.includes('covered') ? ':covered' : ''); (sum[k] ??= []).push(f); } if (process.env.V) console.log(f, bad.join(' ')); } }
for (const [k, fs] of Object.entries(sum)) console.log(k, fs.length, 'frames', fs[0] + '..' + fs[fs.length - 1]);
console.log('offending frames:', n);
await br.close();
