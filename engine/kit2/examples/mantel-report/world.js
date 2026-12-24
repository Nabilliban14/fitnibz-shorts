// Report From the Mantel (Dec 25, low sugar) — cozy Christmas-morning living room (adapted from blue-tin's holiday living room).
// Secular decor only: tree with plain ornaments + lights and NO topper, garland + string lights, wrapped gifts, fireplace with
// stockings, couch. Morning light through the window. Layout (floor y 0, back wall face z -3.0):
//   fireplace centre FX -0.2 (brick surround x -0.82..0.42, z -3.0..-2.7), mantel shelf top y 1.19, front edge z -2.58
//   NUTCRACKER (3D primitives, base centre NUT) on the mantel at x 0.08 · tiny mug lands at TINY_ON (x 0.3)
//   sideboard/counter x 0.6..1.7, z -2.9..-2.4, top 0.92: kettle, red MARSHMALLOW COCOA tin, blue REDUCED CALORIE box,
//   mug one (white/red), mug two (green), tiny red mug · window x 1.95..2.75 · tree x -2.3 · couch x -2.35..-1.05 facing camera.
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import * as P from './paint.js';
import { ctex } from './paint.js';

const G = new THREE.Group(); scene.add(G);
export const TEXTPROPS = [];
const reg = (name, set, obj, opt = {}) => { TEXTPROPS.push({ name, set, obj, ...opt }); return obj; };
const cyl = (g, r0, r1, h, c, x, y, z, o = {}, seg = 24) => add(g, new THREE.CylinderGeometry(r0, r1, h, seg), typeof c === 'string' ? mat(c) : c, x, y + h / 2, z, o);
const sph = (g, r, c, x, y, z, o = {}) => add(g, new THREE.SphereGeometry(r, 14, 10), typeof c === 'string' ? mat(c) : c, x, y, z, o);

export const FX = -0.2;
export const MANTEL = { top: 1.19, front: -2.58, x0: FX - 0.72, x1: FX + 0.72 };
export const NUT = [FX + 0.28, MANTEL.top, -2.8];                // nutcracker base centre
export const TINY_ON = [FX + 0.6, MANTEL.top, -2.72];             // tiny mug base centre once placed on the mantel
export const CTR = { x0: 0.5, x1: 1.6, z0: -2.9, z1: -2.4, top: 0.92 };
export const MUG1_HOME = [0.9, CTR.top, -2.5], MUG2_HOME = [0.76, CTR.top, -2.52], TINY_HOME = [0.64, CTR.top, -2.5];
export const TIN_POS = [0.58, CTR.top, -2.72], BOX_POS = [0.87, CTR.top, -2.76], KETTLE = [1.42, CTR.top, -2.72];
export const WX0 = 1.95, WX1 = 2.75;

