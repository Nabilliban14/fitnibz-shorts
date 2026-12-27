// Touchdown in Aisle Seven (Dec 28, anti-inflammatory, SPORTS-COMMENTARY) — makeAisle restocked as snack aisle 7 at an H-E-B,
// plus a produce corner past the aisle's +z end (floor extended to z 12). Shelves run z -11..+5 on both sides (x ±1.1..±1.75).
// Hero pieces: Tasha's cart (movable group, handle on its -z side = toward the pusher, who walks toward +z / the camera) holding a
// cheese-puff bag (visible from shot 1 on, the replay reveal), a milk jug and a green box; a cheese-puff floor display mid-aisle
// (x 0.62, z -0.9) whose top bags hop toward her; a produce corner at z 6.2..7.6 (berries + greens crates, a pistachio bin with
// green bags) under a PRODUCE · A11 sign; an H-E-B logo header on the right end cap facing +z.
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import { makeAisle } from './sets.js';
import * as P from './paint.js';
import { ctex } from './paint.js';
export const TEXTPROPS = [];
const reg = (name, set, obj, opt = {}) => { TEXTPROPS.push({ name, set, obj, ...opt }); return obj; };
const HEBIMG = new Image(); HEBIMG.src = 'assets/heb.png'; await HEBIMG.decode();
const cyl = (g, r0, r1, h, c, x, y, z, o = {}, seg = 16) => add(g, new THREE.CylinderGeometry(r0, r1, h, seg), typeof c === 'string' ? mat(c) : c, x, y + h / 2, z, o);
const sph = (g, r, c, x, y, z) => add(g, new THREE.SphereGeometry(r, 12, 9), mat(c), x, y, z);

const aisle = makeAisle(0);
aisle.cart.visible = false;
const G = aisle.group;
// replace the SNACKS · 7 sign with an H-E-B red one (same hanging spot) and register it as a text prop
for (const m of [...G.children]) if (m.geometry?.type === 'PlaneGeometry' && Math.abs(m.position.z + 6) < 0.01 && m.position.y > 2.7) G.remove(m);
const signT = ctex('aisle7', 512, 160, (g, w, h) => { g.fillStyle = '#d7262f'; g.fillRect(0, 0, w, h); g.strokeStyle = '#ffffff'; g.lineWidth = 8; g.strokeRect(10, 10, w - 20, h - 20); g.fillStyle = '#fff'; g.font = 'bold 52px sans-serif'; g.textAlign = 'center'; g.fillText('AISLE 7 · SNACKS', w / 2, 98); });
export const sign = reg('aisle sign', 'aisle', add(G, new THREE.PlaneGeometry(1.5, 0.47), flat('#ffffff', signT), 0, 2.85, -6, { cast: false, recv: false }));
const rods = G.children.filter((m) => m.geometry?.type === 'CylinderGeometry' && Math.abs(m.position.z + 6) < 0.01 && m.position.y > 3);
// floor + ceiling extension for the produce corner (z 8..12), a low wall band on the far +z side is never seen (cameras look -z)
box(G, mat('#ffffff', P.tiles('#ece7dc', '#c9c0ae', 4)), -6, -0.1, 8, 12, 0.1, 6, 2.4, { cast: false });
box(G, mat('#f6f3ec'), -6, 3.4, 8, 12, 0.1, 6, 0, { cast: false });
for (const z of [6.5, 9.5]) box(G, flat('#fffbea'), -0.5, 3.36, z, 1.0, 0.03, 1.6, 0, { cast: false });
// end-cap faces at z +5 (solid panels so the shelf ends read clean), H-E-B header on the right end cap (4 cm proud)
for (const sd of [-1, 1]) box(G, mat('#e7ebee'), sd < 0 ? -1.78 : 1.08, 0, 4.98, 0.72, 2.3, 0.06);
// ---- bag textures (no words: graphic only) ----
const puffT = ctex('puffbag', 128, 192, (g, w, h) => { g.fillStyle = '#ff8a1a'; g.fillRect(0, 0, w, h); g.fillStyle = '#ffd24a'; g.fillRect(0, h * 0.18, w, h * 0.16);
  for (const [x, y, r] of [[40, 110, 16], [74, 104, 14], [58, 132, 15], [88, 134, 12], [36, 146, 11]]) { g.fillStyle = '#f6a91a'; g.beginPath(); g.ellipse(x, y, r * 1.5, r, 0.4, 0, 7); g.fill(); g.strokeStyle = '#b85a10'; g.lineWidth = 3; g.stroke(); }
  g.fillStyle = '#e8483f'; g.beginPath(); g.arc(w / 2, 26, 14, 0, 7); g.fill(); g.strokeStyle = 'rgba(42,22,48,0.85)'; g.lineWidth = 6; g.strokeRect(3, 3, w - 6, h - 6); });
