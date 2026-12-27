// Fruit Snacks Are Up 300% (Dec 28, halal) — middle-school cafeteria (adapted from examples/bulk-bowl), group F at x 0.
// Main lunch table centred x 0, z 0: top 0.68, x -1.5..1.5, z -0.45..0.45; benches both sides (top 0.42): far bench z -1.05..-0.73,
// near bench z 0.73..1.05. Kids sit on the far bench facing +z (card on the floor at z -0.70, op.seat = 0.42 / scale).
// Background: serving counter + menu board on the back wall, a second lunch table at the back left, a hand-made TRADING FLOOR banner.
// Hero props: the gummy-bear bag (held / slid back), the six-pack carton of YumEarth fruit snacks (carried / on the table).
import * as THREE from 'three';
import { scene, mat, flat, box, add } from './engine.js';
import { label } from './sets.js';
import * as P from './paint.js';
import { ctex } from './paint.js';
export const TEXTPROPS = [];
const reg = (name, set, obj, opt = {}) => { TEXTPROPS.push({ name, set, obj, ...opt }); return obj; };
const cyl = (G, r0, r1, h, c, x, y, z, o = {}) => add(G, new THREE.CylinderGeometry(r0, r1, h, 20), mat(c), x, y + h / 2, z, o);
const sph = (G, r, c, x, y, z) => add(G, new THREE.SphereGeometry(r, 14, 10), mat(c), x, y, z);

const F = new THREE.Group(); scene.add(F);
box(F, mat('#ffffff', P.tiles('#f4ecd8', '#d9c9a8', 4)), -7, -0.1, -3.4, 14, 0.1, 12, 2.4, { cast: false });
box(F, mat('#ffffff', P.plaster('#f6d8a8', 'cafw')), -7, 0, -3.6, 14, 3.2, 0.2, 2.5, { cast: false });
box(F, mat('#ffffff', P.plaster('#efc98f', 'cafw2')), -7.2, 0, -3.6, 0.2, 3.2, 12, 2.5, { cast: false });
box(F, mat('#ffffff', P.plaster('#efc98f', 'cafw2')), 7, 0, -3.6, 0.2, 3.2, 12, 2.5, { cast: false });
box(F, mat('#2a9d8f'), -7, 0, -3.4, 14, 0.9, 0.04, 0, { cast: false }); // wainscot band, 4 cm proud
// serving counter (back right) + trays of food
box(F, mat('#ffffff', P.cabinet('#4f8fd6')), 1.2, 0, -3.1, 3.6, 0.88, 0.62);
box(F, mat('#c9ccd2'), 1.15, 0.88, -3.14, 3.7, 0.04, 0.7);
for (const x of [1.25, 2.7, 4.15]) box(F, mat('#c9ccd2'), x, 0.92, -3.06, 0.03, 0.5, 0.03);
box(F, mat('#c9ccd2'), 1.25, 1.42, -3.06, 2.93, 0.03, 0.03);
const FOOD = ['#e9a23b', '#d64545', '#7cc36a', '#f2c14e'];
for (let i = 0; i < 4; i++) { const x = 1.4 + i * 0.7;
  box(F, mat('#8d949c'), x, 0.92, -3.02, 0.6, 0.04, 0.46);
  for (let j = 0; j < 7; j++) sph(F, 0.05, FOOD[i], x + 0.1 + (j % 4) * 0.13, 0.98, -2.9 + Math.floor(j / 4) * 0.18); }
const menu = ctex('cafmenuTF', 256, 340, (g, w, h) => { g.fillStyle = '#2b2e36'; g.fillRect(0, 0, w, h); g.fillStyle = '#ffd84a'; g.font = 'bold 34px sans-serif'; g.textAlign = 'center'; g.fillText('LUNCH', w / 2, 46);
  g.font = 'bold 26px sans-serif'; g.fillStyle = '#ffffff'; ['RICE BOWL', 'TACOS', 'SOUP', 'SALAD', 'FRUIT'].forEach((t, i) => g.fillText(t, w / 2, 100 + i * 50));
  g.strokeStyle = '#c9ccd2'; g.lineWidth = 8; g.strokeRect(4, 4, w - 8, h - 8); });