// ---- floor, walls ----
box(G, mat('#ffffff', P.wood('#9a6a44', '#5a3a24', 'mrfloor')), -4, -0.1, -6, 8, 0.1, 11, 1.2, { cast: false });
const paper = ctex('mrpaper', 512, 512, (g, w, h) => {
  g.fillStyle = '#f1e3c8'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#ead8b8'; for (let i = 0; i < 8; i++) g.fillRect(i * 64, 0, 28, h);
  g.fillStyle = 'rgba(190,60,60,0.28)'; for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { g.beginPath(); g.arc(i * 64 + 46, j * 64 + 32, 4, 0, 7); g.fill(); }
});
const WP = mat('#ffffff', paper);
box(G, WP, -4, 0, -3.2, 4 + WX0, 3, 0.2, 1.0, { cast: false });
box(G, WP, WX1, 0, -3.2, 4.4 - WX1, 3, 0.2, 1.0, { cast: false });
box(G, WP, WX0, 0, -3.2, WX1 - WX0, 0.95, 0.2, 1.0, { cast: false });
box(G, WP, WX0, 2.2, -3.2, WX1 - WX0, 0.8, 0.2, 1.0, { cast: false });
box(G, mat('#e6d3b0'), -3.0, 0, -6, 0.2, 3, 11, 0, { cast: false }); box(G, mat('#e6d3b0'), 3.2, 0, -6, 0.2, 3, 11, 0, { cast: false });
box(G, mat('#f6efe2'), -4, 2.95, -6, 8.4, 0.1, 11, 0, { cast: false });
box(G, mat('#ffffff'), -3.0, 0, -3.0, 6.2, 0.12, 0.035, 0, { cast: false });   // baseboard 3.5 cm proud
// window: bright snowy morning, pale sky, sun glow, snowy roofs; white frame 4 cm proud
const morn = ctex('mrmorn', 256, 340, (g, w, h) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#8fc4ee'); gr.addColorStop(0.6, '#cfe6f7'); gr.addColorStop(1, '#fde7c4'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = 'rgba(255,240,190,0.9)'; g.beginPath(); g.arc(190, 120, 34, 0, 7); g.fill();
  g.fillStyle = '#9b6b5a'; for (const [x, y, ww, hh] of [[10, 230, 70, 60], [120, 215, 90, 75], [200, 240, 60, 50]]) { g.fillRect(x, y, ww, hh); g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(x - 6, y); g.lineTo(x + ww / 2, y - 30); g.lineTo(x + ww + 6, y); g.fill(); g.fillStyle = '#9b6b5a'; }
  g.fillStyle = '#5a7fa8'; for (const [x, y] of [[30, 250], [150, 240], [180, 240], [220, 262]]) g.fillRect(x, y, 14, 14);
  g.fillStyle = '#f7fbff'; g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w; x += 16) g.lineTo(x, h - 34 - 10 * Math.sin(x * 0.04)); g.lineTo(w, h); g.fill();
});
add(G, new THREE.PlaneGeometry(0.9, 1.25), flat('#ffffff', morn), WX0 + 0.4, 1.575, -3.12, { cast: false, recv: false });
for (const [x, y, w, h] of [[-0.04, 0.91, 0.88, 0.06], [-0.04, 2.18, 0.88, 0.06], [-0.04, 0.91, 0.06, 1.33], [0.78, 0.91, 0.06, 1.33], [0.38, 0.91, 0.04, 1.33], [-0.04, 1.55, 0.88, 0.04]]) box(G, mat('#ffffff'), WX0 + x, y, -3.04, w, h, 0.08, 0, { cast: false });
box(G, mat('#ffffff'), WX0 - 0.08, 0.86, -3.0, 0.96, 0.05, 0.14, 0, { cast: false });
// garland + string lights along the top of the back wall
const garl = mat('#2f6b45');
for (let i = 0; i < 24; i++) { const x = -2.9 + i * 0.26; sph(G, 0.07, garl, x, 2.62 - 0.08 * Math.sin((i % 6) / 6 * Math.PI), -2.9, { cast: false }); }
const BULB = ['#ffd84a', '#e8483f', '#5fd0e8', '#7cc36a', '#f06ea9'];
for (let i = 0; i < 23; i++) { const x = -2.77 + i * 0.26; add(G, new THREE.SphereGeometry(0.032, 8, 6), flat(BULB[i % 5]), x, 2.52 - 0.08 * Math.sin((i % 6) / 6 * Math.PI), -2.83, { cast: false, recv: false }); }

// ---- fireplace (brick surround 0.3 m proud of the wall), mantel, stockings, fire ----
const brick = ctex('mrbrick', 256, 256, (g, w, h) => { g.fillStyle = '#e9e1d6'; g.fillRect(0, 0, w, h); g.fillStyle = '#a8553f';
  for (let r = 0; r < 8; r++) for (let c = 0; c < 5; c++) g.fillRect(c * 56 + (r % 2 ? 28 : 0) - 26, r * 32 + 3, 52, 26); });
