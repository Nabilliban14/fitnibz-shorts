// Twelve Chips Per Round (Dec 30, cutting) — NEW set: late-night gaming corner.
// Back wall face z -3.2. Felix sits in a gaming chair (seat top 0.47, front edge z -2.03) at x 0, card at FX 0, FZ -2.0.
// Desk on his left (top 0.74, x -1.55..-0.55, z -2.75..-1.95) with a monitor angled toward him + the camera (live canvas game:
// scrolling platformer, ROUND n, YOU LOSE), RGB light strip along the desk's front edge and back wall (slow colour cycle).
// Low side table on his right (top 0.6) holding the party-size nacho bag (3D, open, chips level drops) and later the small
// protein-chip bag. Window with night city on the back wall (right), two wordless posters 4 cm proud of the wall (left).
// The 3D gamepad is the only controller model: held (placed between his hands) or resting on his lap.
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import * as P from './paint.js';
import { ctex } from './paint.js';
export const TEXTPROPS = [];
const reg = (name, set, obj, opt = {}) => { TEXTPROPS.push({ name, set, obj, ...opt }); return obj; };
const G = new THREE.Group(); scene.add(G);
// ---- shell ----
box(G, mat('#ffffff', P.plaster('#2d2a52', 'gcwall')), -4, 0, -3.4, 8, 3, 0.2, 2.5, { cast: false });
box(G, mat('#ffffff', P.plaster('#262448', 'gcwall2')), -2.6, 0, -3.4, 0.2, 3, 7, 2.5, { cast: false });
box(G, mat('#ffffff', P.plaster('#262448', 'gcwall2')), 2.4, 0, -3.4, 0.2, 3, 7, 2.5, { cast: false });
box(G, mat('#1c1a36'), -4, 3.0, -3.4, 8, 0.1, 7, 0, { cast: false });
box(G, mat('#ffffff', P.wood('#5a4636', '#2a1e16', 'gcfloor')), -4, -0.1, -3.2, 8, 0.1, 7, 1.2, { cast: false });
box(G, mat('#ffffff', P.carpet('#3a3f6b')), -1.3, 0, -2.9, 2.4, 0.008, 1.9, 1.5, { cast: false });
box(G, mat('#3a375e'), -4, 0, -3.2, 8, 0.1, 0.03, 0, { cast: false });
// window with night city (back wall, right of the chair)
box(G, mat('#d9d4e8'), 0.55, 1.0, -3.2, 1.3, 1.3, 0.04, 0, { cast: false });
add(G, new THREE.PlaneGeometry(1.15, 1.15), flat('#ffffff', P.cityNight()), 1.2, 1.65, -3.12, { cast: false, recv: false });
box(G, mat('#d9d4e8'), 1.17, 1.0, -3.14, 0.04, 1.3, 0.03, 0, { cast: false });
// wordless posters (4 cm proud): a planet + a gamepad silhouette
const posterT = (key, bg, draw) => ctex(key, 256, 360, (g, w, h) => { g.fillStyle = bg; g.fillRect(0, 0, w, h); draw(g, w, h); g.lineWidth = 14; g.strokeStyle = '#1b1530'; g.strokeRect(0, 0, w, h); });
const p1 = posterT('gcp1', '#1d2b5e', (g, w, h) => { for (let i = 0; i < 40; i++) { g.fillStyle = '#ffffff'; g.fillRect((i * 67) % w, (i * 113) % h, 3, 3); }
  g.fillStyle = '#f2a02c'; g.beginPath(); g.arc(w / 2, h / 2, 70, 0, 7); g.fill(); g.strokeStyle = '#ffd84a'; g.lineWidth = 10; g.beginPath(); g.ellipse(w / 2, h / 2, 118, 26, -0.3, 0, 7); g.stroke(); });
