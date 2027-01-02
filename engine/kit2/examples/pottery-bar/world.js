// Big Bowls, Small Bar (Jan 3, bulking, Type B) — NEW set: a community pottery studio at night.
// Camera looks −z, screen right = +x. Warm plaster back wall (face z −3.0) with two dark night windows (x −2.45, x 2.45),
// a glaze test-tile board (x −1.55) and a wall clock above the bowl shelf (x 0, y 2.55). Bowl shelf x −0.8..0.8 against the back
// wall (6 planks, 23 finished bowls in different glazes — Kai's, all empty). Two electric wheels with splash pans:
// WA (x −0.95, z −0.75, the one he throws on) and WB (x 1.0, z −0.8, clean; a tool tray on its right side holds his phone),
// stools behind each (seat top 0.55). Wedging table far left (x −2.6..−1.7), sink + cabinet far right (x 2.0..2.8), three warm
// pendant lamps, slip buckets and a bag of clay. Movable things (clay on WA, spinning heads, held bowls, phone on the tray,
// clock hands) are posed from st (story.js).
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import { ctex, plaster } from './paint.js';

export const TEXTPROPS = [];
const INK = '#2a1630';
const G = new THREE.Group(); scene.add(G);
const cyl = (g, r0, r1, h, c, x, y, z, o = {}, seg = 28) => add(g, new THREE.CylinderGeometry(r0, r1, h, seg), typeof c === 'string' ? mat(c) : c, x, y + h / 2, z, o);
const sph = (g, r, c, x, y, z, o = {}) => add(g, new THREE.SphereGeometry(r, 16, 12), typeof c === 'string' ? mat(c) : c, x, y, z, o);

// ---- floor: sealed concrete with faint clay stains ----
const concrete = ctex('ptFloor', 512, 512, (g, w, h) => { g.fillStyle = '#8d8a86'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 40; i++) { const x = (i * 97) % w, y = (i * 61) % h, r = 20 + (i * 13) % 50; const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, i % 3 ? 'rgba(120,90,70,0.10)' : 'rgba(255,255,255,0.06)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
  g.fillStyle = 'rgba(40,34,30,0.35)'; g.fillRect(0, 0, w, 3); g.fillRect(0, 0, 3, h); }, [5, 5]);
add(G, new THREE.PlaneGeometry(10, 10), mat('#ffffff', concrete), 0, 0, 0.5, { rx: -Math.PI / 2, cast: false });
// ---- walls ----
const wallT = plaster('#d9c3a2', 'ptWall');
box(G, mat('#ffffff', wallT), -4.5, 0, -3.2, 9, 3.3, 0.2, 0, { cast: false });
box(G, mat('#ffffff', wallT), -3.6, 0, -3.2, 0.2, 3.3, 6, 0, { cast: false });
box(G, mat('#ffffff', wallT), 3.4, 0, -3.2, 0.2, 3.3, 6, 0, { cast: false });
box(G, mat('#7a5a44'), -4.5, 0, -3.0, 9, 0.12, 0.03, 0, { cast: false });                       // skirting, 3 cm proud
box(G, mat('#3a3038'), -4.5, 3.3, -3.2, 9, 0.1, 6, 0, { cast: false });                          // ceiling
// ---- night windows (view plane 5 cm in front of the wall, frames proud) ----
const night = ctex('ptNight', 256, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#0e1430'); gr.addColorStop(1, '#2a2f58'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = '#151a2e'; g.fillRect(0, 170, 90, 86); g.fillRect(150, 140, 106, 116);
  g.fillStyle = '#ffd77a'; for (const [x, y] of [[14, 186], [40, 204], [62, 186], [168, 156], [200, 176], [230, 156], [186, 206]]) g.fillRect(x, y, 10, 12);
  g.fillStyle = 'rgba(255,255,255,0.85)'; for (const [x, y] of [[40, 40], [120, 24], [200, 70], [90, 100]]) g.fillRect(x, y, 3, 3); });
