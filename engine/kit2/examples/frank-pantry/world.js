// Frank's Pantry Is on the Market — Frank's kitchen (new, x 0). Back wall face z -3.4. Open pantry unit x -0.85..0.85
// (front edge z -2.95, back board face z -3.35, shelf tops 0.33/0.78/1.23/1.68/2.08). Hero shelf (1.23): 4 cracker boxes
// (red BUTTERY, later green SUPER SEED); shelf 1.68: 3 gold EXTRA BUTTERY boxes (later oat canisters). Counter + cabinets
// x -4.2..-1.8 (top 0.93, front z -2.76) where the sold stack waits. FOR SALE sign on a floor stand at x -1.95..-1.2, z -2.57.
// Window x 1.5..2.7 on the back wall. Fridge x 3.0..3.9.
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import * as P from './paint.js';
import { ctex } from './paint.js';
const G = new THREE.Group(); scene.add(G);
const cyl = (g, r0, r1, h, c, x, y, z, o = {}) => add(g, new THREE.CylinderGeometry(r0, r1, h, 20), typeof c === 'string' ? mat(c) : c, x, y + h / 2, z, o);
const sph = (g, r, c, x, y, z) => add(g, new THREE.SphereGeometry(r, 12, 9), mat(c), x, y, z);
function plant(x, z, s = 1) { cyl(G, 0.2 * s, 0.16 * s, 0.38 * s, '#c4673f', x, 0, z); for (let i = 0; i < 7; i++) sph(G, 0.19 * s, i % 2 ? '#3f8f4f' : '#56a85e', x + 0.17 * s * Math.cos(i * 0.9), (0.55 + 0.12 * (i % 3)) * s, z + 0.17 * s * Math.sin(i * 0.9)); }
// room
box(G, mat('#ffffff', P.wood('#b9875a', '#5a3b22', 'frfloor')), -7, -0.1, -3.4, 14, 0.1, 9, 1.2, { cast: false });
box(G, mat('#ffffff', P.plaster('#cfe0c8', 'frwall')), -7, 0, -3.6, 14, 3, 0.2, 2.5, { cast: false });
box(G, mat('#f6f3ec'), -7, 3.0, -3.6, 14, 0.1, 9, 0, { cast: false });
// counter + cabinets (left)
const cab = mat('#ffffff', P.cabinet('#e9a86a')), top = mat('#ffffff', P.wood('#e9dcc6', '#9c8a70', 'frtop'));
for (let i = 0; i < 4; i++) box(G, cab, -4.2 + i * 0.6, 0.08, -3.4, 0.6, 0.8, 0.6);
box(G, top, -4.25, 0.88, -3.42, 2.5, 0.05, 0.66, 0.6);
for (let i = 0; i < 4; i++) box(G, cab, -4.2 + i * 0.6, 1.62, -3.4, 0.6, 0.72, 0.36);
box(G, mat('#ffffff', P.tiles('#ffffff', '#c9d3d8', 6)), -4.2, 0.93, -3.4, 2.4, 0.2, 0.04, 0.6, { cast: false });
cyl(G, 0.12, 0.1, 0.22, '#e8483f', -3.9, 0.93, -3.15); cyl(G, 0.07, 0.07, 0.25, '#f2c14e', -3.55, 0.93, -3.2);
// pantry unit
const PW = mat('#ffffff', P.wood('#f4ecdc', '#b9a27e', 'frpan'));
box(G, mat('#ffffff', P.plaster('#f6e3b8', 'frback')), -0.85, 0, -3.37, 1.7, 2.32, 0.02, 0, { cast: false });
box(G, PW, -0.88, 0, -3.37, 0.03, 2.36, 0.42); box(G, PW, 0.85, 0, -3.37, 0.03, 2.36, 0.42);
box(G, PW, -0.88, 2.32, -3.37, 1.76, 0.04, 0.42);
export const SHELF = [0.3, 0.75, 1.2, 1.65, 2.05];
for (const y of SHELF) box(G, PW, -0.85, y, -3.35, 1.7, 0.03, 0.4);
const jarRow = (y, xs, cols) => xs.forEach((x, i) => { const c = cols[i % cols.length]; cyl(G, 0.07, 0.07, 0.22, mat('#ffffff', null), x, y, -3.12); cyl(G, 0.072, 0.072, 0.03, c, x, y + 0.22, -3.12); cyl(G, 0.06, 0.06, 0.12, c, x, y + 0.03, -3.12, {}); });
// bottom shelves: cans + jars; shelf 4: jars
for (let i = 0; i < 7; i++) { const x = -0.7 + i * 0.23; cyl(G, 0.065, 0.065, 0.16, ['#e8483f', '#4f8fd6', '#f2c14e', '#56a85e'][i % 4], x, 0.33, -3.1); cyl(G, 0.066, 0.066, 0.02, '#c9ccd2', x, 0.49, -3.1); }
for (let i = 0; i < 6; i++) { const x = -0.65 + i * 0.26; cyl(G, 0.06, 0.06, 0.13, ['#f4f1ea', '#e8833a', '#c39be0'][i % 3], x, 0.78, -3.12); cyl(G, 0.062, 0.062, 0.02, '#c9ccd2', x, 0.91, -3.12); }
jarRow(2.08, [-0.6, -0.3, 0.0, 0.3, 0.6], ['#e8483f', '#56a85e', '#f2c14e']);
// cracker boxes
const crk = (key, bg, band, t1, t2, fg = '#ffffff') => ctex('crk' + key, 200, 280, (g, w, h) => {
  g.fillStyle = bg; g.fillRect(0, 0, w, h); g.fillStyle = band; g.fillRect(0, 46, w, 64);
  g.fillStyle = fg; g.font = `bold ${t1.length > 8 ? 26 : 34}px sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t1, w / 2, 78);
  if (t2) { g.font = 'bold 26px sans-serif'; g.fillText(t2, w / 2, 26); }
  for (const [x, y] of [[66, 180], [134, 180], [100, 230]]) { g.fillStyle = key === 'grn' ? '#c9a36a' : '#e9b85a'; g.beginPath(); g.arc(x, y, 30, 0, 7); g.fill(); g.lineWidth = 4; g.strokeStyle = '#7a4a2a'; g.stroke();
    g.fillStyle = key === 'grn' ? '#3b2a24' : '#b5762a'; for (let k = 0; k < 5; k++) { g.beginPath(); g.arc(x + 14 * Math.cos(k * 1.3), y + 14 * Math.sin(k * 1.3), key === 'grn' ? 3.5 : 2.5, 0, 7); g.fill(); } }
  g.lineWidth = 8; g.strokeStyle = '#2a1630'; g.strokeRect(4, 4, w - 8, h - 8); });
const TEX = { red: crk('red', '#d63a3a', '#ffd24a', 'BUTTERY', 'CRACKERS', '#7a1f1f'), gold: crk('gold', '#f2b632', '#d63a3a', 'BUTTERY', 'EXTRA', '#ffffff'), grn: crk('grn', '#3f8f4f', '#f4ecd8', 'SUPER SEED', 'CRACKERS', '#2f6b3a') };
const SIDE = { red: '#b52f2f', gold: '#d99a22', grn: '#2f7a3f' };
export const BW = 0.2, BH = 0.28, BD = 0.07;
const crackerBox = (kind) => { const g = new THREE.Group(); const s = mat(SIDE[kind]);
  add(g, new THREE.BoxGeometry(BW, BH, BD), [s, s, s, s, mat('#ffffff', TEX[kind]), s], 0, BH / 2, 0); return g; };
export const SLOTS = [-0.55, -0.25, 0.05, 0.4]; // hero shelf x centres (top 1.23, z -3.1)
const reds = SLOTS.map((x) => { const b = crackerBox('red'); b.position.set(x, 1.23, -3.1); G.add(b); return b; });
const greens = SLOTS.map((x) => { const b = crackerBox('grn'); b.position.set(x, 1.23, -3.1); G.add(b); return b; });
const golds = [-0.45, -0.15, 0.15].map((x) => { const b = crackerBox('gold'); b.position.set(x, 1.68, -3.1); G.add(b); return b; });
// oat canisters that replace the gold boxes after the renovation
const oats = new THREE.Group(); G.add(oats);
for (const x of [-0.45, -0.15, 0.15]) { cyl(oats, 0.08, 0.08, 0.24, '#f4ecd8', x, 1.68, -3.1); cyl(oats, 0.082, 0.082, 0.03, '#56a85e', x, 1.92, -3.1); cyl(oats, 0.081, 0.081, 0.07, '#c9a36a', x, 1.75, -3.1); }
// a moving green box (the 4th, placed by Frank's hand) and the sold stack (red + gold boxes lying flat)
export const handBox = crackerBox('grn'); G.add(handBox);
export const stack = new THREE.Group(); G.add(stack);
['red', 'gold', 'red', 'gold', 'red', 'red', 'gold'].forEach((k, i) => { const b = crackerBox(k); b.rotation.set(-Math.PI / 2, 0, 0.04 * Math.sin(i * 2.3));
  // lying flat: front face up; the 0.07 edge faces the camera
  b.position.set(0.01 * Math.sin(i * 1.7), i * BD + BD / 2, BH / 2); stack.add(b); });
export const STACK0 = [-3.05, 0.93, -3.12];
// crumbs on the hero shelf front edge
const crumbs = new THREE.Group(); G.add(crumbs);
for (let i = 0; i < 26; i++) add(crumbs, new THREE.SphereGeometry(0.008 + 0.006 * (i % 3), 6, 5), mat(i % 2 ? '#e9b85a' : '#c98a4a'), -0.7 + ((i * 37) % 140) / 100, 1.236, -3.0 + 0.02 * Math.sin(i * 2.1));
// window (frame on the wall, city plane 3 cm in front of the frame, mullion in front of that)
box(G, mat('#ffffff'), 1.5, 1.0, -3.4, 1.2, 1.1, 0.03, 0, { cast: false });
add(G, new THREE.PlaneGeometry(1.08, 0.98), flat('#ffffff', P.cityDay()), 2.1, 1.55, -3.34, { cast: false, recv: false });
box(G, mat('#ffffff'), 2.07, 1.0, -3.33, 0.06, 1.1, 0.03, 0, { cast: false });
box(G, mat('#ffffff'), 1.42, 0.95, -3.4, 1.36, 0.05, 0.14);
cyl(G, 0.06, 0.05, 0.1, '#c4673f', 1.75, 1.0, -3.33); for (let i = 0; i < 4; i++) sph(G, 0.05, '#56a85e', 1.75 + 0.04 * Math.cos(i * 1.6), 1.14 + 0.02 * (i % 2), -3.33 + 0.03 * Math.sin(i * 1.6));
// fridge + plant + poster
box(G, mat('#eef2f4'), 3.0, 0, -3.4, 0.9, 2.0, 0.75);
box(G, mat('#a9b2b9'), 3.08, 0.95, -2.64, 0.04, 0.55, 0.04);
plant(4.4, -3.0, 0.9); plant(-4.9, -2.9, 1);
add(G, new THREE.PlaneGeometry(0.55, 0.72), mat('#ffffff', P.poster('#e8833a', '#4f8fd6', '#fff7e0')), -1.3, 1.9, -3.36, { cast: false });
// FOR SALE sign on a floor stand (feet on the floor, post, arm, hanging panel; SOLD rider under the panel)
const saleT = ctex('forsale', 512, 360, (g, w, h) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); g.fillStyle = '#d63a3a'; g.fillRect(0, 0, w, 150);
  g.fillStyle = '#ffffff'; g.font = 'bold 88px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('FOR SALE', w / 2, 80);
  g.fillStyle = '#2a1630'; g.font = 'bold 52px sans-serif'; g.fillText('1 PANTRY', w / 2, 210); g.font = 'bold 40px sans-serif'; g.fillText('BY OWNER: FRANK', w / 2, 290);
  g.lineWidth = 14; g.strokeStyle = '#2a1630'; g.strokeRect(7, 7, w - 14, h - 14); });
const soldT = ctex('soldrider', 512, 150, (g, w, h) => { g.fillStyle = '#ffd84a'; g.fillRect(0, 0, w, h); g.fillStyle = '#d63a3a'; g.font = 'bold 110px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('SOLD', w / 2, h / 2 + 6); g.lineWidth = 12; g.strokeStyle = '#2a1630'; g.strokeRect(6, 6, w - 12, h - 12); });
const post = mat('#f4f1ea');
box(G, mat('#3b3f52'), -1.45, 0, -2.6, 0.5, 0.04, 0.08); box(G, mat('#3b3f52'), -1.24, 0, -2.85, 0.08, 0.04, 0.55);
box(G, post, -1.25, 0.04, -2.585, 0.05, 1.48, 0.05);
box(G, post, -1.95, 1.47, -2.585, 0.75, 0.05, 0.05);
for (const x of [-1.85, -1.42]) box(G, mat('#8a8f99'), x, 1.38, -2.57, 0.012, 0.09, 0.012);
const pw = mat('#f4f1ea');
add(G, new THREE.BoxGeometry(0.58, 0.41, 0.02), [pw, pw, pw, pw, mat('#ffffff', saleT), pw], -1.635, 1.175, -2.56);
export const SIGN = [-1.635, 1.175, -2.55];
const rider = new THREE.Group(); G.add(rider);
for (const x of [-1.8, -1.47]) add(rider, new THREE.BoxGeometry(0.012, 0.05, 0.012), mat('#8a8f99'), x, 0.945, -2.56);
add(rider, new THREE.BoxGeometry(0.5, 0.15, 0.02), [pw, pw, pw, pw, mat('#ffffff', soldT), pw], -1.635, 0.845, -2.56);
const L = { dir: [-0.5, 0.8, 0.5], tgt: [0, 0, -1.5], lit: [1.46, 1.36, 1.22], shade: [0.66, 0.6, 0.8], lift: [0.03, 0.03, 0.05], bg: '#cfe0c8', sat: 1.06, tint: '#ffffff' };
export const SETS = { home: { group: G, light: L } };
/** st.reno (green boxes + oats instead of red/gold), st.greens (how many green slots filled, default 4 when reno),
 *  st.handBox [x,y,z] or null, st.stack [x,y,z] (default on the counter), st.sold 0..1 (rider drops in), st.crumbs */
export function setWorld(st, f) {
  const reno = !!st.reno, ng = st.greens ?? 4;
  reds.forEach((b) => (b.visible = !reno)); golds.forEach((b) => (b.visible = !reno)); oats.visible = reno;
  greens.forEach((b, i) => (b.visible = reno && i < ng));
  handBox.visible = !!st.handBox; if (st.handBox) handBox.position.set(...st.handBox);
  stack.visible = reno; const s = st.stack || STACK0; stack.position.set(s[0], s[1], s[2]);
  crumbs.visible = !reno;
  const k = st.sold ?? 0; rider.visible = k > 0; rider.position.y = (1 - k) * 0.05;
}
