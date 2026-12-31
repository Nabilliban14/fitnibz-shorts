// Weather Cheez-Its (Jan 1, cutting, Type B) — TV weather studio (adapted from examples/forecast, restyled for a cutting story).
// Camera looks −z, screen right = +x. Back wall face z −2.8.
//   MAP zone: weather map (frame x −0.2..1.8, y 0.85..2.15, plane 3 cm in front of the frame face) with an ON AIR / COMMERCIAL light box above it.
//   DESK zone: a standing anchor desk (x 2.75..3.85, z −1.75..−1.3, top 1.02) with a wall monitor and a second ON AIR / COMMERCIAL light;
//   the hero cracker box stands on the desk (st.box: {kind 'old' | 'pro', p, ry}). Studio lights on stands + a TV camera on a tripod (left).
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import * as P from './paint.js';
import { ctex } from './paint.js';
export const TEXTPROPS = [];
const reg = (name, set, obj, opt = {}) => { TEXTPROPS.push({ name, set, obj, ...opt }); return obj; };
const INK = '#2a1630';
const G = new THREE.Group(); scene.add(G);
box(G, mat('#ffffff', P.tiles('#3b4a6b', '#2f3b57', 3)), -7, -0.1, -6, 14, 0.1, 12, 2.4, { cast: false });
box(G, mat('#ffffff', P.plaster('#2f3b57', 'studio')), -7, 0, -3.0, 14, 4.0, 0.2, 2.5, { cast: false });
box(G, mat('#263049'), -7, 0, -2.8, 14, 0.5, 0.04, 0, { cast: false }); // wainscot band, 4 cm proud
// ---------------- weather map ----------------
export const MAP = { x: 1.0, y: 1.5, z: -2.72, w: 1.9, h: 1.2 };
box(G, mat('#1f2433'), 0.0, 0.85, -2.85, 2.0, 1.3, 0.1);
function mapTex(key, extra) { return ctex(key, 1024, 648, (g, w, h) => {
  g.fillStyle = '#7cc3e8'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#9fd47a'; g.beginPath(); g.moveTo(0, 90); g.bezierCurveTo(300, 40, 520, 120, 760, 60); g.lineTo(1024, 100); g.lineTo(1024, 648); g.lineTo(600, 648); g.bezierCurveTo(520, 520, 380, 560, 300, 480); g.bezierCurveTo(200, 400, 90, 470, 0, 430); g.closePath(); g.fill();
  g.strokeStyle = '#5f9a4a'; g.lineWidth = 6; g.stroke();
  g.strokeStyle = 'rgba(255,255,255,0.45)'; g.lineWidth = 3; for (const y of [190, 330]) { g.beginPath(); g.moveTo(80, y); g.lineTo(980, y + 20); g.stroke(); }
  const sun = (x, y, r) => { g.fillStyle = '#ffd84a'; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; g.beginPath(); g.moveTo(x + Math.cos(a) * r * 1.2, y + Math.sin(a) * r * 1.2); g.lineTo(x + Math.cos(a + 0.2) * r * 1.6, y + Math.sin(a + 0.2) * r * 1.6); g.lineTo(x + Math.cos(a - 0.2) * r * 1.6, y + Math.sin(a - 0.2) * r * 1.6); g.fill(); } g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.strokeStyle = INK; g.lineWidth = 6; g.stroke(); };
  const cloud = (x, y, s) => { g.fillStyle = '#ffffff'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.arc(x, y, 34 * s, Math.PI * 0.5, Math.PI * 1.5); g.arc(x + 40 * s, y - 26 * s, 40 * s, Math.PI, 0); g.arc(x + 86 * s, y, 32 * s, Math.PI * 1.5, Math.PI * 0.5); g.closePath(); g.fill(); g.stroke(); };
  const temp = (x, y, t, c = '#ffffff', size = 72) => { g.font = `bold ${size}px sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 12; g.strokeStyle = INK; g.strokeText(t, x, y); g.fillStyle = c; g.fillText(t, x, y); };
  const crumb = (x, y, s, r) => { g.save(); g.translate(x, y); g.rotate(r); g.fillStyle = '#f08a2c'; g.strokeStyle = INK; g.lineWidth = 5; g.fillRect(-s / 2, -s / 2, s, s); g.strokeRect(-s / 2, -s / 2, s, s); g.fillStyle = '#b4541a'; g.beginPath(); g.arc(0, 0, s * 0.09, 0, 7); g.fill(); g.restore(); };
  extra(g, w, h, { sun, cloud, temp, crumb }); }); }
const M0 = mapTex('wxmap0', (g, w, h, { sun, cloud, temp }) => { sun(790, 200, 50); cloud(360, 190, 1.1); cloud(800, 450, 0.85); temp(560, 360, '61°'); temp(250, 340, '58°'); temp(840, 330, '64°'); });
const M2 = mapTex('wxmap2', (g, w, h, { cloud, temp, crumb }) => { cloud(110, 560, 0.8); cloud(820, 575, 0.7);
  const pts = [[200, 330, 46, 0.3], [330, 420, 38, -0.4], [460, 300, 52, 0.7], [590, 440, 40, 0.1], [720, 320, 48, -0.6], [850, 430, 36, 0.5], [270, 500, 34, 0.9], [520, 530, 44, -0.2], [660, 540, 38, 0.3], [930, 300, 34, -0.3], [130, 420, 36, 0.2]];
  for (const [x, y, s, r] of pts) crumb(x, y, s, r);
  g.fillStyle = '#2f6fb3'; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.roundRect(100, 50, 824, 150, 40); g.fill(); g.stroke();
  temp(512, 128, 'SCATTERED CRUMBS', '#ffd84a', 82); });
const mapM0 = reg('map-today', 'studio', add(G, new THREE.PlaneGeometry(MAP.w, MAP.h), flat('#ffffff', M0), MAP.x, MAP.y, MAP.z, { cast: false, recv: false }));
const mapM2 = reg('map-crumbs', 'studio', add(G, new THREE.PlaneGeometry(MAP.w, MAP.h), flat('#ffffff', M2), MAP.x, MAP.y, MAP.z, { cast: false, recv: false }));
// ---------------- ON AIR / COMMERCIAL light boxes ----------------
const lightTex = (key, text, bg) => ctex(key, 512, 160, (g, w, h) => { g.fillStyle = bg; g.fillRect(0, 0, w, h); g.strokeStyle = INK; g.lineWidth = 14; g.strokeRect(7, 7, w - 14, h - 14);
  g.fillStyle = '#ffffff'; g.font = `bold ${text.length > 6 ? 64 : 84}px sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, w / 2, h / 2 + 4); });
