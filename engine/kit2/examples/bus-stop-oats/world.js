// Breakfast at the Bus Stop (Dec 30, bulking, Type B, original story) — two NEW sets:
// 1) city bus stop on a weekday morning (origin): near sidewalk, curb, two-lane street, far sidewalk, a row of facades, a glass
//    bus shelter with bench (x -2.7..-0.3), a bus-stop pole with a pictogram sign (no text), an arrival board on the shelter's right
//    post (text prop: "BUS 12 / DELAYED" only in the last shots) and a city bus that pulls in along the near lane.
// 2) Noah's work desk (x 40): back wall, window, standing desk, monitor back, mug, plant, wall clock (ticks only) at 10:00.
// Decals/signs sit >= 3 cm proud of whatever is behind them (no coplanar faces).
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import * as P from './paint.js';
import { ctex } from './paint.js';
export const TEXTPROPS = [];
const cyl = (g, r0, r1, h, c, x, y, z, o = {}, seg = 18) => add(g, new THREE.CylinderGeometry(r0, r1, h, seg), typeof c === 'string' ? mat(c) : c, x, y + h / 2, z, o);
const sph = (g, r, c, x, y, z) => add(g, new THREE.SphereGeometry(r, 14, 10), mat(c), x, y, z);

// ---------------- BUS STOP ----------------
const S = new THREE.Group(); scene.add(S);
box(S, mat('#ffffff', P.tiles('#dcd6c8', '#bdb5a3', 4)), -14, -0.1, -1.6, 28, 0.1, 6, 1.4, { cast: false });
box(S, mat('#cfc9bb'), -14, -0.12, -1.75, 28, 0.12, 0.16, 0, { cast: false }); // curb
const asphalt = ctex('asph', 256, 256, (g, w, h) => { g.fillStyle = '#4b4f5a'; g.fillRect(0, 0, w, h); for (let i = 0; i < 500; i++) { g.fillStyle = i % 2 ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.07)'; g.fillRect((i * 97) % w, (i * 57) % h, 3, 3); } });
box(S, mat('#ffffff', asphalt), -14, -0.2, -9.0, 28, 0.08, 7.25, 2, { cast: false });
for (let i = 0; i < 9; i++) box(S, mat('#f4f1ea'), -13 + i * 3.2, -0.12, -5.6, 1.6, 0.015, 0.14, 0, { cast: false }); // lane dashes on top of the asphalt
box(S, mat('#ffffff', P.tiles('#dcd6c8', '#bdb5a3', 4)), -14, -0.1, -11.2, 28, 0.1, 2.2, 1.4, { cast: false });
const facade = (x, w, h, wall, trim, seed) => {
  const winT = ctex('bw' + seed, 256, 256, (g, W, H) => { g.fillStyle = wall; g.fillRect(0, 0, W, H); for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) { g.fillStyle = '#2f4a66'; g.fillRect(22 + c * 80, 20 + r * 80, 52, 58); g.fillStyle = 'rgba(255,255,255,0.25)'; g.fillRect(26 + c * 80, 24 + r * 80, 14, 50); g.strokeStyle = trim; g.lineWidth = 6; g.strokeRect(22 + c * 80, 20 + r * 80, 52, 58); } });
  box(S, mat('#ffffff', winT), x, 0, -11.6, w, h, 0.4, 0, { cast: false });
  box(S, mat(trim), x - 0.05, h, -11.65, w + 0.1, 0.18, 0.5, 0, { cast: false });
  box(S, mat('#3b3f52'), x + w / 2 - 0.5, 0, -11.16, 1.0, 2.1, 0.06, 0, { cast: false });
};
facade(-12, 4.2, 6.5, '#e9c9a3', '#b5651d', 1); facade(-7.6, 3.8, 5.2, '#c9d9e6', '#4f6f8f', 2); facade(-3.6, 4.4, 7.2, '#e8b4a8', '#a0524a', 3);
facade(1.0, 3.9, 5.8, '#d9e6c4', '#5a7a3a', 4); facade(5.1, 4.3, 6.8, '#f2dca6', '#b08a3a', 5); facade(9.6, 4.4, 5.4, '#d6cbe6', '#6b5a8f', 6);
for (const [x, c] of [[-9.9, '#2a9d8f'], [-1.4, '#e8833a'], [3.0, '#c0567a'], [7.3, '#4f8fd6']]) add(S, new THREE.BoxGeometry(2.0, 0.07, 0.9), mat(c), x, 2.5, -10.85, { rx: 0.35 });
for (const x of [-8.6, -4.2, 2.6, 7.8]) { cyl(S, 0.08, 0.11, 1.4, '#7a4a2f', x, 0, -10.4); for (let k = 0; k < 5; k++) sph(S, 0.5, k % 2 ? '#3f8f4f' : '#56a85e', x + 0.35 * Math.cos(k * 1.3), 1.75 + 0.2 * (k % 2), -10.4 + 0.35 * Math.sin(k * 1.3)); }
cyl(S, 0.05, 0.06, 3.6, '#4a4f5c', 3.2, 0, -1.3); add(S, new THREE.BoxGeometry(0.5, 0.1, 0.22), mat('#4a4f5c'), 3.0, 3.6, -1.3); add(S, new THREE.BoxGeometry(0.3, 0.05, 0.16), mat('#fff3b0'), 2.95, 3.53, -1.3);
// shelter
export const SH = { x0: -2.7, x1: -0.3, z0: -1.45, z1: -0.55, seatTop: 0.5, seatFront: -0.98 };
const steel = mat('#5a6070'), glass = mat('#cfe6f2');
for (const x of [SH.x0 + 0.03, SH.x1 - 0.03]) for (const z of [SH.z0 + 0.03, SH.z1 - 0.03]) box(S, steel, x - 0.035, 0, z - 0.035, 0.07, 2.4, 0.07);
box(S, mat('#3b4256'), SH.x0 - 0.06, 2.4, SH.z0 - 0.05, SH.x1 - SH.x0 + 0.12, 0.1, SH.z1 - SH.z0 + 0.16);
box(S, mat('#2a9d8f'), SH.x0 - 0.07, 2.36, SH.z1 + 0.15, SH.x1 - SH.x0 + 0.14, 0.06, 0.05, 0, { cast: false });
box(S, glass, SH.x0 + 0.08, 0.25, SH.z0, SH.x1 - SH.x0 - 0.16, 1.95, 0.03, 0, { cast: false });
box(S, glass, SH.x0, 0.25, SH.z0 + 0.08, 0.03, 1.95, SH.z1 - SH.z0 - 0.16, 0, { cast: false });
const ad = ctex('shad', 256, 384, (g, w, h) => { g.fillStyle = '#f2c14e'; g.fillRect(0, 0, w, h); g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(w / 2, h * 0.62, 90, 44, 0, 0, Math.PI); g.fill();
  for (const [x, y, c] of [[100, 210, '#e8483f'], [150, 200, '#56a85e'], [128, 175, '#f2a02c'], [170, 225, '#7a4aa0']]) { g.fillStyle = c; g.beginPath(); g.arc(x, y, 30, 0, 7); g.fill(); } g.strokeStyle = '#2a1630'; g.lineWidth = 10; g.strokeRect(5, 5, w - 10, h - 10); });
box(S, flat('#ffffff', ad), SH.x0 + 0.07, 0.75, SH.z0 + 0.25, 0.03, 1.1, 0.5, 0, { cast: false });
const benchW = mat('#ffffff', P.wood('#b07a4a', '#5a3a22', 'bench'));
box(S, benchW, SH.x0 + 0.25, 0.44, -1.36, 1.85, 0.06, 0.38);
box(S, benchW, SH.x0 + 0.25, 0.62, -1.39, 1.85, 0.28, 0.05);
for (const x of [SH.x0 + 0.35, SH.x1 - 0.35]) box(S, steel, x - 0.03, 0, -1.3, 0.06, 0.44, 0.26);
export const POLE = { x: 0.95, z: -1.35 };
cyl(S, 0.035, 0.035, 2.55, '#5a6070', POLE.x, 0, POLE.z);
const busPic = ctex('buspic', 256, 256, (g, w, h) => { g.fillStyle = '#2f6fb3'; g.fillRect(0, 0, w, h); g.fillStyle = '#ffffff'; const r = (x, y, W, H) => g.fillRect(x, y, W, H);
  r(46, 70, 164, 96); g.fillStyle = '#2f6fb3'; r(60, 82, 40, 34); r(108, 82, 40, 34); r(156, 82, 40, 34); g.fillStyle = '#ffffff'; g.beginPath(); g.arc(84, 172, 18, 0, 7); g.arc(172, 172, 18, 0, 7); g.fill(); g.strokeStyle = '#ffffff'; g.lineWidth = 10; g.strokeRect(12, 12, w - 24, h - 24); });
box(S, flat('#ffffff', busPic), POLE.x - 0.22, 2.1, POLE.z + 0.04, 0.44, 0.44, 0.03, 0, { cast: false });
cyl(S, 0.17, 0.15, 0.6, '#3b4256', POLE.x + 0.5, 0, -1.05); // trash can
// arrival board
const BC = document.createElement('canvas'); BC.width = 512; BC.height = 160; const bg2 = BC.getContext('2d'); const boardTex = new THREE.CanvasTexture(BC); boardTex.colorSpace = THREE.SRGBColorSpace;
let boardMode = '';
const drawBoard = (mode, on) => { const key = mode + on; if (key === boardMode) return; boardMode = key; const g = bg2; g.fillStyle = '#14161c'; g.fillRect(0, 0, 512, 160);
  g.strokeStyle = '#5a6070'; g.lineWidth = 12; g.strokeRect(6, 6, 500, 148); g.textAlign = 'center'; g.textBaseline = 'middle';
  if (mode === 'late') { g.fillStyle = '#ffb347'; g.font = 'bold 50px sans-serif'; g.fillText('BUS 12', 256, 50); if (on) { g.fillStyle = '#ff6b5b'; g.font = 'bold 56px sans-serif'; g.fillText('DELAYED', 256, 112); } }
  else { g.fillStyle = '#ffb347'; g.font = 'bold 56px sans-serif'; g.fillText('–  –  –', 256, 82); }
  boardTex.needsUpdate = true; };
drawBoard('idle', true);
const BRD = new THREE.Group(); S.add(BRD); BRD.position.set(SH.x1 - 0.36, 1.78, SH.z1 + 0.06);
add(BRD, new THREE.BoxGeometry(0.62, 0.22, 0.05), mat('#3b4256'), 0, 0, 0);
box(S, mat('#5a6070'), SH.x1 - 0.06, 1.75, SH.z1 - 0.02, 0.05, 0.06, 0.07); // bracket from the post to the board
export const BOARD = add(BRD, new THREE.BoxGeometry(0.56, 0.175, 0.01), flat('#ffffff', boardTex), 0, 0, 0.035, { cast: false });
TEXTPROPS.push({ name: 'board', set: 'stop', obj: BOARD, shots: [7] });
// the city bus (side view, front toward -x)
export const BUS = new THREE.Group(); S.add(BUS); export const BUSZ = -3.4;
{ const body = mat('#f2c14e'), blue = mat('#2f6fb3'), dark = mat('#2a3348');
  box(BUS, body, -4.4, 0.28, -1.25, 8.8, 2.6, 2.5);
  box(BUS, blue, -4.42, 0.55, 1.25, 8.84, 0.32, 0.04, 0, { cast: false });
  for (let i = 0; i < 6; i++) box(BUS, dark, -3.2 + i * 1.25, 1.55, 1.25, 1.05, 0.95, 0.04, 0, { cast: false });
  box(BUS, dark, -4.44, 1.25, -1.0, 0.04, 1.35, 2.0, 0, { cast: false });
  box(BUS, mat('#3b4256'), -4.0, 0.5, 1.25, 1.0, 1.9, 0.045, 0, { cast: false });
  box(BUS, mat('#fff3b0'), -4.43, 0.55, 0.75, 0.03, 0.18, 0.3, 0, { cast: false }); box(BUS, mat('#fff3b0'), -4.43, 0.55, -1.05, 0.03, 0.18, 0.3, 0, { cast: false });
  for (const x of [-2.9, 2.6]) for (const z of [1.1, -1.1]) add(BUS, new THREE.CylinderGeometry(0.42, 0.42, 0.3, 20), mat('#22252b'), x, 0.3, z, { rx: Math.PI / 2 });
  for (const x of [-2.9, 2.6]) add(BUS, new THREE.CylinderGeometry(0.2, 0.2, 0.02, 16), mat('#c9ccd2'), x, 0.3, 1.27, { rx: Math.PI / 2 });
}
BUS.position.set(30, -0.12, BUSZ);
// two paper cups: plain instant oatmeal (orange band) and the high-protein one (blue band). Open top, oats inside.
const mkCup = (band) => { const g = new THREE.Group(); const H = 0.1;
  add(g, new THREE.CylinderGeometry(0.05, 0.037, H, 22, 1, true), mat('#fbf8f1', null, { side: THREE.DoubleSide }), 0, H / 2, 0);
  add(g, new THREE.CylinderGeometry(0.0505, 0.046, 0.032, 22, 1, true), mat(band, null, { side: THREE.DoubleSide }), 0, 0.058, 0);
  add(g, new THREE.CylinderGeometry(0.037, 0.037, 0.004, 20), mat('#e9e3d6'), 0, 0.002, 0);
  add(g, new THREE.TorusGeometry(0.05, 0.004, 6, 24), mat('#ffffff'), 0, H, 0, { rx: Math.PI / 2 });
  const oat = add(g, new THREE.CylinderGeometry(0.046, 0.046, 0.006, 20), mat('#d9b98a'), 0, 0.085, 0);
  for (let i = 0; i < 6; i++) add(oat, new THREE.SphereGeometry(0.006, 6, 4), mat('#c49a62'), 0.025 * Math.cos(i * 1.1), 0.004, 0.025 * Math.sin(i * 1.1));
  g.userData.oat = oat; scene.add(g); g.visible = false; return g; };
export const CUP = mkCup('#e8833a'), CUP2 = mkCup('#4f8fd6');

// ---------------- WORK DESK (x 40) ----------------
export const OX = 40;
const O = new THREE.Group(); O.position.set(OX, 0, 0); scene.add(O);
box(O, mat('#ffffff', P.wood('#c79a6a', '#7a5636', 'ofl')), -5, -0.1, -2.2, 10, 0.1, 7, 1.5, { cast: false });
box(O, mat('#ffffff', P.plaster('#cfe0d8', 'ofw')), -5, 0, -2.4, 10, 3.2, 0.2, 2.5, { cast: false });
box(O, mat('#3b4256'), -1.75, 1.15, -2.2, 1.3, 1.1, 0.05, 0, { cast: false });
box(O, mat('#a9d8f5'), -1.68, 1.22, -2.14, 1.16, 0.96, 0.03, 0, { cast: false });
box(O, mat('#e8f4fb'), -1.12, 1.22, -2.1, 0.04, 0.96, 0.02, 0, { cast: false });
const clockT = ctex('clk10', 256, 256, (g, w, h) => { g.fillStyle = '#ffffff'; g.beginPath(); g.arc(128, 128, 118, 0, 7); g.fill(); g.lineWidth = 14; g.strokeStyle = '#2a1630'; g.stroke();
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; g.lineWidth = i % 3 ? 5 : 10; g.beginPath(); g.moveTo(128 + Math.sin(a) * 92, 128 - Math.cos(a) * 92); g.lineTo(128 + Math.sin(a) * 104, 128 - Math.cos(a) * 104); g.stroke(); }
  g.lineCap = 'round'; g.lineWidth = 12; g.beginPath(); g.moveTo(128, 128); g.lineTo(128 + Math.sin(-Math.PI / 3) * 55, 128 - Math.cos(-Math.PI / 3) * 55); g.stroke();
  g.lineWidth = 8; g.beginPath(); g.moveTo(128, 128); g.lineTo(128, 42); g.stroke(); g.fillStyle = '#e8483f'; g.beginPath(); g.arc(128, 128, 10, 0, 7); g.fill(); });
