// Shared 2D overlay pieces: fonts, captions (auto-chunked from the script + aligned words), stamps, timestamps, callouts, tap rings.
import { clamp01, smooth, easeOut, backOut } from './kit.js';
export const W = 1080, H = 1920, PLUM = '#2a1630';
export const img = (src) => { const i = new Image(); i.src = src; return i; };
export const ICON = img('assets/icon.png');
export const fontsReady = Promise.all([
  new FontFace('Archivo', 'url(assets/ArchivoBlack-Regular.ttf)').load(),
  new FontFace('InterB', 'url(assets/Inter-Black.ttf)').load(),
  new FontFace('Manrope', 'url(assets/Manrope-Bold.ttf)', { weight: '700' }).load(),
  new FontFace('Manrope', 'url(assets/Manrope-SemiBold.ttf)', { weight: '600' }).load(),
  new Promise((r) => { if (ICON.complete) r(); else ICON.onload = r; }),
]).then((fs) => { fs.slice(0, 4).forEach((f) => document.fonts.add(f)); });
export const rr = (g, x, y, w, h, r) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };

// ---------------- captions ----------------
let CAP = [];
/** words: aligned tokens [{w,s,e}]; script: display text. Display words map onto aligned tokens by their [A-Za-z'] runs. */
export function setWords(words, script) {
  const disp = script.trim().split(/\s+/);
  const ws = []; let ti = 0;
  for (const d of disp) {
    const n = Math.max(1, (d.replace(/a\.m\.|p\.m\./gi, 'a m').match(/[A-Za-z']+/g) || []).length);
    const t0 = words[Math.min(ti, words.length - 1)], t1 = words[Math.min(ti + n - 1, words.length - 1)];
    ws.push({ w: d, s: Math.round(t0.s * 30), e: Math.round(t1.e * 30) }); ti += n;
  }
  CAP = []; let cur = [];
  const flush = () => { if (cur.length) CAP.push({ ws: cur, s: cur[0].s, e: cur[cur.length - 1].e }); cur = []; };
  for (const w of ws) {
    const len = cur.reduce((a, b) => a + b.w.length + 1, 0) + w.w.length;
    if (cur.length && (cur.length >= 3 || len > 17)) flush();
    cur.push(w);
    if (/[.,?!:;"]$/.test(w.w)) flush();
  }
  flush();
  for (let i = 0; i < CAP.length; i++) { const nx = CAP[i + 1]; CAP[i].hide = nx ? Math.min(nx.s, CAP[i].e + 12) : CAP[i].e + 15; }
  WORDS = ws;
}
export let WORDS = [];
/** frame of the k-th occurrence (0-based) of a display word (case/punct-insensitive) */
export const wordF = (txt, k = 0) => { const n = (s) => s.toLowerCase().replace(/[^a-z0-9']/g, ''); const hits = WORDS.filter((w) => n(w.w) === n(txt)); return hits[k]?.s ?? 0; };
export function captions(g, f, y = 1365) {
  if (globalThis.__noCaptions) return;
  const c = CAP.find((c) => f >= c.s - 1 && f < c.hide);
  if (!c) return;
  const pop = backOut((f - c.s + 1) / 5, 2.2), sc = 0.72 + 0.28 * pop;
  g.save(); g.translate(W / 2, y); g.scale(sc, sc);
  g.font = '86px Archivo'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.textAlign = 'left';
  const parts = c.ws.map((w) => w.w), widths = parts.map((p) => g.measureText(p).width), gap = 24;
  const tot = widths.reduce((a, b) => a + b, 0) + gap * (parts.length - 1);
  if (tot > 940) g.scale(940 / tot, 940 / tot);
  let x = -tot / 2;
  c.ws.forEach((w, i) => {
    const cur = f >= w.s && (i === c.ws.length - 1 || f < c.ws[i + 1].s);
    g.lineWidth = 18; g.strokeStyle = '#120b14'; g.strokeText(w.w, x, 0);
    g.fillStyle = cur ? '#ffd84a' : '#ffffff'; g.fillText(w.w, x, 0);
    x += widths[i] + gap;
  });
  g.restore();
}

// ---------------- timestamp chip (typewriter) ----------------
export function timestamp(g, f, stamps, y0 = 168) {
  const t = stamps.find(([a, b]) => f >= a && f <= b); if (!t) return;
  const [a, b, txt, ap] = t, L = f - a, out = clamp01((b - f) / 5);
  const n = Math.min(txt.length, Math.floor(L / 1.6) + 1), shown = txt.slice(0, n);
  g.save(); g.globalAlpha = out; g.textAlign = 'left';
  g.font = '78px Archivo'; const tw = g.measureText(txt).width; g.font = '40px Archivo'; const aw = ap ? g.measureText(ap).width + 16 : 0;
  const bw = tw + aw + 130, x0 = W / 2 - bw / 2;
  g.fillStyle = 'rgba(18,11,20,0.82)'; rr(g, x0, y0, bw, 112, 26); g.fill();
  const on = Math.floor(L / 10) % 2 === 0;
  g.fillStyle = on ? '#ff3b3b' : 'rgba(255,59,59,0.3)'; g.beginPath(); g.arc(x0 + 48, y0 + 56, 15, 0, 7); g.fill();
  g.textBaseline = 'middle'; g.fillStyle = '#ffffff'; g.font = '78px Archivo'; g.fillText(shown, x0 + 82, y0 + 60);
  if (ap && n >= txt.length) { g.font = '40px Archivo'; g.fillStyle = '#ffd84a'; g.fillText(ap, x0 + 82 + tw + 16, y0 + 72); }
  g.restore();
}

// ---------------- stamps / labels ----------------
export function sparkle(g, x, y, r, col = '#fff3b0') {
  const w = r * 0.24; g.beginPath(); g.moveTo(x, y - r); g.lineTo(x + w, y - w); g.lineTo(x + r, y); g.lineTo(x + w, y + w); g.lineTo(x, y + r); g.lineTo(x - w, y + w); g.lineTo(x - r, y); g.lineTo(x - w, y - w); g.closePath();
  g.fillStyle = col; g.fill(); g.lineWidth = Math.max(2, r * 0.12); g.strokeStyle = PLUM; g.stroke();
}
/** big slammed word: fill colour, plum outline, slight rotation; optional box */
export function stamp(g, f, f0, f1, x, y, text, { size = 130, fill = '#ffd84a', stroke = PLUM, rot = -0.08, box = null, lw = 20 } = {}) {
  const L = f - f0; if (L < 0 || f > f1) return;
  const k = backOut(L / 7, 2.4), sc = 1.7 - 0.7 * k, out = clamp01((f1 - f) / 5);
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(sc, sc); g.globalAlpha = clamp01(L / 3) * out;
  g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  if (box) { const w = g.measureText(text).width + 90; g.fillStyle = box; rr(g, -w / 2, -size * 0.72, w, size * 1.44, 28); g.fill(); g.lineWidth = 12; g.strokeStyle = stroke; g.stroke(); }
  g.lineWidth = lw; g.strokeStyle = stroke; g.strokeText(text, 0, 6); g.fillStyle = fill; g.fillText(text, 0, 6);
  g.restore();
}
/** callout tag anchored to a projected point (dot + leader line + pill), stays inside the frame */
export function callout(g, f, f0, f1, p, text, { dx = 0, dy = -170, col = '#ffffff', txt = '#1f2937', size = 54, accent = '#e8483f' } = {}) {
  const L = f - f0; if (L < 0 || f > f1) return;
  const k = backOut(L / 8, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle';
  const w = g.measureText(text).width + 60, h = size * 1.5;
  let bx = Math.max(w / 2 + 40, Math.min(W - w / 2 - 40, p.x + dx)), by = Math.max(320, Math.min(1180, p.y + dy));
  g.strokeStyle = PLUM; g.lineWidth = 7; g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(p.x + (bx - p.x) * k, p.y + (by + h / 2 * Math.sign(p.y - by) - p.y) * k); g.stroke();
  g.fillStyle = accent; g.beginPath(); g.arc(p.x, p.y, 13, 0, 7); g.fill(); g.lineWidth = 5; g.stroke();
  g.translate(bx, by); g.scale(k, k); g.rotate(-0.04);
  g.fillStyle = col; rr(g, -w / 2, -h / 2, w, h, h / 2); g.fill(); g.lineWidth = 8; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = txt; g.fillText(text, 0, 4);
  g.restore();
}
/** round-title card: "ROUND 1" style banner at top */
export function banner(g, f, f0, f1, text, { y = 330, fill = '#ffffff', bg = '#d64545', size = 96 } = {}) {
  const L = f - f0; if (L < 0 || f > f1) return;
  const k = easeOut(L / 8), out = clamp01((f1 - f) / 6);
  g.save(); g.globalAlpha = out; g.translate(W / 2 + (1 - k) * -W, y); g.rotate(-0.05);
  g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle';
  const w = g.measureText(text).width + 120;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.7, w, size * 1.4, 22); g.fill(); g.lineWidth = 12; g.strokeStyle = PLUM; g.stroke();
  g.lineWidth = 14; g.lineJoin = 'round'; g.strokeText(text, 0, 6); g.fillStyle = fill; g.fillText(text, 0, 6);
  g.restore();
}
/** tap = white dot that pops + an expanding white ring with a dark outline */
export function tapRing(g, x, y, age) {
  if (age < 0 || age > 14) return;
  const a = 1 - age / 14, r0 = 26 * backOut(Math.min(1, age / 4), 2) * (age < 8 ? 1 : 1 - (age - 8) / 6);
  g.save();
  if (r0 > 1) { g.fillStyle = 'rgba(255,255,255,0.9)'; g.beginPath(); g.arc(x, y, r0, 0, 7); g.fill(); g.lineWidth = 3; g.strokeStyle = 'rgba(30,30,40,0.55)'; g.stroke(); }
  const R = 30 + age * 6.5;
  g.lineWidth = 9; g.strokeStyle = `rgba(30,30,40,${0.55 * a})`; g.beginPath(); g.arc(x, y, R, 0, 7); g.stroke();
  g.lineWidth = 5; g.strokeStyle = `rgba(255,255,255,${a})`; g.stroke();
  g.restore();
}
export function note(g, x, y, a, col = '#e0457b') {
  g.save(); g.globalAlpha = clamp01(a * 1.5); g.fillStyle = col; g.strokeStyle = PLUM; g.lineWidth = 5;
  g.beginPath(); g.ellipse(x, y, 20, 15, -0.4, 0, 7); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(x + 18, y - 4); g.lineTo(x + 18, y - 70); g.lineTo(x + 46, y - 56); g.stroke(); g.restore();
}
/** comic action lines radiating around a point */
export function wiggle(g, f, x, y, r = 90, n = 6, col = '#ffffff') {
  g.save(); g.lineCap = 'round';
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + 0.3, j = 6 * Math.sin(f * 0.9 + i);
    g.lineWidth = 12; g.strokeStyle = PLUM; g.beginPath(); g.moveTo(x + (r + j) * Math.cos(a), y + (r + j) * Math.sin(a)); g.lineTo(x + (r + 36 + j) * Math.cos(a), y + (r + 36 + j) * Math.sin(a)); g.stroke();
    g.lineWidth = 6; g.strokeStyle = col; g.stroke();
  }
  g.restore();
}
