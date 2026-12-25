// Engine One to the Stomach Gate (Dec 26, acid reflux) — sets.
// (A) Gabe's game room at night (group R at x 0, new): back wall z -3.0, left wall x -2.4; recliner facing the camera (seat front edge
//     z -1.2, seat top 0.47) with a hinged back (tilts back) and a hinged footrest (flips up); side table at the right (top 0.62)
//     with the hot chili chips bag + phone (later the pretzel bag); floor lamp, wall clock 11:00, TV on a console at the left
//     turned toward the chair (blue glow), game shelf, rug.
// (B) Inside the chest (group C at x 100, adapted from gut-strike's pink tunnel): esophagus tunnel running away from the camera,
//     round STOMACH GATE valve door at the far end (floor level), cartoon flames rising out of it, fire engine ENGINE 1 at the left,
//     hose reel → nozzle, water droplets arcing onto the flames, ALL CLEAR / ALERT light box on the tunnel wall.
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import * as P from './paint.js';
import { ctex } from './paint.js';

export const TEXTPROPS = [];
const reg = (name, set, obj, opt = {}) => { TEXTPROPS.push({ name, set, obj, ...opt }); return obj; };
const cyl = (g, r0, r1, h, c, x, y, z, o = {}, seg = 24) => add(g, new THREE.CylinderGeometry(r0, r1, h, seg), typeof c === 'string' ? mat(c) : c, x, y + h / 2, z, o);
const sph = (g, r, c, x, y, z, o = {}) => add(g, new THREE.SphereGeometry(r, 16, 12), typeof c === 'string' ? mat(c) : c, x, y, z, o);
const SANS = (px) => `bold ${px}px "Arial Black", Arial, sans-serif`;
const faceMats = (side, tex) => [mat(side), mat(side), mat(side), mat(side), flat('#ffffff', tex), mat(side)];
const INK = '#2a1630';

// =============== (A) GAME ROOM ===============
const R = new THREE.Group(); scene.add(R);
box(R, mat('#ffffff', P.wood('#8a6446', '#4a3020', 'gfloor')), -5, -0.1, -3.0, 10, 0.1, 8, 1.2, { cast: false });
box(R, mat('#ffffff', P.plaster('#4a5a86', 'gwall')), -5, 0, -3.2, 10, 3.0, 0.2, 2.5, { cast: false });
box(R, mat('#ffffff', P.plaster('#3f4e78', 'gwall2')), -2.6, 0, -3.0, 0.2, 3.0, 7, 2.5, { cast: false });
box(R, mat('#2e3654'), -2.4, 0, -3.0, 6, 0.1, 0.03, 0, { cast: false });                    // baseboard 3 cm proud
// rug
box(R, mat('#ffffff', P.carpet('#b5523b')), -1.2, 0, -2.3, 2.6, 0.008, 2.2, 1, { cast: false });
box(R, mat('#e9c46a'), -1.12, 0.009, -2.22, 2.44, 0.004, 0.06, 0, { cast: false });
// wall clock 11:00 (face 3 cm proud of the rim back)
export const CLOCK = { x: 0.05, y: 2.18, z: -2.97 };
add(R, new THREE.CylinderGeometry(0.2, 0.2, 0.05, 40), mat('#2a2230'), CLOCK.x, CLOCK.y, CLOCK.z + 0.025, { rx: Math.PI / 2 });
add(R, new THREE.CircleGeometry(0.175, 40), flat('#ffffff', P.clockFace(11, 0)), CLOCK.x, CLOCK.y, CLOCK.z + 0.08, { cast: false, recv: false });
// poster: a game controller (no text)
const ctrlT = ctex('ctrlPoster', 256, 340, (g, w, h) => { g.fillStyle = '#ffd84a'; g.fillRect(0, 0, w, h); g.fillStyle = '#e8483f'; g.fillRect(14, 14, w - 28, h - 28);
  g.fillStyle = '#2a1630'; g.beginPath(); g.ellipse(w / 2, h / 2, 92, 54, 0, 0, 7); g.fill(); g.fillStyle = '#ffffff'; g.fillRect(70, h / 2 - 8, 40, 16); g.fillRect(82, h / 2 - 20, 16, 40);
  for (const [dx, dy, c] of [[60, -14, '#4f8fd6'], [80, 6, '#56a85e'], [40, 6, '#ffd84a'], [60, 22, '#e8483f']]) { g.fillStyle = c; g.beginPath(); g.arc(w / 2 + dx - 20, h / 2 + dy - 4, 9, 0, 7); g.fill(); } });
