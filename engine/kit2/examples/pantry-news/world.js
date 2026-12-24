// Breaking: Local Man Has $14 (Dec 25, budget) — sets.
// (A) FN 7 news studio (group S at x 0, new): navy floor, back wall z -3.0 with a night city-skyline backdrop panel (front face z -2.9),
//     light strips, anchor desk (x -1.0..1.0, z -1.25..-0.55, top 0.78) with a "FN 7 NEWS" front logo panel (3 cm proud), anchor chair
//     behind it (seat 0.51, front edge z -1.36); papers + mug on the desk.
// (B) Jay's kitchenette at night (group K at x 100, new): back wall z -2.0; open pantry cabinet (inner x -1.0..-0.3, z -1.95..-1.55)
//     with three shelves of four ramen cups (12) — tuna pouches get added on the middle shelf right of the cups; counter
//     (x -0.2..1.5, front edge z -1.42, top 0.9) with empty gift bags, a tabletop tree (plain ornaments, no star), kettle;
//     window with snow above the counter; string lights; wrapped gifts + shopping bags on the floor at the right.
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

// =============== (A) NEWS STUDIO ===============
const S = new THREE.Group(); scene.add(S);
box(S, mat('#ffffff', P.tiles('#1e2740', '#151b2e', 6)), -8, -0.1, -6, 16, 0.1, 14, 2, { cast: false });
box(S, mat('#1a2238'), -8, 0, -3.2, 16, 4.5, 0.2, 0, { cast: false });
// skyline backdrop panel (no text)
const sky = ctex('fnSky', 1024, 512, (g, w, h) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#0d1838'); gr.addColorStop(0.65, '#3a3f86'); gr.addColorStop(1, '#8a5a9e'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  const r = (s) => { const x = Math.sin(s * 127.1) * 43758.5453; return x - Math.floor(x); };
  for (let i = 0; i < 60; i++) { g.fillStyle = 'rgba(255,255,240,0.7)'; g.fillRect(r(i) * w, r(i * 3.3) * h * 0.4, 3, 3); }
  for (let layer = 0; layer < 2; layer++) for (let i = 0; i < 22; i++) {
    const x = i * 48 - 20 + layer * 22, bw = 36 + 30 * r(i + layer * 50), bh = (layer ? 120 : 190) + 200 * r(i * 7 + layer);
    g.fillStyle = layer ? '#141a3c' : '#232a5c'; g.fillRect(x, h - bh, bw, bh);
    if (r(i * 11 + layer) > 0.7) { g.fillRect(x + bw / 2 - 2, h - bh - 30, 4, 30); }
    for (let yy = h - bh + 12; yy < h - 8; yy += 20) for (let xx = x + 6; xx < x + bw - 8; xx += 12) if (r(xx * 1.7 + yy * 3.1 + layer) > 0.58) { g.fillStyle = layer ? '#ffd77a' : '#ffe9a8'; g.fillRect(xx, yy, 5, 9); }
  }
  g.fillStyle = 'rgba(255,255,255,0.05)'; g.fillRect(0, 0, w, h);
});
box(S, mat('#2a3458'), -2.75, 0.45, -3.05, 5.5, 2.75, 0.1, 0, { cast: false });                 // frame
add(S, new THREE.PlaneGeometry(5.3, 2.55), flat('#ffffff', sky), 0, 1.825, -2.92, { cast: false }); // screen 3 cm proud of the frame face (-2.95)
for (const x of [-3.2, 3.2]) box(S, flat('#4f8fd6'), x - 0.06, 0.2, -3.0, 0.12, 3.2, 0.05, 0, { cast: false }); // light strips
box(S, flat('#d63a3a'), -2.75, 3.25, -3.0, 5.5, 0.08, 0.05, 0, { cast: false });
// side wall panels with soft blue glow
for (const s of [-1, 1]) box(S, mat('#222b47'), s > 0 ? 4.2 : -4.4, 0, -3.0, 0.2, 4.5, 6, 0, { cast: false });
// anchor desk
export const DESK = { x0: -1.0, x1: 1.0, z0: -1.25, z1: -0.55, top: 0.78 };
box(S, mat('#e9edf3'), DESK.x0 - 0.04, DESK.top - 0.04, DESK.z0 - 0.02, DESK.x1 - DESK.x0 + 0.08, 0.04, DESK.z1 - DESK.z0 + 0.06);   // top
box(S, mat('#2b3c6e'), DESK.x0, 0, DESK.z1 - 0.06, DESK.x1 - DESK.x0, DESK.top - 0.04, 0.06);                                     // front panel
for (const s of [-1, 1]) box(S, mat('#2b3c6e'), s > 0 ? DESK.x1 - 0.05 : DESK.x0, 0, DESK.z0, 0.05, DESK.top - 0.04, DESK.z1 - DESK.z0);
box(S, flat('#d63a3a'), DESK.x0, 0.36, DESK.z1 + 0.03, DESK.x1 - DESK.x0, 0.035, 0.02, 0, { cast: false });                      // red trim stripe
const logoT = ctex('fnLogo', 640, 200, (g, w, h) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); g.fillStyle = '#d63a3a'; g.fillRect(0, 0, 220, h);
  g.fillStyle = '#ffffff'; g.font = SANS(118); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('FN', 110, h / 2 + 6);
  g.fillStyle = '#1f2b55'; g.font = SANS(130); g.fillText('7', 300, h / 2 + 8); g.font = SANS(78); g.fillText('NEWS', 485, h / 2 + 6); });
