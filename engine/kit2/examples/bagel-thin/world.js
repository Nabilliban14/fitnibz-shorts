// Bagel Thin (Dec 31, bulking, Type B) — NEW set: an ice rink at 6 AM, built in one group.
// - Ice sheet (x -15..15, z -14..-1.3): white ice with the blue lines, red centre line, goal lines and circles painted INTO the
//   ice texture (no decal planes). Boards (white, yellow kick plate) all round, plexiglass above them (glass panes sit >= 3 cm off
//   anything), far wall with stands, roof lamps, big scoreboard on the far wall reading 6:00 (text prop).
// - Players' bench / locker area in front of the near boards (z -1.3..4): rubber-mat floor, wooden team bench (seat top 0.46, front
//   edge z -0.45), a row of lockers on the left wall, stick rack + gear bag on the right, a gate in the boards.
// - Props: cream cheese tub (same tub in every shot), the bagel-thin bag (big THIN), the high-protein bagel bag. Phone = toon prop.
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import * as P from './paint.js';
import { ctex } from './paint.js';
export const TEXTPROPS = [];
const cyl = (g, r0, r1, h, c, x, y, z, o = {}, seg = 20) => add(g, new THREE.CylinderGeometry(r0, r1, h, seg), typeof c === 'string' ? mat(c) : c, x, y + h / 2, z, o);

const R = new THREE.Group(); scene.add(R);
export const ICE = { x0: -15, x1: 15, z0: -14, z1: -1.3 };
export const BENCH = { x0: -1.7, x1: 1.7, seat: 0.46, front: -0.45 };
// ---- ice: lines painted into the texture (no coplanar decals) ----
const iceT = ctex('ice', 2048, 1024, (g, w, h) => {
  const X = (x) => (x - ICE.x0) / (ICE.x1 - ICE.x0) * w, Z = (z) => (z - ICE.z0) / (ICE.z1 - ICE.z0) * h, M = w / (ICE.x1 - ICE.x0);
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#eef5fa'); gr.addColorStop(1, '#f7fbfd'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 70; i++) { g.strokeStyle = 'rgba(160,190,210,0.10)'; g.lineWidth = 3; g.beginPath(); const x = (i * 211) % w, y = (i * 97) % h; g.arc(x, y, 60 + (i % 5) * 30, 0.2, 1.6); g.stroke(); }
  const vline = (x, col, wd) => { g.fillStyle = col; g.fillRect(X(x) - wd * M / 2, 0, wd * M, h); };
  vline(-13, '#d64545', 0.08); vline(13, '#d64545', 0.08); vline(-7.6, '#2f5fb3', 0.3); vline(7.6, '#2f5fb3', 0.3); vline(0, '#d64545', 0.3);
  g.lineWidth = 0.08 * M; g.strokeStyle = '#2f5fb3'; g.beginPath(); g.arc(X(0), Z(-7.65), 3.2 * M, 0, 7); g.stroke();
  g.fillStyle = '#2f5fb3'; g.beginPath(); g.arc(X(0), Z(-7.65), 0.2 * M, 0, 7); g.fill();
  for (const [x, z] of [[-10.5, -10.5], [-10.5, -4.8], [10.5, -10.5], [10.5, -4.8]]) { g.strokeStyle = '#d64545'; g.lineWidth = 0.07 * M; g.beginPath(); g.arc(X(x), Z(z), 2.6 * M, 0, 7); g.stroke(); g.fillStyle = '#d64545'; g.beginPath(); g.arc(X(x), Z(z), 0.22 * M, 0, 7); g.fill(); }
  for (const x of [-13, 13]) { g.fillStyle = 'rgba(79,143,214,0.35)'; g.beginPath(); g.arc(X(x), Z(-7.65), 1.6 * M, x < 0 ? -Math.PI / 2 : Math.PI / 2, x < 0 ? Math.PI / 2 : Math.PI * 1.5); g.fill(); }
});
box(R, mat('#ffffff', iceT), ICE.x0, -0.1, ICE.z0, ICE.x1 - ICE.x0, 0.1, ICE.z1 - ICE.z0, 0, { cast: false });
// ---- boards + glass ----
const boardM = mat('#ffffff', P.plaster('#f6f4ee', 'board')), kickM = mat('#f2c14e'), capM = mat('#2a5fa8');
const glassM = new THREE.MeshLambertMaterial({ color: '#d8ecf6', transparent: true, opacity: 0.16, depthWrite: false });
const boards = (x0, z0, sx, sz) => { box(R, boardM, x0, 0, z0, sx, 1.07, sz); box(R, kickM, x0 - 0.035, 0, z0 - 0.035, sx + 0.07, 0.22, sz + 0.07, 0, { cast: false });
  box(R, capM, x0 - 0.04, 1.07, z0 - 0.04, sx + 0.08, 0.05, sz + 0.08); };
