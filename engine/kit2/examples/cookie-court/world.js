// The People vs. the Cookie Tin — courtroom (reused from examples/courtroom, dressed for the holidays).
// Judge's bench on a platform with a garland + "THE PEOPLE vs. THE COOKIE TIN" placard, seal plaque (no text), witness stand
// (right of the bench), jury box (far right), defense table (left, the cookie tin on trial), prosecution table (right).
// Hero props (3D, one look everywhere): gavel, cookie tin (red, snowflakes, lid off, pastel frosted minis), Exhibit A box
// (Mini Frosted Sugar Cookies), Alyssa's Chocobites box (brown, round chocolate bites).
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import * as P from './paint.js';
import { ctex as ctex0 } from './paint.js';
import { fontsReady } from './ui.js';
// text textures are redrawn once the fonts have loaded (world.js runs before the FontFaces resolve)
const LATE = [];
const ctex = (key, w, h, draw, rep) => { const t = ctex0(key, w, h, draw, rep); LATE.push([t, draw]); return t; };
fontsReady.then(() => { for (const [t, draw] of LATE) { const c = t.image, g = c.getContext('2d'); g.clearRect(0, 0, c.width, c.height); draw(g, c.width, c.height); t.needsUpdate = true; } });
const G = new THREE.Group(); scene.add(G);
export const TEXTPROPS = [];
const WOOD = mat('#ffffff', P.wood('#a8683a', '#7a4524', 'court')), DARK = mat('#ffffff', P.wood('#7a4524', '#5a321a', 'courtd'));
box(G, mat('#ffffff', P.wood('#c98f5a', '#a8703e', 'floor')), -6, -0.1, -5, 12, 0.1, 10, 1.6, { cast: false });
// back wall: cream plaster above dark wood wainscot
box(G, mat('#ffffff', P.plaster('#efe3cf', 'courtw')), -6, 0, -4.7, 12, 7.0, 0.2, 2.5, { cast: false });
box(G, DARK, -6, 4.0, -4.5, 12, 0.18, 0.08, 0, { cast: false }); // crown moulding
box(G, DARK, -6, 0, -4.5, 12, 1.2, 0.06, 0, { cast: false });
for (let i = 0; i < 9; i++) box(G, WOOD, -5.6 + i * 1.3, 0.2, -4.44, 0.9, 0.8, 0.04, 0, { cast: false });
for (const x of [-1.75, 1.45]) box(G, DARK, x, 0, -4.5, 0.3, 4.0, 0.18, 0, { cast: false });
// seal plaque (scales of justice, no text)
const seal = ctex('courtSeal', 256, 256, (g) => { g.fillStyle = '#e9c46a'; g.beginPath(); g.arc(128, 128, 122, 0, 7); g.fill(); g.lineWidth = 10; g.strokeStyle = '#7a4524'; g.stroke();
  g.fillStyle = '#7a4524'; g.fillRect(122, 60, 12, 130); g.fillRect(66, 70, 124, 10); g.fillRect(96, 188, 64, 12);
  for (const x of [72, 184]) { g.beginPath(); g.moveTo(x - 30, 140); g.lineTo(x + 30, 140); g.lineTo(x + 16, 156); g.lineTo(x - 16, 156); g.closePath(); g.fill(); g.lineWidth = 4; g.beginPath(); g.moveTo(x, 78); g.lineTo(x - 28, 140); g.moveTo(x, 78); g.lineTo(x + 28, 140); g.stroke(); } });