reg('desk logo', 'studio', add(S, new THREE.BoxGeometry(0.66, 0.2, 0.02), faceMats('#ffffff', logoT), 0, 0.62, DESK.z1 + 0.045, { cast: false }));
// papers + mug on the desk
box(S, mat('#ffffff'), -0.55, DESK.top, -0.95, 0.22, 0.012, 0.3, 0, { ry: 0.1 });
box(S, mat('#f4f1ea'), -0.52, DESK.top + 0.012, -0.93, 0.21, 0.008, 0.29, 0, { ry: 0.18 });
cyl(S, 0.045, 0.04, 0.1, '#d63a3a', 0.62, DESK.top, -0.9);
add(S, new THREE.TorusGeometry(0.03, 0.009, 8, 16), mat('#d63a3a'), 0.67, DESK.top + 0.05, -0.9);
// anchor chair (seat 0.51) behind the desk
export const CHAIR = { x: 0, zf: -1.36 };
box(S, mat('#20232c'), CHAIR.x - 0.24, 0.47, CHAIR.zf - 0.48, 0.48, 0.05, 0.48);
box(S, mat('#20232c'), CHAIR.x - 0.25, 0.52, CHAIR.zf - 0.52, 0.5, 0.78, 0.06);
cyl(S, 0.03, 0.03, 0.45, '#5b6270', CHAIR.x, 0.02, CHAIR.zf - 0.24);
// ceiling truss + lamps
box(S, mat('#3b3f48'), -4, 3.6, 0.6, 8, 0.06, 0.06, 0, { cast: false });
for (const x of [-2, 0, 2]) { cyl(S, 0.1, 0.13, 0.22, '#2b2e36', x, 3.38, 0.63, { cast: false }); }
const LS = { dir: [0.15, 0.9, 0.75], tgt: [0, 0, -1.0], lit: [1.38, 1.36, 1.38], shade: [0.62, 0.64, 0.86], lift: [0.04, 0.04, 0.07], bg: '#141a2e', sat: 1.08, tint: '#ffffff' };

