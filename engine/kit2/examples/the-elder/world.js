// The Elder (Dec 21, longevity, wild-doc) — NEW set: a grocery produce section at dawn (x 0).
// Back wall face z -4.0 with a FRESH PRODUCE sign (4 cm proud) and dawn light through high windows; a row of three tilted produce
// bins (fronts at z -2.0, x -1.6..1.6): kale (x -1.05), beans (x 0), blueberries (x 1.05); a cookie endcap at x 2.4..3.4 (front
// z -2.2) stocked with sandwich-cookie packs; the documentary crew's hide in the foreground (x -1.9, z 1.3): tripod camera under
// camouflage netting and an open bag of crisps on a crate. Opal's cart is a movable group.
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import * as P from './paint.js';
import { ctex } from './paint.js';

const G = new THREE.Group(); scene.add(G);
box(G, mat('#ffffff', P.tiles('#ece7dc', '#c9c0ae', 4)), -6, -0.1, -5, 12, 0.1, 10, 2.4, { cast: false });
box(G, mat('#ffffff', P.plaster('#e6efe0', 'prw')), -6, 0, -4.2, 12, 3.6, 0.2, 2.5, { cast: false });
box(G, mat('#ffffff', P.plaster('#dbe6d4', 'prw2')), -6.2, 0, -4.2, 0.2, 3.6, 10, 2.5, { cast: false });
box(G, mat('#ffffff', P.plaster('#dbe6d4', 'prw2')), 6, 0, -4.2, 0.2, 3.6, 10, 2.5, { cast: false });
box(G, mat('#5f8f4f'), -6, 0, -4.0, 12, 0.9, 0.04, 0, { cast: false });   // green wainscot band (4 cm proud)
const sign = ctex('prSign', 768, 160, (g, w, h) => { g.fillStyle = '#3f6f3a'; g.fillRect(0, 0, w, h); g.fillStyle = '#fff6d8'; g.font = 'bold 84px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('FRESH PRODUCE', w / 2, h / 2 + 4); });
// (no text sign: it would be cut in the medium shots)
// high dawn windows (glow planes 4 cm proud)
const dawn = ctex('prDawn', 128, 128, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#ffd6a8'); gr.addColorStop(1, '#ffb27a'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.strokeStyle = '#ffffff'; g.lineWidth = 6; g.beginPath(); g.moveTo(w / 2, 0); g.lineTo(w / 2, h); g.stroke(); });
for (const x of [-3.6, 3.6]) { box(G, mat('#ffffff'), x - 0.65, 2.3, -4.0, 1.3, 0.9, 0.04, 0, { cast: false }); add(G, new THREE.PlaneGeometry(1.2, 0.8), flat('#ffffff', dawn), x, 2.75, -3.93, { cast: false, recv: false }); }
// produce bins: box base + tilted top tray of produce
export const BINS = { kale: -1.05, beans: 0, blue: 1.05 };
const WOOD = mat('#ffffff', P.wood('#b9875a', '#6b4626', 'prbin'));
function bin(x, fill) {
  box(G, WOOD, x - 0.5, 0, -2.6, 1.0, 0.72, 0.6);
  const tray = new THREE.Group(); G.add(tray); tray.position.set(x, 0.86, -2.3); tray.rotation.x = 0.32;
  box(tray, WOOD, -0.5, -0.06, -0.32, 1.0, 0.06, 0.64);
  box(tray, WOOD, -0.5, -0.06, 0.28, 1.0, 0.14, 0.04); box(tray, WOOD, -0.5, -0.06, -0.32, 0.04, 0.14, 0.64); box(tray, WOOD, 0.46, -0.06, -0.32, 0.04, 0.14, 0.64);
  fill(tray);
}
const kaleM = [mat('#2f6f3a'), mat('#3f8f4f'), mat('#56a85e')];
bin(BINS.kale, (t) => { for (let i = 0; i < 14; i++) { const x = -0.38 + (i % 5) * 0.19, z = -0.22 + Math.floor(i / 5) * 0.2; for (let j = 0; j < 3; j++) add(t, new THREE.SphereGeometry(0.075, 10, 8), kaleM[(i + j) % 3], x + (j - 1) * 0.05, 0.05 + j * 0.02, z + (j % 2) * 0.04); } });
bin(BINS.beans, (t) => { for (let i = 0; i < 10; i++) { const x = -0.36 + (i % 5) * 0.18, z = -0.15 + Math.floor(i / 5) * 0.26; const s = mat(i % 2 ? '#7a3b1f' : '#c98a4a'); box(t, s, x - 0.07, 0, z - 0.1, 0.14, 0.06, 0.2); } });
bin(BINS.blue, (t) => { for (let i = 0; i < 10; i++) { const x = -0.36 + (i % 5) * 0.18, z = -0.15 + Math.floor(i / 5) * 0.26; box(t, mat('#e9f2f7'), x - 0.07, 0, z - 0.09, 0.14, 0.05, 0.18); for (let j = 0; j < 4; j++) add(t, new THREE.SphereGeometry(0.022, 8, 6), mat('#3b4fa8'), x - 0.03 + (j % 2) * 0.06, 0.06, z - 0.04 + Math.floor(j / 2) * 0.08); } });
// price cards on the bin fronts (4 cm proud of the base front face z -2.0)
const card = (t, c) => ctex('prCard' + t, 256, 128, (g, w, h) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); g.fillStyle = c; g.fillRect(0, 0, w, 36); g.fillStyle = '#2a1630'; g.font = 'bold 56px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, w / 2, 82); });
for (const [k, c] of [['kale', '#3f8f4f'], ['beans', '#c98a4a'], ['blue', '#3b4fa8']]) box(G, mat(c), BINS[k] - 0.3, 0.38, -2.0, 0.6, 0.1, 0.04, 0, { cast: false }); // colour bands, 4 cm proud
// cookie endcap (x 2.4..3.4, front z -2.2): three shelves of sandwich-cookie packs
export const ENDCAP = [2.9, -2.2];
box(G, mat('#d9dde2'), 2.4, 0, -2.75, 1.0, 1.9, 0.08);
const pack = ctex('prCookie', 128, 96, (g, w, h) => { g.fillStyle = '#2f3f8f'; g.fillRect(0, 0, w, h); for (const x of [30, 64, 98]) { g.fillStyle = '#2a1630'; g.beginPath(); g.arc(x, 52, 18, 0, 7); g.fill(); g.fillStyle = '#ffffff'; g.fillRect(x - 18, 48, 36, 7); } g.strokeStyle = '#ffffff'; g.lineWidth = 5; g.strokeRect(3, 3, w - 6, h - 6); });
const ps = mat('#2a3a7a'), pf = mat('#ffffff', pack);
for (const y of [0.15, 0.65, 1.15]) { box(G, mat('#b9c2c9'), 2.42, y, -2.7, 0.96, 0.04, 0.5); for (let i = 0; i < 4; i++) add(G, new THREE.BoxGeometry(0.2, 0.15, 0.12), [ps, ps, ps, ps, pf, pf], 2.55 + i * 0.235, y + 0.115, -2.36); }
const ecs = ctex('prEnd', 384, 96, (g, w, h) => { g.fillStyle = '#d63a3a'; g.fillRect(0, 0, w, h); g.fillStyle = '#ffffff'; g.font = 'bold 60px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('COOKIES', w / 2, h / 2 + 3); });
box(G, mat('#d63a3a'), 2.42, 1.7, -2.63, 0.96, 0.2, 0.04, 0, { cast: false }); // red header band
// documentary hide (foreground left): tripod + camera under camo netting, crate with an open bag of crisps
export const HIDE = [0.2, 1.1];
const tri = mat('#2b2e36');
for (const a of [0, 2.1, 4.2]) add(G, new THREE.CylinderGeometry(0.015, 0.015, 1.3, 6), tri, HIDE[0] + 0.2 * Math.cos(a), 0.62, HIDE[1] + 0.2 * Math.sin(a), { rz: 0.16 * Math.cos(a), rx: -0.16 * Math.sin(a) });
box(G, mat('#3b3f52'), HIDE[0] - 0.14, 1.22, HIDE[1] - 0.12, 0.28, 0.2, 0.3);
add(G, new THREE.CylinderGeometry(0.07, 0.07, 0.2, 14), mat('#1f1f24'), HIDE[0], 1.32, HIDE[1] - 0.2, { rx: Math.PI / 2 });
const camo = mat('#6b7a3a');
for (let i = 0; i < 9; i++) add(G, new THREE.SphereGeometry(0.12, 8, 6), i % 2 ? camo : mat('#4f5a2a'), HIDE[0] - 0.2 + (i % 3) * 0.2, 1.48 + 0.04 * (i % 2), HIDE[1] - 0.12 + Math.floor(i / 3) * 0.12);
box(G, mat('#ffffff', P.wood('#c9a36a', '#7a5532', 'prcrate')), HIDE[0] + 0.35, 0, HIDE[1] - 0.2, 0.4, 0.35, 0.35);
export const CRISPS = [HIDE[0] + 0.55, 0.35, HIDE[1] - 0.02];
{ const bagT = ctex('prCrisps', 128, 160, (g, w, h) => { g.fillStyle = '#d63a3a'; g.fillRect(0, 0, w, h); g.fillStyle = '#ffd24a'; g.beginPath(); g.ellipse(w / 2, h / 2 + 10, 40, 30, 0, 0, 7); g.fill(); g.strokeStyle = '#2a1630'; g.lineWidth = 6; g.strokeRect(3, 3, w - 6, h - 6); });
  const s = mat('#b52f2f'), fc = mat('#ffffff', bagT); add(G, new THREE.BoxGeometry(0.16, 0.22, 0.06), [s, s, s, s, fc, fc], CRISPS[0], CRISPS[1] + 0.112, CRISPS[2]);
  for (let i = 0; i < 4; i++) add(G, new THREE.CylinderGeometry(0.025, 0.025, 0.006, 10), mat('#f2c14e'), CRISPS[0] - 0.08 + i * 0.05, 0.355, CRISPS[2] - 0.1); }
// Opal's cart (movable): wire basket with the items she adds
export const cart = new THREE.Group(); G.add(cart);
{ const wire = mat('#9aa3ad');
  box(cart, wire, -0.25, 0.45, -0.35, 0.5, 0.03, 0.7); box(cart, wire, -0.25, 0.45, -0.35, 0.03, 0.35, 0.7); box(cart, wire, 0.22, 0.45, -0.35, 0.03, 0.35, 0.7); box(cart, wire, -0.25, 0.45, 0.32, 0.5, 0.35, 0.03); box(cart, wire, -0.25, 0.45, -0.37, 0.5, 0.35, 0.03);
  box(cart, mat('#3f8f4f'), -0.27, 0.93, -0.5, 0.54, 0.04, 0.04);                  // handle on the -z side (Opal's side)
  for (const x of [-0.24, 0.24]) { add(cart, new THREE.BoxGeometry(0.03, 0.03, 0.16), wire, x, 0.88, -0.43, { rx: 0.6 }); }
  for (const [x, z] of [[-0.22, -0.3], [0.22, -0.3], [-0.22, 0.3], [0.22, 0.3]]) { box(cart, mat('#4a4f5c'), x - 0.015, 0.06, z - 0.015, 0.03, 0.39, 0.03); add(cart, new THREE.CylinderGeometry(0.045, 0.045, 0.03, 12), mat('#22252b'), x, 0.045, z, { rz: Math.PI / 2 }); } }
const items = {};
{ const g = new THREE.Group(); cart.add(g); items.kale = g; for (let j = 0; j < 5; j++) add(g, new THREE.SphereGeometry(0.075, 10, 8), kaleM[j % 3], -0.14 + j * 0.05, 0.72 + (j % 2) * 0.05, -0.15); }
{ const g = new THREE.Group(); cart.add(g); items.beans = g; box(g, mat('#c98a4a'), 0.03, 0.48, -0.05, 0.14, 0.34, 0.18); }
{ const g = new THREE.Group(); cart.add(g); items.blue = g; box(g, mat('#e9f2f7'), -0.12, 0.48, 0.08, 0.16, 0.3, 0.18); for (let j = 0; j < 4; j++) add(g, new THREE.SphereGeometry(0.026, 8, 6), mat('#3b4fa8'), -0.08 + (j % 2) * 0.07, 0.8, 0.13 + Math.floor(j / 2) * 0.07); }
{ const g = new THREE.Group(); cart.add(g); items.lara = g; box(g, mat('#c98a4a'), 0.05, 0.82, 0.12, 0.05, 0.025, 0.15); box(g, mat('#f4ecd8'), 0.05, 0.846, 0.17, 0.05, 0.002, 0.04); }
const store = { group: G, light: { dir: [0.4, 0.75, 0.55], tgt: [0, 0, -1.5], lit: [1.46, 1.32, 1.18], shade: [0.62, 0.6, 0.8], lift: [0.04, 0.03, 0.05], bg: '#e6efe0', sat: 1.06, tint: '#fff8ee' } };
export const SETS = { store };
export function setWorld(st) { const c = st.cart || [0, -0.95]; cart.position.set(c[0], 0, c[1]); cart.visible = !!st.cart; for (const k in items) items[k].visible = (st.items || []).includes(k); }