add(G, new THREE.CylinderGeometry(0.42, 0.42, 0.05, 40), DARK, 0, 3.3, -4.47, { rx: Math.PI / 2, cast: false });
add(G, new THREE.CircleGeometry(0.4, 40), flat('#ffffff', seal), 0, 3.3, -4.41, { cast: false, recv: false });
// judge's platform + bench (front face z -2.6, top 1.25)
box(G, DARK, -1.3, 0, -4.2, 2.6, 0.35, 1.6, 0, { cast: false });
box(G, WOOD, -1.2, 0, -3.2, 2.4, 1.25, 0.6);
box(G, DARK, -1.25, 1.25, -3.25, 2.5, 0.06, 0.7);
for (const x of [-0.9, -0.1, 0.7]) box(G, DARK, x, 0.25, -2.57, 0.5, 0.75, 0.04, 0, { cast: false });
export const BLOCK = [0.45, 1.31, -2.85];
add(G, new THREE.CylinderGeometry(0.08, 0.09, 0.05, 20), DARK, BLOCK[0], BLOCK[1] + 0.025, BLOCK[2]);
box(G, mat('#2b2e36'), -0.35, 1.31, -2.72, 0.5, 0.1, 0.06);
// case placard mounted on the wall right above the bench (above everyone's heads from every camera, so nobody ever walks across it)
const plTex = ctex('placard', 1024, 256, (g, w, h) => { g.fillStyle = '#fbf3df'; g.fillRect(0, 0, w, h); g.lineWidth = 16; g.strokeStyle = '#7a4524'; g.strokeRect(8, 8, w - 16, h - 16);
  g.fillStyle = '#3b2314'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '84px Archivo, sans-serif'; g.fillText('THE PEOPLE vs.', w / 2, 84); g.fillStyle = '#b3261e'; g.fillText('THE COOKIE TIN', w / 2, 180); });
box(G, DARK, -0.51, 2.44, -4.5, 1.02, 0.3, 0.05, 0, { cast: false });
const placard = add(G, new THREE.PlaneGeometry(0.92, 0.23), flat('#ffffff', plTex), 0, 2.59, -4.42, { cast: false, recv: false });
TEXTPROPS.push({ name: 'placard', obj: placard, set: 'court' });
// garland swagged along the bench top front edge (plain green rope + red/gold baubles, no figures)
const GREEN = mat('#2f7d4a'), GREEN2 = mat('#256b3d');
function garland(x0, x1, y, z, n, sag) {
  const pts = []; for (let i = 0; i <= n * 12; i++) { const t = i / (n * 12), x = x0 + (x1 - x0) * t, ph = (t * n) % 1; pts.push(new THREE.Vector3(x, y - sag * Math.sin(Math.PI * ph), z)); }
  const curve = new THREE.CatmullRomCurve3(pts); add(G, new THREE.TubeGeometry(curve, n * 24, 0.035, 8, false), GREEN, 0, 0, 0);
  for (let i = 0; i < n * 6; i++) { const t = (i + 0.5) / (n * 6), p = curve.getPoint(t); add(G, new THREE.IcosahedronGeometry(0.028, 0), GREEN2, p.x, p.y + 0.012, p.z + 0.012); }
  for (let i = 0; i < n; i++) { const t = (i + 0.5) / n, p = curve.getPoint(t); add(G, new THREE.SphereGeometry(0.035, 14, 10), mat(i % 2 ? '#d4a72c' : '#c0262d'), p.x, p.y - 0.06, p.z + 0.01);
    add(G, new THREE.CylinderGeometry(0.004, 0.004, 0.04, 6), mat('#8a6a2a'), p.x, p.y - 0.02, p.z + 0.01); }
  for (let i = 0; i <= n; i++) add(G, new THREE.SphereGeometry(0.04, 12, 8), mat('#c0262d'), x0 + (x1 - x0) * i / n, y, z + 0.01); // bows/knots at the hang points
}
garland(-1.2, 1.2, 1.22, -2.53, 4, 0.12);
// witness stand (right of the bench): box with a top ledge + chair behind
export const STAND = { x0: 1.42, x1: 2.02, z0: -2.85, z1: -2.3, top: 1.02 };
box(G, WOOD, STAND.x0, 0, STAND.z0, STAND.x1 - STAND.x0, 0.98, STAND.z1 - STAND.z0);
box(G, DARK, STAND.x0 - 0.03, 0.98, STAND.z0 - 0.02, STAND.x1 - STAND.x0 + 0.06, 0.04, STAND.z1 - STAND.z0 + 0.05);
box(G, DARK, STAND.x0 + 0.06, 0.2, STAND.z1 - 0.005, STAND.x1 - STAND.x0 - 0.12, 0.6, 0.035, 0, { cast: false });
box(G, DARK, 1.55, 0.0, -3.25, 0.34, 0.45, 0.34); box(G, DARK, 1.55, 0.45, -3.25, 0.34, 0.5, 0.05);
garland(STAND.x0, STAND.x1, 0.97, STAND.z1 + 0.06, 1, 0.08);
// jury box (far right): low front rail + side rail; jurors stand behind it
box(G, WOOD, 2.35, 0, -1.45, 1.9, 0.95, 0.12);
box(G, DARK, 2.3, 0.95, -1.5, 2.0, 0.05, 0.2);
box(G, WOOD, 2.35, 0, -2.9, 0.1, 0.95, 1.45);
// tables (defense left, prosecution right): top 0.77, front edge z -0.35
function table(x0, papers) { box(G, WOOD, x0, 0.72, -1.0, 1.3, 0.05, 0.65); for (const dx of [0.05, 1.18]) for (const dz of [0.05, 0.53]) box(G, DARK, x0 + dx, 0, -1.0 + dz, 0.07, 0.72, 0.07);
  box(G, DARK, x0 + 0.03, 0.2, -0.43, 1.24, 0.5, 0.04); for (const [px, pz] of papers) box(G, mat('#f7f3ea'), x0 + px, 0.77, pz, 0.26, 0.012, 0.2); }
