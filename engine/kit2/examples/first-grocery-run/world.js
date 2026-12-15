// His First Grocery Run — Yusuf's first apartment (new set): bare walls, moving boxes, mattress on the floor, window,
// kitchenette (counter + two-burner stove + pan) and a fridge with Mom's list taped on it (3 states: plain / crossed / circled).
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import * as P from './paint.js';
import { ctex } from './paint.js';
const G = new THREE.Group(); scene.add(G);
box(G, mat('#ffffff', P.wood('#d8b48a', '#b89068', 'aptfloor')), -6, -0.1, -5, 12, 0.1, 10, 1.6, { cast: false });
box(G, mat('#ffffff', P.plaster('#dfe8ee', 'aptw')), -6, 0, -3.2, 12, 3.2, 0.2, 2.5, { cast: false });
box(G, mat('#ffffff', P.plaster('#dfe8ee', 'aptw2')), -3.2, 0, -3.2, 0.2, 3.2, 6, 2.5, { cast: false });
box(G, mat('#f4f1ea'), -6, 0, -3.02, 12, 0.1, 0.04, 0, { cast: false }); // baseboard, 4 cm proud
// window (left of the kitchenette): frame boxes proud of the wall, sky plane 4 cm behind the frame front
box(G, mat('#ffffff'), -2.2, 1.0, -3.0, 1.2, 1.3, 0.04, 0, { cast: false });
add(G, new THREE.PlaneGeometry(1.08, 1.18), flat('#ffffff', P.cityDay()), -1.6, 1.65, -2.95, { cast: false, recv: false });
box(G, mat('#ffffff'), -2.2, 1.62, -2.92, 1.2, 0.05, 0.05, 0, { cast: false }); box(G, mat('#ffffff'), -1.625, 1.0, -2.92, 0.05, 1.3, 0.05, 0, { cast: false });
// moving boxes (stacks, left) — taped tops, 'KITCHEN' style blank labels
const cardboard = mat('#c9a06a'), tape = mat('#a87e4c');
function mbox(x, y, z, sx, sy, sz) { box(G, cardboard, x, y, z, sx, sy, sz); box(G, tape, x + sx / 2 - 0.04, y + sy, z - 0.005, 0.08, 0.012, sz + 0.01); box(G, mat('#f4f1ea'), x + 0.06, y + sy * 0.45, z + sz + 0.005, 0.22, 0.12, 0.02, 0, { cast: false }); }
mbox(-2.9, 0, -2.4, 0.6, 0.45, 0.5); mbox(-2.85, 0.45, -2.35, 0.5, 0.4, 0.42); mbox(-2.2, 0, -2.0, 0.55, 0.4, 0.45); mbox(-2.9, 0, -1.6, 0.5, 0.5, 0.45);
// mattress on the floor (right back) with a pillow
box(G, mat('#ffffff'), 1.6, 0, -2.9, 1.5, 0.22, 1.1); box(G, mat('#4f8fd6'), 1.6, 0.22, -2.4, 1.5, 0.03, 0.6); box(G, mat('#f4f1ea'), 1.75, 0.22, -2.85, 0.5, 0.1, 0.35);
// kitchenette (centre back): base cabinets + counter (top 0.92), stove with two burners, pan
export const STOVE = { x: 0.15, y: 0.92, z: -2.6 };
box(G, mat('#ffffff', P.cabinet('#f2f2ee')), -0.9, 0, -2.95, 1.6, 0.88, 0.62, 0.8);
box(G, mat('#cfd4d8'), -0.92, 0.88, -2.98, 1.64, 0.04, 0.66);
box(G, mat('#2b2e36'), -0.15, 0.92, -2.9, 0.6, 0.02, 0.5);
for (const x of [0.0, 0.3]) add(G, new THREE.TorusGeometry(0.07, 0.012, 6, 20), mat('#55595f'), x, 0.945, -2.65, { rx: Math.PI / 2 });
// pan (on the right burner) + chicken pieces
export const PAN = new THREE.Group(); G.add(PAN);
add(PAN, new THREE.CylinderGeometry(0.15, 0.13, 0.05, 24), mat('#33363d'), 0, 0.025, 0);
add(PAN, new THREE.CylinderGeometry(0.135, 0.135, 0.01, 24), mat('#4a4f5c'), 0, 0.045, 0);
add(PAN, new THREE.CylinderGeometry(0.016, 0.016, 0.3, 8), mat('#2b2e36'), 0.0, 0.05, 0.27, { rx: Math.PI / 2 });
export const CHICK = new THREE.Group(); PAN.add(CHICK);
for (const [x, z, r] of [[-0.05, -0.03, 0.4], [0.05, 0.03, -0.3], [0.0, 0.07, 1.1]]) box(CHICK, mat('#e9b872'), x - 0.045, 0.05, z - 0.025, 0.09, 0.03, 0.05, 0, { ry: r });
PAN.position.set(0.05, 0.92, -2.65);
// fridge (right of the counter): front face z -2.37; Mom's list taped on the door, 4 cm proud
export const FRIDGE = { x0: 0.75, x1: 1.45, zf: -2.37 };
box(G, mat('#f4f4f2'), 0.75, 0, -3.0, 0.7, 1.8, 0.63);
box(G, mat('#d6d8da'), 1.33, 0.9, -2.37, 0.04, 0.5, 0.05);
function listTex(state) { return ctex('momlist' + state, 300, 400, (g, w, h) => { g.fillStyle = '#fffbe8'; g.fillRect(0, 0, w, h);
  g.strokeStyle = '#9fc2e8'; g.lineWidth = 3; for (let y = 110; y < h; y += 72) { g.beginPath(); g.moveTo(10, y + 18); g.lineTo(w - 10, y + 18); g.stroke(); }
  g.fillStyle = '#e8483f'; g.font = 'bold 44px sans-serif'; g.textAlign = 'center'; g.fillText("MOM'S LIST", w / 2, 60);
  g.fillStyle = '#2a1630'; g.font = 'bold 36px sans-serif'; g.textAlign = 'left';
  const L = ['halal chicken', 'nothing weird', 'call me'];
  L.forEach((l, i) => { g.fillText(l, 26, 120 + i * 72); });
  if (state >= 1) { g.strokeStyle = '#2a1630'; g.lineWidth = 7; for (let i = 0; i < 2; i++) { g.beginPath(); g.moveTo(18, 108 + i * 72); g.lineTo(272, 104 + i * 72); g.stroke(); } }
  if (state >= 2) { g.strokeStyle = '#e8483f'; g.lineWidth = 7; g.beginPath(); g.ellipse(100, 252, 92, 34, -0.05, 0, 7); g.stroke(); }
  g.strokeStyle = '#2a1630'; g.lineWidth = 6; g.strokeRect(3, 3, w - 6, h - 6); }); }
const LIST = [0, 1, 2].map((s) => { const m = add(G, new THREE.PlaneGeometry(0.33, 0.44), flat('#ffffff', listTex(s)), 1.07, 1.3, -2.33, { cast: false, recv: false }); m.visible = s === 0; return m; });
box(G, mat('#e8483f'), 1.02, 1.5, -2.3, 0.1, 0.03, 0.02, 0, { cast: false }); // tape strip
export const LISTPOS = [1.07, 1.3, -2.33];
export const SETS = { apt: { group: G, light: { dir: [-0.5, 0.8, 0.5], tgt: [0, 0, -2], lit: [1.42, 1.38, 1.3], shade: [0.6, 0.62, 0.8], lift: [0.03, 0.035, 0.06], bg: '#dfe8ee', sat: 1.06, tint: '#ffffff' } } };
export function setWorld(st) { LIST.forEach((m, i) => { m.visible = i === (st.list || 0); }); CHICK.visible = !!st.chicken; }
