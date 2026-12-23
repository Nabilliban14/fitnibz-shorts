// Fifteen Chips Is Not a Record (Dec 24, high volume) — Rocco's living room turned record venue (daytime).
// Back wall z -3.0 with the OFFICIAL RECORD ATTEMPT banner; couch against it (x -1.5..0.7, front edge z -2.15).
// Coffee table x -0.85..0.15, z -1.6..-1.15, top 0.42: chip plate (15 chips) + tent card "15 CHIPS. THAT'S IT.".
// Record table (standing height) x 0.45..1.35, z -1.55..-1.05, top 0.95: popcorn bowl + four clear 1-cup measures.
// The judge's clipboard holds a page that flips: LOG -> NEW RECORD certificate -> SMALLEST SNACK certificate.
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import * as P from './paint.js';
import { ctex } from './paint.js';

const G = new THREE.Group(); scene.add(G);
export const TEXTPROPS = [];
const reg = (name, set, obj, opt = {}) => { TEXTPROPS.push({ name, set, obj, ...opt }); return obj; };
const cyl = (g, r0, r1, h, c, x, y, z, o = {}, seg = 24) => add(g, new THREE.CylinderGeometry(r0, r1, h, seg), typeof c === 'string' ? mat(c) : c, x, y + h / 2, z, o);
const sph = (g, r, c, x, y, z, o = {}) => add(g, new THREE.SphereGeometry(r, 12, 9), typeof c === 'string' ? mat(c) : c, x, y, z, o);

// ---- room shell ----
box(G, mat('#ffffff', P.plaster('#e9c9a0', 'raWall')), -3.2, 0, -3.2, 6.4, 3.5, 0.2, 2.5, { cast: false });
box(G, mat('#ffffff', P.plaster('#dcb98f', 'raWall2')), -3.4, 0, -3.2, 0.2, 3.5, 8, 2.5, { cast: false });
box(G, mat('#ffffff', P.plaster('#dcb98f', 'raWall2')), 3.2, 0, -3.2, 0.2, 3.5, 8, 2.5, { cast: false });
box(G, mat('#f4ecdf'), -3.4, 3.5, -3.2, 6.8, 0.1, 9, 0, { cast: false });
box(G, mat('#ffffff', P.wood('#b9875a', '#6e4a30', 'raFloor')), -3.4, -0.1, -3.2, 6.8, 0.1, 9, 1.2, { cast: false });
box(G, mat('#ffffff', P.carpet('#5f8f86')), -1.9, 0, -2.6, 3.6, 0.008, 2.3, 1.5, { cast: false });
box(G, mat('#f7f1e6'), -3.2, 0, -3.0, 6.4, 0.12, 0.03, 0, { cast: false });   // skirting board (3 cm proud of the wall)
// window (left of the couch) with a daytime city view, plane 4 cm behind the frame front
box(G, mat('#f7f1e6'), -2.75, 0.95, -3.0, 1.1, 1.3, 0.06, 0, { cast: false });
add(G, new THREE.PlaneGeometry(0.96, 1.16), flat('#ffffff', P.cityDay()), -2.2, 1.6, -2.97, { cast: false, recv: false });
box(G, mat('#f7f1e6'), -2.22, 0.95, -2.96, 0.04, 1.3, 0.05, 0, { cast: false });
// framed pictures (no text) right of the banner zone
add(G, new THREE.PlaneGeometry(0.5, 0.38), mat('#ffffff', P.poster('#4f8fd6', '#f2c14e', '#e8483f')), 2.2, 1.65, -2.96, { cast: false });
box(G, mat('#3b2a20'), 1.92, 1.43, -3.0, 0.56, 0.44, 0.02, 0, { cast: false });
// floor lamp left of the couch, plant right
add(G, new THREE.CylinderGeometry(0.02, 0.02, 1.5, 8), mat('#2b2e36'), -1.85, 0.75, -2.7);
add(G, new THREE.CylinderGeometry(0.18, 0.26, 0.32, 20, 1, true), mat('#fff1c9'), -1.85, 1.6, -2.7);
add(G, new THREE.CylinderGeometry(0.2, 0.2, 0.02, 16), mat('#2b2e36'), -1.85, 0.01, -2.7);
cyl(G, 0.2, 0.15, 0.4, '#c2693c', 1.9, 0, -2.6); for (let i = 0; i < 7; i++) sph(G, 0.2, i % 2 ? '#4f8f3f' : '#5f9f4a', 1.9 + Math.cos(i * 0.9) * 0.15, 0.62 + (i % 3) * 0.2, -2.6 + Math.sin(i * 0.9) * 0.1);
// velvet-rope stanchions (record venue), by the side walls
for (const x of [-2.6, 2.6]) { cyl(G, 0.13, 0.13, 0.03, '#c9a227', x, 0, -1.2); cyl(G, 0.025, 0.025, 0.9, '#c9a227', x, 0.03, -1.2); sph(G, 0.05, '#e3c04a', x, 0.96, -1.2); }
for (const x of [-2.6, 2.6]) add(G, new THREE.TorusGeometry(0.3, 0.025, 8, 20, Math.PI), mat('#b0243a'), x, 0.9, -0.9, { ry: Math.PI / 2, rx: Math.PI });

