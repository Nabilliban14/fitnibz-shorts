// Garage Mac (Jan 1, bulking, Type B) — Kenji's garage WOODSHOP on a Saturday (adapted from examples/dear-big-toe, now daytime).
// Camera looks −z, screen right = +x. Concrete floor with sawdust, back wall face z −3.0 with a roll-up door HALF OPEN (panel raised
// to y 1.35..2.3, 4 cm proud) and the sunny driveway/lawn seen below it (painted plane 3 cm proud of the wall), pegboard with tools
// and a hand saw, lumber leaning on the right wall area, a shop-vac. Workbench x −0.85..0.85, z −1.35..−0.75, top 0.92.
// On the bench: a half-built side table (right, x 0.42, z −1.05, top surface 1.29) that can wobble (rocks on its short leg),
// C-clamps + a yellow level (left), the mac box (blue "MAC & CHEESE" or the pink "PROTEIN MAC"), a sanding block.
// Kenji stands behind the bench at z −1.62. Movable things are posed from st (story.js): st.box, st.held, st.eat, st.sand, st.wobble, st.tbowl.
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import * as P from './paint.js';
import { ctex } from './paint.js';
export const TEXTPROPS = [];
const reg = (name, set, obj, opt = {}) => { TEXTPROPS.push({ name, set, obj, ...opt }); return obj; };
const INK = '#2a1630';
const G = new THREE.Group(); scene.add(G);
const concrete = ctex('garFloorDay', 256, 256, (g, w, h) => { g.fillStyle = '#a7a6aa'; g.fillRect(0, 0, w, h); for (let i = 0; i < 400; i++) { g.fillStyle = i % 2 ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)'; g.fillRect((i * 97) % w, (i * 57) % h, 3, 3); } g.strokeStyle = 'rgba(40,40,50,0.3)'; g.lineWidth = 3; g.strokeRect(0, 0, w, h); });
box(G, mat('#ffffff', concrete), -5, -0.1, -4, 10, 0.1, 8, 2, { cast: false });
box(G, mat('#ffffff', P.plaster('#d8d0bc', 'garwd')), -5, 0, -3.2, 10, 3.2, 0.2, 2.5, { cast: false });
box(G, mat('#ffffff', P.plaster('#cbc2ad', 'garwd2')), -5.2, 0, -3.2, 0.2, 3.2, 8, 2.5, { cast: false });
box(G, mat('#ffffff', P.plaster('#cbc2ad', 'garwd2')), 5, 0, -3.2, 0.2, 3.2, 8, 2.5, { cast: false });
// ---- roll-up door, half open: the panel raised, sunny driveway + lawn + houses under it ----
const door = ctex('garDoorDay', 256, 128, (g, w, h) => { g.fillStyle = '#f1ece0'; g.fillRect(0, 0, w, h); g.strokeStyle = '#a39c88'; g.lineWidth = 5; for (let y = 0; y <= h; y += 64) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); } for (let x = 32; x < w; x += 64) for (let y = 12; y < h; y += 64) g.strokeRect(x - 26, y, 52, 40); });
box(G, mat('#ffffff', door), -3.3, 1.35, -3.0, 2.6, 0.95, 0.04, 0, { cast: false });
box(G, mat('#8d8a80'), -3.3, 1.31, -2.98, 2.6, 0.05, 0.05, 0, { cast: false });           // bottom rail of the raised door
const outside = ctex('garOutside', 512, 256, (g, w, h) => {
  const sky = g.createLinearGradient(0, 0, 0, h * 0.45); sky.addColorStop(0, '#8fd0f2'); sky.addColorStop(1, '#cdeefc'); g.fillStyle = sky; g.fillRect(0, 0, w, h * 0.45);
  for (const [x, c, r] of [[10, '#f2c14e', '#b3263f'], [180, '#9fd0c0', '#3b5b8a'], [350, '#f4ecd8', '#7a4a2f']]) { g.fillStyle = c; g.fillRect(x, 50, 140, 70); g.fillStyle = r; g.beginPath(); g.moveTo(x - 10, 52); g.lineTo(x + 70, 12); g.lineTo(x + 150, 52); g.fill();
    g.fillStyle = '#ffffff'; g.fillRect(x + 20, 70, 28, 24); g.fillRect(x + 92, 70, 28, 24); g.strokeStyle = INK; g.lineWidth = 3; g.strokeRect(x, 50, 140, 70); }
  g.fillStyle = '#7cc36a'; g.fillRect(0, h * 0.45, w, h * 0.2);
  g.fillStyle = '#56a85e'; for (let i = 0; i < 9; i++) { g.beginPath(); g.arc(30 + i * 60, h * 0.45, 22, Math.PI, 0); g.fill(); }
  g.fillStyle = '#c9c4b8'; g.fillRect(0, h * 0.65, w, h * 0.35);
  g.strokeStyle = 'rgba(0,0,0,0.1)'; g.lineWidth = 3; for (let x = 0; x < w; x += 128) { g.beginPath(); g.moveTo(x, h * 0.65); g.lineTo(x - 40, h); g.stroke(); }
});
add(G, new THREE.PlaneGeometry(2.6, 1.33), flat('#ffffff', outside), -2.0, 0.665, -2.97, { cast: false, recv: false });
box(G, mat('#6b6b75'), -3.38, 0, -2.98, 0.08, 2.4, 0.06); box(G, mat('#6b6b75'), -0.72, 0, -2.98, 0.08, 2.4, 0.06); box(G, mat('#6b6b75'), -3.38, 2.3, -2.98, 2.74, 0.1, 0.06);
// sunlight patch on the floor inside the door
add(G, new THREE.PlaneGeometry(2.4, 1.4), new THREE.MeshBasicMaterial({ color: '#fff3c4', transparent: true, opacity: 0.25, depthWrite: false }), -2.0, 0.006, -2.2, { rx: -Math.PI / 2, cast: false, recv: false });
// pegboard with tools + a hand saw (4 cm proud)
const peg = ctex('garPegDay', 512, 256, (g, w, h) => { g.fillStyle = '#d2ad74'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(60,40,20,0.4)'; for (let x = 8; x < w; x += 16) for (let y = 8; y < h; y += 16) { g.beginPath(); g.arc(x, y, 2.2, 0, 7); g.fill(); }
  g.lineCap = 'round'; const tool = (x, y, l, c, hd) => { g.strokeStyle = INK; g.lineWidth = 14; g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + l); g.stroke(); g.strokeStyle = c; g.lineWidth = 9; g.stroke(); g.fillStyle = hd; g.fillRect(x - 16, y - 6, 32, 18); };
  tool(50, 40, 120, '#e8483f', '#6b6b75'); tool(110, 50, 110, '#f2c14e', '#6b6b75'); tool(170, 40, 140, '#4f8fd6', '#9fb4c7');
  g.fillStyle = '#c9ced6'; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.moveTo(250, 70); g.lineTo(420, 60); g.lineTo(420, 110); g.lineTo(250, 150); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = INK; for (let x = 252; x < 418; x += 10) { const yb = 150 - (x - 250) * (40 / 170); g.beginPath(); g.moveTo(x, yb); g.lineTo(x + 5, yb + 7); g.lineTo(x + 10, yb - 2); g.fill(); }
  g.fillStyle = '#b5652f'; g.beginPath(); g.moveTo(420, 50); g.lineTo(480, 50); g.lineTo(480, 130); g.lineTo(420, 120); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#d2ad74'; g.fillRect(436, 72, 28, 34); g.strokeRect(436, 72, 28, 34);
  g.strokeStyle = INK; g.lineWidth = 6; g.strokeRect(3, 3, w - 6, h - 6); });
