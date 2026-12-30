import { chromium } from 'playwright';
const [,, a, b] = process.argv;
const br = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const p = await br.newPage({ viewport: { width: 1080, height: 1920 } }); p.on('pageerror', (e) => console.log('ERR', e.message));
await p.goto('http://localhost:' + (process.env.PORT || 8764) + '/index.html'); await p.waitForFunction('window.ready', null, { timeout: 180000 });
const r = await p.evaluate(([a, b]) => { const o = {}; for (let f = a; f <= b; f++) { const x = globalThis.headOverlaps(f); for (const k of x) (o[k] ??= []).push(f); } return o; }, [Number(a), Number(b)]);
for (const [k, v] of Object.entries(r)) console.log(k, v.length, v[0] + '..' + v[v.length - 1]); await br.close();
