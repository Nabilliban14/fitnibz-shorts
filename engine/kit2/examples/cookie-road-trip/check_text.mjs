// node tools/check_text.mjs [a-b] : every text prop/sign/overlay fully inside [40,1040]x[40,1880] or fully out, never behind a nearer character.
import { chromium } from 'playwright';
const [a, b] = (process.argv[2] || '0-1063').split('-').map(Number);
const br = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const p = await br.newPage({ viewport: { width: 1080, height: 1920 } });
p.on('pageerror', (e) => console.log('ERR', e.message));
await p.goto('http://localhost:' + (process.env.PORT || 8783) + '/index.html'); await p.waitForFunction('window.ready', null, { timeout: 180000 });
const issues = await p.evaluate(([a, b]) => { const all = []; for (let f = a; f <= b; f++) all.push(...window.checkFrame(f)); return all; }, [a, b]);
const groups = new Map();
for (const it of issues) { const k = it.name + ' | ' + it.issue; if (!groups.has(k)) groups.set(k, []); groups.get(k).push(it); }
for (const [k, list] of groups) { const fs = list.map((x) => x.f); console.log(`${k}: ${list.length} frames (${fs[0]}–${fs[fs.length - 1]}) e.g. f${list[0].f} r=${JSON.stringify(list[0].r)}${list[0].p ? ' person=' + JSON.stringify(list[0].p) : ''}`); }
console.log(issues.length ? `FAIL: ${issues.length} issues` : `CLEAN: frames ${a}-${b}, 0 issues`);
await br.close();
