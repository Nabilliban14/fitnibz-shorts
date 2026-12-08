// Fitnibz phone UI as a 2D overlay. Driven by a config of timed steps; taps are rings at the real button positions.
import { clamp01, smooth, easeOut, backOut } from './kit.js';
import { W, PLUM, ICON, rr, tapRing } from './ui.js';

const ORANGE = '#ea580c', INKT = '#111827', GREY = '#6b7280';
const POS = {};
// ---------------- product icons ----------------
const ICONS = {
  olipop: ['can', '#3fb3a3', '#f6e7c8'], poppi: ['can', '#f06ea9', '#ffd24a'], sprite: ['can', '#56a85e', '#ffffff'], cola: ['can', '#d63a3a', '#ffffff'],
  mwbar: ['bar', '#20243a', '#4f8fd6'], bbar: ['bar', '#f4ecd8', '#c0392b'], qbar: ['bar', '#3b3f52', '#f2c14e'], kitkat: ['bar', '#d63a3a', '#ffffff'],
  ahoy: ['bag', '#2f6fb3', '#d9a05a'], oreo: ['bag', '#2f3f8f', '#ffffff'], qcookie: ['box', '#3b3f52', '#d9a05a'], llcookie: ['box', '#f2a02c', '#7a3b1f'],
  nesq: ['bottle', '#ffd24a', '#7a4a2f'], fshake: ['bottle', '#ffffff', '#2f6fb3'], tmoo: ['bottle', '#f4f1ea', '#7a4a2f'], mmilk: ['bottle', '#2a1630', '#e8483f'],
  krisp: ['box', '#4f8fd6', '#ffd24a'], pgran: ['bag', '#2a1630', '#e9c46a'], pegran: ['bag', '#f4ecd8', '#56a85e'], nvgran: ['bag', '#56a85e', '#e9c46a'],
  jerky: ['pouch', '#8a4a2a', '#f2c14e'], chips: ['bag', '#f2a02c', '#e8483f'], candy: ['bar', '#7a3b1f', '#e8483f'], cracker: ['box', '#f08a2c', '#ffd24a'],
  gummy: ['bag', '#f06ea9', '#ffd24a'], yogurt: ['cup', '#ffffff', '#5fb3a6'], cottage: ['tub', '#ffffff', '#4f8fd6'], tuna: ['pouch', '#9fb4c7', '#2f6fb3'],
  edamame: ['pod'], pb: ['jar', '#c98a4a', '#e8483f'], trail: ['bag', '#c9a36a', '#7a4a2f'], granola: ['box', '#e9c46a', '#7a4a2f'], bagel: ['bagel'],
  chickpea: ['bag', '#f2c14e', '#d17a22'], pretzel: ['bag', '#d9a05a', '#2a9d8f'], water: ['can', '#8fd0f2', '#2f6fb3'], sauce: ['jar', '#d64545', '#2a9d8f'],
  sauce2: ['jar', '#d64545', '#e9c46a'], juice: ['bottle', '#f7a23a', '#e8483f'], gbar: ['bar', '#e9c46a', '#c0392b'], ricecake: ['disc', '#f3e3c3', '#d9b98a'],
  salad: ['bowl'], pbar: ['bar', '#3b3f52', '#2a9d8f'], soda: ['can', '#d64545', '#ffffff'], oats: ['box', '#c9a36a', '#2a9d8f'], milk: ['bottle', '#ffffff', '#4f8fd6'],
  tofu: ['box', '#ffffff', '#56a85e'], lentil: ['box', '#e8833a', '#56a85e'], cheese: ['box', '#f7d36a', '#f08a2c'], eggs: ['box', '#f3e3c3', '#7a4a2f'], nuts: ['jar', '#d9a05a', '#7a4a2f'],
  soup: ['can', '#f4f1ea', '#2a9d8f'], soup2: ['can', '#f4f1ea', '#d64545'], salmon: ['pouch', '#f2a07a', '#2f6fb3'], pretzel2: ['bag', '#d9a05a', '#d64545'],
  banana: ['bag', '#ffd84a', '#7a5532'], avocado: ['jar', '#56a85e', '#3f8f4f'], scheese: ['pouch', '#ffffff', '#f2c14e'], bread: ['box', '#e9c46a', '#c98a4a'], pasta: ['box', '#f2c14e', '#2f6fb3'],
  pudding: ['cup', '#ffffff', '#7a4a2f'], cake: ['box', '#f8bbd0', '#ffffff'], dates: ['box', '#7a3b1f', '#f2c14e'], baklava: ['box', '#7cc36a', '#d9a05a'], mallow: ['bag', '#ffffff', '#f06ea9'],
  kombucha: ['bottle', '#f2a02c', '#56a85e'], cookie: ['box', '#c98a4a', '#7a3b1f'], soda2: ['can', '#4f8fd6', '#ffffff'],
  cereal: ['box', '#4f8fd6', '#ffd24a'], cerealz: ['box', '#ffffff', '#e8483f'], cereal2: ['box', '#f2c14e', '#7a3b1f'], cereal3: ['box', '#7a3b1f', '#f2c14e'], noodle: ['cup', '#ffffff', '#e8483f'], noodle2: ['cup', '#f2c14e', '#e8483f'], soupc: ['can', '#ffffff', '#e8483f'], soupc2: ['can', '#e8483f', '#ffffff'], qchips: ['bag', '#c39be0', '#2a1630'], pchips: ['bag', '#4f8fd6', '#f2c14e'], pint: ['tub', '#6b3e22', '#f4f1ea'], pintq: ['tub', '#ffffff', '#4f8fd6'], pint2: ['tub', '#f8bbd0', '#ffffff'], pint3: ['tub', '#ffffff', '#e8483f'], nug: ['box', '#f2a02c', '#4f8fd6'], nugh: ['box', '#2a9d8f', '#ffffff'], nugb: ['box', '#e8483f', '#ffd24a'], nugc: ['box', '#c98a4a', '#2a9d8f'], kefir: ['bottle', '#ffffff', '#c39be0'], kimchi: ['jar', '#e8483f', '#56a85e'], sardine: ['can', '#9fb4c7', '#e8483f'],
};
export function productIcon(g, kind, x, y, s = 1) {
  const [shape, c1, c2] = ICONS[kind] || ['box', '#cccccc', '#999999'];
  g.save(); g.translate(x, y); g.scale(s, s); g.lineWidth = 4; g.strokeStyle = PLUM; g.lineJoin = 'round';
  const band = (y0, h) => { g.fillStyle = c2; g.fillRect(-30, y0, 60, h); };
  if (shape === 'bag') { g.fillStyle = c1; g.beginPath(); g.moveTo(-30, -34); g.lineTo(30, -34); g.lineTo(34, 34); g.lineTo(-34, 34); g.closePath(); g.fill(); g.save(); g.clip(); band(-8, 16); g.restore(); g.stroke(); g.fillStyle = '#fff'; g.beginPath(); g.ellipse(0, 18, 12, 8, 0, 0, 7); g.fill(); }
  else if (shape === 'pouch') { g.fillStyle = c1; rr(g, -26, -36, 52, 72, 10); g.fill(); g.save(); g.clip(); band(-10, 14); g.restore(); g.stroke(); }
  else if (shape === 'bar') { g.rotate(-0.35); g.fillStyle = c1; rr(g, -38, -15, 76, 30, 6); g.fill(); g.save(); g.clip(); g.fillStyle = c2; g.fillRect(-12, -15, 24, 30); g.restore(); g.stroke(); }
  else if (shape === 'box') { g.fillStyle = c1; rr(g, -28, -34, 56, 68, 6); g.fill(); g.save(); g.clip(); band(-4, 20); g.restore(); g.stroke(); }
  else if (shape === 'cup') { g.fillStyle = c1; g.beginPath(); g.moveTo(-28, -30); g.lineTo(28, -30); g.lineTo(22, 32); g.lineTo(-22, 32); g.closePath(); g.fill(); g.save(); g.clip(); band(-8, 18); g.restore(); g.stroke(); }
  else if (shape === 'tub') { g.fillStyle = c1; rr(g, -32, -24, 64, 50, 12); g.fill(); g.save(); g.clip(); band(-4, 14); g.restore(); g.stroke(); g.fillStyle = c2; rr(g, -34, -30, 68, 10, 4); g.fill(); g.stroke(); }
  else if (shape === 'jar') { g.fillStyle = c1; rr(g, -26, -22, 52, 56, 12); g.fill(); g.stroke(); g.fillStyle = c2; rr(g, -22, -34, 44, 14, 4); g.fill(); g.stroke(); g.fillStyle = '#fff'; rr(g, -18, -6, 36, 22, 4); g.fill(); }
  else if (shape === 'can') { g.fillStyle = c1; rr(g, -20, -34, 40, 68, 8); g.fill(); g.save(); g.clip(); g.fillStyle = c2; g.fillRect(-20, -6, 40, 14); g.restore(); g.stroke(); }
  else if (shape === 'bottle') { g.fillStyle = c1; g.beginPath(); g.moveTo(-10, -36); g.lineTo(10, -36); g.lineTo(10, -22); g.lineTo(20, -10); g.lineTo(20, 34); g.lineTo(-20, 34); g.lineTo(-20, -10); g.lineTo(-10, -22); g.closePath(); g.fill(); g.save(); g.clip(); g.fillStyle = c2; g.fillRect(-20, 0, 40, 16); g.restore(); g.stroke(); }
  else if (shape === 'disc') { g.fillStyle = c1; g.beginPath(); g.ellipse(0, 0, 34, 26, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = c2; for (let i = 0; i < 7; i++) { g.beginPath(); g.arc(-18 + (i % 4) * 12, -8 + Math.floor(i / 4) * 14, 3, 0, 7); g.fill(); } }
  else if (shape === 'pod') { g.fillStyle = '#7cc36a'; g.beginPath(); g.ellipse(0, 0, 38, 18, -0.4, 0, 7); g.fill(); g.stroke(); for (const k of [-18, 0, 18]) { g.beginPath(); g.arc(k * 0.92, -k * 0.4, 9, 0, 7); g.fillStyle = '#a5dc8f'; g.fill(); } }
  else if (shape === 'bagel') { g.fillStyle = '#d9a05a'; g.beginPath(); g.ellipse(0, 0, 34, 28, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#fff'; g.beginPath(); g.ellipse(0, 0, 10, 7, 0, 0, 7); g.fill(); g.stroke(); }
  else if (shape === 'bowl') { for (const [a, b, c] of [[-14, -10, '#56a85e'], [6, -16, '#7cc36a'], [18, -8, '#3f8f4f'], [-2, -6, '#e8483f']]) { g.fillStyle = c; g.beginPath(); g.arc(a, b, 12, 0, 7); g.fill(); } g.fillStyle = '#fff'; g.beginPath(); g.moveTo(-34, -4); g.lineTo(34, -4); g.lineTo(20, 24); g.lineTo(-20, 24); g.closePath(); g.fill(); g.stroke(); }
  g.restore();
}

// ---------------- state from steps ----------------
function stateAt(P, f) {
  const s = { filters: false, filtersF: -99, tab: 'Macros', tabF: -99, sel: {}, sort: null, sortF: -99, hi: null, sheet: null, sheetF: -99, verdictF: -99 };
  for (const st of P.steps) {
    if (st.f > f) break;
    if ('filters' in st) { s.filters = st.filters; s.filtersF = st.f; }
    if (st.tab) { s.tab = st.tab; s.tabF = st.f; }
    if (st.sel) s.sel[st.sel] = st.f;
    if (st.sort) { s.sort = st.sort; s.sortF = st.f; }
    if ('hi' in st) s.hi = st.hi;
    if ('sheet' in st) { s.sheet = st.sheet; s.sheetF = st.f; }
    if (st.verdict) s.verdictF = st.f;
  }
  return s;
}
const pill = (g, id, x, y, w, h, label, on, size = 24) => {
  g.fillStyle = on ? ORANGE : '#ffedd5'; rr(g, x, y, w, h, h / 2); g.fill();
  g.fillStyle = on ? '#ffffff' : '#c2410c'; g.font = `600 ${size}px Manrope`; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(label, x + w / 2, y + h / 2 + 1); g.textAlign = 'left';
  POS[id] = [x + w / 2, y + h / 2];
};
function chipFlow(g, x, y, w, labels, sel, f, prefix) {
  g.font = '600 25px Manrope'; const h = 56, gap = 12; let cx = x, cy = y;
  for (const l of labels) {
    const cw = g.measureText(l).width + 46;
    if (cx + cw > x + w) { cx = x; cy += h + gap; }
    const on = sel[prefix + l] !== undefined && f >= sel[prefix + l];
    g.fillStyle = on ? ORANGE : '#f3f4f6'; rr(g, cx, cy, cw, h, h / 2); g.fill();
    if (!on) { g.lineWidth = 2; g.strokeStyle = '#e5e7eb'; g.stroke(); }
    g.fillStyle = on ? '#ffffff' : '#374151'; g.font = '600 25px Manrope'; g.textBaseline = 'middle'; g.fillText(l, cx + 23, cy + h / 2 + 1);
    POS[prefix + l] = [cx + cw / 2, cy + h / 2];
    cx += cw + gap;
  }
  return cy + h;
}

/** P: { f0, f1, y=250, time, steps, taps:[{f,id}], products, sortBar(bool), detail:{name,kind,sub,extra,verdict}, dietary, attributes, health, macroRows, chipsLabel(sel)->[] } */
export function drawPhone(g, f, P) {
  if (f < P.f0 || f > P.f1 + 12) return;
  const up = easeOut((f - P.f0) / 12), down = smooth((f - P.f1) / 10);
  const pw = 640, ph = 1080, px = W / 2 - pw / 2, py = (P.y ?? 250) + (1 - up) * 1500 + down * 1800;
  const S = stateAt(P, f);
  g.save();
  g.shadowColor = 'rgba(0,0,0,0.45)'; g.shadowBlur = 50; g.fillStyle = '#16171c'; rr(g, px, py, pw, ph, 78); g.fill(); g.shadowBlur = 0;
  const sx = px + 20, sy = py + 20, sw = pw - 40, sh = ph - 40;
  g.save(); rr(g, sx, sy, sw, sh, 60); g.clip();
  g.fillStyle = '#fffaf5'; g.fillRect(sx, sy, sw, sh);
  g.fillStyle = '#1f2937'; g.font = '600 26px Manrope'; g.textBaseline = 'middle'; g.textAlign = 'left'; g.fillText(P.time ?? '9:41', sx + 50, sy + 40);
  g.lineWidth = 2.5; g.strokeStyle = '#1f2937'; rr(g, sx + sw - 96, sy + 29, 42, 22, 6); g.stroke(); g.fillRect(sx + sw - 52, sy + 36, 4, 8); rr(g, sx + sw - 92, sy + 33, 28, 14, 3); g.fill();
  g.fillStyle = '#16171c'; rr(g, sx + sw / 2 - 70, sy + 22, 140, 36, 18); g.fill();
  g.drawImage(ICON, sx + 34, sy + 80, 70, 70);
  g.fillStyle = '#1f2937'; g.font = '700 40px Manrope'; g.fillText('Fitnibz', sx + 118, sy + 117);
  // filter button (top right)
  g.fillStyle = '#fff7ed'; rr(g, sx + sw - 150, sy + 88, 120, 56, 28); g.fill(); g.lineWidth = 3; g.strokeStyle = '#fed7aa'; g.stroke();
  g.fillStyle = '#c2410c'; g.font = '600 24px Manrope'; g.textAlign = 'center'; g.fillText('Filters', sx + sw - 90, sy + 117); g.textAlign = 'left';
  POS.filters = [sx + sw - 90, sy + 116];
  // active filter chips
  let y = sy + 172;
  const act = Object.entries(S.sel).filter(([, t]) => f >= t).map(([k]) => k.split(':')[1]);
  if (act.length) {
    g.font = '600 22px Manrope'; let cx = sx + 26;
    for (const l of act) { const cw = g.measureText(l).width + 60; g.fillStyle = '#ffedd5'; rr(g, cx, y, cw, 44, 22); g.fill(); g.fillStyle = '#9a3412'; g.fillText(l, cx + 18, y + 23); g.fillText('×', cx + cw - 30, y + 22); cx += cw + 10; }
    y += 62;
  }
  if (P.sortBar !== false) {
    const bx = sx + 26, bw = sw - 52;
    g.fillStyle = '#fff7ed'; rr(g, bx, y, bw, 140, 22); g.fill(); g.lineWidth = 4; g.strokeStyle = '#fed7aa'; g.stroke();
    g.fillStyle = '#7c2d12'; g.font = '600 30px Manrope'; g.fillText('Sort by:', bx + 24, y + 38);
    const pills = ['Calories', 'Protein', 'Carbs', 'Fat', 'Price'], gp = 10, pwid = (bw - 40 - gp * 4) / 5;
    pills.forEach((p, i) => pill(g, 'sort:' + p, bx + 20 + i * (pwid + gp), y + 70, pwid, 50, p, S.sort === p, 21));
    y += 160;
  }
  // product rows: sort interpolation + filtered rows collapse
  const prods = P.products, key = { Calories: 'cal', Protein: 'protein', Carbs: 'carbs', Fat: 'fat', Price: 'price' }[S.sort];
  const order1 = key ? [...prods].sort((a, b) => (S.sort === 'Price' || S.sort === 'Carbs' ? a[key] - b[key] : b[key] - a[key])) : prods;
  const k = key ? smooth((f - S.sortF - 2) / 12) : 0;
  const wgt = (p) => { let w = 1; for (const id of p.fails || []) if (S.sel[id] !== undefined) w = Math.min(w, 1 - smooth((f - S.sel[id] - 2) / 10)); return w; };
  const yIn = (order, p) => { let acc = 0; for (const q of order) { if (q === p) return acc; acc += wgt(q); } return acc; };
  const RH = 124;
  for (const p of prods) {
    const w = wgt(p); if (w <= 0.01) continue;
    const i = yIn(prods, p) + (yIn(order1, p) - yIn(prods, p)) * k, cy = y + i * RH, cx = sx + 26;
    if (cy > sy + sh) continue;
    g.save(); g.globalAlpha = w; g.translate(cx + (sw - 52) / 2, cy + 56); g.scale(1, Math.max(0.05, w)); g.translate(-(cx + (sw - 52) / 2), -(cy + 56));
    const hi = S.hi === p.name;
    g.fillStyle = hi ? '#fff7ed' : '#ffffff'; rr(g, cx, cy, sw - 52, 112, 20); g.fill(); g.lineWidth = hi ? 5 : 3; g.strokeStyle = hi ? ORANGE : '#e5e7eb'; g.stroke();
    productIcon(g, p.kind, cx + 62, cy + 56);
    g.fillStyle = INKT; g.font = '700 27px Manrope'; g.fillText(p.name, cx + 120, cy + 40);
    g.fillStyle = ORANGE; g.font = '700 24px Manrope'; g.fillText(p.a, cx + 120, cy + 80);
    if (p.b) { g.fillStyle = GREY; g.font = '600 24px Manrope'; g.fillText('· ' + p.b, cx + 120 + g.measureText(p.a).width + 14, cy + 80); }
    g.restore();
    POS['row:' + p.name] = [cx + (sw - 52) / 2, cy + 56];
  }
  // filters sheet
  const open = S.filters ? easeOut((f - S.filtersF) / 10) : 1 - smooth((f - S.filtersF) / 10);
  if (open > 0.001) {
    g.fillStyle = `rgba(0,0,0,${0.3 * open})`; g.fillRect(sx, sy, sw, sh);
    const top = sy + 70 + (1 - open) * sh, X = sx + 24, Wd = sw - 48;
    g.fillStyle = '#ffffff'; rr(g, sx, top, sw, sh + 60, 44); g.fill();
    g.fillStyle = '#d1d5db'; rr(g, sx + sw / 2 - 40, top + 16, 80, 10, 5); g.fill();
    g.fillStyle = INKT; g.font = '700 38px Manrope'; g.textBaseline = 'middle'; g.fillText('Filters', X, top + 70);
    g.fillStyle = ORANGE; g.font = '700 28px Manrope'; g.textAlign = 'right'; g.fillText('Done', X + Wd, top + 70); g.textAlign = 'left'; POS.done = [X + Wd - 34, top + 70];
    // tabs
    const ty = top + 120, tw = (Wd - 12) / 3;
    g.fillStyle = '#f3f4f6'; rr(g, X, ty, Wd, 66, 33); g.fill();
    ['Macros', 'Tags', 'Health'].forEach((t, i) => {
      const x = X + 6 + i * tw; if (S.tab === t) { g.fillStyle = '#ffffff'; rr(g, x, ty + 6, tw, 54, 27); g.fill(); g.lineWidth = 2; g.strokeStyle = '#e5e7eb'; g.stroke(); }
      g.fillStyle = S.tab === t ? INKT : GREY; g.font = '700 26px Manrope'; g.textAlign = 'center'; g.fillText(t, x + tw / 2, ty + 34); g.textAlign = 'left';
      POS['tab:' + t] = [x + tw / 2, ty + 33];
    });
    let cy = ty + 110;
    const head = (t) => { g.fillStyle = INKT; g.font = '700 28px Manrope'; g.fillText(t, X, cy); cy += 40; };
    if (S.tab === 'Macros') {
      head('Goal Presets');
      const gw = (Wd - 14) / 2;
      ['Bulking', 'Cutting', 'Keto', 'Balanced'].forEach((p, i) => {
        const on = S.sel['preset:' + p] !== undefined;
        pill(g, 'preset:' + p, X + (i % 2) * (gw + 14), cy + Math.floor(i / 2) * 86, gw, 72, p, on, 28);
      });
      cy += 200;
      g.fillStyle = INKT; g.font = '700 26px Manrope'; g.fillText('Filter Type:', X, cy);
      g.fillStyle = '#f3f4f6'; rr(g, X + 170, cy - 26, 220, 52, 14); g.fill(); g.fillStyle = '#374151'; g.font = '600 24px Manrope'; g.fillText((P.basis ?? 'Per 100 Cal') + '  ▾', X + 188, cy + 1);
      cy += 66;
      const presetOn = Object.keys(S.sel).find((k2) => k2.startsWith('preset:'));
      const pk = presetOn ? easeOut((f - S.sel[presetOn] - 2) / 12) : 0;
      (P.macroRows || []).forEach(([label, a, b], i) => {
        g.fillStyle = '#374151'; g.font = '600 24px Manrope'; g.fillText(label, X, cy);
        const by = cy + 30; g.fillStyle = '#e5e7eb'; rr(g, X, by, Wd, 14, 7); g.fill();
        if (pk > 0) { g.fillStyle = ORANGE; rr(g, X + Wd * a, by, Wd * (b - a) * pk, 14, 7); g.fill(); for (const t of [a, a + (b - a) * pk]) { g.fillStyle = '#fff'; g.beginPath(); g.arc(X + Wd * t, by + 7, 15, 0, 7); g.fill(); g.lineWidth = 4; g.strokeStyle = ORANGE; g.stroke(); } }
        cy += 84;
      });
    } else if (S.tab === 'Tags') {
      if (P.dietary) { head('Dietary'); cy = chipFlow(g, X, cy - 6, Wd, P.dietary, S.sel, f, 'diet:') + 40; }
      if (P.attributes) { head('Attributes'); cy = chipFlow(g, X, cy - 6, Wd, P.attributes, S.sel, f, 'attr:') + 40; }
    } else {
      head('Health'); cy = chipFlow(g, X, cy - 6, Wd, P.health || [], S.sel, f, 'health:') + 40;
    }
  }
  // product sheet + verdict
  if (S.sheet) {
    const D = P.detail, s = easeOut((f - S.sheetF) / 10), top = sy + sh - s * 470;
    g.fillStyle = `rgba(0,0,0,${0.25 * s})`; g.fillRect(sx, sy, sw, sh);
    g.fillStyle = '#ffffff'; rr(g, sx, top, sw, 600, 44); g.fill();
    g.fillStyle = '#d1d5db'; rr(g, sx + sw / 2 - 40, top + 18, 80, 10, 5); g.fill();
    productIcon(g, D.kind, sx + 90, top + 110, 1.15);
    g.fillStyle = INKT; g.font = '700 32px Manrope'; g.textBaseline = 'middle'; g.fillText(D.name, sx + 160, top + 92);
    g.fillStyle = GREY; g.font = '600 25px Manrope'; g.fillText(D.sub, sx + 160, top + 136);
    if (D.extra) { g.fillStyle = GREY; g.font = '600 25px Manrope'; g.fillText(D.extra, sx + 160, top + 172); }
    if (f >= S.verdictF && S.verdictF > 0) {
      const a = backOut((f - S.verdictF) / 8, 1.8), bw2 = sw - 60;
      g.save(); g.translate(sx + sw / 2, top + 280); g.scale(a, a);
      g.fillStyle = '#f0fdf4'; rr(g, -bw2 / 2, -56, bw2, 112, 22); g.fill(); g.lineWidth = 4; g.strokeStyle = '#bbf7d0'; g.stroke();
      g.fillStyle = '#dcfce7'; g.beginPath(); g.arc(-bw2 / 2 + 60, 0, 26, 0, 7); g.fill();
      g.strokeStyle = '#15803d'; g.lineWidth = 6; g.lineCap = 'round'; g.beginPath(); g.moveTo(-bw2 / 2 + 48, 0); g.lineTo(-bw2 / 2 + 57, 10); g.lineTo(-bw2 / 2 + 73, -9); g.stroke();
      g.fillStyle = '#14532d'; g.font = '700 32px Manrope'; g.fillText(D.verdict ?? 'Meets every filter', -bw2 / 2 + 104, 2);
      g.restore();
    }
  }
  // taps
  for (const t of P.taps || []) { const age = f - t.f, p = POS[t.id]; if (p && age >= 0 && age <= 14) tapRing(g, p[0], p[1], age); }
  g.restore(); g.restore();
}
