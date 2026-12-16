// Vegan or Not! — game-show studio (new set, x 0): glossy stage floor, back wall with a bulb-lit VEGAN OR NOT? sign,
// curtain panels, contestant podium with a buzzer (June, left), host podium (right), centre turntable pedestal showing the
// round's item (gummy bear bag / Caesar dressing / protein cookie) and, at the end, a tower of gummy-bear bags (the prize).
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import { ctex } from './paint.js';
import { panel } from './props.js';
const G = new THREE.Group(); scene.add(G);
const cyl = (g, r0, r1, h, c, x, y, z, o = {}) => add(g, new THREE.CylinderGeometry(r0, r1, h, 28), mat(c), x, y + h / 2, z, o);
const sign = (key, w, h, draw) => ctex(key, w, h, draw);
// floor: dark blue with a big pale ring under the pedestal (ring 3 cm proud)
box(G, mat('#ffffff', sign('stagefloor', 512, 512, (g, w, h) => { g.fillStyle = '#28305f'; g.fillRect(0, 0, w, h); g.strokeStyle = '#323b72'; g.lineWidth = 6; for (let i = 0; i <= w; i += 64) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, h); g.stroke(); g.beginPath(); g.moveTo(0, i); g.lineTo(w, i); g.stroke(); } })), -8, -0.1, -6, 16, 0.1, 12, 2.5, { cast: false });
add(G, new THREE.TorusGeometry(1.0, 0.05, 6, 64), flat('#ffd84a'), 0, 0.03, -1.8, { rx: Math.PI / 2, cast: false });
// back wall + curtains
box(G, mat('#3a2a6b'), -8, 0, -4.3, 16, 5, 0.2, 0, { cast: false });
const curtain = mat('#ffffff', sign('curtain', 256, 256, (g, w, h) => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#b8274a' : '#d6375c'; g.fillRect(i * w / 8, 0, w / 8, h); } }));
for (const x of [-4.6, 2.6]) box(G, curtain, x, 0, -4.0, 2.0, 4.2, 0.15, 1.2, { cast: false });
// title sign with bulbs (front face 5 cm in front of the back panel)
export const SIGN_Y = 2.75;
export const SIGN = new THREE.Group(); G.add(SIGN);
box(SIGN, mat('#f2c14e'), -2.15, SIGN_Y - 0.75, -4.08, 4.3, 1.5, 0.1, 0, { cast: false });
box(SIGN, flat('#ffffff', sign('vonsign', 1024, 360, (g, w, h) => { g.fillStyle = '#e8483f'; g.fillRect(0, 0, w, h); g.fillStyle = '#ffffff'; g.font = 'bold 150px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('VEGAN', w / 2, 120); g.fillStyle = '#ffd84a'; g.font = 'bold 120px sans-serif'; g.fillText('OR NOT?', w / 2, 260); g.strokeStyle = '#2a1630'; g.lineWidth = 18; g.strokeRect(9, 9, w - 18, h - 18); })), -1.95, SIGN_Y - 0.6, -3.97, 3.9, 1.2, 0.06, 0, { cast: false });
export const BULBS = [];
for (let i = 0; i < 22; i++) { const t = i / 22, per = 2 * (4.3 + 1.5); let d = t * per, x, y;
  if (d < 4.3) { x = -2.15 + d; y = SIGN_Y + 0.75; } else if ((d -= 4.3) < 1.5) { x = 2.15; y = SIGN_Y + 0.75 - d; } else if ((d -= 1.5) < 4.3) { x = 2.15 - d; y = SIGN_Y - 0.75; } else { d -= 4.3; x = -2.15; y = SIGN_Y - 0.75 + d; }
  BULBS.push(add(SIGN, new THREE.SphereGeometry(0.055, 10, 8), flat('#fff3b0'), x, y, -3.96, { cast: false })); }
// spotlight cans on the truss
box(G, mat('#2b2e36'), -5, 4.4, -2.5, 10, 0.1, 0.1, 0, { cast: false });
for (const x of [-3.5, -1.2, 1.2, 3.5]) { add(G, new THREE.CylinderGeometry(0.14, 0.18, 0.32, 16), mat('#2b2e36'), x, 4.2, -2.45, { rx: 0.5 }); }
// contestant podium (June, left): front panel with name; buzzer on top
export const PODIUM = { x: -0.85, z: -1.0, top: 0.82 };
const podT = (name, col) => flat('#ffffff', sign('pod' + name, 256, 320, (g, w, h) => { g.fillStyle = col; g.fillRect(0, 0, w, h); g.fillStyle = '#ffffff'; g.fillRect(16, 110, w - 32, 100); g.fillStyle = '#2a1630'; g.font = 'bold 68px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(name, w / 2, 162); g.strokeStyle = '#2a1630'; g.lineWidth = 12; g.strokeRect(6, 6, w - 12, h - 12); }));
add(G, new THREE.BoxGeometry(0.62, 0.82, 0.42), [mat('#2a9d8f'), mat('#2a9d8f'), mat('#ffd84a'), mat('#2a9d8f'), podT('JUNE', '#2a9d8f'), mat('#2a9d8f')], PODIUM.x, 0.41, PODIUM.z);
export const BUZZER = [PODIUM.x + 0.15, PODIUM.top, PODIUM.z - 0.17]; // at the back edge of the podium top, right in front of June
cyl(G, 0.07, 0.08, 0.04, '#2b2e36', BUZZER[0], PODIUM.top, BUZZER[2]);
export const BUZZ = add(G, new THREE.SphereGeometry(0.06, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), mat('#e8483f'), BUZZER[0], PODIUM.top + 0.04, BUZZER[2]);
BUZZ.scale.set(1.15, 0.45, 1.15); // a flat arcade-style button the palm can sit on
// host podium (right)
add(G, new THREE.BoxGeometry(0.56, 0.85, 0.38), [mat('#b8467a'), mat('#b8467a'), mat('#ffd84a'), mat('#b8467a'), podT('HOST', '#b8467a'), mat('#b8467a')], 0.95, 0.425, -1.15);
// centre pedestal + turntable (top 1.0)
export const PED = [0.05, 0.9, -1.9];
cyl(G, 0.3, 0.36, 0.85, '#f4f1ea', PED[0], 0, PED[2]); cyl(G, 0.38, 0.38, 0.05, '#ffd84a', PED[0], 0.85, PED[2]);
export const TT = new THREE.Group(); G.add(TT); TT.position.set(PED[0], PED[1], PED[2]);
// items
const gummyBag = (s = 1) => { const g = new THREE.Group(); const front = flat('#ffffff', panel('gummyv', '#f06ea9', '#ffd24a', '#ffffff', 'GUMMY', '#e8483f'));
  add(g, new THREE.BoxGeometry(0.3 * s, 0.4 * s, 0.09 * s), [mat('#f06ea9'), mat('#f06ea9'), mat('#ffd24a'), mat('#f06ea9'), front, front], 0, 0.2 * s, 0);
  add(g, new THREE.BoxGeometry(0.3 * s, 0.03 * s, 0.04 * s), mat('#ffd24a'), 0, 0.41 * s, 0); return g; };
export const ITEMS = {};
ITEMS.gummy = gummyBag(); TT.add(ITEMS.gummy);
{ const g = new THREE.Group(); TT.add(g); ITEMS.caesar = g;
  const lab = flat('#ffffff', sign('caesarlab', 256, 256, (q, w, h) => { q.fillStyle = '#f7f1dc'; q.fillRect(0, 0, w, h); q.fillStyle = '#3f8f4f'; q.fillRect(0, 70, w, 110); q.fillStyle = '#ffffff'; q.font = 'bold 60px sans-serif'; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillText('CAESAR', w / 2, 125); }));
  add(g, new THREE.CylinderGeometry(0.085, 0.085, 0.32, 24), mat('#f7f1dc'), 0, 0.16, 0);
  add(g, new THREE.PlaneGeometry(0.15, 0.15), lab, 0, 0.17, 0.088, { cast: false, recv: false });
  add(g, new THREE.CylinderGeometry(0.045, 0.085, 0.08, 24), mat('#f7f1dc'), 0, 0.36, 0); add(g, new THREE.CylinderGeometry(0.04, 0.04, 0.07, 16), mat('#2a9d8f'), 0, 0.43, 0); }
{ const g = new THREE.Group(); TT.add(g); ITEMS.cookie = g;
  const front = flat('#ffffff', sign('pcookie', 384, 384, (q, w, h) => { q.fillStyle = '#ffffff'; q.fillRect(0, 0, w, h); q.fillStyle = '#4f8fd6'; q.fillRect(0, 0, w, 110); q.fillStyle = '#ffffff'; q.font = 'bold 64px sans-serif'; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillText('PROTEIN', w / 2, 58);
    q.fillStyle = '#c98a4a'; q.beginPath(); q.arc(w / 2, 238, 100, 0, 7); q.fill(); q.fillStyle = '#f06ea9'; for (let i = 0; i < 9; i++) q.fillRect(w / 2 - 70 + (i * 37) % 140, 180 + (i * 53) % 110, 16, 9); q.fillStyle = '#56a85e'; q.fillRect(0, h - 44, w, 44); q.fillStyle = '#ffffff'; q.font = 'bold 34px sans-serif'; q.fillText('COOKIE', w / 2, h - 21); q.strokeStyle = '#2a1630'; q.lineWidth = 14; q.strokeRect(7, 7, w - 14, h - 14); }));
  add(g, new THREE.BoxGeometry(0.34, 0.34, 0.06), [mat('#ffffff'), mat('#ffffff'), mat('#4f8fd6'), mat('#56a85e'), front, front], 0, 0.19, 0); }
// prize: tower of gummy-bear bags (rises out of the pedestal area)
export const PRIZE = new THREE.Group(); G.add(PRIZE);
for (let r = 0; r < 4; r++) for (let i = 0; i < 4 - r; i++) { const b = gummyBag(0.58); PRIZE.add(b); b.position.set(-0.285 + i * 0.19 + r * 0.095, r * 0.245, 0); b.rotation.y = 0.08 * Math.sin(i * 3 + r); } // 4-wide base (0.74 m) fits on the 0.76 m pedestal top
PRIZE.position.set(PED[0], 0.9, PED[2] - 0.05);
export const SETS = { studio: { group: G, light: { dir: [-0.35, 0.9, 0.55], tgt: [0, 0, -1.5], lit: [1.5, 1.4, 1.36], shade: [0.6, 0.55, 0.9], lift: [0.04, 0.03, 0.08], bg: '#1d1a3a', sat: 1.12, tint: '#ffffff' } } };
export function setWorld(st, f) {
  for (const k in ITEMS) ITEMS[k].visible = st.item === k;
  TT.rotation.y = st.spin ? 0.35 * Math.sin(f * 0.05) : 0;
  SIGN.visible = st.sign !== false;
  PRIZE.visible = st.prize > 0; PRIZE.scale.set(1, Math.max(0.01, st.prize || 0), 1);
  BULBS.forEach((b, i) => b.material.color.set((Math.floor(f / 6) + i) % 2 ? '#fff3b0' : '#ffb000'));
  BUZZ.position.y = PODIUM.top + 0.04 - (st.press || 0) * 0.025; BUZZ.material.color.set(st.lit || st.press ? '#ffe45c' : '#e8483f'); // lights up bright when pressed
}
