// Most Improved Plate (Dec 25, bulking) — set: Christmas lunch in the home dining room (sets.js makeHome, day).
// Seats (chairs at x -0.55, 0, 0.55): Malik at -0.55, grandma's own chair (0) empty while she presents from the left end of the table,
// Aunt Denise at 0.55. Secular decor: plain tree with ornaments + lights (no topper), wrapped gifts, garland on the back wall.
// Table: roast turkey (no ham/pork), mashed potatoes, gravy boat, dinner-roll basket, green beans, place settings.
// Hero props (3D, posed per frame at the holder's hand): the homemade trophy (a foil-wrapped mug on a wooden block), Malik's fork on the table.
import * as THREE from 'three';
import { mat, flat, add, box } from './engine.js';
import { makeHome } from './sets.js';

export const TEXTPROPS = [];
const HOME = makeHome(0, false); const G = HOME.group;
const cyl = (g, r0, r1, h, c, x, y, z, o = {}, seg = 24) => add(g, new THREE.CylinderGeometry(r0, r1, h, seg), typeof c === 'string' ? mat(c) : c, x, y + h / 2, z, o);
const sph = (g, r, c, x, y, z, o = {}) => add(g, new THREE.SphereGeometry(r, 16, 12), typeof c === 'string' ? mat(c) : c, x, y, z, o);
export const T = 0.77, SEAT = 0.51, SZ = -0.64;
export const MX = -0.55, AX = 0.55, GX = -1.2, GZ = -0.3;
export const MPLATE = [-0.55, -0.38], MFORK = [-0.26, -0.465], TROPHY_TABLE = [-0.72, T, -0.06];
export const POTATO = [-0.22, 0.27], GRAVY = [-0.66, 0.32];

// ---- garland along the back wall (6 cm off the wall) with ornament balls ----
add(G, new THREE.CylinderGeometry(0.06, 0.06, 9.4, 10), mat('#2f7d4f'), 1.1, 2.78, -3.3, { rz: Math.PI / 2, cast: false });
for (let i = 0; i < 24; i++) { const x = -3.5 + i * 0.4; sph(G, 0.05, ['#e8483f', '#f2c14e', '#4f8fd6', '#f4f1ea'][i % 4], x, 2.7, -3.22); }
// ---- plain tree: ornaments + lights, NO topper ----
const TX = 1.45, TZ = -2.25;
cyl(G, 0.3, 0.24, 0.3, '#c0392b', TX, 0, TZ); cyl(G, 0.06, 0.06, 0.35, '#7a5532', TX, 0.3, TZ);
for (const [y, r, h] of [[0.5, 0.62, 0.8], [0.95, 0.5, 0.7], [1.38, 0.36, 0.6]]) add(G, new THREE.ConeGeometry(r, h, 20), mat(y > 1 ? '#3f8f4f' : '#2f7d4f'), TX, y + h / 2, TZ);
for (let i = 0; i < 26; i++) { const t = i / 26, y = 0.62 + t * 1.25, r = 0.62 * (1 - (y - 0.5) / 1.5) + 0.02, a = i * 2.4;
  sph(G, i % 3 ? 0.04 : 0.055, ['#e8483f', '#f2c14e', '#4f8fd6', '#c39be0'][i % 4], TX + r * Math.cos(a) * 0.9, y, TZ + r * Math.sin(a) * 0.9); }
for (let i = 0; i < 30; i++) { const y = 0.7 + (i % 10) * 0.12, r = 0.6 * (1 - (y - 0.5) / 1.5) + 0.03, a = i * 1.3 + 0.7;
  add(G, new THREE.SphereGeometry(0.022, 8, 6), flat(['#fff3b0', '#ffd84a', '#ffb3c6'][i % 3]), TX + r * Math.cos(a), y, TZ + r * Math.sin(a), { cast: false }); }
