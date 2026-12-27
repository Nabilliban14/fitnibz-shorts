// The Final Rose Goes to the Chips (Dec 28, IBS) — Nadia's living room at night dressed as a dating-show rose ceremony.
// Adapted from movie-night's living room: couch facing +z (seat top 0.47, front edge z -2.0), coffee table (top 0.41, x -1..1,
// z -1.55..-1.0) = the "contestant line": tortilla-chip bowl, the onion-and-garlic salsa jar, a guac bowl, taco shells.
// Decor: candles (warm flames), a side table with a silver tray of red roses (x -2.0), string lights across the back wall
// (bulbs 8 cm in front of the wall face), a floor lamp, window with a night city. Hero props: rose (held / laid), salsa jar
// (slides along the table), Fody salsa jar (carried in, set down).
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import * as P from './paint.js';
import { ctex } from './paint.js';
export const TEXTPROPS = [];
const reg = (name, set, obj, opt = {}) => { TEXTPROPS.push({ name, set, obj, ...opt }); return obj; };
const cyl = (g, r0, r1, h, c, x, y, z, o = {}, seg = 18) => add(g, new THREE.CylinderGeometry(r0, r1, h, seg), typeof c === 'string' ? mat(c) : c, x, y + h / 2, z, o);
const sph = (g, r, c, x, y, z, fl = false) => add(g, new THREE.SphereGeometry(r, 14, 10), fl ? flat(c) : mat(c), x, y, z);
const G = new THREE.Group(); scene.add(G);
// shell
box(G, mat('#ffffff', P.plaster('#6a3d5c', 'rosewall')), -5, 0, -3.4, 10, 3, 0.2, 2.5, { cast: false });
box(G, mat('#ffffff', P.plaster('#5c344f', 'rosewall2')), -5.2, 0, -3.4, 0.2, 3, 8, 2.5, { cast: false });
box(G, mat('#ffffff', P.plaster('#5c344f', 'rosewall2')), 4.8, 0, -3.4, 0.2, 3, 8, 2.5, { cast: false });
box(G, mat('#8a5a78'), -5, 3.0, -3.4, 10, 0.1, 9, 0, { cast: false });
box(G, mat('#ffffff', P.wood('#7d5a45', '#3b2a20', 'rfloor')), -5, -0.1, -3.2, 10, 0.1, 11, 1.2, { cast: false });
box(G, mat('#ffffff', P.carpet('#b84a6a')), -2.6, 0, -2.2, 5.2, 0.008, 3.4, 1.5, { cast: false });
// window with night city (right)
box(G, mat('#2a2f52'), 1.7, 0.9, -3.2, 1.9, 1.5, 0.04, 0, { cast: false });
add(G, new THREE.PlaneGeometry(1.7, 1.3), flat('#ffffff', P.cityNight()), 2.65, 1.65, -3.12, { cast: false, recv: false });
// couch facing +z: seat top 0.47, front edge z -2.0
const couch = mat('#e9dcc4');
box(G, couch, -1.6, 0.12, -2.9, 3.2, 0.35, 0.9);
box(G, couch, -1.6, 0.12, -3.1, 3.2, 0.95, 0.25);
box(G, couch, -1.8, 0.12, -2.9, 0.22, 0.65, 0.9); box(G, couch, 1.58, 0.12, -2.9, 0.22, 0.65, 0.9);
for (const x of [-1.15, 0, 1.15]) box(G, mat('#f4ead8'), x - 0.5, 0.47, -2.88, 1.0, 0.04, 0.82);
box(G, mat('#c0405a'), -1.5, 0.51, -2.86, 0.4, 0.32, 0.12); box(G, mat('#c0405a'), 1.1, 0.51, -2.86, 0.4, 0.32, 0.12);
for (const x of [-1.7, 1.6]) box(G, mat('#3b2a20'), x, 0, -2.2, 0.08, 0.12, 0.08);
// floor lamp (right of the couch)
add(G, new THREE.CylinderGeometry(0.02, 0.02, 1.5, 8), mat('#2b2e36'), 2.75, 0.75, -2.75);
add(G, new THREE.CylinderGeometry(0.18, 0.26, 0.32, 20, 1, true), flat('#ffd98a'), 2.75, 1.6, -2.75);
add(G, new THREE.CylinderGeometry(0.2, 0.2, 0.02, 16), mat('#2b2e36'), 2.75, 0.01, -2.75);
// string lights across the back wall: wire + warm bulbs, 8 cm in front of the wall face (z -3.2)
const lightY = (t) => 2.55 - 0.22 * Math.sin(Math.PI * ((t * 4) % 1));
for (let i = 0; i < 80; i++) { const t0 = i / 80, t1 = (i + 1) / 80, x0 = -4.2 + 8.4 * t0, x1 = -4.2 + 8.4 * t1, y0 = lightY(t0), y1 = i % 20 === 19 ? 2.55 : lightY(t1);
  const L = Math.hypot(x1 - x0, y1 - y0); add(G, new THREE.BoxGeometry(L + 0.004, 0.008, 0.008), mat('#2b2e36'), (x0 + x1) / 2, (y0 + y1) / 2, -3.12, { cast: false, rz: Math.atan2(y1 - y0, x1 - x0) || 0.0001 });
  if (i % 4 === 0) add(G, new THREE.SphereGeometry(0.035, 14, 10), flat(i % 8 ? '#ffe9a8' : '#ffc4d8'), x0, y0 - 0.04, -3.12, { cast: false }); }