box(G, mat('#ffffff', brick), FX - 0.62, 0, -3.0, 1.24, 1.12, 0.3, 0.9, { cast: false });
box(G, mat('#1a1214'), FX - 0.3, 0.06, -2.7, 0.6, 0.6, 0.035, 0, { cast: false });            // firebox opening panel, 3.5 cm proud
box(G, mat('#3a2a22'), FX - 0.66, 0, -2.66, 1.32, 0.06, 0.25, 0, { cast: false });          // hearth
for (const [dx, h, c] of [[-0.12, 0.3, '#ff8a1a'], [0.0, 0.38, '#ffb347'], [0.12, 0.28, '#ff8a1a'], [-0.05, 0.2, '#ffd84a'], [0.07, 0.18, '#ffd84a']])
  add(G, new THREE.ConeGeometry(0.07, h, 10), flat(c), FX + dx, 0.12 + h / 2, -2.6, { cast: false, recv: false });
for (const dx of [-0.14, 0.02, 0.15]) add(G, new THREE.CylinderGeometry(0.03, 0.03, 0.34, 10), mat('#5a3b22'), FX + dx * 0.5, 0.1, -2.58, { rz: Math.PI / 2, ry: dx * 3 });
box(G, mat('#6b4a2e'), MANTEL.x0, 1.12, -3.0, MANTEL.x1 - MANTEL.x0, 0.07, 0.42, 0, {});        // mantel shelf (front edge z -2.58)
for (let i = 0; i < 10; i++) sph(G, 0.05, garl, FX - 0.66 + i * 0.147, 1.13 - 0.04 * Math.sin(i * 0.9), -2.54, { cast: false });
for (let i = 0; i < 9; i++) add(G, new THREE.SphereGeometry(0.025, 8, 6), flat(BULB[(i + 2) % 5]), FX - 0.6 + i * 0.15, 1.08 - 0.03 * Math.sin(i), -2.5, { cast: false, recv: false });
const stocking = (x, c, cuff) => { box(G, mat(c), x - 0.06, 0.72, -2.52, 0.12, 0.3, 0.05, 0, { cast: false }); box(G, mat(c), x - 0.06, 0.72, -2.52, 0.2, 0.1, 0.05, 0, { cast: false });
  box(G, mat(cuff), x - 0.075, 0.98, -2.53, 0.15, 0.08, 0.07, 0, { cast: false }); };
stocking(FX - 0.42, '#d23a3a', '#ffffff'); stocking(FX - 0.05, '#2f7a4a', '#ffffff'); stocking(FX + 0.32, '#d23a3a', '#f2c14e');
// mantel decor (left end only, clear of the nutcracker and the tiny mug spot): a small wrapped box
box(G, mat('#4f8fd6'), FX - 0.6, MANTEL.top, -2.85, 0.16, 0.14, 0.14); box(G, mat('#ffffff'), FX - 0.53, MANTEL.top, -2.855, 0.02, 0.145, 0.15, 0, { cast: false });

// ---- THE NUTCRACKER (generic wooden toy soldier; primitives). Origin = base centre; faces +z. Arms rigid at its sides. ----
export const NUTG = new THREE.Group(); G.add(NUTG); NUTG.position.set(...NUT);
const NR = '#c8262e', NB = '#151217', NGOLD = '#e9b949', NSKIN = '#f2d2b0', NWH = '#f7f4ee';
cyl(NUTG, 0.075, 0.08, 0.03, '#2f6b45', 0, 0, 0);                                                   // green base
for (const s of [-1, 1]) { cyl(NUTG, 0.024, 0.026, 0.06, NB, s * 0.03, 0.03, 0.005);               // boots
  cyl(NUTG, 0.022, 0.022, 0.1, NWH, s * 0.03, 0.09, 0); }                                            // white trousers
