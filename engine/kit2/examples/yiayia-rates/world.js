// Yiayia Rates My Snacks (Dec 23, mediterranean) — set: Yiayia's sunny patio on a Greek coast (reuses the town look of
// the scrapped Zeus video: white houses, blue doors/shutters/flat roofs, stone patio — NO temples, columns or anything religious).
// Patio table at the origin: top 0.76, x -0.58..0.58, z -0.38..0.38, blue-checked cloth with a front skirt (hides laps).
// Chairs behind the table at x ±0.42 (seat 0.46, front edge z -0.46): Yiayia left, Kosta right, facing the camera like a judges' panel. Behind: low white patio wall with
// pots, white houses, the sea. Props posed per frame: PUFFS bag, olive jar, THIN CRISPS box, plate, Yiayia's score card.
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import { ctex } from './paint.js';

const G = new THREE.Group(); scene.add(G);
export const TEXTPROPS = []; // {name, set, obj}: text-bearing props checked by main.js checkFrame
const reg = (name, set, obj, opt = {}) => { TEXTPROPS.push({ name, set, obj, ...opt }); return obj; };
const cyl = (g, r0, r1, h, c, x, y, z, o = {}, seg = 24) => add(g, new THREE.CylinderGeometry(r0, r1, h, seg), typeof c === 'string' ? mat(c) : c, x, y + h / 2, z, o);
const sph = (g, r, c, x, y, z, o = {}) => add(g, new THREE.SphereGeometry(r, 16, 12), typeof c === 'string' ? mat(c) : c, x, y, z, o);
const WHITE = mat('#f7f4ee'), BLUE = mat('#2f6fb3'), DOME = mat('#2f6fb3');