// =============== (B) JAY'S KITCHENETTE (night) ===============
const K = new THREE.Group(); K.position.set(100, 0, 0); scene.add(K);
box(K, mat('#ffffff', P.tiles('#d9cbb0', '#b9a888', 4)), -4, -0.1, -2.0, 8, 0.1, 8, 1.2, { cast: false });
box(K, mat('#ffffff', P.plaster('#e9d6b4', 'jayw')), -4, 0, -2.2, 8, 3.0, 0.2, 2.5, { cast: false });
box(K, mat('#ffffff', P.plaster('#dcc7a3', 'jayw2')), -2.1, 0, -2.2, 0.2, 3.0, 7, 2.5, { cast: false });
box(K, mat('#ffffff', P.plaster('#dcc7a3', 'jayw3')), 2.4, 0, -2.2, 0.2, 3.0, 7, 2.5, { cast: false });
box(K, mat('#cdb894'), -2.0, 0, -2.0, 4.4, 0.1, 0.03, 0, { cast: false });           // baseboard (3 cm proud)
// pantry cabinet: carcass x -1.04..-0.26, z -1.97..-1.53; inner x -1.0..-0.3
export const PAN = { x0: -1.0, x1: -0.3, zb: -1.95, zf: -1.55, shelves: [0.55, 0.95, 1.35] };
const cab = mat('#ffffff', P.cabinet('#f2efe6'));
box(K, mat('#6b4a32'), PAN.x0, 0.06, PAN.zb, PAN.x1 - PAN.x0, 1.9, 0.02);                                // back (dark wood, inside)
for (const x of [PAN.x0 - 0.04, PAN.x1]) box(K, cab, x, 0, PAN.zb - 0.02, 0.04, 2.02, PAN.zf - PAN.zb + 0.02);
box(K, cab, PAN.x0 - 0.04, 1.98, PAN.zb - 0.02, PAN.x1 - PAN.x0 + 0.08, 0.04, PAN.zf - PAN.zb + 0.02);
box(K, cab, PAN.x0, 0, PAN.zb, PAN.x1 - PAN.x0, 0.08, PAN.zf - PAN.zb);
for (const y of [...PAN.shelves, 1.72]) box(K, mat('#e4dccb'), PAN.x0, y - 0.02, PAN.zb + 0.02, PAN.x1 - PAN.x0, 0.02, PAN.zf - PAN.zb - 0.02);
// open doors (hinged at the outer edges, swung ~110 deg)
for (const s of [-1, 1]) { const hx = s < 0 ? PAN.x0 - 0.04 : PAN.x1 + 0.04, d = new THREE.Group(); d.position.set(hx, 0, PAN.zf + 0.01); d.rotation.y = s < 0 ? 1.9 : -1.9; K.add(d);
  box(d, cab, s < 0 ? 0 : -0.39, 0.02, -0.01, 0.39, 1.96, 0.02); box(d, mat('#b9a888'), s < 0 ? 0.04 : -0.35, 0.06, 0.0, 0.31, 1.86, 0.012); cyl(d, 0.012, 0.012, 0.14, '#9aa0aa', s < 0 ? 0.33 : -0.33, 0.95, 0.03); }
// twelve ramen cups (3 shelves x 4)
export const CUPS = [];
const cupTop = ctex('ramenLid', 128, 128, (g, w, h) => { g.fillStyle = '#f4f1ea'; g.fillRect(0, 0, w, h); g.fillStyle = '#e8483f'; g.beginPath(); g.arc(w / 2, h / 2, 34, 0, 7); g.fill(); });
const cupSide = ctex('ramenSide', 256, 128, (g, w, h) => { g.fillStyle = '#fbf7ee'; g.fillRect(0, 0, w, h); g.fillStyle = '#e8483f'; g.fillRect(0, 34, w, 42); g.fillStyle = '#f2c14e'; g.fillRect(0, 76, w, 10);
  for (let i = 0; i < 4; i++) { g.strokeStyle = '#ffffff'; g.lineWidth = 6; g.beginPath(); for (let x = 0; x < 50; x += 4) g.lineTo(i * 64 + 8 + x, 55 + 6 * Math.sin(x / 5)); g.stroke(); } });