cyl(NUTG, 0.062, 0.066, 0.15, NR, 0, 0.185, 0);                                                     // red coat
cyl(NUTG, 0.066, 0.066, 0.018, NWH, 0, 0.215, 0);                                                   // white belt
box(NUTG, mat(NGOLD), -0.012, 0.212, 0.06, 0.024, 0.024, 0.012, 0, { cast: false });               // belt buckle
for (const y of [0.25, 0.28, 0.31]) sph(NUTG, 0.007, NGOLD, 0, y, 0.063, { cast: false });         // gold buttons
for (const s of [-1, 1]) {
  cyl(NUTG, 0.02, 0.02, 0.13, NR, s * 0.082, 0.195, 0);                                              // rigid arms, straight down
  add(NUTG, new THREE.CylinderGeometry(0.028, 0.028, 0.014, 14), mat(NGOLD), s * 0.078, 0.33, 0, { rz: s * 0.25 });  // epaulettes
  sph(NUTG, 0.021, NWH, s * 0.082, 0.19, 0);                                                         // white gloves
}
export const NUTHEAD = new THREE.Group(); NUTG.add(NUTHEAD); NUTHEAD.position.set(0, 0.335, 0);     // head pivot at the neck
const headMesh = cyl(NUTHEAD, 0.05, 0.052, 0.1, NSKIN, 0, 0, 0);
reg('nutcracker head', 'living', headMesh);
for (const s of [-1, 1]) box(NUTHEAD, mat(NWH), s * 0.05 - 0.008, 0.02, -0.04, 0.016, 0.07, 0.06, 0, { cast: false }); // white side hair
sph(NUTHEAD, 0.011, '#f08a8a', -0.03, 0.04, 0.043, { cast: false }); sph(NUTHEAD, 0.011, '#f08a8a', 0.03, 0.04, 0.043, { cast: false }); // cheeks
add(NUTHEAD, new THREE.ConeGeometry(0.011, 0.024, 10), mat('#e8b892'), 0, 0.055, 0.056, { rx: Math.PI / 2, cast: false }); // nose
// eyes: white balls with black pupils that dart (st.nutEye = [dx, dy] in -1..1)
const EYE = [];
for (const s of [-1, 1]) { const e = new THREE.Group(); NUTHEAD.add(e); e.position.set(s * 0.021, 0.07, 0.044);
  add(e, new THREE.SphereGeometry(0.013, 16, 12), mat('#ffffff'), 0, 0, 0, { cast: false });
  const pu = add(e, new THREE.SphereGeometry(0.0065, 12, 8), flat('#111014'), 0, 0, 0.009, { cast: false }); EYE.push(pu);
  box(e, mat(NB), -0.012, 0.016, -0.004, 0.024, 0.006, 0.012, 0, { cast: false }); }         // brows
box(NUTHEAD, mat(NB), -0.028, 0.038, 0.046, 0.056, 0.008, 0.012, 0, { cast: false });               // moustache
// the big square jaw (drops a little when he speaks): white beard block hanging below it
export const JAW = new THREE.Group(); NUTHEAD.add(JAW); JAW.position.set(0, 0.03, 0.02);
box(JAW, mat('#e9c9a6'), -0.036, -0.04, -0.01, 0.072, 0.04, 0.045, 0, { cast: false });          // jaw block
box(JAW, mat('#3a1a1a'), -0.03, -0.002, 0.03, 0.06, 0.004, 0.006, 0, { cast: false });           // mouth line (top of the jaw)
box(JAW, mat(NWH), -0.045, -0.07, -0.02, 0.09, 0.05, 0.06, 0, { cast: false });                    // beard
// tall black hat with a gold band + a round gold badge (no star)
cyl(NUTHEAD, 0.056, 0.054, 0.14, NB, 0, 0.098, 0);
cyl(NUTHEAD, 0.057, 0.057, 0.018, NGOLD, 0, 0.1, 0);
add(NUTHEAD, new THREE.CylinderGeometry(0.016, 0.016, 0.006, 16), mat(NGOLD), 0, 0.17, 0.054, { rx: Math.PI / 2, cast: false });
add(NUTHEAD, new THREE.CylinderGeometry(0.009, 0.009, 0.007, 12), mat(NR), 0, 0.17, 0.057, { rx: Math.PI / 2, cast: false });