const pistT = ctex('pistbag', 128, 192, (g, w, h) => { g.fillStyle = '#4fa84a'; g.fillRect(0, 0, w, h); g.fillStyle = '#f4f1ea'; g.fillRect(0, h * 0.14, w, h * 0.18);
  for (const [x, y] of [[38, 108], [70, 100], [54, 132], [86, 130], [40, 152], [74, 156]]) { g.fillStyle = '#d9c38a'; g.beginPath(); g.ellipse(x, y, 15, 11, 0.5, 0, 7); g.fill(); g.fillStyle = '#8cc04a'; g.beginPath(); g.ellipse(x + 2, y, 7, 5, 0.5, 0, 7); g.fill(); }
  g.strokeStyle = 'rgba(42,22,48,0.85)'; g.lineWidth = 6; g.strokeRect(3, 3, w - 6, h - 6); });
const side = (c) => mat(c);
const bagMats = (t, c) => [side(c), side(c), side(c), side(c), mat('#ffffff', t), mat('#ffffff', t)];
const bagGeo = new THREE.BoxGeometry(0.2, 0.28, 0.07);
const smallBag = new THREE.BoxGeometry(0.14, 0.2, 0.05);
// ---- cheese-puff floor display (mid-aisle, right side): a two-tier stand with 3 + 2 bags; the 2 top bags can hop toward Tasha ----
export const DISP = { x: 0.62, z: -0.9 };
box(G, mat('#d7262f'), DISP.x - 0.32, 0, DISP.z - 0.22, 0.64, 0.42, 0.44);
box(G, mat('#ffd24a'), DISP.x - 0.33, 0.42, DISP.z - 0.23, 0.66, 0.04, 0.46);
for (let i = 0; i < 3; i++) add(G, bagGeo, bagMats(puffT, '#ff8a1a'), DISP.x - 0.21 + i * 0.21, 0.6, DISP.z + 0.08, { ry: 0 });
export const topBags = [0, 1].map((i) => add(G, bagGeo, bagMats(puffT, '#ff8a1a'), 0, 0, 0));
// ---- Tasha's cart: wire basket (see-through), handle on the -z side (local +z rotated by PI) ----
export const cart = new THREE.Group(); G.add(cart);
const wire = mat('#c9ccd2');
box(cart, wire, -0.27, 0.45, -0.42, 0.54, 0.03, 0.82);
for (const [x0, z0, sx, sz] of [[-0.27, -0.42, 0.54, 0.02], [-0.27, 0.38, 0.54, 0.02], [-0.27, -0.42, 0.02, 0.82], [0.25, -0.42, 0.02, 0.82]]) { box(cart, wire, x0, 0.83, z0, sx, 0.02, sz); box(cart, wire, x0, 0.64, z0, sx, 0.012, sz); }
for (const [x, z] of [[-0.265, -0.415], [0.255, -0.415], [-0.265, 0.385], [0.255, 0.385]]) box(cart, wire, x, 0.45, z, 0.015, 0.4, 0.015);
for (let i = 1; i < 7; i++) { const z = -0.42 + i * 0.115; box(cart, wire, -0.268, 0.45, z, 0.008, 0.39, 0.008); box(cart, wire, 0.258, 0.45, z, 0.008, 0.39, 0.008); }
for (let i = 1; i < 5; i++) { const x = -0.27 + i * 0.108; box(cart, wire, x, 0.45, -0.418, 0.008, 0.39, 0.008); box(cart, wire, x, 0.45, 0.382, 0.008, 0.39, 0.008); }
box(cart, mat('#d7262f'), -0.29, 0.95, 0.47, 0.58, 0.045, 0.045);
for (const x of [-0.25, 0.25]) { add(cart, new THREE.BoxGeometry(0.03, 0.03, 0.14), wire, x, 0.9, 0.43, { rx: -0.6 }); add(cart, new THREE.BoxGeometry(0.03, 0.1, 0.03), wire, x, 0.92, 0.48); }
for (const [x, z] of [[-0.23, -0.34], [0.23, -0.34], [-0.23, 0.34], [0.23, 0.34]]) {
  box(cart, mat('#4a4f5c'), x - 0.015, 0.09, z - 0.015, 0.03, 0.36, 0.03);
  add(cart, new THREE.CylinderGeometry(0.052, 0.052, 0.032, 14), mat('#22252b'), x, 0.052, z, { rz: Math.PI / 2 });
}
// contents: cheese puffs (the replay's evidence) leaning on the front wall, milk jug, green-tea box
export const cartPuffs = add(cart, bagGeo, bagMats(puffT, '#ff8a1a'), 0.08, 0.62, -0.26, { rx: -0.12 });
cyl(cart, 0.07, 0.07, 0.2, '#f7f7f2', -0.13, 0.48, -0.12); cyl(cart, 0.025, 0.025, 0.04, '#4f8fd6', -0.13, 0.68, -0.12);
box(cart, mat('#56a85e'), -0.2, 0.48, 0.08, 0.16, 0.12, 0.2);
cart.rotation.y = Math.PI;
// ---- produce corner (z 6.0..7.8) ----
const crate = (x, z, w, d, fill, n = 14, r = 0.045) => { box(G, mat('#b98a5a'), x - w / 2, 0, z - d / 2, w, 0.72, d); box(G, mat('#8a6038'), x - w / 2 - 0.01, 0.72, z - d / 2 - 0.01, w + 0.02, 0.04, d + 0.02);
  for (let i = 0; i < n; i++) for (let j = 0; j < 3; j++) sph(G, r, fill[(i + j) % fill.length], x - w / 2 + 0.07 + (i % 7) * (w - 0.14) / 6, 0.78 + 0.01 * (i % 2), z - d / 2 + 0.08 + j * (d - 0.16) / 2 + (i >= 7 ? 0.04 : 0)); };