reg('menu', 'cafe', add(F, new THREE.PlaneGeometry(0.62, 0.82), flat('#ffffff', menu), 5.4, 1.9, -3.34, { cast: false, recv: false }));
// hand-made TRADING FLOOR banner on the back wall behind the table (paper, 5 cm off the wall), crayon arrows
const ban = ctex('tfbanner', 1024, 256, (g, w, h) => { g.fillStyle = '#fffaf0'; g.fillRect(0, 0, w, h); g.strokeStyle = '#2a9d8f'; g.lineWidth = 14; g.strokeRect(10, 10, w - 20, h - 20);
  g.font = 'bold 120px "Arial Black", Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#e8483f'; g.fillText('TRADING FLOOR', w / 2, h / 2 + 6);
  });
export const BANNER = reg('trading floor banner', 'cafe', add(F, new THREE.PlaneGeometry(1.6, 0.4), flat('#ffffff', ban), -0.05, 2.42, -3.33, { cast: false, recv: false }));
// pennant bunting across the back wall
for (let i = 0; i < 12; i++) { const x = -6.05 + i * 1.1; add(F, new THREE.ConeGeometry(0.12, 0.26, 3), mat(['#e8483f', '#f2c14e', '#4f8fd6'][i % 3]), x, 2.98, -3.18, { rz: Math.PI, cast: false }); }
add(F, new THREE.CylinderGeometry(0.008, 0.008, 13.6, 6), mat('#2b2e36'), 0, 3.12, -3.18, { rz: Math.PI / 2, cast: false });
// lunch tables with two benches
const tw = mat('#ffffff', P.wood('#d9b28a', '#7a5532', 'ctableTF'));
export const TOP = 0.62, BENCH = 0.4;
function lunchTable(G, cx, cz, L = 3.0) {
  box(G, tw, cx - L / 2, TOP - 0.05, cz - 0.45, L, 0.05, 0.9, 0.8);
  for (const x of [-L / 2 + 0.15, L / 2 - 0.21]) box(G, mat('#5b616b'), cx + x, 0, cz - 0.06, 0.06, TOP - 0.05, 0.12);
  for (const z of [-0.89, 0.89]) { box(G, mat('#4f8fd6'), cx - L / 2, BENCH - 0.05, cz + z - 0.16, L, 0.05, 0.32);
    for (const x of [-L / 2 + 0.2, L / 2 - 0.26]) box(G, mat('#5b616b'), cx + x, 0, cz + z - 0.03, 0.06, BENCH - 0.05, 0.06); }
}
lunchTable(F, 0.0, 0, 3.2);
lunchTable(F, -3.4, -1.6, 2.6);
// background table: trays + milk cartons
for (const x of [-4.3, -3.6, -2.9]) { box(F, mat('#e8833a'), x - 0.2, TOP, -1.85, 0.4, 0.02, 0.3); sph(F, 0.06, '#e9a23b', x, TOP + 0.06, -1.72); box(F, mat('#ffffff'), x + 0.08, TOP, -1.8, 0.06, 0.11, 0.06); }
// trays on the main table in front of each seat (x -0.9, -0.3, 0.3, 0.9), with rice bowls / fruit
export const SEATS = [-0.8, 0.4, 1.1];
const TC = ['#e8833a', '#4f8fd6', '#56a85e', '#e8483f'];
SEATS.forEach((x, i) => { box(F, mat(TC[i]), x - 0.21, TOP, -0.3, 0.42, 0.02, 0.28);
  add(F, new THREE.SphereGeometry(0.07, 18, 8, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), mat('#ffffff'), x - 0.08, TOP + 0.09, -0.17);
  sph(F, 0.05, ['#f2c14e', '#e9a23b', '#7cc36a', '#d64545'][i], x - 0.08, TOP + 0.09, -0.17);
  sph(F, 0.04, '#e8483f', x + 0.1, TOP + 0.06, -0.2); box(F, mat('#ffffff'), x + 0.08, TOP + 0.02, -0.28, 0.06, 0.11, 0.06); });