table(-1.7, [[0.15, -0.85]]); table(0.4, [[0.85, -0.88]]);
// (gallery rail removed: every camera sits in the gallery)
// ---- gavel ----
export const GAVEL = new THREE.Group(); G.add(GAVEL);
add(GAVEL, new THREE.CylinderGeometry(0.045, 0.045, 0.16, 16), DARK, 0, 0.0, 0, { rz: Math.PI / 2 });
add(GAVEL, new THREE.CylinderGeometry(0.05, 0.05, 0.02, 16), WOOD, 0.075, 0, 0, { rz: Math.PI / 2 }); add(GAVEL, new THREE.CylinderGeometry(0.05, 0.05, 0.02, 16), WOOD, -0.075, 0, 0, { rz: Math.PI / 2 });
add(GAVEL, new THREE.CylinderGeometry(0.013, 0.013, 0.26, 10), WOOD, 0, -0.13, 0);
// ---- the cookie tin (on the defense table) ----
const tinSide = ctex('tinSide', 512, 128, (g, w, h) => { g.fillStyle = '#c0262d'; g.fillRect(0, 0, w, h); g.fillStyle = '#e9c46a'; g.fillRect(0, 0, w, 10); g.fillRect(0, h - 10, w, 10);
  g.strokeStyle = '#ffffff'; g.lineWidth = 4; g.lineCap = 'round';
  for (let i = 0; i < 8; i++) { const cx = 32 + i * 64, cy = i % 2 ? 46 : 82, r = 18; for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + r * Math.cos(a), cy + r * Math.sin(a)); g.stroke();
    const bx = cx + r * 0.6 * Math.cos(a), by = cy + r * 0.6 * Math.sin(a); g.beginPath(); g.moveTo(bx, by); g.lineTo(bx + 6 * Math.cos(a + 0.9), by + 6 * Math.sin(a + 0.9)); g.moveTo(bx, by); g.lineTo(bx + 6 * Math.cos(a - 0.9), by + 6 * Math.sin(a - 0.9)); g.stroke(); } } });
const tinTop = ctex('tinTop', 256, 256, (g, w, h) => { g.fillStyle = '#c0262d'; g.beginPath(); g.arc(128, 128, 126, 0, 7); g.fill(); g.strokeStyle = '#e9c46a'; g.lineWidth = 8; g.beginPath(); g.arc(128, 128, 112, 0, 7); g.stroke();
  g.strokeStyle = '#ffffff'; g.lineWidth = 8; g.lineCap = 'round'; for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3; g.beginPath(); g.moveTo(128, 128); g.lineTo(128 + 70 * Math.cos(a), 128 + 70 * Math.sin(a)); g.stroke(); } });
