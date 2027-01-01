// Fuel for Act Two (Jan 2, cutting, Type B) — BACKSTAGE at a community theater's Saturday show (adapted from examples/spelling-bee's
// community-center stage: same boards, curtain painter and dressing, now the stage-left wings seen from backstage).
// Camera looks −z, screen right = +x. Black-brick back wall (face z −2.6) with the lit INTERMISSION box sign (x −0.35, y 2.2; 4 cm proud)
// and a wall clock (x 0.6, y 2.2). Stage manager's calling desk x −0.6..0.4, z −1.2..−0.8, top 1.0 (standing height): open script binder,
// blue gooseneck lamp, cue-light box, the king-size PB cup pack / the Quest box. Harper stands behind it at z −1.5.
// Black wing legs at x 1.15 (z −0.5) and 1.95 (z −1.9); beyond x > 1.3 the lit stage: warm boards, spotlight pool, a painted parlour flat.
// Prop table stage-left (x −2.3..−1.3) with gaffer-tape outlines, ghost light far left. Movable things are posed from st (story.js).
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import { ctex } from './paint.js';

export const TEXTPROPS = [];
const reg = (name, set, obj, opt = {}) => { TEXTPROPS.push({ name, set, obj, ...opt }); return obj; };
const INK = '#2a1630';
const G = new THREE.Group(); scene.add(G);
const cyl = (g, r0, r1, h, c, x, y, z, o = {}, seg = 24) => add(g, new THREE.CylinderGeometry(r0, r1, h, seg), typeof c === 'string' ? mat(c) : c, x, y + h / 2, z, o);
const sph = (g, r, c, x, y, z, o = {}) => add(g, new THREE.SphereGeometry(r, 16, 12), typeof c === 'string' ? mat(c) : c, x, y, z, o);

// ---- floors: dark backstage boards; warm lit stage boards beyond the wing ----
const boards = (key, base, line) => ctex(key, 512, 512, (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? 'rgba(0,0,0,0.10)' : 'rgba(255,230,190,0.05)'; g.fillRect(0, i * 64, w, 64); g.fillStyle = line; g.fillRect(0, i * 64, w, 3); } }, [6, 6]);
add(G, new THREE.PlaneGeometry(8, 10), mat('#ffffff', boards('bsFloor', '#5a4636', 'rgba(20,12,8,0.6)')), -2.7, 0, 0.5, { rx: -Math.PI / 2, cast: false });
add(G, new THREE.PlaneGeometry(6.6, 4), flat('#ffffff', boards('bsStage', '#c98a4a', 'rgba(90,50,20,0.45)')), 4.0, 0.002, -2.9, { rx: -Math.PI / 2, cast: false, recv: false });
add(G, new THREE.CircleGeometry(0.9, 40), new THREE.MeshBasicMaterial({ color: '#fff2c4', transparent: true, opacity: 0.55, depthWrite: false }), 1.2, 0.006, -1.95, { rx: -Math.PI / 2, cast: false, recv: false });
// ---- back wall: black painted brick ----
const brick = ctex('bsBrick', 512, 256, (g, w, h) => { g.fillStyle = '#26232c'; g.fillRect(0, 0, w, h);
  for (let r = 0; r < 8; r++) for (let c = 0; c < 9; c++) { const x = c * 64 - (r % 2) * 32, y = r * 32; g.fillStyle = (r * 7 + c * 3) % 5 ? '#2c2933' : '#312d38'; g.fillRect(x + 2, y + 2, 60, 28); } }, [3, 2]);
