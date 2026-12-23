// The Control Group — sets. School-gym science fair (x 0, new): wood floor, block walls, SCIENCE FAIR banner, bleachers,
// basketball hoop, Zoe's folding table with a tri-fold board ("WHY IS DAD STARVING BY 10 AM?") and two exhibit plates
// (EXHIBIT 1: one plain bagel, EXHIBIT 2: two mini bagels), a volcano booth and a solar-system booth.
// Office corner (x 200, reused from theres-more): vending machine with keypad, wall clock (10:02 or 12:00), desk + monitor,
// water cooler, plant, poster.
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import * as P from './paint.js';
import { ctex } from './paint.js';
const cyl = (g, r0, r1, h, c, x, y, z, o = {}) => add(g, new THREE.CylinderGeometry(r0, r1, h, 24), mat(c), x, y + h / 2, z, o);
const sph = (g, r, c, x, y, z) => add(g, new THREE.SphereGeometry(r, 16, 12), mat(c), x, y, z);
export const TEXTPROPS = []; // {name, set, obj} — text-bearing / wall-mounted props checked by checkFrame
const reg = (name, set, obj) => { TEXTPROPS.push({ name, set, obj }); return obj; };
const SANS = (px) => `bold ${px}px "Arial Black", Arial, sans-serif`;

// ---------------- SCIENCE FAIR (x 0) ----------------
const F = new THREE.Group(); scene.add(F);
export const TABLE = { x: 0, z: -1.6, w: 1.7, d: 0.7, h: 0.74 };      // Zoe's table (centre x, centre z, top height)
export const BOARD = { z: -1.88, y0: 0.745, h: 0.92, w: 0.92 };        // tri-fold centre panel (front face z)
export const RIB = [0.627, 0.95, -1.723];                                // ribbon pin point on the right wing (wing turned -0.55 rad)
export const PLATE1 = [-0.48, TABLE.h, -1.42], PLATE2 = [0.5, TABLE.h, -1.42];
box(F, mat('#ffffff', P.wood('#e0b07a', '#a8743f', 'gym')), -9, -0.1, -9, 18, 0.1, 14, 1.2, { cast: false });
// walls: painted cinder block
const block = ctex('cblock', 512, 512, (g, w, h) => { g.fillStyle = '#e8e1cf'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(120,105,85,0.55)'; g.lineWidth = 5;
  for (let r = 0; r < 8; r++) { g.beginPath(); g.moveTo(0, r * 64); g.lineTo(w, r * 64); g.stroke(); for (let c = 0; c < 4; c++) { const x = c * 128 + (r % 2) * 64; g.beginPath(); g.moveTo(x, r * 64); g.lineTo(x, r * 64 + 64); g.stroke(); } } });
const blockT = (k) => { const t = block.clone(); t.needsUpdate = true; t.repeat.set(k, 1.6); return t; };
box(F, mat('#ffffff', blockT(5)), -9, 0, -4.3, 18, 4.5, 0.2, 0, { cast: false });
box(F, mat('#2f6fb3'), -9, 0, -4.1, 18, 1.0, 0.04, 0, { cast: false });            // blue wainscot band (4 cm proud)
box(F, mat('#ffffff', blockT(4)), -6.2, 0, -4.3, 0.2, 4.5, 12, 0, { cast: false });
box(F, mat('#ffffff', blockT(4)), 6, 0, -4.3, 0.2, 4.5, 12, 0, { cast: false });
// front wall (behind the usual cameras): plain block, double gym doors with push bars, no text
box(F, mat('#ffffff', blockT(5)), -9, 0, 5.0, 18, 4.5, 0.2, 0, { cast: false });
box(F, mat('#2f6fb3'), -9, 0, 4.96, 18, 1.0, 0.04, 0, { cast: false });
for (const x of [-1.2, -0.25]) { box(F, mat('#8a9bb0'), x, 0, 4.9, 0.92, 2.2, 0.1, 0, { cast: false }); box(F, mat('#b8c2cc'), x + 0.18, 0.55, 4.94, 0.18, 0.9, 0.01, 0, { cast: false }); box(F, mat('#3b3f52'), x + 0.1, 1.0, 4.86, 0.72, 0.05, 0.04, 0, { cast: false }); }
// banner
const banT = ctex('sfban', 1024, 256, (g, w, h) => { g.fillStyle = '#d64545'; g.fillRect(0, 0, w, h); g.fillStyle = '#ffd84a'; g.fillRect(0, 0, w, 22); g.fillRect(0, h - 22, w, 22);
  g.fillStyle = '#ffffff'; g.font = SANS(120); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('SCIENCE FAIR', w / 2, h / 2 + 6);
  g.fillStyle = '#ffd84a'; for (const x of [70, w - 70]) { g.beginPath(); for (let k = 0; k < 10; k++) { const a = k / 10 * Math.PI * 2 - Math.PI / 2, r = k % 2 ? 22 : 50; g.lineTo(x + r * Math.cos(a), h / 2 + r * Math.sin(a)); } g.fill(); } });