// ---- hero props ----
// gummy-bear bag (pink, bear window) — a thin box with a printed front
const gumT = ctex('gumbag', 220, 280, (g, w, h) => { g.fillStyle = '#f06ea9'; g.fillRect(0, 0, w, h); g.fillStyle = '#ffd24a'; g.fillRect(0, 20, w, 16);
  g.fillStyle = '#ffffff'; g.textAlign = 'center'; g.font = 'bold 38px "Arial Black", Arial'; g.fillText('GUMMY', w / 2, 82); g.fillText('BEARS', w / 2, 124);
  const bear = (x, y, c) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, 18, 0, 7); g.arc(x - 14, y - 16, 8, 0, 7); g.arc(x + 14, y - 16, 8, 0, 7); g.fill(); g.beginPath(); g.ellipse(x, y + 26, 20, 22, 0, 0, 7); g.fill(); };
  g.fillStyle = '#fff3f8'; g.beginPath(); g.ellipse(w / 2, 205, 80, 56, 0, 0, 7); g.fill(); bear(80, 195, '#e8483f'); bear(140, 195, '#f2c14e'); });
export const GUM = { w: 0.17, h: 0.22 };
const gmat = mat('#f06ea9');
export const gumBag = reg('gummy bag', 'cafe', add(F, new THREE.BoxGeometry(GUM.w, GUM.h, 0.035), [gmat, gmat, gmat, gmat, flat('#ffffff', gumT), gmat], 0, 0, 0), { noCover: true });
// carton of six YumEarth fruit-snack packs: open kraft box with six pouches standing in two rows
const packT = ctex('yumpack', 128, 160, (g, w, h) => { g.fillStyle = '#7cc36a'; g.fillRect(0, 0, w, h); g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(w / 2, 70, 46, 36, 0, 0, 7); g.fill();
  g.fillStyle = '#e8483f'; g.beginPath(); g.arc(46, 70, 14, 0, 7); g.fill(); g.fillStyle = '#f2a02c'; g.beginPath(); g.arc(78, 72, 14, 0, 7); g.fill(); g.fillStyle = '#2f6b3f'; g.font = 'bold 26px "Arial Black", Arial'; g.textAlign = 'center'; g.fillText('YUM', w / 2, 140); });
export const CART = { w: 0.34, h: 0.1, d: 0.16 };
export const carton = new THREE.Group(); F.add(carton);
const kraft = mat('#c9965a');
box(carton, kraft, -CART.w / 2, 0, -CART.d / 2, CART.w, 0.012, CART.d);
for (const [x, z, sx, sz] of [[-CART.w / 2, -CART.d / 2, CART.w, 0.012], [-CART.w / 2, CART.d / 2 - 0.012, CART.w, 0.012], [-CART.w / 2, -CART.d / 2, 0.012, CART.d], [CART.w / 2 - 0.012, -CART.d / 2, 0.012, CART.d]]) box(carton, kraft, x, 0, z, sx, CART.h, sz);
const pm = mat('#7cc36a'), pf = flat('#ffffff', packT);
for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) add(carton, new THREE.BoxGeometry(0.095, 0.13, 0.03), [pm, pm, pm, pm, pf, pm], -0.105 + c * 0.105, 0.075 + (1 - r) * 0.012, -0.035 + r * 0.07, { rx: -0.12 });
// the other kids' trade goods (small 3D snack packs on the table, held up in shot 1/7 by toon props instead)
const LL = { dir: [-0.4, 0.85, 0.55], tgt: [0, 0, -1.0], lit: [1.42, 1.38, 1.32], shade: [0.64, 0.62, 0.8], lift: [0.035, 0.03, 0.05], bg: '#f6d8a8', sat: 1.08, tint: '#ffffff' };
export const SETS = { cafe: { group: F, light: LL } };
/** st.gum = {p:[x,y,z], ry, rx?} | null; st.carton = {p, ry} | null */
export function setWorld(st) {
  BANNER.visible = st.banner !== false;
  gumBag.visible = !!st.gum; if (st.gum) { gumBag.position.set(...st.gum.p); gumBag.rotation.set(st.gum.rx || 0, st.gum.ry || 0, st.gum.rz || 0); }
  carton.visible = !!st.carton; if (st.carton) { carton.position.set(...st.carton.p); carton.rotation.set(0, st.carton.ry || 0, 0); }
}
