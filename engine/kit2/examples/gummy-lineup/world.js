// The Gummy Bears Did It (Dec 29, vegan) — police lineup room (NEW set).
// Lineup room (z < 0): back wall (face z -3.8) with height-chart lines (decal strips 3 cm proud), a white ruler board with the
// feet numbers between the suspects, numbered placards 1 and 2 above the suspects, a bright fluorescent fixture overhead.
// The suspects (hero props, one look everywhere, faces painted on the wrappers): #1 a giant dark-chocolate bar (x -0.5),
// #2 a giant bag of gummy bears (x +0.55) with three 3D gummy bears standing at its front-right corner.
// Observation room (z > 0) behind the one-way window (opening x ±1.7, y 0.84..2.45 in the wall at z 0): a counter ledge
// (top 0.90) on the observation side, Imani's phone and her box of Bunny Fruit Snacks lie on it; dark slate walls, a door, a clock.
// Textured faces are box faces (material arrays), so there are no decal planes to flicker.
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import * as P from './paint.js';
import { ctex as ctex0 } from './paint.js';
import { fontsReady } from './ui.js';
const LATE = [];
const ctex = (key, w, h, draw, rep) => { const t = ctex0(key, w, h, draw, rep); LATE.push([t, draw]); return t; };
fontsReady.then(() => { for (const [t, draw] of LATE) { const c = t.image, g = c.getContext('2d'); g.clearRect(0, 0, c.width, c.height); draw(g, c.width, c.height); t.needsUpdate = true; } });
export const TEXTPROPS = [];
const G = new THREE.Group(); scene.add(G);
const cyl = (g, r0, r1, h, c, x, y, z, o = {}, seg = 18) => add(g, new THREE.CylinderGeometry(r0, r1, h, seg), typeof c === 'string' ? mat(c) : c, x, y + h / 2, z, o);
/** box with a texture on its +z face only (BoxGeometry face order +x,-x,+y,-y,+z,-z) */
function texBox(parent, x, y, z, sx, sy, sz, side, front, back = null) {
  const s = mat(side), m = [s, s, s, s, mat('#ffffff', front), back ? mat('#ffffff', back) : s];
  const me = new THREE.Mesh(new THREE.BoxGeometry(sx, sy, sz), m); me.position.set(x, y, z); me.castShadow = true; me.receiveShadow = true; parent.add(me); return me;
}
// ---------------- floors, walls ----------------
box(G, mat('#ffffff', P.tiles('#b9bec6', '#9aa0aa', 6)), -2.6, -0.1, -4.0, 5.2, 0.1, 4.0, 1.2, { cast: false });   // lineup floor (z -2.8..0)
box(G, mat('#ffffff', P.carpet('#3a4256')), -2.6, -0.1, 0, 5.2, 0.1, 3.0, 1.0, { cast: false });                     // observation carpet
const LWALL = mat('#ffffff', P.plaster('#cfd5dc', 'lineupW'));
box(G, LWALL, -2.6, 0, -4.0, 5.2, 3.3, 0.2, 2.5, { cast: false });                   // back wall, face z -3.8
for (const x of [-2.6, 2.4]) box(G, LWALL, x, 0, -4.0, 0.2, 3.3, 4.0, 2.5, { cast: false });   // side walls
box(G, mat('#e7eaee'), -2.6, 3.2, -4.0, 5.2, 0.1, 7.0, 0, { cast: false });           // ceiling over both rooms
// height chart: thin dark strips 3 cm in front of the wall, a heavier line every foot; feet numbers on the ruler board
const FT = 0.3048, LINE = mat('#3b4250'), LINE2 = mat('#6b7382');
for (let i = 4; i <= 16; i++) { const y = i * FT / 2, major = i % 2 === 0; box(G, major ? LINE : LINE2, -2.35, y - (major ? 0.009 : 0.005), -3.77, 4.7, major ? 0.018 : 0.01, 0.012, 0, { cast: false }); }
const rulerTex = ctex('ruler', 128, 640, (g, w, h) => { g.fillStyle = '#f7f7f2'; g.fillRect(0, 0, w, h); g.fillStyle = '#2b2f3a'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '60px Archivo, sans-serif';
  // board spans y 0.78..1.95 m; numbers at 3'..6'
  for (let ft = 3; ft <= 6; ft++) { const y = ft * FT, py = h * (1 - (y - 0.78) / 1.17); g.fillText(ft + "'", w / 2, py + 2); g.fillRect(8, py - 40, w - 16, 4); }
  g.lineWidth = 8; g.strokeStyle = '#2b2f3a'; g.strokeRect(4, 4, w - 8, h - 8); });