boards(ICE.x0, ICE.z0 - 0.2, ICE.x1 - ICE.x0, 0.2); // far
boards(ICE.x0 - 0.2, ICE.z0 - 0.2, 0.2, ICE.z1 - ICE.z0 + 0.4); boards(ICE.x1, ICE.z0 - 0.2, 0.2, ICE.z1 - ICE.z0 + 0.4); // sides
// near boards (between the bench area and the ice) with a gate gap at x 2.2..3.0
boards(ICE.x0, ICE.z1, 2.2 - ICE.x0, 0.2); boards(3.0, ICE.z1, ICE.x1 - 3.0, 0.2);
// glass: 4 cm panes standing on the board caps, posts between them
const pane = (x0, z0, sx, sz, h) => { const m = box(R, glassM, x0, 1.13, z0, sx, h, sz, 0, { cast: false, recv: false }); m.renderOrder = 5; };
for (let x = ICE.x0; x < ICE.x1 - 0.1; x += 2.5) { pane(x + 0.03, ICE.z0 - 0.12, 2.44, 0.04, 1.6); box(R, mat('#c9ccd2'), x - 0.015, 1.13, ICE.z0 - 0.16, 0.03, 1.6, 0.12); }
for (const [a, b] of [[ICE.x0, 2.2], [3.0, ICE.x1]]) for (let x = a; x < b - 0.1; x += 1.8) { const w = Math.min(1.8, b - x) - 0.06; pane(x + 0.03, ICE.z1 + 0.08, w, 0.04, 1.3); box(R, mat('#c9ccd2'), x - 0.015, 1.13, ICE.z1 + 0.04, 0.03, 1.3, 0.12); }
// ---- far wall, stands, roof ----
box(R, mat('#ffffff', P.plaster('#3b4a66', 'rinkwall')), -18, 0, -19.4, 36, 9, 0.3, 3, { cast: false });
for (let r = 0; r < 4; r++) box(R, mat(r % 2 ? '#2f6fb3' : '#24508f'), -16, 0, -19.1 + 0, 32, 0.9 + r * 0.55, 4.6 - r * 1.1, 0, { cast: false });
box(R, mat('#4a5468'), -18, 7.4, -19.1, 36, 0.3, 24, 0, { cast: false });
for (let i = 0; i < 6; i++) for (const z of [-11, -5]) box(R, flat('#fffbe6'), -13 + i * 5.2, 7.2, z, 1.2, 0.08, 0.5, 0, { cast: false });
// team pennants on the far wall (no text)
for (const [x, a, b] of [[-11, '#1f2d5a', '#f2c14e'], [-6.5, '#c0392b', '#ffffff'], [6.5, '#2a7a4b', '#ffffff'], [11, '#1f2d5a', '#f2c14e']]) {
  const pt = ctex('pen' + x, 128, 192, (g, w, h) => { g.fillStyle = a; g.beginPath(); g.moveTo(0, 0); g.lineTo(w, 0); g.lineTo(w, h * 0.75); g.lineTo(w / 2, h); g.lineTo(0, h * 0.75); g.closePath(); g.fill(); g.fillStyle = b; g.fillRect(0, h * 0.3, w, h * 0.12); g.beginPath(); g.arc(w / 2, h * 0.62, 18, 0, 7); g.fill(); });
  add(R, new THREE.PlaneGeometry(1.1, 1.65), new THREE.MeshLambertMaterial({ map: pt, transparent: true, alphaTest: 0.5 }), x, 5.2, -19.05, { cast: false }); }
