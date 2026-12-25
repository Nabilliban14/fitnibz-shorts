// Fifteen-Minute Spot, Forty Minutes of Fudge (Dec 26, cutting) — one new set.
// H-E-B parking lot by day (group L at x 0): asphalt lot (top y 0) with painted bay lines (3 cm boxes), curb + sidewalk
// (z -8..-4, top 0.14), store facade (front face z -8) with the real H-E-B logo on a white sign panel above the entrance (x 2.6),
// glass doors + awning, produce windows; "15 MIN PARKING / CURBSIDE" sign post on the sidewalk at x -1.75 (sign faces +z);
// cart corral (x 5.4), light poles, two other parked cars. Tom's small hatchback (yellow, rear to camera, rear face z 0,
// x -0.85..0.85) with the hatch raised; trunk sill top 0.62 = Tom's seat (op.seat 0.62), Tom's card just behind the bumper.
// Hero props (one model each): round red/green gift tin (lid off; 9 fudge squares on a paper liner; small white gift tag tied on
// with a green ribbon); its lid leaning in the trunk; Officer Reyes' ticket book (navy back, white slip) and the torn ticket slip
// ("PARKING NOTICE / AISLE 25 / FINE: $0.00") — tin, book and slip move with the hands each frame (setWorld).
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
const HEBIMG = new Image(); HEBIMG.src = 'assets/heb.png'; await HEBIMG.decode();

