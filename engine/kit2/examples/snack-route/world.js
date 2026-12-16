// Recalculating: Snack Route — road + car (x 0, carset.js makeRoad), gas station forecourt (x 100, new set: canopy, two pumps,
// mini-mart front with a neutral GAS & SNACKS sign), mini-mart interior (x 200, new set: candy rack with a PROTEIN shelf,
// counter + register, drinks cooler). Hero props: the candy bar (held, then back on the rack) and the protein bar (held).
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import * as P from './paint.js';
import { ctex } from './paint.js';
import { makeRoad } from './carset.js';
const road = makeRoad(0); road.dashBox.visible = false;
const cyl = (g, r0, r1, h, c, x, y, z, o = {}) => add(g, new THREE.CylinderGeometry(r0, r1, h, 20), mat(c), x, y + h / 2, z, o);
const sph = (g, r, c, x, y, z) => add(g, new THREE.SphereGeometry(r, 14, 10), mat(c), x, y, z);
const sign = (text, bg, fg, w = 768, h = 192, size = 96) => ctex('gs' + text + bg, w, h, (g) => { g.fillStyle = bg; g.fillRect(0, 0, w, h); g.fillStyle = fg; g.font = `bold ${size}px sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, w / 2, h / 2 + 4); g.strokeStyle = '#2a1630'; g.lineWidth = 10; g.strokeRect(5, 5, w - 10, h - 10); });

// ---------------- FORECOURT (x 100) ----------------
const F = new THREE.Group(); F.position.set(100, 0, 0); scene.add(F);
box(F, mat('#ffffff', P.plaster('#8fcf6a', 'fgrass')), -40, -0.12, -60, 80, 0.1, 80, 4, { cast: false });
box(F, mat('#ffffff', P.tiles('#9a9ea8', '#868a94', 3)), -9, -0.05, -8, 18, 0.06, 14, 2, { cast: false });
// mini-mart building (front face at z -6)
box(F, mat('#ffffff', P.plaster('#f4e3c3', 'mart')), -5, 0, -9, 10, 3.6, 3, 2.5);
box(F, mat('#2a9d8f'), -5.05, 3.0, -6.05, 10.1, 0.6, 0.1, 0, { cast: false });
box(F, flat('#ffffff', sign('GAS & SNACKS', '#fff7e6', '#2a1630')), -1.6, 3.02, -5.9, 3.2, 0.56, 0.06, 0, { cast: false });
const glass = mat('#ffffff', ctex('martglass', 256, 256, (g, w, h) => { g.fillStyle = '#2f4a66'; g.fillRect(0, 0, w, h); for (let r = 0; r < 3; r++) for (let i = 0; i < 6; i++) { g.fillStyle = ['#e8483f', '#f2c14e', '#4f8fd6', '#56a85e'][(i + r) % 4]; g.fillRect(14 + i * 40, 70 + r * 60, 30, 40); } g.fillStyle = 'rgba(255,255,255,0.2)'; g.beginPath(); g.moveTo(30, 0); g.lineTo(90, 0); g.lineTo(20, h); g.lineTo(-40, h); g.fill(); }));
for (const wx of [-4.2, 1.6]) { box(F, mat('#3b3f52'), wx - 0.06, 0.6, -6.04, 2.72, 1.9, 0.06, 0, { cast: false }); box(F, glass, wx, 0.66, -5.99, 2.6, 1.78, 0.05, 0, { cast: false }); }
box(F, mat('#3b3f52'), -0.75, 0, -6.04, 1.5, 2.4, 0.06, 0, { cast: false });
box(F, mat('#ffffff', ctex('martdoor', 128, 256, (g, w, h) => { g.fillStyle = '#5b7fa3'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(255,255,255,0.22)'; g.beginPath(); g.moveTo(20, 0); g.lineTo(60, 0); g.lineTo(10, h); g.lineTo(-30, h); g.fill(); g.fillStyle = '#ffffff'; g.font = 'bold 30px sans-serif'; g.textAlign = 'center'; g.fillText('OPEN', w / 2, 70); })), -0.66, 0.04, -5.99, 1.32, 2.3, 0.05, 0, { cast: false });
// canopy + pumps (pump islands centred at x -2.6 and 2.6, z -2)
for (const [x, z] of [[-4.6, -3.6], [4.6, -3.6], [-4.6, -0.4], [4.6, -0.4]]) box(F, mat('#e9edf1'), x - 0.12, 0, z - 0.12, 0.24, 4.2, 0.24);
box(F, mat('#ffffff'), -5.4, 4.2, -4.4, 10.8, 0.25, 4.8);
box(F, mat('#2a9d8f'), -5.45, 4.0, 0.4, 10.9, 0.45, 0.06, 0, { cast: false });
box(F, mat('#f2c14e'), -5.45, 4.12, 0.47, 10.9, 0.08, 0.02, 0, { cast: false });
const pumpFace = flat('#ffffff', ctex('pumpface', 256, 384, (g, w, h) => { g.fillStyle = '#f7f3ea'; g.fillRect(0, 0, w, h); g.fillStyle = '#1d2230'; g.fillRect(30, 40, w - 60, 90); g.fillStyle = '#7cff9a'; g.font = 'bold 54px monospace'; g.textAlign = 'center'; g.fillText('0.00', w / 2, 105); g.fillStyle = '#e8483f'; g.fillRect(0, 170, w, 40); g.fillStyle = '#ffffff'; g.font = 'bold 30px sans-serif'; g.fillText('REGULAR', w / 2, 200); for (let i = 0; i < 3; i++) { g.fillStyle = ['#f2c14e', '#4f8fd6', '#56a85e'][i]; g.fillRect(40 + i * 64, 250, 48, 48); } g.strokeStyle = '#2a1630'; g.lineWidth = 8; g.strokeRect(4, 4, w - 8, h - 8); }));
for (const x of [-2.6, 2.6]) { box(F, mat('#c9ced6'), x - 0.9, 0, -2.4, 1.8, 0.18, 0.8);
  const pmp = new THREE.Group(); F.add(pmp); pmp.position.set(x, 0.18, -2.0);
  add(pmp, new THREE.BoxGeometry(0.6, 1.5, 0.4), [mat('#2a9d8f'), mat('#2a9d8f'), mat('#2a9d8f'), mat('#2a9d8f'), pumpFace, mat('#2a9d8f')], 0, 0.75, 0);
  add(pmp, new THREE.BoxGeometry(0.08, 0.3, 0.12), mat('#1d2230'), 0.34, 0.9, 0.1); }
// Luis's parked car (same teal as the road car) at the left pump, nose toward -x
{ const C = new THREE.Group(); F.add(C); C.position.set(97.7 - 100, 0, -0.6);
  box(C, mat('#2a9d8f'), -1.5, 0.3, -0.95, 3.0, 0.6, 1.9); box(C, mat('#2a9d8f'), -0.9, 0.9, -0.88, 1.7, 0.55, 1.76);
  const glassM = mat('#2f4a66'); box(C, glassM, -0.85, 0.98, 0.89, 1.6, 0.4, 0.03, 0, { cast: false }); box(C, glassM, -0.85, 0.98, -0.92, 1.6, 0.4, 0.03, 0, { cast: false });
  box(C, mat('#d9dde3'), -1.55, 0.3, -0.95, 0.06, 0.18, 1.9); box(C, mat('#d9dde3'), 1.5, 0.3, -0.95, 0.06, 0.18, 1.9);
  for (const [x, z] of [[-0.95, -0.97], [0.95, -0.97], [-0.95, 0.97], [0.95, 0.97]]) add(C, new THREE.CylinderGeometry(0.32, 0.32, 0.22, 20), mat('#1d2230'), x, 0.32, z, { rx: Math.PI / 2 }); }
// price board on a pole (left)
box(F, mat('#3b3f52'), -7.2, 0, -5.0, 0.15, 3.0, 0.15);
box(F, flat('#ffffff', ctex('priceboard', 256, 320, (g, w, h) => { g.fillStyle = '#1d2230'; g.fillRect(0, 0, w, h); g.fillStyle = '#ffffff'; g.font = 'bold 40px sans-serif'; g.textAlign = 'center'; g.fillText('REGULAR', w / 2, 70); g.fillStyle = '#ffd84a'; g.font = 'bold 84px monospace'; g.fillText('2.89', w / 2, 170); g.fillStyle = '#ffffff'; g.font = 'bold 36px sans-serif'; g.fillText('SNACKS ▸', w / 2, 260); g.strokeStyle = '#f2c14e'; g.lineWidth = 10; g.strokeRect(5, 5, w - 10, h - 10); })), -7.75, 3.0, -5.0, 1.2, 1.5, 0.12, 0, { cast: false });
// trees + hills behind
for (let i = 0; i < 12; i++) { const x = -16 + i * 2.9; cyl(F, 0.12, 0.16, 1.6, '#7a4a2f', x, 0, -11 - (i % 2)); for (let k = 0; k < 5; k++) sph(F, 0.6, k % 2 ? '#3f8f4f' : '#56a85e', x + 0.45 * Math.cos(k * 1.2), 1.9 + 0.25 * (k % 2), -11 - (i % 2) + 0.4 * Math.sin(k * 1.2)); }
for (let i = 0; i < 7; i++) add(F, new THREE.SphereGeometry(12 + (i % 3) * 4, 20, 12), mat(i % 2 ? '#7cc36a' : '#68b25a'), -45 + i * 15, -7, -50, { cast: false });
const LF = { dir: [-0.45, 0.85, 0.55], tgt: [0, 0, -2], lit: [1.44, 1.42, 1.36], shade: [0.58, 0.62, 0.84], lift: [0.03, 0.035, 0.06], bg: '#9ed4f2', sat: 1.08, tint: '#ffffff' };

// ---------------- MINI-MART INTERIOR (x 200) ----------------
const M = new THREE.Group(); M.position.set(200, 0, 0); scene.add(M);
box(M, mat('#ffffff', P.tiles('#f1ece2', '#d6cfc1', 6)), -6, -0.1, -4, 12, 0.1, 10, 1.4, { cast: false });
box(M, mat('#ffffff', P.plaster('#cfe3e0', 'martin')), -6, 0, -4.2, 12, 3.2, 0.2, 2.5, { cast: false });
box(M, mat('#ffffff', P.plaster('#bcd6d2', 'martin2')), -6.2, 0, -4.2, 0.2, 3.2, 10, 2.5, { cast: false });
box(M, mat('#ffffff', P.plaster('#bcd6d2', 'martin3')), 6, 0, -4.2, 0.2, 3.2, 10, 2.5, { cast: false });
box(M, mat('#f6f3ec'), -6, 3.2, -4.2, 12, 0.1, 10, 0, { cast: false });
for (const x of [-3, 0, 3]) box(M, flat('#fffbe8'), x - 0.6, 3.12, -2.2, 1.2, 0.06, 0.3, 0, { cast: false });
// drinks cooler (back wall, left)
box(M, mat('#d9dde3'), -4.8, 0, -4.0, 2.2, 2.2, 0.7);
const coolT = ctex('cooler', 256, 256, (g, w, h) => { g.fillStyle = '#bfe3f7'; g.fillRect(0, 0, w, h); for (let r = 0; r < 4; r++) for (let i = 0; i < 7; i++) { g.fillStyle = ['#e8483f', '#4f8fd6', '#56a85e', '#f2c14e', '#c39be0'][(i + r) % 5]; g.fillRect(10 + i * 35, 14 + r * 62, 24, 46); } g.fillStyle = 'rgba(255,255,255,0.25)'; g.fillRect(0, 0, 40, h); });
for (const x of [-4.75, -3.7]) box(M, mat('#ffffff', coolT), x, 0.15, -3.27, 1.0, 1.9, 0.04, 0, { cast: false });
// candy rack: back panel z -2.6, four shelves; protein shelf (row 2) tagged
export const RACK = { x0: -1.0, x1: 1.0, z: -2.5, rows: [0.5, 0.85, 1.2, 1.55] };
box(M, mat('#8a5a3a'), -1.05, 0, -2.75, 2.1, 1.95, 0.08);
box(M, mat('#8a5a3a'), -1.08, 0, -2.75, 0.06, 1.95, 0.45); box(M, mat('#8a5a3a'), 1.02, 0, -2.75, 0.06, 1.95, 0.45);
const CANDY = ['#7a3b1f', '#e8483f', '#f2c14e', '#d63a3a', '#4f8fd6', '#f06ea9', '#2a1630'];
RACK.rows.forEach((y, r) => { box(M, mat('#a8743f'), -1.02, y - 0.03, -2.7, 2.04, 0.03, 0.4);
  for (let i = 0; i < 9; i++) { const prot = r === 1; const c = prot ? ['#3b3f52', '#2f6fb3', '#f4ecd8'][i % 3] : CANDY[(i * 3 + r) % CANDY.length];
    for (let k = 0; k < 3; k++) add(M, new THREE.BoxGeometry(0.17, 0.045, 0.07), mat(c), -0.88 + i * 0.22, y + 0.03 + k * 0.045, -2.55, { rx: -0.25 });
    add(M, new THREE.BoxGeometry(0.06, 0.05, 0.072), mat(prot ? '#f2c14e' : '#ffffff'), -0.88 + i * 0.22, y + 0.05, -2.548, { rx: -0.25 }); } });
box(M, flat('#ffffff', sign('PROTEIN', '#2a9d8f', '#ffffff', 512, 96, 64)), -0.4, 0.79, -2.24, 0.8, 0.13, 0.03, 0, { cast: false });
box(M, flat('#ffffff', sign('CANDY', '#e8483f', '#ffffff', 512, 128, 84)), -0.6, 2.0, -2.72, 1.2, 0.3, 0.04, 0, { cast: false });
// counter + register (right)
box(M, mat('#ffffff', P.wood('#c98a5a', '#6a4528', 'mcount')), 1.9, 0, -2.6, 2.4, 0.95, 0.8);
box(M, mat('#f4f1ea'), 1.85, 0.95, -2.65, 2.5, 0.05, 0.9);
box(M, mat('#3b3f52'), 3.3, 1.0, -2.4, 0.5, 0.25, 0.4); box(M, mat('#1d2230'), 3.35, 1.25, -2.35, 0.4, 0.28, 0.06);
// posters
add(M, new THREE.PlaneGeometry(0.7, 0.9), mat('#ffffff', P.poster('#f2c14e', '#e8483f', '#ffffff')), 3.2, 2.0, -3.965, { cast: false });
add(M, new THREE.PlaneGeometry(0.6, 0.8), mat('#ffffff', P.poster('#4f8fd6', '#56a85e', '#fff7e0')), -2.3, 2.0, -3.965, { cast: false });
const LM = { dir: [-0.3, 0.9, 0.5], tgt: [0, 0, -2], lit: [1.4, 1.38, 1.32], shade: [0.66, 0.68, 0.84], lift: [0.04, 0.04, 0.06], bg: '#cfe3e0', sat: 1.05, tint: '#ffffff' };

export const SETS = { road, fore: { group: F, light: LF }, mart: { group: M, light: LM } };
export function setWorld(st) { road.update(st.dist || 0, st.steer || 0, st.bump || 0); }