// scoreboard: the clock reads 6:00 (text prop)
const SBC = document.createElement('canvas'); SBC.width = 512; SBC.height = 256; const SBG = SBC.getContext('2d'); const SB = new THREE.CanvasTexture(SBC); SB.colorSpace = THREE.SRGBColorSpace;
let sbMode = null;
const drawScore = (txt) => { if (txt === sbMode) return; sbMode = txt; const g = SBG, w = 512, h = 256; g.fillStyle = '#121418'; g.fillRect(0, 0, w, h); g.strokeStyle = '#2a5fa8'; g.lineWidth = 14; g.strokeRect(7, 7, w - 14, h - 14);
  if (txt) { g.fillStyle = '#ffb000'; g.font = 'bold 150px monospace'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, w / 2, h / 2 + 8); }
  g.fillStyle = '#e8483f'; g.beginPath(); g.arc(52, h / 2, 16, 0, 7); g.fill(); g.beginPath(); g.arc(w - 52, h / 2, 16, 0, 7); g.fill(); SB.needsUpdate = true; };
drawScore('6:00');
// centre-hung scoreboard over centre ice (cube with the clock face toward the bench side); in frame only in the opener's wide shot
export const SCORE = { x: 0, y: 6.0, z: -7.65, w: 2.6, h: 1.3 };
box(R, mat('#2a2f3a'), SCORE.x - SCORE.w / 2 - 0.12, SCORE.y - SCORE.h / 2 - 0.12, SCORE.z - 1.0, SCORE.w + 0.24, SCORE.h + 0.24, 2.0);
for (const dx of [-0.8, 0.8]) box(R, mat('#4a5468'), SCORE.x + dx - 0.02, SCORE.y + SCORE.h / 2 + 0.12, SCORE.z - 0.02, 0.04, 1.0, 0.04);
const scoreFace = box(R, flat('#ffffff', SB), SCORE.x - SCORE.w / 2, SCORE.y - SCORE.h / 2, SCORE.z + 1.03, SCORE.w, SCORE.h, 0.04, 0, { cast: false });
TEXTPROPS.push({ name: 'scoreboard', set: 'rink', obj: scoreFace });
// nets at the goal lines
for (const x of [-13, 13]) { const s = Math.sign(x), red = mat('#d64545'), net = new THREE.MeshLambertMaterial({ color: '#ffffff', transparent: true, opacity: 0.45, depthWrite: false });
  cyl(R, 0.03, 0.03, 1.22, red, x, 0, -8.55); cyl(R, 0.03, 0.03, 1.22, red, x, 0, -6.75); add(R, new THREE.CylinderGeometry(0.03, 0.03, 1.8, 8), red, x, 1.22, -7.65, { rx: Math.PI / 2 });
  box(R, net, x + (s > 0 ? 0.04 : -1.04), 0, -8.5, 1.0, 1.1, 1.7, 0, { cast: false }); }
// ---- bench / locker area (rubber mat floor, side walls) ----
box(R, mat('#ffffff', P.tiles('#3d4a48', '#2c3634', 3)), -8, -0.12, ICE.z1 + 0.2, 16, 0.12, 6, 1.5, { cast: false });
box(R, mat('#ffffff', P.plaster('#d9dde3', 'block')), -4.4, 0, -1.1, 0.2, 3.2, 5.5, 2, { cast: false });
const lockT = ctex('locker', 128, 256, (g, w, h) => { g.fillStyle = '#2f6fb3'; g.fillRect(0, 0, w, h); g.strokeStyle = '#1f4a80'; g.lineWidth = 8; g.strokeRect(4, 4, w - 8, h - 8);
  for (let i = 0; i < 5; i++) { g.fillStyle = '#1f4a80'; g.fillRect(30, 26 + i * 14, 68, 6); } g.fillStyle = '#c9ccd2'; g.fillRect(96, 130, 10, 34); });