for (const y of PAN.shelves) for (let i = 0; i < 4; i++) {
  const x = -0.93 + i * 0.088, z = -1.74, c = new THREE.Group(); c.position.set(x, y, z); K.add(c);
  add(c, new THREE.CylinderGeometry(0.041, 0.033, 0.105, 20), [mat('#ffffff', cupSide), mat('#ffffff', cupTop), mat('#f4f1ea')], 0, 0.0525, 0);
  CUPS.push([100 + x, y + 0.105, z]);
}
// tuna pouches (added on the middle shelf, right of the cups)
export const POUCH_AT = [[-0.56, 0.95, -1.72], [-0.47, 0.95, -1.72], [-0.38, 0.95, -1.72]];
const pouchT = ctex('tpouch', 128, 160, (g, w, h) => { const gr = g.createLinearGradient(0, 0, w, 0); gr.addColorStop(0, '#b9c2cc'); gr.addColorStop(0.5, '#eef1f4'); gr.addColorStop(1, '#aab3bd'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = '#2f6fb3'; g.fillRect(0, 62, w, 50); g.fillStyle = '#ffd84a'; g.fillRect(0, 112, w, 8);
  g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(58, 87, 26, 12, 0, 0, 7); g.fill(); g.beginPath(); g.moveTo(80, 87); g.lineTo(98, 75); g.lineTo(98, 99); g.fill();
  g.fillStyle = 'rgba(0,0,0,0.25)'; g.fillRect(0, 0, w, 10); });
export const pouches = POUCH_AT.map(([x, y, z]) => { const m = add(K, new THREE.BoxGeometry(0.075, 0.105, 0.02), [mat('#b9c2cc'), mat('#b9c2cc'), mat('#c9ced6'), mat('#c9ced6'), mat('#ffffff', pouchT), mat('#b9c2cc')], x, y + 0.0525, z, { rx: -0.08 }); m.visible = false; return m; });
// counter (front edge z -1.42, top 0.9)
export const CTR = { x0: -0.2, x1: 1.5, zf: -1.42, top: 0.9 };
box(K, mat('#ffffff', P.cabinet('#7fa3b8')), CTR.x0, 0.08, -1.98, CTR.x1 - CTR.x0, CTR.top - 0.12, 0.54);
box(K, mat('#3b3f48'), CTR.x0 + 0.04, 0, -1.94, CTR.x1 - CTR.x0 - 0.08, 0.08, 0.48);
box(K, mat('#ffffff', P.wood('#d8c3a0', '#a88a62', 'jtop')), CTR.x0 - 0.02, CTR.top - 0.04, -2.0, CTR.x1 - CTR.x0 + 0.04, 0.04, 2.0 + CTR.zf);
for (let i = 0; i < 3; i++) cyl(K, 0.01, 0.01, 0.12, '#9aa0aa', CTR.x0 + 0.28 + i * 0.57, 0.62, CTR.zf + 0.06 - 0.04, { rz: Math.PI / 2 });
// window with snow (above the counter)
export const snowTex = ctex('snowWin', 256, 320, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#16224a'); gr.addColorStop(1, '#3a4a80'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = '#26315c'; g.fillRect(0, h - 90, 80, 90); g.fillRect(150, h - 120, 70, 120); g.fillStyle = '#ffd77a'; for (const [x, y] of [[20, 250], [50, 270], [170, 220], [195, 260]]) g.fillRect(x, y, 10, 14);
  g.fillStyle = '#ffffff'; const r = (s) => { const x = Math.sin(s * 91.7) * 43758.5; return x - Math.floor(x); }; for (let i = 0; i < 70; i++) { g.beginPath(); g.arc(r(i) * w, r(i * 2.3) * h, 2 + 2.5 * r(i * 5.1), 0, 7); g.fill(); } }, [1, 1]);
box(K, mat('#f4f1ea'), 0.2, 1.22, -2.0, 0.9, 0.84, 0.05, 0, { cast: false });                       // frame (front face -1.95)
add(K, new THREE.PlaneGeometry(0.8, 0.74), flat('#ffffff', snowTex), 0.65, 1.64, -1.92, { cast: false });
box(K, mat('#f4f1ea'), 0.62, 1.22, -1.89, 0.06, 0.84, 0.02, 0, { cast: false });                  // mullion (3 cm in front of the glass)
box(K, mat('#f4f1ea'), 0.2, 1.62, -1.89, 0.9, 0.04, 0.02, 0, { cast: false });
box(K, mat('#ffffff'), 0.22, 1.24, -1.885, 0.86, 0.05, 0.02, 0, { cast: false });                   // snow on the sill
box(K, mat('#f4f1ea'), 0.16, 1.2, -1.98, 0.98, 0.04, 0.1);                                            // sill
// string lights across the back wall
const BULB = ['#ff5a5a', '#ffd84a', '#5ad17a', '#5aa8ff', '#ff9a3c'];
for (let i = 0; i <= 28; i++) { const x = -1.9 + i * 0.15, y = 2.45 - 0.08 * Math.sin((i % 7) / 7 * Math.PI);
  if (i < 28) add(K, new THREE.CylinderGeometry(0.009, 0.009, 0.16, 6), flat('#2b3a2b'), x + 0.075, y, -1.93, { rz: Math.PI / 2, cast: false });
  sph(K, 0.028, flat(BULB[i % 5]), x, y - 0.035, -1.92, { cast: false }); }