box(R, mat('#2a2230'), -1.52, 1.32, -3.0, 0.62, 0.8, 0.03, 0, { cast: false });
add(R, new THREE.PlaneGeometry(0.56, 0.74), flat('#ffffff', ctrlT), -1.21, 1.72, -2.94, { cast: false, recv: false });
// game shelf on the right back wall with game boxes + console
box(R, mat('#ffffff', P.wood('#5a3b28', '#2e1c12', 'gshelf')), 1.0, 0, -2.95, 1.1, 1.05, 0.36, 0.6);
for (let i = 0; i < 8; i++) box(R, mat(['#e8483f', '#4f8fd6', '#56a85e', '#ffd84a', '#c39be0', '#f08a2c', '#ffffff', '#2a9d8f'][i]), 1.06 + i * 0.12, 1.05, -2.85, 0.09, 0.2 + 0.03 * (i % 3), 0.18);
box(R, mat('#1d1b22'), 1.2, 0.6, -2.58, 0.6, 0.012, 0.01, 0, { cast: false });
// floor lamp (behind the chair, left): warm shade
cyl(R, 0.16, 0.18, 0.03, '#2a2230', -0.85, 0, -2.25);
cyl(R, 0.018, 0.018, 1.45, '#2a2230', -0.85, 0.03, -2.25);
cyl(R, 0.16, 0.24, 0.3, flat('#ffd58a'), -0.85, 1.42, -2.25, { cast: false });
// TV console at the left, angled toward the chair; we see its side + the blue screen glow
const TV = new THREE.Group(); R.add(TV); TV.position.set(-1.55, 0, -0.75); TV.rotation.y = 0.95;
box(TV, mat('#3a2a22'), -0.55, 0, -0.2, 1.1, 0.45, 0.4);
box(TV, mat('#1d1b22'), -0.48, 0.47, -0.05, 0.96, 0.58, 0.06);
cyl(TV, 0.08, 0.1, 0.02, '#1d1b22', 0, 0.45, -0.02);
add(TV, new THREE.PlaneGeometry(0.9, 0.52), flat('#7fc8ff'), 0, 0.76, 0.02, { cast: false, recv: false });
box(TV, mat('#2b2e36'), 0.2, 0.45, -0.15, 0.22, 0.04, 0.16);           // console box
// ---- recliner ----
export const CH = { x: 0, zf: -1.2, seat: 0.47, zb: -1.62, armTop: 0.66 };
export const CHR = 0.32;   // the recliner is turned toward the camera side (right)
const CP = new THREE.Group(); R.add(CP); CP.position.set(0, 0, CH.zf); CP.rotation.y = CHR;
const CG = new THREE.Group(); CP.add(CG); CG.position.set(0, 0, -CH.zf); CP.updateMatrixWorld(true);
const leather = mat('#7a4a2e'), leatherD = mat('#5e3620');
box(CG, leatherD, -0.34, 0.06, CH.zb - 0.1, 0.68, 0.36, CH.zf - CH.zb + 0.08);          // base
box(CG, leather, -0.33, 0.36, CH.zb, 0.66, CH.seat - 0.36, CH.zf - CH.zb);               // seat cushion (top 0.47)
for (const sx of [-1, 1]) { const x0 = sx < 0 ? -0.49 : 0.33;
  box(CG, leather, x0, 0.06, CH.zb - 0.12, 0.16, CH.armTop - 0.1, CH.zf - CH.zb + 0.16);
  add(CG, new THREE.CylinderGeometry(0.085, 0.085, CH.zf - CH.zb + 0.16, 16), leather, x0 + 0.08, CH.armTop - 0.04, (CH.zb - 0.12 + CH.zf + 0.04) / 2, { rx: Math.PI / 2 }); }