export const RULER = texBox(G, -0.06, 0.78 + 0.585, -3.73, 0.2, 1.17, 0.03, '#f7f7f2', rulerTex);
TEXTPROPS.push({ name: 'ruler', obj: RULER, set: 'lineup' });
// numbered placards above each suspect
const plac = (n) => ctex('plac' + n, 256, 256, (g, w, h) => { g.fillStyle = '#1f2533'; g.fillRect(0, 0, w, h); g.fillStyle = '#ffffff'; g.fillRect(14, 14, w - 28, h - 28);
  g.fillStyle = '#1f2533'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '190px Archivo, sans-serif'; g.fillText(String(n), w / 2, h / 2 + 10); });
export const SUS = { c: [-0.72, -3.25], g: [0.76, -3.25] };
const P1 = texBox(G, SUS.c[0], 1.72, -3.73, 0.3, 0.3, 0.03, '#1f2533', plac(1)); TEXTPROPS.push({ name: 'placard1', obj: P1, set: 'lineup' });
const P2 = texBox(G, SUS.g[0], 1.72, -3.73, 0.3, 0.3, 0.03, '#1f2533', plac(2)); TEXTPROPS.push({ name: 'placard2', obj: P2, set: 'lineup' });
// fluorescent fixture: housing + glowing diffuser, on two rods from the ceiling
box(G, mat('#8a909c'), -1.25, 2.86, -3.0, 2.5, 0.08, 0.34);
box(G, flat('#fffbe8'), -1.2, 2.83, -2.97, 2.4, 0.04, 0.28, 0, { cast: false });
for (const x of [-1.0, 1.0]) box(G, mat('#6b7280'), x - 0.01, 2.94, -2.84, 0.02, 0.26, 0.02);
// ---------------- the one-way window wall (z -0.06..0.06), opening x ±1.7, y 0.84..2.45 ----------------
const FWALL = mat('#ffffff', P.plaster('#c3c9d1', 'glassW'));
box(G, FWALL, -2.6, 0, -0.06, 5.2, 0.84, 0.12, 2.5, { cast: false });
box(G, FWALL, -2.6, 2.45, -0.06, 5.2, 0.75, 0.12, 2.5, { cast: false });
for (const x of [-2.6, 1.7]) box(G, FWALL, x, 0.84, -0.06, 0.9, 1.61, 0.12, 2.5, { cast: false });
const TRIM = mat('#2d3340');
box(G, TRIM, -1.77, 2.435, -0.09, 3.54, 0.085, 0.18); box(G, TRIM, -1.77, 0.775, -0.09, 3.54, 0.055, 0.18); // trims overlap the wall edges (no shared planes)
for (const x of [-1.77, 1.685]) box(G, TRIM, x, 0.83, -0.09, 0.085, 1.605, 0.18);
// glass glints in the top corners (thin strips in the glass plane, clear of the faces)
const GL = flat('#eef6ff');
for (const [x, y, r] of [[-1.45, 2.22, 0.75], [-1.3, 2.25, 0.75], [1.42, 2.2, 0.75]]) add(G, new THREE.BoxGeometry(0.03, 0.34, 0.004), GL, x, y, 0, { rz: r, cast: false, recv: false });
// counter ledge on the observation side (top 0.90), sticking out 2 cm on the lineup side as a sill
export const LEDGE = { top: 0.9, z: 0.24 };
box(G, mat('#ffffff', P.wood('#8a6a4c', '#6b4f36', 'ledge')), -1.7, 0.84, -0.08, 3.4, 0.06, 0.5);
box(G, mat('#4a5163'), -1.7, 0, 0.06, 3.4, 0.84, 0.32, 0, { cast: false }); // cabinet under the ledge
// ---------------- observation room (dark slate) ----------------
const OWALL = mat('#ffffff', P.plaster('#4a5468', 'obsW'));
box(G, OWALL, -2.6, 0, 2.8, 5.2, 3.3, 0.2, 2.5, { cast: false });
for (const x of [-2.6, 2.4]) box(G, OWALL, x, 0, 0, 0.2, 3.3, 2.8, 2.5, { cast: false });
box(G, mat('#3a4150'), -0.55, 0, 2.72, 1.0, 2.15, 0.08);   // door frame
box(G, mat('#6f5a48'), -0.5, 0, 2.66, 0.9, 2.1, 0.08);      // door (6 cm proud)
cyl(G, 0.03, 0.03, 0.05, '#d9c27a', -0.15, 1.02, 2.6, { rx: Math.PI / 2 });
// wall clock (no numbers): rim + face + hands
{ const C = new THREE.Group(); C.position.set(1.05, 2.25, 2.74); G.add(C);
  add(C, new THREE.CylinderGeometry(0.2, 0.2, 0.05, 32), mat('#2d3340'), 0, 0, 0, { rx: Math.PI / 2 });
  add(C, new THREE.CylinderGeometry(0.17, 0.17, 0.02, 32), mat('#f4f1ea'), 0, 0, -0.03, { rx: Math.PI / 2 });
  for (let i = 0; i < 12; i++) add(C, new THREE.BoxGeometry(0.015, 0.035, 0.01), mat('#2d3340'), 0.14 * Math.sin(i * Math.PI / 6), 0.14 * Math.cos(i * Math.PI / 6), -0.075, { rz: -i * Math.PI / 6 });
  add(C, new THREE.BoxGeometry(0.014, 0.1, 0.008), mat('#2d3340'), 0.03, 0.035, -0.09, { rz: -0.7 });
  add(C, new THREE.BoxGeometry(0.01, 0.13, 0.008), mat('#c0262d'), -0.04, -0.05, -0.12, { rz: 2.5 }); }