for (const wx of [-2.45, 2.45]) {
  add(G, new THREE.PlaneGeometry(1.0, 1.2), flat('#ffffff', night), wx, 1.65, -2.95, { cast: false, recv: false });
  const fr = mat('#4a3a34');
  box(G, fr, wx - 0.56, 1.0, -3.0, 0.08, 1.3, 0.1); box(G, fr, wx + 0.48, 1.0, -3.0, 0.08, 1.3, 0.1);
  box(G, fr, wx - 0.56, 2.22, -3.0, 1.12, 0.08, 0.1); box(G, fr, wx - 0.6, 0.98, -3.0, 1.2, 0.06, 0.16);
  box(G, fr, wx - 0.02, 1.05, -2.94, 0.04, 1.18, 0.03); box(G, fr, wx - 0.5, 1.63, -2.94, 1.0, 0.04, 0.03);
}
// ---- glaze test-tile board (coloured squares, no text), 4 cm proud ----
const tilesT = ctex('ptTiles', 256, 200, (g, w, h) => { g.fillStyle = '#efe6d6'; g.fillRect(0, 0, w, h);
  const C = ['#2f7f86', '#2b4f9e', '#9fc7a8', '#b5552f', '#f0e2c0', '#6b3e22', '#d9a04a', '#7a9a52', '#5a6f8a', '#c0392b', '#e8d6a8', '#3b3f52'];
  C.forEach((c, i) => { const x = 14 + (i % 4) * 60, y = 14 + Math.floor(i / 4) * 62; g.fillStyle = c; g.fillRect(x, y, 50, 52); g.strokeStyle = INK; g.lineWidth = 3; g.strokeRect(x, y, 50, 52); }); });
add(G, new THREE.BoxGeometry(0.62, 0.48, 0.03), [mat('#7a5a44'), mat('#7a5a44'), mat('#7a5a44'), mat('#7a5a44'), flat('#ffffff', tilesT), mat('#7a5a44')], -1.55, 1.55, -2.955, { cast: false });
// ---- wall clock (tick marks, moving hands) ----
const clockT = ctex('ptClock', 256, 256, (g) => { g.fillStyle = '#f7f2e6'; g.beginPath(); g.arc(128, 128, 120, 0, 7); g.fill(); g.strokeStyle = '#2a2530'; g.lineWidth = 12; g.stroke();
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; g.lineWidth = i % 3 ? 5 : 10; g.beginPath(); g.moveTo(128 + Math.sin(a) * 90, 128 - Math.cos(a) * 90); g.lineTo(128 + Math.sin(a) * 108, 128 - Math.cos(a) * 108); g.stroke(); } });
add(G, new THREE.CylinderGeometry(0.17, 0.17, 0.04, 32), [mat('#2a2530'), flat('#ffffff', clockT), mat('#2a2530')], 0, 2.62, -2.97, { rx: Math.PI / 2, cast: false });
const hand = (len, w) => { const gp = new THREE.Group(); gp.position.set(0, 2.62, -2.92); G.add(gp); add(gp, new THREE.BoxGeometry(w, len, 0.008), mat('#2a2530'), 0, len / 2 - 0.02, 0, { cast: false }); return gp; };
const HOUR = hand(0.09, 0.02), MIN = hand(0.13, 0.013);

// ---- bowls: lathe shells (outside glaze + inside glaze), shared by the shelf and the held bowls ----
const geoCache = new Map();
function bowlGeo(R, H, inner) { const k = R + '_' + H + inner; if (geoCache.has(k)) return geoCache.get(k);
  const pts = [];
  if (!inner) { for (let i = 0; i <= 10; i++) { const t = i / 10; pts.push(new THREE.Vector2(0.45 * R + 0.55 * R * Math.sin(t * Math.PI / 2), H * (1 - Math.cos(t * Math.PI / 2)) * 0.98)); }
    pts.unshift(new THREE.Vector2(0.001, 0)); pts.splice(1, 0, new THREE.Vector2(0.45 * R, 0)); pts.push(new THREE.Vector2(R, H)); }
  else { const r = R - 0.012; for (let i = 10; i >= 0; i--) { const t = i / 10; pts.push(new THREE.Vector2(0.001 + (r - 0.001) * Math.sin(t * Math.PI / 2), 0.014 + (H - 0.014) * (1 - Math.cos(t * Math.PI / 2)))); }
    pts.unshift(new THREE.Vector2(R - 0.001, H)); }
  const g = new THREE.LatheGeometry(pts, 40); geoCache.set(k, g); return g; }
