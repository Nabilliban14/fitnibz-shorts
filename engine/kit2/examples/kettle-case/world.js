// The Case of the Tired Client — private eye's office at night (new set, x 0). Back wall z -2.6 with a window (rain streaks,
// city night view, venetian blinds 4 cm proud), blind-stripe light bands painted on the wall, side wall x -2.4 with the door
// (opens inward), desk (top 0.76 m, x -0.8..0.8, z -1.4..-0.6) with a green banker's lamp (switchable), case-file folder, phone
// cradle; coat rack, filing cabinet, a ceiling fan. Movable props: granola bag (evidence), cereal box (the fee).
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import * as P from './paint.js';
import { ctex } from './paint.js';
export const TEXTPROPS = [];
const reg = (name, set, obj, opt = {}) => { TEXTPROPS.push({ name, set, obj, ...opt }); return obj; };
const G = new THREE.Group(); scene.add(G);
const cyl = (g, r0, r1, h, c, x, y, z, o = {}) => add(g, new THREE.CylinderGeometry(r0, r1, h, 20), mat(c), x, y + h / 2, z, o);
const sph = (g, r, c, x, y, z) => add(g, new THREE.SphereGeometry(r, 14, 10), mat(c), x, y, z);
box(G, mat('#ffffff', P.wood('#6b4a35', '#3b281c', 'pifloor')), -2.4, -0.1, -2.6, 6, 0.1, 9, 1.0, { cast: false });
const wallT = ctex('piwall', 512, 512, (g, w, h) => { g.fillStyle = '#4a5a6e'; g.fillRect(0, 0, w, h); for (let i = 0; i < 9; i++) { g.fillStyle = 'rgba(255,240,200,0.10)'; g.save(); g.translate(w * 0.55, 0); g.rotate(0.35); g.fillRect(-60, 40 + i * 36, 260, 14); g.restore(); } });
box(G, mat('#ffffff', wallT), -2.4, 0, -2.6, 6, 3.0, 0.2, 0, { cast: false });
box(G, mat('#ffffff', P.plaster('#405064', 'piw2')), -2.6, 0, -2.6, 0.2, 3.0, 9, 2.5, { cast: false });
box(G, mat('#ffffff', P.plaster('#405064', 'piw3')), 3.4, 0, -2.6, 0.2, 3.0, 9, 2.5, { cast: false });
box(G, mat('#2a3340'), -2.4, 3.0, -2.6, 6, 0.1, 9, 0, { cast: false });
// window with rain + blinds
const night = ctex('pinight', 256, 256, (g, w, h) => { g.fillStyle = '#16213a'; g.fillRect(0, 0, w, h); for (let i = 0; i < 9; i++) { g.fillStyle = '#26324e'; g.fillRect(i * 30, 120 - (i * 37) % 60, 24, 140); for (let k = 0; k < 6; k++) { g.fillStyle = (i + k) % 3 ? '#f2c14e' : '#2f3f5f'; g.fillRect(i * 30 + 4, 130 - (i * 37) % 60 + k * 20, 6, 8); } } });
box(G, mat('#2b2e36'), 0.55, 1.05, -2.37, 1.5, 1.4, 0.04, 0, { cast: false });
const win = add(G, new THREE.PlaneGeometry(1.36, 1.26), flat('#ffffff', night), 1.3, 1.75, -2.3, { cast: false });
const rainT = ctex('pirain', 256, 256, (g, w, h) => { g.clearRect(0, 0, w, h); g.strokeStyle = 'rgba(200,220,255,0.55)'; g.lineWidth = 2; for (let i = 0; i < 60; i++) { const x = (i * 53) % w, y = (i * 97) % h; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 4, y + 22); g.stroke(); } });
rainT.wrapS = rainT.wrapT = THREE.RepeatWrapping; const rainM = flat('#ffffff', rainT); rainM.transparent = true;
add(G, new THREE.PlaneGeometry(1.36, 1.26), rainM, 1.3, 1.75, -2.27, { cast: false, recv: false });
for (let i = 0; i < 9; i++) box(G, mat('#c9b68a'), 0.62, 1.15 + i * 0.14, -2.24, 1.36, 0.05, 0.02, 0, { cast: false });
// door (left wall, opens inward), with a frosted pane
export const DOOR = { z: -0.4 };
box(G, mat('#3b281c'), -2.39, 0, DOOR.z - 0.6, 0.06, 2.2, 0.08); box(G, mat('#3b281c'), -2.39, 0, DOOR.z + 0.52, 0.06, 2.2, 0.08); box(G, mat('#3b281c'), -2.39, 2.12, DOOR.z - 0.6, 0.06, 0.1, 1.2);
box(G, flat('#101418'), -2.37, 0, DOOR.z - 0.52, 0.02, 2.1, 1.04, 0, { cast: false }); // dark hallway behind the doorway
const door = new THREE.Group(); G.add(door); door.position.set(-2.33, 0, DOOR.z - 0.52);
box(door, mat('#6b4a35'), 0, 0, 0, 0.05, 2.1, 1.04); box(door, flat('#c9d6e3'), 0.03, 1.2, 0.15, 0.03, 0.7, 0.74, 0, { cast: false });
// desk + lamp + folder
export const TOP = 0.79;
box(G, mat('#ffffff', P.wood('#7a4a2f', '#3b281c', 'pidesk')), -0.8, 0.74, -1.4, 1.6, 0.05, 0.8);
box(G, mat('#5a3a26'), -0.78, 0, -1.38, 0.4, 0.74, 0.76); box(G, mat('#5a3a26'), 0.38, 0, -1.38, 0.4, 0.74, 0.76);
for (let i = 0; i < 3; i++) box(G, mat('#c9a36a'), -0.65, 0.15 + i * 0.2, -0.61, 0.14, 0.03, 0.02, 0, { cast: false });
cyl(G, 0.09, 0.1, 0.03, '#b08a3a', 0.55, TOP, -1.2); cyl(G, 0.012, 0.012, 0.33, '#b08a3a', 0.55, TOP, -1.2);
const shade = add(G, new THREE.CylinderGeometry(0.06, 0.13, 0.12, 20, 1, true), mat('#2f7a45', null, { side: THREE.DoubleSide }), 0.55, TOP + 0.38, -1.18, { rx: 0.25 });
const bulb = sph(G, 0.04, '#fff3b0', 0.55, TOP + 0.33, -1.17); bulb.material = flat('#fff3b0');
export const FOLDER = [0.12, TOP, -1.12];
box(G, mat('#d9b46a'), FOLDER[0] - 0.17, TOP, FOLDER[2] - 0.12, 0.34, 0.025, 0.24, 0, { cast: false });
const name = ctex('piname', 256, 64, (g, w, h) => { g.fillStyle = '#2a1d14'; g.fillRect(0, 0, w, h); g.fillStyle = '#e9c46a'; g.font = 'bold 34px serif'; g.textAlign = 'center'; g.fillText('J. LANE · P.I.', w / 2, 44); });
(add(G, new THREE.BoxGeometry(0.34, 0.085, 0.05), mat('#2a1d14'), 0.5, TOP + 0.043, -0.95));
// coat rack, filing cabinet, fan, chair behind the desk
cyl(G, 0.025, 0.025, 1.8, '#3b281c', 2.6, 0, -1.9); cyl(G, 0.22, 0.25, 0.04, '#3b281c', 2.6, 0, -1.9); add(G, new THREE.ConeGeometry(0.28, 1.1, 12), mat('#8a7a5a'), 2.6, 1.3, -1.86);
box(G, mat('#6e7a88'), 1.95, 0, -2.4, 0.55, 1.3, 0.6); for (let i = 0; i < 3; i++) box(G, mat('#c9ced6'), 2.12, 0.3 + i * 0.4, -1.79, 0.2, 0.04, 0.03, 0, { cast: false });
const fan = new THREE.Group(); G.add(fan); fan.position.set(0, 2.85, -1.0); add(fan, new THREE.CylinderGeometry(0.06, 0.06, 0.12, 12), mat('#3b281c'), 0, 0, 0);
for (let i = 0; i < 4; i++) add(fan, new THREE.BoxGeometry(0.7, 0.015, 0.12), mat('#5a3a26'), 0.4 * Math.cos(i * Math.PI / 2), -0.05, 0.4 * Math.sin(i * Math.PI / 2), { ry: -i * Math.PI / 2 });
box(G, mat('#3b281c'), 0.05, 0, -2.25, 0.5, 1.05, 0.08); // chair back (empty: she stands)
// movable props: the client's kettle-chip bag (evidence) and her receipt
const bagT = ctex('kettlebag', 192, 256, (g, w, h) => { g.fillStyle = '#f2ead2'; g.fillRect(0, 0, w, h); g.fillStyle = '#2f6b3f'; g.fillRect(0, 0, w, 64); g.fillStyle = '#c98a2c'; g.beginPath(); g.ellipse(w / 2, 170, 70, 46, 0, 0, 7); g.fill(); g.fillStyle = '#e9c46a'; for (const [x, y] of [[70, 160], [110, 176], [96, 150], [128, 160]]) { g.beginPath(); g.ellipse(x, y, 20, 13, 0.4, 0, 7); g.fill(); }
  g.fillStyle = '#ffffff'; g.font = 'bold 34px serif'; g.textAlign = 'center'; g.fillText('KETTLE', w / 2, 44); g.fillStyle = '#2f6b3f'; g.font = 'bold 26px sans-serif'; g.fillText('ALL NATURAL', w / 2, 104); g.fillText('KETTLE COOKED', w / 2, 236); });
