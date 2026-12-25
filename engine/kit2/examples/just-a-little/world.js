// Mom Speaks Fluent "Just a Little" (Dec 26, diabetes) — set: Mom's front porch at the end of a visit, late afternoon (new).
// Group R at the origin. House front wall: front face z -2.0 (x -3..3), door opening x -0.48..0.48 (h 2.1) with white trim 3 cm proud;
// her warm kitchen behind the doorway (floor z -2.2..-4.2, yellow back wall z -4.2, counter + cabinets + pendant lamp, door leaf swung in
// along the left jamb). Porch: plank floor, welcome mat at the threshold, porch lantern left of the door, pine wreath with a red bow right
// of the door, bench right (seat top 0.45, x 1.15..2.25, front edge z -1.55), potted evergreens, side railings + posts, porch ceiling,
// yard + low sun beyond. Hero props (one look throughout): STACK = foil-covered plate with a glass pie dish holding HALF a pie, blue
// snowflake cookie tin (lid ajar, cookies peeking), foil-covered tray; VBOX = Voortman Zero Sugar Oatmeal box (tan/brown, drawn cookie,
// "ZERO SUGAR" band) — text-bearing, registered for the checker.
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import * as P from './paint.js';
import { ctex } from './paint.js';

export const TEXTPROPS = [];
const reg = (name, set, obj, opt = {}) => { TEXTPROPS.push({ name, set, obj, ...opt }); return obj; };
const cyl = (g, r0, r1, h, c, x, y, z, o = {}, seg = 24) => add(g, new THREE.CylinderGeometry(r0, r1, h, seg), typeof c === 'string' ? mat(c) : c, x, y + h / 2, z, o);
const sph = (g, r, c, x, y, z, o = {}) => add(g, new THREE.SphereGeometry(r, 16, 12), typeof c === 'string' ? mat(c) : c, x, y, z, o);
const SANS = (px) => `bold ${px}px "Arial Black", Arial, sans-serif`;

const R = new THREE.Group(); scene.add(R);
// ---- yard beyond the porch (sides) ----
box(R, mat('#7fae5a'), -14, -0.62, -12, 28, 0.1, 24, 0, { cast: false });
for (const [x, z, s] of [[-4.2, -1.0, 1.0], [-5.0, 1.5, 1.3], [4.3, -0.6, 1.1], [5.2, 1.8, 1.4], [-3.6, 3.0, 0.8], [3.7, 3.2, 0.9]]) {
  cyl(R, 0.08 * s, 0.1 * s, 0.9 * s, '#6b4a32', x, -0.52, z);
  add(R, new THREE.ConeGeometry(0.75 * s, 1.9 * s, 14), mat('#3f7a4a'), x, -0.52 + 1.45 * s, z);
  add(R, new THREE.ConeGeometry(0.55 * s, 1.3 * s, 14), mat('#4a8a55'), x, -0.52 + 2.2 * s, z); }
