// Operation: Blue Tin (Dec 24, cutting, HEIST) — holiday living room at evening (adapted from nog-sommelier's party room).
// Secular decor only: tree with lights/ornaments + a red bow topper (no star), garland + string lights, wrapped gifts, fireplace
// with stockings. Layout (floor y 0, back wall face z -3.0):
//   tree x -1.6 z -2.3 · fireplace x -0.25 on the back wall · window x 0.85..1.75 · recliner centre x 1.0, seat 0.47, front edge z -1.55
//   side table (round, top 0.6) at x 0.25 z -1.75 holding Grandma's round BLUE tin (hero prop, lid "BUTTER COOKIES")
//   coffee table x -0.85..0.05, z -1.1..-0.6 (top 0.42) on a rug. Dana starts at x -1.1 z -0.35 and tiptoes around the coffee
//   table's left end and behind it to x -0.22 z -1.4 (left of the side table).
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import * as P from './paint.js';
import { ctex } from './paint.js';

const G = new THREE.Group(); scene.add(G);
export const TEXTPROPS = [];
const reg = (name, set, obj, opt = {}) => { TEXTPROPS.push({ name, set, obj, ...opt }); return obj; };
const cyl = (g, r0, r1, h, c, x, y, z, o = {}, seg = 24) => add(g, new THREE.CylinderGeometry(r0, r1, h, seg), typeof c === 'string' ? mat(c) : c, x, y + h / 2, z, o);
const sph = (g, r, c, x, y, z, o = {}) => add(g, new THREE.SphereGeometry(r, 14, 10), typeof c === 'string' ? mat(c) : c, x, y, z, o);

export const RECL = { x: 1.0, z: -1.55, seat: 0.47 };          // recliner seat front edge
export const STAB = { x: 0.25, z: -1.75, top: 0.6 };           // side table
export const TIN = [STAB.x, STAB.top, STAB.z];                 // tin bottom centre
export const TIN_R = 0.14, TIN_H = 0.09, LID_R = 0.148, LID_H = 0.032;
export const CT = { x0: -0.7, x1: 0.15, z0: -1.1, z1: -0.6, top: 0.42 };

