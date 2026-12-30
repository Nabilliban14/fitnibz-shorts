// Pudding Cups (Dec 31, cutting) — NEW set: daycare playroom (daylight).
// Back wall face z -3.2, side walls x -3 / 3. Low kids' table (top 0.48, x -1.0..1.0, z -2.25..-1.65); five 11-inch (0.28 m)
// chairs behind it (front edges z -2.30) at x -0.8..0.8; one more tiny chair off the table's front-right corner (x 1.62,
// faces +z, front edge z -1.35) — the chair Paula ends up on. Cubbies with little coats (back wall left), kids' drawings 4 cm proud,
// daylight window, wall clock, kid-height sink counter (back right), toy shelf (left wall), alphabet rug in front of the table.
// Pudding cups are 3D (white kid cups with a brown band; the hero Winky cup navy + gold with a short label), posed per frame.
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import * as P from './paint.js';
import { ctex } from './paint.js';
export const TEXTPROPS = [];
const reg = (name, set, obj, opt = {}) => { TEXTPROPS.push({ name, set, obj, ...opt }); return obj; };
const G = new THREE.Group(); scene.add(G);
const cyl = (Gp, r0, r1, h, m, x, y, z, o = {}) => add(Gp, new THREE.CylinderGeometry(r0, r1, h, 20), m, x, y + h / 2, z, o);
const sph = (Gp, r, m, x, y, z) => add(Gp, new THREE.SphereGeometry(r, 14, 10), m, x, y, z);
// ---- shell ----
box(G, mat('#ffffff', P.plaster('#f6e3c4', 'dcwall')), -4, 0, -3.4, 8, 4.2, 0.2, 2.5, { cast: false });
// paper bunting along the top of the back wall (wordless), 4 cm proud, two swags
{ const bt = ctex('dcbunt', 1024, 128, (g, w, h) => { const C = ['#e8483f', '#f2c14e', '#4f8fd6', '#56a85e', '#f06ea9', '#f2a02c'];
    g.strokeStyle = '#7a4a2f'; g.lineWidth = 5; g.beginPath(); g.moveTo(0, 12); g.quadraticCurveTo(w / 4, 40, w / 2, 12); g.quadraticCurveTo(3 * w / 4, 40, w, 12); g.stroke();
    for (let i = 0; i < 20; i++) { const x = 26 + i * 51, t = (x % (w / 2)) / (w / 2), y = 12 + 28 * 4 * t * (1 - t) * 0.5 + 6; g.fillStyle = C[i % 6]; g.beginPath(); g.moveTo(x - 20, y); g.lineTo(x + 20, y); g.lineTo(x, y + 62); g.closePath(); g.fill(); g.lineWidth = 3; g.strokeStyle = '#2a1630'; g.stroke(); } });
  const bm = flat('#ffffff', bt); bm.transparent = true; bm.alphaTest = 0.5;
  add(G, new THREE.PlaneGeometry(6.0, 0.75), bm, 0, 2.72, -3.16, { cast: false, recv: false }); }
box(G, mat('#ffffff', P.plaster('#e9d2ae', 'dcwall2')), -3.2, 0, -3.4, 0.2, 4.2, 7, 2.5, { cast: false });
box(G, mat('#ffffff', P.plaster('#e9d2ae', 'dcwall2')), 3.0, 0, -3.4, 0.2, 4.2, 7, 2.5, { cast: false });
box(G, mat('#fbf6ec'), -4, 4.2, -3.4, 8, 0.1, 7, 0, { cast: false });
box(G, mat('#ffffff', P.wood('#d9b48a', '#9a7450', 'dcfloor')), -4, -0.1, -3.2, 8, 0.1, 7, 1.2, { cast: false });
box(G, mat('#8fc9a3'), -3.0, 0, -3.2, 6.0, 0.12, 0.03, 0, { cast: false }); // baseboard, 3 cm proud
// painted mural band (3 cm proud of the wall)
box(G, mat('#ffffff', ctex('dcband', 512, 64, (g, w, h) => { g.fillStyle = '#8fc9a3'; g.fillRect(0, 0, w, h); for (let i = 0; i < 16; i++) { g.fillStyle = ['#f2c14e', '#f06ea9', '#4f8fd6', '#e8483f'][i % 4]; g.beginPath(); g.arc(16 + i * 32, h / 2, 9, 0, 7); g.fill(); } })),
  -3.0, 0.82, -3.2, 6.0, 0.1, 0.03, 0, { cast: false });