// ---- porch floor (planks) + edge ----
box(R, mat('#ffffff', P.wood('#b98b5e', '#94683f', 'porch')), -2.6, -0.12, -2.05, 5.2, 0.12, 3.4, 1.2, { cast: false });
box(R, mat('#8a6040'), -2.62, -0.6, 1.33, 5.24, 0.48, 0.06, 0, { cast: false });
// ---- house front wall with door opening ----
const sid = ctex('siding', 512, 512, (g, w, h) => { g.fillStyle = '#e9dcc0'; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 32) { g.fillStyle = '#d6c6a6'; g.fillRect(0, y + 26, w, 6); g.fillStyle = '#f2e8d2'; g.fillRect(0, y, w, 4); } });
const wallM = mat('#ffffff', sid);
const DX0 = -0.48, DX1 = 0.48, DH = 2.1;
box(R, wallM, -3.2, 0, -2.2, 3.2 + DX0, 3.0, 0.2, 1.4, { cast: false });
box(R, wallM, DX1, 0, -2.2, 3.2 - DX1, 3.0, 0.2, 1.4, { cast: false });
box(R, wallM, DX0, DH, -2.2, DX1 - DX0, 3.0 - DH, 0.2, 1.4, { cast: false });
// door trim (3 cm proud of the wall face) + threshold
const trim = mat('#f7f4ee');
box(R, trim, DX0 - 0.1, 0, -2.0, 0.1, DH + 0.1, 0.03); box(R, trim, DX1, 0, -2.0, 0.1, DH + 0.1, 0.03); box(R, trim, DX0 - 0.12, DH, -2.0, DX1 - DX0 + 0.24, 0.12, 0.035);
box(R, mat('#8a6a4a'), DX0, 0, -2.2, DX1 - DX0, 0.025, 0.2);
// corner trim boards + wall base
box(R, trim, -3.2, 0, -2.0, 3.2 + DX0 - 0.1, 0.12, 0.03, 0, { cast: false }); box(R, trim, DX1 + 0.1, 0, -2.0, 3.1 - DX1, 0.12, 0.03, 0, { cast: false });
// ---- her kitchen behind the door (warm) ----
const K = new THREE.Group(); R.add(K);
box(K, mat('#ffffff', P.tiles('#e8d3a8', '#c9b07f', 5)), -1.6, -0.1, -4.4, 3.2, 0.1, 2.2, 1.0, { cast: false });
box(K, mat('#ffffff', P.plaster('#f6d27a', 'momk')), -1.6, 0, -4.4, 3.2, 3.0, 0.2, 2.0, { cast: false });
box(K, mat('#ffffff', P.plaster('#efc66c', 'momk2')), -1.6, 0, -4.2, 0.2, 3.0, 2.0, 2.0, { cast: false });
box(K, mat('#ffffff', P.plaster('#efc66c', 'momk3')), 1.4, 0, -4.2, 0.2, 3.0, 2.0, 2.0, { cast: false });
box(K, mat('#f0ebe0'), -1.4, 2.55, -4.2, 2.8, 0.1, 2.0, 0, { cast: false });       // ceiling (just visible)
box(K, mat('#ffffff', P.cabinet('#9bc2a8')), -1.0, 0.08, -4.2, 2.2, 0.82, 0.58);       // counter cabinets
box(K, mat('#e8e0d0'), -1.02, 0.9, -4.22, 2.24, 0.04, 0.62);                           // counter top
box(K, mat('#ffffff', P.cabinet('#9bc2a8')), -1.0, 1.55, -4.2, 2.2, 0.7, 0.34);         // upper cabinets
box(K, mat('#f4c9a0'), -1.0, 0.94, -4.199, 2.2, 0.55, 0.02, 0, { cast: false });       // backsplash (proud of the wall face -4.2)
cyl(K, 0.11, 0.13, 0.03, '#ffffff', -0.15, 0.94, -3.9); cyl(K, 0.13, 0.13, 0.12, '#f2d6a0', -0.15, 0.97, -3.9); cyl(K, 0.133, 0.133, 0.02, '#ffffff', -0.15, 1.09, -3.9); // cake on a stand
cyl(K, 0.012, 0.012, 0.4, '#3b2a24', 0.0, 2.15, -3.6); add(K, new THREE.ConeGeometry(0.16, 0.14, 18, 1, true), mat('#d64545'), 0.0, 2.1, -3.6);
sph(K, 0.06, flat('#fff3c4'), 0.0, 2.04, -3.6);
// door leaf swung in along the left jamb (hinge at DX0, inside)
const leaf = new THREE.Group(); leaf.position.set(DX0 + 0.02, 0, -2.22); leaf.rotation.y = -1.5; R.add(leaf);
box(leaf, mat('#a8433a'), 0, 0.03, -0.02, 0.94, 2.05, 0.045);
for (const y of [0.25, 1.15]) box(leaf, mat('#963a32'), 0.12, y, 0.028, 0.7, 0.7, 0.012);
// ---- welcome mat (no text), lantern, wreath ----
box(R, mat('#c49a62'), -0.45, 0.0, -1.95, 0.9, 0.014, 0.5, 0, { cast: false });
box(R, mat('#8a5a2a'), -0.41, 0.0141, -1.91, 0.82, 0.004, 0.42, 0, { cast: false });
box(R, mat('#c49a62'), -0.37, 0.0185, -1.87, 0.74, 0.004, 0.34, 0, { cast: false });
const LAN = { x: -0.85, y: 1.78 };
box(R, mat('#2b2e36'), LAN.x - 0.05, LAN.y + 0.05, -1.97, 0.1, 0.14, 0.04);          // wall plate
box(R, mat('#2b2e36'), LAN.x - 0.09, LAN.y - 0.14, -1.95, 0.18, 0.03, 0.16);
box(R, flat('#ffe7a0'), LAN.x - 0.07, LAN.y - 0.11, -1.93, 0.14, 0.2, 0.12);
add(R, new THREE.ConeGeometry(0.12, 0.08, 4), mat('#2b2e36'), LAN.x, LAN.y + 0.13, -1.87, { ry: Math.PI / 4 });
export const WREATH = { x: 1.08, y: 1.98 };
{ const wg = new THREE.Group(); wg.position.set(WREATH.x, WREATH.y, -1.93); R.add(wg);
  add(wg, new THREE.TorusGeometry(0.15, 0.05, 10, 26), mat('#2f6b3a'), 0, 0, 0);
  for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; add(wg, new THREE.ConeGeometry(0.03, 0.09, 5), mat(i % 2 ? '#3f8a4a' : '#24592f'), Math.cos(a) * 0.15, Math.sin(a) * 0.15, 0.035, { rz: a + Math.PI / 2 + 0.6 }); }
  for (let i = 0; i < 5; i++) { const a = i * 1.3 + 0.4; sph(wg, 0.018, '#c62828', Math.cos(a) * 0.17, Math.sin(a) * 0.17, 0.055); }
  for (const s of [-1, 1]) add(wg, new THREE.ConeGeometry(0.045, 0.1, 4), mat('#d32f2f'), s * 0.045, -0.15, 0.07, { rz: s * Math.PI / 2 });
  sph(wg, 0.025, '#b71c1c', 0, -0.15, 0.075);
  for (const s of [-1, 1]) box(wg, mat('#d32f2f'), s * 0.03 - 0.012, -0.27, 0.06, 0.024, 0.11, 0.01, 0, { rz: s * 0.25 }); }