// filing cabinet + water cooler in the observation room
box(G, mat('#7b8496'), 1.55, 0, 2.2, 0.5, 1.3, 0.55); for (const y of [0.35, 0.75, 1.12]) box(G, mat('#5b6374'), 1.62, y, 2.17, 0.36, 0.04, 0.04);
cyl(G, 0.16, 0.16, 0.95, '#e8ecf2', -1.75, 0, 2.35); cyl(G, 0.14, 0.12, 0.38, '#9fd0f0', -1.75, 0.95, 2.35);
// ---------------- suspect #1: giant dark-chocolate bar ----------------
const chocFront = ctex('chocFront', 512, 1024, (g, w, h) => { g.fillStyle = '#3b1f14'; g.fillRect(0, 0, w, h); g.fillStyle = '#d4a72c'; g.fillRect(0, 70, w, 22); g.fillRect(0, h - 92, w, 22);
  g.fillStyle = '#f4e3c3'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '104px Archivo, sans-serif'; g.fillText('DARK', w / 2, 200);
  g.font = '74px Archivo, sans-serif'; g.fillText('CHOCOLATE', w / 2, 300);
  g.fillStyle = '#d4a72c'; g.font = '800 46px Manrope, sans-serif'; g.fillText('72% CACAO', w / 2, 380);
  // stoic suspect face: level brows, dot eyes, flat mouth
  g.fillStyle = '#f4e3c3'; for (const x of [180, 332]) { g.beginPath(); g.arc(x, 600, 30, 0, 7); g.fill(); g.fillRect(x - 46, 540, 92, 14); }
  g.fillStyle = '#1a0d08'; for (const x of [180, 332]) { g.beginPath(); g.arc(x + 4, 604, 15, 0, 7); g.fill(); }
  g.fillStyle = '#f4e3c3'; g.fillRect(196, 720, 120, 14); });