// ---- floor, walls ----
box(G, mat('#ffffff', P.wood('#8a5a3a', '#4a2e1c', 'btfloor')), -4, -0.1, -6, 8, 0.1, 11, 1.2, { cast: false });
const paper = ctex('btpaper', 512, 512, (g, w, h) => {
  g.fillStyle = '#2f5a48'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#356250'; for (let i = 0; i < 8; i++) g.fillRect(i * 64, 0, 28, h);
  g.fillStyle = 'rgba(242,209,107,0.32)'; for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { g.beginPath(); g.arc(i * 64 + 46, j * 64 + 32, 4, 0, 7); g.fill(); }
});
const WP = mat('#ffffff', paper);
export const FX = 0.35, WX0 = 1.45, WX1 = 2.25; // fireplace centre (right of Dana's lid spot, so she never stands in front of the fire); window x WX0..WX1
box(G, WP, -4, 0, -3.2, 4 + WX0, 3, 0.2, 1.0, { cast: false });
box(G, WP, WX1, 0, -3.2, 4.4 - WX1, 3, 0.2, 1.0, { cast: false });
box(G, WP, WX0, 0, -3.2, WX1 - WX0, 0.95, 0.2, 1.0, { cast: false });
box(G, WP, WX0, 2.2, -3.2, WX1 - WX0, 0.8, 0.2, 1.0, { cast: false });
box(G, mat('#27493b'), -3.0, 0, -6, 0.2, 3, 11, 0, { cast: false }); box(G, mat('#27493b'), 3.2, 0, -6, 0.2, 3, 11, 0, { cast: false });
box(G, mat('#2a2024'), -4, 2.95, -6, 8.4, 0.1, 11, 0, { cast: false });
box(G, mat('#f4ecd8'), -3.0, 0, -3.0, 6.2, 0.12, 0.035, 0, { cast: false });   // baseboard 3.5 cm proud
// window: evening sky (dusk), snow on the ground, a few lit houses; white frame 4 cm proud
const dusk = ctex('btdusk', 256, 340, (g, w, h) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#1b2350'); gr.addColorStop(0.65, '#4a4f8c'); gr.addColorStop(1, '#c98a9a'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = '#2a2f55'; for (const [x, y, ww, hh] of [[10, 230, 70, 60], [120, 215, 90, 75], [200, 240, 60, 50]]) { g.fillRect(x, y, ww, hh); g.beginPath(); g.moveTo(x - 6, y); g.lineTo(x + ww / 2, y - 30); g.lineTo(x + ww + 6, y); g.fill(); }
  g.fillStyle = '#ffd27a'; for (const [x, y] of [[30, 250], [150, 240], [180, 240], [220, 262]]) g.fillRect(x, y, 14, 14);
  g.fillStyle = '#eef2fb'; g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w; x += 16) g.lineTo(x, h - 34 - 10 * Math.sin(x * 0.04)); g.lineTo(w, h); g.fill();
  g.fillStyle = '#ffffff'; for (let i = 0; i < 50; i++) { g.beginPath(); g.arc((i * 73) % w, (i * 131) % (h - 120), 1.5 + (i % 3), 0, 7); g.fill(); }
});
add(G, new THREE.PlaneGeometry(0.9, 1.25), flat('#ffffff', dusk), WX0 + 0.4, 1.575, -3.12, { cast: false, recv: false });
for (const [x, y, w, h] of [[-0.04, 0.91, 0.88, 0.06], [-0.04, 2.18, 0.88, 0.06], [-0.04, 0.91, 0.06, 1.33], [0.78, 0.91, 0.06, 1.33], [0.38, 0.91, 0.04, 1.33], [-0.04, 1.55, 0.88, 0.04]]) box(G, mat('#f4f1ea'), WX0 + x, y, -3.04, w, h, 0.08, 0, { cast: false });
box(G, mat('#f4f1ea'), WX0 - 0.08, 0.86, -3.0, 0.96, 0.05, 0.14, 0, { cast: false });
// garland + string lights along the top of the back wall
const garl = mat('#2f6b45');
for (let i = 0; i < 24; i++) { const x = -2.9 + i * 0.26; sph(G, 0.07, garl, x, 2.62 - 0.08 * Math.sin((i % 6) / 6 * Math.PI), -2.9, { cast: false }); }
const BULB = ['#ffd84a', '#e8483f', '#5fd0e8', '#7cc36a', '#f06ea9'];
for (let i = 0; i < 23; i++) { const x = -2.77 + i * 0.26; add(G, new THREE.SphereGeometry(0.032, 8, 6), flat(BULB[i % 5]), x, 2.52 - 0.08 * Math.sin((i % 6) / 6 * Math.PI), -2.83, { cast: false, recv: false }); }

// ---- fireplace (brick surround 0.3 m proud of the wall), mantel, stockings, fire ----
const brick = ctex('btbrick', 256, 256, (g, w, h) => { g.fillStyle = '#e9e1d6'; g.fillRect(0, 0, w, h); g.fillStyle = '#a8553f';
  for (let r = 0; r < 8; r++) for (let c = 0; c < 5; c++) g.fillRect(c * 56 + (r % 2 ? 28 : 0) - 26, r * 32 + 3, 52, 26); });
box(G, mat('#ffffff', brick), FX - 0.62, 0, -3.0, 1.24, 1.12, 0.3, 0.9, { cast: false });
box(G, mat('#1a1214'), FX - 0.3, 0.06, -2.7, 0.6, 0.6, 0.035, 0, { cast: false });            // firebox opening panel, 3.5 cm proud
box(G, mat('#3a2a22'), FX - 0.66, 0, -2.66, 1.32, 0.06, 0.25, 0, { cast: false });          // hearth
for (const [dx, h, c] of [[-0.12, 0.3, '#ff8a1a'], [0.0, 0.38, '#ffb347'], [0.12, 0.28, '#ff8a1a'], [-0.05, 0.2, '#ffd84a'], [0.07, 0.18, '#ffd84a']])
  add(G, new THREE.ConeGeometry(0.07, h, 10), flat(c), FX + dx, 0.12 + h / 2, -2.6, { cast: false, recv: false });