// ---- bench (right) ----
export const BENCH = { x0: 1.15, x1: 2.25, top: 0.45, zb: -1.95, zf: -1.55 };
{ const wd = mat('#ffffff', P.wood('#5f7f6a', '#4a6655', 'bench'));
  box(R, wd, BENCH.x0, BENCH.top - 0.05, BENCH.zb, BENCH.x1 - BENCH.x0, 0.05, BENCH.zf - BENCH.zb);
  box(R, wd, BENCH.x0, BENCH.top + 0.08, BENCH.zb - 0.0, BENCH.x1 - BENCH.x0, 0.45, 0.04);
  for (const x of [BENCH.x0 + 0.04, BENCH.x1 - 0.09]) for (const z of [BENCH.zb + 0.02, BENCH.zf - 0.07]) box(R, mat('#3f5547'), x, 0, z, 0.05, BENCH.top - 0.05, 0.05);
  for (const x of [BENCH.x0, BENCH.x1 - 0.05]) box(R, mat('#3f5547'), x, BENCH.top, BENCH.zb + 0.04, 0.05, 0.22, 0.36); }
// ---- potted evergreens ----
function pot(x, z, s = 1) { cyl(R, 0.16 * s, 0.12 * s, 0.3 * s, '#c4673f', x, 0, z); cyl(R, 0.17 * s, 0.17 * s, 0.04 * s, '#b05a35', x, 0.28 * s, z);
  add(R, new THREE.ConeGeometry(0.2 * s, 0.5 * s, 12), mat('#2f6b3a'), x, 0.52 * s, z); add(R, new THREE.ConeGeometry(0.15 * s, 0.38 * s, 12), mat('#3a7a45'), x, 0.78 * s, z); }
pot(-1.25, -1.72, 1.1); pot(2.45, -1.6, 1.0); pot(-2.3, -1.7, 1.2);
// ---- side railings + posts + porch ceiling ----
const rail = mat('#f7f4ee');
for (const x of [-2.55, 2.55]) {
  box(R, rail, x - 0.04, 0.86, -2.0, 0.08, 0.06, 3.2); box(R, rail, x - 0.04, 0.08, -2.0, 0.08, 0.05, 3.2);
  for (let z = -1.9; z < 1.2; z += 0.16) box(R, rail, x - 0.02, 0.13, z, 0.04, 0.73, 0.04); }
for (const x of [-2.6, 2.5]) box(R, rail, x, 0, 1.15, 0.12, 2.75, 0.12);
box(R, mat('#f2ede4'), -2.8, 2.75, -2.0, 5.6, 0.08, 3.4, 0, { cast: false });
box(R, rail, -2.8, 2.6, 1.15, 5.6, 0.16, 0.12);

