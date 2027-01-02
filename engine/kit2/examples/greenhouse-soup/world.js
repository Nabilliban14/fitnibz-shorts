// Greenhouse Soup (Jan 3, 2027, bulking, Type B) — NEW set: a glass greenhouse at midday.
// Floor: pale concrete aisle (x -0.6..0.6) on gravel. Glass walls x ±4.5, back wall z -9, gabled roof (eaves 2.6, ridge 4.0) — thin
// white frames, faint blue glass (no shadows from the glass), hills + trees outside. Two long slatted benches of plants either side
// of the aisle (left x -2.1..-0.75, z -7.5..0.6; right x 0.75..2.1, z -7.5..-2.6) with seedling trays on the aisle edge and potted
// ferns behind. A row of tall staked tomato plants along x -3.6 (z -7.2..0.6). Front right: the potting bench (x 1.4..3.4,
// z -1.9..-1.3, top 0.9) with pots, a soil bag, trowel; Luca's lunch crate (x 2.0..2.9, z -0.85..-0.45, top 0.42) in front of it;
// a hose reel by the right wall. Static cameras on the foliage (no shimmer).
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import * as P from './paint.js';
import { ctex } from './paint.js';
const G = new THREE.Group(); scene.add(G);
export const TEXTPROPS = [];
const cyl = (g, r0, r1, h, c, x, y, z, o = {}) => add(g, new THREE.CylinderGeometry(r0, r1, h, o.seg || 16), typeof c === 'string' ? mat(c) : c, x, y + h / 2, z, o);
const sph = (g, r, c, x, y, z, o = {}) => add(g, new THREE.SphereGeometry(r, 12, 9), typeof c === 'string' ? mat(c) : c, x, y, z, o);
const rnd = (s) => { const x = Math.sin(s * 127.1 + 11.3) * 43758.5453; return x - Math.floor(x); };
// ---- ground, floor, outside ----
box(G, mat('#ffffff', P.plaster('#8fc56a', 'ghgrass')), -60, -0.14, -80, 120, 0.1, 120, 5, { cast: false });
const gravel = ctex('ghgravel', 256, 256, (g, w, h) => { g.fillStyle = '#b9ab95'; g.fillRect(0, 0, w, h); for (let i = 0; i < 700; i++) { g.fillStyle = ['#a89a84', '#cbbfa9', '#9c8e78'][i % 3]; g.beginPath(); g.arc(rnd(i) * w, rnd(i + 0.5) * h, 2 + 3 * rnd(i + 0.2), 0, 7); g.fill(); } });
box(G, mat('#ffffff', gravel), -4.5, -0.06, -9, 9, 0.05, 12.5, 1.5, { cast: false });
box(G, mat('#ffffff', P.plaster('#d9d6cf', 'ghconc')), -0.62, -0.03, -9, 1.24, 0.04, 12.5, 2, { cast: false }); // concrete aisle (3 cm proud of the gravel)
for (let i = 0; i < 8; i++) add(G, new THREE.SphereGeometry(16 + (i % 3) * 5, 20, 12), mat(i % 2 ? '#7cc36a' : '#68b25a'), -55 + i * 16, -9, -48 - (i % 2) * 6, { cast: false });
for (let i = 0; i < 12; i++) { const x = -16 + i * 3, z = -15 - 2 * (i % 3); cyl(G, 0.14, 0.2, 1.8, '#7a4a2f', x, 0, z); for (let k = 0; k < 4; k++) sph(G, 0.9 + 0.15 * (k % 2), k % 2 ? '#3f8f4f' : '#56a85e', x + 0.6 * Math.cos(k * 1.6), 2.3 + 0.35 * (k % 2), z + 0.5 * Math.sin(k * 1.6)); }
for (const x of [-9, 9]) for (let i = 0; i < 5; i++) { const z = -8 + i * 3; cyl(G, 0.12, 0.18, 1.5, '#7a4a2f', x + (i % 2), 0, z); sph(G, 1.0, '#4f9a55', x + (i % 2), 2.1, z); }
// ---- greenhouse frame + glass ----
const WHITE = mat('#f4f5f2'), GX = 4.5, ZB = -9, ZF = 3.5, EAVE = 2.6, RIDGE = 4.0;
const glass = new THREE.MeshBasicMaterial({ color: '#dff1f6', transparent: true, opacity: 0.16, depthWrite: false, side: THREE.DoubleSide });
const pane = (w, h, x, y, z, ry = 0, rx = 0) => { const m = add(G, new THREE.PlaneGeometry(w, h), glass, x, y, z, { ry, rx, cast: false, recv: false }); m.layers.set(3); return m; };
// knee wall (low brick-red base) + posts every 1.5 m + horizontal rails
for (const s of [-1, 1]) { box(G, mat('#b8674a'), s > 0 ? GX - 0.12 : -GX, 0, ZB, 0.12, 0.45, ZF - ZB, 0); pane(ZF - ZB, EAVE - 0.45, s * (GX - 0.06), 0.45 + (EAVE - 0.45) / 2, (ZB + ZF) / 2, Math.PI / 2); }
box(G, mat('#b8674a'), -GX, 0, ZB, 2 * GX, 0.45, 0.12, 0); pane(2 * GX, EAVE - 0.45, 0, 0.45 + (EAVE - 0.45) / 2, ZB + 0.06);
for (let z = ZB; z <= ZF + 0.01; z += 1.5) for (const s of [-1, 1]) { box(G, WHITE, s * (GX - 0.06) - 0.03, 0.45, z - 0.03, 0.06, EAVE - 0.45, 0.06); }
for (let x = -GX; x <= GX + 0.01; x += 1.5) box(G, WHITE, x - 0.03, 0.45, ZB + 0.03, 0.06, EAVE - 0.45 + (RIDGE - EAVE) * (1 - Math.abs(x) / GX), 0.06);
for (const s of [-1, 1]) for (const y of [1.5, EAVE]) box(G, WHITE, s * (GX - 0.06) - 0.03, y - 0.03, ZB, 0.06, 0.06, ZF - ZB);
for (const y of [1.5, EAVE]) box(G, WHITE, -GX, y - 0.03, ZB + 0.03, 2 * GX, 0.06, 0.06);
// roof: two slopes of glass, rafters every 1.5 m, ridge beam
const slope = Math.atan2(RIDGE - EAVE, GX), rl = Math.hypot(GX, RIDGE - EAVE);
for (const s of [-1, 1]) {
  { const gg = new THREE.PlaneGeometry(rl, ZF - ZB); gg.rotateX(-Math.PI / 2); const m = add(G, gg, glass, s * GX / 2, (EAVE + RIDGE) / 2, (ZB + ZF) / 2, { rz: -s * slope, cast: false, recv: false }); m.layers.set(3); }
  for (let z = ZB; z <= ZF + 0.01; z += 1.5) { const r = add(G, new THREE.BoxGeometry(rl, 0.06, 0.06), WHITE, s * GX / 2, (EAVE + RIDGE) / 2, z, { rz: -s * slope }); }
}
box(G, WHITE, -0.05, RIDGE - 0.05, ZB, 0.1, 0.1, ZF - ZB);
// ---- benches ----
export const BENCH = { top: 0.85, L: { x0: -2.1, x1: -0.75, z0: -7.5, z1: 0.6 }, R: { x0: 0.75, x1: 2.1, z0: -7.5, z1: -2.6 } };
const slats = mat('#ffffff', P.wood('#b98a5c', '#6b4a2e', 'ghslat'));
function bench(b) {
  const w = b.x1 - b.x0, d = b.z1 - b.z0;
  for (let i = 0; i < 6; i++) box(G, slats, b.x0 + i * w / 6 + 0.01, BENCH.top - 0.04, b.z0, w / 6 - 0.02, 0.04, d, 0.6);
  box(G, mat('#7a5638'), b.x0, BENCH.top - 0.1, b.z0, 0.05, 0.06, d); box(G, mat('#7a5638'), b.x1 - 0.05, BENCH.top - 0.1, b.z0, 0.05, 0.06, d);
  for (let z = b.z0 + 0.1; z <= b.z1 - 0.05; z += 1.6) for (const x of [b.x0 + 0.05, b.x1 - 0.1]) box(G, mat('#6b4a2e'), x, 0, z, 0.05, BENCH.top - 0.1, 0.05);
  box(G, mat('#7a5638'), b.x0 + 0.05, 0.18, b.z0, w - 0.1, 0.03, d); // lower shelf
}
bench(BENCH.L); bench(BENCH.R);
// seedling tray: black tray with rows of little two-leaf seedlings (soil dark brown)
const TRAY = mat('#2d2a2a'), SOIL = mat('#5a3b27'), LEAF = mat('#6cc04a'), LEAF2 = mat('#4fa53c');
const leafGeo = new THREE.SphereGeometry(0.03, 8, 6); leafGeo.scale(1.4, 0.45, 0.8);
function tray(x, z, w = 0.36, d = 0.5, s = 1) {
  box(G, TRAY, x - w / 2, BENCH.top, z - d / 2, w, 0.06, d); box(G, SOIL, x - w / 2 + 0.015, BENCH.top + 0.06, z - d / 2 + 0.015, w - 0.03, 0.005, d - 0.03, 0, { cast: false });
  for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) { const px = x - w / 3 + i * w / 3, pz = z - d * 0.375 + j * d / 4, h = 0.05 + 0.03 * rnd(px * 7 + pz * 3);
    add(G, new THREE.CylinderGeometry(0.004, 0.004, h, 5), LEAF2, px, BENCH.top + 0.065 + h / 2, pz, { cast: false });
    add(G, leafGeo, (i + j) % 2 ? LEAF : LEAF2, px - 0.02, BENCH.top + 0.065 + h, pz, { rz: 0.4, cast: false }); add(G, leafGeo, LEAF, px + 0.02, BENCH.top + 0.065 + h, pz, { rz: -0.4, cast: false }); }
}
const POT = mat('#c8673d'), POTR = mat('#b5552f');
function fern(x, z, s = 1, y0 = BENCH.top) {
  cyl(G, 0.09 * s, 0.065 * s, 0.14 * s, POT, x, y0, z); cyl(G, 0.1 * s, 0.1 * s, 0.03 * s, POTR, x, y0 + 0.12 * s, z);
  const fr = mat(rnd(x * 3 + z) > 0.5 ? '#3f9a4a' : '#4aa852');
  for (let k = 0; k < 7; k++) { const a = k / 7 * Math.PI * 2 + x, lg = new THREE.SphereGeometry(0.05 * s, 8, 6); lg.scale(3.2, 0.5, 1);
    const m = add(G, lg, fr, x + Math.cos(a) * 0.1 * s, y0 + 0.2 * s, z + Math.sin(a) * 0.1 * s, { cast: true }); m.rotation.set(0, -a, -0.45); }
  sph(G, 0.08 * s, fr, x, y0 + 0.2 * s, z);
}
function seedPot(x, z, y0 = BENCH.top) { cyl(G, 0.06, 0.045, 0.09, POT, x, y0, z); cyl(G, 0.064, 0.064, 0.02, POTR, x, y0 + 0.08, z); sph(G, 0.055, LEAF2, x, y0 + 0.14, z); sph(G, 0.04, LEAF, x + 0.03, y0 + 0.17, z + 0.02); }
// left bench: trays on the aisle edge, ferns behind; right bench the same, mirrored
export const TRAYS_R = [];
for (let z = -7.2; z <= 0.3; z += 0.55) { tray(-0.98, z); fern(-1.55, z + 0.1, 0.95); if (z < -0.5) seedPot(-1.9, z - 0.15); }
for (let z = -7.2; z <= -2.9; z += 0.55) { tray(0.98, z); TRAYS_R.push(z); fern(1.55, z + 0.1, 0.95); seedPot(1.9, z - 0.15); }
// lower shelves: stacked empty pots + a few watering-can-sized bags
for (let z = -7; z < 0.4; z += 1.1) { cyl(G, 0.09, 0.065, 0.12, POT, -1.4, 0.21, z); cyl(G, 0.09, 0.065, 0.12, POT, -1.4, 0.27, z); }
for (let z = -7; z < -2.8; z += 1.1) { cyl(G, 0.09, 0.065, 0.12, POT, 1.4, 0.21, z); cyl(G, 0.09, 0.065, 0.12, POT, 1.4, 0.27, z); }
// ---- tall staked tomatoes along x -3.6 (plants 2.35 m tall — taller than Luca) ----
export const TOM = { x: -3.6, z0: -7.2, z1: 0.6, h: 2.35 };
const tomGroups = [];
const VINE = mat('#3f8f3a'), TLEAF = mat('#4f9f45'), TLEAF2 = mat('#3c8a3a'), RED = mat('#e0392f'), RED2 = mat('#f0553a'), GRN = mat('#9fcf5a');
for (let z = TOM.z0, n = 0; z <= TOM.z1 + 0.01; z += 0.78, n++) {
  cyl(G, 0.2, 0.16, 0.3, mat('#6b4a2e'), TOM.x, 0, z); cyl(G, 0.19, 0.19, 0.02, SOIL, TOM.x, 0.28, z); // planter tub
  cyl(G, 0.012, 0.012, 2.45, mat('#a6844f'), TOM.x + 0.08, 0.28, z - 0.06); // stake (fixed height)
  const g = new THREE.Group(); g.position.set(TOM.x, 0.3, z); G.add(g); tomGroups.push(g);
  const H = TOM.h - 0.3;
  add(g, new THREE.CylinderGeometry(0.018, 0.025, H, 8), VINE, 0, H / 2, 0);
  for (let k = 0; k < 16; k++) { const y = 0.2 + k * (H - 0.15) / 16, a = k * 2.4 + n, r = 0.1 + 0.03 * rnd(k + n * 5), lg = new THREE.SphereGeometry(r, 10, 8); lg.scale(1.5, 0.95, 1.2);
    add(g, lg, k % 2 ? TLEAF : TLEAF2, Math.cos(a) * 0.13, y, Math.sin(a) * 0.13, { ry: -a }); }
  sph(g, 0.13, TLEAF, 0, H + 0.02, 0);
  for (let k = 0; k < 6; k++) { const y = 0.45 + k * 0.28 + 0.05 * rnd(n + k), a = k * 1.9 + n * 0.7, r = 0.045 + 0.015 * rnd(k * 3 + n);
    const t = sph(g, r, k === 5 ? GRN : (k % 2 ? RED : RED2), Math.cos(a) * 0.17, y, Math.sin(a) * 0.17 + 0.05);
    sph(t, r * 0.35, '#2f7a2f', 0, r * 0.95, 0); }
}
// ---- potting bench + lunch crate (front right) ----
export const POTB = { x0: 1.4, x1: 3.4, z0: -1.9, z1: -1.3, top: 0.9 };
const pw = mat('#ffffff', P.wood('#a9794e', '#5c3d24', 'ghpotb'));
box(G, pw, POTB.x0, POTB.top - 0.05, POTB.z0, POTB.x1 - POTB.x0, 0.05, POTB.z1 - POTB.z0, 0.6);
for (const x of [POTB.x0 + 0.04, POTB.x1 - 0.1]) for (const z of [POTB.z0 + 0.04, POTB.z1 - 0.1]) box(G, mat('#6b4a2e'), x, 0, z, 0.06, POTB.top - 0.05, 0.06);
box(G, pw, POTB.x0, POTB.top, POTB.z0, POTB.x1 - POTB.x0, 0.42, 0.04, 0.6); // back board
box(G, mat('#7a5638'), POTB.x0 + 0.05, 0.25, POTB.z0 + 0.05, POTB.x1 - POTB.x0 - 0.1, 0.03, POTB.z1 - POTB.z0 - 0.1);
const bag = ctex('ghbag', 128, 160, (g, w, h) => { g.fillStyle = '#5d7f3a'; g.fillRect(0, 0, w, h); g.fillStyle = '#6b4a2e'; g.fillRect(0, h * 0.55, w, h * 0.3); g.fillStyle = '#e8d9a8'; g.beginPath(); g.arc(w / 2, h * 0.3, 26, 0, 7); g.fill(); g.fillStyle = '#5d7f3a'; g.beginPath(); g.ellipse(w / 2, h * 0.3, 10, 18, 0.5, 0, 7); g.fill(); });
box(G, mat('#ffffff', bag), 1.5, POTB.top, -1.78, 0.34, 0.4, 0.2);
for (const [x, s] of [[2.05, 1], [2.35, 0.8], [3.15, 1.1]]) fern(x, -1.6, s, POTB.top);
for (const x of [2.6, 2.75, 2.9]) { cyl(G, 0.06, 0.045, 0.09, POT, x, POTB.top, -1.5); }
box(G, mat('#2d2a2a'), 2.55, POTB.top, -1.78, 0.4, 0.05, 0.2); // empty tray
add(G, new THREE.BoxGeometry(0.05, 0.02, 0.2), mat('#c9ccd2'), 3.15, POTB.top + 0.02, -1.42, { ry: 0.5 }); add(G, new THREE.CylinderGeometry(0.015, 0.015, 0.12, 8), mat('#b5552f'), 3.22, POTB.top + 0.02, -1.33, { rx: Math.PI / 2, ry: 0.5 }); // trowel
export const CRATE = { x0: 2.0, x1: 2.9, z0: -0.85, z1: -0.45, top: 0.42 };
const crw = mat('#ffffff', P.wood('#c99a62', '#6b4a2e', 'ghcrate'));
for (let i = 0; i < 3; i++) box(G, crw, CRATE.x0, i * 0.14 + 0.01, CRATE.z1 - 0.02, CRATE.x1 - CRATE.x0, 0.11, 0.02, 0.5); // front slats
box(G, crw, CRATE.x0, CRATE.top - 0.03, CRATE.z0, CRATE.x1 - CRATE.x0, 0.03, CRATE.z1 - CRATE.z0, 0.5); // lid boards
for (const x of [CRATE.x0, CRATE.x1 - 0.03]) box(G, mat('#8a6240'), x, 0, CRATE.z0, 0.03, CRATE.top - 0.03, CRATE.z1 - CRATE.z0);
box(G, mat('#8a6240'), CRATE.x0, 0, CRATE.z0, CRATE.x1 - CRATE.x0, CRATE.top - 0.03, 0.02);
// hose reel by the right wall
const reel = new THREE.Group(); reel.position.set(4.0, 0, -0.2); G.add(reel);
for (const s of [-1, 1]) { add(reel, new THREE.CylinderGeometry(0.28, 0.28, 0.03, 24), mat('#3b82c4'), 0, 0.42, s * 0.16, { rx: Math.PI / 2 }); }
add(reel, new THREE.CylinderGeometry(0.2, 0.2, 0.3, 20), mat('#3fa34d'), 0, 0.42, 0, { rx: Math.PI / 2 });
for (let k = 0; k < 5; k++) add(reel, new THREE.TorusGeometry(0.21, 0.02, 6, 24), mat('#2f8f3f'), 0, 0.42, -0.12 + k * 0.06);
for (const s of [-1, 1]) box(reel, mat('#2b5f91'), -0.03, 0, s * 0.19 - 0.02, 0.06, 0.45, 0.04);
// a few hanging baskets from the rafters (wires to the roof beam)
for (const [x, z] of [[-1.5, -4.5], [1.5, -5.5], [-1.5, -1.5]]) { const y = 2.55; add(G, new THREE.CylinderGeometry(0.003, 0.003, 0.9, 4), mat('#555555'), x, y + 0.45 + 0.15, z, { cast: false });
  cyl(G, 0.16, 0.1, 0.14, mat('#6b4a2e'), x, y, z); for (let k = 0; k < 6; k++) { const a = k; sph(G, 0.07, k % 2 ? '#4aa852' : '#3f9a4a', x + 0.13 * Math.cos(a), y + 0.08 - 0.04 * (k % 3), z + 0.13 * Math.sin(a)); } sph(G, 0.06, '#f29ac0', x, y + 0.17, z); }
const L = { dir: [0.35, 0.9, 0.3], tgt: [0.5, 0, -2], lit: [1.5, 1.44, 1.3], shade: [0.7, 0.74, 0.84], lift: [0.05, 0.055, 0.06], bg: '#cfe9f6', sat: 1.06, tint: '#fffaf0' };
export const SETS = { gh: { group: G, light: L } };
/** st.grow 0..1: the tomatoes stretch from 93 % to full height (the "not growing" gag) */
export function setWorld(st) {
  const gr = st.grow ?? 1, sy = 0.93 + 0.07 * gr;
  for (const g of tomGroups) g.scale.set(1, sy, 1);
}