for (const dx of [-0.14, 0.02, 0.15]) add(G, new THREE.CylinderGeometry(0.03, 0.03, 0.34, 10), mat('#5a3b22'), FX + dx * 0.5, 0.1, -2.58, { rz: Math.PI / 2, ry: dx * 3 });
box(G, mat('#6b4a2e'), FX - 0.72, 1.12, -3.0, 1.44, 0.07, 0.42, 0, {});                        // mantel shelf (front edge z -2.58)
for (let i = 0; i < 10; i++) sph(G, 0.05, garl, FX - 0.66 + i * 0.147, 1.13 - 0.04 * Math.sin(i * 0.9), -2.54, { cast: false });
for (let i = 0; i < 9; i++) add(G, new THREE.SphereGeometry(0.025, 8, 6), flat(BULB[(i + 2) % 5]), FX - 0.6 + i * 0.15, 1.08 - 0.03 * Math.sin(i), -2.5, { cast: false, recv: false });
const stocking = (x, c, cuff) => { box(G, mat(c), x - 0.06, 0.72, -2.52, 0.12, 0.3, 0.05, 0, { cast: false }); box(G, mat(c), x - 0.06, 0.72, -2.52, 0.2, 0.1, 0.05, 0, { cast: false });
  box(G, mat(cuff), x - 0.075, 0.98, -2.53, 0.15, 0.08, 0.07, 0, { cast: false }); };
stocking(FX - 0.42, '#d23a3a', '#ffffff'); stocking(FX - 0.05, '#2f7a4a', '#ffffff'); stocking(FX + 0.32, '#d23a3a', '#f2c14e');
// mantel decor: two small wrapped boxes and a plain green garland bowl (no candles)
box(G, mat('#4f8fd6'), FX - 0.55, 1.19, -2.85, 0.16, 0.14, 0.14); box(G, mat('#ffffff'), FX - 0.48, 1.19, -2.855, 0.02, 0.145, 0.15, 0, { cast: false });
box(G, mat('#f2c14e'), FX + 0.38, 1.19, -2.85, 0.14, 0.18, 0.14); box(G, mat('#e8483f'), FX + 0.44, 1.19, -2.855, 0.02, 0.185, 0.15, 0, { cast: false });

// ---- tree (left back) with lights, ornaments, red bow topper; gifts ----
const TX = -1.6, TZ = -2.3;
cyl(G, 0.07, 0.08, 0.25, '#5a3b22', TX, 0, TZ);
for (const [y, r, h] of [[0.2, 0.68, 0.72], [0.66, 0.55, 0.66], [1.08, 0.42, 0.58], [1.46, 0.28, 0.48]]) add(G, new THREE.ConeGeometry(r, h, 20), mat('#2f7a4a'), TX, y + h / 2, TZ);
const ORN = ['#e8483f', '#f2c14e', '#4f8fd6', '#f06ea9', '#ffffff'];
for (let i = 0; i < 18; i++) { const t = i / 18, y = 0.35 + t * 1.4, r = 0.62 * (1 - t * 0.82) + 0.02, a = i * 2.4; sph(G, 0.045, ORN[i % 5], TX + r * Math.sin(a), y, TZ + r * Math.cos(a), { cast: false }); }
for (let i = 0; i < 22; i++) { const t = i / 22, y = 0.3 + t * 1.45, r = 0.6 * (1 - t * 0.8) + 0.03, a = i * 1.7 + 0.8; add(G, new THREE.SphereGeometry(0.022, 8, 6), flat(BULB[i % 5]), TX + r * Math.sin(a), y, TZ + r * Math.cos(a), { cast: false, recv: false }); }
sph(G, 0.07, '#d23a3a', TX, 1.98, TZ, { cast: false });                       // topper: a big red bauble with a bow
for (const s of [-1, 1]) add(G, new THREE.ConeGeometry(0.06, 0.12, 8), mat('#d23a3a'), TX + s * 0.08, 2.05, TZ, { rz: s * Math.PI / 2, cast: false });
for (const [x, z, s, c, rb] of [[-2.1, -2.0, 0.3, '#e8483f', '#f2c14e'], [-1.3, -1.95, 0.26, '#4f8fd6', '#ffffff'], [-1.75, -1.85, 0.22, '#f2c14e', '#e8483f'], [-2.35, -2.5, 0.24, '#7cc36a', '#e8483f']]) {
  box(G, mat(c), x - s / 2, 0, z - s / 2, s, s * 0.8, s); box(G, mat(rb), x - 0.025, 0, z - s / 2 - 0.005, 0.05, s * 0.8 + 0.006, s + 0.01, 0, { cast: false }); }