crate(1.0, 7.0, 0.7, 0.5, ['#3b4f9f', '#2f3f8f', '#4a5fb0']);           // blueberries
crate(1.85, 7.0, 0.7, 0.5, ['#56a85e', '#3f8f4f', '#7cc36a'], 14, 0.07); // greens
crate(-1.85, 7.0, 0.7, 0.5, ['#e8483f', '#d63a3a'], 14, 0.065);          // apples
// pistachio bin: low wooden bin with bags standing in two rows, top bags graspable (hero = PIST, lifted by Tasha)
export const BIN = { x: -0.85, z: 5.7 };
box(G, mat('#b98a5a'), BIN.x - 0.36, 0, BIN.z - 0.28, 0.72, 0.62, 0.56);
box(G, mat('#8a6038'), BIN.x - 0.37, 0.62, BIN.z - 0.29, 0.74, 0.04, 0.58);
for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) if (!(i === 3 && j === 1)) add(G, smallBag, bagMats(pistT, '#4fa84a'), BIN.x - 0.24 + i * 0.16, 0.76, BIN.z - 0.1 + j * 0.16, { rx: -0.1 });
export const pist = add(G, smallBag, bagMats(pistT, '#4fa84a'), 0, 0, 0);
export const PIST0 = [BIN.x + 0.24, 0.76, BIN.z + 0.06];
// PRODUCE · A11 sign on a post behind the bin, facing +z
cyl(G, 0.025, 0.025, 1.7, '#4a4f5c', BIN.x - 0.3, 0, BIN.z - 0.3);
const prodT = ctex('prodA11', 640, 200, (g, w, h) => { g.fillStyle = '#3f8f4f'; g.fillRect(0, 0, w, h); g.strokeStyle = '#ffffff'; g.lineWidth = 10; g.strokeRect(12, 12, w - 24, h - 24);
  g.fillStyle = '#ffffff'; g.fillRect(34, 46, 210, 210 * 174 / 500 + 20); g.drawImage(HEBIMG, 44, 56, 190, 190 * 174 / 500);
  g.textAlign = 'center'; g.fillStyle = '#ffffff'; g.font = 'bold 66px sans-serif'; g.fillText('PRODUCE', 440, 92); g.fillStyle = '#ffd84a'; g.font = 'bold 60px sans-serif'; g.fillText('A11', 440, 162); });
box(G, mat('#2f6f3f'), BIN.x - 0.3 - 0.45, 1.42, BIN.z - 0.24, 0.9, 0.3, 0.03);
export const prodSign = reg('produce sign', 'aisle', add(G, new THREE.PlaneGeometry(0.86, 0.269), flat('#ffffff', prodT), BIN.x - 0.3, 1.57, BIN.z - 0.19, { cast: false }));
const L = { dir: [-0.35, 0.9, 0.45], tgt: [0, 0, 0], lit: [1.44, 1.42, 1.36], shade: [0.62, 0.62, 0.82], lift: [0.03, 0.035, 0.06], bg: '#dfe9e2', sat: 1.1, tint: '#ffffff' };
export const SETS = { aisle: { group: G, light: L } };
/** st.cart = [x, z, ry]; st.hop = 0..1 (top display bags hop toward Tasha); st.pist = {p:[x,y,z], ry} | null (on the bin) */
export function setWorld(st, f) {
  const c = st.cart || [0, 0, 0]; cart.position.set(c[0], 0, c[1]); cart.rotation.y = Math.PI + (c[2] || 0);
  sign.visible = !st.hideSign; for (const r of rods) r.visible = !st.hideSign;
  const h = st.hop || 0;
  topBags.forEach((b, i) => { const k = Math.max(0, Math.sin((f * 0.35 + i * 1.4))) * h; b.position.set(DISP.x - 0.1 + i * 0.2 - 0.06 * h, 0.9 + 0.08 * k, DISP.z + 0.05 + 0.05 * h); b.rotation.set(0, 0.2 * h, 0.25 * h * (i ? 1 : 0.6)); });
  if (st.pist) { pist.position.set(...st.pist.p); pist.rotation.set(0, st.pist.ry || 0, st.pist.rz || 0); } else { pist.position.set(...PIST0); pist.rotation.set(-0.1, 0, 0); }
}