// ---- tree (left back) with lights + plain ornaments, no topper; gifts ----
const TX = -1.45, TZ = -2.5;
cyl(G, 0.07, 0.08, 0.25, '#5a3b22', TX, 0, TZ);
for (const [y, r, h] of [[0.2, 0.6, 0.72], [0.66, 0.5, 0.66], [1.08, 0.38, 0.58], [1.46, 0.26, 0.5]]) add(G, new THREE.ConeGeometry(r, h, 20), mat('#2f7a4a'), TX, y + h / 2, TZ);
const ORN = ['#e8483f', '#f2c14e', '#4f8fd6', '#f06ea9', '#ffffff'];
for (let i = 0; i < 18; i++) { const t = i / 18, y = 0.35 + t * 1.4, r = 0.55 * (1 - t * 0.82) + 0.02, a = i * 2.4; sph(G, 0.045, ORN[i % 5], TX + r * Math.sin(a), y, TZ + r * Math.cos(a), { cast: false }); }
for (let i = 0; i < 22; i++) { const t = i / 22, y = 0.3 + t * 1.45, r = 0.53 * (1 - t * 0.8) + 0.03, a = i * 1.7 + 0.8; add(G, new THREE.SphereGeometry(0.022, 8, 6), flat(BULB[i % 5]), TX + r * Math.sin(a), y, TZ + r * Math.cos(a), { cast: false, recv: false }); }
for (const [x, z, s, c, rb] of [[-1.05, -2.05, 0.26, '#e8483f', '#f2c14e'], [-1.95, -2.15, 0.24, '#4f8fd6', '#ffffff'], [-0.75, -2.25, 0.22, '#f2c14e', '#e8483f'], [-1.3, -1.95, 0.2, '#7cc36a', '#e8483f']]) {
  box(G, mat(c), x - s / 2, 0, z - s / 2, s, s * 0.8, s); box(G, mat(rb), x - 0.025, 0, z - s / 2 - 0.005, 0.05, s * 0.8 + 0.006, s + 0.01, 0, { cast: false }); }

// ---- rug + couch (green, faces the camera) ----
box(G, mat('#ffffff', P.carpet('#b3263f')), -1.9, 0, -1.9, 2.4, 0.008, 1.6, 1.4, { cast: false });
{ const C = mat('#ffffff', P.plaster('#3f7a5e', 'mrcouch')), C2 = mat('#356a51'), x0 = -2.4, x1 = -1.4, zf = -0.6;
  box(G, C2, x0, 0.06, zf - 0.8, x1 - x0, 0.3, 0.8);                                   // base
  box(G, C, x0 + 0.08, 0.36, zf - 0.78, x1 - x0 - 0.16, 0.11, 0.76);                 // seat cushion (top 0.47)
  box(G, C, x0, 0.06, zf - 0.95, x1 - x0, 0.8, 0.2);                                  // back
  for (const xa of [x0 - 0.06, x1 - 0.1]) box(G, C, xa, 0.06, zf - 0.85, 0.16, 0.56, 0.85);  // arms
  box(G, mat('#f2c14e'), x0 + 0.15, 0.47, zf - 0.72, 0.3, 0.26, 0.1, 0, { rx: -0.15 });   // pillows
  box(G, mat('#ffffff', ctex('mrthrow', 64, 64, (g) => { g.fillStyle = '#c0392b'; g.fillRect(0, 0, 64, 64); g.fillStyle = '#ffffff'; for (let i = 0; i < 4; i++) g.fillRect(0, i * 16 + 6, 64, 4); })), x1 - 0.5, 0.47, zf - 0.72, 0.32, 0.26, 0.1, 0, { rx: -0.15 });
  for (const xa of [x0, x1 - 0.06]) box(G, mat('#3a2418'), xa, 0, zf - 0.9, 0.06, 0.06, 0.06); }