for (const [x, z, sx, sy, sz, c, rc] of [[TX - 0.62, TZ + 0.2, 0.32, 0.26, 0.3, '#e8483f', '#f2c14e'], [TX + 0.5, TZ + 0.25, 0.26, 0.2, 0.26, '#4f8fd6', '#f4f1ea'], [TX - 0.2, TZ + 0.6, 0.22, 0.16, 0.22, '#f2c14e', '#e8483f']]) {
  box(G, mat(c), x - sx / 2, 0, z - sz / 2, sx, sy, sz);
  box(G, mat(rc), x - 0.03, 0, z - sz / 2 - 0.03, 0.06, sy + 0.03, sz + 0.06);
  box(G, mat(rc), x - sx / 2 - 0.03, 0, z - 0.03, sx + 0.06, sy + 0.03, 0.06);
  sph(G, 0.05, rc, x, sy + 0.06, z); }

// ---- table spread ----
const plate = (g, x, z, r = 0.15, c = '#ffffff') => add(g, new THREE.CylinderGeometry(r, r * 0.85, 0.02, 32), mat(c), x, T + 0.01, z);
// table runner (red, 1 cm proud of the top)
box(G, mat('#c0392b'), -0.85, T, -0.12, 1.7, 0.008, 0.3, 0, { cast: false });
// roast turkey on an oval platter
{ const x = 0.05, z = 0.02; const pl = add(G, new THREE.CylinderGeometry(0.24, 0.21, 0.02, 32), mat('#f4f1ea'), x, T + 0.018, z); pl.scale.set(1.25, 1, 0.85);
  const body = sph(G, 0.15, '#c47a35', x, T + 0.1, z); body.scale.set(1.15, 0.62, 0.85);
  const top = sph(G, 0.1, '#d68f45', x - 0.02, T + 0.15, z + 0.02); top.scale.set(1.2, 0.5, 0.8);
  for (const s of [-1, 1]) { add(G, new THREE.CapsuleGeometry(0.035, 0.1, 6, 10), mat('#b86a2c'), x + s * 0.16, T + 0.08, z + 0.06, { rz: s * 1.1 });
    add(G, new THREE.CapsuleGeometry(0.012, 0.04, 4, 8), mat('#f4ecd8'), x + s * 0.235, T + 0.12, z + 0.06, { rz: s * 1.1 }); }
  for (let i = 0; i < 8; i++) sph(G, 0.025, i % 2 ? '#3f8f4f' : '#e8483f', x + 0.25 * Math.cos(i * 0.8 + 0.3) * 1.1, T + 0.035, z + 0.17 * Math.sin(i * 0.8 + 0.3)); }
// mashed potatoes in a blue bowl
{ const [x, z] = POTATO; cyl(G, 0.13, 0.08, 0.08, '#4f8fd6', x, T, z, {}, 28); const m = sph(G, 0.11, '#f6efd9', x, T + 0.08, z); m.scale.set(1, 0.55, 1);
  box(G, mat('#f7d36a'), x - 0.02, T + 0.13, z - 0.02, 0.04, 0.015, 0.04); }
// gravy boat
{ const [x, z] = GRAVY; plate(G, x, z, 0.1, '#f4f1ea'); const b = sph(G, 0.07, '#ffffff', x, T + 0.06, z); b.scale.set(1.4, 0.7, 0.85);
  const s = add(G, new THREE.ConeGeometry(0.03, 0.07, 12), mat('#ffffff'), x + 0.1, T + 0.08, z, { rz: -1.9 });
  const gv = add(G, new THREE.CylinderGeometry(0.085, 0.085, 0.01, 24), mat('#7a4a22'), x, T + 0.095, z); gv.scale.set(1.15, 1, 0.65);
  add(G, new THREE.TorusGeometry(0.035, 0.01, 8, 16, Math.PI), mat('#ffffff'), x - 0.1, T + 0.09, z, { rz: Math.PI / 2 }); }
// dinner rolls basket
{ const x = 0.4, z = 0.24; cyl(G, 0.12, 0.1, 0.07, '#a86d3a', x, T, z, {}, 20); cyl(G, 0.125, 0.125, 0.012, '#7a4a22', x, T + 0.07, z, {}, 20);
  for (const [dx, dz] of [[-0.05, -0.03], [0.05, -0.03], [0, 0.04], [0.0, -0.06]]) { const r = sph(G, 0.05, '#d9a05a', x + dx, T + 0.1, z + dz); r.scale.set(1.15, 0.75, 1); } }
