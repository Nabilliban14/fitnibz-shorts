// 9:58 PM, Again (Dec 29, low-fat, TIME-LOOP) — game-night living room (adapted from movie-night / final-rose's living room).
// Back wall face z -3.2, right wall face x 2.4. Couch facing +z (seat top 0.47, front edge z -2.0, x -1.55..0.95).
// Coffee table (top 0.41, x -0.95..0.75, z -1.6..-1.15) with the two hero chip bags (Lay's Classic / Lay's Baked, one look each)
// and a bowl of pretzels-free veggies; corner TV on a console at the right, angled toward the couch: live canvas screen
// (field, players, TOUCHDOWN graphic, scoreboard bug with the "9:58 PM" clock, rewind lines). Window with night city, lamp,
// pennant without text, a football on the side table.
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import * as P from './paint.js';
import { ctex } from './paint.js';
export const TEXTPROPS = [];
const reg = (name, set, obj, opt = {}) => { TEXTPROPS.push({ name, set, obj, ...opt }); return obj; };
const cyl = (g, r0, r1, h, c, x, y, z, o = {}, seg = 18) => add(g, new THREE.CylinderGeometry(r0, r1, h, seg), typeof c === 'string' ? mat(c) : c, x, y + h / 2, z, o);
const G = new THREE.Group(); scene.add(G);
// ---- shell ----
box(G, mat('#ffffff', P.plaster('#35566b', 'gnwall')), -5, 0, -3.4, 6.95, 3, 0.2, 2.5, { cast: false });
box(G, mat('#ffffff', P.plaster('#2e4b5e', 'gnwall2')), -5.2, 0, -3.4, 0.2, 3, 9, 2.5, { cast: false });
box(G, mat('#ffffff', P.plaster('#2e4b5e', 'gnwall2')), 1.75, 0, -3.4, 0.2, 3, 9, 2.5, { cast: false });
box(G, mat('#24394a'), -5, 3.0, -3.4, 6.95, 0.1, 9, 0, { cast: false });
box(G, mat('#ffffff', P.wood('#8a6446', '#3b2a20', 'gnfloor')), -5, -0.1, -3.2, 6.95, 0.1, 9, 1.2, { cast: false });
box(G, mat('#ffffff', P.carpet('#c9a24a')), -2.0, 0, -2.3, 3.6, 0.008, 2.6, 1.5, { cast: false });
// baseboards (3 cm proud)
box(G, mat('#e9e2d0'), -5, 0, -3.2, 6.75, 0.1, 0.03, 0, { cast: false });
box(G, mat('#e9e2d0'), 1.72, 0, -3.2, 0.03, 0.1, 6, 0, { cast: false });
// window with night city (back wall, left)
box(G, mat('#e9e2d0'), -3.1, 0.9, -3.2, 1.7, 1.4, 0.04, 0, { cast: false });
add(G, new THREE.PlaneGeometry(1.5, 1.2), flat('#ffffff', P.cityNight()), -2.25, 1.6, -3.12, { cast: false, recv: false });
// pennant on the back wall above the couch (no words): orange/navy triangle 4 cm proud
const penT = ctex('gnpen', 512, 256, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = '#e8833a'; g.beginPath(); g.moveTo(0, 0); g.lineTo(w, h / 2); g.lineTo(0, h); g.closePath(); g.fill();
  g.fillStyle = '#1f2d4d'; g.fillRect(0, 0, 70, h); g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(110, h / 2 - 34); g.lineTo(260, h / 2); g.lineTo(110, h / 2 + 34); g.closePath(); g.fill(); });