// candles: groups of cylinders with flat flames
const FLAMES = [];
const candle = (x, y, z, h = 0.14, r = 0.035) => { cyl(G, r, r, h, '#fff3e0', x, y, z); const fl = add(G, new THREE.ConeGeometry(0.016, 0.05, 10), flat('#ffcf5a'), x, y + h + 0.03, z, { cast: false }); FLAMES.push(fl); sph(G, 0.012, '#fff8d8', x, y + h + 0.015, z, true); };
// side table (left) with the silver tray of roses + candles
box(G, mat('#ffffff', P.wood('#5a3a28', '#2e1d14', 'stbl')), 1.85, 0.0, -2.45, 0.6, 0.62, 0.5);
cyl(G, 0.24, 0.22, 0.02, '#d8dce4', 2.15, 0.62, -2.25, {}, 28);
// candle clusters: on the side table, on the floor by the couch, on the window sill, on the coffee table ends
candle(1.95, 0.62, -2.6, 0.18); candle(2.05, 0.62, -2.62, 0.12);
for (const [x, z, h] of [[-1.95, -1.9, 0.22], [-1.85, -1.82, 0.15], [-2.05, -1.75, 0.1], [1.95, -1.9, 0.2], [2.05, -1.8, 0.13], [1.85, -1.75, 0.1]]) candle(x, 0, z, h, 0.045);
for (const [x, h] of [[2.0, 0.14], [2.15, 0.1], [3.3, 0.16], [3.45, 0.11]]) candle(x, 0.9, -3.12, h, 0.03);
// coffee table
box(G, mat('#ffffff', P.wood('#a87a52', '#4a3020', 'rct')), -1.0, 0.36, -1.55, 2.0, 0.05, 0.55, 0.8);
for (const [x, z] of [[-0.95, -1.5], [0.9, -1.5], [-0.95, -1.06], [0.9, -1.06]]) box(G, mat('#4a3020'), x, 0, z, 0.05, 0.36, 0.05);
export const TOP = 0.41;
// contestants: chip bowl (x -0.62), salsa jar (x -0.12 → slides to 0.86), guac bowl (x 0.42), taco shells (x 0.72)
export const CHIPS = { x: -0.72, z: -1.24 }, SALSA0 = [-0.28, 0.41, -1.24], FODY0 = [0.84, 0.41, -1.24];
const bowl = (x, z, c, r = 0.13) => add(G, new THREE.SphereGeometry(r, 22, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), mat(c, null, { side: 2 }), x, TOP + r, z);
bowl(CHIPS.x, CHIPS.z, '#2f6fb3');
// tortilla chips: little triangles piled in the bowl
const triG = new THREE.CylinderGeometry(0.045, 0.045, 0.008, 3);
for (let i = 0; i < 22; i++) { const a = i * 2.4, r = 0.035 + 0.05 * ((i * 7) % 5) / 5; add(G, triG, mat(i % 3 ? '#f2c14e' : '#e8b04a'), CHIPS.x + r * Math.cos(a), TOP + 0.12 + 0.014 * (i % 4) + 0.02 * (i > 12), CHIPS.z + r * Math.sin(a), { rx: 0.5 + 0.3 * Math.sin(i), ry: i, rz: 0.4 * Math.cos(i * 1.3) }); }
bowl(0.12, -1.26, '#e9c46a', 0.11); add(G, new THREE.SphereGeometry(0.085, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), mat('#7cb342'), 0.12, TOP + 0.105, -1.26);
// taco shells standing in a holder
box(G, mat('#c9ccd2'), 0.3, TOP, -1.36, 0.32, 0.03, 0.14);
for (let i = 0; i < 3; i++) add(G, new THREE.CylinderGeometry(0.06, 0.06, 0.03, 16, 1, false, 0, Math.PI), mat('#f2c14e'), 0.36 + i * 0.1, TOP + 0.08, -1.29, { rz: Math.PI / 2, ry: Math.PI / 2 });
// ---- jars (hero) ----
const labelTex = (key, lines, bg, fg, sub) => ctex(key, 256, 200, (g, w, h) => { g.fillStyle = bg; g.fillRect(0, 0, w, h); g.strokeStyle = '#2a1630'; g.lineWidth = 8; g.strokeRect(4, 4, w - 8, h - 8);
  g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = 'bold 56px "Arial Black", Arial'; lines.forEach((l, i) => g.fillText(l, w / 2, (sub ? 62 : 80) + i * 62));
  if (sub) { g.font = 'bold 30px Arial'; g.fillStyle = '#2a1630'; g.fillText(sub, w / 2, 160); } });
