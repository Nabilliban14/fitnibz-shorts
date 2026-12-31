// Night Guard Ramen (Jan 1, bulking, Type B) — the museum gallery AT NIGHT (adapted from examples/snack-museum; all snack-exhibit text removed).
// Back wall face z -3.0: four framed fruit paintings (bowl of fruit x -0.9 = the hero painting, pear x 0.55, apple x 1.55, banana x -2.3),
// each with a small brass picture light; canvases 5 cm proud of the wall, frames 3 cm. Bench x -0.65..0.35, pedestal + vase x -2.0.
// Security podium x 2.45..3.55, z -1.15..-0.75, top 1.0 (front panel), with a desk lamp, an electric kettle (posed per frame from
// the story: kettlePose) and the ramen cup (st.cup). Wall clock above the podium (x 3.35, y 2.25) shows st.clock.
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import * as P from './paint.js';
import { ctex } from './paint.js';
const G = new THREE.Group(); scene.add(G);
export const TEXTPROPS = [];
const reg = (name, set, obj, opt = {}) => { TEXTPROPS.push({ name, set, obj, ...opt }); return obj; };
const cyl = (g, r0, r1, h, c, x, y, z, o = {}) => add(g, new THREE.CylinderGeometry(r0, r1, h, 24), typeof c === 'string' ? mat(c) : c, x, y + h / 2, z, o);
// ---- room ----
box(G, mat('#ffffff', P.wood('#8c7358', '#5a4029', 'gnfloor2')), -9, -0.1, -6, 18, 0.1, 12, 1.4, { cast: false });
box(G, mat('#ffffff', P.plaster('#c9cbd6', 'gnwall2')), -9, 0, -3.2, 18, 4.2, 0.2, 2.5, { cast: false });
box(G, mat('#6a4a2e'), -9, 0, -3.0, 18, 0.14, 0.03, 0, { cast: false }); // skirting (3 cm proud)
box(G, mat('#d8d0bf'), -9, 3.0, -3.0, 18, 0.08, 0.04, 0, { cast: false }); // picture rail
// ---- paintings ----
const canvasT = (key, draw) => ctex('gn' + key, 320, 400, (g, w, h) => { g.fillStyle = '#f6ecd6'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(120,90,60,0.08)'; for (let i = 0; i < 60; i++) g.fillRect((i * 53) % w, (i * 97) % h, 40, 3); draw(g, w, h); });
const ell = (g, x, y, rx, ry, c, a = 0) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, rx, ry, a, 0, 7); g.fill(); g.strokeStyle = '#2a1630'; g.lineWidth = 5; g.stroke(); };
const ART = {
  bowl: (g, w, h) => { g.fillStyle = '#8fb3c9'; g.fillRect(0, 0, w, h * 0.62); g.fillStyle = '#c99a6a'; g.fillRect(0, h * 0.62, w, h); // still life: table + wall
    ell(g, w * 0.36, h * 0.47, 46, 50, '#7a3b8f'); ell(g, w * 0.3, h * 0.43, 30, 30, '#8a4aa0'); // grapes (back)
    ell(g, w * 0.62, h * 0.45, 52, 46, '#e8483f'); // apple
    g.save(); g.strokeStyle = '#f2c14e'; g.lineWidth = 34; g.lineCap = 'round'; g.beginPath(); g.arc(w * 0.5, h * 0.3, 92, 0.55, 1.45); g.stroke(); g.strokeStyle = '#2a1630'; g.lineWidth = 4; g.stroke(); g.restore(); // banana
    ell(g, w * 0.45, h * 0.55, 44, 40, '#f29a3a'); // orange
    ell(g, w * 0.72, h * 0.58, 30, 38, '#9fcf5a', 0.3); // pear
    g.fillStyle = '#e9e2d0'; g.beginPath(); g.moveTo(w * 0.14, h * 0.56); g.lineTo(w * 0.86, h * 0.56); g.lineTo(w * 0.74, h * 0.74); g.lineTo(w * 0.26, h * 0.74); g.closePath(); g.fill(); g.strokeStyle = '#2a1630'; g.lineWidth = 5; g.stroke(); // bowl
    g.fillStyle = '#4f8fd6'; g.fillRect(w * 0.14, h * 0.6, w * 0.72, 10); },
  pear: (g, w, h) => { g.fillStyle = '#e9c9a8'; g.fillRect(0, 0, w, h); ell(g, w / 2, h * 0.6, 70, 84, '#9fcf5a'); ell(g, w / 2, h * 0.4, 44, 50, '#9fcf5a'); g.strokeStyle = '#6b3e22'; g.lineWidth = 9; g.beginPath(); g.moveTo(w / 2, h * 0.3); g.lineTo(w / 2 + 8, h * 0.2); g.stroke(); },
  apple: (g, w, h) => { g.fillStyle = '#cfe0c6'; g.fillRect(0, 0, w, h); ell(g, w / 2 - 30, h / 2, 64, 70, '#e8483f'); ell(g, w / 2 + 30, h / 2, 64, 70, '#e8483f'); g.fillStyle = '#e8483f'; g.fillRect(w / 2 - 30, h / 2 - 50, 60, 100); ell(g, w / 2 + 26, h / 2 - 92, 28, 13, '#56a85e', -0.5); },
  banana: (g, w, h) => { g.fillStyle = '#c9d6ef'; g.fillRect(0, 0, w, h); g.strokeStyle = '#f2c14e'; g.lineWidth = 56; g.lineCap = 'round'; g.beginPath(); g.arc(w / 2 + 70, h / 2 - 30, 120, 2.0, 3.6); g.stroke(); g.strokeStyle = '#2a1630'; g.lineWidth = 6; g.stroke(); },
};
export const PAINT = { bowl: { x: -0.9, y: 1.62, w: 0.9, h: 0.75 }, pear: { x: 0.55, y: 1.62, w: 0.5, h: 0.62 }, apple: { x: 1.55, y: 1.62, w: 0.5, h: 0.62 }, banana: { x: -2.3, y: 1.62, w: 0.5, h: 0.62 } };
export const ARTZ = -2.915; // canvases 3.5 cm in front of the frame face (-2.95): no z-fight
const canvases = {};
for (const [k, a] of Object.entries(PAINT)) {
  box(G, mat('#c9a36a'), a.x - a.w / 2 - 0.06, a.y - a.h / 2 - 0.06, -2.98, a.w + 0.12, a.h + 0.12, 0.03);
  canvases[k] = add(G, new THREE.PlaneGeometry(a.w, a.h), flat('#b9bccb', canvasT(k, ART[k])), a.x, a.y, ARTZ, { cast: false, recv: false });
  // picture light: brass bar on a short arm above the frame (bar 18 cm off the wall)
  box(G, mat('#b8923f'), a.x - 0.012, a.y + a.h / 2 + 0.06, -2.98, 0.024, 0.024, 0.16);
  add(G, new THREE.CylinderGeometry(0.025, 0.025, a.w * 0.6, 14), mat('#c9a36a'), a.x, a.y + a.h / 2 + 0.07, -2.8, { rz: Math.PI / 2 });
}
// bench (seat 0.42) and a pedestal with a plain vase (no statues)
box(G, mat('#5a3e28'), 0.6, 0.4, -2.45, 1.0, 0.06, 0.38); for (const x of [0.65, 1.47]) box(G, mat('#3a2818'), x, 0, -2.4, 0.08, 0.4, 0.28);
box(G, mat('#f1ede3'), -2.22, 0, -1.62, 0.44, 0.97, 0.44); box(G, mat('#e2dccd'), -2.25, 0.97, -1.65, 0.5, 0.03, 0.5);
cyl(G, 0.07, 0.11, 0.3, '#3f7f9a', -2.0, 1.0, -1.4); cyl(G, 0.05, 0.07, 0.1, '#3f7f9a', -2.0, 1.3, -1.4);
// ---- security podium ----
export const POD = { x0: 2.45, x1: 3.55, z0: -1.15, z1: -0.75, top: 1.0 };
box(G, mat('#2d3346'), POD.x0, 0, POD.z0, POD.x1 - POD.x0, POD.top - 0.04, POD.z1 - POD.z0);
box(G, mat('#4a5066'), POD.x0 - 0.03, POD.top - 0.04, POD.z0 - 0.03, POD.x1 - POD.x0 + 0.06, 0.04, POD.z1 - POD.z0 + 0.06);
box(G, mat('#b8923f'), POD.x0 + 0.1, 0.55, POD.z1, POD.x1 - POD.x0 - 0.2, 0.03, 0.03); // brass trim on the front panel (3 cm proud)
// desk lamp (left end): base, arm, shade + a warm bulb glow
cyl(G, 0.07, 0.08, 0.025, '#2a2d35', 2.62, POD.top, -1.02);
add(G, new THREE.CylinderGeometry(0.012, 0.012, 0.34, 10), mat('#2a2d35'), 2.62, POD.top + 0.18, -1.02, { rz: 0.25 });
add(G, new THREE.ConeGeometry(0.09, 0.12, 20, 1, true), mat('#2f6b4f', null, { side: THREE.DoubleSide }), 2.57, POD.top + 0.36, -1.0, { rz: -0.35 });
add(G, new THREE.SphereGeometry(0.035, 12, 10), flat('#fff1c0'), 2.555, POD.top + 0.32, -1.0, { cast: false });
// wall clock above the podium (rim on the wall, face 3 cm proud)
add(G, new THREE.TorusGeometry(0.19, 0.022, 8, 40), mat('#2a2230'), 3.35, 2.25, -2.98);
const clockMesh = reg('wall clock', 'gallery', add(G, new THREE.CircleGeometry(0.18, 40), new THREE.MeshBasicMaterial({ color: '#d8dbe6', map: P.clockFace(10, 0) }), 3.35, 2.25, -2.965, { cast: false, recv: false }));
// ---- kettle (pivot at its base centre; tilts about z toward -x to pour into the cup) ----
export const KET0 = [3.3, POD.top, -0.95];
const kettle = new THREE.Group(); G.add(kettle);
const kBody = cyl(kettle, 0.065, 0.08, 0.16, '#c9ccd2', 0, 0, 0);
cyl(kettle, 0.05, 0.065, 0.03, '#2a2d35', 0, 0.16, 0); // lid
add(kettle, new THREE.SphereGeometry(0.014, 10, 8), mat('#2a2d35'), 0, 0.2, 0);
add(kettle, new THREE.CylinderGeometry(0.012, 0.02, 0.1, 10), mat('#c9ccd2'), -0.1, 0.12, 0, { rz: 1.0 }); // spout
add(kettle, new THREE.TorusGeometry(0.06, 0.011, 8, 18, Math.PI), mat('#2a2d35'), 0.01, 0.2, 0); // bail handle over the lid (gripped from above so the hand reads in front)
cyl(kettle, 0.09, 0.09, 0.015, '#2a2d35', 0, 0.001, 0); // base plate (sits on the podium top: same look lifted or set down)
export const SPOUT = [-0.142, 0.15, 0]; // spout tip in kettle space
export const HANDLE = [0.01, 0.275, 0]; // handle grip in kettle space
/** kettle pose for a pour: t 0..1 lift + tilt; returns { p:[x,y,z], rz } (the story uses this for the hand) */
export function kettlePose(t, cupX) {
  const k = Math.max(0, Math.min(1, t)), up = Math.sin(Math.PI * Math.min(1, k * 1.0)) * 0, lift = k <= 0 ? 0 : Math.min(1, k / 0.2) * Math.min(1, (1 - k) / 0.2);
  const pour = Math.min(1, Math.max(0, (k - 0.2) / 0.15)) * Math.min(1, Math.max(0, (0.85 - k) / 0.12));
  const x = KET0[0] + (cupX + 0.2 - KET0[0]) * lift, y = KET0[1] + 0.12 * lift + up;
  return { p: [x, y, KET0[2]], rz: 0.85 * pour, pour };
}
export const kpt = (pose, loc) => { const c = Math.cos(pose.rz), s = Math.sin(pose.rz); return [pose.p[0] + loc[0] * c - loc[1] * s, pose.p[1] + loc[0] * s + loc[1] * c, pose.p[2] + loc[2]]; };
const stream = add(G, new THREE.CylinderGeometry(0.008, 0.01, 1, 10), new THREE.MeshLambertMaterial({ color: '#cfe8ff', transparent: true, opacity: 0.85 }), 0, 0, 0, { cast: false });
// ---- ramen cups: 'old' = white cup with red band; 'immi' = black bowl with an orange band (fictional packaging, no logos) ----
export const CUPH = 0.11;
const mkCup = (kind) => { const g = new THREE.Group(); G.add(g);
  const old = kind === 'old', r1 = old ? 0.055 : 0.075, r0 = old ? 0.042 : 0.058, h = old ? CUPH : 0.09;
  const band = ctex('cupband' + kind, 256, 64, (c, w, hh) => { c.fillStyle = old ? '#ffffff' : '#1f2228'; c.fillRect(0, 0, w, hh); c.fillStyle = old ? '#e8483f' : '#f2833a'; c.fillRect(0, hh * 0.3, w, hh * 0.4); });
  add(g, new THREE.CylinderGeometry(r1, r0, h, 28, 1, true), mat('#ffffff', band, { side: THREE.DoubleSide }), 0, h / 2, 0);
  add(g, new THREE.CircleGeometry(r0, 24), mat(old ? '#ffffff' : '#1f2228'), 0, 0.002, 0, { rx: -Math.PI / 2 });
  add(g, new THREE.TorusGeometry(r1, 0.005, 6, 28), mat(old ? '#f2c14e' : '#f2833a'), 0, h, 0, { rx: Math.PI / 2 });
  const soup = add(g, new THREE.CircleGeometry(r1 * 0.97, 28), mat(old ? '#f0c463' : '#c9823f'), 0, h * 0.8, 0, { rx: -Math.PI / 2, cast: false });
  for (let i = 0; i < 6; i++) add(soup, new THREE.TorusGeometry(r1 * (0.25 + 0.1 * (i % 3)), 0.004, 5, 16, 4.5), mat(old ? '#f7dc8a' : '#e7b46a'), r1 * 0.18 * Math.cos(i * 2.1), r1 * 0.18 * Math.sin(i * 2.1), 0.003, { rz: i, cast: false });
  g.userData = { soup, h, r1, r0 }; return g; };