export const CLK = { x: 0.2, y: 2.05, s: 0.28 };
box(O, mat('#2a1630'), CLK.x - 0.02, CLK.y - 0.02, -2.2, CLK.s + 0.04, CLK.s + 0.04, 0.04, 0, { cast: false });
const clockFace = box(O, flat('#ffffff', clockT), CLK.x, CLK.y, -2.15, CLK.s, CLK.s, 0.02, 0, { cast: false });
TEXTPROPS.push({ name: 'clock', set: 'desk', obj: clockFace });
export const DESK = { top: 1.0, z0: -0.85, z1: -0.3 };
box(O, mat('#ffffff', P.wood('#e9d3a5', '#9a7a4a', 'desk')), -0.75, 0.96, DESK.z0, 1.5, 0.04, DESK.z1 - DESK.z0);
for (const x of [-0.65, 0.6]) box(O, mat('#4a4f5c'), x, 0, -0.62, 0.05, 0.96, 0.08);
box(O, mat('#4a4f5c'), -0.65, 0.4, -0.62, 1.3, 0.04, 0.06);
box(O, mat('#2e323c'), -0.68, 1.12, -0.74, 0.5, 0.32, 0.04); cyl(O, 0.02, 0.02, 0.12, '#2e323c', -0.43, 1.0, -0.72); box(O, mat('#2e323c'), -0.53, 1.0, -0.78, 0.2, 0.012, 0.14);
cyl(O, 0.04, 0.04, 0.1, '#e8483f', 0.5, 1.0, -0.45); add(O, new THREE.TorusGeometry(0.03, 0.008, 6, 12), mat('#e8483f'), 0.545, 1.05, -0.45, { ry: Math.PI / 2 });
cyl(O, 0.2, 0.16, 0.36, '#c4673f', 1.6, 0, -1.6); for (let i = 0; i < 7; i++) sph(O, 0.18, i % 2 ? '#3f8f4f' : '#56a85e', 1.6 + 0.16 * Math.cos(i * 0.9), 0.55 + 0.12 * (i % 3), -1.6 + 0.16 * Math.sin(i * 0.9));
box(O, mat('#d9d4c7'), -2.6, 0, -2.15, 0.9, 1.6, 0.45);
for (let i = 0; i < 3; i++) box(O, mat('#bdb5a3'), -2.5, 0.25 + i * 0.5, -1.68, 0.7, 0.04, 0.03, 0, { cast: false });