const T_ON = lightTex('onair2', 'ON AIR', '#e8483f'), T_CM = lightTex('commercial2', 'COMMERCIAL', '#e8a11c');
const lights = [];
for (const [x, y, w, name] of [[1.0, 2.45, 0.8, 'onair-map'], [4.2, 2.42, 0.66, 'onair-desk']]) {
  const hh = w * 0.3125;
  box(G, mat('#1d2230'), x - w / 2 - 0.04, y - hh / 2 - 0.04, -2.8, w + 0.08, hh + 0.08, 0.1);
  const on = reg(name + '-on', 'studio', add(G, new THREE.PlaneGeometry(w, hh), flat('#ffffff', T_ON), x, y, -2.66, { cast: false, recv: false }));
  const cm = reg(name + '-cm', 'studio', add(G, new THREE.PlaneGeometry(w, hh), flat('#ffffff', T_CM), x, y, -2.66, { cast: false, recv: false }));
  lights.push([on, cm]); }
// ---------------- desk zone ----------------
export const DESK = { x0: 3.65, x1: 4.75, zf: -1.3, zb: -1.75, top: 0.92 };
box(G, mat('#3b4a6b'), DESK.x0, 0, DESK.zb, DESK.x1 - DESK.x0, DESK.top - 0.04, DESK.zf - DESK.zb);
box(G, mat('#e9eef2'), DESK.x0 - 0.03, DESK.top - 0.04, DESK.zb - 0.03, DESK.x1 - DESK.x0 + 0.06, 0.04, DESK.zf - DESK.zb + 0.06);
box(G, mat('#2bb3a3'), DESK.x0 + 0.05, 0.55, DESK.zf, DESK.x1 - DESK.x0 - 0.1, 0.12, 0.04, 0, { cast: false }); // stripe, 4 cm proud of the desk front
// wall monitor behind the desk (no text): radar swirl graphic
const monT = ctex('wxmon2', 512, 300, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#7cc3e8'); gr.addColorStop(1, '#bfe3f5'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = '#9fd47a'; g.fillRect(0, 240, w, 60); g.fillStyle = '#ffffff'; g.strokeStyle = INK; g.lineWidth = 5;
  for (const [x, y, s] of [[60, 70, 0.7], [400, 190, 0.8]]) { g.beginPath(); g.arc(x, y, 30 * s, Math.PI * 0.5, Math.PI * 1.5); g.arc(x + 36 * s, y - 22 * s, 36 * s, Math.PI, 0); g.arc(x + 76 * s, y, 28 * s, Math.PI * 1.5, Math.PI * 0.5); g.closePath(); g.fill(); g.stroke(); } });