export const CUPS = { old: mkCup('old'), immi: mkCup('immi') };
const L = { dir: [-0.3, 0.9, 0.45], tgt: [0.5, 0, -1.4], lit: [0.5, 0.56, 0.84], shade: [0.22, 0.24, 0.42], lift: [0.025, 0.03, 0.06], bg: '#0d1220', sat: 0.9, tint: '#b4bfe2' };
export const SETS = { gallery: { group: G, light: L } };
let lastClock = '';
/** st.clock = [h, m]; st.kettle = { t, cupX }; st.cup = { kind, p:[x,y,z], level 0..1, filled 0..1 } or null; st.glow 0..1 (hero painting brightens) */
export function setWorld(st) {
  const ck = String(st.clock || [10, 0]); if (ck !== lastClock) { lastClock = ck; const [h, m] = st.clock || [10, 0]; clockMesh.material.map = P.clockFace(h, m); clockMesh.material.needsUpdate = true; }
  const kp = kettlePose(st.kettle ? st.kettle.t : 0, st.kettle ? st.kettle.cupX : 3.0);
  kettle.position.set(...kp.p); kettle.rotation.set(0, 0, kp.rz); kettle.visible = !globalThis.__hideK;
  stream.visible = false;
  for (const [k, c] of Object.entries(CUPS)) { const on = st.cup && st.cup.kind === k; c.visible = !!on; if (!on) continue;
    c.position.set(...st.cup.p); c.rotation.set(0, 0, st.cup.rz || 0);
    const u = c.userData, lv = st.cup.filled ?? 1; u.soup.visible = lv > 0.02; u.soup.position.y = u.h * (0.25 + 0.55 * lv * (st.cup.level ?? 1)); }
  if (st.kettle && kp.pour > 0.15 && st.cup) {
    const a = new THREE.Vector3(...kpt(kp, SPOUT)), b = new THREE.Vector3(st.cup.p[0], st.cup.p[1] + 0.06, st.cup.p[2]);
    const mid = a.clone().add(b).multiplyScalar(0.5), len = a.distanceTo(b);
    stream.visible = true; stream.position.copy(mid); stream.scale.set(1, len, 1); stream.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), a.clone().sub(b).normalize()); }
  const gl = st.glow || 0; canvases.bowl.material.color.setRGB(0.725 + 0.275 * gl, 0.737 + 0.263 * gl, 0.796 + 0.204 * gl);
}