export function makeBowl(parent, R, H, outC, inC, rimC = null) {
  const b = new THREE.Group(); parent.add(b);
  add(b, bowlGeo(R, H, false), mat(outC, null, { side: THREE.DoubleSide }), 0, 0, 0);
  add(b, bowlGeo(R, H, true), mat(inC, null, { side: THREE.DoubleSide }), 0, 0, 0, { cast: false });
  if (rimC) add(b, new THREE.TorusGeometry(R - 0.006, 0.007, 8, 40), mat(rimC), 0, H, 0, { rx: Math.PI / 2, cast: false });
  return b; }
// ---- bowl shelf: 6 planks, 4 slots each, 23 bowls (one slot empty) ----
export const SHELF = { x0: -0.8, x1: 0.8, z0: -2.95, z1: -2.6, ys: [0.3, 0.66, 1.02, 1.38, 1.74, 2.1] };
const wd = mat('#a87a52'), wdD = mat('#7a5436');
for (const x of [SHELF.x0, SHELF.x1 - 0.04]) box(G, wdD, x, 0, SHELF.z0, 0.04, 2.16, SHELF.z1 - SHELF.z0);
for (const y of SHELF.ys) box(G, wd, SHELF.x0 + 0.04, y - 0.03, SHELF.z0, SHELF.x1 - SHELF.x0 - 0.08, 0.03, SHELF.z1 - SHELF.z0);
const GLAZES = [['#2f7f86', '#cfe6e2'], ['#2b4f9e', '#e8eef8'], ['#9fc7a8', '#eef5ea'], ['#b5552f', '#f3dcc8'], ['#f0e2c0', '#fbf6ea'], ['#5a6f8a', '#dfe6ee'],
  ['#d9a04a', '#fbefd6'], ['#7a9a52', '#e6f0d8'], ['#3b3f52', '#d8dae2'], ['#c0392b', '#f8e0dc'], ['#e8d6a8', '#2f7f86'], ['#6b3e22', '#e8c9a0']];
export const SHELF_BOWLS = [];
SHELF.ys.forEach((y, r) => [-0.58, -0.2, 0.2, 0.58].forEach((x, c) => { if (r === 3 && c === 2) return;
  const gl = GLAZES[(r * 5 + c * 3) % GLAZES.length], R = 0.13 + ((r + c) % 3) * 0.012, H = 0.09 + ((r * 2 + c) % 3) * 0.015;
  const b = makeBowl(G, R, H, gl[0], gl[1]); b.position.set(x, y, -2.76); b.rotation.y = r + c; SHELF_BOWLS.push(b); }));

