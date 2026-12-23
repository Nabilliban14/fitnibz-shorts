// Choose Amara's Adventure (Dec 24, PCOS) — set: holiday brunch at home (sets.js makeHome, day) + a living corner on the right:
// couch against the back wall (x 2.7..4.3, seat 0.47, front edge z -2.45), wall clock above it (x 3.5, y 2.3), secular holiday decor
// (tree with ornaments + lights at x 1.95, wrapped gifts, garland along the back wall). Table props posed per frame: the GIANT blueberry
// muffin (hero prop, one model everywhere), pancakes, juice, Amara's phone, playing cards (page 12).
import * as THREE from 'three';
import { mat, flat, add, box } from './engine.js';
import { ctex } from './paint.js';
import { makeHome } from './sets.js';

export const TEXTPROPS = [];
const HOME = makeHome(0, false); const G = HOME.group;
const cyl = (g, r0, r1, h, c, x, y, z, o = {}, seg = 24) => add(g, new THREE.CylinderGeometry(r0, r1, h, seg), typeof c === 'string' ? mat(c) : c, x, y + h / 2, z, o);
const sph = (g, r, c, x, y, z, o = {}) => add(g, new THREE.SphereGeometry(r, 16, 12), typeof c === 'string' ? mat(c) : c, x, y, z, o);
export const T = 0.77, SEAT = 0.51, CSEAT = 0.47, CZ = -0.64, COUCH_Z = -2.43, COUCH_X = 3.5;

// ---- garland along the back wall (6 cm off the wall) with ornament balls ----
add(G, new THREE.CylinderGeometry(0.06, 0.06, 9.4, 10), mat('#2f7d4f'), 1.1, 2.78, -3.3, { rz: Math.PI / 2, cast: false });
for (let i = 0; i < 24; i++) { const x = -3.5 + i * 0.4; sph(G, 0.05, ['#e8483f', '#f2c14e', '#4f8fd6', '#f4f1ea'][i % 4], x, 2.7, -3.22); }
// ---- tree (secular: ornaments, lights, a gold ball topper) ----
const TX = -1.05, TZ = -2.0;
cyl(G, 0.3, 0.24, 0.3, '#c0392b', TX, 0, TZ); cyl(G, 0.06, 0.06, 0.35, '#7a5532', TX, 0.3, TZ);
for (const [y, r, h] of [[0.5, 0.62, 0.8], [0.95, 0.5, 0.7], [1.38, 0.36, 0.6]]) add(G, new THREE.ConeGeometry(r, h, 20), mat(y > 1 ? '#3f8f4f' : '#2f7d4f'), TX, y + h / 2, TZ);
sph(G, 0.08, '#f2c14e', TX, 2.02, TZ);
for (let i = 0; i < 26; i++) { const t = i / 26, y = 0.62 + t * 1.25, r = 0.62 * (1 - (y - 0.5) / 1.5) + 0.02, a = i * 2.4;
  sph(G, i % 3 ? 0.04 : 0.055, ['#e8483f', '#f2c14e', '#4f8fd6', '#c39be0'][i % 4], TX + r * Math.cos(a) * 0.9, y, TZ + r * Math.sin(a) * 0.9); }
for (let i = 0; i < 30; i++) { const y = 0.7 + (i % 10) * 0.12, r = 0.6 * (1 - (y - 0.5) / 1.5) + 0.03, a = i * 1.3 + 0.7;
  add(G, new THREE.SphereGeometry(0.022, 8, 6), flat(['#fff3b0', '#ffd84a', '#ffb3c6'][i % 3]), TX + r * Math.cos(a), y, TZ + r * Math.sin(a), { cast: false }); }
// wrapped gifts under the tree (chunky ribbons stand ≥3 cm proud of the box faces)
for (const [x, z, sx, sy, sz, c, rc] of [[TX - 0.62, TZ + 0.2, 0.32, 0.26, 0.3, '#e8483f', '#f2c14e'], [TX + 0.38, TZ + 0.3, 0.26, 0.2, 0.26, '#4f8fd6', '#f4f1ea'], [TX - 0.2, TZ + 0.55, 0.22, 0.16, 0.22, '#f2c14e', '#e8483f']]) {
  box(G, mat(c), x - sx / 2, 0, z - sz / 2, sx, sy, sz);
  box(G, mat(rc), x - 0.03, -0.0, z - sz / 2 - 0.03, 0.06, sy + 0.03, sz + 0.06);
  box(G, mat(rc), x - sx / 2 - 0.03, 0, z - 0.03, sx + 0.06, sy + 0.03, 0.06);
  sph(G, 0.05, rc, x, sy + 0.06, z); }
