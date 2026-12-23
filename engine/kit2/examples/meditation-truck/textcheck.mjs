// node tools/textcheck.mjs a-b : runs window.checkFrame over frames, prints violations grouped by shot
import { chromium } from 'playwright';
const [a, b] = (process.argv[2] || '0-867').split('-').map(Number);
const br = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const p = await br.newPage({ viewport: { width: 1080, height: 1920 } });
p.on('pageerror', (e) => console.log('ERR', e.message));
await p.goto('http://localhost:' + (process.env.PORT || 8765) + '/index.html'); await p.waitForFunction('window.ready', null, { timeout: 180000 });
const res = await p.evaluate(([a, b]) => { const out = []; for (let f = a; f <= b; f++) { const bad = window.checkFrame(f); if (bad.length) out.push([f, bad]); } return out; }, [a, b]);
const groups = {}; for (const [f, bad] of res) for (const x of bad) { const k = x.split(' [')[0]; (groups[k] ||= []).push(f); }
for (const [k, fs] of Object.entries(groups)) console.log(k, fs.length, 'frames', fs[0] + '..' + fs[fs.length - 1], '| e.g.', res.find(([f]) => f === fs[0])[1].find((x) => x.startsWith(k)));
console.log(res.length ? `VIOLATIONS in ${res.length} frames` : 'CLEAN: all text props fully inside (40 px margin) or fully out, every frame');
await br.close();