// floor lamp right of the window
cyl(G, 0.012, 0.012, 1.55, '#2a2230', 2.6, 0, -2.75); cyl(G, 0.16, 0.18, 0.03, '#2a2230', 2.6, 0, -2.75);
add(G, new THREE.CylinderGeometry(0.14, 0.24, 0.3, 20, 1, true), flat('#ffe1a3'), 2.6, 1.62, -2.75);

// ---- rug + coffee table (magazines, bowl of clementines, a mug) ----
box(G, mat('#ffffff', P.carpet('#b3263f')), -1.45, 0, -1.65, 2.1, 0.008, 1.7, 1.4, { cast: false });
const WD = mat('#ffffff', P.wood('#9a6a44', '#5a3a24', 'btct'));
box(G, WD, CT.x0, CT.top - 0.05, CT.z0, CT.x1 - CT.x0, 0.05, CT.z1 - CT.z0, 0.8);
for (const [x, z] of [[CT.x0 + 0.05, CT.z0 + 0.05], [CT.x1 - 0.05, CT.z0 + 0.05], [CT.x0 + 0.05, CT.z1 - 0.05], [CT.x1 - 0.05, CT.z1 - 0.05]]) box(G, mat('#5a3a24'), x - 0.025, 0, z - 0.025, 0.05, CT.top - 0.05, 0.05);
box(G, mat('#4f8fd6'), -0.55, CT.top, -0.95, 0.22, 0.012, 0.28, 0, { ry: 0.2 }); box(G, mat('#f2c14e'), -0.53, CT.top + 0.012, -0.93, 0.2, 0.012, 0.26, 0, { ry: -0.1 });
cyl(G, 0.11, 0.07, 0.06, '#e7e0d2', -0.1, CT.top, -0.85); for (let i = 0; i < 5; i++) sph(G, 0.035, '#f28c28', -0.14 + (i % 3) * 0.04, CT.top + 0.075 + (i > 2 ? 0.03 : 0), -0.87 + (i % 2) * 0.04);
cyl(G, 0.04, 0.04, 0.09, '#d23a3a', 0.08, CT.top, -0.75);

// ---- recliner (brown leather, faces the camera) ----
const LEA = mat('#ffffff', P.plaster('#7a4a2e', 'btlea')), LEA2 = mat('#6a3e26');
{ const x = RECL.x, z = RECL.z, s = RECL.seat;
  box(G, LEA2, x - 0.33, 0.06, z - 0.78, 0.66, s - 0.14, 0.76);                  // base
  box(G, LEA, x - 0.31, s - 0.1, z - 0.76, 0.62, 0.1, 0.74);                     // seat cushion (top = seat height)
  box(G, LEA, x - 0.34, s - 0.22, z - 0.02, 0.68, 0.14, 0.04, 0, { cast: false }); // folded footrest panel at the front
  for (const sd of [-1, 1]) { box(G, LEA, x + sd * 0.42 - 0.08, 0.06, z - 0.8, 0.16, 0.62, 0.8); box(G, LEA, x + sd * 0.42 - 0.09, 0.66, z - 0.82, 0.18, 0.06, 0.84); }
  box(G, LEA, x - 0.38, 0.06, z - 1.02, 0.76, 1.08, 0.24, 0, { rx: -0.12 });     // back (slightly reclined)
  box(G, LEA2, x - 0.3, 0.86, z - 0.86, 0.6, 0.22, 0.1, 0, { rx: -0.12 });        // head cushion
  box(G, mat('#3a2418'), x - 0.36, 0, z - 0.8, 0.72, 0.06, 0.82);                // plinth
  // knitted throw over the back (red/white)
  box(G, mat('#ffffff', ctex('btthrow', 64, 64, (g) => { g.fillStyle = '#c0392b'; g.fillRect(0, 0, 64, 64); g.fillStyle = '#ffffff'; for (let i = 0; i < 4; i++) g.fillRect(0, i * 16 + 6, 64, 4); })), x - 0.3, 1.0, z - 1.0, 0.6, 0.18, 0.08, 0, { rx: -0.12 });
}

