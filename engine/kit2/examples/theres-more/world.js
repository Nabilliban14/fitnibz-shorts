// But Wait, There's More — two copies of an office corner (x 0 graded black-and-white for the infomercial "before" footage,
// x 200 in colour for the payoff): vending machine (glass front of snack rows, keypad), wall clock at 3:00, desk + monitor,
// water cooler, plant. Infomercial studio (x 100, new): striped backdrop with star bursts, presenter's floor mark, a turntable
// pedestal with a big Quest Hero bar pack, two stage lights.
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import * as P from './paint.js';
import { ctex } from './paint.js';
const cyl = (g, r0, r1, h, c, x, y, z, o = {}) => add(g, new THREE.CylinderGeometry(r0, r1, h, 20), mat(c), x, y + h / 2, z, o);
const sph = (g, r, c, x, y, z) => add(g, new THREE.SphereGeometry(r, 14, 10), mat(c), x, y, z);
export const VEND = { x: 0.9, z: -1.9 }; // machine front face at z -1.5, x 0.4..1.4
function makeOffice(ox) {
  const G = new THREE.Group(); G.position.set(ox, 0, 0); scene.add(G);
  box(G, mat('#ffffff', P.carpet('#8a9bb0')), -5, -0.1, -2.6, 10, 0.1, 9, 1.5, { cast: false });
  box(G, mat('#ffffff', P.plaster('#e9e2d0', 'off' )), -5, 0, -2.6, 10, 3.0, 0.2, 2.5, { cast: false });
  box(G, mat('#ffffff', P.plaster('#ddd4bf', 'off2')), -5.2, 0, -2.6, 0.2, 3.0, 9, 2.5, { cast: false });
  box(G, mat('#ffffff', P.plaster('#ddd4bf', 'off3')), 5, 0, -2.6, 0.2, 3.0, 9, 2.5, { cast: false });
  box(G, mat('#f6f3ec'), -5, 3.0, -2.6, 10, 0.1, 9, 0, { cast: false });
  for (const x of [-2.5, 1.5]) box(G, flat('#fffbe8'), x - 0.6, 2.92, -1.0, 1.2, 0.06, 0.4, 0, { cast: false });
  // vending machine
  box(G, mat('#d64545'), VEND.x - 0.5, 0, VEND.z - 0.4, 1.0, 1.95, 0.8);
  const snacks = ctex('vendglass', 256, 384, (g, w, h) => { g.fillStyle = '#26324a'; g.fillRect(0, 0, w, h); for (let r = 0; r < 5; r++) { g.fillStyle = '#c9ced6'; g.fillRect(0, 60 + r * 70, w, 6); for (let i = 0; i < 5; i++) { g.fillStyle = ['#f2c14e', '#e8483f', '#4f8fd6', '#56a85e', '#f06ea9', '#7a3b1f'][(i + r * 2) % 6]; g.fillRect(12 + i * 48, 16 + r * 70, 36, 44); g.fillStyle = 'rgba(255,255,255,0.5)'; g.fillRect(16 + i * 48, 22 + r * 70, 10, 6); } } g.fillStyle = 'rgba(255,255,255,0.14)'; g.beginPath(); g.moveTo(30, 0); g.lineTo(90, 0); g.lineTo(10, h); g.lineTo(-50, h); g.fill(); });
  add(G, new THREE.PlaneGeometry(0.66, 1.3), flat('#ffffff', snacks), VEND.x - 0.12, 1.15, VEND.z + 0.43, { cast: false });
  box(G, mat('#3b3f52'), VEND.x + 0.24, 0.9, VEND.z + 0.4, 0.2, 0.7, 0.05);
  for (let i = 0; i < 9; i++) box(G, mat('#e9edf1'), VEND.x + 0.27 + (i % 3) * 0.05, 1.3 - Math.floor(i / 3) * 0.06, VEND.z + 0.45, 0.035, 0.035, 0.02, 0, { cast: false });
  box(G, mat('#1d2230'), VEND.x - 0.42, 0.18, VEND.z + 0.4, 0.6, 0.22, 0.05);
  // wall clock at 3:00
  add(G, new THREE.CylinderGeometry(0.28, 0.28, 0.05, 28), mat('#ffffff', P.clockFace(3, 0)), -1.0, 2.2, -2.36, { rx: Math.PI / 2, cast: false });
  // desk + monitor + chair, water cooler, plant
  box(G, mat('#ffffff', P.wood('#c98a5a', '#6a4528', 'odesk')), -3.4, 0.72, -2.3, 1.8, 0.05, 0.8);
  for (const [x, z] of [[-3.35, -2.25], [-1.7, -2.25], [-3.35, -1.6], [-1.7, -1.6]]) box(G, mat('#6a4528'), x, 0, z, 0.05, 0.72, 0.05);
  box(G, mat('#2b2e36'), -2.8, 0.77, -2.2, 0.6, 0.4, 0.04); box(G, flat('#ffffff', P.monitorScreen()), -2.77, 0.8, -2.13, 0.54, 0.34, 0.01, 0, { cast: false });
  cyl(G, 0.18, 0.18, 1.0, '#e9edf1', -0.2, 0, -2.2); cyl(G, 0.16, 0.16, 0.45, '#8fd0f2', -0.2, 1.0, -2.2);
  cyl(G, 0.2, 0.16, 0.38, '#c4673f', 2.4, 0, -2.1); for (let i = 0; i < 7; i++) sph(G, 0.2, i % 2 ? '#3f8f4f' : '#56a85e', 2.4 + 0.17 * Math.cos(i * 0.9), 0.6 + 0.12 * (i % 3), -2.1 + 0.17 * Math.sin(i * 0.9));
  add(G, new THREE.PlaneGeometry(0.7, 0.9), mat('#ffffff', P.poster('#4f8fd6', '#f2c14e', '#ffffff')), 2.6, 1.8, -2.36, { cast: false });
  return G;
}
const OFF_BW = makeOffice(0), OFF_C = makeOffice(200);
// ---------------- STUDIO (x 100) ----------------
const S = new THREE.Group(); S.position.set(100, 0, 0); scene.add(S);
box(S, mat('#ffffff', P.tiles('#3b3f6b', '#2f3358', 2)), -6, -0.1, -3, 12, 0.1, 10, 1.2, { cast: false });
const back = ctex('infoback', 1024, 512, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#2a9df4'); gr.addColorStop(1, '#7b5cd6'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 18; i++) { g.fillStyle = i % 2 ? 'rgba(255,255,255,0.10)' : 'rgba(255,255,255,0)'; g.beginPath(); g.moveTo(w / 2, h * 0.55); g.lineTo(w / 2 + 900 * Math.cos(i * 0.35), h * 0.55 + 900 * Math.sin(i * 0.35)); g.lineTo(w / 2 + 900 * Math.cos(i * 0.35 + 0.35), h * 0.55 + 900 * Math.sin(i * 0.35 + 0.35)); g.fill(); }
  const star = (x, y, r, c) => { g.fillStyle = c; g.beginPath(); for (let k = 0; k < 16; k++) { const a = (k / 16) * Math.PI * 2, rr2 = k % 2 ? r * 0.55 : r; g.lineTo(x + rr2 * Math.cos(a), y + rr2 * Math.sin(a)); } g.fill(); g.strokeStyle = '#2a1630'; g.lineWidth = 6; g.stroke(); };
  star(150, 120, 70, '#ffd84a'); star(880, 150, 60, '#ff7ab8'); star(860, 400, 46, '#ffd84a'); star(170, 410, 40, '#7cffc4'); });