box(G, mat('#ffffff', peg), -0.2, 1.15, -3.0, 2.6, 1.3, 0.04, 0, { cast: false });
// lumber boards leaning on the wall (right) + a shop-vac
for (let i = 0; i < 4; i++) box(G, mat('#ffffff', P.wood(['#e2bf8a', '#d6ae76', '#e8c897', '#caa06a'][i], '#8a6338', 'lum' + i)), 2.7 + i * 0.16, 0, -2.85 + i * 0.03, 0.1, 2.1 - i * 0.12, 0.04, 0, { rz: -0.08, cast: false });
add(G, new THREE.CylinderGeometry(0.22, 0.24, 0.5, 20), mat('#e8483f'), 3.6, 0.25, -2.4); add(G, new THREE.CylinderGeometry(0.2, 0.22, 0.12, 20), mat('#2b2e36'), 3.6, 0.56, -2.4);
for (const [x, z, s] of [[-0.3, -0.45, 0.22], [0.55, -0.55, 0.16], [-1.2, -1.6, 0.18], [1.4, -1.0, 0.2]]) { const m = add(G, new THREE.SphereGeometry(1, 14, 6, 0, Math.PI * 2, 0, Math.PI / 2), mat('#e8cf9c'), x, 0, z, { cast: false }); m.scale.set(s, 0.025, s * 0.7); }
// ---- workbench ----
export const BENCH = { x0: -0.85, x1: 0.85, z0: -1.35, z1: -0.75, top: 0.92 };
const T = BENCH.top;
box(G, mat('#ffffff', P.wood('#c98f5a', '#7a5532', 'garbench')), BENCH.x0, 0.87, BENCH.z0, 1.7, 0.05, 0.6);
for (const [x, z] of [[-0.8, -1.3], [0.74, -1.3], [-0.8, -0.86], [0.74, -0.86]]) box(G, mat('#5a3b22'), x, 0, z, 0.06, 0.87, 0.06);
box(G, mat('#5a3b22'), -0.8, 0.22, -1.3, 1.6, 0.04, 0.5);
box(G, mat('#e8483f'), -0.6, 0.26, -1.25, 0.3, 0.14, 0.2);
for (const [x, z, s] of [[-0.1, -0.86, 0.06], [0.7, -0.82, 0.05]]) { const m = add(G, new THREE.SphereGeometry(1, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2), mat('#ecd5a6'), x, T, z, { cast: false }); m.scale.set(s, 0.012, s * 0.6); }
// C-clamps + a level (left of the bench)
const clampM = mat('#4f8fd6'), steel = mat('#8d949c');
for (const x of [-0.74, -0.62]) { const c = new THREE.Group(); G.add(c); c.position.set(x, T, -0.84);
  add(c, new THREE.TorusGeometry(0.05, 0.012, 8, 20, Math.PI * 1.4), clampM, 0, 0.05, 0, { rz: -0.35 }); add(c, new THREE.CylinderGeometry(0.006, 0.006, 0.09, 8), steel, 0.03, 0.045, 0); }