export const BACK = new THREE.Group(); CG.add(BACK); BACK.position.set(0, 0.4, CH.zb);       // hinge at the back of the seat
box(BACK, leather, -0.33, 0, -0.18, 0.66, 0.82, 0.18);
add(BACK, new THREE.CapsuleGeometry(0.1, 0.5, 6, 12), leatherD, 0, 0.86, -0.06, { rz: Math.PI / 2 });
for (const y of [0.3, 0.56]) box(BACK, leatherD, -0.3, y, 0.0, 0.6, 0.025, 0.02, 0, { cast: false });
export const FOOT = new THREE.Group(); CG.add(FOOT);   // footrest panel (local: extends along +z from the hinge, top face at y 0) on a scissor bracket
box(FOOT, leather, -0.36, -0.07, 0, 0.72, 0.07, 0.46);
const SCIS = [-0.22, 0.22].map((x) => box(CG, mat('#2a2230'), x - 0.015, 0, -0.01, 0.03, 0.03, 0.3));
// ---- side table (right of the chair) ----
export const TB = { x0: 0.5, x1: 0.88, z0: -1.6, z1: -1.18, top: 0.62 };
box(R, mat('#ffffff', P.wood('#a87a52', '#5a3b22', 'stable')), TB.x0, TB.top - 0.04, TB.z0, TB.x1 - TB.x0, 0.04, TB.z1 - TB.z0);
for (const [x, z] of [[TB.x0 + 0.03, TB.z0 + 0.03], [TB.x1 - 0.06, TB.z0 + 0.03], [TB.x0 + 0.03, TB.z1 - 0.06], [TB.x1 - 0.06, TB.z1 - 0.06]]) box(R, mat('#5a3b22'), x, 0, z, 0.03, TB.top - 0.04, 0.03);
// chip bag (red, "HOT CHILI") — open top, stands on the table
const chipT = ctex('hotchili', 256, 320, (g, w, h) => { g.fillStyle = '#d6332b'; g.fillRect(0, 0, w, h); g.fillStyle = '#ffb000'; g.fillRect(0, h * 0.62, w, h * 0.1);
  g.fillStyle = '#ffffff'; g.font = SANS(54); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('HOT', w / 2, h * 0.26); g.fillText('CHILI', w / 2, h * 0.44);
  g.fillStyle = '#ffb000'; for (const [x, y, r] of [[70, 250, 26], [150, 262, 30], [200, 236, 22]]) { g.beginPath(); g.moveTo(x - r, y); g.quadraticCurveTo(x, y - r * 1.6, x + r, y); g.quadraticCurveTo(x, y + r * 0.8, x - r, y); g.fill(); } });
export const CHIPBAG = new THREE.Group(); R.add(CHIPBAG);
const cbag = add(CHIPBAG, new THREE.BoxGeometry(0.17, 0.22, 0.07), [mat('#b82a24'), mat('#b82a24'), mat('#d6332b'), mat('#d6332b'), flat('#ffffff', chipT), mat('#b82a24')], 0, 0.11, 0);
reg('chip bag', 'room', cbag);
box(CHIPBAG, mat('#e9b44c'), -0.07, 0.2, -0.02, 0.14, 0.03, 0.04);   // chips peeking out of the open top
// pretzel bag (blue/white, drawn — "PRETZEL ROUNDS")
const prT = ctex('pretzbag', 256, 320, (g, w, h) => { g.fillStyle = '#1f5fa8'; g.fillRect(0, 0, w, h); g.fillStyle = '#ffffff'; g.fillRect(0, h * 0.2, w, h * 0.34);
  g.fillStyle = '#1f5fa8'; g.font = SANS(40); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('PRETZEL', w / 2, h * 0.3); g.fillText('ROUNDS', w / 2, h * 0.44);
  for (const [x, y] of [[80, 240], [170, 250], [125, 285]]) { g.strokeStyle = '#c98a3a'; g.lineWidth = 12; g.beginPath(); g.arc(x, y, 24, 0, 7); g.stroke(); g.fillStyle = '#ffffff'; g.fillRect(x - 3, y - 30, 4, 4); } });