const bag = new THREE.Group(); G.add(bag);
reg('chip bag', 'office', add(bag, new THREE.BoxGeometry(0.18, 0.25, 0.06), [mat('#e9dcc0'), mat('#e9dcc0'), mat('#c9b68a'), mat('#e9dcc0'), flat('#ffffff', bagT), mat('#e9dcc0')], 0, 0.125, 0), { noCover: true });
const rcT = ctex('receipt', 160, 288, (g, w, h) => { g.fillStyle = '#fbf8ef'; g.fillRect(0, 0, w, h); g.fillStyle = '#2a2a2a'; g.textAlign = 'center'; g.font = 'bold 24px monospace'; g.fillText('RECEIPT', w / 2, 40);
  g.font = 'bold 19px monospace'; g.textAlign = 'left'; g.fillText('KETTLE CHIPS', 12, 104); g.fillText('x1', 12, 132); g.textAlign = 'right'; g.fillText('$4.29', w - 12, 132);
  g.strokeStyle = '#999'; g.setLineDash([6, 5]); g.beginPath(); g.moveTo(10, 160); g.lineTo(w - 10, 160); g.stroke(); g.setLineDash([]); g.textAlign = 'center'; g.font = 'bold 20px monospace'; g.fillText('PAID: CASH', w / 2, 200); g.font = '16px monospace'; g.fillText('THANK YOU', w / 2, 250); });
