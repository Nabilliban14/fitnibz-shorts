import { clamp01, backOut, easeOut, smooth } from './kit.js';
import { W, H, PLUM, rr, fontsReady as uiFonts, setWords, captions } from './ui.js';
import { drawPhone } from './phone.js';
export { setWords };
export const fontsReady = uiFonts;
const PH_OFF = document.createElement('canvas'); PH_OFF.width = W; PH_OFF.height = H; // whole phone composited with one alpha
// Filters → Health → Diabetes → search "cookies" → Voortman Zero Sugar Oatmeal (80 cal, 0 g sugar, 1 g protein per serving) → "A good fit for you".
// Other rows (product DB): Quest Frosted Cookies Chocolate Cake (90 cal, 0 g sugar), Murray Sugar Free Shortbread (130 cal, 0 g sugar),
// Chobani Zero Sugar Greek Yogurt (60 cal, 0 g sugar; drops out when "cookies" is searched).
const VOORT = 'Voortman Zero Sugar Oatmeal', QUEST = 'Quest Frosted Cookie', MUR = 'Murray Sugar Free Shortbread', CHO = 'Chobani Zero Sugar Yogurt';
export const PHONE = {
  f0: 505, f1: 716, time: '4:52', sortBar: false, nav: true, navActive: 'Search',
  health: ['Heart', 'Cholesterol', 'Blood Pressure', 'Triglycerides', 'Diabetes', 'Prediabetes', 'PCOS', 'Weight Loss', 'Gut'],
  search: { a: 584, b: 598, text: 'cookies' },
  steps: [{ f: 520, filters: true, tab: 'Macros' }, { f: 541, tab: 'Health' }, { f: 558, sel: 'health:Diabetes' }, { f: 575, filters: false },
    { f: 600, sel: 'q:cookies' }, { f: 614, hi: VOORT }, { f: 632, sheet: true }, { f: 648, verdict: true }],
  taps: [{ f: 518, id: 'filters' }, { f: 539, id: 'tab:Health' }, { f: 556, id: 'health:Diabetes' }, { f: 573, id: 'done' }, { f: 581, id: 'search' }, { f: 628, id: 'row:' + VOORT }],
  products: [
    { name: CHO, kind: 'yogurt', a: '60 cal', b: '0g sugar', fails: ['q:cookies'] },
    { name: VOORT, kind: 'voort', a: '80 cal', b: '0g sugar', from: 600 },
    { name: QUEST, kind: 'qfcookie', a: '90 cal', b: '0g sugar', from: 603 },
    { name: MUR, kind: 'murray', a: '130 cal', b: '0g sugar', from: 606 },
  ],
  detail: { name: VOORT, kind: 'voort', sub: '80 cal · 0g sugar · 1g protein', extra: 'Oatmeal cookies, per serving', verdict: 'A good fit for you' },
};
function chip(g, f, f0, f1, text, bg, y = 330, size = 64, rot = 0, cx = W / 2) { if (f < f0 || f > f1) return; const k = Math.min(1.04, backOut((f - f0) / 7, 1.4)), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(cx, y); g.rotate(rot); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.8, w, size * 1.6, size * 0.8); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
/** movie-style subtitle bar (speaker tag optional) */
function subtitle(g, f, f0, f1, text, tag = null, tf = f0) { if (f < f0 || f > f1) return; const a = clamp01((f - f0) / 3) * clamp01((f1 - f) / 4), y = 1400;
  g.save(); g.globalAlpha = a; g.textAlign = 'center'; g.textBaseline = 'middle';
  if (tag) { g.font = '40px Archivo'; const tw = g.measureText(tag).width + 44; g.fillStyle = '#ffd84a'; rr(g, W / 2 - tw / 2, y - 132, tw, 60, 12); g.fill(); g.lineWidth = 5; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = PLUM; g.fillText(tag, W / 2, y - 100); }
  if (f >= tf) { g.font = 'italic 700 64px Manrope'; const t = '“' + text + '”', w = Math.min(960, g.measureText(t).width + 70);
    g.fillStyle = 'rgba(10,10,14,0.82)'; rr(g, W / 2 - w / 2, y - 50, w, 100, 14); g.fill();
    g.fillStyle = '#ffffff'; g.fillText(t, W / 2, y + 2); }
  g.restore(); }
/** TRANSLATION card: bold yellow, header snaps in at f0, the truth at f1 */
function translation(g, f, f0, f1, f2, line) { if (f < f0 || f > f2) return; const k = Math.min(1.03, backOut((f - f0) / 6, 1.6)), out = clamp01((f2 - f) / 5), y = 360;
  g.save(); g.globalAlpha = out; g.translate(W / 2, y); g.rotate(-0.025); g.scale(k, k); g.textAlign = 'center'; g.textBaseline = 'middle';
  const on = f >= f1; g.font = '78px Archivo'; const fs = Math.min(78, Math.floor(78 * 780 / g.measureText(line).width)); g.font = fs + 'px Archivo'; const lw = on ? g.measureText(line).width : 0, w = Math.max(560, Math.min(940, lw + 100)), h = on ? 210 : 110;
  g.fillStyle = '#ffd84a'; rr(g, -w / 2, -95, w, h, 26); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = PLUM; g.font = '46px Archivo'; g.fillText('TRANSLATION:', 0, -40);
  if (on) { const s = Math.min(1.05, backOut((f - f1) / 6, 1.8)); g.save(); g.translate(0, 52); g.scale(s, s); g.font = fs + 'px Archivo'; g.fillStyle = '#d63a3a'; g.fillText(line, 0, 4); g.restore(); }
  g.restore(); }
const SUP = [[149, 473], [816, 1004]];  // captions are carried by the subtitle bar / translation card here
export const TRANS = [[206, 238, 272, 'Half the pie.'], [322, 350, 390, 'The whole tin.'], [434, 434, 470, 'She did not.'], [924, 950, 1004, "He's keeping the box."]];
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) chip(g, f, 36, 140, 'TYPE 2 DIABETES', '#d63a3a', 330, 60, -0.02);
  subtitle(g, f, 151, 204, 'Take just a little pie.', 'MOM');
  subtitle(g, f, 276, 320, 'Just one cookie.', 'MOM');
  subtitle(g, f, 394, 432, 'I made them light.', 'MOM');
  subtitle(g, f, 816, 866, 'Just a little?', 'MOM', 838);
  subtitle(g, f, 871, 922, 'Just a little.', 'RAY', 894);
  for (const [a, b, c, l] of TRANS) translation(g, f, a, b, c, l);
  if (st.shot === 6) chip(g, f, 744, 812, 'NEXT SUNDAY', '#2a9d8f', 330, 60, 0.02);
  if (st.shot === 5 && f >= PHONE.f0 && f <= PHONE.f1 + 12) {
    const up = easeOut((f - PHONE.f0) / 12), down = smooth((f - PHONE.f1) / 10), k = 0.94 + 0.06 * up - 0.06 * down;
    const o = PH_OFF.getContext('2d'); o.setTransform(1, 0, 0, 1, 0, 0); o.clearRect(0, 0, W, H); o.globalAlpha = 1;
    o.save(); o.translate(-112 + 240 * (1 - k), 64 + 440 * (1 - k)); o.scale(0.72 * k, 0.72 * k);
    o.translate(0, -((1 - up) * 1500 + down * 1800)); drawPhone(o, f, PHONE); o.restore();
    g.save(); g.globalAlpha = clamp01(up * (1 - down)); g.drawImage(PH_OFF, 0, 0); g.restore(); }
  if (!SUP.some(([a, b]) => f >= a && f <= b)) captions(g, f);
}