// ---- sideboard / little kitchen counter right of the fireplace ----
const WD = mat('#ffffff', P.wood('#b07a4a', '#6a4426', 'mrctr'));
box(G, mat('#f3ede2'), CTR.x0, 0, CTR.z0, CTR.x1 - CTR.x0, CTR.top - 0.04, CTR.z1 - CTR.z0);          // cabinet body
box(G, WD, CTR.x0 - 0.02, CTR.top - 0.04, CTR.z0 - 0.01, CTR.x1 - CTR.x0 + 0.04, 0.04, CTR.z1 - CTR.z0 + 0.04);  // wooden top (front z -2.37)
for (const [a, b] of [[CTR.x0 + 0.04, 0.5], [CTR.x0 + 0.57, 0.49]]) { box(G, mat('#e6ddcc'), a, 0.08, CTR.z1, b, 0.72, 0.035, 0, { cast: false }); box(G, mat(NGOLD), a + b / 2 - 0.05, 0.62, CTR.z1 + 0.035, 0.1, 0.02, 0.03, 0, { cast: false }); }
// kettle (cream, on the back right of the counter)
{ const k = new THREE.Group(); G.add(k); k.position.set(...KETTLE);
  cyl(k, 0.085, 0.1, 0.16, '#f1e7d3', 0, 0, 0); cyl(k, 0.04, 0.085, 0.04, '#f1e7d3', 0, 0.16, 0); sph(k, 0.018, '#2a2230', 0, 0.21, 0);
  add(k, new THREE.CylinderGeometry(0.012, 0.022, 0.12, 10), mat('#f1e7d3'), -0.12, 0.13, 0, { rz: 1.0 });
  add(k, new THREE.TorusGeometry(0.07, 0.012, 8, 20, Math.PI), mat('#2a2230'), 0, 0.2, 0, { cast: false }); }
// red MARSHMALLOW COCOA tin (label printed on its own cylinder: no decal plane)
const tinT = ctex('mrtin', 512, 256, (g, w, h) => { g.fillStyle = '#d23a3a'; g.fillRect(0, 0, w, h); g.fillStyle = '#ffffff'; g.fillRect(0, 24, w, 8); g.fillRect(0, h - 32, w, 8);
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#ffffff'; g.font = 'bold 46px sans-serif'; g.fillText('MARSHMALLOW', w / 4, 98); g.font = 'bold 60px sans-serif'; g.fillText('COCOA', w / 4, 158);
  for (const [x, y] of [[w / 4 - 60, 205], [w / 4, 210], [w / 4 + 60, 205]]) { g.fillStyle = '#ffffff'; g.fillRect(x - 14, y - 10, 28, 20); } });
export const TINM = add(G, new THREE.CylinderGeometry(0.075, 0.075, 0.18, 32), [mat('#ffffff', tinT), mat('#b72f2f'), mat('#b72f2f')], TIN_POS[0], TIN_POS[1] + 0.09, TIN_POS[2], { ry: -Math.PI / 2 - 0.35 });
reg('cocoa tin', 'living', TINM);
cyl(G, 0.078, 0.078, 0.02, '#ffffff', TIN_POS[0], TIN_POS[1] + 0.18, TIN_POS[2]);
// blue REDUCED CALORIE cocoa box (stands at the back of the counter from the first frame)
const boxT = ctex('mrbox', 256, 320, (g, w, h) => { g.fillStyle = '#3d7cc9'; g.fillRect(0, 0, w, h); g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, 26); g.fillRect(0, h - 26, w, 26);
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#ffffff'; g.font = 'bold 34px sans-serif'; g.fillText('REDUCED', w / 2, 66); g.fillText('CALORIE', w / 2, 106); g.font = 'bold 44px sans-serif'; g.fillText('COCOA', w / 2, 156);
  g.fillStyle = '#ffffff'; g.fillRect(78, 196, 80, 70); g.strokeStyle = '#ffffff'; g.lineWidth = 9; g.beginPath(); g.arc(168, 230, 22, -1.3, 1.3); g.stroke(); g.fillStyle = '#6b3e22'; g.fillRect(86, 204, 64, 14); });