box(S, flat('#ffffff', back), -6, 0, -3.0, 12, 4.2, 0.1, 0, { cast: false });
box(S, mat('#ffd84a'), -6, 0, -2.92, 12, 0.25, 0.06, 0, { cast: false });
// floor mark + turntable pedestal with the big bar pack
add(S, new THREE.CircleGeometry(0.45, 32), mat('#ff7ab8'), -0.35, 0.005, 0.2, { rx: -Math.PI / 2, cast: false });
export const PED = { x: 0.95, z: -0.4, top: 1.0 };
cyl(S, 0.32, 0.38, 0.92, '#f4f1ea', PED.x, 0, PED.z); cyl(S, 0.4, 0.4, 0.08, '#ffd84a', PED.x, 0.92, PED.z);
const packT = ctex('qhero', 512, 192, (g, w, h) => { g.fillStyle = '#1d2230'; g.fillRect(0, 0, w, h); g.fillStyle = '#f2c14e'; g.fillRect(0, 0, 70, h); g.fillStyle = '#ffffff'; g.font = 'bold 64px sans-serif'; g.textAlign = 'center'; g.fillText('QUEST HERO', w / 2 + 30, 90); g.fillStyle = '#f2c14e'; g.font = 'bold 44px sans-serif'; g.fillText('18G PROTEIN', w / 2 + 30, 150); });
const pack = new THREE.Group(); S.add(pack); pack.position.set(PED.x, PED.top + 0.12, PED.z);
add(pack, new THREE.BoxGeometry(0.62, 0.22, 0.14), [mat('#1d2230'), mat('#1d2230'), mat('#1d2230'), mat('#1d2230'), flat('#ffffff', packT), flat('#ffffff', packT)], 0, 0, 0);
// stage lights + sides
for (const x of [-3.6, 3.6]) { cyl(S, 0.04, 0.04, 2.4, '#2b2e36', x, 0, -1.6); add(S, new THREE.CylinderGeometry(0.16, 0.24, 0.35, 16), mat('#2b2e36'), x, 2.55, -1.6, { rx: 0.9 }); }
box(S, mat('#2a1d4a'), -6.2, 0, -3, 0.2, 4.2, 10, 0, { cast: false }); box(S, mat('#2a1d4a'), 6, 0, -3, 0.2, 4.2, 10, 0, { cast: false });
const LO = { dir: [-0.3, 0.9, 0.5], tgt: [0, 0, -1.5], lit: [1.4, 1.38, 1.32], shade: [0.66, 0.68, 0.84], lift: [0.04, 0.04, 0.06], bg: '#e9e2d0', sat: 1.04, tint: '#ffffff' };
const LS = { dir: [0.2, 0.9, 0.6], tgt: [0, 0, -1], lit: [1.5, 1.45, 1.42], shade: [0.7, 0.66, 0.9], lift: [0.05, 0.04, 0.08], bg: '#2a9df4', sat: 1.12, tint: '#ffffff' };
export const SETS = { bw: { group: OFF_BW, light: { ...LO, sat: 0.0 } }, studio: { group: S, light: LS }, office: { group: OFF_C, light: LO } };
export function setWorld(st, f) { pack.rotation.y = f * 0.035; }
