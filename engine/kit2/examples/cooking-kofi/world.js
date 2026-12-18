// Cooking With Kofi — TV cooking-show studio (new set, x 0). Back wall z -3.0 with the show sign, back counter + an untouched
// oven (still wearing its NEW sticker), fridge, studio light stands, a kitchen island (x -1..1, z -1..-0.4, top 0.96) where Kofi
// stands behind it (z -1.35). Movable props: puffed-rice box, granola bag, milk jug (all tilt to pour), bowl with fill levels.
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import * as P from './paint.js';
import { ctex } from './paint.js';
const G = new THREE.Group(); scene.add(G);
const cyl = (g, r0, r1, h, c, x, y, z, o = {}) => add(g, new THREE.CylinderGeometry(r0, r1, h, 22), typeof c === 'string' ? mat(c) : c, x, y + h / 2, z, o);
const sph = (g, r, c, x, y, z) => add(g, new THREE.SphereGeometry(r, 12, 9), mat(c), x, y, z);
export const TOP = 0.96;
// floor + walls
box(G, mat('#ffffff', P.wood('#c99a63', '#6a4528', 'studiofloor')), -9, -0.1, -6, 18, 0.1, 12, 1.4, { cast: false });
box(G, mat('#ffffff', P.plaster('#f6d49a', 'kofiwall')), -9, 0, -3.2, 18, 4, 0.2, 2.5, { cast: false });
box(G, mat('#ffffff', P.plaster('#ea8d5b', 'kofiwall2')), -9, 0, -3.2, 18, 0.12, 0.26, 0, { cast: false }); // baseboard stripe
// show sign (5 cm in front of the wall face)
const signT = ctex('kofisign', 1024, 256, (g, w, h) => {
  g.fillStyle = '#e8483f'; g.beginPath(); g.roundRect(8, 8, w - 16, h - 16, 60); g.fill(); g.lineWidth = 14; g.strokeStyle = '#2a1630'; g.stroke();
  g.fillStyle = '#ffffff'; g.font = 'bold 84px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('COOKING WITH KOFI', w / 2, h / 2 + 6);
  g.fillStyle = '#ffd84a'; for (const x of [70, w - 70]) { g.beginPath(); g.arc(x, h / 2, 26, 0, 7); g.fill(); }
});
add(G, new THREE.PlaneGeometry(1.7, 0.43), flat('#ffffff', signT), 0, 2.78, -2.95, { cast: false });
// back counter + cabinets
box(G, mat('#ffffff', P.cabinet('#4fb3a6')), -2.6, 0, -3.0, 5.2, 0.88, 0.6);
box(G, mat('#f4f1ea'), -2.65, 0.88, -3.02, 5.3, 0.05, 0.66);
box(G, mat('#ffffff', P.cabinet('#4fb3a6')), -2.6, 1.6, -3.0, 1.6, 0.7, 0.35);
box(G, mat('#ffffff', P.cabinet('#4fb3a6')), 1.0, 1.6, -3.0, 1.6, 0.7, 0.35);
// the oven nobody uses (black door, NEW sticker 4 cm proud of the door)
box(G, mat('#d9dde2'), 0.55, 0, -2.98, 0.78, 0.9, 0.62);
box(G, mat('#2a2c33'), 0.63, 0.12, -2.33, 0.62, 0.5, 0.03);
box(G, mat('#c9ccd2'), 0.68, 0.66, -2.32, 0.52, 0.04, 0.05);
for (const x of [0.7, 1.1]) for (const z of [-2.86, -2.56]) cyl(G, 0.1, 0.1, 0.02, '#2a2c33', x, 0.93, z);
const newT = ctex('newtag', 256, 128, (g, w, h) => { g.fillStyle = '#ffd84a'; g.beginPath(); g.roundRect(4, 4, w - 8, h - 8, 30); g.fill(); g.lineWidth = 8; g.strokeStyle = '#2a1630'; g.stroke(); g.fillStyle = '#e8483f'; g.font = 'bold 76px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('NEW!', w / 2, h / 2 + 4); });
box(G, mat('#c9ccd2'), 0.55, 0.93, -2.98, 0.78, 0.24, 0.08);
add(G, new THREE.PlaneGeometry(0.3, 0.15), flat('#ffffff', newT), 0.94, 1.05, -2.86, { cast: false, rz: 0.1 });
// fridge (left)
box(G, mat('#e9eef2'), -2.45, 0, -2.95, 0.8, 1.95, 0.7);
box(G, mat('#c9ccd2'), -1.75, 0.95, -2.24, 0.04, 0.5, 0.05);
// studio light stands
for (const sx of [-2.7, 2.7]) {
  cyl(G, 0.025, 0.025, 2.1, '#3b3f52', sx, 0, -0.9); cyl(G, 0.32, 0.32, 0.03, '#3b3f52', sx, 0, -0.9);
  add(G, new THREE.BoxGeometry(0.5, 0.36, 0.22), mat('#2a2c33'), sx, 2.2, -0.9, { ry: sx > 0 ? -0.5 : 0.5 });
  add(G, new THREE.PlaneGeometry(0.42, 0.28), flat('#fff6d6'), sx - Math.sign(sx) * 0.07, 2.2, -0.78, { ry: sx > 0 ? -0.5 : 0.5, cast: false });
}
// plants
for (const px of [-3.4, 3.4]) { cyl(G, 0.22, 0.17, 0.42, '#c4673f', px, 0, -2.5); for (let i = 0; i < 7; i++) sph(G, 0.21, i % 2 ? '#3f8f4f' : '#56a85e', px + 0.18 * Math.cos(i * 0.9), 0.62 + 0.13 * (i % 3), -2.5 + 0.18 * Math.sin(i * 0.9)); }
// island
box(G, mat('#ffffff', P.cabinet('#f2c14e')), -1.0, 0, -1.0, 2.0, 0.9, 0.6);
box(G, mat('#ffffff', P.wood('#e9d2ac', '#b38a5a', 'islandtop')), -1.08, 0.9, -1.06, 2.16, 0.06, 0.72, 1);
const kT = ctex('kofiisland', 512, 160, (g, w, h) => { g.fillStyle = '#ffffff'; g.beginPath(); g.roundRect(6, 6, w - 12, h - 12, 40); g.fill(); g.lineWidth = 10; g.strokeStyle = '#2a1630'; g.stroke(); g.fillStyle = '#e8483f'; g.font = 'bold 84px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('EP. 47', w / 2, h / 2 + 4); });
add(G, new THREE.PlaneGeometry(0.8, 0.25), flat('#ffffff', kT), 0, 0.28, -0.36, { cast: false });
// bowl (fill: granola layer + milk layer)
export const BOWL = [0.08, -0.9];
const bowl = new THREE.Group(); G.add(bowl); bowl.position.set(BOWL[0], TOP, BOWL[1]);
add(bowl, new THREE.CylinderGeometry(0.13, 0.08, 0.09, 26, 1, true), mat('#ffffff', null, { side: THREE.DoubleSide }), 0, 0.045, 0);
add(bowl, new THREE.CylinderGeometry(0.08, 0.08, 0.01, 22), mat('#ffffff'), 0, 0.005, 0);
add(bowl, new THREE.TorusGeometry(0.13, 0.008, 8, 30), mat('#4f8fd6'), 0, 0.09, 0, { rx: Math.PI / 2 });
const gran = new THREE.Group(); bowl.add(gran);
const granDisc = add(gran, new THREE.CylinderGeometry(0.115, 0.115, 0.01, 24), mat('#b9783f'), 0, 0, 0);
const clusters = []; for (let i = 0; i < 16; i++) { const a = i * 2.4, r = 0.03 + 0.07 * ((i * 7) % 10) / 10; clusters.push(sph(gran, 0.014 + 0.004 * (i % 3), i % 3 ? '#c98a4a' : '#9a5f2e', r * Math.cos(a), 0.008, r * Math.sin(a))); }
const milkDisc = add(bowl, new THREE.CylinderGeometry(0.118, 0.118, 0.008, 24), mat('#fbfaf6'), 0, 0, 0);
// puffed-rice box (movable)
const riceT = ctex('ricebox', 256, 384, (g, w, h) => { g.fillStyle = '#7cc8f2'; g.fillRect(0, 0, w, h); g.fillStyle = '#ffffff'; g.font = 'bold 54px sans-serif'; g.textAlign = 'center'; g.fillText('PUFFED', w / 2, 92); g.fillText('RICE', w / 2, 150);
  for (let i = 0; i < 9; i++) { g.beginPath(); g.ellipse(50 + (i % 3) * 78, 220 + Math.floor(i / 3) * 52, 26, 16, 0.4, 0, 7); g.fillStyle = '#fff8e8'; g.fill(); g.lineWidth = 4; g.strokeStyle = '#2a1630'; g.stroke(); } g.lineWidth = 10; g.strokeStyle = '#2a1630'; g.strokeRect(5, 5, w - 10, h - 10); });
export const rice = new THREE.Group(); G.add(rice);
add(rice, new THREE.BoxGeometry(0.2, 0.3, 0.07), [mat('#7cc8f2'), mat('#7cc8f2'), mat('#7cc8f2'), mat('#7cc8f2'), mat('#ffffff', riceT), mat('#7cc8f2')], 0, 0.15, 0);
// granola bag (movable) — opening at the top
const granT = ctex('granbag', 256, 384, (g, w, h) => { g.fillStyle = '#f2c14e'; g.fillRect(0, 0, w, h); g.fillStyle = '#7a3b1f'; g.fillRect(0, 120, w, 130); g.fillStyle = '#ffffff'; g.font = 'bold 50px sans-serif'; g.textAlign = 'center'; g.fillText('PEANUT', w / 2, 172); g.fillText('BUTTER', w / 2, 226); g.fillStyle = '#7a3b1f'; g.font = 'bold 44px sans-serif'; g.fillText('GRANOLA', w / 2, 80);
  g.fillStyle = '#c98a4a'; for (let i = 0; i < 7; i++) { g.beginPath(); g.arc(46 + i * 28, 310 + (i % 2) * 18, 14, 0, 7); g.fill(); } g.lineWidth = 10; g.strokeStyle = '#2a1630'; g.strokeRect(5, 5, w - 10, h - 10); });
export const bag = new THREE.Group(); G.add(bag);
add(bag, new THREE.BoxGeometry(0.19, 0.28, 0.08), [mat('#f2c14e'), mat('#f2c14e'), mat('#f2c14e'), mat('#f2c14e'), mat('#ffffff', granT), mat('#f2c14e')], 0, 0.14, 0);
add(bag, new THREE.BoxGeometry(0.19, 0.03, 0.03), mat('#e0ad3c'), 0, 0.295, 0);
// milk jug (movable) — spout at top-left
export const jug = new THREE.Group(); G.add(jug);
add(jug, new THREE.BoxGeometry(0.15, 0.24, 0.15), mat('#ffffff'), 0, 0.12, 0);
add(jug, new THREE.BoxGeometry(0.151, 0.06, 0.151), mat('#e8483f'), 0, 0.15, 0);
cyl(jug, 0.03, 0.03, 0.04, '#e8483f', -0.04, 0.24, 0);
add(jug, new THREE.TorusGeometry(0.045, 0.012, 6, 14, Math.PI), mat('#f4f1ea'), 0.075, 0.14, 0, { rz: -Math.PI / 2 });
// pour streams
const drops = []; for (let i = 0; i < 9; i++) { const d = sph(G, 0.016, i % 2 ? '#c98a4a' : '#9a5f2e', 0, 0, 0); d.visible = false; drops.push(d); }
const milk = add(G, new THREE.CylinderGeometry(0.012, 0.012, 1, 10), mat('#fbfaf6'), 0, 0, 0); milk.visible = false;
const L = { dir: [-0.4, 0.88, 0.5], tgt: [0, 0, -1], lit: [1.44, 1.42, 1.36], shade: [0.62, 0.6, 0.8], lift: [0.03, 0.035, 0.06], bg: '#f6d49a', sat: 1.08, tint: '#ffffff' };
export const SETS = { studio: { group: G, light: L } };
const place = (o, p) => { o.visible = !!p; if (!p) return; o.position.set(p[0], p[1], p[2]); o.rotation.set(0, 0, p[3] || 0); o.updateMatrixWorld(true); };
export const RICE0 = [-0.55, TOP, -0.86], BAG0 = [0.6, TOP, -0.86], JUG0 = [0.84, TOP, -0.78];
/** st.rice/st.bag/st.jug = [x,y,z,rz] or null (hidden); st.gran 0..1 granola fill, st.milk 0..1 milk fill; st.pourG / st.pourM 0..1 stream phase */
export function setWorld(st, f) {
  place(rice, st.rice === undefined ? RICE0 : st.rice); place(bag, st.bag === undefined ? BAG0 : st.bag); place(jug, st.jug === undefined ? JUG0 : st.jug);
  const g = st.gran ?? 0, m = st.milk ?? 0;
  gran.visible = g > 0.01; gran.position.y = 0.012 + 0.05 * g; gran.scale.setScalar(0.6 + 0.4 * g);
  milkDisc.visible = m > 0.01; milkDisc.position.y = 0.012 + 0.058 * m; milkDisc.scale.set(0.62 + 0.38 * m, 1, 0.62 + 0.38 * m);
  // granola stream: from the bag's opening (live, after rotation) down into the bowl
  const bowlTop = new THREE.Vector3(BOWL[0], TOP + 0.06 + 0.04 * g, BOWL[1]);
  for (let i = 0; i < drops.length; i++) drops[i].visible = false;
  if (st.pourG) { const o = bag.localToWorld(new THREE.Vector3(0, 0.3, 0));
    for (let i = 0; i < drops.length; i++) { const t = ((f * 0.11 + i / drops.length) % 1); const p = o.clone().lerp(bowlTop, t); p.x += 0.012 * Math.sin(i * 2.1 + f * 0.3); drops[i].position.copy(p); drops[i].visible = true; } }
  milk.visible = false;
  if (st.pourM) { const o = jug.localToWorld(new THREE.Vector3(-0.04, 0.26, 0)); const b = new THREE.Vector3(BOWL[0] + 0.02, TOP + 0.05 + 0.05 * m, BOWL[1]);
    const mid = o.clone().add(b).multiplyScalar(0.5), len = o.distanceTo(b); milk.position.copy(mid); milk.scale.set(1, len, 1);
    milk.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(o).normalize()); milk.visible = true; }
}