// tabletop tree (plain ornaments + lights, no topper)
const TX = 1.28, TZ = -1.72;
cyl(K, 0.08, 0.07, 0.1, '#c4673f', TX, CTR.top, TZ);
for (let k = 0; k < 3; k++) add(K, new THREE.ConeGeometry(0.2 - k * 0.05, 0.22, 16), mat(k % 2 ? '#3f8f4f' : '#2f7a42'), TX, CTR.top + 0.2 + k * 0.13, TZ);
for (let i = 0; i < 9; i++) { const a = i * 2.1, r = 0.15 - (i % 3) * 0.04; sph(K, 0.018, i % 2 ? '#d63a3a' : '#f2c14e', TX + r * Math.cos(a), CTR.top + 0.16 + (i % 3) * 0.13, TZ + 0.06 + r * Math.abs(Math.sin(a)) * 0.6); }
// kettle
cyl(K, 0.08, 0.09, 0.16, '#d0d4da', 0.95, CTR.top, -1.78); cyl(K, 0.02, 0.02, 0.03, '#2b2e36', 0.95, CTR.top + 0.16, -1.78);
// empty gift bags on the counter (tissue paper sticking out), gift-wrap scraps
function giftBag(g, x, z, w, h, col, ry = 0) { const b = new THREE.Group(); b.position.set(x, CTR.top, z); b.rotation.y = ry; g.add(b);
  box(b, mat(col), -w / 2, 0, -0.06, w, h, 0.12); add(b, new THREE.TorusGeometry(w * 0.22, 0.006, 6, 16, Math.PI), mat('#f4f1ea'), 0, h, 0);
  add(b, new THREE.ConeGeometry(0.05, 0.08, 4), mat('#ffffff'), -w * 0.15, h + 0.03, 0, { rz: 0.3 }); add(b, new THREE.ConeGeometry(0.045, 0.07, 4), mat('#f8bbd0'), w * 0.15, h + 0.03, 0.01, { rz: -0.3 }); }
giftBag(K, 0.08, -1.78, 0.2, 0.24, '#d63a3a', 0.2);
giftBag(K, 1.05, -1.62, 0.16, 0.2, '#2a9d8f', -0.3);
box(K, mat('#f2c14e'), 0.3, CTR.top, -1.6, 0.14, 0.004, 0.08, 0, { ry: 0.5 }); box(K, mat('#5aa8ff'), 0.42, CTR.top, -1.66, 0.1, 0.004, 0.07, 0, { ry: -0.4 });
// grocery bag (shot 5): plain brown paper bag on the counter, front face at z -1.33 (in front of Jay's card plane)
export const GBAG = { x: 0.38, z0: -1.6, z1: -1.33, w: 0.26, h: 0.3 };
export const gbag = new THREE.Group(); K.add(gbag);
{ const kraft = mat('#c49a62'); const y0 = CTR.top, cx = GBAG.x, w = GBAG.w, d = GBAG.z1 - GBAG.z0, zc = (GBAG.z0 + GBAG.z1) / 2;
  box(gbag, kraft, cx - w / 2, y0, GBAG.z1 - 0.012, w, GBAG.h, 0.012); box(gbag, kraft, cx - w / 2, y0, GBAG.z0, w, GBAG.h, 0.012);
  box(gbag, kraft, cx - w / 2, y0, GBAG.z0, 0.012, GBAG.h, d); box(gbag, kraft, cx + w / 2 - 0.012, y0, GBAG.z0, 0.012, GBAG.h, d);
  box(gbag, mat('#a87e4a'), cx - w / 2, y0, GBAG.z0, w, 0.01, d);
  box(gbag, mat('#b38a55'), cx - w / 2, y0 + GBAG.h - 0.035, GBAG.z1 - 0.004, w, 0.035, 0.006);            // folded rim band (on the front face)
  // a few pouches visible inside (tops poke above the rim)
  for (const [dx, dz, rz] of [[-0.06, -0.08, 0.15], [0.05, -0.14, -0.1]]) add(gbag, new THREE.BoxGeometry(0.075, 0.105, 0.02), [mat('#b9c2cc'), mat('#b9c2cc'), mat('#c9ced6'), mat('#c9ced6'), mat('#ffffff', pouchT), mat('#b9c2cc')], cx + dx, y0 + GBAG.h - 0.03, zc + dz + 0.05, { rz });
  add(gbag, new THREE.CylinderGeometry(0.035, 0.035, 0.16, 14), mat('#f2c14e'), cx + 0.08, y0 + GBAG.h + 0.0, zc - 0.03, { rz: 0.2 }); }