export const TIN = new THREE.Group(); G.add(TIN);
{ const side = mat('#ffffff', tinSide); add(TIN, new THREE.CylinderGeometry(0.15, 0.15, 0.11, 36, 1, true), side, 0, 0.055, 0);
  add(TIN, new THREE.CylinderGeometry(0.15, 0.15, 0.01, 36), mat('#9a1d23'), 0, 0.005, 0);
  add(TIN, new THREE.TorusGeometry(0.15, 0.007, 6, 36), mat('#e9c46a'), 0, 0.11, 0, { rx: Math.PI / 2 });
  add(TIN, new THREE.CylinderGeometry(0.143, 0.143, 0.01, 36), mat('#f3e3c4'), 0, 0.085, 0); // paper liner
  const pastel = ['#f8bbd0', '#bfe3f5', '#fff1a8', '#c8f0c8', '#f8bbd0', '#e3d0f5', '#bfe3f5', '#fff1a8', '#f8bbd0'];
  const spr = ['#e8483f', '#4f8fd6', '#56a85e', '#f2a02c', '#c39be0'];
  const pos = [[0, 0], [0.072, 0.02], [-0.068, 0.03], [0.03, -0.07], [-0.035, -0.065], [0.02, 0.075], [-0.075, -0.02], [0.08, -0.05], [-0.04, 0.08]];
  pos.forEach(([x, z], i) => { const y = 0.1 + (i === 0 ? 0.02 : 0.005 * (i % 3));
    add(TIN, new THREE.CylinderGeometry(0.036, 0.036, 0.014, 18), mat('#e3b979'), x, y, z, { rz: 0.06 * ((i % 3) - 1) });
    add(TIN, new THREE.CylinderGeometry(0.031, 0.033, 0.008, 18), mat(pastel[i]), x, y + 0.01, z);
    for (let k = 0; k < 4; k++) add(TIN, new THREE.BoxGeometry(0.009, 0.004, 0.003), mat(spr[(i + k) % 5]), x + 0.016 * Math.cos(k * 1.7 + i), y + 0.0155, z + 0.016 * Math.sin(k * 1.7 + i), { ry: k + i }); }); }
// lid propped up behind the tin, painted top toward the room
const LID = new THREE.Group(); TIN.add(LID);
add(LID, new THREE.CylinderGeometry(0.155, 0.155, 0.02, 36), mat('#c0262d'), 0, 0, 0);
add(LID, new THREE.CircleGeometry(0.15, 36), flat('#ffffff', tinTop), 0, 0.011, 0, { rx: -Math.PI / 2, cast: false });
LID.rotation.set(Math.PI / 2 - 0.35, 0, 0); LID.position.set(-0.02, 0.16, -0.17);
TIN.position.set(-0.68, 0.77, -0.7);
// ---- Exhibit A: Mini Frosted Sugar Cookies box ----
const exFront = ctex('exFront', 512, 340, (g, w, h) => { g.fillStyle = '#f8bbd0'; g.fillRect(0, 0, w, h); g.fillStyle = '#e8483f'; g.fillRect(0, 0, w, 64);
  g.fillStyle = '#ffffff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '900 44px Archivo, sans-serif'; g.fillText('MINI FROSTED', w / 2, 34);
  g.fillStyle = '#7a1f35'; g.font = '900 56px Archivo, sans-serif'; g.fillText('Sugar Cookies', w / 2, 104);
  const pastel = ['#bfe3f5', '#fff1a8', '#ffffff', '#c8f0c8'], spr = ['#e8483f', '#4f8fd6', '#56a85e', '#f2a02c'];
  for (let i = 0; i < 4; i++) { const cx = 90 + i * 110, cy = 240; g.fillStyle = '#e3b979'; g.beginPath(); g.arc(cx, cy, 46, 0, 7); g.fill(); g.lineWidth = 4; g.strokeStyle = '#7a4524'; g.stroke();
    g.fillStyle = pastel[i]; g.beginPath(); g.arc(cx, cy - 3, 38, 0, 7); g.fill(); for (let k = 0; k < 7; k++) { g.fillStyle = spr[(k + i) % 4]; g.save(); g.translate(cx + 22 * Math.cos(k * 2.3 + i), cy - 3 + 22 * Math.sin(k * 2.3 + i)); g.rotate(k); g.fillRect(-7, -2.5, 14, 5); g.restore(); } } });
export const EXA = new THREE.Group(); G.add(EXA);
{ const side = mat('#f3a6c0'); add(EXA, new THREE.BoxGeometry(0.26, 0.17, 0.06), side, 0, 0, 0);
  const fr = add(EXA, new THREE.PlaneGeometry(0.255, 0.165), flat('#ffffff', exFront), 0, 0, 0.0315, { cast: false, recv: false }); TEXTPROPS.push({ name: 'exA', obj: fr, set: 'court' }); }