const chocBack = ctex('chocBack', 256, 512, (g, w, h) => { g.fillStyle = '#3b1f14'; g.fillRect(0, 0, w, h); g.fillStyle = '#d4a72c'; g.fillRect(0, 35, w, 11); g.fillRect(0, h - 46, w, 11);
  g.fillStyle = '#5a3424'; for (let i = 0; i < 6; i++) g.fillRect(40, 140 + i * 40, 176, 12); });
export const CHOC = new THREE.Group(); G.add(CHOC); CHOC.position.set(SUS.c[0], 0, SUS.c[1]);
{ const CW = 0.5, WH = 1.02, D = 0.12;
  const wrap = texBox(CHOC, 0, WH / 2, 0, CW, WH, D, '#2e1810', chocFront, chocBack); TEXTPROPS.push({ name: 'chocLabel', obj: wrap, set: 'lineup', front: true });
  box(CHOC, mat('#c9ccd2'), -CW / 2 - 0.004, WH - 0.02, -D / 2 - 0.004, CW + 0.008, 0.07, D + 0.008); // foil peeled back
  box(CHOC, mat('#4a2616'), -CW / 2 + 0.01, WH + 0.05, -D / 2 + 0.01, CW - 0.02, 0.2, D - 0.02);     // the chocolate itself
  for (let r = 0; r < 2; r++) for (let c = 0; c < 4; c++) box(CHOC, mat('#5c3220'), -CW / 2 + 0.03 + c * 0.112, WH + 0.07 + r * 0.09, D / 2 - 0.0, 0.095, 0.075, 0.03);
  for (let r = 0; r < 2; r++) for (let c = 0; c < 4; c++) box(CHOC, mat('#5c3220'), -CW / 2 + 0.03 + c * 0.112, WH + 0.07 + r * 0.09, -D / 2 - 0.03, 0.095, 0.075, 0.03); }
export const CHOC_TOP = 1.27;
// ---------------- suspect #2: giant bag of gummy bears (+ three gummy bears beside it) ----------------
const bear = (g, x, y, s, c) => { g.fillStyle = c; g.strokeStyle = '#2a1630'; g.lineWidth = 5 * s;
  const e = (cx, cy, rx, ry) => { g.beginPath(); g.ellipse(x + cx * s, y + cy * s, rx * s, ry * s, 0, 0, 7); g.fill(); g.stroke(); };
  e(-17, -38, 10, 10); e(17, -38, 10, 10); e(0, 18, 26, 30); e(-26, 8, 9, 13); e(26, 8, 9, 13); e(-14, 44, 11, 10); e(14, 44, 11, 10); e(0, -22, 22, 19);
  g.fillStyle = '#2a1630'; g.beginPath(); g.arc(x - 7 * s, y - 24 * s, 3 * s, 0, 7); g.arc(x + 7 * s, y - 24 * s, 3 * s, 0, 7); g.fill(); };