// ---- pottery wheels: body, pedal, splash pan, spinning wheel head; stool behind ----
export const WA = { x: -0.95, z: -0.75 }, WB = { x: 1.0, z: -0.8 };
export const HEAD_Y = 0.56, STOOL_H = 0.47, PAN_R = 0.3;
export const stoolOf = (w) => ({ x: w.x, z: w.z - 0.5, zf: w.z - 0.34 });   // zf = the stool's front edge (where the seated card stands)
const headTex = ctex('ptHead', 128, 128, (g, w, h) => { g.fillStyle = '#a3a8b0'; g.fillRect(0, 0, w, h); g.fillStyle = '#8a6a55'; g.fillRect(56, 0, 16, 64); g.fillStyle = '#c3c7cd'; g.fillRect(0, 60, w, 6); });
function wheel(W0, clayTray) {
  const g = new THREE.Group(); g.position.set(W0.x, 0, W0.z); G.add(g);
  const body = mat('#dcd8cf');
  box(g, body, -0.22, 0.06, -0.26, 0.44, 0.39, 0.5);
  box(g, mat('#3a3a40'), -0.25, 0, -0.28, 0.5, 0.06, 0.54);                                         // base
  box(g, mat('#3a3a40'), 0.26, 0.0, -0.12, 0.2, 0.05, 0.16);                                         // pedal (right, on the floor)
  add(g, new THREE.CylinderGeometry(PAN_R, PAN_R * 0.95, 0.12, 36, 1, true), mat('#e9e3d6', null, { side: THREE.DoubleSide }), 0, 0.45 + 0.06, 0);
  cyl(g, PAN_R * 0.95, PAN_R * 0.95, 0.01, '#cdbfa8', 0, 0.45, 0);                                  // pan floor with slip
  add(g, new THREE.TorusGeometry(PAN_R, 0.012, 8, 40), mat('#e9e3d6'), 0, 0.57, 0, { rx: Math.PI / 2 });
  const head = new THREE.Group(); head.position.set(0, 0, 0); g.add(head);
  add(head, new THREE.CylinderGeometry(0.16, 0.16, 0.03, 36), [mat('#a3a8b0', headTex), mat('#ffffff', headTex), mat('#8a8f98')], 0, HEAD_Y - 0.015, 0);
  cyl(g, 0.03, 0.03, 0.1, '#6b6f78', 0, 0.45, 0);
  // tool tray on the right side (sponge, needle tool, wooden rib)
  box(g, mat('#b08a62'), PAN_R + 0.02, 0.48, -0.12, 0.22, 0.02, 0.24); box(g, mat('#8a6a4a'), PAN_R + 0.02, 0.06, -0.02, 0.03, 0.42, 0.03);
  box(g, mat('#e8c84a'), PAN_R + 0.06, 0.5, 0.04, 0.07, 0.03, 0.05);                                 // sponge
  add(g, new THREE.CylinderGeometry(0.004, 0.004, 0.12, 6), mat('#4a4a52'), PAN_R + 0.18, 0.51, -0.06, { rx: Math.PI / 2, rz: 0.4 });
  if (clayTray) box(g, mat('#a8735a'), PAN_R + 0.13, 0.5, -0.1, 0.08, 0.05, 0.07);
  // stool behind (seat top STOOL_H)
  const S = stoolOf(W0), sg = new THREE.Group(); sg.position.set(S.x - W0.x, 0, S.z - W0.z); g.add(sg);
  cyl(sg, 0.16, 0.16, 0.05, '#7a5436', 0, STOOL_H - 0.05, 0);
  for (let i = 0; i < 3; i++) { const a = i / 3 * Math.PI * 2 + 0.5; add(sg, new THREE.CylinderGeometry(0.018, 0.022, STOOL_H - 0.04, 8), mat('#5a3e28'), Math.sin(a) * 0.11, (STOOL_H - 0.05) / 2, Math.cos(a) * 0.11, { rx: Math.cos(a) * 0.12, rz: -Math.sin(a) * 0.12 }); }
  add(sg, new THREE.TorusGeometry(0.11, 0.01, 6, 24), mat('#5a3e28'), 0, 0.2, 0, { rx: Math.PI / 2 });
  return { g, head };
}
const WHA = wheel(WA, true), WHB = wheel(WB, false);
// ---- the clay on WA: a lathe that rises from a mound into a wide bowl (profile interpolated by st.clay 0..1) ----
const clayTex = ctex('ptClay', 256, 128, (g, w, h) => { g.fillStyle = '#a8735a'; g.fillRect(0, 0, w, h);
  for (let y = 4; y < h; y += 10) { g.fillStyle = 'rgba(80,45,30,0.22)'; g.fillRect(0, y, w, 3); g.fillStyle = 'rgba(255,230,210,0.12)'; g.fillRect(0, y + 4, w, 2); }
  g.fillStyle = 'rgba(70,40,26,0.45)'; g.fillRect(40, 0, 10, h); g.fillStyle = 'rgba(255,235,220,0.25)'; g.fillRect(170, 0, 7, h); });