// ---- Alyssa's Chocobites box (open top shows the round bites) ----
const chFront = ctex('chFront', 512, 340, (g, w, h) => { g.fillStyle = '#6b3e22'; g.fillRect(0, 0, w, h); g.fillStyle = '#f2c14e'; g.fillRect(0, 0, w, 70);
  g.fillStyle = '#3b2314'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '900 46px Archivo, sans-serif'; g.fillText("ALYSSA'S", w / 2, 37);
  g.fillStyle = '#ffffff'; g.font = '900 64px Archivo, sans-serif'; g.fillText('Chocobites', w / 2, 118);
  for (let i = 0; i < 5; i++) { const cx = 70 + i * 93, cy = 250; g.fillStyle = '#4a2a18'; g.beginPath(); g.arc(cx, cy, 34, 0, 7); g.fill(); g.lineWidth = 4; g.strokeStyle = '#2a160c'; g.stroke(); g.fillStyle = '#8a5a3a'; g.beginPath(); g.arc(cx - 10, cy - 11, 9, 0, 7); g.fill(); }
  g.fillStyle = '#56a85e'; g.beginPath(); g.roundRect(w / 2 - 90, 296, 180, 34, 17); g.fill(); g.fillStyle = '#ffffff'; g.font = '800 24px Archivo, sans-serif'; g.fillText('8g FIBER', w / 2, 314); });
export const CHOCO = new THREE.Group(); G.add(CHOCO); let TAKEN = null;   // the front-left bite Dre borrows
{ const BRN = mat('#5a3420'); const bw = 0.24, bh = 0.16, bd = 0.1;
  add(CHOCO, new THREE.BoxGeometry(bw, 0.006, bd), BRN, 0, -bh / 2 + 0.003, 0);
  add(CHOCO, new THREE.BoxGeometry(bw, bh, 0.006), BRN, 0, 0, -bd / 2 + 0.003);
  for (const sx of [-1, 1]) add(CHOCO, new THREE.BoxGeometry(0.006, bh, bd), BRN, sx * (bw / 2 - 0.003), 0, 0);
  add(CHOCO, new THREE.BoxGeometry(bw, bh, 0.006), BRN, 0, 0, bd / 2 - 0.003);
  const fr = add(CHOCO, new THREE.PlaneGeometry(bw - 0.004, bh - 0.004), flat('#ffffff', chFront), 0, 0, bd / 2 + 0.002, { cast: false, recv: false }); TEXTPROPS.push({ name: 'choco', obj: fr, set: 'court' });
  add(CHOCO, new THREE.BoxGeometry(bw - 0.02, 0.006, bd - 0.02), mat('#f3e3c4'), 0, bh / 2 - 0.03, 0);
  for (let i = 0; i < 8; i++) { const x = -0.08 + (i % 4) * 0.053, z = i < 4 ? -0.02 : 0.022; const b = add(CHOCO, new THREE.SphereGeometry(0.022, 14, 10), mat('#4a2a18'), x, bh / 2 - 0.012, z); if (i === 4) TAKEN = b; } }
EXA.scale.setScalar(1.25); CHOCO.scale.setScalar(1.25);
export const SETS = { court: { group: G, light: { dir: [-0.4, 0.85, 0.5], tgt: [0, 0, -2], lit: [1.42, 1.32, 1.18], shade: [0.62, 0.56, 0.72], lift: [0.04, 0.03, 0.04], bg: '#efe3cf', sat: 1.06, tint: '#ffffff' } } };
const place = (o, v) => { o.visible = !!v; if (v) { o.position.set(v[0], v[1], v[2]); o.rotation.set(v[4] || 0, v[3] || 0, v[5] || 0); } };
export function setWorld(st) {
  GAVEL.visible = !!st.gavel; if (st.gavel) { GAVEL.position.set(st.gavel[0], st.gavel[1], st.gavel[2]); GAVEL.rotation.set(st.gavel[4] || 0, 0, st.gavel[3] || 0); }
  place(EXA, st.exA); place(CHOCO, st.choco); if (TAKEN) TAKEN.visible = !st.taken; TIN.visible = st.tin !== false;
}