const bagFront = ctex('bagFront', 640, 1024, (g, w, h) => { g.fillStyle = '#f06ea9'; g.fillRect(0, 0, w, h); g.fillStyle = '#ffd84a'; g.fillRect(0, 70, w, 220);
  g.fillStyle = '#c2185b'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '112px Archivo, sans-serif'; g.fillText('GUMMY', w / 2, 140); g.fillText('BEARS', w / 2, 238);
  // innocent face: big shiny eyes, tiny smile, blush
  for (const x of [220, 420]) { g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(x, 480, 62, 72, 0, 0, 7); g.fill(); g.lineWidth = 8; g.strokeStyle = '#2a1630'; g.stroke();
    g.fillStyle = '#2a1630'; g.beginPath(); g.ellipse(x + 6, 496, 40, 48, 0, 0, 7); g.fill(); g.fillStyle = '#ffffff'; g.beginPath(); g.arc(x + 20, 474, 15, 0, 7); g.fill(); g.beginPath(); g.arc(x - 8, 518, 7, 0, 7); g.fill(); }
  g.fillStyle = 'rgba(255,255,255,0.35)'; for (const x of [150, 490]) { g.beginPath(); g.ellipse(x, 590, 40, 22, 0, 0, 7); g.fill(); }
  g.strokeStyle = '#2a1630'; g.lineWidth = 9; g.lineCap = 'round'; g.beginPath(); g.arc(320, 590, 34, 0.25 * Math.PI, 0.75 * Math.PI); g.stroke();
  // window of bears at the bottom
  g.fillStyle = 'rgba(255,255,255,0.55)'; g.beginPath(); g.ellipse(320, 820, 250, 120, 0, 0, 7); g.fill();
  [[200, 820, '#e8483f'], [320, 800, '#56a85e'], [440, 820, '#f2c14e'], [260, 870, '#f2a02c'], [380, 870, '#e8483f']].forEach(([x, y, c]) => bear(g, x, y, 0.9, c)); });
export const BAG = new THREE.Group(); G.add(BAG); BAG.position.set(SUS.g[0], 0, SUS.g[1]);
{ const BW = 0.62, BH = 0.96, D = 0.24;
  const body = texBox(BAG, 0, BH / 2, 0, BW, BH, D, '#e05a98', bagFront); TEXTPROPS.push({ name: 'bagLabel', obj: body, set: 'lineup', front: true });
  box(BAG, mat('#c2185b'), -BW / 2 - 0.01, BH, -0.04, BW + 0.02, 0.08, 0.08);                                   // crimped seal
  for (let i = 0; i < 12; i++) add(BAG, new THREE.ConeGeometry(0.03, 0.04, 4), mat('#c2185b'), -BW / 2 + 0.03 + i * 0.051, BH + 0.1, 0, { ry: Math.PI / 4 }); }
export const BAG_TOP = 1.06;
// three 3D gummy bears standing beside the bag (on the floor, the lineup line)
function gummyBear(col, s = 1) { const B = new THREE.Group(), m = mat(col);
  const e = (r, x, y, z, sx = 1, sy = 1, sz = 1) => { const me = add(B, new THREE.SphereGeometry(r, 16, 12), m, x, y, z); me.scale.set(sx, sy, sz); return me; };
  e(0.07, 0, 0.115, 0, 1, 1.15, 0.85); e(0.055, 0, 0.225, 0, 1, 0.92, 0.85); e(0.022, -0.04, 0.27, 0); e(0.022, 0.04, 0.27, 0);
  e(0.028, -0.07, 0.14, 0.0, 1, 1.4, 1); e(0.028, 0.07, 0.14, 0, 1, 1.4, 1); e(0.03, -0.035, 0.03, 0.0, 1, 1, 1.2); e(0.03, 0.035, 0.03, 0, 1, 1, 1.2);
  for (const x of [-0.02, 0.02]) add(B, new THREE.SphereGeometry(0.008, 8, 6), mat('#2a1630'), x, 0.235, 0.045);
  B.scale.setScalar(s); return B; }
