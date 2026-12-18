// The Museum of Snack Ingredients — gallery (new set, x 0). Back wall face z -3.0 with the museum's name sign and framed
// whole-food paintings (all ≥4 cm off the wall), wood floor, bench. Exhibit A: pedestal at x -0.7, z -1.2 (top 1.0) with a granola
// bar under a metal-frame case and an ingredient scroll that unrolls down the pedestal front onto the floor. Exhibit B: open pedestal
// at x 0.75 with a fruit-and-nut bar (movable: Greta picks it up) plus a cashew and a date. Brass plaques on both.
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import * as P from './paint.js';
import { ctex } from './paint.js';
const G = new THREE.Group(); scene.add(G);
const cyl = (g, r0, r1, h, c, x, y, z, o = {}) => add(g, new THREE.CylinderGeometry(r0, r1, h, 20), typeof c === 'string' ? mat(c) : c, x, y + h / 2, z, o);
export const PTOP = 1.0, AX = -0.7, SX0 = -0.78, AZ = -1.2, BX = 0.75, BZ = -1.2;
box(G, mat('#ffffff', P.wood('#c7a37a', '#7a5532', 'musfloor')), -9, -0.1, -6, 18, 0.1, 12, 1.4, { cast: false });
box(G, mat('#ffffff', P.plaster('#f3efe6', 'muswall')), -9, 0, -3.2, 18, 4.2, 0.2, 2.5, { cast: false });
box(G, mat('#8a6a4a'), -9, 0, -3.0, 18, 0.14, 0.03, 0, { cast: false }); // skirting (3 cm proud)
const signT = ctex('mussign2', 1024, 200, (g, w, h) => { g.fillStyle = '#2a1630'; g.fillRect(0, 0, w, h); g.strokeStyle = '#c9a36a'; g.lineWidth = 12; g.strokeRect(6, 6, w - 12, h - 12); g.fillStyle = '#f3e3b0'; g.font = 'bold 52px serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('MUSEUM OF SNACK INGREDIENTS', w / 2, h / 2 - 10); g.fillStyle = '#c9a36a'; g.fillRect(w * 0.2, h - 34, w * 0.6, 8); });
add(G, new THREE.PlaneGeometry(2.4, 0.47), flat('#ffffff', signT), 0.05, 3.12, -2.95, { cast: false });
// framed paintings: banana, apple, broccoli (frames 5 cm proud, canvases 7 cm)
const paint = (key, draw) => ctex('art' + key, 256, 320, (g, w, h) => { g.fillStyle = '#fbf3df'; g.fillRect(0, 0, w, h); draw(g, w, h); });
const arts = [
  ['banana', -2.3, (g, w, h) => { g.strokeStyle = '#f2c14e'; g.lineWidth = 46; g.lineCap = 'round'; g.beginPath(); g.arc(w / 2 + 60, h / 2 - 30, 100, 2.0, 3.6); g.stroke(); g.strokeStyle = '#2a1630'; g.lineWidth = 6; g.stroke(); }],
  ['apple', 2.4, (g, w, h) => { g.fillStyle = '#e8483f'; g.beginPath(); g.arc(w / 2 - 30, h / 2, 64, 0, 7); g.arc(w / 2 + 30, h / 2, 64, 0, 7); g.fill(); g.fillStyle = '#56a85e'; g.beginPath(); g.ellipse(w / 2 + 20, h / 2 - 84, 26, 12, -0.5, 0, 7); g.fill(); g.strokeStyle = '#6b3e22'; g.lineWidth = 8; g.beginPath(); g.moveTo(w / 2, h / 2 - 60); g.lineTo(w / 2 + 4, h / 2 - 96); g.stroke(); }],
  ['broc', -0.35, (g, w, h) => { g.fillStyle = '#7cc36a'; g.fillRect(w / 2 - 18, h / 2, 36, 90); g.fillStyle = '#3f8f4f'; for (const [x, y] of [[-50, -10], [0, -40], [50, -10], [-25, -55], [25, -55]]) { g.beginPath(); g.arc(w / 2 + x, h / 2 + y, 40, 0, 7); g.fill(); } }],
];
for (const [k, x, draw] of arts) { box(G, mat('#c9a36a'), x - 0.33, 1.25, -2.98, 0.66, 0.82, 0.03); add(G, new THREE.PlaneGeometry(0.56, 0.7), flat('#ffffff', paint(k, draw)), x, 1.66, -2.93, { cast: false }); }
// bench
box(G, mat('#7a5532'), 1.7, 0.4, -2.3, 1.2, 0.06, 0.4); for (const x of [1.75, 2.8]) box(G, mat('#4a3322'), x, 0, -2.25, 0.08, 0.4, 0.3);
// pedestals
const ped = (x, z) => { box(G, mat('#ffffff'), x - 0.22, 0, z - 0.22, 0.44, PTOP - 0.03, 0.44); box(G, mat('#eae4d6'), x - 0.25, PTOP - 0.03, z - 0.25, 0.5, 0.03, 0.5); };
ped(AX, AZ); ped(BX, BZ);
// exhibit A case: thin metal frame only (no glass, so nothing smears the bar)
const fr = mat('#b9c2c9'); const ch = 0.34, cw = 0.4;
for (const [dx, dz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) box(G, fr, AX + dx * cw / 2 - 0.008, PTOP, AZ + dz * cw / 2 - 0.008, 0.016, ch, 0.016);
for (const dz of [-1, 1]) box(G, fr, AX - cw / 2, PTOP + ch, AZ + dz * cw / 2 - 0.008, cw, 0.016, 0.016);
for (const dx of [-1, 1]) box(G, fr, AX + dx * cw / 2 - 0.008, PTOP + ch, AZ - cw / 2, 0.016, 0.016, cw);
// the granola bar (exhibit A) on a little stand
const barA = ctex('barA', 256, 96, (g, w, h) => { g.fillStyle = '#e9c46a'; g.fillRect(0, 0, w, h); g.fillStyle = '#7a3b1f'; g.fillRect(0, h * 0.3, w, h * 0.4); g.fillStyle = '#ffffff'; g.font = 'bold 30px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('CHEWY GRANOLA', w / 2, h / 2 + 2); });
add(G, new THREE.BoxGeometry(0.06, 0.08, 0.06), mat('#2a2c33'), AX, PTOP + 0.04, AZ);
add(G, new THREE.BoxGeometry(0.2, 0.06, 0.025), [mat('#e9c46a'), mat('#e9c46a'), mat('#e9c46a'), mat('#e9c46a'), mat('#ffffff', barA), mat('#e9c46a')], AX, PTOP + 0.11, AZ + 0.01, { rx: -0.25 });
// ingredient scroll: hangs from the case front down the pedestal, then runs along the floor toward the camera
const lines = ['INGREDIENTS:', 'granola', 'whole grain oats', 'brown sugar', 'crisp rice', 'rice flour', 'sugar', 'salt', 'malted barley', 'rolled wheat', 'soybean oil', 'dried coconut', 'wheat flour', 'XKQ#$%?!', 'soy lecithin', 'caramel color', 'nonfat milk', 'chocolate chips', 'corn syrup', 'glycerin', 'sorbitol', 'molasses', 'natural flavor', 'BHT', '...and more'];
const scrollT = ctex('scroll', 256, 2048, (g, w, h) => { g.fillStyle = '#fbf3df'; g.fillRect(0, 0, w, h); g.strokeStyle = '#c9a36a'; g.lineWidth = 8; g.strokeRect(6, -10, w - 12, h + 20);
  g.fillStyle = '#2a1630'; g.textAlign = 'center'; lines.forEach((t, i) => { g.font = i === 0 ? 'bold 30px sans-serif' : '26px sans-serif'; g.fillStyle = i === 13 ? '#e8483f' : '#2a1630'; g.fillText((i ? i + '. ' : '') + t, w / 2, 50 + i * 80); }); });
export const SCROLL_W = 0.24;
const SX = AX - 0.08;
const scrollV = add(G, new THREE.PlaneGeometry(SCROLL_W, 1), flat('#ffffff', scrollT.clone()), SX, 0, AZ + 0.27, { cast: false });
const scrollF = add(G, new THREE.PlaneGeometry(SCROLL_W, 1), flat('#ffffff', scrollT.clone()), SX, 0.006, 0, { cast: false, rx: -Math.PI / 2 });
scrollV.material.map.needsUpdate = true; scrollF.material.map.needsUpdate = true;
const roll = add(G, new THREE.CylinderGeometry(0.03, 0.03, SCROLL_W + 0.02, 14), mat('#fbf3df'), SX, 0, 0, { rz: Math.PI / 2 });
// exhibit B: fruit-and-nut bar (movable), a cashew and a date on the pedestal
const barBT = ctex('barB', 256, 96, (g, w, h) => { g.fillStyle = '#f4ecd8'; g.fillRect(0, 0, w, h); g.fillStyle = '#c98a4a'; g.fillRect(0, h * 0.3, w, h * 0.4); g.fillStyle = '#ffffff'; g.font = 'bold 30px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('CASHEW COOKIE', w / 2, h / 2 + 2); });
export const barB = new THREE.Group(); G.add(barB);
add(barB, new THREE.BoxGeometry(0.17, 0.05, 0.025), [mat('#f4ecd8'), mat('#f4ecd8'), mat('#f4ecd8'), mat('#f4ecd8'), mat('#ffffff', barBT), mat('#f4ecd8')], 0, 0, 0);
export const BAR0 = [BX - 0.08, PTOP + 0.04, BZ + 0.06];
const cashew = add(G, new THREE.TorusGeometry(0.03, 0.014, 8, 16, Math.PI * 1.2), mat('#f2dcb0'), BX + 0.1, PTOP + 0.02, BZ - 0.02, { rx: -Math.PI / 2 + 0.3 });
const date = add(G, new THREE.SphereGeometry(0.03, 14, 10), mat('#6b3e22'), BX + 0.12, PTOP + 0.03, BZ + 0.09); date.scale.set(1.5, 0.8, 0.9);
// brass plaques on the pedestal fronts (4 cm proud)
const plaque = (key, t1, t2) => ctex('plq' + key, 256, 128, (g, w, h) => { g.fillStyle = '#c9a36a'; g.fillRect(0, 0, w, h); g.strokeStyle = '#7a5532'; g.lineWidth = 8; g.strokeRect(4, 4, w - 8, h - 8); g.fillStyle = '#2a1630'; g.textAlign = 'center'; g.font = 'bold 40px serif'; g.fillText(t1, w / 2, 56); g.font = '24px serif'; g.fillText(t2, w / 2, 98); });
add(G, new THREE.PlaneGeometry(0.19, 0.095), flat('#ffffff', plaque('A', 'EXHIBIT A', 'granola bar')), AX + 0.135, 0.8, AZ + 0.24, { cast: false });
add(G, new THREE.PlaneGeometry(0.28, 0.14), flat('#ffffff', plaque('B', 'EXHIBIT B', 'fruit & nut bar')), BX, 0.78, BZ + 0.26, { cast: false });
// velvet rope in front of exhibit A
for (const x of [AX - 0.45, AX + 0.45]) { cyl(G, 0.02, 0.02, 0.9, '#c9a36a', x, 0, AZ + 0.62); cyl(G, 0.12, 0.12, 0.02, '#c9a36a', x, 0, AZ + 0.62); add(G, new THREE.SphereGeometry(0.035, 10, 8), mat('#c9a36a'), x, 0.92, AZ + 0.62); }
const rope = new THREE.CatmullRomCurve3([new THREE.Vector3(AX - 0.45, 0.88, AZ + 0.62), new THREE.Vector3(AX, 0.72, AZ + 0.64), new THREE.Vector3(AX + 0.45, 0.88, AZ + 0.62)]);
add(G, new THREE.TubeGeometry(rope, 20, 0.018, 8), mat('#b8323a'), 0, 0, 0);
const L = { dir: [-0.35, 0.88, 0.5], tgt: [0, 0, -1.2], lit: [1.44, 1.42, 1.36], shade: [0.62, 0.62, 0.8], lift: [0.03, 0.035, 0.06], bg: '#f3efe6', sat: 1.04, tint: '#ffffff' };
export const SETS = { museum: { group: G, light: L } };
/** st.scroll = metres of scroll out (0..2.2); st.bar = [x,y,z,rz] or undefined (on its pedestal) */
export function setWorld(st) {
  const Lm = st.scroll ?? 2.2, vert = Math.min(Lm, PTOP + 0.11), flo = Math.max(0, Lm - vert);
  scrollV.scale.y = Math.max(0.001, vert); scrollV.position.y = PTOP + 0.11 - vert / 2; scrollV.material.map.repeat.set(1, vert / 2.2); scrollV.material.map.offset.set(0, 1 - vert / 2.2);
  scrollF.visible = flo > 0.01; scrollF.scale.y = Math.max(0.001, flo); scrollF.position.z = AZ + 0.27 + flo / 2; scrollF.material.map.repeat.set(1, flo / 2.2); scrollF.material.map.offset.set(0, 1 - Lm / 2.2);
  roll.position.set(SX, flo > 0.01 ? 0.03 : PTOP + 0.11 - vert, AZ + 0.3 + flo);
  const b = st.bar || BAR0; barB.position.set(b[0], b[1], b[2]); barB.rotation.set(0, 0, b[3] || 0); barB.visible = !st.barGone;
}