box(G, mat('#f2c14e'), -0.8, T, -1.28, 0.42, 0.035, 0.04); box(G, mat('#7cc36a'), -0.62, T + 0.036, -1.27, 0.06, 0.004, 0.02);
// ---- half-built side table on the bench (group pivots for the wobble) ----
export const TBL = { x: 0.42, z: -1.05, w: 0.42, d: 0.32, legH: 0.18, top: 0.03 };
export const TTOP = T + TBL.legH + TBL.top;             // 1.19: table-top surface
const tblPivot = new THREE.Group(); G.add(tblPivot);
const tbl = new THREE.Group(); tblPivot.add(tbl);
{ const tw = mat('#ffffff', P.wood('#ecd2a2', '#b58a55', 'tbltop'));
  box(tbl, tw, -TBL.w / 2, TBL.legH, -TBL.d / 2, TBL.w, TBL.top, TBL.d);
  const leg = mat('#e0bf88');
  for (const [x, z, sh] of [[-1, -1, 0], [1, -1, 0], [-1, 1, 0], [1, 1, 0.012]]) box(tbl, leg, x * (TBL.w / 2 - 0.035) - 0.0175, sh, z * (TBL.d / 2 - 0.035) - 0.0175, 0.035, TBL.legH - sh, 0.035);
  box(tbl, leg, -TBL.w / 2 + 0.03, TBL.legH - 0.06, TBL.d / 2 - 0.05, TBL.w - 0.06, 0.05, 0.02); }