const p2 = posterT('gcp2', '#e8483f', (g, w, h) => { g.fillStyle = '#1b1530'; g.beginPath(); g.ellipse(w / 2 - 50, h / 2 + 10, 42, 52, 0, 0, 7); g.ellipse(w / 2 + 50, h / 2 + 10, 42, 52, 0, 0, 7); g.fill(); g.fillRect(w / 2 - 60, h / 2 - 34, 120, 60);
  g.fillStyle = '#ffd84a'; g.fillRect(w / 2 - 62, h / 2 - 8, 30, 10); g.fillRect(w / 2 - 52, h / 2 - 18, 10, 30); g.fillStyle = '#4fc3f7'; g.beginPath(); g.arc(w / 2 + 50, h / 2 - 8, 8, 0, 7); g.arc(w / 2 + 64, h / 2 + 6, 8, 0, 7); g.fill(); });
add(G, new THREE.PlaneGeometry(0.42, 0.59), flat('#ffffff', p1), -1.15, 1.95, -3.16, { cast: false, recv: false });
add(G, new THREE.PlaneGeometry(0.42, 0.59), flat('#ffffff', p2), -0.55, 2.0, -3.16, { cast: false, recv: false });
// ---- gaming chair: seat top 0.47, front edge z -2.03 ----
export const SEAT = 0.47, FX = 0, FZ = -2.0;
const chM = mat('#2b2e36'), chA = mat('#8a4fd6');
box(G, chM, -0.27, 0.37, -2.55, 0.54, 0.1, 0.52); // seat cushion (top 0.47)
box(G, chA, -0.275, 0.4, -2.56, 0.04, 0.06, 0.54, 0, { cast: false }); box(G, chA, 0.235, 0.4, -2.56, 0.04, 0.06, 0.54, 0, { cast: false });
box(G, chM, -0.26, 0.47, -2.62, 0.52, 1.0, 0.1); // backrest
box(G, chA, -0.1, 0.55, -2.53, 0.2, 0.85, 0.012, 0, { cast: false }); // purple stripe 1 cm proud of the backrest front (z -2.52)
box(G, chM, -0.15, 1.47, -2.6, 0.3, 0.12, 0.08); // headrest
add(G, new THREE.CylinderGeometry(0.035, 0.035, 0.3, 10), mat('#5b6270'), 0, 0.2, -2.3);
for (let i = 0; i < 5; i++) { const a = i * 1.2566; box(G, mat('#2b2e36'), Math.cos(a) * 0.15 - 0.15, 0.03, -2.3 + Math.sin(a) * 0.15 - 0.02, 0.3, 0.04, 0.04, 0, { ry: -a }); }
// ---- desk on his left ----
export const DESK = { x0: -1.3, x1: -0.42, z0: -2.75, z1: -1.95, top: 0.74 };
box(G, mat('#ffffff', P.wood('#2f2b3a', '#17141e', 'gcdesk')), DESK.x0, 0.7, DESK.z0, 0.88, 0.04, 0.8, 0.8);
for (const [x, z] of [[-1.27, -2.72], [-0.47, -2.72], [-1.27, -2.0], [-0.47, -2.0]]) box(G, mat('#1b1a22'), x, 0, z, 0.04, 0.7, 0.04);
// RGB strip just under the desk's front edge and along the back wall (emissive flat material, colour set per frame)
const rgbM = flat('#ff3ad8'); const rgb1 = box(G, rgbM, -1.3, 0.66, -1.93, 0.88, 0.025, 0.012, 0, { cast: false, recv: false });
const rgb2 = box(G, rgbM, -1.6, 0.78, -3.16, 2.0, 0.025, 0.012, 0, { cast: false, recv: false });
// keyboard + mouse
box(G, mat('#1b1a22'), -1.0, 0.74, -2.2, 0.36, 0.02, 0.13, 0, { ry: 0.6 }); box(G, mat('#1b1a22'), -0.62, 0.74, -2.08, 0.06, 0.025, 0.09);
// mug (plain)
add(G, new THREE.CylinderGeometry(0.04, 0.04, 0.1, 16), mat('#4fc3f7'), -1.18, 0.79, -2.5);
// ---- monitor angled toward Felix and the camera ----
export const MON = { x: -0.82, y: 1.12, z: -2.45, ry: 0.62, w: 0.6, h: 0.34 };
const monG = new THREE.Group(); G.add(monG); monG.position.set(MON.x, MON.y, MON.z); monG.rotation.y = MON.ry;
box(monG, mat('#16151b'), -MON.w / 2 - 0.025, -MON.h / 2 - 0.025, -0.05, MON.w + 0.05, MON.h + 0.05, 0.045);
add(G, new THREE.CylinderGeometry(0.02, 0.02, 0.24, 10), mat('#16151b'), MON.x - Math.sin(MON.ry) * 0.06, 0.86, MON.z - Math.cos(MON.ry) * 0.06);
box(G, mat('#16151b'), MON.x - 0.12, 0.74, MON.z - 0.12, 0.24, 0.015, 0.18, 0, { ry: MON.ry });
const scC = document.createElement('canvas'); scC.width = 768; scC.height = 432; const sg = scC.getContext('2d');
const scTex = new THREE.CanvasTexture(scC); scTex.colorSpace = THREE.SRGBColorSpace; scTex.anisotropy = 8;
const screen = add(monG, new THREE.PlaneGeometry(MON.w, MON.h), flat('#ffffff', scTex), 0, 0, 0.0, { cast: false, recv: false });
reg('monitor screen', 'room', screen);
export const MONC = new THREE.Vector3(MON.x, MON.y, MON.z);
// game picture: { mode: 'play'|'lose', round, t (scroll frames) }
const PL = '#1b1530';
let lastS = '';
function drawScreen(s) {
  const key = JSON.stringify(s); if (key === lastS) return; lastS = key;
  const g = sg, w = 768, h = 432, t = s.t || 0;
  const sky = g.createLinearGradient(0, 0, 0, h); sky.addColorStop(0, '#2a1a5e'); sky.addColorStop(1, '#6a3ab2'); g.fillStyle = sky; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 30; i++) { g.fillStyle = '#ffffff'; g.fillRect(((i * 97 - t * 0.6) % w + w) % w, (i * 53) % 220, 3, 3); }
  // far hills
  g.fillStyle = '#4b2f8f'; for (let i = -1; i < 6; i++) { const x = ((i * 190 - t * 1.2) % 1140 + 1140) % 1140 - 190; g.beginPath(); g.arc(x + 95, 330, 110, Math.PI, 0); g.fill(); }
  // ground tiles scroll
  g.fillStyle = '#3fbf6a'; g.fillRect(0, 330, w, 20); g.fillStyle = '#7a4a2f'; g.fillRect(0, 350, w, h - 350);
  for (let i = -1; i < 14; i++) { const x = ((i * 64 - t * 4) % 896 + 896) % 896 - 64; g.fillStyle = '#5e3822'; g.fillRect(x, 360, 30, 14); g.fillRect(x + 30, 392, 30, 14); }
  // obstacle blocks
  for (let i = 0; i < 3; i++) { const x = ((i * 300 + 600 - t * 4) % 900 + 900) % 900 - 60; g.fillStyle = '#ffd84a'; g.fillRect(x, 280, 50, 50); g.lineWidth = 5; g.strokeStyle = PL; g.strokeRect(x, 280, 50, 50); g.fillStyle = PL; g.font = 'bold 34px "Arial Black", Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('?', x + 25, 307); }
  // hero blob: hops on a 24-frame period
  const lose = s.mode === 'lose', hop = lose ? 0 : Math.max(0, Math.sin((t % 24) / 24 * Math.PI)) * 70;
  const hx = 200, hy = 300 - hop;
  g.save(); g.translate(hx, hy); if (lose) g.rotate(Math.PI);
  g.fillStyle = '#4fc3f7'; g.beginPath(); g.ellipse(0, 0, 30, 28, 0, 0, 7); g.fill(); g.lineWidth = 5; g.strokeStyle = PL; g.stroke();
  g.fillStyle = '#ffffff'; g.beginPath(); g.arc(8, -6, 8, 0, 7); g.fill(); g.fillStyle = PL; g.beginPath(); g.arc(10, -6, 4, 0, 7); g.fill(); g.restore();
  // HUD
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  if (s.round) { g.fillStyle = 'rgba(27,21,48,0.75)'; g.fillRect(w / 2 - 150, 22, 300, 70); g.font = 'bold 50px "Arial Black", Arial'; g.fillStyle = '#ffd84a'; g.fillText('ROUND ' + s.round, w / 2, 58); }
  if (lose) { g.fillStyle = 'rgba(27,21,48,0.55)'; g.fillRect(0, 0, w, h); const k = Math.min(1, (s.k ?? 1)); g.save(); g.translate(w / 2, h / 2 - 20); g.scale(0.7 + 0.3 * k, 0.7 + 0.3 * k);
    g.font = '112px "Arial Black", Arial'; g.lineWidth = 22; g.strokeStyle = PL; g.strokeText('YOU LOSE', 0, 0); g.fillStyle = '#e8483f'; g.fillText('YOU LOSE', 0, 0); g.restore(); }
  scTex.needsUpdate = true;
}
drawScreen({ mode: 'play', round: 1, t: 0 });
// ---- side table on his right ----
export const SIDE = { x0: 0.3, x1: 0.72, z0: -2.35, z1: -1.93, top: 0.6 };
box(G, mat('#ffffff', P.wood('#3b3348', '#1b1522', 'gcside')), SIDE.x0, 0.56, SIDE.z0, 0.42, 0.04, 0.42, 0.6);
for (const [x, z] of [[0.32, -2.33], [0.67, -2.33], [0.32, -1.98], [0.67, -1.98]]) box(G, mat('#1b1a22'), x, 0, z, 0.03, 0.56, 0.03);
// ---- party-size nacho bag (origin at the bottom centre, front faces +z); open top with a chip mound whose height = level ----
const bagT = ctex('gcbag', 256, 360, (g, w, h) => { g.fillStyle = '#e8483f'; g.fillRect(0, 0, w, h); g.fillStyle = '#c0392b'; g.fillRect(0, h - 44, w, 44); g.fillStyle = '#1b1530'; g.fillRect(0, 0, w, 20);
  for (const [x, y, r] of [[80, 230, 0.2], [160, 210, -0.5], [120, 270, 0.9], [180, 290, 0.3]]) { g.save(); g.translate(x, y); g.rotate(r); g.fillStyle = '#f2a02c'; g.beginPath(); g.moveTo(-36, 26); g.lineTo(40, 22); g.lineTo(4, -44); g.closePath(); g.fill(); g.lineWidth = 5; g.strokeStyle = '#a8461c'; g.stroke(); g.restore(); }
  g.fillStyle = '#ffd84a'; g.beginPath(); g.moveTo(40, 70); g.lineTo(216, 60); g.lineTo(200, 130); g.lineTo(56, 140); g.closePath(); g.fill(); g.lineWidth = 6; g.strokeStyle = '#1b1530'; g.stroke(); });
