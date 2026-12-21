// Going Once, Going Twice (Dec 22, GLP-1) — NEW set: a family living room at a holiday party, turned into an auction.
// Back wall z -3.4 (window with night snow, garland, framed pictures), Christmas tree back-left, brick fireplace back-right
// with stockings (4+ cm in front of the mantel face). Snack table x -1.35..0.55, z -1.95..-1.35, top 0.76 (red cloth):
// punch bowl, BUTTERY cracker tray (with bid paddle "7"), cookie plate, cheese board, Milton's protein-cracker box.
// Auction podium x 0.95..1.65, z -1.85..-1.4, top 1.10 with a sound block; the auctioneer stands behind it at z -2.05.
// Gloria's small plate + the gavel are posed per frame from the story (st.plate, st.gavel, st.held).
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import * as P from './paint.js';
import { ctex } from './paint.js';
import { panel } from './props.js';

const G = new THREE.Group(); scene.add(G);
const cyl = (g, r0, r1, h, c, x, y, z, o = {}) => add(g, new THREE.CylinderGeometry(r0, r1, h, 24), typeof c === 'string' ? mat(c) : c, x, y + h / 2, z, o);
const sph = (g, r, c, x, y, z) => add(g, new THREE.SphereGeometry(r, 14, 10), mat(c), x, y, z);
export const TOP = 0.76;
// room
box(G, mat('#ffffff', P.wood('#9a6a44', '#4a2e1c', 'paFloor')), -6, -0.1, -3.4, 12, 0.1, 10, 1.2, { cast: false });
box(G, mat('#ffffff', P.plaster('#3f5a4c', 'paWall')), -6, 0, -3.6, 12, 3.2, 0.2, 2.5, { cast: false });
box(G, mat('#ffffff', P.plaster('#35503f', 'paWall2')), -6.2, 0, -3.6, 0.2, 3.2, 10, 2.5, { cast: false });
box(G, mat('#ffffff', P.plaster('#35503f', 'paWall2')), 6, 0, -3.6, 0.2, 3.2, 10, 2.5, { cast: false });
box(G, mat('#f4efe4'), -6, 3.2, -3.6, 12, 0.1, 10, 0, { cast: false });
box(G, mat('#e9e2d2'), -6, 0, -3.42, 12, 0.14, 0.04, 0, { cast: false });               // baseboard (4 cm proud)
box(G, mat('#ffffff', P.carpet('#8a2f3a')), -2.2, 0, -2.6, 4.2, 0.008, 3.4, 1.5, { cast: false });
// window with a snowy night view (view plane 4 cm behind the frame front)
box(G, mat('#f4efe4'), -1.25, 1.2, -3.4, 1.3, 1.25, 0.06, 0, { cast: false });
const snow = ctex('paSnow', 256, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#1d2a5a'); gr.addColorStop(1, '#3a4f8a'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = '#e8eefc'; g.beginPath(); g.moveTo(0, h * 0.78); g.quadraticCurveTo(w * 0.35, h * 0.68, w * 0.6, h * 0.76); g.quadraticCurveTo(w * 0.85, h * 0.82, w, h * 0.72); g.lineTo(w, h); g.lineTo(0, h); g.fill();
  for (let i = 0; i < 40; i++) { g.beginPath(); g.arc((i * 61) % w, (i * 37) % (h * 0.7), 2 + (i % 3), 0, 7); g.fill(); } });