const L = new THREE.Group(); scene.add(L);
// ground: asphalt lot, bay lines, curb + sidewalk
box(L, mat('#ffffff', P.plaster('#6a6f7a', 'asph')), -40, -0.1, -40, 80, 0.1, 70, 3, { cast: false });
for (const x of [-6.75, -4.05, -1.35, 1.35, 4.05, 6.75]) box(L, mat('#f4f1ea'), x - 0.06, 0, -3.95, 0.12, 0.03, 5.4, 0, { cast: false });
box(L, mat('#e2c23a'), -40, 0, -4.12, 80, 0.15, 0.12, 0, { cast: false });                       // yellow curb face
box(L, mat('#ffffff', P.tiles('#d3cdc2', '#bdb6aa', 2)), -40, 0, -8.2, 80, 0.14, 4.08, 1.5, { cast: false }); // sidewalk z -8.2..-4.12
// store
box(L, mat('#ffffff', P.plaster('#ecdcc0', 'hebwall')), -16, 0, -12, 32, 5.4, 4, 3, { cast: false }); // front face z -8
box(L, mat('#b8432f'), -16.05, 4.55, -7.95, 32.1, 0.5, 0.1, 0, { cast: false });                     // red-brown parapet band (5 cm proud)
box(L, mat('#8f3324'), -16.05, 5.4, -8.0, 32.1, 0.12, 0.18, 0, { cast: false });                      // cornice
// H-E-B logo sign above the entrance (white panel 4 cm proud, logo plane 4 cm in front of the panel)
export const LOGO = { x: 2.6, y: 3.93 };
box(L, mat('#ffffff'), LOGO.x - 1.65, LOGO.y - 0.62, -7.96, 3.3, 1.24, 0.06, 0, { cast: false });   // front face z -7.90
reg('heb logo', 'lot', add(L, new THREE.PlaneGeometry(2.9, 2.9 * 174 / 500), flat('#ffffff', ctex('hebLogo', 1000, 348, (g, w, h) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); g.drawImage(HEBIMG, 0, 0, w, h); })), LOGO.x, LOGO.y, -7.86, { cast: false }));
// entrance: awning + glass sliding doors
box(L, mat('#b8432f'), LOGO.x - 1.6, 2.75, -7.95, 3.2, 0.18, 1.3, 0, {});
for (const x of [LOGO.x - 1.45, LOGO.x + 1.35]) box(L, mat('#7a2a1e'), x, 0.14, -6.75, 0.1, 2.62, 0.1);
const doorT = ctex('hebDoor', 256, 256, (g, w, h) => { g.fillStyle = '#4d6f8f'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(255,255,255,0.22)'; g.beginPath(); g.moveTo(40, 0); g.lineTo(100, 0); g.lineTo(30, h); g.lineTo(-30, h); g.fill(); g.fillStyle = '#2f3a48'; g.fillRect(w / 2 - 3, 0, 6, h); });
box(L, mat('#3b3f48'), LOGO.x - 1.25, 0.14, -7.98, 2.5, 2.5, 0.05, 0, { cast: false });              // door frame (front face -7.93)
box(L, mat('#ffffff', doorT), LOGO.x - 1.15, 0.16, -7.93, 2.3, 2.38, 0.04, 0, { cast: false });       // glass (front face -7.89)
// produce windows left + right of the entrance (no text)
const winT = ctex('hebWin', 512, 256, (g, w, h) => { g.fillStyle = '#3f5f7f'; g.fillRect(0, 0, w, h);
  for (let r = 0; r < 2; r++) for (let i = 0; i < 9; i++) { g.fillStyle = ['#e8483f', '#f2c14e', '#56a85e', '#ff9a3c', '#8bc34a'][(i + r * 2) % 5]; g.beginPath(); g.ellipse(30 + i * 55, 150 + r * 60, 22, 16, 0, 0, 7); g.fill(); }
  g.fillStyle = '#7a4a2f'; g.fillRect(0, 175, w, 10); g.fillRect(0, 235, w, 10);
  g.fillStyle = 'rgba(255,255,255,0.18)'; g.beginPath(); g.moveTo(60, 0); g.lineTo(140, 0); g.lineTo(40, h); g.lineTo(-40, h); g.fill(); });
for (const [x0, w] of [[-9.5, 6.4], [5.4, 5.6], [-15, 4.6], [11.6, 4]]) { box(L, mat('#3b3f48'), x0 - 0.06, 0.7, -7.98, w + 0.12, 1.9, 0.05, 0, { cast: false }); box(L, mat('#ffffff', winT), x0, 0.76, -7.93, w, 1.78, 0.04, 0, { cast: false }); }
// "15 MIN PARKING / CURBSIDE" sign post (sidewalk, beside the bay's nose)
export const SIGN = { x: 1.05, z: -4.45, y0: 2.0, w: 0.62, h: 0.86 };
cyl(L, 0.035, 0.035, 2.75, '#8a9099', SIGN.x, 0.14, SIGN.z);
const signT = ctex('min15', 372, 516, (g, w, h) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); g.strokeStyle = '#c8102e'; g.lineWidth = 16; g.strokeRect(12, 12, w - 24, h - 24);
  g.fillStyle = '#c8102e'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = SANS(160); g.fillText('15', w / 2, 120); g.font = SANS(70); g.fillText('MIN', w / 2, 236);
  g.fillStyle = '#1f2937'; g.font = SANS(52); g.fillText('PARKING', w / 2, 316);
  g.fillStyle = '#e8711a'; g.fillRect(28, 370, w - 56, 110); g.fillStyle = '#ffffff'; g.font = SANS(54); g.fillText('CURBSIDE', w / 2, 428); });