// ---- couch (seat top 0.47, front edge z -2.45) ----
const cou = mat('#3d8f8a'), cou2 = mat('#4fa8a2');
box(G, cou, 2.7, 0.06, -3.25, 1.6, 0.29, 0.8);                    // base
box(G, cou2, 2.86, 0.35, -3.05, 0.62, 0.12, 0.6); box(G, cou2, 3.52, 0.35, -3.05, 0.62, 0.12, 0.6);   // seat cushions (top 0.47)
box(G, cou, 2.7, 0.35, -3.3, 1.6, 0.65, 0.25);                     // back
box(G, cou, 2.62, 0.06, -3.3, 0.2, 0.62, 0.85); box(G, cou, 4.18, 0.06, -3.3, 0.2, 0.62, 0.85);       // arms
for (const x of [2.72, 4.22]) for (const z of [-3.2, -2.52]) box(G, mat('#5a3b22'), x, 0, z, 0.06, 0.06, 0.06);
box(G, mat('#f2c14e'), 2.9, 0.47, -3.0, 0.32, 0.3, 0.12, 0, {});  // throw pillow leaning on the back
box(G, mat('#e8483f'), 3.85, 0.47, -3.0, 0.3, 0.28, 0.12);
// ---- wall clock above the couch: ticks + hands only (no numerals), every layer ≥3 cm off the one behind ----
export const CLOCK = new THREE.Group(); G.add(CLOCK); CLOCK.position.set(COUCH_X + 0.5, 2.3, -3.4);
add(CLOCK, new THREE.CylinderGeometry(0.23, 0.23, 0.05, 40), mat('#2a1630'), 0, 0, 0.025, { rx: Math.PI / 2, cast: false });
add(CLOCK, new THREE.CylinderGeometry(0.2, 0.2, 0.05, 40), mat('#fffaf0'), 0, 0, 0.055, { rx: Math.PI / 2, cast: false });
for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2, big = i % 3 === 0; add(CLOCK, new THREE.BoxGeometry(big ? 0.03 : 0.018, big ? 0.06 : 0.035, 0.02), mat('#2a1630'), Math.sin(a) * 0.16, Math.cos(a) * 0.16, 0.1, { rz: -a, cast: false }); }
const HOUR = new THREE.Group(), MIN = new THREE.Group(); CLOCK.add(HOUR, MIN); HOUR.position.z = 0.13; MIN.position.z = 0.16;
add(HOUR, new THREE.BoxGeometry(0.035, 0.11, 0.02), mat('#2a1630'), 0, 0.045, 0, { cast: false });
add(MIN, new THREE.BoxGeometry(0.022, 0.16, 0.02), mat('#c0392b'), 0, 0.07, 0, { cast: false });
add(CLOCK, new THREE.CylinderGeometry(0.022, 0.022, 0.03, 12), mat('#c0392b'), 0, 0, 0.19, { rx: Math.PI / 2, cast: false });

// ---- table spread: pancakes (brother's place), Amara's plate, juice glasses + pitcher ----
const plate = (x, z, r = 0.15) => add(G, new THREE.CylinderGeometry(r, r * 0.85, 0.02, 28), mat('#ffffff'), x, T + 0.01, z);
plate(0.5, 0.05); for (let i = 0; i < 4; i++) cyl(G, 0.1, 0.1, 0.022, i % 2 ? '#e0a35a' : '#d9944a', 0.5, T + 0.02 + i * 0.023, 0.05);
cyl(G, 0.06, 0.07, 0.012, '#f6e7a8', 0.5, T + 0.112, 0.05); sph(G, 0.025, '#e8d9a0', 0.52, T + 0.13, 0.05);
plate(-0.5, 0.05); for (const [x, z] of [[-0.55, 0.06], [-0.46, 0.03]]) sph(G, 0.03, '#e8483f', x, T + 0.04, z);   // strawberries on Amara's plate
for (const x of [-0.25, 0.27]) { cyl(G, 0.04, 0.035, 0.13, '#f7a23a', x, T, 0.28); cyl(G, 0.042, 0.042, 0.015, '#fff3dd', x, T + 0.13, 0.28); }
cyl(G, 0.07, 0.08, 0.22, '#f7a23a', 0.72, T, -0.25); cyl(G, 0.075, 0.075, 0.03, '#fff3dd', 0.72, T + 0.22, -0.25);
add(G, new THREE.TorusGeometry(0.05, 0.012, 8, 16, Math.PI), mat('#f4f1ea'), 0.8, T + 0.12, -0.25, { rz: -Math.PI / 2 });