reg('banner', 'fair', box(F, flat('#ffffff', banT), -1.5, 2.85, -4.04, 3.0, 0.75, 0.05, 0, { cast: false }));
// basketball hoop (right, high)
box(F, mat('#ffffff'), 2.6, 2.9, -4.05, 1.1, 0.75, 0.05, 0, { cast: false });
box(F, mat('#d64545'), 2.95, 3.0, -4.0, 0.4, 0.3, 0.03, 0, { cast: false });
box(F, mat('#ffffff'), 3.0, 3.04, -3.97, 0.3, 0.22, 0.03, 0, { cast: false });
add(F, new THREE.TorusGeometry(0.22, 0.02, 8, 24), mat('#ea580c'), 3.15, 3.0, -3.7, { rx: Math.PI / 2 });
// bleachers (left back corner)
for (let i = 0; i < 5; i++) { const y0 = i ? 0.3 + (i - 1) * 0.35 : 0, y1 = 0.3 + i * 0.35; box(F, mat(i % 2 ? '#b97c4e' : '#c98a5a'), -6.0, y0, -4.1, 1.6, y1 - y0, (5 - i) * 0.3); }
// ceiling lights
for (const x of [-3, 0, 3]) for (const z of [-2.5, 0.5]) box(F, flat('#fffbe8'), x - 0.5, 4.45, z, 1.0, 0.05, 0.3, 0, { cast: false });
// folding table + cloth
function table(g, cx, cz, w, d, h, cloth) {
  box(g, mat(cloth), cx - w / 2, h - 0.03, cz - d / 2, w, 0.03, d);
  box(g, mat(cloth), cx - w / 2, h - 0.3, cz + d / 2, w, 0.3, 0.03); // front drape (1 cm proud of the top edge)
  for (const [x, z] of [[cx - w / 2 + 0.06, cz - d / 2 + 0.06], [cx + w / 2 - 0.09, cz - d / 2 + 0.06], [cx - w / 2 + 0.06, cz + d / 2 - 0.09], [cx + w / 2 - 0.09, cz + d / 2 - 0.09]]) box(g, mat('#6b7280'), x, 0, z, 0.03, h - 0.03, 0.03);
}
// tri-fold board: centre panel + two wings angled toward the viewer
function trifold(g, cx, z, y0, wC, h, texC, texL, texR, name = 'board') {
  const wW = wC / 2;
  reg(name + ':centre', 'fair', add(g, new THREE.BoxGeometry(wC, h, 0.02), [mat('#f4f1ea'), mat('#f4f1ea'), mat('#f4f1ea'), mat('#f4f1ea'), flat('#ffffff', texC), mat('#f4f1ea')], cx, y0 + h / 2, z - 0.01));
  const wing = (side, tex) => { const a = side * 0.55; const px = cx + side * wC / 2, gr = new THREE.Group(); gr.position.set(px, y0 + h / 2, z - 0.01); gr.rotation.y = -a; g.add(gr);
    reg(name + (side < 0 ? ':left' : ':right'), 'fair', add(gr, new THREE.BoxGeometry(wW, h, 0.02), [mat('#f4f1ea'), mat('#f4f1ea'), mat('#f4f1ea'), mat('#f4f1ea'), flat('#ffffff', tex), mat('#f4f1ea')], side * wW / 2, 0, 0)); };
  wing(-1, texL); wing(1, texR);
}
const boardC = ctex('zoeC', 512, 512, (g, w, h) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); g.fillStyle = '#4f8fd6'; g.fillRect(0, 0, w, 150);
  g.fillStyle = '#ffffff'; g.font = SANS(50); g.textAlign = 'center'; g.fillText('WHY IS DAD', w / 2, 62); g.fillText('STARVING BY 10 AM?', w / 2, 122);
  // bar chart: bagel vs mini bagels, fiber grams
  g.strokeStyle = '#2a1630'; g.lineWidth = 6; g.beginPath(); g.moveTo(90, 220); g.lineTo(90, 440); g.lineTo(440, 440); g.stroke();
  g.fillStyle = '#e8483f'; g.fillRect(140, 400, 100, 40); g.fillStyle = '#56a85e'; g.fillRect(300, 260, 100, 180);
  g.fillStyle = '#2a1630'; g.font = SANS(34); g.fillText('2g', 190, 390); g.fillText('9g', 350, 250); g.font = SANS(30); g.fillText('FIBER', 265, 492);
  g.fillStyle = '#f2c14e'; g.beginPath(); g.arc(70, 190, 26, 0, 7); g.fill(); });
