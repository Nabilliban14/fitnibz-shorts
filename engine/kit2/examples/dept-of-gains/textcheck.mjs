// Text-safety checker: every text prop is fully inside [40,1040]x[40,1880] (and in front of the camera) or fully outside;
// overlay boxes never overlap a visible text prop or a character's head box.
import { chromium } from 'playwright'; import fs from 'fs';
const [,, a, b] = process.argv;
const br = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const p = await br.newPage({ viewport: { width: 1080, height: 1920 } });
p.on('pageerror', (e) => console.log('ERR', e.message));
await p.goto('http://localhost:' + (process.env.PORT || 8765) + '/index.html'); await p.waitForFunction('window.ready', null, { timeout: 180000 });
const M = 40, W = 1080, H = 1920; const bad = []; let n = 0;
const ov = (r, s) => r.x0 < s.x1 && r.x1 > s.x0 && r.y0 < s.y1 && r.y1 > s.y0;
for (let f = +a; f <= +b; f++) {
  const r = await p.evaluate((f) => window.checkFrame(f), f); n++;
  const rects = [];
  for (const t of r.texts) {
    const xs = t.pts.map((q) => q[0]), ys = t.pts.map((q) => q[1]), behind = t.pts.some((q) => q[2] <= 0.05);
    const R = { x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys), y1: Math.max(...ys) };
    const out = behind && t.pts.every((q) => q[2] <= 0.05) || R.x1 < 0 || R.x0 > W || R.y1 < 0 || R.y0 > H;
    const inside = !behind && R.x0 >= M && R.x1 <= W - M && R.y0 >= M && R.y1 <= H - M;
    if (!out && !inside) bad.push(`f${f} s${r.shot} ${t.name} CUT x${R.x0.toFixed(0)}..${R.x1.toFixed(0)} y${R.y0.toFixed(0)}..${R.y1.toFixed(0)}`);
    if (!out) rects.push({ ...R, name: t.name });
  }
  for (const h of r.heads) { if (h.z <= 0) continue; const R = { x0: h.cx - h.hw, x1: h.cx + h.hw, y0: h.y0, y1: h.y1 };
    const out = R.x1 < 0 || R.x0 > W || R.y1 < 0 || R.y0 > H, inside = R.x0 >= M && R.x1 <= W - M && R.y0 >= M && R.y1 <= H - M;
    { const bx0 = h.cx - 1.35 * h.hw, bx1 = h.cx + 1.35 * h.hw; if (!(bx1 < 0 || bx0 > W) && (bx0 < M || bx1 > W - M) && !out) bad.push(`f${f} s${r.shot} body ${h.id} CUT x${bx0.toFixed(0)}..${bx1.toFixed(0)}`); }
    if (!out && !inside) bad.push(`f${f} s${r.shot} face ${h.id} CUT x${R.x0.toFixed(0)}..${R.x1.toFixed(0)} y${R.y0.toFixed(0)}..${R.y1.toFixed(0)}`); }
  for (const bx of r.boxes) {
    for (const t of rects) if (ov(bx, t)) bad.push(`f${f} s${r.shot} overlay ${bx.name} over text ${t.name}`);
    for (const h of r.heads) { const hr = { x0: h.cx - h.hw, x1: h.cx + h.hw, y0: h.y0, y1: h.y1 }; if (h.z > 0 && ov(bx, hr)) bad.push(`f${f} s${r.shot} overlay ${bx.name} over face ${h.id}`); }
  }
}
fs.writeFileSync('audit/textcheck.txt', bad.join('\n') + '\n');
console.log('frames', n, 'problems', bad.length); console.log(bad.slice(0, 40).join('\n'));
await br.close();
