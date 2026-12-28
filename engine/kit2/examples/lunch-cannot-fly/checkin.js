// Airline check-in counter (x 0) + airport grab-and-go shop (x 20) — "This Lunch Cannot Fly" (Dec 29, bulking).
// Adapted from examples/tsa-jar airport.js. Every sign/decal sits >= 3 cm in front of the face behind it (no coplanar faces).
// Check-in: counter (x -1.1..0.32, z -1.95..-1.35, top 1.05), agent stands behind it; bag scale on the passenger side
// (pedestal x 0.38..0.78, platform top SCALE.top) with a digital readout on the pedestal front facing the camera;
// departures board on the back wall (dynamic text: flips to NOW BOARDING: DESHAWN); stanchions + belts left and right.
// Shop: a snack gondola facing the camera (x 19.95..21.15) with a row of Gatorade Recover Bars, a drinks fridge on the back wall.
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import * as P from './paint.js';
import { ctex } from './paint.js';
const cyl = (G, r0, r1, h, c, x, y, z, o = {}, seg = 22) => add(G, new THREE.CylinderGeometry(r0, r1, h, seg), typeof c === 'string' ? mat(c) : c, x, y + h / 2, z, o);
export const signTex = (lines, bg, fg = '#ffffff', w = 1024, h = 256, size = 96) => ctex('ci' + lines.join('|') + bg + fg + w + h + size, w, h, (g) => {
  g.fillStyle = bg; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(20,12,24,0.9)'; g.lineWidth = 14; g.strokeRect(7, 7, w - 14, h - 14);
  g.fillStyle = fg; g.font = `bold ${size}px sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
  lines.forEach((l, i) => g.fillText(l, w / 2, h / 2 + (i - (lines.length - 1) / 2) * size * 1.15 + 4));
});
/** a live canvas texture we can redraw (readout, departures board) */
function liveTex(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return { c, g: c.getContext('2d'), t, key: '' }; }
const skyTex = () => ctex('ciSky', 1024, 512, (g, w, h) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#7cc4ef'); gr.addColorStop(1, '#cfeaf8'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = '#9aa3ad'; g.fillRect(0, h * 0.74, w, h * 0.26); g.fillStyle = '#f4f1ea'; for (let i = 0; i < 8; i++) g.fillRect(i * 140 + 20, h * 0.86, 70, 8);
  g.save(); g.translate(w * 0.5, h * 0.6); g.fillStyle = '#ffffff'; g.strokeStyle = '#2a1630'; g.lineWidth = 8;
  g.beginPath(); g.ellipse(0, 0, 300, 52, 0, 0, 7); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(210, -20); g.lineTo(300, -140); g.lineTo(340, -140); g.lineTo(290, -10); g.closePath(); g.fillStyle = '#e8483f'; g.fill(); g.stroke();
  g.beginPath(); g.moveTo(-40, 20); g.lineTo(70, 110); g.lineTo(120, 110); g.lineTo(55, 20); g.closePath(); g.fillStyle = '#d9dde3'; g.fill(); g.stroke();
  g.fillStyle = '#2a3550'; for (let i = 0; i < 10; i++) { g.beginPath(); g.arc(-210 + i * 40, -8, 10, 0, 7); g.fill(); } g.restore();
  g.fillStyle = 'rgba(255,255,255,0.85)'; for (const [x, y, r] of [[120, 90, 40], [170, 80, 55], [230, 95, 38], [760, 70, 45], [820, 60, 60], [880, 78, 40]]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
});

// ---------- hero props (one model each, used in every shot) ----------
export const BAR_C = ['#23232b', '#f26b1d']; // Gatorade Recover Bar wrapper (same colours as the toon 'gator' prop)
const barLab = () => ctex('gatorLab', 128, 384, (g, w, h) => { g.fillStyle = BAR_C[0]; g.fillRect(0, 0, w, h); g.fillStyle = BAR_C[1]; g.fillRect(0, h * 0.2, w, h * 0.2);
  g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(w * 0.56, h * 0.22); g.lineTo(w * 0.36, h * 0.31); g.lineTo(w * 0.52, h * 0.31); g.lineTo(w * 0.42, h * 0.39); g.lineTo(w * 0.66, h * 0.28); g.lineTo(w * 0.5, h * 0.28); g.closePath(); g.fill(); });
/** one Gatorade Recover Bar standing upright, origin = bottom centre, label faces +z (0.07 x 0.22 x 0.028 m) */
export function gBar(parent) { const G = new THREE.Group(); parent.add(G); const d = mat(BAR_C[0]);
  add(G, new THREE.BoxGeometry(0.07, 0.22, 0.028), [d, d, d, d, mat('#ffffff', barLab()), d], 0, 0.11, 0); return G; }
/** brown paper lunch bag, origin = bottom centre, open folded top; contents (cucumber tip, bar tops) toggled with .set() */
export function lunchBag(parent) {
  const G = new THREE.Group(); parent.add(G); const paper = mat('#c9a06a'), dk = mat('#a77e4c');
  add(G, new THREE.BoxGeometry(0.2, 0.25, 0.13), paper, 0, 0.125, 0);
  // folded-over cuff (2 cm proud all round) + a centre crease
  add(G, new THREE.BoxGeometry(0.21, 0.04, 0.14), dk, 0, 0.235, 0, { cast: false });
  add(G, new THREE.BoxGeometry(0.008, 0.17, 0.004), dk, 0, 0.1, 0.067, { cast: false });
  const cuke = add(G, new THREE.CapsuleGeometry(0.026, 0.12, 6, 12), mat('#3f8f4f'), -0.05, 0.25, -0.015, { rz: 0.25 });
  const rc = add(G, new THREE.CylinderGeometry(0.05, 0.05, 0.03, 20), mat('#efd9ac'), 0.04, 0.24, 0.0, { rx: Math.PI / 2 - 0.25 });
  const bars = [[-0.03, 0.02], [0.03, 0.025], [-0.035, -0.03], [0.035, -0.028]].map(([x, z], i) => { const b = gBar(G); b.position.set(x, 0.1, z); b.rotation.set(0, 0, (i % 2 ? 0.08 : -0.08)); return b; });
  G.userData = { cuke, rc, bars };
  G.set = (c) => { cuke.visible = !!c.cu; rc.visible = !!c.rc; bars.forEach((b, i) => (b.visible = i < (c.bars || 0))); };
  return G;
}
/** two stacked rice cakes (held by the agent), origin = centre */
export function riceCakes(parent) { const G = new THREE.Group(); parent.add(G); G.scale.setScalar(1.4); const m = mat('#efd9ac'), dot = mat('#d9b98a');
  // two cakes fanned side by side (the right one 3 cm in front) so both read as separate discs
  for (const [x, y, z] of [[-0.042, -0.012, 0], [0.042, 0.014, 0.03]]) { add(G, new THREE.CylinderGeometry(0.06, 0.06, 0.028, 22), m, x, y, z, { rx: Math.PI / 2 });
    for (const [a, b] of [[-0.025, 0.01], [0.02, 0.02], [0.0, -0.02], [0.028, -0.012]]) add(G, new THREE.SphereGeometry(0.008, 6, 5), dot, x + a, y + b, z + 0.016, { cast: false }); }
  return G; }
/** a whole cucumber (held by the agent), origin = centre, long axis along x */
export function cucumber(parent) { const G = new THREE.Group(); parent.add(G); G.scale.setScalar(1.4);
  add(G, new THREE.CapsuleGeometry(0.03, 0.17, 6, 14), mat('#3f8f4f'), 0, 0, 0, { rz: Math.PI / 2 });
  for (const x of [-0.06, -0.02, 0.025, 0.065]) add(G, new THREE.SphereGeometry(0.007, 6, 5), mat('#a5dc8f'), x, 0.012, 0.027, { cast: false });
  return G; }

// ---------- sets ----------
export const SCALE = { x: 0.58, z: -1.62, top: 0.86 };
export const COUNTER = { x0: -1.1, x1: 0.32, z0: -1.95, z1: -1.35, top: 1.05 };
export const SHELF = { x0: 19.95, x1: 21.15, zf: -0.88, rowY: 1.12 };
export function makeCheckin(ox = 0) {
  const G = new THREE.Group(); G.position.set(ox, 0, 0); scene.add(G);
  const wall = mat('#ffffff', P.plaster('#e6ebf1', 'ciwall')), dark = mat('#2c3242'), steel = mat('#c9ced6'), navy = mat('#2f4a7a');
  box(G, mat('#ffffff', P.tiles('#e4e7ea', '#c3cad1', 4)), -7, -0.1, -4.2, 14, 0.1, 10, 2.4, { cast: false });
  box(G, wall, -7, 0, -4.2, 14, 3.8, 0.2, 2.5, { cast: false }); // face at z -4.0
  box(G, mat('#f6f3ec'), -7, 3.7, -4.2, 14, 0.1, 10, 0, { cast: false });
  // airline back panel behind the counter (navy, 4 cm proud) with a white stripe (3 cm proud of the panel)
  box(G, navy, -2.0, 0, -4.0, 3.0, 2.2, 0.04, 0, { cast: false });
  box(G, mat('#ffffff'), -2.0, 1.55, -3.96, 3.0, 0.08, 0.03, 0, { cast: false });
  // window on the right of the back wall (frame 4 cm proud, sky plane 4 cm in front of the wall face)
  box(G, dark, 1.4, 0.5, -4.0, 4.2, 2.6, 0.05, 0, { cast: false });
  add(G, new THREE.PlaneGeometry(4.0, 2.4), flat('#ffffff', skyTex()), 3.5, 1.8, -3.9, { cast: false, recv: false });
  for (const x of [2.8, 4.2]) box(G, dark, x - 0.04, 0.5, -3.88, 0.08, 2.6, 0.05, 0, { cast: false });
  // departures board (dynamic text), 8 cm in front of the wall
  const board = liveTex(1024, 400);
  const boardMesh = box(G, [dark, dark, dark, dark, flat('#ffffff', board.t), dark], -0.7, 2.62, -3.98, 2.0, 0.78, 0.06, 0, { cast: false });
  // counter (front z -1.35): navy body, light top, a slim airline stripe on its front (3 cm proud)
  const C = COUNTER;
  box(G, navy, C.x0, 0, C.z0, C.x1 - C.x0, C.top - 0.04, C.z1 - C.z0);
  box(G, mat('#e9edf2'), C.x0 - 0.03, C.top - 0.04, C.z0 - 0.03, C.x1 - C.x0 + 0.06, 0.04, C.z1 - C.z0 + 0.06);
  box(G, mat('#e8483f'), C.x0, 0.62, C.z1, C.x1 - C.x0, 0.06, 0.03, 0, { cast: false });
  box(G, mat('#ffffff'), C.x0, 0.7, C.z1, C.x1 - C.x0, 0.025, 0.03, 0, { cast: false });
  // agent's monitor (back to camera, left end of the counter) + a boarding-pass printer
  box(G, dark, -0.82, C.top, -1.75, 0.08, 0.12, 0.08); box(G, mat('#3b3f52'), -1.0, C.top + 0.12, -1.72, 0.44, 0.3, 0.04);
  box(G, mat('#d9dde3'), -0.38, C.top, -1.78, 0.26, 0.12, 0.2);
  // bag scale: pedestal + steel platform; readout panel on the pedestal front (3 cm proud), live text
  const S = SCALE;
  box(G, mat('#3b3f52'), S.x - 0.2, 0, S.z - 0.22, 0.4, S.top - 0.03, 0.44);
  box(G, steel, S.x - 0.23, S.top - 0.03, S.z - 0.25, 0.46, 0.03, 0.5);
  const ro = liveTex(512, 300);
  const readMesh = box(G, [dark, dark, dark, dark, flat('#ffffff', ro.t), dark], S.x - 0.18, 0.62, S.z + 0.22, 0.36, 0.21, 0.03, 0, { cast: false });
  // stanchions (posts + belts) left and right of the lane
  const post = (x, z) => { cyl(G, 0.13, 0.13, 0.03, '#9aa3ad', x, 0, z); cyl(G, 0.025, 0.025, 0.95, '#c9ced6', x, 0, z); cyl(G, 0.04, 0.04, 0.05, '#c9ced6', x, 0.95, z); };
  const belt = (x0, z0, x1, z1) => { const L = Math.hypot(x1 - x0, z1 - z0); add(G, new THREE.BoxGeometry(L, 0.05, 0.01), mat('#2f4a7a'), (x0 + x1) / 2, 0.88, (z0 + z1) / 2, { ry: -Math.atan2(z1 - z0, x1 - x0), cast: false }); };
  for (const [x0, z0, x1, z1] of [[-1.75, -1.0, -1.75, 0.2], [2.05, -1.4, 2.05, -0.2]]) { post(x0, z0); post(x1, z1); belt(x0, z0, x1, z1); }
  // a second (closed) counter on the far left + a pillar + plant for depth
  box(G, navy, -4.4, 0, -1.95, 1.6, 1.01, 0.6); box(G, mat('#e9edf2'), -4.43, 1.01, -1.98, 1.66, 0.04, 0.66);
  box(G, mat('#ffffff', P.plaster('#d9dde3', 'cipill')), 3.0, 0, -2.6, 0.55, 3.7, 0.55);
  cyl(G, 0.22, 0.18, 0.4, '#c4673f', -2.6, 0, -3.3); for (let i = 0; i < 7; i++) add(G, new THREE.SphereGeometry(0.2, 10, 8), mat(i % 2 ? '#3f8f4f' : '#56a85e'), -2.6 + 0.18 * Math.cos(i * 0.9), 0.6 + 0.12 * (i % 3), -3.3 + 0.18 * Math.sin(i * 0.9));
  const L = { dir: [-0.35, 0.85, 0.6], tgt: [0, 0, -1.5], lit: [1.42, 1.4, 1.34], shade: [0.6, 0.62, 0.84], lift: [0.03, 0.035, 0.06], bg: '#e6ebf1', sat: 1.06, tint: '#ffffff' };
  // ---- live text ----
  const drawBoard = (boarding) => { const k = boarding ? 'B' : 'D'; if (board.key === k) return; board.key = k; const g = board.g, w = 1024, h = 400;
    g.fillStyle = '#1d2230'; g.fillRect(0, 0, w, h); g.strokeStyle = '#0b0e16'; g.lineWidth = 14; g.strokeRect(7, 7, w - 14, h - 14);
    g.fillStyle = '#ffd84a'; g.font = 'bold 64px sans-serif'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText('DEPARTURES', 40, 62);
    g.fillStyle = '#3a4256'; g.fillRect(30, 104, w - 60, 4);
    const rows = [['AUSTIN', '12:40', 'ON TIME', '#7ee08a'], ['DENVER', '1:05', 'ON TIME', '#7ee08a'], ['MIAMI', '1:30', 'DELAYED', '#ff8a7a']];
    if (boarding) { g.fillStyle = '#2a9d8f'; g.fillRect(30, 122, w - 60, 96); g.fillStyle = '#ffffff'; g.font = 'bold 62px sans-serif'; g.textAlign = 'center'; g.fillText('NOW BOARDING: DESHAWN', w / 2, 172); g.textAlign = 'left'; rows.shift(); }
    rows.forEach((r, i) => { const y = (boarding ? 268 : 160) + i * 92; g.font = 'bold 52px sans-serif'; g.fillStyle = '#ffffff'; g.fillText(r[0], 40, y); g.fillText(r[1], 430, y); g.fillStyle = r[3]; g.fillText(r[2], 640, y); });
    board.t.needsUpdate = true; };
  /** readout: value (cal), state 'idle' | 'under' | 'over' | 'ok' | 'mid' */
  const drawRead = (val, state) => { const k = val + state; if (ro.key === k) return; ro.key = k; const g = ro.g, w = 512, h = 300;
    g.fillStyle = '#1a1f26'; g.fillRect(0, 0, w, h); g.fillStyle = '#0d1a14'; g.fillRect(22, 22, w - 44, h - 44);
    const col = { idle: '#7ee08a', under: '#ff5a4f', over: '#ff5a4f', ok: '#7ee08a', mid: '#ffd84a' }[state];
    g.fillStyle = '#9fb3a8'; g.font = 'bold 34px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('LUNCH WEIGHT', w / 2, 58);
    g.fillStyle = col; g.font = 'bold 112px sans-serif'; g.fillText((state === 'ok' ? '✓ ' : '') + val, w / 2, 150);
    g.fillStyle = '#9fb3a8'; g.font = 'bold 34px sans-serif'; g.fillText('CAL · MIN 500 · MAX 1,200', w / 2, 240);
    ro.t.needsUpdate = true; };
  drawBoard(false); drawRead('0', 'idle');
  return { group: G, light: L, boardMesh, readMesh, drawBoard, drawRead };
}
export function makeShop(ox = 20) {
  const G = new THREE.Group(); G.position.set(ox, 0, 0); scene.add(G);
  const X = ox; // world x of the set centre; geometry below is in local coords (x - ox)
  const lx = (x) => x - X;
  box(G, mat('#ffffff', P.tiles('#ece7dc', '#c9c0ae', 4)), -6, -0.1, -4, 12, 0.1, 10, 2.4, { cast: false });
  box(G, mat('#ffffff', P.plaster('#f4e3c3', 'shwall')), -6, 0, -2.9, 12, 3.6, 0.2, 2.5, { cast: false }); // face z -2.7
  const shopSign = box(G, flat('#ffffff', signTex(['GRAB & GO'], '#e8833a', '#ffffff', 1024, 256, 120)), 0.0, 2.5, -2.68, 1.4, 0.35, 0.04, 0, { cast: false });
  // drinks fridge on the back wall (glass doors with bottles behind)
  box(G, mat('#d9dde3'), -2.3, 0, -2.7, 1.5, 2.0, 0.5);
  for (let r = 0; r < 4; r++) for (let i = 0; i < 7; i++) cyl(G, 0.035, 0.035, 0.2, ['#4f8fd6', '#e8483f', '#f2c14e', '#56a85e', '#f26b1d'][(i + r) % 5], -2.15 + i * 0.2, 0.25 + r * 0.42, -2.35, {}, 10);
  box(G, mat('#bfe3f2', null, { transparent: true, opacity: 0.35 }), -2.28, 0.1, -2.18, 1.46, 1.8, 0.02, 0, { cast: false, recv: false });
  box(G, mat('#9aa3ad'), -1.58, 0.1, -2.16, 0.02, 1.8, 0.03, 0, { cast: false });
  // register counter at the back right
  box(G, mat('#ffffff', P.cabinet('#2f4a7a')), 1.6, 0, -2.5, 1.6, 0.95, 0.6); box(G, mat('#e7c79a'), 1.57, 0.95, -2.53, 1.66, 0.04, 0.66); box(G, mat('#3b3f52'), 2.4, 0.99, -2.35, 0.3, 0.22, 0.22);
  // snack gondola facing the camera: sides + back + 4 shelves; front edge z SHELF.zf
  const Sx0 = lx(SHELF.x0), Sx1 = lx(SHELF.x1), zf = SHELF.zf, wood = mat('#ffffff', P.wood('#e7c79a', '#7a5532', 'shw'));
  box(G, mat('#3b3f52'), Sx0, 0, zf - 0.45, Sx1 - Sx0, 1.75, 0.04); // back panel
  for (const x of [Sx0 - 0.03, Sx1]) box(G, mat('#3b3f52'), x, 0, zf - 0.45, 0.03, 1.75, 0.45);
  const shelfYs = [0.12, 0.52, 0.86, SHELF.rowY - 0.03, 1.4];
  for (const y of shelfYs) box(G, wood, Sx0, y - 0.03, zf - 0.43, Sx1 - Sx0, 0.03, 0.43);
  // header sign on top of the gondola (4 cm in front of nothing, free-standing)
  const header = box(G, flat('#ffffff', signTex(['SNACKS'], '#2a9d8f', '#ffffff', 768, 192, 110)), Sx0 + 0.15, 1.78, zf - 0.3, 0.9, 0.24, 0.04, 0, { cast: false });
  box(G, mat('#3b3f52'), Sx0 + 0.55, 1.72, zf - 0.28, 0.1, 0.06, 0.04);
  // filler snacks on the other shelves (bags + boxes)
  const cols = ['#e8483f', '#4f8fd6', '#f2c14e', '#56a85e', '#f06ea9', '#f2a02c', '#7a4a2f'];
  for (const [y, h] of [[0.12, 0.3], [0.52, 0.26], [0.86, 0.2], [1.4, 0.26]]) for (let i = 0; i < 7; i++) box(G, mat(cols[(i * 3 + Math.round(y * 10)) % 7]), Sx0 + 0.05 + i * 0.16, y, zf - 0.32, 0.12, h, 0.2);
  // Gatorade Recover Bars: 8 standing upright in a row on the eye-level shelf, labels to the camera; the 4 at the right end (nearest Deshawn) get taken
  const bars = []; for (let i = 0; i < 8; i++) { const b = gBar(G); b.position.set(Sx0 + 0.6 + i * 0.075, SHELF.rowY, zf - 0.08); bars.push(b); }
  // shelf price tag, 3 cm in front of the shelf front edge
  const tag = box(G, flat('#ffffff', signTex(['RECOVER BAR $4'], '#ffffff', '#1d2230', 512, 128, 56)), Sx0 + 0.72, SHELF.rowY - 0.1, zf + 0.03, 0.36, 0.09, 0.01, 0, { cast: false });
  const L = { dir: [-0.4, 0.85, 0.55], tgt: [0, 0, -1.2], lit: [1.42, 1.4, 1.34], shade: [0.62, 0.6, 0.8], lift: [0.03, 0.035, 0.06], bg: '#f4e3c3', sat: 1.06, tint: '#ffffff' };
  return { group: G, light: L, bars, shopSign, header, tag };
}