gbag.visible = false;
// wrapped gifts + shopping bags on the floor (right of the counter)
function gift(g, x, z, w, h, d, col, rib, ry = 0) { const b = new THREE.Group(); b.position.set(x, 0, z); b.rotation.y = ry; g.add(b);
  box(b, mat(col), -w / 2, 0, -d / 2, w, h, d); box(b, mat(rib), -0.02, 0, -d / 2 - 0.004, 0.04, h + 0.004, d + 0.008); box(b, mat(rib), -w / 2 - 0.004, 0, -0.02, w + 0.008, h + 0.004, 0.04);
  for (const s of [-1, 1]) add(b, new THREE.TorusGeometry(0.035, 0.012, 6, 14), mat(rib), s * 0.035, h + 0.03, 0, { rz: s * 0.6 }); return b; }
gift(K, 1.75, -1.6, 0.4, 0.3, 0.35, '#d63a3a', '#f2c14e', 0.1);
gift(K, 1.72, -1.6 + 0.0, 0.26, 0.22, 0.24, '#2a9d8f', '#ffffff', -0.3).position.y = 0.3;
gift(K, 2.1, -1.3, 0.3, 0.36, 0.3, '#7b5cd6', '#ffd84a', 0.4);
gift(K, 1.55, -0.95, 0.28, 0.2, 0.26, '#f2c14e', '#d63a3a', -0.2);
gift(K, 2.05, -0.7, 0.22, 0.26, 0.22, '#56a85e', '#d63a3a', 0.3);
function shopBag(g, x, z, col, ry = 0) { const b = new THREE.Group(); b.position.set(x, 0, z); b.rotation.y = ry; g.add(b);
  box(b, mat(col), -0.16, 0, -0.07, 0.32, 0.38, 0.14); for (const s of [-1, 1]) add(b, new THREE.TorusGeometry(0.06, 0.008, 6, 14, Math.PI), mat(shadeHex(col)), s * 0.06, 0.38, 0, {});
  add(b, new THREE.BoxGeometry(0.16, 0.14, 0.1), mat('#e0457b'), 0.02, 0.42, 0, { rz: 0.15 }); add(b, new THREE.BoxGeometry(0.1, 0.12, 0.08), mat('#4f8fd6'), -0.07, 0.42, 0.01, { rz: -0.2 }); return b; }
function shadeHex(c) { const n = parseInt(c.slice(1), 16), k = 0.7; return '#' + [16, 8, 0].map((s) => Math.round(((n >> s) & 255) * k).toString(16).padStart(2, '0')).join(''); }
shopBag(K, 0.9, -0.7, '#f4f1ea', 0.2);
shopBag(K, 1.85, -0.25, '#d63a3a', -0.3);
// left side: a small rug + coat hook (depth)
box(K, mat('#c4673f'), -1.6, 0, -1.0, 1.0, 0.012, 1.3, 0, { cast: false });
export const WALLX = 100;
const LK = { dir: [0.35, 0.85, 0.6], tgt: [0, 0, -1.2], lit: [1.38, 1.24, 1.06], shade: [0.56, 0.52, 0.72], lift: [0.04, 0.03, 0.06], bg: '#1d2240', sat: 1.08, tint: '#ffffff' };

export const SETS = { studio: { group: S, light: LS }, kitchen: { group: K, light: LK } };
export function setWorld(st, f) {
  const n = st.pouches ?? 0; pouches.forEach((m, i) => { m.visible = i < n; });
  gbag.visible = !!st.gbag;
  snowTex.offset.y = -f * 0.0012;
}
