// Madame Zora Sees Shrimp — fortune-teller's parlor (new set, x 0). Back wall z -2.7 draped in striped fabric with a pair of
// star curtains, side walls of draped fabric, round table (top 0.76 m, centre 0,-1.15, r 0.55) under a floor-length cloth,
// crystal ball on a gold stand, candles, a deck of cards; two chairs behind the table (Owen's x -0.32, Zora's ornate x 0.32).
// Movable props: Owen's two noodle cups (lime-chili = green band, hot & spicy = red band), the lobster's teacup.
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import * as P from './paint.js';
import { ctex } from './paint.js';
const G = new THREE.Group(); scene.add(G);
const cyl = (g, r0, r1, h, c, x, y, z, o = {}) => add(g, new THREE.CylinderGeometry(r0, r1, h, 28), typeof c === 'string' ? mat(c) : c, x, y + h / 2, z, o);
const sph = (g, r, c, x, y, z) => add(g, new THREE.SphereGeometry(r, 20, 14), typeof c === 'string' ? mat(c) : c, x, y, z);
export const TOP = 0.76, TC = [0, -1.2], TR = 0.65;
export const OX = -0.55, OZ = -1.85, ZX = 0.55, ZZ = -2.05;
// floor + rug
box(G, mat('#ffffff', P.wood('#5a3a2a', '#2e1d16', 'zfloor')), -3, -0.1, -3, 6, 0.1, 7, 1.0, { cast: false });
const rugT = ctex('zrug', 512, 512, (g, w, h) => { g.fillStyle = '#7a2638'; g.fillRect(0, 0, w, h); g.strokeStyle = '#e9b44c'; g.lineWidth = 14;
  for (const r of [230, 190, 120]) { g.beginPath(); g.arc(w / 2, h / 2, r, 0, 7); g.stroke(); }
  g.fillStyle = '#3b1f4a'; g.beginPath(); g.arc(w / 2, h / 2, 110, 0, 7); g.fill();
  for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8; g.fillStyle = '#e9b44c'; g.beginPath(); g.arc(w / 2 + 160 * Math.cos(a), h / 2 + 160 * Math.sin(a), 10, 0, 7); g.fill(); } });
add(G, new THREE.CylinderGeometry(1.5, 1.5, 0.012, 48), [mat('#7a2638'), mat('#ffffff', rugT), mat('#7a2638')], 0, 0.006, -1.2, { cast: false });
// draped fabric walls (vertical folds)
const drape = (key, a, b) => ctex(key, 512, 512, (g, w, h) => { const n = 8;
  for (let i = 0; i < n; i++) { const x0 = i * w / n, gr = g.createLinearGradient(x0, 0, x0 + w / n, 0);
    const c = i % 2 ? a : b; gr.addColorStop(0, c); gr.addColorStop(0.5, '#' + c.slice(1).replace(/../g, (m) => Math.min(255, parseInt(m, 16) + 26).toString(16).padStart(2, '0'))); gr.addColorStop(1, c);
    g.fillStyle = gr; g.fillRect(x0, 0, w / n + 1, h); g.fillStyle = 'rgba(20,8,24,0.25)'; g.fillRect(x0, 0, 3, h); } });
box(G, mat('#ffffff', drape('zdrape1', '#5a2a6e', '#7a2638')), -3, 0, -2.9, 6, 3.2, 0.2, 2.0, { cast: false });
box(G, mat('#ffffff', drape('zdrape2', '#4a2460', '#6a2032')), -2.9, 0, -2.9, 0.2, 3.2, 6, 2.0, { cast: false });
box(G, mat('#ffffff', drape('zdrape3', '#4a2460', '#6a2032')), 2.7, 0, -2.9, 0.2, 3.2, 6, 2.0, { cast: false });
add(G, new THREE.ConeGeometry(4.3, 1.4, 24, 1, true), mat('#3b1f4a', null, { side: THREE.DoubleSide }), 0, 3.85, -1.2, { cast: false });
box(G, mat('#e9b44c'), -3, 3.0, -2.66, 6, 0.12, 0.06, 0, { cast: false }); // gold valance rail on the back wall
// star curtains (tied back) on the back wall, 6 cm proud
const starT = ctex('zstars', 256, 512, (g, w, h) => { g.fillStyle = '#20264a'; g.fillRect(0, 0, w, h);
  const star = (x, y, r) => { g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.42 : r; g.lineTo(x + rr * Math.cos(a), y + rr * Math.sin(a)); } g.closePath(); g.fill(); };
  g.fillStyle = '#f2c14e'; for (let i = 0; i < 18; i++) star((i * 71) % w, (i * 113) % h, 10 + (i % 3) * 5);
  g.fillStyle = '#e8e3ff'; for (let i = 0; i < 30; i++) { g.beginPath(); g.arc((i * 37 + 11) % w, (i * 89 + 7) % h, 3, 0, 7); g.fill(); } });