// ---- alphabet rug (front left), 1 cm high ----
const rugT = ctex('dcrug', 512, 512, (g, w, h) => {
  const L = 'ABCDEFGHIJKLMNOP', C = ['#e8483f', '#f2c14e', '#4f8fd6', '#56a85e', '#f06ea9', '#f2a02c', '#8a4fd6', '#2a9d8f'];
  for (let i = 0; i < 16; i++) { const x = (i % 4) * 128, y = Math.floor(i / 4) * 128; g.fillStyle = C[(i + Math.floor(i / 4)) % 8]; g.fillRect(x, y, 128, 128);
    g.fillStyle = '#fffaf0'; g.font = 'bold 84px "Arial Black", Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(L[i], x + 64, y + 68); }
  g.strokeStyle = '#2a1630'; g.lineWidth = 10; g.strokeRect(0, 0, w, h); });
{ const e = mat('#e8483f'); reg('alphabet rug', 'room', box(G, [e, e, mat('#ffffff', rugT), e, e, e], -0.5, 0, -1.3, 1.0, 0.01, 1.0, 0, { cast: false }), { noCover: true }); }
// ---- cubbies (back wall, left): 3 x 2, little coats on hooks + small backpacks ----
const CUB = { x0: -2.85, x1: -1.65, y1: 1.2, z0: -3.2, d: 0.34 };
{ const m = mat('#ffffff', P.wood('#e9c48f', '#9a7450', 'dccub')), w = CUB.x1 - CUB.x0;
  box(G, mat('#cfa877'), CUB.x0, 0, CUB.z0, w, CUB.y1, 0.04, 0, { cast: false }); // back panel (front 4 cm off the wall)
  box(G, m, CUB.x0, 0, CUB.z0, w, 0.04, CUB.d); box(G, m, CUB.x0, 0.58, CUB.z0, w, 0.03, CUB.d); box(G, m, CUB.x0, CUB.y1 - 0.03, CUB.z0, w, 0.03, CUB.d);
  for (let i = 0; i <= 3; i++) box(G, m, CUB.x0 + i * (w / 3) - (i === 3 ? 0.03 : 0), 0, CUB.z0, 0.03, CUB.y1, CUB.d);
  const coats = ['#e8483f', '#4f8fd6', '#f2c14e'], packs = ['#56a85e', '#f06ea9', '#8a4fd6'];
  for (let i = 0; i < 3; i++) { const cx = CUB.x0 + (i + 0.5) * (w / 3);
    add(G, new THREE.CylinderGeometry(0.012, 0.012, 0.08, 8), mat('#8a8f99'), cx, 1.06, -3.12, { rx: Math.PI / 2 }); // hook
    const cm = mat(coats[i]); box(G, cm, cx - 0.1, 0.66, -3.14, 0.2, 0.36, 0.07); box(G, cm, cx - 0.145, 0.74, -3.14, 0.05, 0.26, 0.06); box(G, cm, cx + 0.095, 0.74, -3.14, 0.05, 0.26, 0.06);
    sph(G, 0.06, cm, cx, 1.03, -3.1); box(G, mat('#fff6dc'), cx - 0.008, 0.68, -3.09, 0.016, 0.3, 0.05, 0, { cast: false }); // zip strip, 3 cm proud of the coat front
    const pm = mat(packs[i]); box(G, pm, cx - 0.11, 0.04, -3.08, 0.22, 0.26, 0.13); box(G, mat('#fff6dc'), cx - 0.07, 0.08, -2.97, 0.14, 0.1, 0.05, 0, { cast: false }); // pocket 3 cm proud
  }
}
// ---- kids' drawings (wordless crayon pictures), 4 cm proud of the wall ----
const draw = (key, bg, fn) => ctex(key, 256, 200, (g, w, h) => { g.fillStyle = bg; g.fillRect(0, 0, w, h); g.lineCap = 'round'; g.lineJoin = 'round'; fn(g, w, h); });
const d1 = draw('dcd1', '#fffdf6', (g) => { g.fillStyle = '#ffd84a'; g.beginPath(); g.arc(200, 50, 30, 0, 7); g.fill(); g.strokeStyle = '#ffd84a'; g.lineWidth = 6; for (let i = 0; i < 8; i++) { const a = i * 0.785; g.beginPath(); g.moveTo(200 + Math.cos(a) * 38, 50 + Math.sin(a) * 38); g.lineTo(200 + Math.cos(a) * 54, 50 + Math.sin(a) * 54); g.stroke(); }
  g.fillStyle = '#e8483f'; g.fillRect(50, 100, 90, 70); g.fillStyle = '#4f8fd6'; g.beginPath(); g.moveTo(40, 102); g.lineTo(95, 55); g.lineTo(150, 102); g.fill(); g.fillStyle = '#56a85e'; g.fillRect(0, 170, 256, 30); });
const d2 = draw('dcd2', '#fff4f8', (g) => { g.strokeStyle = '#2a1630'; g.lineWidth = 6; g.fillStyle = '#f2a02c'; g.beginPath(); g.arc(128, 70, 34, 0, 7); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(128, 104); g.lineTo(128, 160); g.moveTo(88, 128); g.lineTo(168, 128); g.moveTo(128, 160); g.lineTo(100, 195); g.moveTo(128, 160); g.lineTo(156, 195); g.stroke(); g.fillStyle = '#2a1630'; g.beginPath(); g.arc(116, 64, 5, 0, 7); g.arc(140, 64, 5, 0, 7); g.fill(); g.beginPath(); g.arc(128, 78, 14, 0.2, 2.9); g.stroke(); });
const d3 = draw('dcd3', '#f4fbff', (g) => { g.lineWidth = 14; for (const [c, r] of [['#e8483f', 90], ['#f2a02c', 76], ['#ffd84a', 62], ['#56a85e', 48], ['#4f8fd6', 34]]) { g.strokeStyle = c; g.beginPath(); g.arc(128, 190, r, Math.PI, 0); g.stroke(); } });
for (const [t, x, y, r] of [[d1, -1.3, 1.62, 0.05], [d2, -0.86, 1.75, -0.04], [d3, -1.1, 1.24, 0.03]]) add(G, new THREE.PlaneGeometry(0.36, 0.28), flat('#ffffff', t), x, y, -3.16, { cast: false, recv: false, rz: r });
// ---- window with daylight (back wall, centre right) ----
const sky = ctex('dcsky', 512, 512, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#8fd0f2'); gr.addColorStop(1, '#d9f0fb'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = '#ffffff'; for (const [x, y, s] of [[120, 120, 1], [360, 80, 0.8], [300, 220, 0.6]]) { g.beginPath(); g.arc(x, y, 40 * s, 0, 7); g.arc(x + 44 * s, y + 6, 32 * s, 0, 7); g.arc(x - 40 * s, y + 10, 28 * s, 0, 7); g.fill(); }
  g.fillStyle = '#7cc36a'; g.beginPath(); g.ellipse(140, 470, 220, 90, 0, 0, 7); g.fill(); g.fillStyle = '#56a85e'; g.beginPath(); g.ellipse(420, 490, 200, 80, 0, 0, 7); g.fill();
  g.fillStyle = '#7a4a2f'; g.fillRect(390, 300, 18, 130); g.fillStyle = '#3f8f4f'; g.beginPath(); g.arc(399, 290, 60, 0, 7); g.fill(); });