const PROF = [
  [[0.001, 0], [0.11, 0], [0.115, 0.03], [0.105, 0.07], [0.08, 0.105], [0.045, 0.125], [0.025, 0.13], [0.012, 0.132], [0.005, 0.133], [0.001, 0.133]],
  [[0.001, 0], [0.1, 0], [0.1, 0.05], [0.096, 0.12], [0.09, 0.17], [0.078, 0.175], [0.07, 0.15], [0.072, 0.07], [0.04, 0.03], [0.001, 0.028]],
  [[0.001, 0], [0.085, 0], [0.145, 0.045], [0.19, 0.1], [0.215, 0.145], [0.2, 0.15], [0.172, 0.108], [0.118, 0.052], [0.06, 0.026], [0.001, 0.024]],
];
const clayMat = mat('#ffffff', clayTex, { side: THREE.DoubleSide });
const CLAY = add(WHA.g, new THREE.LatheGeometry(PROF[0].map(([r, y]) => new THREE.Vector2(r, y)), 40), clayMat, 0, HEAD_Y, 0);
let clayK = -1;
function setClay(k) { if (Math.abs(k - clayK) < 1e-4) return; clayK = k;
  const s = k * 2, i = Math.min(1, Math.floor(s)), t = s - i, pts = PROF[i].map(([r, y], j) => new THREE.Vector2(r + (PROF[i + 1][j][0] - r) * t, y + (PROF[i + 1][j][1] - y) * t));
  CLAY.geometry.dispose(); CLAY.geometry = new THREE.LatheGeometry(pts, 40); }
/** world point on the clay's outer silhouette at height fraction hy (0 base .. 1 top) on side sd (−1 left, +1 right, in world x) */
export function clayEdge(k, hy, sd) { const s = k * 2, i = Math.min(1, Math.floor(s)), t = s - i, P = PROF[i].map(([r, y], j) => [r + (PROF[i + 1][j][0] - r) * t, y + (PROF[i + 1][j][1] - y) * t]);
  let top = 0, ti = 0; P.forEach(([, y], j) => { if (y > top) { top = y; ti = j; } });
  const yy = hy * top; let r = P[1][0]; for (let j = 1; j <= ti; j++) if (P[j][1] >= yy) { const a = P[j - 1], b = P[j], u = (yy - a[1]) / Math.max(1e-6, b[1] - a[1]); r = a[0] + (b[0] - a[0]) * u; break; }
  return [WA.x + sd * r, HEAD_Y + yy, WA.z]; }

// ---- wedging table (left): canvas top, clay block, wire tool ----
const canvasT = ctex('ptCanvas', 256, 256, (g, w, h) => { g.fillStyle = '#d8cdb8'; g.fillRect(0, 0, w, h); for (let i = 0; i < w; i += 6) { g.fillStyle = 'rgba(120,100,80,0.10)'; g.fillRect(i, 0, 2, h); g.fillRect(0, i, w, 2); }
  for (const [x, y, r] of [[80, 90, 40], [170, 160, 30], [60, 200, 24]]) { g.fillStyle = 'rgba(150,100,70,0.35)'; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } });
box(G, mat('#ffffff', canvasT), -2.6, 0.78, -2.0, 0.9, 0.06, 0.7);
for (const [x, z] of [[-2.58, -1.98], [-1.76, -1.98], [-2.58, -1.36], [-1.76, -1.36]]) box(G, mat('#6b4a30'), x, 0, z, 0.06, 0.78, 0.06);
box(G, mat('#6b4a30'), -2.58, 0.15, -1.98, 0.88, 0.04, 0.66);
box(G, mat('#a8735a'), -2.35, 0.84, -1.8, 0.28, 0.16, 0.2); box(G, mat('#a8735a'), -2.0, 0.84, -1.6, 0.18, 0.12, 0.16);
box(G, mat('#8a8f98'), -2.5, 0.42, -1.9, 0.4, 0.2, 0.3);                                           // clay bag on the lower shelf
// ---- sink + cabinet (right) ----
box(G, mat('#5a7f86'), 2.0, 0, -2.95, 0.8, 0.86, 0.55);
box(G, mat('#e9e6e0'), 1.98, 0.86, -2.97, 0.84, 0.05, 0.59);
box(G, mat('#b7b9be'), 2.12, 0.84, -2.85, 0.56, 0.08, 0.38);                                        // basin rim (the recess reads as the darker top)
box(G, mat('#8d9096'), 2.16, 0.9, -2.81, 0.48, 0.002, 0.3, 0, { cast: false });
cyl(G, 0.018, 0.018, 0.28, '#c9ccd2', 2.4, 0.91, -2.9); add(G, new THREE.CylinderGeometry(0.016, 0.016, 0.16, 8), mat('#c9ccd2'), 2.4, 1.19, -2.83, { rx: Math.PI / 2 });
// ---- buckets of slip + ware boards on the floor ----
for (const [x, z, c] of [[-1.55, -2.6, '#e6e1d6'], [-1.3, -2.75, '#f2c14e'], [1.55, -2.7, '#e6e1d6']]) { add(G, new THREE.CylinderGeometry(0.15, 0.13, 0.3, 24, 1, true), mat(c, null, { side: THREE.DoubleSide }), x, 0.15, z); cyl(G, 0.13, 0.13, 0.01, '#9a7a62', x, 0.22, z); }
// ---- pendant lamps (warm) ----
for (const [x, z] of [[-0.95, -0.75], [1.0, -0.8], [0, -2.1]]) {
  cyl(G, 0.006, 0.006, 3.3 - 2.55, '#2a2530', x, 2.55, z);
  add(G, new THREE.ConeGeometry(0.2, 0.18, 24, 1, true), mat('#2f6f6a', null, { side: THREE.DoubleSide }), x, 2.5, z);
  sph(G, 0.06, flat('#fff1c4'), x, 2.44, z);
}
// ---- held / movable things ----
export const BIG = makeBowl(G, 0.215, 0.15, '#a8735a', '#b98468');      // the big bowl he just threw (shot 4): same raw clay as shot 3 (reviewer fix)
export const NEWB = makeBowl(G, 0.18, 0.11, '#a8735a', '#b98468');     // tonight's new bowl (shot 8): fresh unglazed clay, same as the clay thrown in shot 3
const PHONE = new THREE.Group(); G.add(PHONE);
box(PHONE, mat('#16171c'), -0.04, 0, -0.075, 0.08, 0.01, 0.15); add(PHONE, new THREE.PlaneGeometry(0.066, 0.13), flat('#2a3148'), 0, 0.0105, 0, { rx: -Math.PI / 2, cast: false });
// small ware cart at Kai's right when he sits at WB (top 0.7), the phone lies on it
const CART = { x: WB.x + 0.4, z: WB.z - 0.34 - 0.08, top: 0.7 };
box(G, mat('#7a5436'), CART.x - 0.15, CART.top - 0.03, CART.z - 0.15, 0.3, 0.03, 0.3);
box(G, mat('#7a5436'), CART.x - 0.15, 0.25, CART.z - 0.15, 0.3, 0.02, 0.3);
for (const [dx, dz] of [[-0.14, -0.14], [0.12, -0.14], [-0.14, 0.12], [0.12, 0.12]]) box(G, mat('#5a3e28'), CART.x + dx, 0, CART.z + dz, 0.025, CART.top - 0.03, 0.025);
box(G, mat('#e8c84a'), CART.x + 0.04, 0.27, CART.z - 0.05, 0.08, 0.04, 0.06);
PHONE.position.set(CART.x - 0.04, CART.top, CART.z + 0.02); PHONE.rotation.y = 0.35;
export const PHONE_AT = [CART.x - 0.04, CART.top + 0.02, CART.z + 0.02];

export const SETS = { studio: { group: G, light: { dir: [0.25, 0.9, 0.5], tgt: [0, 0, -1.2], lit: [1.3, 1.16, 0.98], shade: [0.52, 0.46, 0.58], lift: [0.05, 0.035, 0.05], bg: '#14121a', sat: 1.06, tint: '#fff0dc' } } };
const pose = (o, p, r = {}) => { o.visible = !!p; if (!p) return; o.position.set(...p); o.rotation.set(r.rx || 0, r.ry || 0, r.rz || 0); };
export function setWorld(st, f) {
  const m = st.clock ?? 55, hr = st.clockH ?? 6; MIN.rotation.z = -m / 60 * Math.PI * 2; HOUR.rotation.z = -((hr + m / 60) / 12) * Math.PI * 2;
  setClay(st.clay ?? 0); CLAY.visible = st.clay !== null && st.clay !== undefined;
  const spin = st.spin ?? 0; WHA.head.rotation.y = spin; CLAY.rotation.y = spin; WHB.head.rotation.y = 0;
  pose(BIG, st.big?.p, st.big); pose(NEWB, st.newb?.p, st.newb);
  PHONE.visible = st.phoneOnTray !== false;
}
