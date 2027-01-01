// Pickleball Milk (Jan 2) — adapted from wrong-group-chat: late-afternoon golden light. Outdoor pickleball court (new set, x 0): blue court inside a green surround, white lines (3 cm proud),
// net across z -3, chain-link fence, light poles, trees; a park bench behind the near baseline (seat front edge z 4.62, facing +z)
// for the phone shots. 3D paddles follow the players' hands; a yellow ball bounces over the net in the opening.
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import * as P from './paint.js';
import { ctex } from './paint.js';
const G = new THREE.Group(); scene.add(G);
const cyl = (g, r0, r1, h, c, x, y, z, o = {}) => add(g, new THREE.CylinderGeometry(r0, r1, h, 16), mat(c), x, y + h / 2, z, o);
const sph = (g, r, c, x, y, z) => add(g, new THREE.SphereGeometry(r, 14, 10), mat(c), x, y, z);
box(G, mat('#ffffff', P.plaster('#8fcf6a', 'pkgrass')), -40, -0.12, -60, 80, 0.1, 90, 4, { cast: false });
box(G, mat('#4f9a6a'), -6, -0.06, -12.5, 12, 0.05, 26, 0, { cast: false }); // surround reaches past the bench so its edge never shows
box(G, mat('#3f73b8'), -3.05, -0.02, -9.7, 6.1, 0.03, 13.4, 0, { cast: false });
const line = mat('#f7f7f2'), L = (x0, z0, w, d) => box(G, line, x0, 0.01, z0, w, 0.02, d, 0, { cast: false });
L(-3.05, -9.7, 0.06, 13.4); L(2.99, -9.7, 0.06, 13.4); L(-3.05, -9.7, 6.1, 0.06); L(-3.05, 3.64, 6.1, 0.06);
L(-3.05, -5.16, 6.1, 0.05); L(-3.05, -0.89, 6.1, 0.05); L(-0.025, -9.7, 0.05, 4.54); L(-0.025, -0.89, 0.05, 4.53);
// net: posts + band + mesh
for (const x of [-3.25, 3.25]) cyl(G, 0.04, 0.04, 0.95, '#2b2e36', x, 0, -3);
const netT = ctex('pknet', 256, 128, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = 'rgba(25,25,35,0.32)'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(30,30,40,0.9)'; g.lineWidth = 3; for (let i = 0; i <= w; i += 14) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, h); g.stroke(); } for (let j = 0; j <= h; j += 14) { g.beginPath(); g.moveTo(0, j); g.lineTo(w, j); g.stroke(); } });
const nm = flat('#ffffff', netT); nm.transparent = true; nm.alphaTest = 0.05; nm.depthWrite = false; // net mesh visibly covers the far players' legs (reviewer, Dec 16)
add(G, new THREE.PlaneGeometry(6.5, 0.8), nm, 0, 0.46, -3, { cast: false, recv: false });
box(G, mat('#ffffff'), -3.25, 0.86, -3.03, 6.5, 0.06, 0.06, 0, { cast: false });
// fence (chain link) around: back + sides, posts
const fenceT = ctex('pkfence', 256, 256, (g, w, h) => { g.clearRect(0, 0, w, h); g.strokeStyle = 'rgba(160,170,180,0.9)'; g.lineWidth = 3; for (let i = -h; i < w; i += 22) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i + h, h); g.stroke(); g.beginPath(); g.moveTo(i + h, 0); g.lineTo(i, h); g.stroke(); } });
const fm = flat('#ffffff', fenceT); fm.transparent = true; fm.alphaTest = 0.3; fenceT.wrapS = fenceT.wrapT = THREE.RepeatWrapping; fenceT.repeat.set(8, 1.5);
add(G, new THREE.PlaneGeometry(12, 3), fm, 0, 1.5, -12.4, { cast: false, recv: false });
for (const x of [-6, 6]) { add(G, new THREE.PlaneGeometry(14, 3), fm, x, 1.5, -5.5, { ry: Math.PI / 2, cast: false, recv: false }); }
for (let i = 0; i <= 6; i++) { cyl(G, 0.04, 0.04, 3.05, '#8a8f98', -6 + i * 2, 0, -12.4); }
for (const x of [-6, 6]) for (let i = 0; i <= 7; i++) cyl(G, 0.04, 0.04, 3.05, '#8a8f98', x, 0, -12.4 + i * 2);
// light poles + trees + hills
for (const x of [-7, 7]) { cyl(G, 0.08, 0.1, 6, '#3b3f52', x, 0, -6); box(G, mat('#3b3f52'), x - 0.5, 6, -6.1, 1.0, 0.2, 0.25); }
for (let i = 0; i < 14; i++) { const x = -20 + i * 3.1, z = -15 - (i % 3); cyl(G, 0.15, 0.2, 2, '#7a4a2f', x, 0, z); for (let k = 0; k < 5; k++) sph(G, 0.8 + 0.1 * (k % 2), k % 2 ? '#3f8f4f' : '#56a85e', x + 0.6 * Math.cos(k * 1.2), 2.4 + 0.3 * (k % 2), z + 0.5 * Math.sin(k * 1.2)); }
for (let i = 0; i < 7; i++) add(G, new THREE.SphereGeometry(14 + (i % 3) * 4, 20, 12), mat(i % 2 ? '#7cc36a' : '#68b25a'), -45 + i * 15, -8, -55, { cast: false });
// park bench behind the near baseline, facing +z (seat top 0.47, front edge z 4.62)
export const BENCH = { z: 5.62, seat: 0.47 }; // on the grass, 1.9 m behind the baseline
const wood = mat('#ffffff', P.wood('#b9875a', '#5a3b22', 'pkbench'));
box(G, wood, -1.5, 0.42, 5.2, 3.0, 0.05, 0.42);
box(G, wood, -1.5, 0.62, 5.16, 3.0, 0.32, 0.04);
for (const x of [-1.4, 1.35]) { box(G, mat('#3b3f52'), x, 0, 5.25, 0.05, 0.42, 0.32); box(G, mat('#3b3f52'), x, 0.42, 5.14, 0.05, 0.55, 0.05); }
// cooler + water bottles beside the bench
box(G, mat('#e8483f'), 1.75, 0, 5.25, 0.5, 0.36, 0.36); box(G, mat('#ffffff'), 1.73, 0.36, 5.23, 0.54, 0.06, 0.4);
cyl(G, 0.035, 0.035, 0.2, '#6fb3d9', 1.85, 0.42, 5.4); cyl(G, 0.035, 0.035, 0.2, '#f2c14e', 2.0, 0.42, 5.38);
// paddles (posed per frame) + ball
const paddle = () => { const g = new THREE.Group(); G.add(g); add(g, new THREE.BoxGeometry(0.2, 0.24, 0.02), mat('#f2a02c'), 0, 0.2, 0); add(g, new THREE.BoxGeometry(0.035, 0.12, 0.03), mat('#2b2e36'), 0, 0.04, 0); box(g, mat('#2a1630'), -0.1, 0.07, 0.011, 0.2, 0.012, 0.002, 0, { cast: false }); return g; };
export const PADDLES = [paddle(), paddle(), paddle(), paddle()];
export const BALL = sph(G, 0.05, '#e8f25a', 0, 1, -3);
export const SETS = { court: { group: G, light: { dir: [-0.75, 0.55, 0.45], tgt: [0, 0, 0], lit: [1.55, 1.34, 1.08], shade: [0.62, 0.58, 0.8], lift: [0.05, 0.035, 0.04], bg: '#f4cf98', sat: 1.1, tint: '#fff3e2' } } };
export function setWorld(st) {
  PADDLES.forEach((p, i) => { const q = (st.paddles || [])[i]; p.visible = !!q; if (q) { p.position.set(q[0], q[1], q[2]); p.rotation.set(q[4] || 0, 0, q[3] || 0); } });
  BALL.visible = !!st.ball; if (st.ball) BALL.position.set(...st.ball);
}

export const TEXTPROPS = [];