const WIN = { x0: -0.2, x1: 1.0, y0: 1.05, y1: 2.15 };
add(G, new THREE.PlaneGeometry(WIN.x1 - WIN.x0, WIN.y1 - WIN.y0), flat('#ffffff', sky), (WIN.x0 + WIN.x1) / 2, (WIN.y0 + WIN.y1) / 2, -3.17, { cast: false, recv: false });
{ const fm = mat('#ffffff'); const t = 0.06;
  box(G, fm, WIN.x0 - t, WIN.y0 - t, -3.2, WIN.x1 - WIN.x0 + 2 * t, t, 0.08); box(G, fm, WIN.x0 - t, WIN.y1, -3.2, WIN.x1 - WIN.x0 + 2 * t, t, 0.08);
  box(G, fm, WIN.x0 - t, WIN.y0, -3.2, t, WIN.y1 - WIN.y0, 0.08); box(G, fm, WIN.x1, WIN.y0, -3.2, t, WIN.y1 - WIN.y0, 0.08);
  box(G, fm, (WIN.x0 + WIN.x1) / 2 - 0.02, WIN.y0, -3.16, 0.04, WIN.y1 - WIN.y0, 0.04); box(G, fm, WIN.x0, (WIN.y0 + WIN.y1) / 2 - 0.02, -3.16, WIN.x1 - WIN.x0, 0.04, 0.04);
  box(G, mat('#f6efe0'), WIN.x0 - 0.1, WIN.y0 - 0.1, -3.2, WIN.x1 - WIN.x0 + 0.2, 0.04, 0.16); // sill
  cyl(G, 0.06, 0.05, 0.09, mat('#c4673f'), WIN.x1 - 0.12, WIN.y0 - 0.06, -3.1); for (let i = 0; i < 5; i++) sph(G, 0.05, mat(i % 2 ? '#3f8f4f' : '#56a85e'), WIN.x1 - 0.12 + 0.05 * Math.cos(i * 1.3), WIN.y0 + 0.08 + 0.03 * (i % 2), -3.1 + 0.03 * Math.sin(i * 1.3));
}
// ---- wall clock (no numbers), hands set per frame ----
export const CLK = { x: 1.62, y: 2.25 };
const clockM = flat('#ffffff', P.clockFace(2, 45));
const clock = add(G, new THREE.CircleGeometry(0.17, 32), clockM, CLK.x, CLK.y, -3.15, { cast: false, recv: false });
add(G, new THREE.TorusGeometry(0.175, 0.02, 8, 32), mat('#e8483f'), CLK.x, CLK.y, -3.15);
// ---- sink counter (kid height, back right) ----
const SINK = { x0: 1.6, x1: 2.75, top: 0.62, z0: -3.2, z1: -2.7 };
{ box(G, mat('#ffffff', P.cabinet('#7cc3a6')), SINK.x0, 0.0, SINK.z0, SINK.x1 - SINK.x0, SINK.top - 0.04, SINK.z1 - SINK.z0);
  box(G, mat('#f4f1ea'), SINK.x0 - 0.02, SINK.top - 0.04, SINK.z0, SINK.x1 - SINK.x0 + 0.04, 0.04, SINK.z1 - SINK.z0 + 0.03);
  box(G, mat('#c9ccd2'), 2.0, SINK.top - 0.02, -3.06, 0.4, 0.06, 0.28); // steel basin (4 cm proud of the counter top)
  cyl(G, 0.018, 0.018, 0.24, mat('#c9ccd2'), 2.2, SINK.top, -3.14); box(G, mat('#c9ccd2'), 2.185, SINK.top + 0.22, -3.14, 0.03, 0.03, 0.13);
  cyl(G, 0.035, 0.035, 0.12, mat('#f06ea9'), 2.55, SINK.top, -3.0); cyl(G, 0.008, 0.008, 0.05, mat('#ffffff'), 2.55, SINK.top + 0.12, -3.0);
  box(G, mat('#f4f1ea'), 1.72, 1.05, -3.2, 0.26, 0.3, 0.12); box(G, mat('#ffffff'), 1.77, 0.97, -3.13, 0.16, 0.09, 0.02, 0, { cast: false }); // towel dispenser + towel tab below it
  box(G, mat('#cfe8f2'), 2.05, 0.95, -3.2, 0.36, 0.46, 0.03); // plain mirror tile, 3 cm proud
}
// ---- toy shelf (left wall, near the rug) ----
{ const m = mat('#ffffff', P.wood('#f2c14e', '#b58a2a', 'dctoy')), x0 = -3.0, d = 0.36, z0 = -2.75, L = 1.2;
  box(G, m, x0, 0, z0, d, 0.04, L); box(G, m, x0, 0.36, z0, d, 0.03, L); box(G, m, x0, 0.74, z0, d, 0.03, L); box(G, m, x0, 0, z0, d, 0.77, 0.03); box(G, m, x0, 0, z0 + L - 0.03, d, 0.77, 0.03);
  const bc = ['#e8483f', '#4f8fd6', '#56a85e', '#f2c14e', '#f06ea9'];
  for (let i = 0; i < 5; i++) box(G, mat(bc[i]), x0 + 0.08, 0.04, z0 + 0.1 + i * 0.2, 0.14, 0.14, 0.14, 0, { ry: 0.2 * (i % 3) });
  sph(G, 0.12, mat('#e8483f'), x0 + 0.18, 0.39 + 0.12, z0 + 0.3); box(G, mat('#ffffff'), x0 + 0.06, 0.39, z0 + 0.62, 0.24, 0.14, 0.3);
  const tm = mat('#b07a4a'); sph(G, 0.1, tm, x0 + 0.18, 0.77 + 0.1, z0 + 0.85); sph(G, 0.075, tm, x0 + 0.18, 0.77 + 0.25, z0 + 0.85); sph(G, 0.03, tm, x0 + 0.18, 0.77 + 0.32, z0 + 0.8); sph(G, 0.03, tm, x0 + 0.18, 0.77 + 0.32, z0 + 0.9);
  for (let i = 0; i < 3; i++) box(G, mat(bc[(i + 2) % 5]), x0 + 0.1, 0.77, z0 + 0.15 + i * 0.12, 0.2, 0.26, 0.04);
}
// ---- low kids' table + tiny chairs ----
export const TAB = { x0: -1.0, x1: 1.0, z0: -2.25, z1: -1.65, top: 0.48 };
{ box(G, mat('#ffffff', P.wood('#f6dca0', '#c9a36a', 'dctab')), TAB.x0, TAB.top - 0.04, TAB.z0, TAB.x1 - TAB.x0, 0.04, TAB.z1 - TAB.z0, 0.8);
  box(G, mat('#4f8fd6'), TAB.x0 + 0.03, TAB.top - 0.08, TAB.z0 + 0.03, TAB.x1 - TAB.x0 - 0.06, 0.04, TAB.z1 - TAB.z0 - 0.06, 0, { cast: false }); // apron under the top
  for (const [x, z] of [[TAB.x0 + 0.04, TAB.z0 + 0.04], [TAB.x1 - 0.08, TAB.z0 + 0.04], [TAB.x0 + 0.04, TAB.z1 - 0.08], [TAB.x1 - 0.08, TAB.z1 - 0.08]]) box(G, mat('#4f8fd6'), x, 0, z, 0.04, TAB.top - 0.08, 0.04);
}
export const SEAT = 0.28; // 11 inches
export const KIDX = [-0.8, -0.4, 0, 0.4, 0.8], KZ = -2.28;
const CHC = ['#e8483f', '#56a85e', '#f2c14e', '#4f8fd6', '#f06ea9'];
/** tiny chair; the sitter faces +z, the seat's front edge at zFront, backrest at the -z side */
function chair(x, zFront, col) {
  const m = mat(col), w = 0.28, d = 0.26, zMin = zFront - d;
  box(G, m, x - w / 2, SEAT - 0.03, zMin, w, 0.03, d);
  for (const sx of [-1, 1]) for (const sz of [0, 1]) box(G, m, x + sx * (w / 2 - 0.02) - 0.0125, 0, zMin + 0.01 + sz * (d - 0.045), 0.025, SEAT - 0.03, 0.025);
  box(G, m, x - w / 2, SEAT, zMin, 0.025, 0.24, 0.03); box(G, m, x + w / 2 - 0.025, SEAT, zMin, 0.025, 0.24, 0.03);
  box(G, m, x - w / 2, SEAT + 0.13, zMin, w, 0.11, 0.03);
}
KIDX.forEach((x, i) => chair(x, -2.30, CHC[i]));
export const PCH = { x: 1.62, front: -1.35 };
chair(PCH.x, PCH.front, '#8a4fd6');
// ---- pudding cups ----
export const CUP = { r0: 0.034, r1: 0.027, h: 0.052 };   // kid cup (top radius, bottom radius, height)
export const WCUP = { r0: 0.04, r1: 0.032, h: 0.062 };   // Winky cup
const kidCupT = ctex('dckcup', 256, 64, (g, w, h) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); g.fillStyle = '#7a4a2f'; g.fillRect(0, 20, w, 24); g.fillStyle = '#e8483f'; for (let i = 0; i < 4; i++) { g.beginPath(); g.arc(32 + i * 64, 32, 7, 0, 7); g.fill(); } });
const winkyT = ctex('dcwcup', 512, 128, (g, w, h) => { g.fillStyle = '#1f2f5e'; g.fillRect(0, 0, w, h); g.fillStyle = '#f2c14e'; g.fillRect(0, 8, w, 10); g.fillRect(0, h - 18, w, 10);
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#ffffff'; g.font = 'bold 40px "Arial Black", Arial'; g.fillText('WINKY', w / 2, 46); g.fillStyle = '#f2c14e'; g.font = 'bold 22px Arial'; g.fillText('PROTEIN PUDDING', w / 2, 86); });
const PUD = '#5a321c';
function makeCup(kind) {
  const C = kind === 'winky' ? WCUP : CUP, grp = new THREE.Group(); scene.add(grp);
  const sideM = mat('#ffffff', kind === 'winky' ? winkyT : kidCupT, { side: THREE.FrontSide });
  const body = add(grp, new THREE.CylinderGeometry(C.r0, C.r1, C.h, 28, 1, true, -Math.PI, Math.PI * 2), sideM, 0, C.h / 2, 0);
  add(grp, new THREE.CylinderGeometry(C.r0 * 0.97, C.r1 * 0.97, C.h * 0.98, 28, 1, true), mat(kind === 'winky' ? '#e9e4da' : '#f4f1ea', null, { side: THREE.BackSide }), 0, C.h / 2, 0, { cast: false });
  add(grp, new THREE.CylinderGeometry(C.r1, C.r1, 0.003, 24), mat('#f4f1ea'), 0, 0.0015, 0);
  add(grp, new THREE.TorusGeometry(C.r0, 0.0035, 6, 28), mat(kind === 'winky' ? '#f2c14e' : '#f4f1ea'), 0, C.h, 0, { rx: Math.PI / 2 });
  const pud = add(grp, new THREE.CylinderGeometry(1, 1, 0.004, 24), mat(PUD), 0, 0, 0, { cast: false });
  // foil lid hinged at the back rim: lid 0 = closed flat on top, 1 = peeled and folded back upright
  const lidG = new THREE.Group(); grp.add(lidG); lidG.position.set(0, C.h + 0.003, -C.r0);
  add(lidG, new THREE.CylinderGeometry(C.r0 * 1.05, C.r0 * 1.05, 0.002, 24), mat(kind === 'winky' ? '#c9ccd2' : '#d9dde3'), 0, 0, C.r0, { cast: false });
  const o = { grp, body, pud, lidG, C, kind };
  if (kind === 'winky') reg('winky cup label', 'room', body, { noCover: true });
  return o;
}
export const kidCups = [0, 1, 2, 3, 4].map(() => makeCup('kid'));
export const winky = makeCup('winky');
// 3D kid spoons lying on the table
function makeSpoon() { const grp = new THREE.Group(); scene.add(grp); const m = mat('#c9ccd2');
  box(grp, m, -0.004, 0.0, -0.07, 0.008, 0.004, 0.09); const b = add(grp, new THREE.SphereGeometry(0.016, 12, 8), m, 0, 0.004, 0.035); b.scale.set(1, 0.3, 1.3); return grp; }
export const tSpoons = [0, 1, 2, 3, 4].map(() => makeSpoon());
// toy blocks on the rug (a little tower + scatter)
{ const bc = ['#e8483f', '#4f8fd6', '#56a85e', '#f2c14e', '#f06ea9', '#f2a02c'];
  [[-0.4, 0.01, -1.0, 0], [-0.4, 0.11, -1.0, 0.3], [-0.4, 0.21, -1.0, -0.2], [0.25, 0.01, -0.6, 0.5], [0.4, 0.01, -1.1, 0.9], [-0.05, 0.01, -0.45, 0.2]]
    .forEach(([x, y, z, r], i) => box(G, mat(bc[i]), x - 0.05, y, z - 0.05, 0.1, 0.1, 0.1, 0, { ry: r })); }

export const SETS = { room: { group: G, light: { dir: [0.45, 0.75, 0.6], tgt: [0, 0, -2.0], lit: [1.06, 1.02, 0.96], shade: [0.62, 0.56, 0.62], lift: [0.05, 0.04, 0.04], bg: '#f3e6cc', sat: 1.05, tint: '#fff8ee' } } };
/** cup state: {p:[x,y,z] (bottom centre), ry, rx, rz, level 0..1, lid 0..1 or undefined (no lid)} */
function poseCup(c, s) { c.grp.visible = !!s; if (!s) return;
  c.grp.rotation.order = 'YXZ'; c.grp.position.set(s.p[0], s.p[1], s.p[2]); c.grp.rotation.set(s.rx || 0, s.ry || 0, s.rz || 0);
  const L = Math.max(0, Math.min(1, s.level ?? 1)), C = c.C;
  c.pud.visible = L > 0.03; const r = (C.r1 + (C.r0 - C.r1) * L * 0.92) * 0.95; c.pud.scale.set(r, 1, r); c.pud.position.y = 0.004 + (C.h - 0.008) * L * 0.92;
  c.lidG.visible = s.lid !== undefined; c.lidG.rotation.x = -(s.lid ?? 1) * 1.95; }
let lastClk = '';
export function setWorld(st, f) {
  kidCups.forEach((c, i) => poseCup(c, st.cups?.[i]));
  poseCup(winky, st.winky);
  tSpoons.forEach((sp, i) => { const s = st.spoons?.[i]; sp.visible = !!s; if (s) { sp.position.set(s[0], s[1], s[2]); sp.rotation.set(0, s[3] || 0, 0); } });
  const ck = st.clock ?? [2, 45], k = ck.join(':'); if (k !== lastClk) { lastClk = k; clock.material.map = P.clockFace(ck[0], ck[1]); clock.material.needsUpdate = true; }
}