box(G, mat('#14161d'), 3.73, 1.42, -2.8, 0.94, 0.62, 0.06);
add(G, new THREE.PlaneGeometry(0.86, 0.54), flat('#ffffff', monT), 4.2, 1.73, -2.7, { cast: false, recv: false });
// studio lights on stands + TV camera on a tripod (left, near)
for (const [x, z] of [[-2.0, -1.7], [5.6, -1.8]]) { box(G, mat('#2b2e36'), x - 0.02, 0, z - 0.02, 0.04, 2.1, 0.04); add(G, new THREE.CylinderGeometry(0.22, 0.16, 0.3, 16), mat('#2b2e36'), x, 2.2, z, { rx: 0.6 }); }
{ const cg = new THREE.Group(); G.add(cg); cg.position.set(-1.55, 0, -0.6);
  for (const a of [0, 2.1, 4.2]) { const t = add(cg, new THREE.CylinderGeometry(0.018, 0.018, 1.35, 8), mat('#2b2e36'), Math.sin(a) * 0.22, 0.62, Math.cos(a) * 0.22); t.rotation.set(Math.cos(a) * 0.32, 0, -Math.sin(a) * 0.32); }
  box(cg, mat('#3a3f4b'), -0.18, 1.25, -0.3, 0.36, 0.32, 0.6); add(cg, new THREE.CylinderGeometry(0.11, 0.11, 0.2, 18), mat('#1d2230'), 0, 1.41, -0.38, { rx: Math.PI / 2 }); }
// ---------------- the cracker box (hero prop; one look everywhere) ----------------
export const BOXD = { w: 0.17, h: 0.24, d: 0.065 };
const boxTex = (key, pro) => ctex(key, 340, 480, (g, w, h) => {
  g.fillStyle = '#f08a2c'; g.fillRect(0, 0, w, h); g.fillStyle = '#d63a3a'; g.fillRect(0, 0, w, 120);
  g.fillStyle = '#ffffff'; g.font = 'bold 58px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('CHEESY', w / 2, 44); g.fillText('SQUARES', w / 2, 96);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) { const x = 95 + i * 50 - j * 20, y = 220 + j * 60; g.save(); g.translate(x, y); g.rotate(0.2 * (i - j)); g.fillStyle = '#ffb24a'; g.strokeStyle = INK; g.lineWidth = 4; g.fillRect(-20, -20, 40, 40); g.strokeRect(-20, -20, 40, 40); g.fillStyle = '#b4541a'; g.beginPath(); g.arc(0, 0, 4, 0, 7); g.fill(); g.restore(); }
  if (pro) { g.fillStyle = '#3f8f4f'; g.fillRect(0, 340, w, 100); g.fillStyle = '#ffffff'; g.font = 'bold 60px sans-serif'; g.fillText('PROTEIN', w / 2, 392); }
  g.strokeStyle = INK; g.lineWidth = 10; g.strokeRect(5, 5, w - 10, h - 10); });
function crackerBox(pro) {
  const g = new THREE.Group(); G.add(g);
  const side = mat('#e67e22'), top = mat('#c8641e');
  const mats = [side, side, top, top, flat('#ffffff', boxTex(pro ? 'cbox-pro' : 'cbox-old', pro)), side];
  const m = add(g, new THREE.BoxGeometry(BOXD.w, BOXD.h, BOXD.d), mats, 0, BOXD.h / 2, 0, { cast: true });
  const cm = mat('#ffa83a'); // crackers peeking out of the open top
  for (const [x, z, r] of [[-0.045, 0.0, 0.4], [0.0, 0.01, -0.3], [0.045, -0.005, 0.8], [-0.02, -0.012, 1.1], [0.03, 0.012, 0.2]]) add(g, new THREE.BoxGeometry(0.03, 0.03, 0.006), cm, x, BOXD.h + 0.004, z, { rz: r, rx: 0.3, cast: false });
  return { g, m }; }
const BOX_OLD = crackerBox(false), BOX_PRO = crackerBox(true);
reg('box-old', 'studio', BOX_OLD.m); reg('box-pro', 'studio', BOX_PRO.m);
// crumbs on Grace's blazer (S7): tiny orange squares placed per frame just in front of her card
const crumbs = []; for (let i = 0; i < 5; i++) crumbs.push(add(G, new THREE.BoxGeometry(0.03, 0.03, 0.005), mat('#f08a2c'), 0, 0, 0, { cast: false }));
export const SETS = { studio: { group: G, light: { dir: [-0.3, 0.8, 0.6], tgt: [1.2, 0, -2], lit: [1.48, 1.42, 1.36], shade: [0.6, 0.6, 0.82], lift: [0.04, 0.04, 0.07], bg: '#2f3b57', sat: 1.08, tint: '#ffffff' } } };
export function setWorld(st) {
  mapM0.visible = !st.crumbMap; mapM2.visible = !!st.crumbMap;
  for (const [on, cm] of lights) { on.visible = st.onair !== false; cm.visible = st.onair === false; }
  for (const [B, k] of [[BOX_OLD, 'old'], [BOX_PRO, 'pro']]) { const b = st.box && st.box.kind === k ? st.box : null; B.g.visible = !!b;
    if (b) { B.g.position.set(b.p[0], b.p[1], b.p[2]); B.g.rotation.set(0, b.ry || 0, 0); } }
  crumbs.forEach((c, i) => { const p = st.crumbs && st.crumbs[i]; c.visible = !!p; if (p) { c.position.set(p[0], p[1], p[2]); c.rotation.set(0, p[3] || 0, p[4] || 0); } });
}
