// Fitnibz phone UI as a 2D overlay. Driven by a config of timed steps; taps are rings at the real button positions.
import { clamp01, smooth, easeOut, backOut } from './kit.js';
import { W, PLUM, ICON, rr, tapRing } from './ui.js';

const ORANGE = '#ea580c', INKT = '#111827', GREY = '#6b7280';
const POS = {};
// ---------------- product icons ----------------
const ICONS = {
  atkins: ['bar', '#5a3420', '#e8483f'], fudgeb: ['box', '#7a4a2f', '#d63a3a'], kindd: ['bar', '#2a2a2a', '#f2c14e'], fiberb: ['bar', '#7a4a2f', '#56a85e'],
  hebnog: ['box', '#fff6dc', '#b3263f'], bordnog: ['box', '#ffffff', '#2f6fb3'], calinog: ['bottle', '#f4f1ea', '#2a9d8f'], abnog: ['box', '#4f8fd6', '#ffffff'],
  tunacan: ['can', '#3d7cc9', '#ffd84a'], puff: ['bar', '#f4ecd8', '#e8483f'], vburger: ['box', '#3f8f4f', '#f2c14e'], grillers: ['box', '#e8833a', '#ffffff'], oatbite: ['bag', '#f4ecd8', '#c98a4a'], mintcookie: ['box', '#56a85e', '#6b3e22'], naked: ['bottle', '#5fb84a', '#fff6d6'], clifb: ['bar', '#3b3f52', '#e8833a'],
  ketop: ['tub', '#f4ecd8', '#2a9d8f'], bbcnc: ['tub', '#ffffff', '#2a1630'], bbvan: ['tub', '#fff6dc', '#c0392b'], olipop: ['can', '#3fb3a3', '#f6e7c8'], poppi: ['can', '#f06ea9', '#ffd24a'], sprite: ['can', '#56a85e', '#ffffff'], cola: ['can', '#d63a3a', '#ffffff'],
  mwbar: ['bar', '#20243a', '#4f8fd6'], bbar: ['bar', '#f4ecd8', '#c0392b'], qbar: ['bar', '#3b3f52', '#f2c14e'], kitkat: ['bar', '#d63a3a', '#ffffff'],
  ahoy: ['bag', '#2f6fb3', '#d9a05a'], oreo: ['bag', '#2f3f8f', '#ffffff'], qcookie: ['box', '#3b3f52', '#d9a05a'], llcookie: ['box', '#f2a02c', '#7a3b1f'],
  nesq: ['bottle', '#ffd24a', '#7a4a2f'], fshake: ['bottle', '#ffffff', '#2f6fb3'], tmoo: ['bottle', '#f4f1ea', '#7a4a2f'], mmilk: ['bottle', '#2a1630', '#e8483f'],
  krisp: ['box', '#4f8fd6', '#ffd24a'], pgran: ['bag', '#2a1630', '#e9c46a'], pegran: ['bag', '#f4ecd8', '#56a85e'], nvgran: ['bag', '#56a85e', '#e9c46a'],
  jerky: ['pouch', '#8a4a2a', '#f2c14e'], chips: ['bag', '#f2a02c', '#e8483f'], candy: ['bar', '#7a3b1f', '#e8483f'], cracker: ['box', '#f08a2c', '#ffd24a'],
  gummy: ['bag', '#f06ea9', '#ffd24a'], yogurt: ['cup', '#ffffff', '#5fb3a6'], cottage: ['tub', '#ffffff', '#4f8fd6'], tuna: ['pouch', '#9fb4c7', '#2f6fb3'],
  edamame: ['pod'], pb: ['jar', '#c98a4a', '#e8483f'], trail: ['bag', '#c9a36a', '#7a4a2f'], granola: ['box', '#e9c46a', '#7a4a2f'], bagel: ['bagel'],
  chickpea: ['bag', '#f2c14e', '#d17a22'], pretzel: ['bag', '#d9a05a', '#2a9d8f'], water: ['can', '#8fd0f2', '#2f6fb3'], sauce: ['jar', '#d64545', '#2a9d8f'],
  sauce2: ['jar', '#d64545', '#e9c46a'], juice: ['bottle', '#f7a23a', '#e8483f'], gbar: ['bar', '#e9c46a', '#c0392b'], ricecake: ['disc', '#f3e3c3', '#d9b98a'], ppint: ['tub', '#ffffff', '#4f8fd6'], rebel: ['tub', '#2a1630', '#f4ecd8'], cpint: ['tub', '#6b3e22', '#f4ecd8'], bbpro: ['tub', '#f4ecd8', '#6b3e22'], lara: ['bar', '#f4ecd8', '#c98a4a'], thatsit: ['bar', '#e8483f', '#56a85e'], crust: ['disc', '#e2c08a', '#b5651d'], cthins: ['disc', '#f4ecd8', '#56a85e'],
  salad: ['bowl'], pbar: ['bar', '#3b3f52', '#2a9d8f'], soda: ['can', '#d64545', '#ffffff'], oats: ['box', '#c9a36a', '#2a9d8f'], milk: ['bottle', '#ffffff', '#4f8fd6'],
  tofu: ['box', '#ffffff', '#56a85e'], lentil: ['box', '#e8833a', '#56a85e'], cheese: ['box', '#f7d36a', '#f08a2c'], eggs: ['box', '#f3e3c3', '#7a4a2f'], nuts: ['jar', '#d9a05a', '#7a4a2f'],
  soup: ['can', '#f4f1ea', '#2a9d8f'], soup2: ['can', '#f4f1ea', '#d64545'], salmon: ['pouch', '#f2a07a', '#2f6fb3'], pretzel2: ['bag', '#d9a05a', '#d64545'],
  banana: ['bag', '#ffd84a', '#7a5532'], avocado: ['jar', '#56a85e', '#3f8f4f'], scheese: ['pouch', '#ffffff', '#f2c14e'], bread: ['box', '#e9c46a', '#c98a4a'], pasta: ['box', '#f2c14e', '#2f6fb3'],
  pudding: ['cup', '#ffffff', '#7a4a2f'], cake: ['box', '#f8bbd0', '#ffffff'], dates: ['box', '#7a3b1f', '#f2c14e'], baklava: ['box', '#7cc36a', '#d9a05a'], mallow: ['bag', '#ffffff', '#f06ea9'],
  kombucha: ['bottle', '#f2a02c', '#56a85e'], cookie: ['box', '#c98a4a', '#7a3b1f'], soda2: ['can', '#4f8fd6', '#ffffff'],
  pintcc: ['tub', '#f7f3ea', '#2a1630'], brey: ['tub', '#6b3e22', '#ffffff'], brey2: ['tub', '#f4ecd8', '#6b3e22'], enl: ['tub', '#2a1630', '#f2c14e'],
  nocow: ['bar', '#f4ecd8', '#56a85e'], wheybar: ['bar', '#2f6fb3', '#ffffff'], milkchoc: ['bar', '#6b3e22', '#e8483f'], honeybar: ['bar', '#e9c46a', '#7a4a2f'], cliff: ['bar', '#f2a02c', '#2a1630'],
  pnut: ['jar', '#e8483f', '#f2c14e'], pnutu: ['jar', '#f4f1ea', '#2a9d8f'], pnutl: ['jar', '#f4f1ea', '#4f8fd6'], cashew: ['jar', '#f4f1ea', '#e9c46a'],
  duds: ['box', '#f2c14e', '#7a3b1f'], czcar: ['box', '#2a1630', '#e9c46a'], czgum: ['bag', '#f06ea9', '#ffffff'], hzero: ['bag', '#3b2a24', '#c0c4cc'],
  eggo: ['box', '#f2c14e', '#e8483f'], kodiak: ['box', '#7a4a2f', '#f4ecd8'], kodiak2: ['box', '#2a6f5a', '#f4ecd8'], waffle2: ['box', '#4f8fd6', '#f2c14e'],
  frap: ['bottle', '#6b3e22', '#f4ecd8'], ppcafe: ['bottle', '#f4ecd8', '#7a4a2f'], clif: ['bar', '#3b3f52', '#e8833a'], fbar: ['bar', '#7cc36a', '#ffffff'], mgbar: ['bar', '#fff1d6', '#56a85e'], pnbar: ['bar', '#c98a4a', '#e8483f'], tnbar: ['bar', '#4f8fd6', '#f2c14e'],
  spop: ['bag', '#ffffff', '#4fb3d9'], lays: ['bag', '#ffd24a', '#e8483f'], bakedl: ['bag', '#fbf3df', '#2f6fb3'], nacho: ['bag', '#e8483f', '#f2a02c'], legch: ['bag', '#2a2f3a', '#f2a02c'], ccmix: ['bag', '#f2c14e', '#2f6fb3'], qtort: ['bag', '#c39be0', '#2a1630'], vsoda: ['bottle', '#ffffff', '#c39be0'],
  cereal: ['box', '#4f8fd6', '#ffd24a'], cerealz: ['box', '#ffffff', '#e8483f'], cereal2: ['box', '#f2c14e', '#7a3b1f'], cereal3: ['box', '#7a3b1f', '#f2c14e'], noodle: ['cup', '#ffffff', '#e8483f'], noodle2: ['cup', '#f2c14e', '#e8483f'], soupc: ['can', '#ffffff', '#e8483f'], soupc2: ['can', '#e8483f', '#ffffff'], qchips: ['bag', '#c39be0', '#2a1630'], pchips: ['bag', '#4f8fd6', '#f2c14e'], pint: ['tub', '#6b3e22', '#f4f1ea'], pintq: ['tub', '#ffffff', '#4f8fd6'], pint2: ['tub', '#f8bbd0', '#ffffff'], pint3: ['tub', '#ffffff', '#e8483f'], nug: ['box', '#f2a02c', '#4f8fd6'], nugh: ['box', '#2a9d8f', '#ffffff'], nugb: ['box', '#e8483f', '#ffd24a'], nugc: ['box', '#c98a4a', '#2a9d8f'], kefir: ['bottle', '#ffffff', '#c39be0'], triscuit: ['box', '#3f7f3a', '#e3b96a'], neonchip: ['bag', '#ff7a1a', '#ffd24a'], puffs: ['bag', '#ffb000', '#e8483f'], pita: ['bag', '#f4ecd8', '#2f6fb3'], brownie: ['box', '#4a2a18', '#f2c14e'], pbrown: ['bar', '#5a3420', '#f4ecd8'], bakery: ['box', '#f8bbd0', '#7a3b1f'], ccgran: ['bag', '#2a1630', '#f2a02c'], pegran2: ['bag', '#e9c46a', '#c0392b'], nvgran2: ['bag', '#56a85e', '#f4ecd8'], kashigo: ['box', '#7a3b1f', '#e8833a'], mallowc: ['box', '#f06ea9', '#ffffff'], branc: ['box', '#c9a36a', '#7a4a2f'], sodel: ['tub', '#3b2a24', '#c39be0'], cdough: ['tub', '#f4ecd8', '#c98a4a'], rroad: ['tub', '#6b3e22', '#f4ecd8'], chcake: ['tub', '#fff1c9', '#e8483f'], oatd: ['tub', '#f4ecd8', '#4f8fd6'], kimchi: ['jar', '#e8483f', '#56a85e'], olives: ['jar', '#3a2340', '#56a85e'], sardine: ['can', '#9fb4c7', '#e8483f'],
  gummyb: ['bag', '#f06ea9', '#ffd84a'], gworm: ['bag', '#7cc36a', '#f06ea9'], bunnyfs: ['box', '#5fae5a', '#ffffff'], darkchoc: ['bar', '#3b1f14', '#d4a72c'], trailv: ['bag', '#c9a36a', '#56a85e'],
  gfpretz: ['bag', '#2f9d6a', '#ffffff'], rpretz: ['bag', '#2f6fb3', '#ffd23a'],
  lpdonut: ['donut', '#d9a05a', '#fbf1dc'],
  ricos: ['bag', '#ffffff', '#f2a02c'], skpop: ['bag', '#ffffff', '#2bb3a3'], starkist: ['pouch', '#f2a02c', '#ffffff'], starkist2: ['pouch', '#f2c14e', '#ffffff'], granb: ['bar', '#e9d3a5', '#4f8fd6'], kindmax: ['bar', '#2a1630', '#f2a02c'], david: ['bar', '#f4f1ea', '#1f2937'], candyk: ['bar', '#6b3e22', '#e8483f'], larab: ['bar', '#c98a4a', '#f4ecd8'], ricecake: ['disc', '#f3e3c3', '#d9b98a'],
  gator: ['bar', '#23232b', '#f26b1d'], thinbag: ['bag', '#f6f1e4', '#e8833a'], hpbag: ['bag', '#f6f1e4', '#2f6fb3'], jalbag: ['bag', '#f6f1e4', '#56a85e'], rustbag: ['bag', '#e9d3a5', '#7a4a2f'], cuke: ['cuke', '#3f8f4f', '#a5dc8f'],
  palm: ['pouch', '#f4f1e2', '#3f8f4f'], banza: ['box', '#f2c14e', '#e8483f'], redlen: ['box', '#e8833a', '#f4ecd8'], bprot: ['box', '#2f6fb3', '#f2c46a'], // palmini (Dec 31)
  cbt: ['pouch', '#f6f2e6', '#3f9a4f'], bzt: ['pouch', '#fbf3df', '#e8483f'], sft: ['pouch', '#ffffff', '#2f6fb3'], hst: ['pouch', '#f4ecd8', '#c98a4a'], // Dec 31 tortilla packs
  qchewy: ['bar', '#f1e3b6', '#c0392b'], nvprot: ['bar', '#3a2418', '#f2862b'], skbar: ['bar', '#e8483f', '#ffffff'], ratio: ['bar', '#1f2937', '#f2c14e'], // pottery-bar (Jan 3)
  winky: ['cup', '#1f2f5e', '#f2c14e'], reina: ['cup', '#f4ecd8', '#6b3e22'], hebbp: ['cup', '#ffffff', '#ffd84a'], ppot: ['tub', '#fbf3df', '#6b3e22'], snackp: ['cup', '#ffffff', '#7a4a2f'],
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
  else if (shape === 'cuke') { g.rotate(-0.45); g.fillStyle = c1; rr(g, -40, -14, 80, 28, 14); g.fill(); g.stroke(); g.fillStyle = c2; for (const k of [-24, -8, 8, 24]) { g.beginPath(); g.ellipse(k, -2, 4, 2.4, 0, 0, 7); g.fill(); } }
  else if (shape === 'pod') { g.fillStyle = '#7cc36a'; g.beginPath(); g.ellipse(0, 0, 38, 18, -0.4, 0, 7); g.fill(); g.stroke(); for (const k of [-18, 0, 18]) { g.beginPath(); g.arc(k * 0.92, -k * 0.4, 9, 0, 7); g.fillStyle = '#a5dc8f'; g.fill(); } }
  else if (shape === 'donut') { g.fillStyle = c1; g.beginPath(); g.ellipse(0, 4, 36, 28, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = c2; g.beginPath(); g.ellipse(0, 0, 30, 21, 0, 0, 7); g.fill(); g.fillStyle = c1; g.beginPath(); g.ellipse(0, 1, 10, 7, 0, 0, 7); g.fill(); g.stroke(); }
  else if (shape === 'bagel') { g.fillStyle = '#d9a05a'; g.beginPath(); g.ellipse(0, 0, 34, 28, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#fff'; g.beginPath(); g.ellipse(0, 0, 10, 7, 0, 0, 7); g.fill(); g.stroke(); }
  else if (shape === 'bowl') { for (const [a, b, c] of [[-14, -10, '#56a85e'], [6, -16, '#7cc36a'], [18, -8, '#3f8f4f'], [-2, -6, '#e8483f']]) { g.fillStyle = c; g.beginPath(); g.arc(a, b, 12, 0, 7); g.fill(); } g.fillStyle = '#fff'; g.beginPath(); g.moveTo(-34, -4); g.lineTo(34, -4); g.lineTo(20, 24); g.lineTo(-20, 24); g.closePath(); g.fill(); g.stroke(); }
  g.restore();
}

// ---------------- state from steps ----------------
function screenAt(P, f) { let s = 'list'; for (const st of P.screens || []) { if (st.f > f) break; s = st.screen; } return s; }
function stateAt(P, f) {
  const s = { filters: false, filtersF: -99, tab: 'Macros', tabF: -99, sel: {}, sort: null, sortF: -99, hi: null, sheet: null, sheetF: -99, verdictF: -99 };
  for (const st of P.steps || []) {
    if (st.f > f) break;
    if ('filters' in st) { s.filters = st.filters; s.filtersF = st.f; }
    if (st.tab) { s.tab = st.tab; s.tabF = st.f; }
    if (st.sel) s.sel[st.sel] = st.f;
    if (st.sort) { s.sort = st.sort; s.sortF = st.f; }
    if ('hi' in st) s.hi = st.hi;
    if ('sheet' in st) { s.sheet = st.sheet; s.sheetF = st.f; if (!st.sheet) s.verdictF = -99; }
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


// ---------------- extra screens (Dec 10): bottom tab bar, barcode scanner, Nibz chat, store/aisle row ----------------
const NAV = ['Home', 'Search', 'Scan', 'Chat', 'You'];
function navIcon(g, name, x, y, col) {
  g.save(); g.strokeStyle = col; g.fillStyle = col; g.lineWidth = 4; g.lineCap = 'round'; g.lineJoin = 'round';
  if (name === 'Home') { g.beginPath(); g.moveTo(x - 16, y); g.lineTo(x, y - 15); g.lineTo(x + 16, y); g.moveTo(x - 12, y - 3); g.lineTo(x - 12, y + 14); g.lineTo(x + 12, y + 14); g.lineTo(x + 12, y - 3); g.stroke(); }
  else if (name === 'Search') { g.beginPath(); g.arc(x - 3, y - 3, 11, 0, 7); g.moveTo(x + 5, y + 5); g.lineTo(x + 15, y + 15); g.stroke(); }
  else if (name === 'Scan') { for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { g.beginPath(); g.moveTo(x + a * 15, y + b * 6); g.lineTo(x + a * 15, y + b * 15); g.lineTo(x + a * 6, y + b * 15); g.stroke(); } g.beginPath(); g.moveTo(x - 9, y); g.lineTo(x + 9, y); g.stroke(); }
  else if (name === 'Chat') { rr(g, x - 16, y - 13, 32, 22, 8); g.stroke(); g.beginPath(); g.moveTo(x - 6, y + 9); g.lineTo(x - 10, y + 16); g.lineTo(x + 1, y + 9); g.stroke(); }
  else { g.beginPath(); g.arc(x, y - 6, 8, 0, 7); g.stroke(); g.beginPath(); g.arc(x, y + 16, 15, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); }
  g.restore();
}
export function drawNav(g, sx, sy, sw, sh, active) {
  const h = 118, y = sy + sh - h;
  g.fillStyle = '#ffffff'; g.fillRect(sx, y, sw, h); g.fillStyle = '#f1e4d8'; g.fillRect(sx, y, sw, 2);
  const cw = sw / NAV.length;
  NAV.forEach((n, i) => { const cx = sx + cw * (i + 0.5), on = n === active, col = on ? ORANGE : '#9ca3af';
    navIcon(g, n, cx, y + 40, col); g.fillStyle = col; g.font = '600 21px Manrope'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(n, cx, y + 80); g.textAlign = 'left';
    POS['nav:' + n] = [cx, y + 48]; });
  return y;
}
/** barcode scanner camera view (like BarcodeScannerModal): dark camera feed, frame corners, a barcode sliding in, scan line, hint text */
export function drawScanner(g, sx, sy, sw, sh, f, C) {
  const t = f - C.a, hit = f >= C.hit;
  g.save(); g.beginPath(); g.rect(sx, sy, sw, sh); g.clip();
  const gr = g.createLinearGradient(sx, sy, sx, sy + sh); gr.addColorStop(0, '#2b2f3a'); gr.addColorStop(0.5, '#3a3f4b'); gr.addColorStop(1, '#22252d'); g.fillStyle = gr; g.fillRect(sx, sy, sw, sh);
  // blurred shelf feed
  g.globalAlpha = 0.35; for (let r = 0; r < 5; r++) for (let i = 0; i < 6; i++) { g.fillStyle = ['#e8483f', '#4f8fd6', '#f2c14e', '#56a85e', '#f06ea9', '#f2a02c'][(i + r * 2) % 6]; rr(g, sx + 14 + i * 100 + (r % 2) * 30, sy + 210 + r * 170, 80, 120, 10); g.fill(); }
  g.globalAlpha = 1;
  // the product with its barcode drifting into the frame
  const fw = 460, fh = 300, fx = sx + sw / 2 - fw / 2, fy = sy + 330;
  const settle = easeOut(clamp01(t / 26)), px = sx + sw / 2 + (1 - settle) * 160, py = fy + fh / 2 + (1 - settle) * 90 + Math.sin(f * 0.3) * (hit ? 0 : 3);
  g.save(); g.translate(px, py); g.rotate((1 - settle) * 0.25);
  g.fillStyle = C.pack || '#f4ecd8'; rr(g, -260, -200, 520, 400, 24); g.fill(); g.lineWidth = 6; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = C.band || '#56a85e'; g.fillRect(-260, -200 + 60, 520, 70);
  g.fillStyle = '#ffffff'; rr(g, -170, -40, 340, 190, 14); g.fill(); g.lineWidth = 4; g.stroke();
  g.fillStyle = '#111'; let bx = -145; for (let i = 0; i < 38; i++) { const w = [3, 6, 3, 9, 3, 4][(i * 7) % 6]; g.fillRect(bx, -20, w, 120); bx += w + 4; if (bx > 140) break; }
  g.font = '600 22px Manrope'; g.textAlign = 'center'; g.fillText(C.code || '0 22 1 49 50 1 2 0 3 1', 0, 130); g.restore();
  // dim outside the frame
  g.fillStyle = 'rgba(0,0,0,0.42)'; g.fillRect(sx, sy, sw, fy - sy); g.fillRect(sx, fy + fh, sw, sy + sh - fy - fh); g.fillRect(sx, fy, fx - sx, fh); g.fillRect(fx + fw, fy, sx + sw - fx - fw, fh);
  // corners (green flash on hit)
  const cc = hit ? '#22c55e' : '#ffffff', L = 56; g.strokeStyle = cc; g.lineWidth = 9; g.lineCap = 'round';
  for (const [a, b] of [[0, 0], [1, 0], [0, 1], [1, 1]]) { const x = fx + a * fw, y = fy + b * fh, dx = a ? -1 : 1, dy = b ? -1 : 1; g.beginPath(); g.moveTo(x, y + dy * L); g.lineTo(x, y); g.lineTo(x + dx * L, y); g.stroke(); }
  if (!hit && t > 10) { const ly = fy + 20 + ((t * 9) % (fh - 40)); g.strokeStyle = 'rgba(234,88,12,0.9)'; g.lineWidth = 4; g.beginPath(); g.moveTo(fx + 20, ly); g.lineTo(fx + fw - 20, ly); g.stroke(); }
  if (hit) { const k = clamp01((f - C.hit) / 8); g.fillStyle = `rgba(34,197,94,${0.25 * (1 - k)})`; g.fillRect(fx, fy, fw, fh); }
  // header + hint + type-the-code pill
  g.fillStyle = 'rgba(0,0,0,0.4)'; g.beginPath(); g.arc(sx + 70, sy + 120, 30, 0, 7); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 4; g.beginPath(); g.moveTo(sx + 60, sy + 110); g.lineTo(sx + 80, sy + 130); g.moveTo(sx + 80, sy + 110); g.lineTo(sx + 60, sy + 130); g.stroke();
  g.fillStyle = '#fff'; g.font = '700 32px Manrope'; g.textBaseline = 'middle'; g.textAlign = 'left'; g.fillText('Scan a barcode', sx + 120, sy + 121);
  g.textAlign = 'center'; g.font = '700 27px Manrope'; g.fillText('Line up the barcode inside the frame', sx + sw / 2, fy + fh + 50);
  g.fillStyle = 'rgba(255,255,255,0.8)'; g.font = '600 24px Manrope'; g.fillText('It scans automatically', sx + sw / 2, fy + fh + 90);
  g.fillStyle = 'rgba(0,0,0,0.5)'; rr(g, sx + sw / 2 - 165, sy + sh - 120, 330, 64, 32); g.fill(); g.fillStyle = '#fff'; g.font = '700 24px Manrope'; g.fillText('Type the code instead', sx + sw / 2, sy + sh - 87);
  g.textAlign = 'left'; g.restore();
}
/** Nibz chat screen (Chat tab): greeting, typed question, thinking dots, answer + product cards */
export function drawChat(g, sx, sy, sw, sh, f, C) {
  g.fillStyle = '#fffaf5'; g.fillRect(sx, sy + 70, sw, sh - 70);
  g.drawImage(ICON, sx + 34, sy + 80, 64, 64); g.fillStyle = '#1f2937'; g.font = '700 36px Manrope'; g.textBaseline = 'middle'; g.textAlign = 'left'; g.fillText('Nibz', sx + 112, sy + 112);
  g.fillStyle = '#6b7280'; g.font = '600 22px Manrope'; g.fillText('Talk to Nibz about groceries', sx + 112, sy + 146);
  g.fillStyle = '#f1e4d8'; g.fillRect(sx, sy + 176, sw, 2);
  let y = sy + 210; const pad = 30;
  const bubble = (text, me, k, size = 26) => { g.font = `600 ${size}px Manrope`; const lines = wrap(g, text, sw * 0.62); const w = Math.max(...lines.map((l) => g.measureText(l).width)) + 48, h = lines.length * (size + 12) + 30;
    const x = me ? sx + sw - pad - w : sx + pad; g.save(); g.globalAlpha = k; g.translate(0, (1 - k) * 20);
    g.fillStyle = me ? ORANGE : '#ffffff'; rr(g, x, y, w, h, 26); g.fill(); if (!me) { g.lineWidth = 2; g.strokeStyle = '#fed7aa'; g.stroke(); }
    g.fillStyle = me ? '#ffffff' : '#431407'; lines.forEach((l, i) => g.fillText(l, x + 24, y + 30 + i * (size + 12) + size / 2 - 8)); g.restore(); y += h + 18; };
  bubble(C.greeting || 'Hi there', false, 1);
  if (f >= C.sendF) bubble(C.text, true, easeOut((f - C.sendF) / 6));
  if (f >= C.sendF + 6 && f < C.replyF) { g.fillStyle = '#ffffff'; rr(g, sx + pad, y, 150, 64, 26); g.fill(); g.lineWidth = 2; g.strokeStyle = '#fed7aa'; g.stroke();
    for (let i = 0; i < 3; i++) { g.fillStyle = '#fb923c'; g.beginPath(); g.arc(sx + pad + 45 + i * 30, y + 32 - 6 * Math.max(0, Math.sin(f * 0.5 - i)), 8, 0, 7); g.fill(); } }
  if (f >= C.replyF) { bubble(C.reply, false, easeOut((f - C.replyF) / 6));
    (C.cards || []).forEach((c, i) => { const k = easeOut((f - C.replyF - 8 - i * 6) / 8); if (k <= 0) return; const x = sx + pad, w = sw - 2 * pad, h = 104;
      g.save(); g.globalAlpha = k; g.translate((1 - k) * 30, 0); const hi = C.hiF && f >= C.hiF && i === 0;
      g.fillStyle = hi ? '#fff7ed' : '#ffffff'; rr(g, x, y, w, h, 20); g.fill(); g.lineWidth = hi ? 5 : 3; g.strokeStyle = hi ? ORANGE : '#fed7aa'; g.stroke();
      g.fillStyle = '#fff7ed'; rr(g, x + 14, y + 14, 76, 76, 14); g.fill(); productIcon(g, c.kind, x + 52, y + 52, 0.85);
      g.fillStyle = '#431407'; g.font = '700 26px Manrope'; g.fillText(c.name, x + 106, y + 36); g.fillStyle = '#c2410c'; g.font = '600 22px Manrope'; g.fillText(c.sub, x + 106, y + 72);
      g.fillStyle = ORANGE; g.font = '700 25px Manrope'; g.textAlign = 'right'; g.fillText(c.price || '', x + w - 20, y + 36); g.textAlign = 'left'; g.restore();
      POS['card:' + c.name] = [x + w / 2, y + h / 2]; y += h + 14; }); }
  // input bar (typing animation)
  // input bar grows upward and wraps long text onto new lines (like the app's multiline TextInput)
  const typed = f >= C.typeA && f < C.sendF ? C.text.slice(0, Math.round(C.text.length * clamp01((f - C.typeA) / (C.typeB - C.typeA)))) : '';
  g.font = '600 25px Manrope'; const tw = sw - 48 - 30 - 84, lines = typed ? wrap(g, typed, tw) : ['Talk to Nibz about groceries'], LH = 34;
  const bh = Math.max(76, lines.length * LH + 42), bottom = sy + sh - 120 - 20, iy = bottom - bh;
  g.fillStyle = '#ffffff'; rr(g, sx + 24, iy, sw - 48, bh, 38); g.fill(); g.lineWidth = 3; g.strokeStyle = '#fed7aa'; g.stroke();
  g.fillStyle = typed ? '#1f2937' : '#9ca3af'; lines.forEach((l, k) => g.fillText(l, sx + 54, iy + 21 + LH / 2 + k * LH));
  if (typed && (f % 16) < 9) { const last = lines[lines.length - 1], cw = g.measureText(last).width; g.fillStyle = ORANGE; g.fillRect(sx + 56 + cw, iy + 21 + (lines.length - 1) * LH, 3, 32); }
  const by = bottom - 38; g.fillStyle = ORANGE; g.beginPath(); g.arc(sx + sw - 64, by, 28, 0, 7); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 4; g.beginPath(); g.moveTo(sx + sw - 64, by + 12); g.lineTo(sx + sw - 64, by - 12); g.moveTo(sx + sw - 75, by - 2); g.lineTo(sx + sw - 64, by - 12); g.lineTo(sx + sw - 53, by - 2); g.stroke();
  POS.send = [sx + sw - 64, by]; POS.input = [sx + sw / 2, by];
}
function wrap(g, text, max) { const out = []; let line = ''; for (const w of text.split(' ')) { const t = line ? line + ' ' + w : w; if (g.measureText(t).width > max && line) { out.push(line); line = w; } else line = t; } if (line) out.push(line); return out; }
/** store row under the verdict in the product sheet: store, distance, price, aisle (product locator) */
function storeRow(g, x, y, w, D, f) {
  const R = D.store; g.fillStyle = '#ffffff'; rr(g, x, y, w, 128, 20); g.fill(); g.lineWidth = 3; g.strokeStyle = '#fed7aa'; g.stroke();
  const lx = R.logo ? 124 : 24; if (R.logo) g.drawImage(R.logo, x + 20, y + 20, 92, 92 * R.logo.naturalHeight / Math.max(1, R.logo.naturalWidth)); // store logo as the row icon
  g.fillStyle = INKT; g.font = '700 28px Manrope'; g.textBaseline = 'middle'; g.fillText(R.name, x + lx, y + 34);
  g.fillStyle = GREY; g.font = '600 22px Manrope'; g.fillText(R.addr, x + lx, y + 66);
  const hi = R.hiF && f >= R.hiF ? clamp01((f - R.hiF) / 6) : 0;
  if (hi) { g.fillStyle = `rgba(255,237,213,${hi})`; rr(g, x + 14, y + 82, g.measureText(R.aisle).width + 34, 38, 12); g.fill(); }
  g.fillStyle = '#c2410c'; g.font = '700 24px Manrope'; g.fillText(R.aisle, x + 26, y + 102);
  g.textAlign = 'right'; g.fillStyle = GREY; g.font = '600 22px Manrope'; g.fillText(R.dist, x + w - 24, y + 34); g.fillStyle = ORANGE; g.font = '700 30px Manrope'; g.fillText(R.price, x + w - 24, y + 72); g.textAlign = 'left';
  POS.aisle = [x + 140, y + 102];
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
  let y = sy + 172;
  // search field (SearchAndFilter: "Search products..."), P.search = { a, b, text } types the query between frames a..b (from examples/just-a-little)
  if (P.search) { const Q = P.search, bx = sx + 26, bw = sw - 52, n = Math.max(0, Math.min(Q.text.length, Math.floor((f - Q.a) / Math.max(1, (Q.b - Q.a) / Q.text.length)) + 1));
    g.fillStyle = '#ffffff'; rr(g, bx, y, bw, 66, 33); g.fill(); g.lineWidth = 3; g.strokeStyle = f >= Q.a - 6 ? ORANGE : '#e5e7eb'; g.stroke();
    g.strokeStyle = GREY; g.lineWidth = 4; g.lineCap = 'round'; g.beginPath(); g.arc(bx + 40, y + 31, 11, 0, 7); g.moveTo(bx + 48, y + 39); g.lineTo(bx + 57, y + 48); g.stroke();
    g.font = '600 27px Manrope'; g.textBaseline = 'middle'; g.textAlign = 'left';
    if (f < Q.a) { g.fillStyle = '#9ca3af'; g.fillText('Search products...', bx + 72, y + 34); }
    else { const t = Q.text.slice(0, n); g.fillStyle = INKT; g.fillText(t, bx + 72, y + 34); if (f < Q.b + 6 && f % 16 < 9) { const cw = g.measureText(t).width; g.fillStyle = ORANGE; g.fillRect(bx + 74 + cw, y + 16, 3, 36); } }
    POS.search = [bx + bw / 2, y + 33]; y += 84; }
  // active filter chips (search queries 'q:' are not chips)
  const act = Object.entries(S.sel).filter(([k, t]) => f >= t && !k.startsWith('q:')).map(([k]) => k.split(':')[1]);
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
  const scr = screenAt(P, f);
  // product rows: sort interpolation + filtered rows collapse
  const prods = scr === 'list' ? (P.products || []) : [], key = { Calories: 'cal', Protein: 'protein', Carbs: 'carbs', Fat: 'fat', Price: 'price' }[S.sort];
  const order1 = key ? [...prods].sort((a, b) => (S.sort === 'Price' || S.sort === 'Carbs' ? a[key] - b[key] : b[key] - a[key])) : prods;
  const k = key ? smooth((f - S.sortF - 2) / 12) : 0;
  const wgt = (p) => { let w = p.from !== undefined ? smooth((f - p.from) / 10) : 1; for (const id of p.fails || []) if (S.sel[id] !== undefined) w = Math.min(w, 1 - smooth((f - S.sel[id] - 2) / 10)); return w; };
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
  if (scr === 'scan') drawScanner(g, sx, sy, sw, sh, f, typeof P.scan === 'function' ? P.scan(f) : P.scan);
  if (scr === 'chat') drawChat(g, sx, sy, sw, sh, f, P.chat);
  if (scr === 'where') drawWhere(g, sx, sy, sw, sh, f, P.where);
  if (P.nav && scr !== 'scan') drawNav(g, sx, sy, sw, sh, scr === 'chat' ? 'Chat' : scr === 'where' ? 'Search' : scr === 'scan' ? 'Scan' : (P.navActive || 'Search'));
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
      if (P.macroLabels) for (const [hd, items] of P.macroLabels) { head(hd); cy = chipFlow(g, X, cy - 6, Wd, items, S.sel, f, 'mlab:') + 30; }
    } else if (S.tab === 'Tags') {
      if (P.allergens) { head('Avoid allergens'); cy = chipFlow(g, X, cy - 6, Wd, P.allergens, S.sel, f, 'allg:') + 40; }
      if (P.dietary) { head('Dietary'); cy = chipFlow(g, X, cy - 6, Wd, P.dietary, S.sel, f, 'diet:') + 40; }
      if (P.attributes) { head('Attributes'); cy = chipFlow(g, X, cy - 6, Wd, P.attributes, S.sel, f, 'attr:') + 40; }
    } else {
      head('Health'); cy = chipFlow(g, X, cy - 6, Wd, P.health || [], S.sel, f, 'health:') + 40;
    }
  }
  // product sheet + verdict
  if (S.sheet) {
    const D = typeof P.detail === 'function' ? P.detail(f) : P.detail, s = easeOut((f - S.sheetF) / 10), top = sy + sh - s * (D.store ? 620 : 470);
    g.fillStyle = `rgba(0,0,0,${0.25 * s})`; g.fillRect(sx, sy, sw, sh);
    g.fillStyle = '#ffffff'; rr(g, sx, top, sw, 760, 44); g.fill();
    g.fillStyle = '#d1d5db'; rr(g, sx + sw / 2 - 40, top + 18, 80, 10, 5); g.fill();
    productIcon(g, D.kind, sx + 90, top + 110, 1.15);
    g.fillStyle = INKT; g.font = '700 32px Manrope'; g.textBaseline = 'middle'; { const mw = sw - 190, tw = g.measureText(D.name).width; if (tw > mw) g.font = `700 ${Math.floor(32 * mw / tw)}px Manrope`; } g.fillText(D.name, sx + 160, top + 92);
    g.fillStyle = GREY; g.font = '600 25px Manrope'; g.fillText(D.sub, sx + 160, top + 136);
    if (D.extra) { g.fillStyle = GREY; g.font = '600 25px Manrope'; g.fillText(D.extra, sx + 160, top + 172); }
    if (D.store) storeRow(g, sx + 30, top + 360, sw - 60, D, f);
    if (f >= S.verdictF && S.verdictF > 0) {
      const a = backOut((f - S.verdictF) / 8, 1.8), bw2 = sw - 60;
      g.save(); g.translate(sx + sw / 2, top + 280); g.scale(a, a);
      const bad = !!D.bad; // conflict verdict (ProductFitPanel: "Contains <allergen>, which you avoid")
      g.fillStyle = bad ? '#fef2f2' : '#f0fdf4'; rr(g, -bw2 / 2, -56, bw2, 112, 22); g.fill(); g.lineWidth = 4; g.strokeStyle = bad ? '#fecaca' : '#bbf7d0'; g.stroke();
      g.fillStyle = bad ? '#fee2e2' : '#dcfce7'; g.beginPath(); g.arc(-bw2 / 2 + 60, 0, 26, 0, 7); g.fill();
      g.strokeStyle = bad ? '#b91c1c' : '#15803d'; g.lineWidth = 6; g.lineCap = 'round'; g.beginPath();
      if (bad) { g.moveTo(-bw2 / 2 + 50, -10); g.lineTo(-bw2 / 2 + 70, 10); g.moveTo(-bw2 / 2 + 70, -10); g.lineTo(-bw2 / 2 + 50, 10); } else { g.moveTo(-bw2 / 2 + 48, 0); g.lineTo(-bw2 / 2 + 57, 10); g.lineTo(-bw2 / 2 + 73, -9); }
      g.stroke();
      g.fillStyle = bad ? '#7f1d1d' : '#14532d'; g.font = bad ? '700 26px Manrope' : '700 30px Manrope'; g.fillText(D.verdict ?? 'Meets every filter', -bw2 / 2 + 104, 2);
      g.restore();
    }
  }
  // taps
  for (const t of P.taps || []) { const age = f - t.f, p = POS[t.id]; if (p && age >= 0 && age <= 14) tapRing(g, p[0], p[1], age); }
  g.restore(); g.restore();
}

// ---------------- "Find where to buy" (product locator search with radius; app: tabs/search/product-search.tsx) ----------------
/** C: { typeA, typeB, text, submitF, storesF, sortF, radius, product:{name,kind,sub}, matches:[{name,kind,sub}], stores:[{name,addr,aisle,price,dist,brand}], hi:[f0,f1,name] } */
export function drawWhere(g, sx, sy, sw, sh, f, C) {
  g.save(); g.beginPath(); g.rect(sx, sy + 62, sw, sh - 62); g.clip();
  g.fillStyle = '#fffaf5'; g.fillRect(sx, sy + 62, sw, sh - 62);
  const X = sx + 26, Wd = sw - 52; let y = sy + 100;
  // header: pin + title
  g.fillStyle = ORANGE; g.beginPath(); g.arc(X + 12, y - 4, 11, Math.PI, 0); g.lineTo(X + 12, y + 14); g.closePath(); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(X + 12, y - 4, 4, 0, 7); g.fill();
  g.fillStyle = '#7c2d12'; g.font = '700 32px Manrope'; g.textBaseline = 'middle'; g.textAlign = 'left'; g.fillText('Find where to buy', X + 34, y);
  y += 44;
  // address field + helper
  g.fillStyle = '#ffffff'; rr(g, X, y, Wd, 54, 14); g.fill(); g.lineWidth = 3; g.strokeStyle = '#fed7aa'; g.stroke();
  g.fillStyle = '#d97706'; g.font = '600 22px Manrope'; g.fillText('Search an address', X + 18, y + 28);
  y += 72; g.fillStyle = GREY; g.font = '600 19px Manrope'; g.fillText('Using your current location.', X, y); y += 26;
  // brand chips
  const chips = ['All stores', 'H-E-B', 'Walmart', 'Whole Foods']; g.font = '600 20px Manrope'; let cx = X;
  chips.forEach((c, i) => { const w = g.measureText(c).width + 30, on = i === 0; g.fillStyle = on ? '#ffedd5' : '#ffffff'; rr(g, cx, y, w, 40, 20); g.fill(); g.lineWidth = 2.5; g.strokeStyle = on ? '#fb923c' : '#fed7aa'; g.stroke(); g.fillStyle = on ? '#7c2d12' : '#9a3412'; g.fillText(c, cx + 15, y + 21); cx += w + 8; });
  y += 52;
  // radius pills (equal width)
  const rads = [5, 10, 15, 20, 25], pw = (Wd - 4 * 8) / 5;
  rads.forEach((r, i) => { const px = X + i * (pw + 8), on = r === (f >= (C.radiusF ?? 0) ? C.radius : 10); g.fillStyle = on ? '#ffedd5' : '#ffffff'; rr(g, px, y, pw, 40, 20); g.fill(); g.lineWidth = 2.5; g.strokeStyle = on ? '#fb923c' : '#fed7aa'; g.stroke();
    g.fillStyle = on ? '#7c2d12' : '#9a3412'; g.font = '600 20px Manrope'; g.textAlign = 'center'; g.fillText(`${r} mi`, px + pw / 2, y + 21); g.textAlign = 'left'; POS['radius:' + r] = [px + pw / 2, y + 20]; });
  y += 54;
  const stores = f >= C.storesF;
  if (!stores) {
    // map with the radius circle, the blue you-are-here dot and store pins
    const mh = 230, mx = X, my = y; g.save(); rr(g, mx, my, Wd, mh, 18); g.clip();
    g.fillStyle = '#e8efe3'; g.fillRect(mx, my, Wd, mh);
    g.fillStyle = '#ffffff'; for (const [a, b, w2, h2] of [[0, 0.32, 1, 0.05], [0, 0.7, 1, 0.04], [0.28, 0, 0.05, 1], [0.68, 0, 0.04, 1]]) g.fillRect(mx + a * Wd, my + b * mh, w2 * Wd, h2 * mh);
    g.fillStyle = '#cfe3f2'; g.beginPath(); g.ellipse(mx + Wd * 0.88, my + mh * 0.15, 70, 30, 0.4, 0, 7); g.fill();
    const k = smooth((f - (C.radiusF ?? 0) + 2) / 10), R = 150 - 40 * k, ux = mx + Wd / 2, uy = my + mh / 2;
    g.fillStyle = 'rgba(251,146,60,0.16)'; g.beginPath(); g.arc(ux, uy, R, 0, 7); g.fill(); g.lineWidth = 3; g.strokeStyle = 'rgba(234,88,12,0.7)'; g.stroke();
    for (const [dx, dy, c] of [[-70, -40, '#e8483f'], [55, 30, '#e8483f'], [-30, 75, '#e8483f'], [90, -60, '#e8483f'], [-60, 20, '#4f8fd6'], [120, 80, '#4f8fd6']]) { const inR = Math.hypot(dx, dy) < R; g.globalAlpha = inR ? 1 : 0.35;
      g.fillStyle = c; g.beginPath(); g.arc(ux + dx, uy + dy - 10, 11, Math.PI, 0); g.lineTo(ux + dx, uy + dy + 4); g.closePath(); g.fill(); g.lineWidth = 2; g.strokeStyle = '#fff'; g.stroke(); g.globalAlpha = 1; }
    g.fillStyle = '#ffffff'; g.beginPath(); g.arc(ux, uy, 13, 0, 7); g.fill(); g.fillStyle = '#2f7cf6'; g.beginPath(); g.arc(ux, uy, 9, 0, 7); g.fill();
    g.restore(); y += mh + 14;
    // product search bar (input + button joined)
    const n = f < C.typeA ? 0 : Math.min(C.text.length, Math.floor((f - C.typeA) / Math.max(1, C.typeB - C.typeA) * C.text.length));
    g.fillStyle = '#ffffff'; rr(g, X, y, Wd - 70, 56, 14); g.fill(); g.lineWidth = 3; g.strokeStyle = '#fb923c'; g.stroke();
    g.fillStyle = n ? INKT : '#d97706'; g.font = '600 22px Manrope'; g.fillText(n ? C.text.slice(0, n) + (f < C.submitF && Math.floor(f / 8) % 2 ? '|' : '') : 'Search a product near you...', X + 16, y + 29);
    g.fillStyle = ORANGE; rr(g, X + Wd - 64, y, 64, 56, 14); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 4; g.beginPath(); g.arc(X + Wd - 35, y + 25, 10, 0, 7); g.moveTo(X + Wd - 28, y + 32); g.lineTo(X + Wd - 20, y + 40); g.stroke();
    POS.input = [X + 140, y + 28]; POS.search = [X + Wd - 32, y + 28]; y += 72;
    if (f >= C.submitF) {
      const a = clamp01((f - C.submitF) / 8); g.globalAlpha = a;
      g.fillStyle = INKT; g.font = '700 24px Manrope'; g.fillText(`Matches · ${C.matches.length}`, X, y + 4); y += 26;
      C.matches.forEach((m, i) => { const ry = y + i * 96; const hi = C.matchHi && f >= C.matchHi && i === 0;
        g.fillStyle = hi ? '#fff7ed' : '#ffffff'; rr(g, X, ry, Wd, 86, 16); g.fill(); g.lineWidth = hi ? 4 : 2.5; g.strokeStyle = hi ? ORANGE : '#e5e7eb'; g.stroke();
        productIcon(g, m.kind, X + 46, ry + 43, 0.8); g.fillStyle = INKT; g.font = '700 23px Manrope'; g.fillText(m.name, X + 92, ry + 30); g.fillStyle = GREY; g.font = '600 19px Manrope'; g.fillText(m.sub, X + 92, ry + 60);
        POS['match:' + i] = [X + Wd / 2, ry + 43]; });
      g.globalAlpha = 1;
    }
  } else {
    // stores pane: product header, count + Nearest/Cheapest, store rows
    y = sy + 150; const s0 = easeOut((f - C.storesF) / 10), ox = (1 - s0) * sw; g.save(); g.translate(ox, 0); g.fillStyle = '#fffaf5'; g.fillRect(sx, y - 8, sw, sh);
    g.fillStyle = '#fff7ed'; rr(g, X, y, Wd, 92, 16); g.fill(); g.lineWidth = 2.5; g.strokeStyle = '#fed7aa'; g.stroke();
    g.fillStyle = ORANGE; rr(g, X + 12, y + 22, 48, 48, 12); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 4; g.beginPath(); g.moveTo(X + 44, y + 36); g.lineTo(X + 30, y + 46); g.lineTo(X + 44, y + 56); g.stroke();
    productIcon(g, C.product.kind, X + 100, y + 46, 0.7);
    g.fillStyle = '#9a3412'; g.font = '600 18px Manrope'; g.fillText('Showing stores for', X + 140, y + 30); g.fillStyle = INKT; g.font = '700 22px Manrope'; g.fillText(C.product.name, X + 140, y + 60);
    y += 108;
    g.fillStyle = INKT; g.font = '700 24px Manrope'; g.fillText(`${C.stores.length} stores`, X, y + 20);
    const cheap = f >= C.sortF;
    [['Nearest', !cheap], ['Cheapest', cheap]].forEach(([l, on], i) => { const px = X + Wd - 290 + i * 150; g.fillStyle = on ? '#ffedd5' : '#ffffff'; rr(g, px, y, 140, 40, 20); g.fill(); g.lineWidth = 2.5; g.strokeStyle = on ? '#fb923c' : '#fed7aa'; g.stroke();
      g.fillStyle = on ? '#7c2d12' : '#9a3412'; g.font = '600 20px Manrope'; g.textAlign = 'center'; g.fillText(l, px + 70, y + 21); g.textAlign = 'left'; POS['sort:' + l] = [px + 70, y + 20]; });
    y += 56;
    const byD = [...C.stores].sort((a, b) => a.dist - b.dist), byP = [...C.stores].sort((a, b) => a.price - b.price || a.dist - b.dist), k = smooth((f - C.sortF - 2) / 12), RH = 120;
    for (const st of C.stores) { const i0 = byD.indexOf(st), i1 = byP.indexOf(st), ry = y + (i0 + (i1 - i0) * (cheap ? k : 0)) * RH;
      const hi = C.hi && f >= C.hi[0] && f <= C.hi[1] && st.name === C.hi[2];
      g.fillStyle = hi ? '#fff7ed' : '#ffffff'; rr(g, X, ry, Wd, RH - 12, 16); g.fill(); g.lineWidth = hi ? 5 : 2.5; g.strokeStyle = hi ? ORANGE : '#e5e7eb'; g.stroke();
      const tx = st.logo ? X + 112 : X + 18; // store logo as the row icon (real brand-logo PNG)
      if (st.logo) { const lw = 82, lh = lw * st.logo.naturalHeight / Math.max(1, st.logo.naturalWidth); g.drawImage(st.logo, X + 16, ry + (RH - 12) / 2 - lh / 2, lw, lh); }
      g.fillStyle = INKT; g.font = '700 22px Manrope'; g.fillText(st.name, tx, ry + 28); g.fillStyle = GREY; g.font = '600 18px Manrope'; g.fillText(`${st.addr} · ${st.dist} mi`, tx, ry + 56);
      if (st.aisle) { g.fillStyle = '#c2410c'; g.font = '700 18px Manrope'; g.fillText(`Aisle: ${st.aisle}`, tx, ry + 86); }
      g.textAlign = 'right'; g.fillStyle = ORANGE; g.font = '700 30px Manrope'; g.fillText(`$${st.price.toFixed(2)}`, X + Wd - 18, ry + 34);
      const bc = st.brand === 'Walmart' ? ['#dbeafe', '#1e40af'] : ['#fee2e2', '#b91c1c']; g.font = '700 16px Manrope'; const bw = g.measureText(st.brand).width + 20;
      g.fillStyle = bc[0]; rr(g, X + Wd - 18 - bw, ry + 62, bw, 30, 15); g.fill(); g.fillStyle = bc[1]; g.textAlign = 'center'; g.fillText(st.brand, X + Wd - 18 - bw / 2, ry + 78); g.textAlign = 'left'; }
    g.restore();
  }
  g.restore();
}