for (const sx of [-1, 1]) {
  box(G, mat('#ffffff', starT), sx * 1.25 - 0.32, 0.02, -2.64, 0.64, 2.9, 0.05, 0, { cast: false });
  add(G, new THREE.TorusGeometry(0.22, 0.03, 8, 16), mat('#e9b44c'), sx * 1.25, 1.1, -2.56, { cast: false });
}
// sign between the curtains (4 cm proud of the wall)
const signT = ctex('zsign', 512, 160, (g, w, h) => { g.fillStyle = '#2a1630'; g.fillRect(0, 0, w, h); g.strokeStyle = '#e9b44c'; g.lineWidth = 10; g.strokeRect(8, 8, w - 16, h - 16);
  g.fillStyle = '#f2c14e'; g.font = 'bold 58px serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('MADAME ZORA', w / 2, 62); g.fillStyle = '#e8e3ff'; g.font = 'italic 32px serif'; g.fillText('readings · visions · noodles', w / 2, 118); });
add(G, new THREE.BoxGeometry(1.2, 0.375, 0.04), [mat('#2a1630'), mat('#2a1630'), mat('#2a1630'), mat('#2a1630'), flat('#ffffff', signT), mat('#2a1630')], 0, 2.42, -2.66, { cast: false });
// hanging lanterns
for (const [x, z, c] of [[-1.6, -1.9, '#e8833a'], [1.7, -2.0, '#c39be0'], [-0.9, -0.6, '#f2c14e']]) {
  cyl(G, 0.005, 0.005, 0.7, '#2a1630', x, 2.6, z, { cast: false });
  const l = sph(G, 0.13, flat(c), x, 2.48, z); l.castShadow = false;
  cyl(G, 0.05, 0.05, 0.04, '#e9b44c', x, 2.6, z, { cast: false });
}
// side table with jars + plant (right), bookshelf of old books (left)
box(G, mat('#ffffff', P.wood('#6b3e22', '#3b1f12', 'zside')), 1.6, 0, -2.4, 0.7, 0.8, 0.45);
for (let i = 0; i < 4; i++) cyl(G, 0.07, 0.07, 0.18 + (i % 2) * 0.06, ['#56a85e', '#c39be0', '#e8833a', '#4f8fd6'][i], 1.72 + i * 0.15, 0.8, -2.15);
box(G, mat('#ffffff', P.wood('#5a3420', '#2e1d16', 'zshelf')), -2.4, 0, -2.6, 0.5, 1.9, 0.4);
for (let r = 0; r < 4; r++) for (let i = 0; i < 5; i++) box(G, mat(['#7a2638', '#2a6f5a', '#e9b44c', '#3b1f4a', '#c98a4a'][(i + r) % 5]), -2.36 + i * 0.085, 0.12 + r * 0.45, -2.5, 0.07, 0.3 - (i % 2) * 0.05, 0.26);
// table: floor-length cloth, gold trim (3 cm proud), top
cyl(G, TR, TR, TOP - 0.02, '#3b1f4a', TC[0], 0, TC[1]);
cyl(G, TR + 0.03, TR + 0.03, 0.07, '#e9b44c', TC[0], 0.0, TC[1]);
cyl(G, TR + 0.02, TR + 0.02, 0.02, '#5a2a6e', TC[0], TOP - 0.02, TC[1]);
// crystal ball on a stand (in front of Zora), candles, deck of cards
export const BALL = [0, 1.3, -2.35];
cyl(G, 0.16, 0.2, 0.05, '#e9b44c', BALL[0], 0, BALL[2]); cyl(G, 0.035, 0.05, 1.11, '#b08a3a', BALL[0], 0.05, BALL[2]); cyl(G, 0.07, 0.09, 0.04, '#e9b44c', BALL[0], 1.16, BALL[2]);
const ballM = new THREE.MeshBasicMaterial({ color: '#b9a8ff', transparent: true, opacity: 0.92 });
const ball = sph(G, 0.12, ballM, BALL[0], BALL[1], BALL[2]); ball.castShadow = false;
const glow = add(G, new THREE.SphereGeometry(0.16, 20, 14), new THREE.MeshBasicMaterial({ color: '#d9ccff', transparent: true, opacity: 0.0, depthWrite: false }), BALL[0], BALL[1], BALL[2], { cast: false, recv: false });
const flames = [];
for (const [x, z, h] of [[-0.22, -0.78, 0.2], [-0.1, -0.68, 0.12], [0.24, -0.74, 0.15]]) {
  cyl(G, 0.025, 0.025, h, '#f4ecd8', x, TOP, z); cyl(G, 0.045, 0.05, 0.015, '#e9b44c', x, TOP, z);
  const fl = add(G, new THREE.ConeGeometry(0.014, 0.045, 10), flat('#ffcf4a'), x, TOP + h + 0.025, z, { cast: false, recv: false }); flames.push(fl);
}
// chairs: Owen's plain wooden chair, Zora's tall ornate chair (seat front edge at the card plane)
const chair = (x, z, hb, col, cushion) => {
  box(G, mat(col), x - 0.21, 0, z - 0.44, 0.04, 0.47, 0.04); box(G, mat(col), x + 0.17, 0, z - 0.44, 0.04, 0.47, 0.04);
  box(G, mat(col), x - 0.21, 0, z - 0.06, 0.04, 0.47, 0.04); box(G, mat(col), x + 0.17, 0, z - 0.06, 0.04, 0.47, 0.04);
  box(G, mat(cushion), x - 0.22, 0.47, z - 0.45, 0.44, 0.05, 0.44);
  box(G, mat(col), x - 0.22, 0.47, z - 0.5, 0.44, hb, 0.05);
};
chair(OX, OZ, 0.62, '#8a5a3a', '#c98a4a');
chair(ZX, ZZ, 1.25, '#3b1f12', '#7a2638');
box(G, mat('#e9b44c'), ZX - 0.22, 1.72, ZZ - 0.5, 0.44, 0.05, 0.05);
// movable cups
const cupTex = (key, band, word) => ctex(key, 512, 128, (q, w, h) => { q.fillStyle = '#ffffff'; q.fillRect(0, 0, w, h); q.fillStyle = band; q.fillRect(0, h * 0.3, w, h * 0.42);
  q.fillStyle = '#ffffff'; q.font = 'bold 34px sans-serif'; q.textAlign = 'center'; q.textBaseline = 'middle'; for (const cx of [w * 0.125, w * 0.625]) q.fillText(word, cx, h * 0.52); });
function noodleCup(key, band, word) {
  const g = new THREE.Group(); G.add(g);
  add(g, new THREE.CylinderGeometry(0.06, 0.045, 0.12, 24), [flat('#ffffff', cupTex(key, band, word)), mat('#f4d27a'), mat('#ffffff')], 0, 0.06, 0, { ry: -Math.PI / 2 });
  for (let i = 0; i < 9; i++) add(g, new THREE.TorusGeometry(0.012, 0.004, 6, 12), mat('#f2c14e'), 0.03 * Math.cos(i * 0.7) * (i % 3 ? 1 : 0.4), 0.121, 0.03 * Math.sin(i * 0.7) * (i % 3 ? 1 : 0.4), { rx: Math.PI / 2, cast: false });
  return g;
}
const lime = noodleCup('zlime', '#56a85e', 'LIME CHILI'), hot = noodleCup('zhot', '#e8483f', 'HOT & SPICY');
const tea = new THREE.Group(); G.add(tea); tea.scale.setScalar(1.6);
add(tea, new THREE.CylinderGeometry(0.05, 0.035, 0.07, 22), mat('#f4f1ea'), 0, 0.045, 0);
add(tea, new THREE.CylinderGeometry(0.075, 0.075, 0.01, 22), mat('#f4f1ea'), 0, 0.005, 0);
add(tea, new THREE.CylinderGeometry(0.046, 0.046, 0.004, 22), mat('#a0602a'), 0, 0.074, 0, { cast: false });
add(tea, new THREE.TorusGeometry(0.02, 0.006, 6, 12), mat('#f4f1ea'), 0.056, 0.05, 0);
const L = { dir: [0.45, 0.85, 0.5], tgt: [0, 0, -1.3], lit: [1.22, 1.04, 0.92], shade: [0.4, 0.3, 0.55], lift: [0.04, 0.02, 0.07], bg: '#2a1630', sat: 0.95, tint: '#ffffff' };
export const SETS = { parlor: { group: G, light: L } };
const pose = (o, v) => { o.visible = !!v; if (v) { o.position.set(v[0], v[1], v[2]); o.rotation.set(v[4] || 0, 0, v[3] || 0); } };
export function setWorld(st, f) {
  pose(lime, st.lime); pose(hot, st.hot); pose(tea, st.tea);
  const gl = st.glow || 0, pu = 0.75 + 0.25 * Math.sin(f * 2 * Math.PI / 16); glow.material.opacity = 0.6 * gl * pu; glow.scale.setScalar(1 + 0.15 * gl * pu); ballM.color.set(gl > 0.05 ? '#f3eeff' : '#b9a8ff');
  flames.forEach((fl, i) => { const s = 1 + 0.12 * Math.sin((f + i * 5) * 2 * Math.PI / 14); fl.scale.set(1, s, 1); });
}