export const BIG = { w: 0.26, h: 0.38, d: 0.11 };
export const bigBag = new THREE.Group(); scene.add(bigBag);
{ const fr = flat('#ffffff', bagT), side = mat('#e8483f');
  add(bigBag, new THREE.BoxGeometry(BIG.w, BIG.h, BIG.d), [side, side, mat('#2a1a1a'), side, fr, side], 0, BIG.h / 2, 0);
  box(bigBag, mat('#e8483f'), -BIG.w / 2 - 0.004, BIG.h - 0.06, -BIG.d / 2 - 0.004, BIG.w + 0.008, 0.06, 0.012, 0, { cast: false }); // back lip
}
const mound = new THREE.Group(); bigBag.add(mound);
for (let i = 0; i < 9; i++) { const a = i * 2.4, r = 0.03 + 0.035 * ((i * 0.37) % 1);
  const c = add(mound, new THREE.ConeGeometry(0.032, 0.012, 3), mat('#f2a02c'), Math.cos(a) * r, 0.0, Math.sin(a) * r * 0.6, { rx: 0.9, rz: a });
}
/** world point of the bag's opening (where the hand dips in) */
export const BIG0 = { p: [0.5, SIDE.top, -2.12], ry: -0.25 };
// ---- small protein-chip bag (black with orange band) + crumple ----
const smT = ctex('gcsm', 256, 340, (g, w, h) => { g.fillStyle = '#2a2f3a'; g.fillRect(0, 0, w, h); g.fillStyle = '#f2a02c'; g.fillRect(0, 96, w, 70); g.fillStyle = '#ffffff';
  for (const [x, y] of [[90, 250], [160, 240], [125, 285]]) { g.beginPath(); g.ellipse(x, y, 30, 22, 0.3, 0, 7); g.fillStyle = '#e8c06a'; g.fill(); g.lineWidth = 4; g.strokeStyle = '#8a5a26'; g.stroke(); } });