const boardL = ctex('zoeL', 256, 512, (g, w, h) => { g.fillStyle = '#fff6d8'; g.fillRect(0, 0, w, h); g.fillStyle = '#e8483f'; g.font = SANS(40); g.textAlign = 'center'; g.fillText('DAY 1', w / 2, 70);
  g.fillStyle = '#d9a05a'; g.beginPath(); g.ellipse(w / 2, 170, 70, 54, 0, 0, 7); g.fill(); g.fillStyle = '#fff6d8'; g.beginPath(); g.ellipse(w / 2, 170, 20, 14, 0, 0, 7); g.fill();
  g.fillStyle = '#2a1630'; g.font = SANS(30); g.fillText('HUNGRY', w / 2, 300); g.fillText('AT 10:02', w / 2, 340); g.fillStyle = '#c9ced6'; for (let i = 0; i < 4; i++) g.fillRect(40, 380 + i * 28, w - 80, 10); });
const boardR = ctex('zoeR', 256, 512, (g, w, h) => { g.fillStyle = '#e4f4e6'; g.fillRect(0, 0, w, h); g.fillStyle = '#2a9d8f'; g.font = SANS(40); g.textAlign = 'center'; g.fillText('DAY 2', w / 2, 70);
  for (const dx of [-45, 45]) { g.fillStyle = '#b88a4a'; g.beginPath(); g.ellipse(w / 2 + dx, 170, 40, 32, 0, 0, 7); g.fill(); g.fillStyle = '#e4f4e6'; g.beginPath(); g.ellipse(w / 2 + dx, 170, 11, 8, 0, 0, 7); g.fill(); }
  g.fillStyle = '#2a1630'; g.font = SANS(30); g.fillText('FULL TIL', w / 2, 300); g.fillText('LUNCH', w / 2, 340); g.fillStyle = '#c9ced6'; for (let i = 0; i < 4; i++) g.fillRect(40, 380 + i * 28, w - 80, 10); });
table(F, TABLE.x, TABLE.z, TABLE.w, TABLE.d, TABLE.h, '#4f8fd6');
trifold(F, TABLE.x, BOARD.z, BOARD.y0, BOARD.w, BOARD.h, boardC, boardL, boardR);
// exhibit plates + tent cards
const tent = (key, txt, col) => ctex(key, 256, 96, (g, w, h) => { g.fillStyle = col; g.fillRect(0, 0, w, h); g.fillStyle = '#ffffff'; g.font = SANS(40); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, w / 2, h / 2 + 2); });
function plate(p, n, key, txt, col) {
  cyl(F, 0.15, 0.13, 0.02, '#ffffff', p[0], p[1], p[2]);
  const bag = (x, z, r) => { add(F, new THREE.TorusGeometry(r, r * 0.55, 12, 24), mat(n === 1 ? '#d9a05a' : '#b88a4a'), x, p[1] + 0.02 + r * 0.5, z, { rx: Math.PI / 2 });
    if (n === 2) for (let k = 0; k < 7; k++) { const a = k * 0.9; sph(F, 0.006, k % 2 ? '#f4f1ea' : '#2a1630', x + r * Math.cos(a), p[1] + 0.02 + r * 1.02, z + r * Math.sin(a)); } };
  if (n === 1) bag(p[0], p[2], 0.065); else { bag(p[0] - 0.06, p[2], 0.042); bag(p[0] + 0.06, p[2] + 0.01, 0.042); }
  const tg = new THREE.Group(); tg.position.set(p[0], p[1], p[2] + 0.2); F.add(tg);
  reg('tag:' + key, 'fair', add(tg, new THREE.BoxGeometry(0.22, 0.08, 0.005), [mat(col), mat(col), mat(col), mat(col), flat('#ffffff', tent(key, txt, col)), mat(col)], 0, 0.04, 0, { rx: -0.35 }));
}
plate(PLATE1, 1, 'ex1', 'EXHIBIT 1', '#e8483f');
plate(PLATE2, 2, 'ex2', 'EXHIBIT 2', '#2a9d8f');
// neighbour booths
const genericBoard = (key, title, col) => ctex(key, 512, 512, (g, w, h) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); g.fillStyle = col; g.fillRect(0, 0, w, 120);
  g.fillStyle = '#ffffff'; g.font = SANS(56); g.textAlign = 'center'; g.fillText(title, w / 2, 82); g.fillStyle = '#c9ced6'; for (let i = 0; i < 6; i++) g.fillRect(60, 180 + i * 48, w - 120 - (i % 2) * 80, 16); });