export const PRBAG = new THREE.Group(); R.add(PRBAG);
reg('pretzel bag', 'room', add(PRBAG, new THREE.BoxGeometry(0.17, 0.22, 0.07), [mat('#1a4f8f'), mat('#1a4f8f'), mat('#1f5fa8'), mat('#1f5fa8'), flat('#ffffff', prT), mat('#1a4f8f')], 0, 0.11, 0), { shots: [1, 2, 3, 4, 5, 6, 7, 8] });
// phone lying on the table
export const PHONE3 = new THREE.Group(); R.add(PHONE3);
box(PHONE3, mat('#16171c'), -0.04, 0, -0.075, 0.08, 0.012, 0.15);
box(PHONE3, flat('#2b3c6e'), -0.034, 0.012, -0.068, 0.068, 0.002, 0.136, 0, { cast: false });
// the pretzel round (hero prop, one model everywhere: in Gabe's hand, on the table, rolled by the chief)
export const PRETZ = new THREE.Group(); R.add(PRETZ);
export const PR_R = 0.032;
{ const pm = mat('#b8743a'), salt = mat('#ffffff');
  add(PRETZ, new THREE.TorusGeometry(PR_R - 0.007, 0.007, 10, 28), pm, 0, 0, 0);
  add(PRETZ, new THREE.CylinderGeometry(0.0035, 0.0035, 2 * (PR_R - 0.007), 8), pm, 0, 0, 0);
  add(PRETZ, new THREE.CylinderGeometry(0.0035, 0.0035, 2 * (PR_R - 0.007), 8), pm, 0, 0, 0, { rz: Math.PI / 2 });
  for (let i = 0; i < 7; i++) { const a = i * 0.9; add(PRETZ, new THREE.BoxGeometry(0.003, 0.003, 0.003), salt, (PR_R - 0.007) * Math.cos(a), (PR_R - 0.007) * Math.sin(a), 0.0068, { cast: false }); } }

const LR = { dir: [0.35, 0.85, 0.6], tgt: [0, 0, -1.3], lit: [1.16, 1.14, 1.3], shade: [0.46, 0.5, 0.78], lift: [0.03, 0.035, 0.08], bg: '#1b2238', sat: 1.04, tint: '#ffffff' };