// ================= hero props =================
// stack: plate (held level) + top group (tin, tray) that can wobble
export const PLATE_R = 0.17, PLATE_H = 0.03, TIN_R = 0.13, TIN_H = 0.1, TRAY = { w: 0.3, d: 0.2, h: 0.06 };
const foil = mat('#cfd4da'), foilD = mat('#b3b9c2');
function makePlate() { const g = new THREE.Group();
  cyl(g, PLATE_R, PLATE_R * 0.85, PLATE_H, foil, 0, 0, 0, {}, 32);
  cyl(g, 0.145, 0.13, 0.045, mat('#cfe6ee'), 0, PLATE_H, 0, {}, 32);   // glass dish
  // half pie (back half; cut face toward the camera shows the filling)
  const crust = mat('#d9a35a'), fill = mat('#9a5a2a');
  add(g, new THREE.CylinderGeometry(0.128, 0.122, 0.05, 28, 1, false, Math.PI / 2, Math.PI), crust, 0, PLATE_H + 0.03, 0);
  add(g, new THREE.BoxGeometry(0.25, 0.04, 0.006), fill, 0, PLATE_H + 0.028, 0.003);
  add(g, new THREE.BoxGeometry(0.256, 0.012, 0.007), crust, 0, PLATE_H + 0.052, 0.003);
  return g; }
function makeTin() { const g = new THREE.Group();
  const side = ctex('tinSide', 512, 128, (c, w, h) => { c.fillStyle = '#2f62b0'; c.fillRect(0, 0, w, h); c.fillStyle = '#e8eef8'; c.fillRect(0, 8, w, 6); c.fillRect(0, h - 14, w, 6);
    c.strokeStyle = '#ffffff'; c.lineWidth = 4; for (let i = 0; i < 8; i++) { const x = 32 + i * 64, y = h / 2 + (i % 2 ? 10 : -8); for (let k = 0; k < 3; k++) { const a = k * Math.PI / 3; c.beginPath(); c.moveTo(x - 16 * Math.cos(a), y - 16 * Math.sin(a)); c.lineTo(x + 16 * Math.cos(a), y + 16 * Math.sin(a)); c.stroke(); } } });
  const top = ctex('tinTop', 256, 256, (c, w, h) => { c.fillStyle = '#2f62b0'; c.fillRect(0, 0, w, h); c.strokeStyle = '#ffffff'; c.lineWidth = 6;
    for (const [x, y, r] of [[128, 128, 50], [60, 70, 22], [196, 70, 22], [60, 190, 22], [196, 190, 22]]) for (let k = 0; k < 3; k++) { const a = k * Math.PI / 3; c.beginPath(); c.moveTo(x - r * Math.cos(a), y - r * Math.sin(a)); c.lineTo(x + r * Math.cos(a), y + r * Math.sin(a)); c.stroke(); } });
  cyl(g, TIN_R, TIN_R, TIN_H - 0.02, [mat('#ffffff', side), mat('#2f62b0'), mat('#2f62b0')], 0, 0, 0, {}, 32);
  // cookies peeking under the ajar lid
  for (const [x, z] of [[-0.05, 0.02], [0.03, 0.05], [0.07, -0.02]]) cyl(g, 0.04, 0.04, 0.014, '#c98a4a', x, TIN_H - 0.024, z, { rz: 0.1 }, 16);
  const lid = new THREE.Group(); lid.position.set(-TIN_R, TIN_H - 0.02, 0); lid.rotation.z = 0.16; g.add(lid);
  cyl(lid, TIN_R + 0.006, TIN_R + 0.006, 0.026, [mat('#2a58a0'), mat('#ffffff', top), mat('#2a58a0')], TIN_R, 0, 0, {}, 32);
  return g; }
function makeTray() { const g = new THREE.Group();
  box(g, foilD, -TRAY.w / 2, 0, -TRAY.d / 2, TRAY.w, TRAY.h - 0.015, TRAY.d);
  box(g, foil, -TRAY.w / 2 - 0.01, TRAY.h - 0.02, -TRAY.d / 2 - 0.01, TRAY.w + 0.02, 0.012, TRAY.d + 0.02);
  for (let i = 0; i < 6; i++) add(g, new THREE.BoxGeometry(0.06, 0.012, 0.05), foil, -0.11 + i * 0.045, TRAY.h - 0.005, (i % 2 ? 0.03 : -0.03), { ry: i * 0.7, rz: 0.12 * (i % 2 ? 1 : -1) });
  return g; }