reg('15 min sign', 'lot', add(L, new THREE.BoxGeometry(SIGN.w, SIGN.h, 0.025), faceMats('#e9edf1', signT), SIGN.x, SIGN.y0 + SIGN.h / 2, SIGN.z + 0.05, { cast: true }));
// light poles
for (const [x, z] of [[-5.4, -1.6], [8.2, -5.0], [-11, -5.2]]) { cyl(L, 0.09, 0.12, 6.6, '#7d848c', x, 0, z); box(L, mat('#7d848c'), x - 0.05, 6.5, z - 0.05, 1.1, 0.1, 0.1); box(L, mat('#3b3f48'), x + 0.75, 6.36, z - 0.16, 0.5, 0.16, 0.32); box(L, flat('#fff6d0'), x + 0.79, 6.33, z - 0.12, 0.42, 0.03, 0.24, 0, { cast: false }); cyl(L, 0.25, 0.25, 0.4, '#c9c3b6', x, 0, z); }
// cart corral (bay x 4.05..6.75) with two nested carts
function cart(g, x, z) { const C = new THREE.Group(); C.position.set(x, 0, z); g.add(C); const wire = mat('#b9c0c9'), red = mat('#d63a3a');
  for (const [a, b] of [[-0.25, -0.33], [0.25, -0.33], [-0.25, 0.4], [0.25, 0.4]]) box(C, wire, a - 0.015, 0.08, b - 0.015, 0.03, 0.42, 0.03);
  box(C, wire, -0.27, 0.48, -0.36, 0.54, 0.03, 0.8); box(C, wire, -0.27, 0.92, -0.36, 0.54, 0.03, 0.8);
  for (const s of [-1, 1]) box(C, wire, s * 0.27 - 0.015, 0.48, -0.36, 0.03, 0.47, 0.8);
  box(C, wire, -0.27, 0.48, -0.37, 0.54, 0.47, 0.02); box(C, red, -0.29, 0.98, 0.44, 0.58, 0.05, 0.05);
  for (const s of [-1, 1]) box(C, wire, s * 0.25 - 0.015, 0.92, 0.38, 0.03, 0.09, 0.03);
  for (const [a, b] of [[-0.25, -0.33], [0.25, -0.33], [-0.25, 0.4], [0.25, 0.4]]) add(C, new THREE.CylinderGeometry(0.06, 0.06, 0.04, 12), mat('#2b2e36'), a, 0.06, b, { rz: Math.PI / 2 }); }
{ const X = 5.4; for (const s of [-1, 1]) { box(L, mat('#9aa0aa'), X + s * 0.42 - 0.03, 0.88, -3.4, 0.06, 0.06, 3.6); box(L, mat('#9aa0aa'), X + s * 0.42 - 0.03, 0.45, -3.4, 0.06, 0.06, 3.6); for (const z of [-3.4, -1.6, 0.17]) cyl(L, 0.035, 0.035, 0.92, '#9aa0aa', X + s * 0.42, 0, z); }
  box(L, mat('#9aa0aa'), X - 0.45, 0.88, -3.43, 0.9, 0.06, 0.06); cart(L, X, -2.5); cart(L, X, -2.1); }
// car builder (rear faces +z at z 0, nose to -z)
function car(g, x, col, open = false) { const C = new THREE.Group(); C.position.set(x, 0, 0); g.add(C); const body = mat(col), glass = mat('#40607e'), dark = mat('#2b2e36');
  box(C, body, -0.85, 0.28, -3.7, 1.7, 0.34, 3.7);                                 // lower body (top 0.62)
  box(C, dark, -0.88, 0.22, -0.06, 1.76, 0.24, 0.14);                               // rear bumper (rear face z 0.08)
  box(C, dark, -0.88, 0.22, -3.78, 1.76, 0.24, 0.14);                               // front bumper
  box(C, body, -0.85, 0.62, -3.7, 1.7, 0.16, 0.85);                                 // hood
  add(C, new THREE.BoxGeometry(1.56, 0.04, 0.82), glass, 0, 1.02, -2.62, { rx: -0.95 });  // windshield
  for (const s of [-1, 1]) { box(C, body, s > 0 ? 0.77 : -0.85, 0.62, -2.9, 0.08, 0.8, 2.9);       // side walls
    box(C, glass, s > 0 ? 0.85 : -0.88, 0.98, -2.55, 0.03, 0.36, 2.0, 0, { cast: false });          // side windows (outer face 3 cm proud)
    box(C, body, s > 0 ? 0.69 : -0.85, 0.62, -0.3, 0.16, 0.82, 0.3);                                // D-pillars (rear face z 0)
    box(C, flat('#e8483f'), s > 0 ? 0.7 : -0.84, 0.8, 0.0, 0.14, 0.3, 0.035, 0, { cast: false });  // tail lights (3.5 cm proud)
    for (const z of [-0.62, -3.05]) add(C, new THREE.CylinderGeometry(0.3, 0.3, 0.2, 22), mat('#1d2230'), s * 0.8, 0.3, z, { rz: Math.PI / 2 }); }
  box(C, body, -0.85, 1.42, -2.9, 1.7, 0.07, 2.62);                                 // roof (rear edge z -0.28)
  box(C, mat('#f4f1ea'), -0.22, 0.27, 0.08, 0.44, 0.14, 0.02, 0, { cast: false });  // plain plate on the bumper face
  if (!open) { box(C, body, -0.69, 0.62, -0.08, 1.38, 0.8, 0.08); box(C, glass, -0.6, 1.0, 0.0, 1.2, 0.34, 0.03, 0, { cast: false }); return C; }
  box(C, mat('#33363f'), -0.77, 0.62, -1.15, 1.54, 0.01, 1.15);                     // trunk carpet (1 cm over the body top)
  box(C, mat('#2b2e36'), -0.77, 0.62, -1.2, 1.54, 0.62, 0.12);                      // back-seat backs
  box(C, mat('#454a55'), -0.77, 1.32, -2.9, 1.54, 0.1, 2.62, 0, { cast: false });   // headliner (inside, under the roof)
  const hatch = new THREE.Group(); hatch.position.set(0, 1.49, -0.28); hatch.rotation.x = -0.42; C.add(hatch);
  box(hatch, body, -0.85, -0.035, 0, 1.7, 0.07, 0.95); box(hatch, glass, -0.62, -0.06, 0.12, 1.24, 0.03, 0.6, 0, { cast: false });
  box(hatch, dark, -0.12, -0.08, 0.86, 0.24, 0.05, 0.06);                            // hatch handle at the lip
  return C; }