// ---- side table (round) ----
cyl(G, 0.22, 0.22, 0.03, WD, STAB.x, STAB.top - 0.03, STAB.z, {}, 32);
cyl(G, 0.025, 0.03, STAB.top - 0.03, '#5a3a24', STAB.x, 0, STAB.z);
cyl(G, 0.15, 0.17, 0.03, '#5a3a24', STAB.x, 0, STAB.z);
// Grandpa's reading glasses case + TV remote? keep it clear: only a coaster on the far side
cyl(G, 0.045, 0.045, 0.008, '#c9a36a', STAB.x + 0.14, STAB.top, STAB.z - 0.1);

// ---- Grandma's BLUE tin (hero prop). Open-top body (double-sided walls, inner floor), sewing supplies inside, lid separate ----
const TINB = new THREE.Group(); G.add(TINB); TINB.position.set(...TIN);
const BLUEM = mat('#1f4f9e', null, { side: THREE.DoubleSide });
const bandT = ctex('btband', 512, 64, (g, w, h) => { g.fillStyle = '#1f4f9e'; g.fillRect(0, 0, w, h); g.fillStyle = '#ffffff';
  for (let i = 0; i < 32; i++) { g.beginPath(); g.arc(i * 16 + 8, 10, 6, 0, Math.PI); g.fill(); g.beginPath(); g.arc(i * 16 + 8, h - 10, 6, Math.PI, 7); g.fill(); }
  g.fillStyle = '#e9c46a'; g.fillRect(0, h / 2 - 3, w, 6); });
add(TINB, new THREE.CylinderGeometry(TIN_R, TIN_R, TIN_H, 40, 1, true), mat('#ffffff', bandT, { side: THREE.DoubleSide }), 0, TIN_H / 2, 0);
add(TINB, new THREE.CircleGeometry(TIN_R - 0.002, 40), mat('#16397a'), 0, 0.012, 0, { rx: -Math.PI / 2, cast: false });
add(TINB, new THREE.TorusGeometry(TIN_R, 0.004, 6, 40), mat('#e9c46a'), 0, TIN_H, 0, { rx: Math.PI / 2, cast: false });  // rolled rim
add(TINB, new THREE.CylinderGeometry(TIN_R, TIN_R, 0.012, 40), BLUEM, 0, 0.006, 0);
// sewing supplies: thread spools, red pin cushion with pins, buttons, scissors, measuring tape
const spool = (x, z, c, ry = 0, lay = false) => { const s = new THREE.Group(); TINB.add(s); s.position.set(x, 0.012, z); s.rotation.set(lay ? Math.PI / 2 : 0, ry, 0);
  if (lay) s.position.y = 0.035;
  add(s, new THREE.CylinderGeometry(0.022, 0.022, 0.006, 16), mat('#e9d7b4'), 0, 0.003, 0); add(s, new THREE.CylinderGeometry(0.02, 0.02, 0.04, 16), mat(c), 0, 0.026, 0);
  add(s, new THREE.CylinderGeometry(0.022, 0.022, 0.006, 16), mat('#e9d7b4'), 0, 0.049, 0); add(s, new THREE.CylinderGeometry(0.006, 0.006, 0.054, 8), mat('#5a3a24'), 0, 0.027, 0); };
