// The Cashier Saw Everything — checkout lane (register 4) (eye level + kid level), conveyor counter, two carts, puff bags.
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
const sign = ctex('ckSign', 256, 256, (g, w, h) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); g.fillStyle = '#2a9d8f'; g.beginPath(); g.arc(w / 2, h / 2, 110, 0, 7); g.fill(); g.fillStyle = '#fff'; g.font = 'bold 150px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('4', w / 2, h / 2 + 8); });
add(G, new THREE.PlaneGeometry(0.44, 0.44), flat('#ffffff', sign), 2.75, 2.1, -1.86, { cast: false, recv: false });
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

// customer divider bar on the belt + a cart parked behind Imani
box(G, mat('#e8483f'), 1.9, 0.9, -1.62, 0.04, 0.05, 0.44);
// bags: painted fronts (no logos) — cheese puffs (orange) and queso puffs (cream with orange band)
function bagTex(key, bg, band, puff) { return ctex(key, 256, 360, (g, w, h) => { g.fillStyle = bg; g.fillRect(0, 0, w, h);
  g.fillStyle = band; g.fillRect(0, 70, w, 70); g.fillStyle = '#ffffff'; g.font = 'bold 46px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('PUFFS', w / 2, 108);
  for (const [x, y, r] of [[80, 230, 34], [150, 250, 30], [118, 300, 32], [190, 300, 26], [60, 300, 24]]) { g.fillStyle = puff; g.beginPath(); g.ellipse(x, y, r, r * 0.7, 0.4, 0, 7); g.fill(); g.lineWidth = 5; g.strokeStyle = '#2a1630'; g.stroke(); }
  g.strokeStyle = '#2a1630'; g.lineWidth = 8; g.strokeRect(4, 4, w - 8, h - 8); g.fillStyle = 'rgba(0,0,0,0.15)'; for (let x = 0; x < w; x += 18) g.fillRect(x, 0, 9, 18); }); }
function bag(key, bg, band, puff) { const grp = new THREE.Group(); G.add(grp); const t = flat('#ffffff', bagTex(key, bg, band, puff));
  add(grp, new THREE.BoxGeometry(0.2, 0.28, 0.07), [mat(bg), mat(bg), mat(bg), mat(bg), t, t], 0, 0.14, 0, { cast: false }); return grp; }
export const PUFF = bag('bagCheet', '#f2a02c', '#e8483f', '#ffb347');
export const SIETE = bag('bagSiete', '#fff4dc', '#e9a23b', '#ffd27a');
export const PUFF2 = bag('bagCheet2', '#f2a02c', '#e8483f', '#ffb347');
export const SETS = { lane: { group: G, light: { dir: [-0.35, 0.9, 0.4], tgt: [0, 0, -1.5], lit: [1.44, 1.42, 1.36], shade: [0.62, 0.62, 0.82], lift: [0.03, 0.035, 0.06], bg: '#dfe9e2', sat: 1.08, tint: '#ffffff' } } };
const put = (o, p) => { o.visible = !!p; if (p) { o.position.set(p[0], p[1], p[2]); o.rotation.set(p[3] || 0, p[4] || 0, p[5] || 0); } };
export function setWorld(st) { put(PUFF, st.puff); put(SIETE, st.siete); put(PUFF2, st.puff2); }