// ---- couch (mustard-free teal so Rocco's yellow sweater pops), seat 0.45, front edge z -2.15 ----
const couch = mat('#3f6f8a');
box(G, couch, -1.5, 0.12, -2.95, 2.2, 0.33, 0.8);
box(G, couch, -1.5, 0.12, -3.0, 2.2, 0.88, 0.22);
box(G, couch, -1.7, 0.12, -2.95, 0.22, 0.6, 0.8); box(G, couch, 0.68, 0.12, -2.95, 0.22, 0.6, 0.8);
for (const x of [-0.95, 0.15]) box(G, mat('#4d819d'), x - 0.53, 0.45, -2.93, 1.06, 0.04, 0.74);
box(G, mat('#f2c14e'), -1.4, 0.49, -2.8, 0.36, 0.3, 0.12); box(G, mat('#e8483f'), 0.25, 0.49, -2.8, 0.36, 0.3, 0.12);
for (const x of [-1.65, 0.8]) box(G, mat('#3b2a20'), x, 0, -2.3, 0.08, 0.12, 0.08);

// ---- banner: OFFICIAL RECORD ATTEMPT (hung 4 cm in front of the wall) ----
const banT = ctex('raBanner', 1024, 256, (g, w, h) => { g.fillStyle = '#1f3a6b'; g.fillRect(0, 0, w, h); g.strokeStyle = '#f2c14e'; g.lineWidth = 14; g.strokeRect(10, 10, w - 20, h - 20);
  const star = (cx, cy, r) => { g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; g.lineTo(cx + rr * Math.cos(a), cy + rr * Math.sin(a)); } g.closePath(); g.fillStyle = '#f2c14e'; g.fill(); };
  star(95, h / 2, 50); star(w - 95, h / 2, 50);
  g.fillStyle = '#ffffff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = 'bold 84px sans-serif'; g.fillText('OFFICIAL RECORD', w / 2, 88); g.fillStyle = '#ffd84a'; g.font = 'bold 96px sans-serif'; g.fillText('ATTEMPT', w / 2, 180); });
export const BANNER = reg('banner', 'room', add(G, new THREE.BoxGeometry(2.4, 0.6, 0.01), [mat('#1f3a6b'), mat('#1f3a6b'), mat('#1f3a6b'), mat('#1f3a6b'), flat('#ffffff', banT), mat('#1f3a6b')], 0.1, 3.12, -2.95, { cast: false }));
for (const x of [-1.05, 1.25]) add(G, new THREE.CylinderGeometry(0.008, 0.008, 0.1, 6), mat('#2b2e36'), x, 3.46, -2.96);

// ---- coffee table ----
export const CT = { x0: -0.85, x1: 0.15, z0: -1.6, z1: -1.15, top: 0.42 };
box(G, mat('#ffffff', P.wood('#a87a52', '#4a3020', 'raCt')), CT.x0, CT.top - 0.05, CT.z0, CT.x1 - CT.x0, 0.05, CT.z1 - CT.z0, 0.8);
for (const [x, z] of [[CT.x0 + 0.04, CT.z0 + 0.04], [CT.x1 - 0.09, CT.z0 + 0.04], [CT.x0 + 0.04, CT.z1 - 0.09], [CT.x1 - 0.09, CT.z1 - 0.09]]) box(G, mat('#4a3020'), x, 0, z, 0.05, CT.top - 0.05, 0.05);
// tent card on the coffee table
const tentT = ctex('raTent', 512, 256, (g, w, h) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); g.strokeStyle = '#e8483f'; g.lineWidth = 16; g.strokeRect(8, 8, w - 16, h - 16);
  g.fillStyle = '#2a1630'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = 'bold 84px sans-serif'; g.fillText('15 CHIPS.', w / 2, 88); g.fillStyle = '#e8483f'; g.font = 'bold 70px sans-serif'; g.fillText("THAT'S IT.", w / 2, 180); });