const plainWing = (key, col) => ctex(key, 256, 512, (g, w, h) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); g.fillStyle = col; g.fillRect(30, 40, w - 60, 140); g.fillStyle = '#c9ced6'; for (let i = 0; i < 5; i++) g.fillRect(30, 230 + i * 44, w - 60, 14); });
table(F, 3.4, -2.2, 1.5, 0.7, 0.74, '#f2c14e');
trifold(F, 3.4, -2.48, 0.745, 0.84, 0.84, genericBoard('solB', 'SOLAR SYSTEM', '#7b5cd6'), plainWing('solL', '#4f8fd6'), plainWing('solR', '#7b5cd6'), 'solar');
cyl(F, 0.008, 0.008, 0.3, '#6b7280', 3.4, 0.74, -2.05); sph(F, 0.09, '#f2c14e', 3.4, 1.1, -2.05);
for (const [dx, r, c] of [[-0.25, 0.035, '#4f8fd6'], [0.22, 0.045, '#e8483f'], [0.42, 0.06, '#d9a05a']]) { cyl(F, 0.005, 0.005, 0.22, '#6b7280', 3.4 + dx, 0.74, -2.05); sph(F, r, c, 3.4 + dx, 0.96 + r, -2.05); }
// ribbon (pinned during the payoff)
export const ribbon = new THREE.Group(); F.add(ribbon); ribbon.rotation.y = -0.55;
cyl(ribbon, 0.07, 0.07, 0.015, '#2f6fb3', 0, -0.0075, 0, { rx: Math.PI / 2 });
cyl(ribbon, 0.045, 0.045, 0.018, '#ffd84a', 0, -0.009, 0.006, { rx: Math.PI / 2 });
for (const s of [-1, 1]) add(ribbon, new THREE.BoxGeometry(0.04, 0.13, 0.008), mat('#2f6fb3'), s * 0.03, -0.11, -0.004, { rz: s * 0.18 });
const LF = { dir: [-0.25, 0.9, 0.55], tgt: [0, 0, -1.6], lit: [1.42, 1.36, 1.26], shade: [0.7, 0.68, 0.82], lift: [0.04, 0.04, 0.06], bg: '#e8e1cf', sat: 1.08, tint: '#ffffff' };