export const SETS = {
  stop: { group: S, light: { dir: [0.55, 0.75, 0.55], tgt: [0, 0, -1.5], lit: [1.46, 1.38, 1.26], shade: [0.6, 0.64, 0.84], lift: [0.04, 0.035, 0.05], bg: '#a9d8f5', sat: 1.08, tint: '#ffffff' } },
  desk: { group: O, light: { dir: [-0.45, 0.85, 0.5], tgt: [0, 0, -1.0], lit: [1.4, 1.4, 1.42], shade: [0.55, 0.6, 0.82], lift: [0.03, 0.035, 0.06], bg: '#cfe0d8', sat: 1.06, tint: '#ffffff' } },
};
export function setWorld(st) {
  BUS.visible = st.bus != null; if (st.bus != null) BUS.position.set(st.bus, -0.12, BUSZ);
  drawBoard(st.board || 'idle', st.boardOn ?? true);
  for (const [c, k] of [[CUP, 'cup'], [CUP2, 'cup2']]) { const s = st[k]; c.visible = !!s; if (!s) continue;
    c.position.set(...s.p); c.rotation.set(s.rx || 0, s.ry || 0, s.rz || 0);
    const lv = s.level ?? 1; c.userData.oat.visible = lv > 0.02; c.userData.oat.position.y = 0.012 + 0.075 * lv; c.userData.oat.scale.setScalar(0.8 + 0.2 * lv); }
}