spool(-0.075, -0.05, '#e8483f'); spool(-0.03, -0.085, '#2f9e5a'); spool(0.02, -0.09, '#f2c14e'); spool(0.068, -0.06, '#7b4fd6');
spool(-0.09, 0.01, '#4f8fd6'); spool(0.05, 0.065, '#f06ea9', 0.6, true);
{ const pc = new THREE.Group(); TINB.add(pc); pc.position.set(0.035, 0.012, -0.012);                                  // red tomato pin cushion
  add(pc, new THREE.SphereGeometry(0.045, 18, 12), mat('#d42a2a'), 0, 0.03, 0, { cast: false }).scale.set(1, 0.7, 1);
  add(pc, new THREE.ConeGeometry(0.018, 0.02, 6), mat('#2f9e5a'), 0, 0.064, 0, { cast: false });
  for (let i = 0; i < 7; i++) { const a = i * 0.9, r = 0.03; add(pc, new THREE.CylinderGeometry(0.0015, 0.0015, 0.03, 4), mat('#d9dde3'), r * Math.cos(a), 0.06, r * Math.sin(a), { rz: 0.5 * Math.cos(a), rx: -0.5 * Math.sin(a), cast: false });
    add(pc, new THREE.SphereGeometry(0.0055, 8, 6), mat(['#f2c14e', '#4f8fd6', '#ffffff', '#7cc36a'][i % 4]), r * 1.45 * Math.cos(a), 0.072, r * 1.45 * Math.sin(a), { cast: false }); } }
for (const [x, z, c] of [[-0.04, 0.03, '#f2c14e'], [-0.015, 0.05, '#ffffff'], [-0.055, 0.06, '#e8483f'], [0.0, 0.09, '#4f8fd6'], [-0.085, 0.07, '#7cc36a'], [0.09, 0.01, '#ffffff']]) {  // buttons
  add(TINB, new THREE.CylinderGeometry(0.011, 0.011, 0.005, 14), mat(c), x, 0.016, z, { cast: false });
  for (const d of [-1, 1]) add(TINB, new THREE.CylinderGeometry(0.0018, 0.0018, 0.006, 6), mat('#2a1630'), x + d * 0.0035, 0.017, z, { cast: false }); }
{ const sc = new THREE.Group(); TINB.add(sc); sc.position.set(0.075, 0.02, 0.03); sc.rotation.y = -0.5;        // scissors (silver blades, orange handles)
  for (const s of [-1, 1]) { add(sc, new THREE.BoxGeometry(0.075, 0.004, 0.009), mat('#c9ccd2'), 0.035, 0.002 * s + 0.003, 0, { ry: s * 0.12, cast: false });
    add(sc, new THREE.TorusGeometry(0.014, 0.004, 6, 14), mat('#f28c28'), -0.018, 0.004, s * 0.014, { rx: Math.PI / 2, cast: false }); } }
{ const tp = new THREE.Group(); TINB.add(tp); tp.position.set(-0.02, 0.022, 0.105); tp.rotation.y = 0.2;          // yellow measuring tape: a coil + a loose end
  add(tp, new THREE.TorusGeometry(0.022, 0.006, 6, 18), mat('#f2d14a'), 0, 0, 0, { rx: Math.PI / 2, cast: false });
  add(tp, new THREE.TorusGeometry(0.013, 0.005, 6, 14), mat('#f2d14a'), 0, 0.002, 0, { rx: Math.PI / 2, cast: false });
  add(tp, new THREE.BoxGeometry(0.09, 0.002, 0.012), mat('#f2d14a'), -0.06, 0.004, -0.01, { ry: 0.5, cast: false }); }