// ---------------- OFFICE (x 200) ----------------
export const VEND = { x: 0.9, z: -1.9 }; // machine front face at z -1.5, x 0.4..1.4; keypad buttons x 1.17..1.27, y 1.18..1.30, z -1.45
const O = new THREE.Group(); O.position.set(200, 0, 0); scene.add(O);
box(O, mat('#ffffff', P.carpet('#8a9bb0')), -5, -0.1, -2.6, 10, 0.1, 9, 1.5, { cast: false });
box(O, mat('#ffffff', P.plaster('#e9e2d0', 'off')), -5, 0, -2.6, 10, 3.0, 0.2, 2.5, { cast: false });
box(O, mat('#ffffff', P.plaster('#ddd4bf', 'off2')), -5.2, 0, -2.6, 0.2, 3.0, 9, 2.5, { cast: false });
box(O, mat('#ffffff', P.plaster('#ddd4bf', 'off3')), 5, 0, -2.6, 0.2, 3.0, 9, 2.5, { cast: false });
box(O, mat('#f6f3ec'), -5, 3.0, -2.6, 10, 0.1, 9, 0, { cast: false });
box(O, mat('#d64545'), VEND.x - 0.5, 0, VEND.z - 0.4, 1.0, 1.95, 0.8);
const snacks = ctex('vendglass', 256, 384, (g, w, h) => { g.fillStyle = '#26324a'; g.fillRect(0, 0, w, h); for (let r = 0; r < 5; r++) { g.fillStyle = '#c9ced6'; g.fillRect(0, 60 + r * 70, w, 6); for (let i = 0; i < 5; i++) { g.fillStyle = ['#f2c14e', '#e8483f', '#4f8fd6', '#56a85e', '#f06ea9', '#7a3b1f'][(i + r * 2) % 6]; g.fillRect(12 + i * 48, 16 + r * 70, 36, 44); g.fillStyle = 'rgba(255,255,255,0.5)'; g.fillRect(16 + i * 48, 22 + r * 70, 10, 6); } } g.fillStyle = 'rgba(255,255,255,0.14)'; g.beginPath(); g.moveTo(30, 0); g.lineTo(90, 0); g.lineTo(10, h); g.lineTo(-50, h); g.fill(); });
reg('vendglass', 'office', add(O, new THREE.PlaneGeometry(0.66, 1.3), flat('#ffffff', snacks), VEND.x - 0.12, 1.15, VEND.z + 0.43, { cast: false }));
box(O, mat('#3b3f52'), VEND.x + 0.24, 0.9, VEND.z + 0.4, 0.2, 0.7, 0.05);
const keys = [];
for (let i = 0; i < 9; i++) keys.push(box(O, mat('#e9edf1'), VEND.x + 0.27 + (i % 3) * 0.05, 1.3 - Math.floor(i / 3) * 0.06, VEND.z + 0.45, 0.035, 0.035, 0.02, 0, { cast: false }));
box(O, mat('#1d2230'), VEND.x - 0.42, 0.18, VEND.z + 0.4, 0.6, 0.22, 0.05);
export const clk10 = reg('clock10', 'office', add(O, new THREE.CylinderGeometry(0.28, 0.28, 0.05, 28), mat('#ffffff', P.clockFace(10, 2)), -1.0, 2.2, -2.36, { rx: Math.PI / 2, cast: false }));
export const clk12 = reg('clock12', 'office', add(O, new THREE.CylinderGeometry(0.28, 0.28, 0.05, 28), mat('#ffffff', P.clockFace(12, 0)), -1.0, 2.2, -2.36, { rx: Math.PI / 2, cast: false }));
box(O, mat('#ffffff', P.wood('#c98a5a', '#6a4528', 'odesk')), -3.4, 0.72, -2.3, 1.8, 0.05, 0.8);
for (const [x, z] of [[-3.35, -2.25], [-1.7, -2.25], [-3.35, -1.6], [-1.7, -1.6]]) box(O, mat('#6a4528'), x, 0, z, 0.05, 0.72, 0.05);
box(O, mat('#2b2e36'), -2.8, 0.77, -2.2, 0.6, 0.4, 0.04); box(O, flat('#ffffff', P.monitorScreen()), -2.77, 0.8, -2.13, 0.54, 0.34, 0.01, 0, { cast: false });
cyl(O, 0.18, 0.18, 1.0, '#e9edf1', -0.2, 0, -2.2); cyl(O, 0.16, 0.16, 0.45, '#8fd0f2', -0.2, 1.0, -2.2);
cyl(O, 0.2, 0.16, 0.38, '#c4673f', 2.4, 0, -2.1); for (let i = 0; i < 7; i++) sph(O, 0.2, i % 2 ? '#3f8f4f' : '#56a85e', 2.4 + 0.17 * Math.cos(i * 0.9), 0.6 + 0.12 * (i % 3), -2.1 + 0.17 * Math.sin(i * 0.9));
const LO = { dir: [-0.3, 0.9, 0.5], tgt: [0, 0, -1.5], lit: [1.4, 1.38, 1.32], shade: [0.66, 0.68, 0.84], lift: [0.04, 0.04, 0.06], bg: '#e9e2d0', sat: 1.04, tint: '#ffffff' };

export const SETS = { fair: { group: F, light: LF }, office: { group: O, light: LO } };
export function setWorld(st, f) {
  clk10.visible = !st.noon; clk12.visible = !!st.noon;
  ribbon.visible = !!st.ribbon; if (st.ribbon) ribbon.position.set(...st.ribbon);
  keys.forEach((k, i) => { k.position.z = VEND.z + 0.46 - (st.press === i ? 0.008 : 0); });
}