// one shared look: the same three builders make the held set and the bench set
export const stack = new THREE.Group(); R.add(stack);              // positioned by setWorld: plate center bottom
export const sPlate = makePlate(); stack.add(sPlate);
export const sTop = new THREE.Group(); stack.add(sTop);           // pivot at the plate's top
export const sTin = makeTin(); export const sTray = makeTray(); R.add(sTin); R.add(sTray);
// Voortman box
export const VBOX = { w: 0.24, h: 0.3, d: 0.07 };
const vfront = ctex('voortman', 384, 480, (g, w, h) => {
  g.fillStyle = '#d9b27c'; g.fillRect(0, 0, w, h); g.fillStyle = '#6b3e22'; g.fillRect(0, 0, w, 96);
  g.fillStyle = '#f7ead2'; g.font = SANS(54); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('OATMEAL', w / 2, 52);
  g.fillStyle = '#3f8a4a'; g.fillRect(0, 118, w, 74); g.fillStyle = '#ffffff'; g.font = SANS(50); g.fillText('ZERO SUGAR', w / 2, 158);
  // drawn oatmeal cookie
  g.fillStyle = '#c98a4a'; g.beginPath(); g.arc(w / 2, 330, 104, 0, 7); g.fill(); g.lineWidth = 8; g.strokeStyle = '#8a5a2a'; g.stroke();
  g.fillStyle = '#a8703a'; for (const [x, y, r] of [[-40, -30, 14], [30, -50, 11], [50, 20, 15], [-20, 40, 12], [10, 0, 10], [-60, 20, 9], [60, -10, 8]]) { g.beginPath(); g.ellipse(w / 2 + x, 330 + y, r, r * 0.7, 0.5, 0, 7); g.fill(); }
  g.fillStyle = '#efd3a0'; for (const [x, y] of [[-10, -60], [40, 40], [-50, -5], [20, 70], [70, 30]]) { g.beginPath(); g.ellipse(w / 2 + x, 330 + y, 9, 5, 1, 0, 7); g.fill(); }
  g.fillStyle = '#6b3e22'; g.fillRect(0, h - 20, w, 20); });
export const vbox = new THREE.Group(); R.add(vbox);
reg('voortman box', 'porch', add(vbox, new THREE.BoxGeometry(VBOX.w, VBOX.h, VBOX.d), [mat('#c99f68'), mat('#c99f68'), mat('#6b3e22'), mat('#c99f68'), mat('#ffffff', vfront), mat('#c99f68')], 0, VBOX.h / 2, 0));

const LR = { dir: [0.75, 0.55, 0.65], tgt: [0, 0, -1.4], lit: [1.42, 1.26, 1.04], shade: [0.62, 0.55, 0.7], lift: [0.05, 0.035, 0.05], bg: '#f3b98a', sat: 1.08, tint: '#ffffff' };
export const SETS = { porch: { group: R, light: LR } };
const place = (o, p) => { if (!p) { o.visible = false; return; } o.visible = true; o.position.set(p[0], p[1], p[2]); o.rotation.set(0, p[4] ?? 0, p[3] ?? 0); };
/** st.plate / st.tin / st.tray / st.box = [x, y, z, rz?, ry?] world positions (bottom center) or null; st.wob = wobble angle of tin+tray about the plate top */
export function setWorld(st, f) {
  place(stack, st.plate);
  // tin + tray ride on the plate when stacked (st.stacked), else free
  const top = st.plate ? [st.plate[0], st.plate[1] + PLATE_H + 0.045, st.plate[2]] : null;
  if (st.stacked && top) {
    const wob = st.wob || 0, s = Math.sin(wob), c = Math.cos(wob);
    const at = (h) => [top[0] - s * h, top[1] + c * h, top[2], wob];
    if (st.stacked >= 1) place(sTin, at(0)); if (st.stacked >= 2) place(sTray, at(TIN_H + 0.008));
    if (st.stacked < 2) place(sTray, st.tray ?? null);
  } else { place(sTin, st.tin ?? null); place(sTray, st.tray ?? null); }
  place(vbox, st.box ?? null);
}