export const SM = { w: 0.13, h: 0.18, d: 0.05 };
export const smBag = new THREE.Group(); scene.add(smBag);
{ const fr = flat('#ffffff', smT), side = mat('#2a2f3a'); add(smBag, new THREE.BoxGeometry(SM.w, SM.h, SM.d), [side, side, mat('#141414'), side, fr, side], 0, SM.h / 2, 0); }
// ---- 3D gamepad (origin at its centre, front faces +z) ----
export const pad = new THREE.Group(); scene.add(pad);
{ const b = mat('#2b2e36'); add(pad, new THREE.BoxGeometry(0.15, 0.06, 0.035), b, 0, 0, 0);
  for (const sd of [-1, 1]) add(pad, new THREE.CylinderGeometry(0.03, 0.026, 0.07, 14), b, sd * 0.075, -0.025, 0, { rz: sd * 0.35 });
  box(pad, mat('#4fc3f7'), -0.055, -0.004, 0.017, 0.03, 0.008, 0.004, 0, { cast: false }); box(pad, mat('#4fc3f7'), -0.044, -0.015, 0.017, 0.008, 0.03, 0.004, 0, { cast: false });
  for (const [x, y, c] of [[0.045, 0.012, '#e8483f'], [0.06, -0.002, '#ffd84a'], [0.03, -0.002, '#3fbf6a'], [0.045, -0.016, '#4f8fd6']]) add(pad, new THREE.SphereGeometry(0.006, 8, 6), mat(c), x, y, 0.018, { cast: false });
  add(pad, new THREE.BoxGeometry(0.03, 0.004, 0.004), flat('#8a4fd6'), 0, 0.02, 0.0185, { cast: false });
}
export const SETS = { room: { group: G, light: { dir: [-0.35, 0.6, 0.6], tgt: [-0.3, 0, -2.2], lit: [1.05, 0.98, 1.08], shade: [0.3, 0.28, 0.52], lift: [0.04, 0.03, 0.08], bg: '#151230', sat: 1.06, tint: '#e6dff0' } } };
const pose = (o, s) => { o.visible = !!s; if (s) { o.position.set(s.p[0], s.p[1], s.p[2]); o.rotation.set(s.rx || 0, s.ry || 0, s.rz || 0); } };
const HUE = ['#ff3ad8', '#8a4fd6', '#4fc3f7', '#3fbf6a', '#ffd84a', '#ff7a3a'];
/** st.big = {p, ry, level 0..1}, st.small = {p, ry, rx, rz, crumple 0..1}, st.pad = {p, ry, rx, rz}, st.screen = {...} */
export function setWorld(st, f) {
  pose(bigBag, st.big); if (st.big) { const L = Math.max(0, st.big.level ?? 1); mound.visible = L > 0.04; mound.position.y = 0.06 + (BIG.h - 0.06) * L; }
  pose(smBag, st.small); if (st.small) { const c = st.small.crumple || 0; smBag.scale.set(1 - 0.45 * c, 1 - 0.55 * c, 1 + 0.6 * c); }
  pose(pad, st.pad);
  // RGB: slow cycle, one colour step every 45 frames with a 15-frame blend (never strobes)
  const k = f / 45, i = Math.floor(k) % HUE.length, j = (i + 1) % HUE.length, t = Math.min(1, (k % 1) * 3);
  rgbM.color.set(HUE[i]).lerp(new THREE.Color(HUE[j]), t);
  drawScreen({ ...(st.screen || { mode: 'play', round: 1 }), t: st.screen?.frozen ?? f });
}
