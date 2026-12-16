import { clamp01, easeOut, backOut } from './kit.js';
import { W, PLUM, rr, fontsReady, setWords, captions, stamp } from './ui.js';
import { drawPhone } from './phone.js';
export { fontsReady, setWords };
const PHONE = { // Filters → Health: Bones, Tags → Attributes: Calcium → Fairlife chocolate milk → H-E-B dairy, back wall
  f0: 408, f1: 642, time: '10:26', sortBar: false,
  health: ['Heart', 'Diabetes', 'Bones', 'Gut', 'Sleep', 'Kidneys', 'Weight Loss'],
  attributes: ['Calcium', 'Vitamin D', 'Low Sodium', 'No Added Sugar', 'High Satiety'],
  steps: [{ f: 412, filters: true, tab: 'Health' }, { f: 432, sel: 'health:Bones' }, { f: 452, tab: 'Tags' }, { f: 484, sel: 'attr:Calcium' }, { f: 498, filters: false }, { f: 516, hi: 'Fairlife Choc Milk' }, { f: 540, sheet: true }, { f: 572, verdict: true }],
  taps: [{ f: 410, id: 'filters' }, { f: 430, id: 'health:Bones' }, { f: 450, id: 'tab:Tags' }, { f: 482, id: 'attr:Calcium' }, { f: 496, id: 'done' }, { f: 536, id: 'row:Fairlife Choc Milk' }],
  products: [
    { name: 'Cola', kind: 'cola', a: '140 cal', b: '0g protein', fails: ['health:Bones'] },
    { name: 'Fairlife Choc Milk', kind: 'tmoo', a: '140 cal', b: '13g protein' },
    { name: 'Cheddar Snack Cheese', kind: 'cheese', a: '110 cal', b: '7g protein' },
  ],
  detail: { name: 'Fairlife Chocolate Milk', kind: 'tmoo', sub: '140 cal · 13g protein', extra: 'Lactose free · high calcium', verdict: 'Meets every filter',
    store: { name: 'Lamar & Rundberg H-E-B', addr: '9414 N Lamar Blvd', aisle: 'Dairy, back wall · A12', dist: '1.8 mi', price: '$5.32', hiF: 612 } },
};
/** generic group-chat card (not any real messaging app): header + up to 3 latest bubbles */
function thread(g, f, f0, f1, title, sub, msgs, { alarm = -1 } = {}) {
  if (f < f0 || f > f1) return; const k = easeOut((f - f0) / 8), out = clamp01((f1 - f) / 6);
  const shown = msgs.filter((m) => f >= m.f).slice(-3);
  g.save(); g.globalAlpha = out; g.translate(0, (1 - k) * -300);
  const x = 80, w = W - 160, y = 200; g.font = '600 34px Manrope';
  const hs = shown.map((m) => 34 + (m.me ? 0 : 34) + 52);
  const h = 120 + hs.reduce((a, b) => a + b + 14, 0) + 10;
  g.shadowColor = 'rgba(0,0,0,0.35)'; g.shadowBlur = 30; g.fillStyle = '#ffffff'; rr(g, x, y, w, h, 36); g.fill(); g.shadowBlur = 0; g.lineWidth = 6; g.strokeStyle = PLUM; g.stroke();
  const al = alarm > 0 && f >= alarm ? clamp01((f - alarm) / 6) : 0;
  g.fillStyle = al ? `rgba(232,72,63,${0.15 + 0.85 * al})` : '#f3f4f6'; rr(g, x + 6, y + 6, w - 12, 100, 30); g.fill();
  g.fillStyle = al ? '#ffffff' : '#111827'; g.font = '800 40px Manrope'; g.textBaseline = 'middle'; g.textAlign = 'left'; g.fillText(title, x + 112, y + 42);
  g.fillStyle = al ? 'rgba(255,255,255,0.9)' : '#6b7280'; g.font = '600 26px Manrope'; g.fillText(sub, x + 112, y + 80);
  g.fillStyle = al ? '#ffffff' : '#2a9d8f'; g.beginPath(); g.arc(x + 62, y + 56, 34, 0, 7); g.fill(); g.fillStyle = al ? '#e8483f' : '#ffffff'; g.font = '800 34px Manrope'; g.textAlign = 'center'; g.fillText(title[0], x + 62, y + 58); g.textAlign = 'left';
  let yy = y + 122;
  shown.forEach((m, i) => { const a = easeOut((f - m.f) / 6); g.save(); g.globalAlpha = out * a; g.translate((1 - a) * (m.me ? 40 : -40), 0);
    g.font = '600 36px Manrope'; const tw = g.measureText(m.text).width + 48, bh = 34 + 52 + (m.me ? 0 : 34);
    const bx = m.me ? x + w - 24 - tw : x + 24; g.fillStyle = m.me ? '#2a9d8f' : '#eef0f3'; rr(g, bx, yy, Math.max(tw, m.me ? 0 : 200), bh, 28); g.fill();
    if (!m.me) { g.fillStyle = m.col || '#b8467a'; g.font = '800 26px Manrope'; g.fillText(m.who, bx + 24, yy + 30); }
    g.fillStyle = m.me ? '#ffffff' : '#111827'; g.font = '600 36px Manrope'; g.fillText(m.text, bx + 24, yy + (m.me ? 44 : 74)); g.restore(); yy += bh + 14; });
  g.restore();
}
const PICKLE = [
  { f: 40, who: 'Gus', text: 'Rule #1: no talking about bones.', col: '#c98a2a' },
  { f: 199, who: 'Dolores', text: 'my doctor said calcium', col: '#d6457a' },
  { f: 277, who: 'Gus', text: 'mine said vitamin D', col: '#c98a2a' },
];
const CHOIR = [
  { f: 670, me: true, text: 'Fairlife choc milk · H-E-B dairy A12' },
  { f: 784, who: 'Marlene (Alto)', text: 'which H-E-B??', col: '#4f6fd6' },
  { f: 800, who: 'Pastor Ray', text: 'bringing some Sunday', col: '#2a9d8f' },
  { f: 814, who: 'Bea (Soprano)', text: 'me too!!', col: '#d6457a' },
];
function chip(g, f, f0, f1, text, bg, y = 330, size = 78) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 7, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(W / 2, y); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.77, w, size * 1.54, size * 0.77); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) thread(g, f, 30, 150, 'Tuesday Pickleball', '6 members', PICKLE);
  if (st.shot === 2 || st.shot === 3) thread(g, f, st.shot === 2 ? 151 : 246, st.shot === 2 ? 245 : 322, 'Tuesday Pickleball', '6 members', PICKLE);
  if (st.shot === 4) chip(g, f, 330, 405, 'HANK, 74', '#2a9d8f', 330, 96);
  if (st.shot === 5) drawPhone(g, f, PHONE);
  if (st.shot >= 6) thread(g, f, 656, 835, 'Sunday Choir', '38 members', CHOIR, { alarm: 730 });
  if (st.shot === 7) stamp(g, f, 732, 768, W / 2, 610, 'WRONG CHAT', { size: 110, fill: '#ffffff', box: '#e8483f' });
  captions(g, f);
}