export const CAR = { x: 0, sill: 0.62, rear: 0.08 };
car(L, 0, '#f0b94a', true);
car(L, -2.7, '#3f8f9a'); car(L, 8.1, '#c9ced6');
// the hatch lid of the tin is not here: tin lid lies on the trunk carpet (right of Tom)
// background: low trees beyond the store roof + distant hills
for (let i = 0; i < 10; i++) { const x = -22 + i * 4.9; for (let k = 0; k < 4; k++) sph(L, 1.1, k % 2 ? '#3f8f4f' : '#56a85e', x + 0.8 * Math.cos(k * 1.6), 5.6 + 0.4 * (k % 2), -14 + 0.6 * Math.sin(k * 1.6)); }
for (let i = 0; i < 6; i++) add(L, new THREE.SphereGeometry(14 + (i % 3) * 4, 20, 12), mat(i % 2 ? '#86c46e' : '#74b65e'), -50 + i * 20, -6, -48, { cast: false });

// ---------------- hero props ----------------
const RED = '#d63a3a', GRN = '#2f8a4c';
const tinSide = ctex('tinSide', 512, 128, (g, w, h) => { g.fillStyle = RED; g.fillRect(0, 0, w, h); g.fillStyle = GRN; g.fillRect(0, 44, w, 40); g.fillStyle = '#f2c14e'; g.fillRect(0, 40, w, 4); g.fillRect(0, 84, w, 4);
  g.fillStyle = '#ffffff'; for (let i = 0; i < 10; i++) { const x = 26 + i * 51; g.beginPath(); for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3; g.moveTo(x, 64); g.lineTo(x + 12 * Math.cos(a), 64 + 12 * Math.sin(a)); } g.lineWidth = 3; g.strokeStyle = '#ffffff'; g.stroke(); } });