export const TENT = new THREE.Group(); G.add(TENT); TENT.position.set(-0.41, CT.top, -1.3);
reg('tent card', 'room', add(TENT, new THREE.BoxGeometry(0.3, 0.15, 0.006), [mat('#ffffff'), mat('#ffffff'), mat('#ffffff'), mat('#ffffff'), flat('#ffffff', tentT), mat('#ffffff')], 0, 0.074, 0.02, { rx: -0.25 }));
add(TENT, new THREE.BoxGeometry(0.3, 0.15, 0.006), mat('#ffffff'), 0, 0.074, -0.02, { rx: 0.25 });

// ---- 15 potato chips on a small plate (group origin = plate bottom centre) ----
export const PLATE = new THREE.Group(); G.add(PLATE);
cyl(PLATE, 0.11, 0.085, 0.018, '#ffffff', 0, 0, 0, {}, 28); cyl(PLATE, 0.075, 0.075, 0.003, '#e8eef4', 0, 0.018, 0, { cast: false }, 24);
const chipM = [mat('#f2c14e'), mat('#e9b43c'), mat('#f6d06a')];
const chipG = new THREE.SphereGeometry(1, 10, 6);
for (let i = 0; i < 15; i++) { const a = i * 2.4, r = 0.012 + 0.05 * Math.sqrt(i / 15), layer = i < 9 ? 0 : 1;
  const m = add(PLATE, chipG, chipM[i % 3], r * Math.cos(a) * (layer ? 0.6 : 1), 0.026 + layer * 0.014 + (i % 2) * 0.004, r * Math.sin(a) * (layer ? 0.6 : 1), { cast: false, rx: 0.25 * Math.sin(i * 1.7), rz: 0.3 * Math.cos(i * 1.3), ry: i });
  m.scale.set(0.032, 0.005, 0.026); }

// ---- CHIPS bag (fictional), origin at bottom centre ----
const bagT = ctex('raBag', 256, 360, (g, w, h) => { g.fillStyle = '#e8483f'; g.fillRect(0, 0, w, h); g.fillStyle = '#ffd24a'; g.fillRect(0, 0, w, 46); g.fillRect(0, h - 40, w, 40);
  g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(w / 2, 150, 108, 60, -0.08, 0, 7); g.fill(); g.lineWidth = 8; g.strokeStyle = '#2a1630'; g.stroke();
  g.fillStyle = '#e8483f'; g.font = 'bold 68px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('CHIPS', w / 2, 154);
  for (const [x, y, r] of [[80, 262, 0.3], [150, 280, -0.4], [200, 250, 0.1]]) { g.save(); g.translate(x, y); g.rotate(r); g.fillStyle = '#f2c14e'; g.beginPath(); g.ellipse(0, 0, 34, 24, 0, 0, 7); g.fill(); g.lineWidth = 5; g.strokeStyle = '#2a1630'; g.stroke(); g.restore(); } });
export const BAG = new THREE.Group(); G.add(BAG);
const bagS = mat('#e8483f'), bagF = flat('#ffffff', bagT);
reg('chip bag', 'room', add(BAG, new THREE.BoxGeometry(0.2, 0.28, 0.07), [bagS, bagS, bagS, bagS, bagF, bagS], 0, 0.14, 0));
add(BAG, new THREE.BoxGeometry(0.21, 0.02, 0.03), mat('#ffd24a'), 0, 0.285, 0);

// ---- record table (standing height) ----
export const RT = { x0: 0.45, x1: 1.35, z0: -1.55, z1: -1.05, top: 0.95 };
box(G, mat('#f4f1ea'), RT.x0, RT.top - 0.04, RT.z0, RT.x1 - RT.x0, 0.04, RT.z1 - RT.z0);
box(G, mat('#b0243a'), RT.x0, RT.top - 0.34, RT.z1, RT.x1 - RT.x0, 0.3, 0.03);                 // red skirt on the front edge
box(G, mat('#c9a227'), RT.x0, RT.top - 0.36, RT.z1 + 0.002, RT.x1 - RT.x0, 0.03, 0.035);        // gold trim (proud of the skirt)
for (const [x, z] of [[RT.x0 + 0.04, RT.z0 + 0.04], [RT.x1 - 0.08, RT.z0 + 0.04], [RT.x0 + 0.04, RT.z1 - 0.08], [RT.x1 - 0.08, RT.z1 - 0.08]]) box(G, mat('#2b2e36'), x, 0, z, 0.04, RT.top - 0.04, 0.04);

