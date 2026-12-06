// Checkout lane — candy rack (eye level + kid level), conveyor counter, two carts, hero waving candy bar, string cheese.
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import * as P from './paint.js';
import { ctex } from './paint.js';
const G = new THREE.Group(); scene.add(G);
box(G, mat('#ffffff', P.tiles('#ece7dc', '#c9c0ae', 4)), -7, -0.1, -4, 14, 0.1, 10, 2.4, { cast: false });
box(G, mat('#ffffff', P.plaster('#dfe9e2', 'ckw')), -7, 0, -4.2, 14, 3.4, 0.2, 2.5, { cast: false });
box(G, mat('#2a9d8f'), -7, 0, -4.0, 14, 0.9, 0.04, 0, { cast: false });
// distant aisle shelves on the back wall (simple coloured blocks, 5 cm proud)
for (let i = 0; i < 10; i++) for (let r = 0; r < 3; r++) box(G, mat(['#e8483f', '#4f8fd6', '#f2c14e', '#56a85e', '#c39be0'][(i + r * 2) % 5]), -6 + i * 1.2, 1.0 + r * 0.55, -3.95, 1.0, 0.4, 0.25);
// checkout counter + belt (x 0.5..2.9, z -1.75..-1.05) + register
box(G, mat('#e9eef2'), 0.5, 0, -1.75, 2.4, 0.86, 0.7);
box(G, mat('#2b2e36'), 0.55, 0.86, -1.7, 2.1, 0.04, 0.6);
box(G, mat('#cfd8dc'), 2.6, 0.86, -1.75, 0.3, 0.35, 0.5); box(G, mat('#22252b'), 2.62, 1.21, -1.6, 0.26, 0.2, 0.04);
add(G, new THREE.CylinderGeometry(0.03, 0.03, 1.3, 8), mat('#4a4f5c'), 2.75, 1.25, -1.9);
const sign = ctex('ckSign', 256, 256, (g, w, h) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); g.fillStyle = '#2a9d8f'; g.beginPath(); g.arc(w / 2, h / 2, 110, 0, 7); g.fill(); g.fillStyle = '#fff'; g.font = 'bold 150px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('3', w / 2, h / 2 + 8); });
add(G, new THREE.CylinderGeometry(0.22, 0.22, 0.04, 28), flat('#ffffff', sign), 2.75, 2.1, -1.9, { rx: Math.PI / 2, cast: false });
// groceries waiting on the belt
for (const [x, c, h] of [[0.9, '#f2a02c', 0.18], [1.2, '#4f8fd6', 0.12], [1.6, '#e8483f', 0.22]]) box(G, mat(c), x, 0.9, -1.5, 0.18, h, 0.15);
// candy rack (x -1.6..-0.7, front z -1.55), shelves at 0.35 / 0.75 / 1.15 / 1.5
export const RACK = { x0: -1.6, x1: -0.7, z: -1.55, rows: [0.35, 0.75, 1.15, 1.5] };
box(G, mat('#4a4f5c'), -1.62, 0, -1.95, 0.94, 1.85, 0.06);
box(G, mat('#4a4f5c'), -1.65, 0, -1.95, 0.04, 1.85, 0.42); box(G, mat('#4a4f5c'), -0.69, 0, -1.95, 0.04, 1.85, 0.42);
const header = ctex('candyHdr', 512, 128, (g, w, h) => { g.fillStyle = '#d64545'; g.fillRect(0, 0, w, h); g.fillStyle = '#fff'; g.font = 'bold 70px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('SWEETS', w / 2, h / 2 + 4); });
add(G, new THREE.PlaneGeometry(0.9, 0.22), flat('#ffffff', header), -1.15, 1.98, -1.7, { cast: false, recv: false });
box(G, mat('#4a4f5c'), -1.62, 1.85, -1.72, 0.94, 0.02, 0.02);
const wrap = (a, b, k) => ctex('cw' + a + b + k, 64, 128, (g, w, h) => { g.fillStyle = a; g.fillRect(0, 0, w, h); g.fillStyle = b; g.fillRect(0, h * 0.35, w, h * 0.3); g.fillStyle = '#fff'; g.beginPath(); g.arc(w / 2, h * 0.5, 12, 0, 7); g.fill(); g.strokeStyle = '#2a1630'; g.lineWidth = 5; g.strokeRect(2, 2, w - 4, h - 4); });
const CC = [['#e8483f', '#ffd24a'], ['#7a3b1f', '#f2c14e'], ['#f06ea9', '#ffffff'], ['#4f8fd6', '#ffd24a'], ['#56a85e', '#ffffff'], ['#c39be0', '#2a1630'], ['#f2a02c', '#7a3b1f']];
for (const y of RACK.rows) { box(G, mat('#9aa3ab'), -1.62, y - 0.02, -1.95, 0.94, 0.02, 0.4); for (let i = 0; i < 7; i++) { if (y === 1.15 && i === 3) continue; const [a, b] = CC[(i + y * 10) % 7 | 0]; const m = flat('#ffffff', wrap(a, b, i)); add(G, new THREE.BoxGeometry(0.1, 0.2, 0.03), [mat(a), mat(a), mat(a), mat(a), m, m], -1.55 + i * 0.13, y + 0.1, -1.72, { rx: -0.12 }); } }
// hero candy bar (shelf 1.15, slot 3) — same model all video
export const CANDY = [-1.55 + 3 * 0.13, 1.15, -1.7];
const cm = flat('#ffffff', wrap('#e8483f', '#ffd24a', 'hero'));
add(G, new THREE.BoxGeometry(0.1, 0.2, 0.03), [mat('#e8483f'), mat('#e8483f'), mat('#e8483f'), mat('#e8483f'), cm, cm], CANDY[0], CANDY[1] + 0.1, CANDY[2], { rx: -0.12 });
// carts
function makeCart(items) {
  const c = new THREE.Group(); G.add(c); const wire = mat('#c9ccd2');
  box(c, wire, -0.28, 0.45, -0.4, 0.56, 0.03, 0.8);
  // wire walls: rims + vertical bars so the groceries read through them
  for (const y of [0.45, 0.65, 0.83]) { box(c, wire, -0.29, y, -0.41, 0.02, 0.02, 0.82); box(c, wire, 0.27, y, -0.41, 0.02, 0.02, 0.82); box(c, wire, -0.29, y, -0.41, 0.58, 0.02, 0.02); box(c, wire, -0.29, y, 0.39, 0.58, 0.02, 0.02); }
  for (let i = 0; i <= 7; i++) { const z = -0.4 + i * 0.112; box(c, wire, -0.287, 0.45, z - 0.006, 0.012, 0.4, 0.012); box(c, wire, 0.275, 0.45, z - 0.006, 0.012, 0.4, 0.012); }
  for (let i = 0; i <= 5; i++) { const x = -0.28 + i * 0.111; box(c, wire, x - 0.006, 0.45, -0.405, 0.012, 0.4, 0.012); box(c, wire, x - 0.006, 0.45, 0.393, 0.012, 0.4, 0.012); }
  for (const [x, z] of [[-0.24, -0.35], [0.24, -0.35], [-0.24, 0.35], [0.24, 0.35]]) { box(c, mat('#4a4f5c'), x - 0.015, 0.08, z - 0.015, 0.03, 0.37, 0.03); add(c, new THREE.CylinderGeometry(0.05, 0.05, 0.03, 12), mat('#22252b'), x, 0.05, z, { rz: Math.PI / 2 }); }
  // handle on the pusher's side (local -z)
  add(c, new THREE.CylinderGeometry(0.022, 0.022, 0.6, 10), mat('#e8483f'), 0, 0.92, -0.47, { rz: Math.PI / 2 });
  for (const x of [-0.27, 0.27]) box(c, wire, x - 0.012, 0.8, -0.48, 0.024, 0.14, 0.09);
  items(c); return c;
}
export const cartA = makeCart((c) => {
  box(c, mat('#e9eef2'), -0.25, 0.48, -0.35, 0.5, 0.2, 0.7); // inner crate so the groceries sit near the rim
  box(c, mat('#f7b6c2'), -0.22, 0.68, -0.3, 0.22, 0.07, 0.28); box(c, mat('#ffffff'), -0.21, 0.75, -0.29, 0.2, 0.012, 0.26); for (const dz of [-0.2, -0.08]) box(c, mat('#f09aae'), -0.18, 0.762, dz, 0.14, 0.035, 0.09); // chicken
  box(c, mat('#56a85e'), 0.03, 0.68, -0.3, 0.2, 0.3, 0.1); box(c, mat('#ffffff'), 0.07, 0.8, -0.195, 0.12, 0.08, 0.012); add(c, new THREE.SphereGeometry(0.03, 8, 6), mat('#3f8f4f'), 0.13, 0.99, -0.25); // spinach bag
  box(c, mat('#e9dcc6'), -0.12, 0.68, 0.05, 0.3, 0.07, 0.13); for (let i = 0; i < 6; i++) add(c, new THREE.SphereGeometry(0.024, 10, 6), mat('#f4ead8'), -0.08 + 0.045 * i, 0.76, 0.115); // eggs
});
export const cartB = makeCart((c) => { box(c, mat('#e9eef2'), -0.25, 0.48, -0.35, 0.5, 0.2, 0.7); box(c, mat('#f2a02c'), -0.2, 0.68, -0.2, 0.2, 0.25, 0.15); box(c, mat('#4f8fd6'), 0.05, 0.68, 0.0, 0.18, 0.2, 0.18); });
export const CHEESE = new THREE.Group(); G.add(CHEESE);
box(CHEESE, mat('#ffd24a'), -0.11, -0.025, -0.025, 0.22, 0.05, 0.05); box(CHEESE, mat('#ffffff'), -0.08, -0.026, -0.026, 0.16, 0.052, 0.052);
export const SETS = { lane: { group: G, light: { dir: [-0.35, 0.9, 0.4], tgt: [0, 0, -1.5], lit: [1.44, 1.42, 1.36], shade: [0.62, 0.62, 0.82], lift: [0.03, 0.035, 0.06], bg: '#dfe9e2', sat: 1.08, tint: '#ffffff' } } };
export function setWorld(st) {
  cartA.position.set(...st.cartA); cartB.visible = !!st.cartB; if (st.cartB) cartB.position.set(...st.cartB);
  CHEESE.visible = !!st.cheese; if (st.cheese) CHEESE.position.set(...st.cheese);
}