// ground: sea + sandy shore + stone patio (patio top 3 cm above the sand)
add(G, new THREE.PlaneGeometry(160, 160), mat('#4fa3d9'), 0, -0.3, -40, { rx: -Math.PI / 2, cast: false });
add(G, new THREE.CylinderGeometry(14, 15, 0.5, 48), mat('#ffffff', ctex('ySand', 256, 256, (g, w, h) => { g.fillStyle = '#e9d3a3'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(180,150,100,0.35)'; for (let i = 0; i < 60; i++) g.fillRect((i * 37) % w, (i * 53) % h, 6, 4); })), 0, -0.28, -3, { cast: false });
add(G, new THREE.CylinderGeometry(4.2, 4.2, 0.06, 48), mat('#ffffff', ctex('yPatio', 256, 256, (g, w, h) => { g.fillStyle = '#ece6dc'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(150,135,120,0.3)'; g.lineWidth = 8; for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(i * 64, 0); g.lineTo(i * 64, h); g.stroke(); g.beginPath(); g.moveTo(0, i * 64); g.lineTo(w, i * 64); g.stroke(); } })), 0, -0.03, 0, { cast: false });
// low white patio wall behind (z -1.9) with a blue cap, terracotta pots with geraniums
box(G, WHITE, -3.2, 0, -2.0, 6.4, 0.95, 0.22);
box(G, BLUE, -3.24, 0.95, -2.04, 6.48, 0.06, 0.3);
for (const [x, c] of [[-2.2, '#e8483f'], [-1.2, '#f06ea9'], [1.3, '#e8483f'], [2.3, '#f06ea9']]) { cyl(G, 0.16, 0.12, 0.26, '#c2693c', x, 1.01, -1.89); sph(G, 0.17, '#4f8f3f', x, 1.36, -1.89); for (let i = 0; i < 4; i++) sph(G, 0.05, c, x - 0.1 + i * 0.07, 1.47 + (i % 2) * 0.04, -1.8); }
// white houses with blue doors, windows and domes behind the wall
for (const [x, z, sx, sy, d] of [[-2.6, -4.2, 2.0, 2.6, 1], [-0.4, -4.6, 1.8, 3.2, 0], [1.7, -4.1, 1.9, 2.4, 1], [3.9, -4.8, 1.6, 2.9, 0], [-4.7, -4.7, 1.7, 2.2, 0]]) {
  box(G, WHITE, x - sx / 2, 0, z - 0.8, sx, sy, 1.6);
  box(G, BLUE, x - 0.22, 0, z + 0.8, 0.44, 1.0, 0.04);
  box(G, mat('#4f8fd6'), x - sx / 4 - 0.17, sy * 0.58, z + 0.8, 0.34, 0.4, 0.04);
  box(G, d ? BLUE : mat('#e7dfd2'), x - sx / 2 - 0.03, sy, z - 0.83, sx + 0.06, 0.08, 1.66);   // flat roof (no domes)
  for (const sd of [-1, 1]) box(G, BLUE, x - sx / 4 - 0.17 + (sd > 0 ? 0.36 : -0.08), sy * 0.58 - 0.02, z + 0.8, 0.07, 0.44, 0.05); }   // blue shutters
// a lemon tree in a big pot, back-right of the patio
cyl(G, 0.3, 0.24, 0.45, '#c2693c', 2.6, 0, -1.2); add(G, new THREE.CylinderGeometry(0.05, 0.08, 0.9, 8), mat('#7a5a3e'), 2.6, 0.9, -1.2);
sph(G, 0.55, '#5f9f4a', 2.6, 1.55, -1.2); for (let i = 0; i < 8; i++) sph(G, 0.06, '#ffd84a', 2.6 - 0.4 + (i * 0.11) % 0.8, 1.35 + (i * 0.13) % 0.5, -0.82 - (i % 2) * 0.06);

// table with a blue-checked cloth and a front skirt
export const TTOP = 0.76;
const check = mat('#ffffff', ctex('yCheck', 128, 128, (g, w, h) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); g.fillStyle = '#4f8fd6'; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) if ((i + j) % 2) g.fillRect(i * 32, j * 32, 32, 32); }));
box(G, check, -0.58, TTOP - 0.04, -0.38, 1.16, 0.04, 0.76, 0.25);
box(G, check, -0.58, TTOP - 0.3, 0.38, 1.16, 0.26, 0.03, 0.25);     // front skirt hanging from the top's front edge
for (const [dx, dz] of [[-0.5, -0.3], [0.5, -0.3], [-0.5, 0.28], [0.5, 0.28]]) box(G, mat('#6b4a2e'), dx - 0.025, 0, dz - 0.025, 0.05, TTOP - 0.04, 0.05);
// chairs (seat 0.46, front edge z 0.0) — blue wooden taverna chairs
// chairs BEHIND the table (judges' panel): seat 0.46, front edge z -0.46, x ±0.42
export const CHAIR_X = 0.42, SEAT = 0.46, CZ = -0.46;
for (const s of [-1, 1]) { const x = s * CHAIR_X; box(G, BLUE, x - 0.2, 0.42, CZ - 0.42, 0.4, 0.04, 0.42); box(G, BLUE, x - 0.2, 0.46, CZ - 0.46, 0.4, 0.6, 0.04);
  for (const [dx, dz] of [[-0.17, -0.4], [0.17, -0.4], [-0.17, -0.03], [0.17, -0.03]]) box(G, BLUE, x + dx - 0.02, 0, CZ + dz - 0.02, 0.04, 0.42, 0.04); }

// giant PUFFS bag (party size), origin at its bottom centre
const bagT = ctex('yBag', 256, 384, (g, w, h) => { g.fillStyle = '#ff8a1a'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#e8483f'; g.fillRect(0, 0, w, 54); g.fillRect(0, h - 40, w, 40);
  g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(w / 2, 160, 104, 66, -0.1, 0, 7); g.fill(); g.lineWidth = 8; g.strokeStyle = '#2a1630'; g.stroke();
  g.fillStyle = '#e8483f'; g.font = 'bold 62px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('PUFFS', w / 2, 162);
  g.fillStyle = '#ffd84a'; g.beginPath(); g.ellipse(w / 2, 280, 96, 30, 0, 0, 7); g.fill(); g.lineWidth = 6; g.stroke(); g.fillStyle = '#2a1630'; g.font = 'bold 27px sans-serif'; g.fillText('PARTY SIZE', w / 2, 282);
  for (const [x, y] of [[40, 330], [200, 320], [70, 90], [190, 95]]) { g.fillStyle = '#ffb347'; g.beginPath(); g.ellipse(x, y, 20, 12, 0.4, 0, 7); g.fill(); g.lineWidth = 4; g.stroke(); } });
export const BAG = new THREE.Group(); G.add(BAG);
const bagSide = mat('#ff8a1a'), bagFront = flat('#ffffff', bagT);
reg('PUFFS bag', 'patio', add(BAG, new THREE.BoxGeometry(0.34, 0.42, 0.14), [bagSide, bagSide, bagSide, bagSide, bagFront, bagFront], 0, 0.21, 0));
add(BAG, new THREE.BoxGeometry(0.36, 0.03, 0.04), mat('#e8483f'), 0, 0.432, -0.055, { rx: -0.25 });
add(BAG, new THREE.BoxGeometry(0.36, 0.03, 0.04), mat('#e8483f'), 0, 0.432, 0.055, { rx: 0.25 });
// olive jar (KALAMATA label) and THIN CRISPS box — on the table after the grocery run
export const JAR = new THREE.Group(); G.add(JAR);
cyl(JAR, 0.075, 0.075, 0.18, '#3a2340', 0, 0, 0);
const jarT = ctex('yJarL', 240, 128, (g, w, h) => { g.fillStyle = '#f4efe4'; g.fillRect(0, 0, w, h); g.strokeStyle = '#2f7d4f'; g.lineWidth = 8; g.strokeRect(4, 4, w - 8, h - 8); g.fillStyle = '#2f7d4f'; g.font = 'bold 40px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('KALAMATA', w / 2, h / 2 + 2); });
reg('olive jar', 'patio', add(JAR, new THREE.BoxGeometry(0.14, 0.075, 0.006), [mat('#f4efe4'), mat('#f4efe4'), mat('#f4efe4'), mat('#f4efe4'), flat('#ffffff', jarT), mat('#f4efe4')], 0, 0.09, 0.077, { cast: false }));
cyl(JAR, 0.08, 0.08, 0.035, '#e8b730', 0, 0.18, 0);
export const BOX = new THREE.Group(); G.add(BOX);
const boxT = ctex('yBox', 160, 240, (g, w, h) => { g.fillStyle = '#3f7f3a'; g.fillRect(0, 0, w, h); g.fillStyle = '#e3b96a'; for (let i = 0; i < 3; i++) g.fillRect(28 + i * 36, 140, 30, 30); g.fillStyle = '#ffffff'; g.font = 'bold 30px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('THIN', w / 2, 52); g.fillText('CRISPS', w / 2, 90); g.strokeStyle = '#2a1630'; g.lineWidth = 6; g.strokeRect(3, 3, w - 6, h - 6); });
const bxS = mat('#3f7f3a'), bxF = flat('#ffffff', boxT);
reg('crisps box', 'patio', add(BOX, new THREE.BoxGeometry(0.16, 0.24, 0.05), [bxS, bxS, bxS, bxS, bxF, bxS], 0, 0.12, 0));
// small plate of olives + crackers next to them
export const PLATE = new THREE.Group(); G.add(PLATE);
cyl(PLATE, 0.11, 0.09, 0.015, '#ffffff', 0, 0, 0);
for (let i = 0; i < 4; i++) sph(PLATE, 0.025, '#3a2340', -0.05 + (i % 2) * 0.04, 0.03, -0.03 + Math.floor(i / 2) * 0.04);
for (let i = 0; i < 2; i++) box(PLATE, mat('#e3b96a'), 0.03 + i * 0.01, 0.017 + i * 0.008, -0.03, 0.055, 0.008, 0.055);
// Yiayia's handwritten score card: grip at the bottom centre; one mesh, its face texture swapped per number
const cardTex = {}; for (const n of ['0', '10', '9', '6']) cardTex[n] = ctex('yCard' + n, 240, 300, (g, w, h) => { g.fillStyle = '#fffdf6'; g.fillRect(0, 0, w, h); g.strokeStyle = '#2a1630'; g.lineWidth = 10; g.strokeRect(5, 5, w - 10, h - 10);
  g.fillStyle = n === '6' ? '#c0392b' : '#1f2a44'; g.font = 'italic bold 180px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.save(); g.translate(w / 2, h / 2 + 10); g.rotate(-0.06); g.fillText(n, 0, 0); g.restore(); });
export const CARD = new THREE.Group(); G.add(CARD);
const cardFace = flat('#ffffff', cardTex['0']);
reg('score card', 'patio', add(CARD, new THREE.BoxGeometry(0.22, 0.27, 0.006), [mat('#fffdf6'), mat('#fffdf6'), mat('#fffdf6'), mat('#fffdf6'), cardFace, mat('#fffdf6')], 0, 0.15, 0, { cast: false }));

export const SETS = { patio: { group: G, light: { dir: [-0.45, 0.8, 0.55], tgt: [0, 0, 0], lit: [1.42, 1.25, 1.02], shade: [0.55, 0.48, 0.6], lift: [0.04, 0.03, 0.03], bg: '#8fd0f0', sat: 1.06, tint: '#fff3e2' } } };
const pose = (o, p) => { o.visible = !!p; if (p) { o.position.set(p[0], p[1], p[2]); o.rotation.set(p[4] || 0, p[3] || 0, p[5] || 0); } };
export function setWorld(st) {
  pose(BAG, st.bag); pose(JAR, st.jar); pose(BOX, st.box); pose(PLATE, st.plate); pose(CARD, st.card);
  if (st.card) cardFace.map = cardTex[st.card[6]];
}