// ---- popcorn: puffy irregular kernels (4 lobes, white with a golden heart) ----
const lobeG = new THREE.SphereGeometry(1, 9, 7), PW = [mat('#fffaf0'), mat('#fff3d6'), mat('#ffffff')], PY = mat('#f2c14e');
function kernel(parent, x, y, z, s, i) {
  const k = new THREE.Group(); k.position.set(x, y, z); k.rotation.set(i * 1.3, i * 2.1, i * 0.7); parent.add(k);
  const lobes = [[0, 0, 0, 1], [0.8, 0.3, 0.1, 0.8], [-0.6, 0.5, -0.3, 0.85], [0.1, -0.6, 0.6, 0.7]];
  lobes.forEach(([a, b, c, r], j) => { const m = add(k, lobeG, PW[(i + j) % 3], a * s, b * s, c * s, { cast: false }); m.scale.setScalar(r * s); });
  const y0 = add(k, lobeG, PY, -0.2 * s, -0.3 * s, -0.5 * s, { cast: false }); y0.scale.setScalar(0.45 * s);
  return k;
}
// big striped popcorn bowl (origin = bottom centre)
const stripeT = ctex('raStripe', 256, 64, (g, w, h) => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#ffffff' : '#d93a3a'; g.fillRect(i * 32, 0, 32, h); } });
export const BOWL = new THREE.Group(); G.add(BOWL);
add(BOWL, new THREE.CylinderGeometry(0.17, 0.11, 0.15, 32, 1, true), mat('#ffffff', stripeT, { side: THREE.DoubleSide }), 0, 0.075, 0);
add(BOWL, new THREE.CylinderGeometry(0.11, 0.11, 0.01, 24), mat('#d93a3a'), 0, 0.005, 0);
add(BOWL, new THREE.TorusGeometry(0.17, 0.008, 6, 32), mat('#d93a3a'), 0, 0.15, 0, { rx: Math.PI / 2 });
for (let i = 0; i < 70; i++) { const a = i * 2.39996, rr = 0.15 * Math.sqrt((i + 0.5) / 70); kernel(BOWL, rr * Math.cos(a), 0.13 + 0.07 * (1 - rr / 0.15) + 0.008 * (i % 3), rr * Math.sin(a), 0.016, i); }

// ---- four clear 1-cup measures (origin = bottom centre) ----
const glass = mat('#cfe9f7', null, { transparent: true, opacity: 0.38, depthWrite: false });
export const CUPS = [], CUPFILL = [];
for (let c = 0; c < 4; c++) {
  const g = new THREE.Group(); G.add(g); CUPS.push(g);
  add(g, new THREE.CylinderGeometry(0.05, 0.044, 0.09, 24, 1, true), glass, 0, 0.045, 0, { cast: false });
  add(g, new THREE.CylinderGeometry(0.044, 0.044, 0.004, 20), glass, 0, 0.002, 0, { cast: false });
  add(g, new THREE.TorusGeometry(0.05, 0.003, 4, 24), mat('#8fc6e6'), 0, 0.09, 0, { rx: Math.PI / 2, cast: false });
  box(g, mat('#e8483f'), 0.048, 0.035, -0.008, 0.07, 0.016, 0.016);                    // red handle (to the right)
  for (const y of [0.03, 0.05, 0.07]) add(g, new THREE.BoxGeometry(0.02, 0.003, 0.002), mat('#e8483f'), -0.02, y, 0.05, { cast: false });   // measure ticks, on the glass front
  const fill = new THREE.Group(); g.add(fill); CUPFILL.push(fill);
  for (let i = 0; i < 12; i++) { const a = i * 2.39996, rr = 0.036 * Math.sqrt((i + 0.5) / 12); kernel(fill, rr * Math.cos(a), 0.02 + (i % 4) * 0.022 + (i > 7 ? 0.02 : 0), rr * Math.sin(a), 0.013, i + c * 5); }
}

// ---- clipboard: board + one page that flips over the clip (page front ≥3 cm proud of the board) ----
const pageT = {
  log: ctex('raLog', 300, 400, (g, w, h) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); g.fillStyle = '#1f3a6b'; g.font = 'bold 40px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('OFFICIAL', w / 2, 80); g.fillText('LOG', w / 2, 126);
    g.strokeStyle = '#9aa6b8'; g.lineWidth = 5; for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(40, 190 + i * 42); g.lineTo(w - 40, 190 + i * 42); g.stroke(); } g.fillStyle = '#2f7d4f'; g.font = 'bold 40px sans-serif'; g.fillText('✓', 56, 176); }),
  rec: ctex('raCert1', 300, 400, (g, w, h) => { g.fillStyle = '#fffbea'; g.fillRect(0, 0, w, h); g.strokeStyle = '#c9a227'; g.lineWidth = 14; g.strokeRect(10, 10, w - 20, h - 20);
    g.fillStyle = '#1f3a6b'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = 'bold 46px sans-serif'; g.fillText('NEW', w / 2, 66); g.fillText('RECORD', w / 2, 114);
    g.fillStyle = '#e8483f'; g.font = 'bold 66px sans-serif'; g.fillText('4 CUPS', w / 2, 196); g.fillStyle = '#1f3a6b'; g.font = 'bold 46px sans-serif'; g.fillText('150 CAL', w / 2, 262);
    g.fillStyle = '#f2c14e'; g.beginPath(); g.arc(w / 2, 336, 34, 0, 7); g.fill(); g.lineWidth = 5; g.strokeStyle = '#b8860b'; g.stroke(); }),
  small: ctex('raCert2', 300, 400, (g, w, h) => { g.fillStyle = '#fffbea'; g.fillRect(0, 0, w, h); g.strokeStyle = '#c9a227'; g.lineWidth = 14; g.strokeRect(10, 10, w - 20, h - 20);
    g.fillStyle = '#1f3a6b'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = 'bold 38px sans-serif'; ['SMALLEST', 'SNACK EVER', 'ATTEMPTED'].forEach((t, i) => g.fillText(t, w / 2, 66 + i * 46));
    g.fillStyle = '#e8483f'; g.font = 'bold 60px sans-serif'; g.fillText('15', w / 2, 240); g.fillText('CHIPS', w / 2, 296);
    g.fillStyle = '#f2c14e'; g.beginPath(); g.arc(w / 2, 356, 24, 0, 7); g.fill(); g.lineWidth = 5; g.strokeStyle = '#b8860b'; g.stroke(); }),
};
export const CLIP = new THREE.Group(); G.add(CLIP);       // origin = board bottom centre; board faces +z
box(CLIP, mat('#8a5a34'), -0.13, 0, -0.012, 0.26, 0.34, 0.012);
box(CLIP, mat('#b8bcc4'), -0.05, 0.31, -0.012, 0.1, 0.045, 0.05);                   // metal clip (spans board to page)
export const PAGE = new THREE.Group(); CLIP.add(PAGE); PAGE.position.set(0, 0.32, 0.03);   // pivot at the page top edge
const pageFace = flat('#ffffff', pageT.log), pageBack = mat('#f4f1ea');
reg('clipboard page', 'room', add(PAGE, new THREE.BoxGeometry(0.22, 0.29, 0.004), [pageBack, pageBack, pageBack, pageBack, pageFace, pageBack], 0, -0.155, 0, { cast: false }));

export const SETS = { room: { group: G, light: { dir: [-0.45, 0.85, 0.6], tgt: [0, 0, -1.5], lit: [1.3, 1.2, 1.05], shade: [0.5, 0.46, 0.6], lift: [0.04, 0.03, 0.04], bg: '#e9c9a0', sat: 1.05, tint: '#fff3e2' } } };
const pose = (o, p) => { o.visible = !!p; if (p) { o.position.set(p[0], p[1], p[2]); o.rotation.set(p[4] || 0, p[3] || 0, p[5] || 0); } };
export function setWorld(st) {
  pose(BAG, st.bag); pose(PLATE, st.plate); pose(BOWL, st.bowl); pose(CLIP, st.clip);
  CUPS.forEach((c, i) => { pose(c, st.cups?.[i] || null); CUPFILL[i].visible = !!st.fill?.[i]; });
  if (st.clip) { PAGE.rotation.x = st.pageRot || 0; pageFace.map = pageT[st.page || 'log']; }
}