export const tblBowlAnchor = new THREE.Group(); tbl.add(tblBowlAnchor); tblBowlAnchor.position.set(-0.04, TBL.legH + TBL.top, 0.02);
// ---- bowl (lathe) with mac ----
const macT = ctex('macT', 256, 256, (g, w, h) => { g.fillStyle = '#f2b632'; g.fillRect(0, 0, w, h); g.lineCap = 'round';
  for (let i = 0; i < 90; i++) { const x = (i * 71) % w, y = (i * 113) % h, a = (i * 1.7) % 6.28; g.strokeStyle = i % 3 ? '#f7cc5a' : '#d9921e'; g.lineWidth = 9; g.beginPath(); g.arc(x, y, 12, a, a + 2.4); g.stroke(); } });
export const BR = 0.085, BH = 0.06;
function bowl(parent) {
  const g = new THREE.Group(); parent.add(g);
  const prof = [[0.0, 0], [0.045, 0], [0.05, 0.004], [0.075, 0.03], [BR, BH], [BR - 0.006, BH], [0.07, 0.032], [0.04, 0.008], [0, 0.008]].map(([x, y]) => new THREE.Vector2(x, y));
  add(g, new THREE.LatheGeometry(prof, 28), mat('#4f8fd6'), 0, 0, 0, { cast: false });
  add(g, new THREE.TorusGeometry(BR - 0.003, 0.004, 6, 28), mat('#f4f1ea'), 0, BH, 0, { rx: Math.PI / 2, cast: false });
  const food = new THREE.Group(); g.add(food); food.position.set(0, 0.01, 0);
  const m = add(food, new THREE.SphereGeometry(1, 22, 10, 0, Math.PI * 2, 0, Math.PI / 2), mat('#ffffff', macT), 0, 0, 0, { cast: false }); m.scale.set(BR * 0.9, 0.062, BR * 0.9);
  return { g, food };
}
export const eatBowl = bowl(G);
export const tblBowl = bowl(tblBowlAnchor);
// ---- mac boxes (fictional packaging, short labels; redrawn once Archivo is loaded) ----
const REDRAW = [];
const packT = (key, bg, band, l1, l2, draw) => { const paint = (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = bg; g.fillRect(0, 0, w, h); g.fillStyle = band; g.fillRect(0, 26, w, 112);
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#ffffff';
  const fit = (t, px, y) => { g.font = `${px}px Archivo, Arial`; const tw = g.measureText(t).width; if (tw > w - 36) g.font = `${Math.floor(px * (w - 36) / tw)}px Archivo, Arial`; g.fillText(t, w / 2, y); };
  fit(l1, 52, 66); if (l2) fit(l2, 30, 112);
  draw(g, w, h); g.lineWidth = 10; g.strokeStyle = INK; g.strokeRect(0, 0, w, h); };
  const t = ctex(key, 256, 320, paint); REDRAW.push(() => { paint(t.image.getContext('2d'), 256, 320); t.needsUpdate = true; }); return t; };
const elbows = (g, col, edge) => { for (let i = 0; i < 7; i++) { const x = 60 + (i % 4) * 46 + (i > 3 ? 23 : 0), y = 200 + Math.floor(i / 4) * 54; g.save(); g.translate(x, y); g.rotate(0.6 * i);
  g.strokeStyle = edge; g.lineWidth = 18; g.lineCap = 'round'; g.beginPath(); g.arc(0, 0, 16, 0.2, 2.6); g.stroke(); g.strokeStyle = col; g.lineWidth = 11; g.stroke(); g.restore(); } };