// green beans
{ const x = 0.7, z = 0.12; const d = add(G, new THREE.CylinderGeometry(0.12, 0.1, 0.04, 28), mat('#f4f1ea'), x, T + 0.02, z); d.scale.set(1, 1, 0.75);
  for (let i = 0; i < 9; i++) add(G, new THREE.CapsuleGeometry(0.01, 0.07, 4, 8), mat('#56a85e'), x - 0.07 + (i % 5) * 0.035, T + 0.05 + (i > 4 ? 0.01 : 0), z - 0.03 + (i > 4 ? 0.04 : 0), { rz: Math.PI / 2, ry: i * 0.4 }); }
// glasses (water) + place plates for grandma and the aunt
const glass = (x, z) => { cyl(G, 0.035, 0.03, 0.13, '#cfe8f2', x, T, z); cyl(G, 0.037, 0.037, 0.012, '#eaf6fb', x, T + 0.12, z); };
glass(-0.83, -0.32); glass(0.22, -0.36); glass(0.82, -0.32);
export const AGLASS = [0.82, T + 0.1, -0.32];
plate(G, 0, -0.27, 0.15); { const m = sph(G, 0.05, '#f6efd9', -0.03, T + 0.02, -0.27); m.scale.set(1, 0.6, 1); box(G, mat('#c98a4a'), 0.0, T + 0.02, -0.3, 0.08, 0.02, 0.05); }
plate(G, 0.55, -0.27, 0.15); { const m = sph(G, 0.05, '#f6efd9', 0.52, T + 0.02, -0.27); m.scale.set(1, 0.6, 1); box(G, mat('#c98a4a'), 0.55, T + 0.02, -0.3, 0.08, 0.02, 0.05);
  for (let i = 0; i < 3; i++) add(G, new THREE.CapsuleGeometry(0.008, 0.05, 4, 6), mat('#56a85e'), 0.6, T + 0.03, -0.25 + i * 0.015, { rz: Math.PI / 2 }); }
// cutlery beside grandma's plate (her fork stays put)
const forkMesh = (g) => { box(g, mat('#c9ccd2'), -0.006, 0, -0.07, 0.012, 0.006, 0.1); for (let i = 0; i < 3; i++) box(g, mat('#c9ccd2'), -0.012 + i * 0.01, 0, 0.03, 0.004, 0.006, 0.05); box(g, mat('#c9ccd2'), -0.014, 0, 0.025, 0.028, 0.006, 0.012); };
{ const gf = new THREE.Group(); G.add(gf); forkMesh(gf); gf.position.set(0.24, T + 0.001, -0.22); }
// aunt's fork (she taps her glass with it in the opening) and Malik's fork
export const AFORK = new THREE.Group(); G.add(AFORK); forkMesh(AFORK); AFORK.position.set(0.79, T + 0.001, -0.18);
export const MFORK3 = new THREE.Group(); G.add(MFORK3); forkMesh(MFORK3); MFORK3.position.set(MFORK[0], T + 0.001, MFORK[1]); MFORK3.rotation.y = Math.PI / 2; MFORK3.scale.set(1.4, 1, 1.4);   // lies along x at the table's back edge, handle toward Malik (so his card hand visibly reaches it)

// ---- Malik's plate: FULL (present day) vs one roll on a huge empty plate (flashback) ----
export const FULL = new THREE.Group(); G.add(FULL); FULL.position.set(MPLATE[0], T, MPLATE[1]);   // near the back edge so his fork reaches it
add(FULL, new THREE.CylinderGeometry(0.14, 0.12, 0.02, 32), mat('#ffffff'), 0, 0.01, 0);
export const BITS = [];   // removed one per bite: [turkey slice, potato top + gravy, green beans]
{ const sl = new THREE.Group(); FULL.add(sl); box(sl, mat('#c98a4a'), 0.02, 0.02, -0.06, 0.1, 0.025, 0.06, 0, {}); box(sl, mat('#e0a86a'), 0.03, 0.045, -0.05, 0.08, 0.012, 0.045);
  const sl2 = new THREE.Group(); FULL.add(sl2); box(sl2, mat('#c98a4a'), 0.0, 0.02, 0.0, 0.1, 0.025, 0.06);
  const pm = new THREE.Group(); FULL.add(pm); const m = sph(pm, 0.065, '#f6efd9', -0.06, 0.03, 0.0); m.scale.set(1, 0.75, 1); const gv = sph(pm, 0.045, '#7a4a22', -0.06, 0.07, 0.0); gv.scale.set(1, 0.35, 1);
  const pm2 = new THREE.Group(); FULL.add(pm2); const m2 = sph(pm2, 0.05, '#f6efd9', -0.07, 0.02, 0.05); m2.scale.set(1, 0.6, 1);
  const bn = new THREE.Group(); FULL.add(bn); for (let i = 0; i < 5; i++) add(bn, new THREE.CapsuleGeometry(0.009, 0.06, 4, 6), mat('#56a85e'), -0.02 + i * 0.018, 0.03, 0.08, { rz: Math.PI / 2, ry: 0.3 });
  const rl = sph(FULL, 0.04, '#d9a05a', 0.09, 0.04, 0.06); rl.scale.set(1.15, 0.75, 1);
  BITS.push(pm, bn, sl, sl2, pm2); }   // eaten in this order: mash + gravy, green beans, turkey slice