box(G, mat('#ffffff', brick), -5, 0, -2.8, 6.4, 4.2, 0.2, 0, { cast: false });
box(G, mat('#ffffff', brick), -5.2, 0, -2.8, 0.2, 4.2, 6, 0, { cast: false });
// ---- INTERMISSION box sign (two faces: off = dark red text; on = glowing red panel, white text) ----
const signTex = (key, on) => ctex(key, 640, 180, (g, w, h) => { g.fillStyle = on ? '#e5322f' : '#2a1416'; g.fillRect(0, 0, w, h); g.strokeStyle = '#111016'; g.lineWidth = 14; g.strokeRect(7, 7, w - 14, h - 14);
  g.fillStyle = on ? '#fff6e6' : '#6a2a2c'; g.font = 'bold 84px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('INTERMISSION', w / 2, h / 2 + 4); });
const SIGN_OFF = signTex('bsSignOff', false), SIGN_ON = signTex('bsSignOn', true);
const signFace = flat('#ffffff', SIGN_OFF);
export const SIGN = reg('INTERMISSION sign', 'back', add(G, new THREE.BoxGeometry(0.7, 0.2, 0.06), [mat('#111016'), mat('#111016'), mat('#111016'), mat('#111016'), signFace, mat('#111016')], 0.25, 2.25, -2.56, { cast: false }));
// ---- wall clock (no digits: tick marks), hands move ----
const clockT = ctex('bsClock', 256, 256, (g, w, h) => { g.fillStyle = '#f4f1ea'; g.beginPath(); g.arc(128, 128, 120, 0, 7); g.fill(); g.strokeStyle = '#111016'; g.lineWidth = 12; g.stroke();
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; g.lineWidth = i % 3 ? 5 : 10; g.beginPath(); g.moveTo(128 + Math.sin(a) * 92, 128 - Math.cos(a) * 92); g.lineTo(128 + Math.sin(a) * 108, 128 - Math.cos(a) * 108); g.stroke(); } });
add(G, new THREE.CylinderGeometry(0.2, 0.2, 0.04, 32), [mat('#111016'), flat('#ffffff', clockT), mat('#111016')], -0.5, 2.25, -2.57, { rx: Math.PI / 2, cast: false });
const hand = (len, w) => { const gp = new THREE.Group(); gp.position.set(-0.5, 2.25, -2.53); G.add(gp); add(gp, new THREE.BoxGeometry(w, len, 0.008), mat('#111016'), 0, len / 2 - 0.02, 0, { cast: false }); return gp; };
export const HOUR = hand(0.11, 0.022), MIN = hand(0.16, 0.014);
// ---- stage manager's calling desk (top 1.0) ----
export const DESK = { x0: -0.6, x1: 0.4, z0: -1.2, z1: -0.8, top: 0.94 };
const dk = mat('#2b2a31');
box(G, dk, DESK.x0, DESK.top - 0.04, DESK.z0, DESK.x1 - DESK.x0, 0.04, DESK.z1 - DESK.z0);
box(G, dk, DESK.x0, 0.0, DESK.z1 - 0.03, DESK.x1 - DESK.x0, DESK.top - 0.04, 0.03);             // front modesty panel
for (const x of [DESK.x0, DESK.x1 - 0.03]) box(G, dk, x, 0, DESK.z0, 0.03, DESK.top - 0.04, DESK.z1 - DESK.z0);
// open script binder (white pages, coloured tabs, no text), slight tilt
const binder = new THREE.Group(); binder.position.set(-0.18, DESK.top, -1.02); binder.rotation.set(-0.12, 0.05, 0); G.add(binder);
box(binder, mat('#1f2f5a'), -0.24, 0, -0.15, 0.48, 0.02, 0.3);
const pageT = ctex('bsPage', 256, 160, (g, w, h) => { g.fillStyle = '#fbf8f0'; g.fillRect(0, 0, w, h); g.fillStyle = '#c9c4b8'; for (let y = 18; y < h - 10; y += 14) g.fillRect(14, y, w - 28 - (y * 7) % 60, 4);
  g.fillStyle = '#e8483f'; g.fillRect(14, 60, 60, 5); });
for (const sd of [-1, 1]) add(binder, new THREE.BoxGeometry(0.22, 0.012, 0.28), [mat('#fbf8f0'), mat('#fbf8f0'), flat('#ffffff', pageT), mat('#fbf8f0'), mat('#fbf8f0'), mat('#fbf8f0')], sd * 0.115, 0.026, 0);
for (let i = 0; i < 4; i++) box(binder, mat(['#e8483f', '#f2c14e', '#56a85e', '#4f8fd6'][i]), 0.23, 0.02, -0.13 + i * 0.07, 0.03, 0.012, 0.05);
// gooseneck lamp (blue gel), far left of the desk
cyl(G, 0.06, 0.07, 0.02, '#1b1b22', -0.52, DESK.top, -1.1);
add(G, new THREE.CylinderGeometry(0.008, 0.008, 0.3, 8), mat('#1b1b22'), -0.5, DESK.top + 0.15, -1.08, { rz: -0.35 });
add(G, new THREE.ConeGeometry(0.045, 0.07, 14, 1, true), mat('#1b1b22', null, { side: THREE.DoubleSide }), -0.44, DESK.top + 0.29, -1.06, { rz: 2.3 });
add(G, new THREE.CircleGeometry(0.16, 28), new THREE.MeshBasicMaterial({ color: '#7fb2ff', transparent: true, opacity: 0.2, depthWrite: false }), -0.2, DESK.top + 0.05, -1.02, { rx: -Math.PI / 2, cast: false, recv: false });
// cue-light box (green / red bulbs)
box(G, mat('#3b3f48'), 0.22, DESK.top, -1.17, 0.14, 0.07, 0.08);
export const CUE_G = sph(G, 0.018, flat('#3f8f4f'), 0.26, DESK.top + 0.085, -1.13), CUE_R = sph(G, 0.018, flat('#7a2a2a'), 0.32, DESK.top + 0.085, -1.13);
// ---- king-size PB cup pack (orange, 4 cups; cups taken one by one) + protein PB cup box (white, brown band) ----
const packT = ctex('bsPack', 512, 256, (g, w, h) => { g.fillStyle = '#f2862b'; g.fillRect(0, 0, w, h); g.fillStyle = '#7a3a1e'; g.fillRect(0, 96, w, 84);
  g.fillStyle = '#ffd24a'; g.font = 'bold 56px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('KING SIZE', w / 2, 50); g.fillStyle = '#ffffff'; g.font = 'bold 42px sans-serif'; g.fillText('PEANUT BUTTER CUPS', w / 2, 138);
  g.strokeStyle = INK; g.lineWidth = 10; g.strokeRect(5, 5, w - 10, h - 10); });
const cup3 = (gp, x, z, q) => { const c = new THREE.Group(); c.position.set(x, 0.006, z); gp.add(c);
  add(c, new THREE.CylinderGeometry(0.034, 0.027, 0.018, 16), mat(q ? '#4a2a18' : '#7a4a2f'), 0, 0.009, 0); add(c, new THREE.CylinderGeometry(0.034, 0.034, 0.006, 16), mat(q ? '#5e3620' : '#8e5834'), 0, 0.021, 0); return c; };
export const PACK = new THREE.Group(); G.add(PACK);
box(PACK, mat('#f2862b'), -0.16, 0, -0.045, 0.32, 0.006, 0.09);                                   // open wrapper tray
const packFace = add(PACK, new THREE.BoxGeometry(0.32, 0.12, 0.006), [mat('#f2862b'), mat('#f2862b'), mat('#f2862b'), mat('#f2862b'), flat('#ffffff', packT), mat('#f2862b')], 0, 0.058, -0.06, { rx: -0.3 });   // torn-open wrapper flap standing up behind the cups
reg('PB cup pack', 'back', packFace, { noCover: true });
export const PCUPS = [-0.11, -0.037, 0.037, 0.11].map((x) => cup3(PACK, x, 0, false));
PACK.position.set(0.14, DESK.top, -0.9);
export const QBOX = new THREE.Group(); G.add(QBOX);
const qT = ctex('bsQuest', 512, 256, (g, w, h) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); g.fillStyle = '#5a3420'; g.fillRect(0, 92, w, 86);
  g.fillStyle = '#2a1630'; g.font = 'bold 52px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('PROTEIN', w / 2, 50); g.fillStyle = '#ffffff'; g.font = 'bold 42px sans-serif'; g.fillText('PEANUT BUTTER CUPS', w / 2, 136); g.strokeStyle = INK; g.lineWidth = 10; g.strokeRect(5, 5, w - 10, h - 10); });
const qFace = add(QBOX, new THREE.BoxGeometry(0.3, 0.15, 0.05), [mat('#ffffff'), mat('#ffffff'), mat('#f4ecd8'), mat('#ffffff'), flat('#ffffff', qT), mat('#ffffff')], 0, 0.075, -0.05, { cast: false });
reg('protein PB cup box', 'back', qFace, { noCover: true });
export const QCUPS = [-0.045, 0.045].map((x) => cup3(QBOX, x, 0.035, true));
QBOX.position.set(0.14, DESK.top, -0.9);
// ---- wing curtains (black velour legs) ----
const velour = ctex('bsVel', 256, 256, (g, w, h) => { for (let x = 0; x < w; x++) { const k = 0.5 + 0.5 * Math.sin(x / w * Math.PI * 2 * 4); g.fillStyle = `rgb(${Math.round(22 + 18 * k)},${Math.round(20 + 16 * k)},${Math.round(28 + 20 * k)})`; g.fillRect(x, 0, 1, h); } });
box(G, mat('#ffffff', velour), 2.05, 0, -0.2, 0.5, 4.2, 0.1, 0, { cast: false });
box(G, mat('#ffffff', velour), 1.3, 0, -2.5, 0.5, 4.2, 0.1, 0, { cast: false });
box(G, mat('#ffffff', velour), 1.1, 3.3, -3.0, 5, 0.9, 0.1, 0, { cast: false });                   // border overhead
// ---- the lit stage beyond: painted parlour flat + a chair + a standing lamp ----
const flatT = ctex('bsFlat', 512, 256, (g, w, h) => { g.fillStyle = '#d9b48a'; g.fillRect(0, 0, w, h); g.fillStyle = '#b88a5e'; for (let x = 0; x < w; x += 40) g.fillRect(x, 0, 14, h);
  g.fillStyle = '#5a7fb0'; g.fillRect(300, 50, 130, 110); g.strokeStyle = '#ffffff'; g.lineWidth = 12; g.strokeRect(300, 50, 130, 110); g.beginPath(); g.moveTo(365, 50); g.lineTo(365, 160); g.moveTo(300, 105); g.lineTo(430, 105); g.stroke();
  g.fillStyle = '#7a4a2f'; g.fillRect(0, h - 40, w, 40); });
add(G, new THREE.PlaneGeometry(4, 2.4), flat('#ffffff', flatT), 4.0, 1.2, -2.75, { cast: false, recv: false });
box(G, mat('#8a2a3a'), 3.1, 0.42, -2.1, 0.45, 0.08, 0.45); box(G, mat('#8a2a3a'), 3.1, 0.5, -2.1, 0.45, 0.5, 0.08);
for (const [dx, dz] of [[0.02, 0.02], [0.4, 0.02], [0.02, 0.4], [0.4, 0.4]]) box(G, mat('#4a2a18'), 3.1 + dx, 0, -2.1 + dz, 0.03, 0.42, 0.03);
cyl(G, 0.012, 0.012, 1.5, '#3b2a24', 3.9, 0, -2.2); add(G, new THREE.CylinderGeometry(0.1, 0.18, 0.2, 16, 1, true), mat('#f2d28a', null, { side: THREE.DoubleSide }), 3.9, 1.55, -2.2);
// ---- prop table (stage left) with gaffer-tape outlines ----
const tapeT = ctex('bsTape', 512, 256, (g, w, h) => { g.fillStyle = '#1d1c22'; g.fillRect(0, 0, w, h); g.strokeStyle = '#e8e4da'; g.lineWidth = 6;
  g.strokeRect(30, 40, 120, 80); g.beginPath(); g.arc(250, 90, 50, 0, 7); g.stroke(); g.strokeRect(340, 60, 140, 40); g.strokeRect(60, 160, 180, 50); g.beginPath(); g.arc(380, 190, 34, 0, 7); g.stroke(); });
box(G, mat('#ffffff', tapeT), -2.3, 0.76, -1.35, 1.0, 0.04, 0.55);
for (const [x, z] of [[-2.27, -1.32], [-1.33, -1.32], [-2.27, -0.83], [-1.33, -0.83]]) box(G, mat('#111016'), x, 0, z, 0.03, 0.76, 0.03);
sph(G, 0.08, '#e0559a', -1.55, 0.88, -1.0); cyl(G, 0.03, 0.03, 0.03, '#e0559a', -1.55, 0.95, -1.0); add(G, new THREE.CylinderGeometry(0.012, 0.018, 0.12, 8), mat('#e0559a'), -1.45, 0.9, -1.0, { rz: -1.0 });
add(G, new THREE.BoxGeometry(0.5, 0.02, 0.04), mat('#c9ccd4'), -2.0, 0.81, -1.2, { ry: 0.2 }); add(G, new THREE.BoxGeometry(0.04, 0.03, 0.14), mat('#e9b949'), -1.78, 0.815, -1.16, { ry: 0.2 });
add(G, new THREE.CylinderGeometry(0.08, 0.08, 0.07, 10, 1, true), mat('#e9b949', null, { side: THREE.DoubleSide }), -2.05, 0.835, -0.95);
// ghost light (caged bulb on a pole) and fly-rail ropes, far left
cyl(G, 0.18, 0.2, 0.05, '#1b1b22', -3.2, 0, -1.9); cyl(G, 0.015, 0.015, 1.7, '#5a5f6a', -3.2, 0.05, -1.9);
sph(G, 0.07, flat('#fff3b0'), -3.2, 1.85, -1.9); for (let i = 0; i < 4; i++) add(G, new THREE.TorusGeometry(0.09, 0.006, 6, 18), mat('#5a5f6a'), -3.2, 1.85, -1.9, { ry: i * Math.PI / 4 });
add(G, new THREE.CylinderGeometry(0.02, 0.02, 2.4, 8), mat('#8a8f9a'), -4.0, 0.9, -2.2, { rz: Math.PI / 2 });
for (let i = 0; i < 6; i++) cyl(G, 0.012, 0.012, 3.4, '#d9c8a0', -4.9 + i * 0.16, 0.9, -2.18);

export const SETS = { back: { group: G, light: { dir: [0.35, 0.85, 0.55], tgt: [0, 0, -1.2], lit: [1.32, 1.18, 1.02], shade: [0.5, 0.45, 0.6], lift: [0.05, 0.035, 0.05], bg: '#141218', sat: 1.06, tint: '#fff0dc' } } };
export function setWorld(st) {
  const on = st.inter || 0;
  signFace.map = on > 0.5 ? SIGN_ON : SIGN_OFF; signFace.needsUpdate = true;
  const m = st.clock ?? 52; MIN.rotation.z = -m / 60 * Math.PI * 2; HOUR.rotation.z = -((7 + m / 60) / 12) * Math.PI * 2;   // minutes past 7:00
  CUE_G.material.color.set(st.cue ? '#5fe07a' : '#3f8f4f');
  PACK.visible = st.pack !== false; PCUPS.forEach((c, i) => { c.visible = i >= (st.cupsTaken || 0); });
  QBOX.visible = !!st.qbox; QCUPS.forEach((c, i) => { c.visible = i >= (st.qTaken || 0); });
}