const kraftT = packT('kraftF', '#2f6fb3', '#1b3f78', 'MAC & CHEESE', 'ORIGINAL', (g) => elbows(g, '#f7cc5a', '#8a5a17'));
const goodT = packT('goodF', '#e0559a', '#a8326c', 'PROTEIN MAC', '16g PROTEIN', (g) => elbows(g, '#f7cc5a', '#8a5a17'));
const sideT = (key, bg) => ctex(key, 128, 320, (g, w, h) => { g.fillStyle = bg; g.fillRect(0, 0, w, h); g.fillStyle = '#ffffff'; g.fillRect(14, 120, w - 28, 150); g.fillStyle = INK;
  for (let i = 0; i < 8; i++) g.fillRect(22, 134 + i * 16, i % 3 === 2 ? 50 : w - 44, 5); g.lineWidth = 8; g.strokeStyle = INK; g.strokeRect(0, 0, w, h); });
export const BXW = 0.15, BXH = 0.2, BXD = 0.05;
function macBox(parent, front, side, bg, name) {
  const g = new THREE.Group(); parent.add(g); const s = mat(bg), sd = mat('#ffffff', side);
  const m = add(g, new THREE.BoxGeometry(BXW, BXH, BXD), [sd, sd, s, s, flat('#ffffff', front), s], 0, BXH / 2, 0);
  reg(name, 'garage', m); return g;
}
export const kraftBox = macBox(G, kraftT, sideT('kraftS', '#2f6fb3'), '#2f6fb3', 'mac box');
export const heldKraft = macBox(G, kraftT, sideT('kraftS2', '#2f6fb3'), '#2f6fb3', 'held mac box');
export const goodBox = macBox(G, goodT, sideT('goodS', '#e0559a'), '#e0559a', 'protein mac box');
export const BOXPOS = [-0.4, T + 0.12, -1.25];
// scrap-wood block the box stands on (keeps its label above the caption line)
box(G, mat('#ffffff', P.wood('#dcb680', '#9a6d3c', 'scrap')), -0.53, T, -1.33, 0.26, 0.12, 0.16);
// sanding block (red rubber block with sandpaper)
const sand = new THREE.Group(); G.add(sand);
box(sand, mat('#e8483f'), -0.06, 0.006, -0.035, 0.12, 0.04, 0.07); box(sand, mat('#cfa76a'), -0.062, 0, -0.037, 0.124, 0.006, 0.074);
export const SETS = { garage: { group: G, light: { dir: [-0.45, 0.85, 0.45], tgt: [0, 0, -1.2], lit: [1.44, 1.36, 1.22], shade: [0.6, 0.58, 0.78], lift: [0.04, 0.035, 0.05], bg: '#e6dcc4', sat: 1.06, tint: '#ffffff' } } };
// ---------------- per-frame state ----------------
const pose = (o, p, ry = 0, rx = 0, rz = 0) => { o.position.set(p[0], p[1], p[2]); o.rotation.set(rx, ry, rz); };
let redrawn = false;
export function setWorld(st) {
  if (!redrawn && document.fonts.check('50px Archivo')) { redrawn = true; REDRAW.forEach((r) => r()); }
  kraftBox.visible = st.box === 'kraft'; goodBox.visible = st.box === 'good';
  pose(kraftBox, BOXPOS, 0.18); pose(goodBox, BOXPOS, 0.18);
  heldKraft.visible = !!st.held; if (st.held) pose(heldKraft, st.held.p, st.held.ry || 0, st.held.rx || 0);
  eatBowl.g.visible = !!st.eat;
  if (st.eat) { pose(eatBowl.g, st.eat.p, st.eat.ry || 0, st.eat.rx || 0); const L = st.eat.level ?? 1; eatBowl.food.scale.set(0.75 + 0.25 * L, Math.max(0.08, L), 0.75 + 0.25 * L); }
  sand.visible = !!st.sand; if (st.sand) pose(sand, st.sand, 0.1);
  const a = st.wobble || 0, hw = TBL.w / 2 - 0.018, px = a >= 0 ? -hw : hw;
  tblPivot.position.set(TBL.x + px, T, TBL.z); tbl.position.set(-px, 0, 0); tblPivot.rotation.set(0, 0, a);
  tblBowl.g.visible = st.tbowl != null; if (st.tbowl != null) { const L = st.tbowl; tblBowl.food.scale.set(0.75 + 0.25 * L, Math.max(0.08, L), 0.75 + 0.25 * L); }
}