export const FLASH = new THREE.Group(); G.add(FLASH); FLASH.position.set(MPLATE[0], T, -0.21);
add(FLASH, new THREE.CylinderGeometry(0.27, 0.23, 0.02, 40), mat('#ffffff'), 0, 0.01, 0);
add(FLASH, new THREE.TorusGeometry(0.24, 0.008, 6, 40), mat('#d9e2ea'), 0, 0.021, 0, { rx: Math.PI / 2 });
{ const r = sph(FLASH, 0.045, '#d9a05a', 0.0, 0.045, 0.0); r.scale.set(1.15, 0.75, 1); }

// ---- the homemade trophy: gold foil-wrapped mug (crinkle bands, handle) on a small wooden block, red bow; origin = bottom centre ----
export const TROPHY = new THREE.Group(); G.add(TROPHY);
box(TROPHY, mat('#7a5532'), -0.06, 0, -0.05, 0.12, 0.045, 0.1);
const gold = mat('#f2c14e'), gold2 = mat('#d9a32c');
add(TROPHY, new THREE.CylinderGeometry(0.055, 0.05, 0.12, 20), gold, 0, 0.105, 0);
for (const y of [0.075, 0.115, 0.15]) add(TROPHY, new THREE.CylinderGeometry(0.057, 0.057, 0.008, 20), gold2, 0, y, 0, { ry: y * 9 });
add(TROPHY, new THREE.TorusGeometry(0.035, 0.012, 8, 16), gold, 0.065, 0.11, 0, {});
add(TROPHY, new THREE.TorusGeometry(0.035, 0.012, 8, 16), gold, -0.065, 0.11, 0, {});
for (const s of [-1, 1]) { const b = sph(TROPHY, 0.02, '#e8483f', s * 0.022, 0.03, 0.056); b.scale.set(1.3, 0.8, 0.5); }
sph(TROPHY, 0.012, '#c0392b', 0, 0.03, 0.06);

// Malik's fork as a 3D object while it dips into the plate (handle at his hand on the card, tines in the food); +z = handle -> tines
export const HF = new THREE.Group(); G.add(HF); { const inner = new THREE.Group(); HF.add(inner); forkMesh(inner); inner.position.z = 0.07; }
export const HFFOOD = sph(HF, 0.018, '#f6efd9', 0, 0.012, 0.13);
export const SETS = { home: { group: G, light: HOME.light } };
const pose = (o, p) => { o.visible = !!p; if (p) { o.position.set(p[0], p[1], p[2]); o.rotation.set(p[4] || 0, p[3] || 0, p[5] || 0); } };
export function setWorld(st) {
  pose(TROPHY, st.trophy);
  FULL.visible = !st.flashback; FLASH.visible = !!st.flashback;
  BITS.forEach((b, i) => { b.visible = i >= (st.eaten || 0); });
  MFORK3.visible = !!st.mfork; AFORK.visible = !!st.afork;
  HF.visible = !!st.hfork; if (st.hfork) { const [a, b, food] = st.hfork; HF.position.set(...a); HF.lookAt(new THREE.Vector3(...b).add(G.position));
    const L = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]); HF.scale.set(1.3, 1.3, L / 0.15); HFFOOD.visible = !!food; if (food) HFFOOD.material = mat(food); HFFOOD.position.z = 0.142; HFFOOD.scale.set(1, 1, 0.15 / L * 1.3); }
}