export const TIN = { r: 0.12, h: 0.075 };
export const tin = new THREE.Group(); L.add(tin);
add(tin, new THREE.CylinderGeometry(TIN.r, TIN.r, TIN.h, 32, 1, true), mat('#ffffff', tinSide, { side: THREE.DoubleSide }), 0, TIN.h / 2, 0);
add(tin, new THREE.CylinderGeometry(TIN.r, TIN.r, 0.004, 32), mat('#a52a2a'), 0, 0.002, 0);
add(tin, new THREE.TorusGeometry(TIN.r, 0.005, 6, 32), mat('#f2c14e'), 0, TIN.h, 0, { rx: Math.PI / 2 });
add(tin, new THREE.CylinderGeometry(TIN.r - 0.004, TIN.r - 0.004, 0.004, 32), mat('#f4f1ea'), 0, TIN.h - 0.034, 0);   // paper liner
export const fudge = [];
for (let i = 0; i < 9; i++) { const gx = (i % 3) - 1, gz = Math.floor(i / 3) - 1; const m = box(tin, mat('#5a3420'), gx * 0.058 - 0.024, TIN.h - 0.032, gz * 0.058 - 0.024, 0.048, 0.03, 0.048); fudge.push(m); }
// gift tag tied to the tin's front with a green ribbon (plain white tag)
const tag = new THREE.Group(); tag.position.set(0.05, TIN.h * 0.55, TIN.r + 0.012); tin.add(tag);
box(tag, mat('#ffffff'), 0, -0.022, 0, 0.07, 0.044, 0.004, 0, { cast: false }); box(tag, mat(GRN), -0.03, -0.004, -0.004, 0.035, 0.008, 0.006, 0, { cast: false });
add(tag, new THREE.CylinderGeometry(0.005, 0.005, 0.006, 10), mat('#c9ccd2'), 0.008, 0, 0.003, { rx: Math.PI / 2 });
// tin lid (on the trunk carpet, right of Tom, leaning on the side wall)
const lid = new THREE.Group(); lid.position.set(0.55, 0.63, -0.45); lid.rotation.z = 0.5; L.add(lid);
add(lid, new THREE.CylinderGeometry(0.125, 0.125, 0.02, 32), [mat('#ffffff', tinSide), mat(RED), mat(RED)], 0, 0, 0, { rx: Math.PI / 2 });
// ticket book (navy back plate + white pad) and the ticket slip
const slipT = ctex('ticketSlip', 400, 560, (g, w, h) => { g.fillStyle = '#fffdf6'; g.fillRect(0, 0, w, h); g.fillStyle = '#1f2d4f'; g.fillRect(0, 0, w, 86);
  g.fillStyle = '#ffffff'; g.font = SANS(40); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('PARKING NOTICE', w / 2, 46);
  g.strokeStyle = '#c9ccd2'; g.lineWidth = 3; for (const y of [130, 168]) { g.beginPath(); g.moveTo(30, y); g.lineTo(w - 30, y); g.stroke(); }
  g.fillStyle = '#1f2d4f'; g.font = SANS(74); g.fillText('AISLE 25', w / 2, 270);
  g.strokeStyle = '#c8102e'; g.lineWidth = 7; g.strokeRect(30, 212, w - 60, 118);
  g.fillStyle = '#1f2937'; g.font = SANS(50); g.fillText('FINE: $0.00', w / 2, 420);
  g.setLineDash([10, 9]); g.strokeStyle = '#9aa0aa'; g.lineWidth = 4; g.beginPath(); g.moveTo(0, 6); g.lineTo(w, 6); g.stroke(); });
export const SLIP = { w: 0.2, h: 0.28 };
export const slip = reg('ticket slip', 'lot', add(L, new THREE.BoxGeometry(SLIP.w, SLIP.h, 0.004), faceMats('#fffdf6', slipT), 0, 0, 0, { cast: false }));
export const book = new THREE.Group(); L.add(book);
box(book, mat('#1f2d4f'), -0.11, -0.15, -0.012, 0.22, 0.3, 0.01, 0, { cast: false });       // back plate
box(book, mat('#f4f1ea'), -0.1, -0.14, -0.002, 0.2, 0.27, 0.008, 0, { cast: false });       // under-pages
export const bookSlip = add(book, new THREE.BoxGeometry(SLIP.w, SLIP.h, 0.004), faceMats('#fffdf6', slipT), 0, -0.005, 0.009, { cast: false });   // top slip (front face 1.1 cm over the pages)
const LL = { dir: [-0.4, 0.85, 0.6], tgt: [0, 0, -1], lit: [1.44, 1.42, 1.34], shade: [0.6, 0.63, 0.84], lift: [0.03, 0.035, 0.06], bg: '#9ed4f2', sat: 1.08, tint: '#ffffff' };

export const SETS = { lot: { group: L, light: LL } };
const tmpV = new THREE.Vector3();
/** st.tin = {p:[x,y,z], ry, n}; st.book = {p, ry, slip: bool}; st.slip = {p, ry, rx} | null */
export function setWorld(st) {
  const T = st.tin; tin.visible = !!T; if (T) { tin.position.set(...T.p); tin.rotation.set(T.rx || 0, T.ry || 0, T.rz || 0); fudge.forEach((m, i) => { m.visible = i < T.n; }); }
  const B = st.book; book.visible = !!B; if (B) { book.position.set(...B.p); book.rotation.set(B.rx || 0, B.ry || 0, B.rz || 0); bookSlip.visible = !!B.slip; }
  const S = st.slip; slip.visible = !!S; if (S) { slip.position.set(...S.p); slip.rotation.set(S.rx || 0, S.ry || 0, S.rz || 0); }
}