for (let i = 0; i < 6; i++) box(R, mat('#ffffff', lockT), -4.2, 0.08, -0.9 + i * 0.46, 0.42, 1.9, 0.44, 0);
box(R, mat('#1f2d5a'), -4.2, 0, -0.95, 0.46, 0.08, 2.9, 0, { cast: false });
box(R, mat('#ffffff', P.wood('#c79a6a', '#7a5636', 'lbench')), -3.5, 0.42, -0.8, 0.36, 0.05, 2.4); for (const z of [-0.7, 1.4]) box(R, mat('#4a4f5c'), -3.37, 0, z, 0.1, 0.42, 0.1);
// the team bench Omari sits on (seat top 0.46, front edge z -0.45), backed by the near boards
const bw = mat('#ffffff', P.wood('#b07a4a', '#5a3a22', 'tbench'));
box(R, bw, BENCH.x0, BENCH.seat - 0.05, -0.85, BENCH.x1 - BENCH.x0, 0.05, 0.4);
for (const x of [BENCH.x0 + 0.1, 0, BENCH.x1 - 0.14]) box(R, mat('#4a4f5c'), x - 0.03, 0, -0.75, 0.07, BENCH.seat - 0.05, 0.22);
// bottle shelf on the bench side of the boards (top 1.0 m, 26 cm deep) on two steel brackets: the tub and bags stand here
export const SHELF = { y: 1.0, z: -0.99 };
box(R, mat('#ffffff', P.wood('#c79a6a', '#7a5636', 'shelf')), BENCH.x0, 0.96, -1.12, BENCH.x1 - BENCH.x0, 0.04, 0.26);
for (const x of [BENCH.x0 + 0.15, 0, BENCH.x1 - 0.18]) box(R, mat('#4a4f5c'), x - 0.02, 0.8, -1.1, 0.04, 0.16, 0.2);
// stick rack + gear bag on the right
box(R, mat('#4a4f5c'), 3.4, 0, -0.95, 1.4, 0.08, 0.3); box(R, mat('#4a4f5c'), 3.4, 1.2, -1.0, 1.4, 0.06, 0.08);
for (let i = 0; i < 6; i++) { const x = 3.5 + i * 0.22; add(R, new THREE.BoxGeometry(0.03, 1.45, 0.03), mat(i % 2 ? '#2a1630' : '#7a4a2f'), x, 0.74, -0.86, { rz: 0.08 }); box(R, mat('#2a1630'), x - 0.04, 0.04, -0.86, 0.24, 0.06, 0.04); }
box(R, mat('#1f2d5a'), 2.3, 0, 0.6, 0.95, 0.42, 0.45); box(R, mat('#f2c14e'), 2.27, 0.18, 0.57, 1.01, 0.06, 0.51, 0, { cast: false });
box(R, mat('#3b3f52'), -2.8, 0, 1.6, 0.5, 0.75, 0.45);
// ---- props ----
export const TUB = new THREE.Group(); R.add(TUB);
{ // the label is painted on the tub's own side (no separate label skin): a 1024-wide wrap, label centred on the front (u = 0.5 faces +z after ry = PI)
  const lab = ctex('ccl', 1024, 96, (g, w, h) => { g.fillStyle = '#fbfaf6'; g.fillRect(0, 0, w, h); const x0 = w * 0.5 - 130; g.fillStyle = '#ffffff'; g.fillRect(x0, 0, 260, h);
    g.fillStyle = '#4f8fd6'; g.fillRect(x0, 0, 260, 14); g.fillRect(x0, h - 14, 260, 14);
    g.fillStyle = '#1f2d5a'; g.font = 'bold 30px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('CREAM', w * 0.5, 34); g.fillText('CHEESE', w * 0.5, 63); });
  lab.wrapS = THREE.ClampToEdgeWrapping;
  const body = add(TUB, new THREE.CylinderGeometry(0.07, 0.062, 0.075, 28), [mat('#ffffff', lab), mat('#fbfaf6'), mat('#fbfaf6')], 0, 0.0375, 0, { ry: Math.PI });
  cyl(TUB, 0.074, 0.074, 0.018, '#4f8fd6', 0, 0.075, 0, {}, 28);
  TUB.userData.label = body;
  add(TUB, new THREE.BoxGeometry(0.16, 0.006, 0.016), mat('#c9ccd2'), 0.03, 0.097, 0.0, { ry: 0.5 }); }
TEXTPROPS.push({ name: 'tub', set: 'rink', obj: TUB.userData.label });
const mkBag = (key, w, h, d, draw) => { const g = new THREE.Group(); const t = ctex(key, 256, Math.round(256 * h / w), draw);
  const bm = mat('#f6f1e4'); // the print is the bag's own front face (material group +z), not a skin in front of it
  const front = add(g, new THREE.BoxGeometry(w, h, d), [bm, bm, bm, bm, mat('#ffffff', t), bm], 0, h / 2, 0);
  add(g, new THREE.CylinderGeometry(0.012, 0.03, 0.05, 10), mat('#f6f1e4'), 0, h + 0.02, 0); add(g, new THREE.TorusGeometry(0.014, 0.004, 6, 12), mat('#e8483f'), 0, h + 0.008, 0, { rx: Math.PI / 2 });
  R.add(g); g.userData.front = front; return g; };
export const THINBAG = mkBag('thinbag', 0.2, 0.26, 0.07, (g, w, h) => { g.fillStyle = '#f6f1e4'; g.fillRect(0, 0, w, h); g.fillStyle = '#e8833a'; g.fillRect(0, 0, w, 40);
  g.fillStyle = '#ffffff'; g.font = 'bold 30px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('BAGELS', w / 2, 22);
  g.fillStyle = '#2a1630'; g.font = 'bold 100px sans-serif'; g.fillText('THIN', w / 2, h * 0.47);
  g.fillStyle = '#d9a05a'; g.strokeStyle = '#2a1630'; g.lineWidth = 5; for (const x of [70, 128, 186]) { g.beginPath(); g.ellipse(x, h - 52, 26, 9, 0, 0, 7); g.fill(); g.stroke(); } });
TEXTPROPS.push({ name: 'thinbag', set: 'rink', obj: THINBAG.userData.front, noCover: true }); // the only overlay on it is the red ring drawn around THIN (shot 3)
export const HPBAG = mkBag('hpbag', 0.22, 0.28, 0.11, (g, w, h) => { g.fillStyle = '#f6f1e4'; g.fillRect(0, 0, w, h); g.fillStyle = '#2f6fb3'; g.fillRect(0, 0, w, 44);
  g.fillStyle = '#ffffff'; g.font = 'bold 30px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('BAGELS', w / 2, 24);
  g.fillStyle = '#2f6fb3'; g.font = 'bold 50px sans-serif'; g.fillText('HIGH', w / 2, 88); g.fillText('PROTEIN', w / 2, 138);
  g.fillStyle = '#e8833a'; g.beginPath(); g.arc(w / 2, 214, 42, 0, 7); g.fill(); g.fillStyle = '#ffffff'; g.font = 'bold 36px sans-serif'; g.fillText('21g', w / 2, 216); });
TEXTPROPS.push({ name: 'hpbag', set: 'rink', obj: HPBAG.userData.front });

export const SETS = {
  rink: { group: R, light: { dir: [0.25, 0.9, 0.45], tgt: [0, 0, -3], lit: [1.38, 1.42, 1.5], shade: [0.62, 0.68, 0.86], lift: [0.04, 0.045, 0.06], bg: '#2a3346', sat: 1.06, tint: '#ffffff' } },
};
const place = (obj, s) => { obj.visible = !!s; if (!s) return; obj.position.set(...s.p); obj.rotation.set(s.rx || 0, s.ry || 0, s.rz || 0); };
export function setWorld(st) {
  drawScore(st.clock ?? null);
  place(TUB, st.tub); place(THINBAG, st.thinbag); place(HPBAG, st.hpbag);
}