// lid: blue with gold rings; top cap printed with "BUTTER COOKIES" (texture on the cylinder's own cap: no decal plane)
const lidTop = ctex('btlid', 512, 512, (g, w, h) => {
  g.fillStyle = '#1f4f9e'; g.fillRect(0, 0, w, h);
  g.strokeStyle = '#e9c46a'; g.lineWidth = 12; g.beginPath(); g.arc(w / 2, h / 2, 236, 0, 7); g.stroke(); g.lineWidth = 5; g.beginPath(); g.arc(w / 2, h / 2, 214, 0, 7); g.stroke();
  g.fillStyle = '#ffffff'; for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2; g.beginPath(); g.arc(w / 2 + 196 * Math.cos(a), h / 2 + 196 * Math.sin(a), 7, 0, 7); g.fill(); }
  g.fillStyle = '#e9c46a'; g.beginPath(); g.ellipse(w / 2, h / 2, 176, 128, 0, 0, 7); g.fill();
  g.fillStyle = '#16397a'; g.beginPath(); g.ellipse(w / 2, h / 2, 164, 116, 0, 0, 7); g.fill();
  // text auto-fitted inside the inner oval (half-axes 164 x 116) with padding: widest line <= 230 px, lines at ±32 px
  g.fillStyle = '#ffffff'; g.textAlign = 'center'; g.textBaseline = 'middle'; let fs = 56; g.font = `bold ${fs}px Georgia, serif`;
  while (Math.max(g.measureText('BUTTER').width, g.measureText('COOKIES').width) > 230) { fs -= 2; g.font = `bold ${fs}px Georgia, serif`; }
  g.fillText('BUTTER', w / 2, h / 2 - 32); g.fillText('COOKIES', w / 2, h / 2 + 34);
});
export const LID = new THREE.Group(); G.add(LID);
const lidSide = mat('#1f4f9e'), lidTopM = mat('#ffffff', lidTop);
// lid geometry: local origin at the lid's BOTTOM centre; the cylinder is rotated so the printed cap's "up" is world -z when flat
const lidMesh = add(LID, new THREE.CylinderGeometry(LID_R, LID_R, LID_H, 40), [lidSide, lidTopM, lidSide], 0, LID_H / 2, 0, { ry: Math.PI / 2 });
reg('lid BUTTER COOKIES', 'living', lidMesh);
add(LID, new THREE.TorusGeometry(LID_R, 0.004, 6, 40), mat('#e9c46a'), 0, 0.004, 0, { rx: Math.PI / 2, cast: false });

// ---- Dana's PROTEIN COOKIES box (fictional), held in her left hand; origin at the box centre ----
const pbT = ctex('btpbox', 256, 340, (g, w, h) => {
  g.fillStyle = '#2a9d8f'; g.fillRect(0, 0, w, h); g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, 30); g.fillRect(0, h - 30, w, 30);
  g.fillStyle = '#ffffff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = 'bold 50px sans-serif'; g.fillText('PROTEIN', w / 2, 82); g.fillText('COOKIES', w / 2, 138);
  for (const [x, y] of [[80, 240], [176, 240], [128, 288]]) { g.fillStyle = '#c98a4a'; g.beginPath(); g.arc(x, y, 38, 0, 7); g.fill(); g.lineWidth = 5; g.strokeStyle = '#5a3a24'; g.stroke(); g.fillStyle = '#4a2c20'; for (let i = 0; i < 4; i++) { g.beginPath(); g.arc(x - 14 + (i * 13) % 30, y - 12 + (i * 17) % 26, 5, 0, 7); g.fill(); } }
  g.strokeStyle = '#1b5e57'; g.lineWidth = 8; g.strokeRect(4, 4, w - 8, h - 8);
});
export const PBOX = new THREE.Group(); G.add(PBOX);
const pbS = mat('#2a9d8f'), pbF = flat('#ffffff', pbT);
reg('PROTEIN COOKIES box', 'living', add(PBOX, new THREE.BoxGeometry(0.16, 0.21, 0.05), [pbS, pbS, pbS, pbS, pbF, pbS], 0, 0, 0));

const L = { dir: [-0.4, 0.85, 0.55], tgt: [0, 0, -1.5], lit: [1.34, 1.16, 0.98], shade: [0.56, 0.46, 0.6], lift: [0.05, 0.03, 0.05], bg: '#15122a', sat: 1.08, tint: '#fff0de' };
export const SETS = { living: { group: G, light: L } };
const pose = (o, p) => { o.visible = !!p; if (p) { o.position.set(p[0], p[1], p[2]); o.rotation.set(p[3] || 0, p[4] || 0, p[5] || 0, 'YXZ'); } };
/** st.lid: [x, y, z, rx, ry] (lid bottom centre); st.pbox: [x, y, z, 0, ry] */
export function setWorld(st) { pose(LID, st.lid); pose(PBOX, st.pbox); }