add(G, new THREE.PlaneGeometry(1.12, 1.07), flat('#ffffff', snow), -0.6, 1.825, -3.30, { cast: false, recv: false });
box(G, mat('#f4efe4'), -0.64, 1.2, -3.27, 0.08, 1.25, 0.05, 0, { cast: false });
box(G, mat('#f4efe4'), -1.25, 1.8, -3.27, 1.3, 0.06, 0.05, 0, { cast: false });
// garland along the top of the back wall (spheres well in front of the wall)
for (let i = 0; i < 46; i++) { const x = -4.5 + i * 0.2, y = 2.75 - 0.12 * Math.abs(Math.sin(i * 0.52)); sph(G, 0.07, i % 2 ? '#2f7d4f' : '#3f8f5a', x, y, -3.28); if (i % 4 === 1) sph(G, 0.045, ['#e8483f', '#f2c14e', '#4f8fd6'][i % 3], x, y - 0.08, -3.2); }
// framed pictures (≥4 cm in front of the wall)
for (const [x, y, c1, c2] of [[-3.6, 1.8, '#f2c14e', '#e8483f'], [-2.85, 1.95, '#4f8fd6', '#ffffff']]) { box(G, mat('#3a2418'), x - 0.27, y - 0.33, -3.4, 0.54, 0.66, 0.05, 0, { cast: false }); add(G, new THREE.PlaneGeometry(0.44, 0.56), mat('#ffffff', P.poster(c1, c2, '#fff7e0')), x, y, -3.30, { cast: false }); }
// Christmas tree back-left
export const TREE = [-2.7, -2.7];
cyl(G, 0.22, 0.26, 0.28, '#b3263f', TREE[0], 0, TREE[1]);
for (const [r, y, h] of [[0.75, 0.25, 0.9], [0.6, 0.75, 0.8], [0.44, 1.2, 0.7], [0.28, 1.62, 0.55]]) add(G, new THREE.ConeGeometry(r, h, 18), mat('#2f7d4f'), TREE[0], y + h / 2, TREE[1]);
add(G, new THREE.OctahedronGeometry(0.11), flat('#ffd84a'), TREE[0], 2.27, TREE[1]);
for (let i = 0; i < 20; i++) { const a = i * 2.3, y = 0.45 + (i % 10) * 0.16, r = 0.68 - (y - 0.25) * 0.36; sph(G, 0.045, ['#e8483f', '#f2c14e', '#4f8fd6', '#ffffff'][i % 4], TREE[0] + r * Math.cos(a), y, TREE[1] + r * Math.sin(a)); }
for (const [dx, dz, c, s] of [[0.5, 0.45, '#e8483f', 0.22], [-0.35, 0.55, '#4f8fd6', 0.26], [0.1, 0.7, '#f2c14e', 0.18]]) { box(G, mat(c), TREE[0] + dx - s / 2, 0, TREE[1] + dz - s / 2, s, s * 0.8, s); box(G, mat('#ffffff'), TREE[0] + dx - 0.02, 0, TREE[1] + dz - s / 2 - 0.01, 0.04, s * 0.8 + 0.01, s + 0.02); }
// fireplace back-right with mantel + stockings
const brick = ctex('paBrick', 256, 256, (g, w, h) => { g.fillStyle = '#9a4a36'; g.fillRect(0, 0, w, h); g.strokeStyle = '#5a2a1e'; g.lineWidth = 5; for (let r = 0; r < 8; r++) { const y = r * 32; g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); for (let x = (r % 2) * 32; x < w; x += 64) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 32); g.stroke(); } } });
box(G, mat('#ffffff', brick), 1.9, 0, -3.4, 1.6, 1.15, 0.35, 0.8);
box(G, mat('#1b1418'), 2.35, 0.08, -3.06, 0.7, 0.62, 0.02, 0, { cast: false });            // firebox mouth (2 cm proud)
for (let i = 0; i < 3; i++) add(G, new THREE.ConeGeometry(0.08, 0.26 - i * 0.04, 10), flat(i % 2 ? '#ffb347' : '#ff7a2a'), 2.55 + i * 0.12, 0.2, -3.0, { cast: false, recv: false });
box(G, mat('#ffffff', P.wood('#7a4a2f', '#3a2418', 'paMantel')), 1.8, 1.15, -3.42, 1.8, 0.08, 0.48);
for (let i = 0; i < 3; i++) { const x = 2.15 + i * 0.45; box(G, mat(['#e8483f', '#ffffff', '#2f7d4f'][i]), x - 0.08, 0.8, -2.9, 0.16, 0.32, 0.05); box(G, mat(['#e8483f', '#ffffff', '#2f7d4f'][i]), x - 0.08, 0.8, -2.9, 0.26, 0.1, 0.05); box(G, mat('#ffffff'), x - 0.09, 1.04, -2.9, 0.18, 0.08, 0.06); }
for (let i = 0; i < 2; i++) cyl(G, 0.05, 0.05, 0.22, '#f4efe4', 2.0 + i * 1.3, 1.23, -3.25);
// background armchair right (for a guest) + side table
// snack table with red cloth
const CLOTH = mat('#ffffff', ctex('paCloth', 128, 128, (g, w, h) => { g.fillStyle = '#b3263f'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(255,255,255,0.10)'; for (let i = 0; i < w; i += 32) { g.fillRect(i, 0, 10, h); g.fillRect(0, i, w, 10); } }));
box(G, CLOTH, -1.38, 0.38, -1.98, 1.96, 0.38, 0.66, 0.5);
for (const [x, z] of [[-1.3, -1.9], [0.48, -1.9], [-1.3, -1.43], [0.48, -1.43]]) box(G, mat('#3a2418'), x, 0, z, 0.05, 0.38, 0.05);
box(G, mat('#ffffff'), -1.36, TOP - 0.005, -1.96, 1.92, 0.01, 0.62, 0, { cast: false });
const plateM = mat('#ffffff');
// punch bowl
cyl(G, 0.18, 0.11, 0.16, mat('#d8eef0', null, { transparent: true, opacity: 0.85 }), -1.1, TOP, -1.7); cyl(G, 0.165, 0.165, 0.01, '#e8483f', -1.1, TOP + 0.13, -1.7);
// BUTTERY crackers tray (round platter, golden discs in a ring + a centre stack) + bid paddle "7"
export const BTRAY = [-0.65, -1.62];
cyl(G, 0.2, 0.18, 0.02, plateM, BTRAY[0], TOP, BTRAY[1]);
const BUT = mat('#e9b24f');
for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; add(G, new THREE.CylinderGeometry(0.035, 0.035, 0.008, 16), BUT, BTRAY[0] + 0.13 * Math.cos(a), TOP + 0.025 + 0.002 * (i % 2), BTRAY[1] + 0.13 * Math.sin(a), { rx: 0.08 * Math.sin(a), rz: 0.08 * Math.cos(a) }); }
for (let i = 0; i < 4; i++) add(G, new THREE.CylinderGeometry(0.035, 0.035, 0.008, 16), BUT, BTRAY[0], TOP + 0.025 + i * 0.01, BTRAY[1]);
const pad = ctex('paPaddle', 128, 128, (g, w, h) => { g.fillStyle = '#ffffff'; g.beginPath(); g.arc(64, 64, 60, 0, 7); g.fill(); g.lineWidth = 8; g.strokeStyle = '#2a1630'; g.stroke(); g.fillStyle = '#2a1630'; g.font = 'bold 84px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('7', 64, 70); });
export const PADDLE = new THREE.Group(); G.add(PADDLE); PADDLE.position.set(BTRAY[0] + 0.1, TOP + 0.03, BTRAY[1] - 0.06);
add(PADDLE, new THREE.CylinderGeometry(0.007, 0.007, 0.2, 8), mat('#7a4a2f'), 0, 0.1, 0);
add(PADDLE, new THREE.CylinderGeometry(0.06, 0.06, 0.012, 24), [mat('#ffffff'), flat('#ffffff', pad), mat('#ffffff')], 0, 0.25, 0, { rx: Math.PI / 2, ry: Math.PI / 2 });
// complaint tent card beside the tray (twist shot only)
const comp = ctex('paComplaint3', 448, 314, (g, w, h) => { g.fillStyle = '#fffdf2'; g.fillRect(0, 0, w, h); g.strokeStyle = '#2a1630'; g.lineWidth = 12; g.strokeRect(6, 6, w - 12, h - 12);
  g.fillStyle = '#c0392b'; g.font = 'bold 54px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('COMPLAINT', w / 2, 62);
  g.fillStyle = '#2a1630'; g.font = 'bold 36px sans-serif'; g.fillText('From: Buttery Crackers', w / 2, 140); g.fillText('To: Management', w / 2, 190);
  g.fillStyle = '#c2410c'; g.font = 'bold italic 34px sans-serif'; g.fillText('"We were at going twice."', w / 2, 256); });
// tent card standing on the cloth, front-right of the tray (clear of the platter and the cookie plate)
export const TENT = new THREE.Group(); G.add(TENT); TENT.position.set(-0.36, TOP, -1.415); TENT.rotation.y = 0; TENT.visible = false;
add(TENT, new THREE.BoxGeometry(0.2, 0.14, 0.004), [mat('#fffdf2'), mat('#fffdf2'), mat('#fffdf2'), mat('#fffdf2'), flat('#ffffff', comp), mat('#fffdf2')], 0, 0.067, 0.02, { rx: -0.3 });
add(TENT, new THREE.BoxGeometry(0.2, 0.14, 0.004), mat('#f2ead6'), 0, 0.067, -0.02, { rx: 0.3 });
// cookie plate + cheese board
cyl(G, 0.15, 0.13, 0.02, plateM, -0.18, TOP, -1.55);
for (let i = 0; i < 7; i++) add(G, new THREE.CylinderGeometry(0.04, 0.04, 0.012, 16), mat(i % 2 ? '#c98a4a' : '#f2d9a8'), -0.18 + 0.08 * Math.cos(i * 0.9) * (i ? 1 : 0), TOP + 0.03, -1.55 + 0.08 * Math.sin(i * 0.9) * (i ? 1 : 0));
box(G, mat('#ffffff', P.wood('#c99a6a', '#7a5532', 'paBoard')), 0.08, TOP, -1.82, 0.34, 0.025, 0.22);
for (let i = 0; i < 6; i++) box(G, mat(i % 2 ? '#f2c14e' : '#f4ecd8'), 0.12 + (i % 3) * 0.09, TOP + 0.025, -1.79 + Math.floor(i / 3) * 0.09, 0.06, 0.04, 0.06);
// Milton's protein crackers box (neutral print), standing at the table's right end
export const MBOX = [0.38, -1.58];
const mFront = flat('#ffffff', panel('milton', '#2f6fb3', '#f4ecd8', '#f2c14e', 'PROTEIN', '#2a1630'));
add(G, new THREE.BoxGeometry(0.15, 0.22, 0.05), [mat('#2f6fb3'), mat('#2f6fb3'), mat('#f4ecd8'), mat('#2f6fb3'), mFront, mFront], MBOX[0], TOP + 0.11, MBOX[1], { ry: -0.15 });
// auction podium + sound block
export const POD = { x0: 0.95, x1: 1.65, z0: -1.85, z1: -1.4, top: 1.1 };
const podW = mat('#ffffff', P.wood('#6b3e22', '#3a2014', 'paPod'));
box(G, podW, POD.x0, 0, POD.z0, POD.x1 - POD.x0, POD.top - 0.03, POD.z1 - POD.z0, 0.6);
box(G, mat('#4a2a18'), POD.x0 - 0.03, POD.top - 0.06, POD.z0 - 0.02, POD.x1 - POD.x0 + 0.06, 0.06, POD.z1 - POD.z0 + 0.05);
const podSign = ctex('paPodSign', 256, 96, (g, w, h) => { g.fillStyle = '#f2c14e'; g.fillRect(0, 0, w, h); g.strokeStyle = '#2a1630'; g.lineWidth = 8; g.strokeRect(4, 4, w - 8, h - 8); g.fillStyle = '#2a1630'; g.font = 'bold 46px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('AUCTION', w / 2, h / 2 + 2); });
add(G, new THREE.PlaneGeometry(0.5, 0.19), flat('#ffffff', podSign), (POD.x0 + POD.x1) / 2, 0.78, POD.z1 + 0.035, { cast: false, recv: false });
export const BLOCK = [1.5, POD.top, -1.72];
cyl(G, 0.07, 0.07, 0.03, '#3a2014', BLOCK[0], BLOCK[1], BLOCK[2]);
// gavel: origin at the grip; handle along +x (0.18), barrel head at the end with its axis vertical
export const GAVEL = new THREE.Group(); G.add(GAVEL);
const GW = mat('#5a3420');
add(GAVEL, new THREE.CylinderGeometry(0.012, 0.014, 0.2, 10), GW, 0.09, 0, 0, { rz: Math.PI / 2 });
add(GAVEL, new THREE.CylinderGeometry(0.042, 0.042, 0.14, 18), GW, 0.2, 0, 0);
add(GAVEL, new THREE.CylinderGeometry(0.045, 0.045, 0.018, 18), mat('#c9a14a'), 0.2, 0.05, 0); add(GAVEL, new THREE.CylinderGeometry(0.045, 0.045, 0.018, 18), mat('#c9a14a'), 0.2, -0.05, 0);
// Gloria's small plate (origin at its centre) + what is on it
export const PLATE = new THREE.Group(); G.add(PLATE);
add(PLATE, new THREE.CylinderGeometry(0.1, 0.085, 0.015, 28), mat('#ffffff'), 0, 0, 0);
add(PLATE, new THREE.TorusGeometry(0.093, 0.006, 6, 28), mat('#e8483f'), 0, 0.008, 0, { rx: Math.PI / 2 });
const MIL = mat('#c98f52'), pcs = [];
for (const [x, z, r] of [[-0.035, -0.02, 0.3], [0.03, -0.03, -0.4], [0.0, 0.035, 0.1]]) pcs.push(add(PLATE, new THREE.BoxGeometry(0.05, 0.008, 0.05), MIL, x, 0.012, z, { ry: r }));
export const SETS = { party: { group: G, light: { dir: [-0.35, 0.8, 0.55], tgt: [0, 0, -1.6], lit: [1.4, 1.22, 1.02], shade: [0.5, 0.42, 0.56], lift: [0.03, 0.02, 0.04], bg: '#1d2a5a', sat: 1.06, tint: '#fff3e6' } } };
export function setWorld(st) {
  GAVEL.visible = !!st.gavel; if (st.gavel) { GAVEL.position.set(st.gavel[0], st.gavel[1], st.gavel[2]); GAVEL.rotation.set(0, st.gavel[4] || 0, st.gavel[3] || 0); }
  PLATE.visible = !!st.plate; if (st.plate) { PLATE.position.set(st.plate[0], st.plate[1], st.plate[2]); PLATE.rotation.set(0.12, 0, 0); pcs.forEach((p, i) => (p.visible = i < (st.plate[3] || 0))); }
  TENT.visible = !!st.tent;
}