const jar = (salsaCol, lid, tex) => { const g = new THREE.Group(); G.add(g);
  cyl(g, 0.07, 0.07, 0.15, salsaCol, 0, 0, 0, {}, 22); cyl(g, 0.072, 0.072, 0.03, lid, 0, 0.15, 0, {}, 22);
  g.userData.label = add(g, new THREE.PlaneGeometry(0.12, 0.094), flat('#ffffff', tex), 0, 0.075, 0.092, { cast: false }); return g; };
export const salsa = jar('#c0392b', '#2f3448', labelTex('salsalbl', ['SALSA'], '#ffe7b3', '#c0392b', 'onion · garlic')); reg('salsa label', 'room', salsa.userData.label);
export const fody = jar('#d64c2f', '#e8833a', labelTex('fodylbl', ['FODY', 'SALSA'], '#ffffff', '#2f8a4a', '')); reg('fody label', 'room', fody.userData.label);
// ---- roses ----
const rose = () => { const g = new THREE.Group(); G.add(g);
  add(g, new THREE.CylinderGeometry(0.006, 0.006, 0.3, 6), mat('#2f7a3a'), 0, 0.15, 0);
  add(g, new THREE.SphereGeometry(0.03, 12, 8), mat('#d4213d'), 0, 0.31, 0);
  for (let i = 0; i < 5; i++) add(g, new THREE.SphereGeometry(0.022, 10, 6), mat(i % 2 ? '#b81a33' : '#e02a48'), 0.02 * Math.cos(i * 1.26), 0.3, 0.02 * Math.sin(i * 1.26));
  add(g, new THREE.BoxGeometry(0.05, 0.012, 0.025), mat('#3f8f4f'), 0.025, 0.17, 0, { rz: 0.5 });
  return g; };
// tray roses (lying on the silver tray)
for (let i = 0; i < 5; i++) { const r = rose(); r.position.set(2.02 + i * 0.06, 0.645, -2.1 - i * 0.05); r.rotation.set(0, -0.4 + i * 0.12, Math.PI / 2 - 0.05); }
export const ROSES = [rose(), rose(), rose(), rose()]; // [held, chips', fody's, chips' final]
export const SETS = { room: { group: G, light: { dir: [-0.55, 0.6, 0.5], tgt: [0, 0, -1.6], lit: [1.25, 0.98, 0.82], shade: [0.34, 0.28, 0.48], lift: [0.03, 0.02, 0.05], bg: '#2a1630', sat: 1.05, tint: '#f0d8e0' } } };
/** st.salsa / st.fody: [x,y,z] or null; st.roses: [{p:[x,y,z], rx, ry, rz}|null] (index matches ROSES) */
export function setWorld(st, f) {
  FLAMES.forEach((fl, i) => { fl.scale.set(1, 1 + 0.18 * Math.sin(f * 0.21 + i * 1.7), 1); });
  salsa.visible = !!st.salsa; if (st.salsa) { salsa.position.set(...st.salsa); salsa.rotation.set(0, st.salsaRy || 0, st.salsaRz || 0); }
  fody.visible = !!st.fody; if (st.fody) { fody.position.set(...st.fody); fody.rotation.set(0, st.fodyRy || 0, 0); }
  ROSES.forEach((r, i) => { const s = st.roses?.[i]; r.visible = !!s; if (s) { r.position.set(...s.p); r.rotation.set(s.rx || 0, s.ry || 0, s.rz || 0); } });
}