// ---- GIANT blueberry muffin (hero prop): origin at its bottom centre; ~0.42 m wide, 0.37 m tall (a head) ----
export const MUF = new THREE.Group(); G.add(MUF);
const linerT = ctex('mufLiner', 256, 64, (g, w, h) => { g.fillStyle = '#9fd0ef'; g.fillRect(0, 0, w, h); g.fillStyle = '#7cb8e0'; for (let i = 0; i < 16; i++) g.fillRect(i * 16, 0, 7, h); });
add(MUF, new THREE.CylinderGeometry(0.17, 0.13, 0.19, 32, 1), mat('#ffffff', linerT), 0, 0.095, 0);
const dome = add(MUF, new THREE.SphereGeometry(0.21, 32, 16, 0, Math.PI * 2, 0, Math.PI * 0.62), mat('#e3a45a'), 0, 0.2, 0); dome.scale.set(1, 0.78, 1);
add(MUF, new THREE.CylinderGeometry(0.198, 0.17, 0.04, 32), mat('#d9944a'), 0, 0.2, 0);
for (let i = 0; i < 22; i++) { const th = 0.25 + (i % 5) * 0.2, ph = i * 2.39; const r = 0.205;
  sph(MUF, 0.03, '#3b3f8f', r * Math.sin(th) * Math.cos(ph), 0.2 + 0.78 * r * Math.cos(th), r * Math.sin(th) * Math.sin(ph)); }
// plate under the muffin when it sits on the table
export const MPLATE = add(G, new THREE.CylinderGeometry(0.24, 0.2, 0.02, 32), mat('#ffffff'), 0, T + 0.01, -0.1);

// ---- Amara's phone lying on the table (picked up in shot 5) ----
export const PHONE3D = new THREE.Group(); G.add(PHONE3D);
box(PHONE3D, mat('#16171c'), -0.04, 0, -0.075, 0.08, 0.012, 0.15); box(PHONE3D, flat('#3a4a6a'), -0.034, 0.012, -0.067, 0.068, 0.004, 0.134);
PHONE3D.position.set(-0.31, T, -0.4); PHONE3D.rotation.y = 0.15;   // back edge of the table, by Amara's right hand (so the pickup reads)

// ---- playing cards (page 12): a deck, a discard pile, Amara's winning hand laid face up ----
const backT = ctex('cardBack', 64, 96, (g, w, h) => { g.fillStyle = '#c0392b'; g.fillRect(0, 0, w, h); g.strokeStyle = '#ffffff'; g.lineWidth = 4; g.strokeRect(5, 5, w - 10, h - 10); });
const faceT = (k) => ctex('cardFace' + k, 64, 96, (g, w, h) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); g.fillStyle = k % 2 ? '#d63a3a' : '#1f2937'; for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(w / 2, 22 + i * 26, 8, 0, 7); g.fill(); } g.strokeStyle = '#999'; g.lineWidth = 3; g.strokeRect(1, 1, w - 2, h - 2); });
const card = (g2, x, z, ry, t) => { const m = mat('#ffffff'); const top = mat('#ffffff', t); return add(g2, new THREE.BoxGeometry(0.065, 0.008, 0.095), [m, m, top, m, m, m], x, T + 0.006, z, { ry, cast: false }); };
export const CARDS = new THREE.Group(); G.add(CARDS);
add(CARDS, new THREE.BoxGeometry(0.065, 0.035, 0.095), [mat('#f4f1ea'), mat('#f4f1ea'), mat('#ffffff', backT), mat('#f4f1ea'), mat('#f4f1ea'), mat('#f4f1ea')], 0.25, T + 0.0175, -0.2, { ry: 0.2 });
card(CARDS, 0.02, 0.22, -0.3, faceT(1)); card(CARDS, 0.07, 0.24, 0.25, faceT(2));
export const HANDDOWN = new THREE.Group(); G.add(HANDDOWN);
for (let i = 0; i < 4; i++) card(HANDDOWN, -0.38 + i * 0.05, 0.16 + (i % 2) * 0.01, -0.25 + i * 0.17, faceT(i));
export const BROPILE = new THREE.Group(); G.add(BROPILE);   // brother's cards, set face down before he reaches for the muffin
for (let i = 0; i < 3; i++) { const c = card(BROPILE, 0.4 + i * 0.006, -0.36 + i * 0.01, 0.2 - i * 0.25, backT); c.position.y += i * 0.009; }

export const SETS = { home: { group: G, light: HOME.light } };
const pose = (o, p) => { o.visible = !!p; if (p) { o.position.set(p[0], p[1], p[2]); o.rotation.set(p[4] || 0, p[3] || 0, p[5] || 0); } };
export function setWorld(st) {
  pose(MUF, st.muf); MPLATE.visible = !!st.mplate;
  PHONE3D.visible = !!st.phone3d; CARDS.visible = !!st.cards; HANDDOWN.visible = !!st.handDown; BROPILE.visible = !!st.broPile;
  const h = st.clock ?? 10; HOUR.rotation.z = -(h % 12) / 12 * Math.PI * 2; MIN.rotation.z = 0;
}