export const BEARS = [['#e8483f', 0.92, -3.0], ['#56a85e', 1.08, -3.06], ['#f2c14e', 1.0, -2.88]].map(([c, x, z]) => { const b = gummyBear(c, 1.1); b.position.set(x, 0, z); b.rotation.y = (x - 1.0) * -1.5; G.add(b); return b; });
// ---------------- Imani's phone + box of Bunny Fruit Snacks on the ledge ----------------
export const PHONE_REST = [0.1, LEDGE.top + 0.006, 0.22];
export const phone = add(G, new THREE.BoxGeometry(0.075, 0.012, 0.15), mat('#2c2f38'), ...PHONE_REST, { ry: 0.25 });
const bunnyFront = ctex('bunnyFront', 512, 360, (g, w, h) => { g.fillStyle = '#5fae5a'; g.fillRect(0, 0, w, h); g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, 74);
  g.fillStyle = '#2f6b2c'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '800 52px Manrope, sans-serif'; g.fillText("ANNIE'S", w / 2, 40);
  g.fillStyle = '#ffffff'; g.font = '62px Archivo, sans-serif'; g.fillText('BUNNY', w / 2, 125); g.font = '44px Archivo, sans-serif'; g.fillText('FRUIT SNACKS', w / 2, 180);
  const bun = (x, y, c) => { g.fillStyle = c; g.strokeStyle = '#2a1630'; g.lineWidth = 4; for (const dx of [-11, 11]) { g.beginPath(); g.ellipse(x + dx, y - 34, 9, 22, dx * 0.02, 0, 7); g.fill(); g.stroke(); } g.beginPath(); g.ellipse(x, y, 26, 22, 0, 0, 7); g.fill(); g.stroke(); };
  [[110, 290, '#e8483f'], [205, 295, '#f2a02c'], [305, 290, '#c39be0'], [400, 295, '#e8483f']].forEach(([x, y, c]) => bun(x, y, c)); });
export const BUNNY = new THREE.Group(); G.add(BUNNY);
{ const b = texBox(BUNNY, 0, 0.09, 0, 0.25, 0.18, 0.07, '#4f9a4a', bunnyFront, bunnyFront); TEXTPROPS.push({ name: 'bunnyBox', obj: b, set: 'lineup' }); }
export const BUNNY_REST = [0.5, LEDGE.top, 0.2];
export const SETS = { lineup: { group: G, light: { dir: [0.25, 0.9, 0.45], tgt: [0, 0, -1.6], lit: [1.4, 1.36, 1.3], shade: [0.6, 0.6, 0.72], lift: [0.04, 0.04, 0.05], bg: '#2a2f3a', sat: 1.04, tint: '#ffffff' } } };
/** st.phoneAt {p, rx, ry, sc} | st.phoneGone ; st.bunnyAt {p, ry} */
export function setWorld(st, f = 0) {
  // suspect idle life (cameras on the lineup are static so the height chart never shimmers): the bar and the bag breathe and
  // sway a touch on their bases, the gummy bears bob in turn
  const t = f / 30;
  CHOC.rotation.z = 0.02 * Math.sin(t * 2.1); CHOC.scale.set(1, 1 + 0.012 * Math.sin(t * 3.3), 1);
  BAG.rotation.z = 0.025 * Math.sin(t * 2.6 + 1); BAG.scale.set(1 + 0.01 * Math.sin(t * 3.0 + 2), 1 + 0.014 * Math.sin(t * 3.0), 1);
  BEARS.forEach((b, i) => { b.position.y = 0.025 * Math.max(0, Math.sin(t * 5 + i * 2.1)); b.rotation.z = 0.06 * Math.sin(t * 4 + i); });
  phone.rotation.order = 'YXZ'; phone.visible = !st.phoneGone;
  if (st.phoneAt) { phone.position.set(...st.phoneAt.p); phone.rotation.set(st.phoneAt.rx, st.phoneAt.ry, 0); phone.scale.setScalar(st.phoneAt.sc || 1); }
  else { phone.position.set(...PHONE_REST); phone.rotation.set(0, 0.25, 0); phone.scale.setScalar(1); }
  const b = st.bunnyAt; BUNNY.position.set(...(b ? b.p : BUNNY_REST)); BUNNY.rotation.set(0, b ? b.ry : Math.PI + 0.15, 0);
}