export const RCPT = { w: 0.1, h: 0.18 };
const receipt = reg('receipt', 'office', add(G, new THREE.BoxGeometry(RCPT.w, RCPT.h, 0.003), [mat('#fbf8ef'), mat('#fbf8ef'), mat('#fbf8ef'), mat('#fbf8ef'), flat('#ffffff', rcT), mat('#fbf8ef')], 0, 0, 0, { cast: false }), { noCover: true });
const L = { dir: [0.5, 0.8, 0.45], tgt: [0, 0, -1], lit: [1.2, 1.08, 0.9], shade: [0.34, 0.4, 0.62], lift: [0.02, 0.03, 0.07], bg: '#16213a', sat: 0.72, tint: '#ffffff' };
export const SETS = { office: { group: G, light: L } };
export function setWorld(st, f) {
  door.rotation.y = (st.door || 0) * 1.3;
  rainT.offset.y = f * 0.03;
  fan.rotation.y = f * 0.05;
  bulb.visible = st.lamp !== false;
  bag.visible = !!st.bag; if (st.bag) { bag.position.set(...st.bag); bag.rotation.set(0, st.bagRy || 0, st.bagRz || 0); }
  receipt.visible = !!st.rcpt; if (st.rcpt) { receipt.position.set(...st.rcpt.p); receipt.rotation.set(0, st.rcpt.ry || 0, st.rcpt.rz || 0); }
}
