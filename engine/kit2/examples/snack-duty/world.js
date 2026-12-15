// Snack Duty, Cutting Edition — youth soccer sideline (new set): grass + painted lines (3 cm proud), a goal, tree line,
// the other dads' folding table (open box of powdered donuts, tray of orange slices) and Hector's blue cooler.
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import * as P from './paint.js';
import { ctex } from './paint.js';
const G = new THREE.Group(); scene.add(G);
const grassT = ctex('grass', 512, 512, (g, w, h) => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#79b85a' : '#6fae52'; g.fillRect(0, i * h / 8, w, h / 8); }
  for (let i = 0; i < 900; i++) { g.fillStyle = 'rgba(40,90,30,0.25)'; g.fillRect(Math.random() * w, Math.random() * h, 2, 6); } }, [8, 8]);
box(G, mat('#ffffff', grassT), -20, -0.1, -30, 40, 0.1, 40, 5, { cast: false });
const line = mat('#f7f7f2');
box(G, line, -20, 0, -2.6, 40, 0.03, 0.1, 0, { cast: false }); // touchline behind the sideline table
box(G, line, -0.05, 0, -14, 0.1, 0.03, 11.4, 0, { cast: false }); // halfway line
add(G, new THREE.TorusGeometry(2.5, 0.05, 4, 60), line, 0, 0.03, -7, { rx: Math.PI / 2, cast: false });
// goal (far left)
const post = mat('#ffffff');
for (const x of [-7.2, -4.8]) box(G, post, x, 0, -11, 0.1, 2.0, 0.1);
box(G, post, -7.2, 2.0, -11, 2.5, 0.1, 0.1);
const net = ctex('net', 256, 256, (g, w, h) => { g.clearRect(0, 0, w, h); g.strokeStyle = 'rgba(255,255,255,0.8)'; g.lineWidth = 3; for (let i = 0; i <= w; i += 24) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, h); g.stroke(); g.beginPath(); g.moveTo(0, i); g.lineTo(w, i); g.stroke(); } });
const nm = flat('#ffffff', net); nm.transparent = true;
add(G, new THREE.PlaneGeometry(2.4, 2.0), nm, -6.0, 1.0, -11.8, { cast: false, recv: false });
// tree line + far fence
for (let i = 0; i < 22; i++) { const x = -20 + i * 1.9 + (i % 3) * 0.3; add(G, new THREE.SphereGeometry(1.3 + (i % 4) * 0.25, 12, 10), mat(['#3f8f4f', '#4f9a55', '#367f45'][i % 3]), x, 2.2 + (i % 2) * 0.4, -20 - (i % 3)); box(G, mat('#7a4a2f'), x - 0.12, 0, -20 - (i % 3) - 0.12, 0.24, 1.4, 0.24); }
for (let i = 0; i < 40; i++) box(G, mat('#d6d8da'), -20 + i, 0, -16, 0.05, 1.1, 0.05, 0, { cast: false });
box(G, mat('#d6d8da'), -20, 1.05, -16, 40, 0.05, 0.05, 0, { cast: false });
// folding table (other dads): top 0.74, x -1.75..-0.35, z -1.55..-0.95
export const TABLE = { x0: -1.75, x1: -0.35, z0: -1.55, z1: -0.95, y: 0.74 };
box(G, mat('#ffffff'), -1.75, 0.71, -1.55, 1.4, 0.04, 0.6);
for (const x of [-1.68, -0.45]) { box(G, mat('#8a8f98'), x, 0, -1.5, 0.03, 0.71, 0.03); box(G, mat('#8a8f98'), x, 0, -1.03, 0.03, 0.71, 0.03); }
// open donut box (powdered donuts) on the table
export const DBOX = [-1.35, 0.75, -1.3];
box(G, mat('#f4ead8'), -1.6, 0.75, -1.5, 0.5, 0.06, 0.38);
box(G, mat('#f4ead8'), -1.6, 0.75, -1.53, 0.5, 0.38, 0.03); // open lid standing up at the back
const lidT = ctex('dlid', 256, 192, (g, w, h) => { g.fillStyle = '#f4ead8'; g.fillRect(0, 0, w, h); g.fillStyle = '#4f8fd6'; g.font = 'bold 48px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('DONUTS', w / 2, h / 2); g.strokeStyle = '#2a1630'; g.lineWidth = 6; g.strokeRect(3, 3, w - 6, h - 6); });
add(G, new THREE.PlaneGeometry(0.46, 0.33), flat('#ffffff', lidT), -1.35, 0.95, -1.465, { cast: false, recv: false });
for (let i = 0; i < 6; i++) { const x = -1.5 + (i % 3) * 0.15, z = -1.4 + Math.floor(i / 3) * 0.15; add(G, new THREE.TorusGeometry(0.045, 0.025, 8, 16), mat('#fbf8f2'), x, 0.835, z, { rx: Math.PI / 2 }); }
// tray of orange slices (shown at halftime)
export const ORANGES = new THREE.Group(); G.add(ORANGES);
box(ORANGES, mat('#4f8fd6'), -1.0, 0.75, -1.4, 0.5, 0.03, 0.34);
for (let i = 0; i < 8; i++) { const x = -0.9 + (i % 4) * 0.1, z = -1.32 + Math.floor(i / 4) * 0.15; add(ORANGES, new THREE.CylinderGeometry(0.055, 0.055, 0.035, 14, 1, false, 0, Math.PI), mat('#f28c1a'), x, 0.8, z, { ry: 0.5 * i }); add(ORANGES, new THREE.CylinderGeometry(0.042, 0.042, 0.037, 14, 1, false, 0, Math.PI), mat('#ffc56a'), x, 0.801, z, { ry: 0.5 * i }); }
// Hector's cooler (right): blue body, white lid, handle; top 0.48
export const COOLER = { x: 1.05, z: -1.25 };
box(G, mat('#2f6fb3'), 0.75, 0, -1.47, 0.6, 0.42, 0.44);
box(G, mat('#f7f7f2'), 0.74, 0.42, -1.48, 0.62, 0.07, 0.46);
box(G, mat('#f7f7f2'), 0.98, 0.49, -1.28, 0.14, 0.04, 0.04);
// protein donut box on the cooler lid (Hector's), closed, blue band
const pdT = ctex('pdbox', 256, 160, (g, w, h) => { g.fillStyle = '#fff7e0'; g.fillRect(0, 0, w, h); g.fillStyle = '#2f2f3f'; g.fillRect(0, 50, w, 56); g.fillStyle = '#ffd84a'; g.font = 'bold 40px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('PROTEIN', w / 2, 80); g.strokeStyle = '#2a1630'; g.lineWidth = 6; g.strokeRect(3, 3, w - 6, h - 6); });
const pdm = flat('#ffffff', pdT);
add(G, new THREE.BoxGeometry(0.34, 0.08, 0.24), [mat('#fff7e0'), mat('#fff7e0'), mat('#fff7e0'), mat('#fff7e0'), pdm, pdm], 1.05, 0.53, -1.24);
// camping chairs (folded, decorative) — nobody sits

export const SETS = { field: { group: G, light: { dir: [-0.45, 0.85, 0.45], tgt: [0, 0, -2], lit: [1.46, 1.42, 1.3], shade: [0.6, 0.64, 0.82], lift: [0.03, 0.04, 0.06], bg: '#bfe3f7', sat: 1.08, tint: '#ffffff' } } };
export function setWorld(st) { ORANGES.visible = !!st.oranges; }