const penM = flat('#ffffff', penT); penM.transparent = true; penM.alphaTest = 0.5;
add(G, new THREE.PlaneGeometry(0.7, 0.35), penM, -0.95, 2.3, -3.16, { cast: false, recv: false });
// ---- couch facing +z: seat top 0.47, front edge z -2.0 ----
export const COUCH = { x0: -1.25, x1: 1.05, seat: 0.47, front: -2.0 };
const cu = mat('#8a4a3a');
box(G, cu, -1.25, 0.12, -2.9, 2.3, 0.35, 0.9);
box(G, cu, -1.25, 0.12, -3.1, 2.3, 0.95, 0.25);
box(G, cu, -1.47, 0.12, -2.9, 0.22, 0.65, 0.9); box(G, cu, 1.05, 0.12, -2.9, 0.22, 0.65, 0.9);
for (const x of [-0.65, 0.5]) box(G, mat('#9c5848'), x - 0.57, 0.47, -2.88, 1.14, 0.04, 0.82);
box(G, mat('#e8833a'), -1.15, 0.51, -2.86, 0.38, 0.3, 0.12); box(G, mat('#1f2d4d'), 0.6, 0.51, -2.86, 0.38, 0.3, 0.12);
for (const x of [-1.4, 1.15]) box(G, mat('#3b2a20'), x, 0, -2.2, 0.08, 0.12, 0.08);
// floor lamp left of the couch + side table with a football
add(G, new THREE.CylinderGeometry(0.02, 0.02, 1.5, 8), mat('#2b2e36'), -2.35, 0.75, -2.7);
add(G, new THREE.CylinderGeometry(0.18, 0.26, 0.32, 20, 1, true), flat('#ffd98a'), -2.35, 1.6, -2.7);
add(G, new THREE.CylinderGeometry(0.2, 0.2, 0.02, 16), mat('#2b2e36'), -2.35, 0.01, -2.7);
box(G, mat('#ffffff', P.wood('#6b4a32', '#2e1d14', 'gnst')), -2.2, 0, -2.25, 0.42, 0.5, 0.42);
const fb = add(G, new THREE.SphereGeometry(0.1, 18, 12), mat('#8a4a26'), -1.99, 0.565, -2.04, { rz: 0.3 }); fb.scale.set(1.5, 0.95, 0.95);
box(G, mat('#ffffff'), -2.06, 0.62, -1.99, 0.12, 0.008, 0.012, 0, { rz: 0.3 });
// ---- coffee table ----
export const TOP = 0.41;
box(G, mat('#ffffff', P.wood('#a87a52', '#4a3020', 'gnct')), -0.95, 0.36, -1.6, 1.7, 0.05, 0.45, 0.8);
for (const [x, z] of [[-0.9, -1.55], [0.65, -1.55], [-0.9, -1.25], [0.65, -1.25]]) box(G, mat('#4a3020'), x, 0, z, 0.05, 0.36, 0.05);
// veggie tray (no text) in the middle of the table
cyl(G, 0.15, 0.13, 0.03, '#f4f1ea', 0.06, TOP, -1.42, {}, 28);
for (let i = 0; i < 12; i++) { const a = i * 0.52, r = 0.08; const c = add(G, new THREE.CylinderGeometry(0.012, 0.008, 0.09, 8), mat(i % 3 ? '#f08a2c' : '#7cc36a'), 0.06 + r * Math.cos(a), TOP + 0.045, -1.42 + r * Math.sin(a) * 0.8, { rz: Math.PI / 2, ry: a }); }
// two soda cans (plain, no print)
cyl(G, 0.033, 0.033, 0.12, '#4f8fd6', 0.62, TOP, -1.5); cyl(G, 0.033, 0.033, 0.12, '#4f8fd6', -0.82, TOP, -1.5);
// ---- chip bags (origin at the bottom centre; front faces +z) ----
const bagTex = (key, base, band, word, sub, subCol) => ctex(key, 256, 360, (g, w, h) => {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  g.fillStyle = band; g.fillRect(0, 0, w, 46); g.fillRect(0, h - 40, w, 40);
  // banner ribbon with the brand
  g.fillStyle = '#e8483f'; g.beginPath(); g.ellipse(w / 2, 120, 104, 56, 0, 0, 7); g.fill(); g.lineWidth = 7; g.strokeStyle = '#ffd24a'; g.stroke();
  g.fillStyle = '#ffffff'; g.font = 'bold 64px "Arial Black", Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText("LAY'S", w / 2, 124);
  g.fillStyle = subCol; g.font = 'bold 44px "Arial Black", Arial'; g.fillText(sub, w / 2, 214);
  // drawn chips
  for (const [x, y, r] of [[86, 290, 34], [150, 282, 38], [118, 306, 30]]) { g.fillStyle = '#f7d36a'; g.beginPath(); g.ellipse(x, y, r, r * 0.72, 0.3, 0, 7); g.fill(); g.lineWidth = 4; g.strokeStyle = '#c98a2a'; g.stroke(); }
});
function makeBag(key, base, band, sub, subCol) {
  const g = new THREE.Group(); scene.add(g);
  const front = flat('#ffffff', bagTex(key, base, band, '', sub, subCol));
  const bw = 0.2, bh = 0.28, bd = 0.06;
  const body = add(g, new THREE.BoxGeometry(bw, bh, bd), [mat(base), mat(base), mat(band), mat(base), front, mat(base)], 0, bh / 2, 0);
  // crimped seal: two halves so the bag can be pulled open
  const L = new THREE.Group(), R = new THREE.Group(); g.add(L); g.add(R); L.position.set(0, bh, 0); R.position.set(0, bh, 0);
  add(L, new THREE.BoxGeometry(bw / 2 + 0.005, 0.035, 0.02), mat(band), -bw / 4, 0.0175, 0.012); add(R, new THREE.BoxGeometry(bw / 2 + 0.005, 0.035, 0.02), mat(band), bw / 4, 0.0175, -0.012);
  // opening (hidden until opened): dark mouth + chips peeking out
  const mouth = new THREE.Group(); g.add(mouth); mouth.position.set(0, bh + 0.002, 0);
  add(mouth, new THREE.BoxGeometry(bw * 0.9, 0.004, bd * 0.8), flat('#3b2a1a'), 0, 0, 0);
  for (const [x, z, r] of [[-0.05, 0.0, 0.3], [0.02, -0.01, -0.4], [0.06, 0.008, 0.6], [-0.01, 0.01, 1.1]]) add(mouth, new THREE.CylinderGeometry(0.03, 0.03, 0.006, 14), mat('#f7d36a'), x, 0.01, z, { rx: 0.9, rz: r });
  mouth.visible = false;
  g.userData = { L, R, mouth, front: body };
  return g;
}
export const BAG = { w: 0.2, h: 0.28, d: 0.06 }, SEAL_ROT = 0.6, SEAL_DX = 0.03;
/** local (bag-origin) point of the outer tip of the seal half on side sd (-1 left, +1 right) when the bag is opened by o (0..1) */
export const sealTip = (o, sd) => [sd * (SEAL_DX * o + 0.1 * Math.cos(SEAL_ROT * o)), BAG.h + 0.0175 + 0.1 * Math.sin(SEAL_ROT * o), 0];
export const classic = makeBag('lclassic', '#ffd24a', '#e8483f', 'CLASSIC', '#c0392b');
export const baked = makeBag('lbaked', '#fbf3df', '#2f6fb3', 'BAKED', '#2f6fb3');
// label registration: a thin plane on the front so the checker sees the printed area
const lblBox = (b) => { const m = add(b, new THREE.PlaneGeometry(0.2, 0.28), new THREE.MeshBasicMaterial({ visible: false }), 0, 0.14, 0.031); return m; };
reg('classic bag', 'room', lblBox(classic)); reg('baked bag', 'room', lblBox(baked));
// phone lying on the table (after Benny puts it down)
export const tphone = new THREE.Group(); scene.add(tphone);
add(tphone, new THREE.BoxGeometry(0.075, 0.012, 0.15), mat('#2c2f38'), 0, 0.006, 0);
// ---- TV on a swing-arm wall mount (right wall), angled toward the couch; low console under it ----
export const TV = { x: 1.4, z: -1.05, ry: -1.0, y: 0, w: 0.88, h: 0.495 }, TVY = 1.78;
box(G, mat('#ffffff', P.wood('#5a3a28', '#2e1d14', 'gncon')), 1.3, 0, -1.75, 0.42, 0.5, 1.3);
for (const z of [-1.6, -1.0]) box(G, mat('#3b2a20'), 1.27, 0.12, z - 0.12, 0.03, 0.26, 0.4, 0, { cast: false });
box(G, mat('#2b2e36'), 1.48, 0.5, -1.3, 0.12, 0.3, 0.12); box(G, mat('#ff4f4f'), 1.46, 0.62, -1.235, 0.02, 0.02, 0.012, 0, { cast: false }); // game console box
const tvG = new THREE.Group(); G.add(tvG); tvG.position.set(TV.x, TVY, TV.z); tvG.rotation.y = TV.ry;
// swing arm from the wall to the TV back
const arm = new THREE.Vector3(1.74, TVY, -1.2), back = new THREE.Vector3(TV.x + Math.sin(TV.ry) * -0.06, TVY, TV.z + Math.cos(TV.ry) * -0.06), am = arm.clone().add(back).multiplyScalar(0.5);
add(G, new THREE.BoxGeometry(arm.distanceTo(back), 0.05, 0.05), mat('#2b2e36'), am.x, am.y, am.z, { ry: -Math.atan2(back.z - arm.z, back.x - arm.x) });
box(G, mat('#2b2e36'), 1.72, TVY - 0.15, -1.32, 0.03, 0.3, 0.24);
box(tvG, mat('#1d1b22'), -TV.w / 2 - 0.04, -TV.h / 2 - 0.04, -0.07, TV.w + 0.08, TV.h + 0.08, 0.06); // body (front face z -0.01)
// bezel lips around the screen (front at z 0.06) so the screen (z 0.035) sits recessed, 4.5 cm off the body face
box(tvG, mat('#16151b'), -TV.w / 2 - 0.04, TV.h / 2, -0.01, TV.w + 0.08, 0.04, 0.07);
box(tvG, mat('#16151b'), -TV.w / 2 - 0.04, -TV.h / 2 - 0.04, -0.01, TV.w + 0.08, 0.04, 0.07);
box(tvG, mat('#16151b'), -TV.w / 2 - 0.04, -TV.h / 2, -0.01, 0.04, TV.h, 0.07);
box(tvG, mat('#16151b'), TV.w / 2, -TV.h / 2, -0.01, 0.04, TV.h, 0.07);
const tvC = document.createElement('canvas'); tvC.width = 1024; tvC.height = 576; const tg = tvC.getContext('2d');
const tvTex = new THREE.CanvasTexture(tvC); tvTex.colorSpace = THREE.SRGBColorSpace; tvTex.anisotropy = 8;
export const screen = add(tvG, new THREE.PlaneGeometry(TV.w, TV.h), flat('#ffffff', tvTex), 0, 0, 0.035, { cast: false, recv: false });
reg('tv screen', 'room', screen);
/** world position of the screen centre + its normal */
export const TVC = new THREE.Vector3(TV.x + Math.sin(TV.ry) * 0.035, TVY, TV.z + Math.cos(TV.ry) * 0.035), TVN = new THREE.Vector3(Math.sin(TV.ry), 0, Math.cos(TV.ry));
export const tvPoint = (u, v, d = 0) => { const r = new THREE.Vector3(Math.cos(TV.ry), 0, -Math.sin(TV.ry)); return TVC.clone().addScaledVector(r, u * TV.w / 2).add(new THREE.Vector3(0, v * TV.h / 2, 0)).addScaledVector(TVN, d); };
// ---- TV picture: field + players + bug; tv = { mode: 'game'|'td'|'rew', p: 0..1 play progress, clock: '9:58 PM', f } ----
const PL = '#2a1630';
function player(g, x, y, s, col, num, run, arms = 0) {
  g.save(); g.translate(x, y); g.scale(s, s); g.lineWidth = 5; g.strokeStyle = PL; g.lineCap = 'round';
  const k = Math.sin(run * 0.9);
  g.beginPath(); g.moveTo(0, 20); g.lineTo(-14 * k, 58); g.moveTo(0, 20); g.lineTo(14 * k, 58); g.stroke();
  g.fillStyle = col; g.beginPath(); g.ellipse(0, 0, 20, 26, 0, 0, 7); g.fill(); g.stroke();
  g.beginPath(); if (arms) { g.moveTo(-16, -10); g.lineTo(-30, -48); g.moveTo(16, -10); g.lineTo(30, -48); } else { g.moveTo(-16, -6); g.lineTo(-26, 12 + 8 * k); g.moveTo(16, -6); g.lineTo(28, 10 - 8 * k); } g.stroke();
  g.fillStyle = '#d9dee4'; g.beginPath(); g.arc(0, -36, 15, 0, 7); g.fill(); g.stroke();
  g.fillStyle = col; g.fillRect(-15, -40, 30, 6);
  g.restore();
}
let lastTV = '';
function drawTV(tv) {
  const key = JSON.stringify(tv); if (key === lastTV) return; lastTV = key;
  const g = tg, w = 1024, h = 576, p = tv.p ?? 0;
  // field: stripes scroll with the camera following the runner
  const off = -p * 900;
  g.fillStyle = '#3f8f4f'; g.fillRect(0, 0, w, h);
  for (let i = -2; i < 14; i++) { const x = ((i * 120 + off) % 1440 + 1440) % 1440 - 200; g.fillStyle = i % 2 ? '#4a9c58' : '#3f8f4f'; g.fillRect(x, 0, 120, h); g.fillStyle = 'rgba(255,255,255,0.8)'; g.fillRect(x, 0, 6, h); }
  // end zone (orange) arrives at the end of the play
  const ez = w + 120 - p * 560; g.fillStyle = '#e8833a'; g.fillRect(ez, 0, w, h); g.fillStyle = 'rgba(255,255,255,0.85)'; g.fillRect(ez, 0, 10, h);
  // crowd strip
  g.fillStyle = '#26303f'; g.fillRect(0, 0, w, 70); for (let i = 0; i < 70; i++) { g.fillStyle = ['#e8833a', '#ffffff', '#1f2d4d', '#f2c14e'][i % 4]; g.beginPath(); g.arc((i * 37 + off * 0.3 + 4000) % 1100 - 40, 26 + (i % 3) * 16, 9, 0, 7); g.fill(); }
  // players: runner (orange) chased by two defenders (navy)
  const run = (tv.f ?? 0) * (tv.mode === 'rew' ? -1.6 : 1);
  const rx = 330 + p * 260, td = tv.mode === 'td';
  player(g, rx + 0, 300, 1.6, '#e8833a', 0, run, td ? 1 : 0);
  if (!td) { g.fillStyle = '#8a4a26'; g.beginPath(); g.ellipse(rx + 34, 300, 16, 10, -0.4, 0, 7); g.fill(); g.lineWidth = 4; g.strokeStyle = PL; g.stroke(); }
  player(g, rx - 190 - 40 * (1 - p), 330, 1.5, '#1f2d4d', 0, run + 1.5); player(g, rx - 300, 270, 1.4, '#1f2d4d', 0, run + 3);
  if (td) { // TOUCHDOWN graphic
    const k = Math.min(1, ((tv.f ?? 0) - (tv.tdF ?? 0)) / 6), s = 0.6 + 0.4 * k;
    g.save(); g.translate(w / 2, 230); g.scale(s, s); g.rotate(-0.06); g.font = '112px "Arial Black", Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
    g.lineWidth = 22; g.strokeStyle = PL; g.strokeText('TOUCHDOWN!', 0, 0); g.fillStyle = ((tv.f ?? 0) >> 2) % 2 ? '#ffd84a' : '#ffffff'; g.fillText('TOUCHDOWN!', 0, 0); g.restore();
    for (let i = 0; i < 26; i++) { g.fillStyle = ['#ffd84a', '#e8483f', '#4fc3f7', '#ffffff'][i % 4]; g.fillRect((i * 151 + (tv.f ?? 0) * 3) % w, (i * 97 + (tv.f ?? 0) * 11) % h, 14, 8); }
  }
  if (tv.mode === 'rew') { // VHS rewind on the TV picture
    g.fillStyle = 'rgba(40,50,140,0.25)'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 3; i++) { const y = (((tv.f ?? 0) * 53 + i * 200) % (h + 80)) - 40; g.fillStyle = 'rgba(255,255,255,0.55)'; g.fillRect(0, y, w, 10 + 6 * i); }
    g.font = '90px "Arial Black", Arial'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.lineWidth = 14; g.strokeStyle = PL; g.lineJoin = 'round'; g.strokeText('◀◀', 40, 140); g.fillStyle = '#ffffff'; g.fillText('◀◀', 40, 140);
  }
  // scoreboard bug with the clock
  const by = h - 112; g.fillStyle = '#1f2d4d'; g.fillRect(30, by, w - 60, 82); g.lineWidth = 6; g.strokeStyle = '#ffffff'; g.strokeRect(30, by, w - 60, 82);
  g.fillStyle = '#e8833a'; g.fillRect(36, by + 6, 300, 70); g.fillStyle = '#ffffff'; g.font = 'bold 46px "Arial Black", Arial'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(td || p > 0.98 ? 'HOME 27' : 'HOME 21', 186, by + 43); g.fillText('AWAY 24', 470, by + 43);
  g.fillStyle = '#ffd84a'; g.fillRect(w - 330, by + 6, 288, 70); g.fillStyle = PL; g.font = 'bold 50px "Arial Black", Arial'; g.fillText(tv.clock || '9:58 PM', w - 186, by + 44);
  tvTex.needsUpdate = true;
}
drawTV({ mode: 'game', p: 0, clock: '9:58 PM', f: 0 });
export const SETS = { room: { group: G, light: { dir: [-0.5, 0.65, 0.55], tgt: [0, 0, -1.8], lit: [1.18, 1.0, 0.86], shade: [0.3, 0.32, 0.5], lift: [0.03, 0.03, 0.06], bg: '#1b2a36', sat: 1.04, tint: '#e6dde8' } } };
const pose = (o, s) => { o.visible = !!s; if (s) { o.position.set(s.p[0], s.p[1], s.p[2]); o.rotation.set(s.rx || 0, s.ry || 0, s.rz || 0); } };
/** st.bags = { classic: {p, rx, ry, rz, open}, baked: {...} }, st.tphone = {p, ry}, st.tv = {...} */
export function setWorld(st, f) {
  for (const [k, b] of [['classic', classic], ['baked', baked]]) { const s = st.bags?.[k]; pose(b, s); if (s) { const o = s.open || 0; b.userData.L.rotation.z = -SEAL_ROT * o; b.userData.R.rotation.z = SEAL_ROT * o; b.userData.L.position.x = -SEAL_DX * o; b.userData.R.position.x = SEAL_DX * o; b.userData.mouth.visible = o > 0.15; } }
  pose(tphone, st.tphone);
  drawTV({ ...(st.tv || { mode: 'game', p: 0, clock: '9:58 PM' }), f: st.tv?.mode === 'game' && !st.tv?.anim ? 0 : f });
}