// =============== (B) INSIDE THE CHEST ===============
const C = new THREE.Group(); C.position.set(100, 0, 0); scene.add(C);
const signTex = (key, text, bg, fg, w = 640, h = 160) => ctex(key, w, h, (g) => { g.fillStyle = bg; g.fillRect(0, 0, w, h); g.strokeStyle = INK; g.lineWidth = 14; g.strokeRect(7, 7, w - 14, h - 14);
  g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle'; let s = h * 0.62; g.font = SANS(s); while (g.measureText(text).width > w - 60) { s -= 3; g.font = SANS(s); } g.fillText(text, w / 2, h / 2 + 4); });
export const GATE = { y: 0.95, z: -5.0, r: 0.85 };
{
  const G = C;
  box(G, mat('#ffffff', P.plaster('#f2a7b6', 'chfloor')), -6, -0.1, -12, 12, 0.1, 18, 4, { cast: false });
  add(G, new THREE.CylinderGeometry(2.6, 2.6, 18, 40, 1, true), mat('#f5b3c2', null, { side: THREE.BackSide }), 0, 2.0, -3, { rx: Math.PI / 2, cast: false });
  for (let i = 0; i < 6; i++) add(G, new THREE.TorusGeometry(2.45, 0.16, 10, 48), mat('#ea93a8'), 0, 2.0, 2.5 - i * 1.6, { cast: false });
  // end wall with the stomach gate
  add(G, new THREE.CircleGeometry(2.7, 48), mat('#e88aa0'), 0, 2.0, GATE.z - 0.12, { cast: false });
  add(G, new THREE.TorusGeometry(GATE.r + 0.06, 0.12, 14, 48), mat('#c9ccd2'), 0, GATE.y, GATE.z);
  for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5; sph(G, 0.045, '#8f949e', (GATE.r + 0.06) * Math.cos(a), GATE.y + (GATE.r + 0.06) * Math.sin(a), GATE.z + 0.12); }
  add(G, new THREE.CircleGeometry(GATE.r, 40), mat('#9aa3ad'), 0, GATE.y, GATE.z - 0.04, { cast: false });
  add(G, new THREE.TorusGeometry(0.32, 0.035, 10, 32), mat('#d63a3a'), 0, GATE.y, GATE.z + 0.05);
  for (let i = 0; i < 3; i++) add(G, new THREE.BoxGeometry(0.66, 0.05, 0.04), mat('#d63a3a'), 0, GATE.y, GATE.z + 0.05, { rz: i * Math.PI / 3 });
  // sign above the gate (3 cm proud of its backing)
  box(G, mat('#2a1630'), -0.95, GATE.y + GATE.r + 0.3, GATE.z - 0.02, 1.9, 0.48, 0.04, 0, { cast: false });
  reg('gate sign', 'chest', add(G, new THREE.PlaneGeometry(1.8, 0.4), flat('#ffffff', signTex('gsign', 'STOMACH GATE', '#ffd84a', INK)), 0, GATE.y + GATE.r + 0.54, GATE.z + 0.05, { cast: false, recv: false }));
  // tunnel-wall folds + soft bumps so the floor isn't empty
  for (let i = 0; i < 12; i++) { const x = -1.9 + ((i * 0.83) % 3.8), z = 0.6 - ((i * 0.53) % 4.4), r = 0.06 + 0.04 * ((i * 3) % 4) / 3;
    if (Math.abs(x) < 0.9 && z < -3.0) continue; sph(G, r, ['#ffd3dc', '#f8c1cf', '#fde4ea', '#f6a8bb'][i % 4], x, r * 0.7, z); }
  for (const sx of [-1, 1]) for (let i = 0; i < 4; i++) add(G, new THREE.CapsuleGeometry(0.09, 0.4 + 0.15 * (i % 2), 6, 12), mat(i % 2 ? '#f08aa2' : '#f59fb2'), sx * (1.95 - 0.05 * i), 0.4, -0.6 - i * 1.15);
}
// status light box on the left tunnel wall: ALERT (red) / ALL CLEAR (green)
const LBOX = new THREE.Group(); C.add(LBOX); LBOX.position.set(-1.3, 2.85, -3.0);
box(LBOX, mat('#2a2230'), -0.5, -0.15, -0.06, 1.0, 0.3, 0.06);
export const L_ALERT = reg('alert light', 'chest', add(LBOX, new THREE.PlaneGeometry(0.92, 0.22), flat('#ffffff', signTex('lalert', 'ALERT', '#e8483f', '#ffffff', 512, 120)), 0, 0, 0.03, { cast: false, recv: false }));
export const L_CLEAR = reg('clear light', 'chest', add(LBOX, new THREE.PlaneGeometry(0.92, 0.22), flat('#ffffff', signTex('lclear', 'ALL CLEAR', '#37b24d', '#ffffff', 512, 120)), 0, 0, 0.03, { cast: false, recv: false }));
// fire engine ENGINE 1 (local; side faces the camera, cab to the right)
export const ENG = new THREE.Group(); C.add(ENG); ENG.position.set(-0.78, 0, -1.6);
{
  const red = mat('#d63a3a'), redD = mat('#a82a2a'), chrome = mat('#d9dde3');
  box(ENG, red, -0.75, 0.16, -0.32, 1.1, 0.5, 0.64);                 // body
  box(ENG, red, 0.35, 0.16, -0.32, 0.42, 0.7, 0.64);                 // cab
  box(ENG, flat('#bfe6ff'), 0.42, 0.56, 0.325, 0.3, 0.2, 0.01, 0, { cast: false });   // cab window (on the side face +z, 0.5 cm proud)
  box(ENG, chrome, -0.78, 0.13, -0.34, 1.6, 0.06, 0.68);             // running board
  box(ENG, redD, -0.7, 0.66, -0.26, 0.98, 0.04, 0.52);
  for (const x of [-0.5, 0.48]) for (const z of [-0.33, 0.33]) { add(ENG, new THREE.CylinderGeometry(0.15, 0.15, 0.1, 22), mat('#1d1b22'), x, 0.15, z, { rx: Math.PI / 2 }); add(ENG, new THREE.CylinderGeometry(0.07, 0.07, 0.11, 16), chrome, x, 0.15, z, { rx: Math.PI / 2 }); }
  // ladder on top
  for (const z of [-0.14, 0.14]) box(ENG, chrome, -0.72, 0.72, z - 0.015, 1.0, 0.03, 0.03);
  for (let i = 0; i < 7; i++) box(ENG, chrome, -0.68 + i * 0.15, 0.72, -0.14, 0.025, 0.025, 0.28);
  // hose reel on the side
  add(ENG, new THREE.CylinderGeometry(0.13, 0.13, 0.06, 24), mat('#2a2230'), -0.38, 0.42, 0.35, { rx: Math.PI / 2 });
  add(ENG, new THREE.TorusGeometry(0.1, 0.025, 8, 24), mat('#f2c14e'), -0.38, 0.42, 0.39);
  // "ENGINE 1" side panel (3 cm proud of the body face at z 0.32)
  reg('engine name', 'chest', add(ENG, new THREE.PlaneGeometry(0.36, 0.1), flat('#ffffff', signTex('eng1', 'ENGINE 1', '#ffffff', '#d63a3a', 512, 128)), 0.56, 0.38, 0.355, { cast: false, recv: false }));
  box(ENG, mat('#ffd84a'), -0.75, 0.22, 0.322, 1.5, 0.04, 0.01, 0, { cast: false });   // stripe
}
export const BEACON = add(ENG, new THREE.CylinderGeometry(0.06, 0.07, 0.09, 16), flat('#ff4a3a'), 0.56, 0.9, 0);
cyl(ENG, 0.06, 0.06, 0.02, '#2a2230', 0.56, 0.86, 0);
// hose: a tube from the reel to the nozzle (rebuilt each frame from a curve)
const hoseMat = mat('#f2c14e');
let hoseMesh = null;
export const NOZ = new THREE.Group(); C.add(NOZ);
add(NOZ, new THREE.CylinderGeometry(0.022, 0.03, 0.16, 14), mat('#d9dde3'), 0, 0.08, 0);
add(NOZ, new THREE.CylinderGeometry(0.032, 0.032, 0.03, 14), mat('#d63a3a'), 0, 0.0, 0);
// flames: three layered cartoon flame shapes, each a billboard-free extruded silhouette
const flameShape = (h) => { const s = new THREE.Shape(); s.moveTo(-0.5, 0); s.bezierCurveTo(-0.62, 0.35, -0.3, 0.55, -0.22, 0.75); s.bezierCurveTo(-0.12, 0.62, -0.05, 0.6, 0, 1.0);
  s.bezierCurveTo(0.08, 0.7, 0.2, 0.66, 0.3, 0.82); s.bezierCurveTo(0.4, 0.55, 0.62, 0.35, 0.5, 0); s.lineTo(-0.5, 0); return new THREE.ShapeGeometry(s, 16); };
export const FLAMES = [];
const FL = new THREE.Group(); C.add(FL); FL.position.set(0, 0, GATE.z + 0.35);
for (let i = 0; i < 5; i++) {
  const g = new THREE.Group(); FL.add(g); const x = [-0.55, -0.22, 0.12, 0.45, 0.0][i], z = [0.02, 0.1, 0.06, 0.0, 0.2][i];
  g.position.set(x, 0, z);
  add(g, flameShape(), flat('#ff7a1a'), 0, 0, 0, { cast: false, recv: false });
  const m2 = add(g, flameShape(), flat('#ffd23a'), 0, 0.02, 0.02, { cast: false, recv: false }); m2.scale.set(0.6, 0.62, 1);
  const m3 = add(g, flameShape(), flat('#fff3c4'), 0, 0.03, 0.04, { cast: false, recv: false }); m3.scale.set(0.3, 0.3, 1);
  FLAMES.push(g);
}
// smoke puffs (fizzled flames)
export const PUFFS = [0, 1, 2, 3].map((i) => sph(C, 0.16, '#e9e4ef', -0.4 + i * 0.27, 1.0, GATE.z + 0.5));
// water droplets
export const DROPS = Array.from({ length: 26 }, () => add(C, new THREE.SphereGeometry(0.035, 10, 8), mat('#4fb3ff'), 0, -5, 0, { cast: false }));
const LC = { dir: [-0.3, 0.9, 0.45], tgt: [0, 0, -2.0], lit: [1.4, 1.26, 1.26], shade: [0.78, 0.52, 0.66], lift: [0.05, 0.02, 0.04], bg: '#f7c6cf', sat: 1.08, tint: '#ffffff' };

export const SETS = { room: { group: R, light: LR }, chest: { group: C, light: LC } };

const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
/** st.room: { back: rad, foot: 0..1, chips: 'table'|'aside', pretzBag, phone (bool), pretz: [x,y,z,rotZ] | null }
 *  st.chest: { flame: 0..1 height, alert: bool, clear: bool, beacon: bool, noz: {p:[x,y,z], dir:[x,y,z]} | null, spray: 0..1, sprayF, puff: 0..1 } */
export function setWorld(st, f) {
  const r = st.room || {};
  BACK.rotation.x = -(r.back ?? 0.12);
  // footrest: k 0 = folded down against the base (hinge y 0.4), k 1 = horizontal, its top 1.5 cm under the soles (r.soleY)
  { const k = r.foot ?? 0, hy = 0.4 + (Math.max(0.05, (r.soleY ?? 0.2) - 0.012) - 0.4) * k, ang = (Math.PI / 2) * (1 - k);
    let fx = 0; if (r.footW && k > 0) { const L = CG.worldToLocal(r.footW.clone()); fx = Math.max(-0.12, Math.min(0.22, L.x)) * k; }
    FOOT.position.set(fx, hy, CH.zf + 0.03); FOOT.rotation.x = ang;
    SCIS.forEach((m) => { m.visible = k > 0.3 && hy > 0.12; if (!m.visible) return; const L = Math.hypot(hy - 0.06, 0.25); m.scale.set(1, 1, L / 0.3);
      m.position.set(m.position.x, (hy + 0.06) / 2 - 0.035, CH.zf - 0.02 + 0.125); m.rotation.x = -Math.atan2(hy - 0.06, 0.25); }); }
  CHIPBAG.visible = r.chips !== 'none';
  if (r.chips === 'aside') { CHIPBAG.position.set(TB.x1 + 0.55, 0.035, TB.z0 - 0.1); CHIPBAG.rotation.set(-Math.PI / 2, 0, 0.4); CHIPBAG.scale.set(1, 1, 1); }
  else { CHIPBAG.position.set(TB.x0 + 0.12, TB.top, TB.z0 + 0.15); CHIPBAG.rotation.set(0, -0.25, 0); CHIPBAG.scale.set(1, 1, 1); }
  PRBAG.visible = !!r.pretzBag; PRBAG.position.set(TB.x0 + 0.16, TB.top, TB.z0 + 0.1); PRBAG.rotation.y = r.bagBack ? Math.PI - 0.15 : -0.1;
  PHONE3.visible = !!r.phone; if (r.pretzBag) PHONE3.position.set(TB.x1 - 0.1, TB.top, TB.z0 + 0.12); else PHONE3.position.set(TB.x0 + 0.14, TB.top, TB.z1 - 0.07); PHONE3.rotation.y = 0.3;
  PRETZ.visible = !!r.pretz; if (r.pretz) { PRETZ.position.set(r.pretz[0], r.pretz[1], r.pretz[2]); PRETZ.rotation.set(0, r.pretz[4] ?? 0, r.pretz[3] ?? 0); }
  const c = st.chest || {};
  const fl = c.flame ?? 0;
  FLAMES.forEach((g, i) => { const w = 0.5 * Math.sin((f + i * 5) * (2 * Math.PI / 14)) + 0.5 * Math.sin((f + i * 9) * (2 * Math.PI / 22));
    const h = fl * (0.9 + 0.25 * [1.0, 1.3, 1.5, 1.1, 1.9][i] * 0.7 + 0.1 * w), s = fl * (0.6 + 0.08 * w);
    g.visible = fl > 0.02; g.scale.set(Math.max(0.01, s * [0.9, 1.0, 1.0, 0.85, 1.25][i]), Math.max(0.01, h * [0.9, 1.15, 1.25, 0.95, 1.5][i]), 1);
    g.position.y = GATE.y - GATE.r * 0.55 + 0.05 * w * fl; });
  PUFFS.forEach((p, i) => { const k = c.puff ?? 0; p.visible = k > 0.02; p.scale.setScalar(Math.max(0.01, k * (0.8 + 0.3 * Math.sin(i * 2.1)))); p.position.y = GATE.y + 0.1 + 0.6 * k + 0.12 * (i % 2); });
  L_ALERT.visible = !!c.alert; L_CLEAR.visible = !!c.clear;
  BEACON.material.color.set(c.beacon ? (Math.floor(f / 6) % 2 ? '#ff2a1a' : '#ffd0c8') : '#a83a3a');
  NOZ.visible = !!c.noz;
  if (hoseMesh) { C.remove(hoseMesh); hoseMesh.geometry.dispose(); hoseMesh = null; }
  if (c.noz) {
    const p = V3(...c.noz.p), d = V3(...c.noz.dir).normalize();
    NOZ.position.copy(p); NOZ.quaternion.setFromUnitVectors(V3(0, 1, 0), d);
    const reel = V3(ENG.position.x - 0.38, 0.42, ENG.position.z + 0.4), back = p.clone().addScaledVector(d, -0.05);
    const curve = new THREE.CatmullRomCurve3([reel, V3(reel.x + 0.12, 0.08, reel.z + 0.25), V3((reel.x + back.x) / 2, 0.05, (reel.z + back.z) / 2 + 0.25), V3(back.x - d.x * 0.1, back.y - 0.25, back.z + 0.05), back]);
    hoseMesh = add(C, new THREE.TubeGeometry(curve, 40, 0.022, 8, false), hoseMat, 0, 0, 0);
    // water: droplets leave the nozzle tip along a ballistic arc and land on the flames at the gate
    const tip = p.clone().addScaledVector(d, 0.17), tgt = V3(0, GATE.y - 0.1, GATE.z + 0.45), sp = c.spray ?? 0;
    DROPS.forEach((m, i) => { const t = ((f * 0.06 + i / DROPS.length) % 1);
      const on = sp > 0.02 && t < sp * 1.0001 && f - (c.sprayF ?? 0) >= t * 16;
      m.visible = on; if (!on) return;
      const q = tip.clone().lerp(tgt, t); q.y += Math.sin(Math.PI * t) * 0.55 + (i % 3 - 1) * 0.02; q.x += (i % 5 - 2) * 0.03 * t;
      // the first part of the arc follows the nozzle direction
      const early = tip.clone().addScaledVector(d, t * 1.2); q.lerp(early, Math.max(0, 1 - t * 4) * 0.6);
      m.position.set(q.x, q.y, q.z); m.scale.setScalar(0.8 + 0.4 * (1 - t)); });
  } else DROPS.forEach((m) => { m.visible = false; });
}