const boxS = mat('#3d7cc9');
export const BOXM = add(G, new THREE.BoxGeometry(0.13, 0.17, 0.06), [boxS, boxS, boxS, boxS, mat('#ffffff', boxT), boxS], BOX_POS[0], BOX_POS[1] + 0.085, BOX_POS[2]);
reg('reduced calorie box', 'living', BOXM);

// ---- mugs (3D). Origin = base centre; handle on +x. st.mug1 / st.mug2 / st.tiny = [x, y, z, rx, ry, rz] ----
function makeMug(r, h, body, band, mallows, key) {
  const m = new THREE.Group(); G.add(m);
  const side = mat(body, null, { side: THREE.DoubleSide });
  add(m, new THREE.CylinderGeometry(r, r * 0.94, h, 28, 1, true), side, 0, h / 2, 0);
  add(m, new THREE.CylinderGeometry(r * 0.94, r * 0.94, h * 0.08, 28), mat(body), 0, h * 0.04, 0);
  if (band) add(m, new THREE.CylinderGeometry(r * 1.01, r * 0.98, h * 0.18, 28, 1, true), mat(band), 0, h * 0.55, 0, { cast: false });
  add(m, new THREE.TorusGeometry(r * 0.5, r * 0.13, 8, 16, Math.PI), mat(body), r * 1.0, h * 0.5, 0, { rz: -Math.PI / 2 });
  const cocoa = add(m, new THREE.CircleGeometry(r * 0.93, 28), mat('#6b3e22'), 0, h * 0.86, 0, { rx: -Math.PI / 2, cast: false });
  if (mallows) for (const [a, b] of [[-0.4, -0.3], [0.3, -0.35], [0.0, 0.2], [-0.45, 0.35], [0.45, 0.25]]) box(m, mat('#ffffff'), a * r - r * 0.17, h * 0.86, b * r - r * 0.17, r * 0.34, r * 0.28, r * 0.34, 0, { cast: false });
  m.userData = { r, h, cocoa };
  return m;
}
export const MUG1 = makeMug(0.045, 0.1, '#f7f4ee', '#d23a3a', true);
export const MUG2 = makeMug(0.045, 0.1, '#2f8a55', '#f7f4ee', false);
export const TINY = makeMug(0.021, 0.042, '#d23a3a', '#ffffff', false);
MUG2.userData.cocoa.visible = false;

const L = { dir: [0.55, 0.8, 0.6], tgt: [0, 0, -1.8], lit: [1.36, 1.22, 1.06], shade: [0.62, 0.55, 0.62], lift: [0.06, 0.05, 0.05], bg: '#cfe6f7', sat: 1.08, tint: '#fff4e4' };
export const SETS = { living: { group: G, light: L } };
const pose = (o, p) => { o.visible = !!p; if (p) { o.position.set(p[0], p[1], p[2]); o.rotation.set(p[3] || 0, p[4] || 0, p[5] || 0, 'YXZ'); } };
/** st.mug1/mug2/tiny poses; st.mug2Full; st.nutEye [dx, dy]; st.nutJaw 0..1; st.nutTilt rad (head); st.nutWob rad (whole toy) */
export function setWorld(st) {
  pose(MUG1, st.mug1); pose(MUG2, st.mug2); pose(TINY, st.tiny);
  MUG2.userData.cocoa.visible = !!st.mug2Full;
  const [ex, ey] = st.nutEye || [0, 0];
  for (const pu of EYE) pu.position.set(ex * 0.0055, ey * 0.005, 0.0105 - Math.abs(ex) * 0.0015);
  JAW.position.y = 0.03 - 0.014 * (st.nutJaw || 0);
  NUTHEAD.rotation.set(0, (st.nutTurn || 0), st.nutTilt || 0);
  NUTG.rotation.set(0, 0, st.nutWob || 0);
}
