// Snack Feud (Dec 26, bulking, game-show) — studio set (x 0), re-dressed from vegan-or-not.
// Back wall z -4.3 (6.5 m tall), curtains both sides, SURVEY BOARD centred at z -3.9: gold cabinet (x -1.3..1.3, y 2.1..4.36,
// front lip z -3.62), five flip panels (pivots z -3.7, rows 0.4 m apart, #1 top at y 4.05 → #5 at y 2.45; hidden = blue with the
// number), "100 GYM BROS SURVEYED" strip (y 4.43..4.69) and the bulb-lit SNACK FEUD sign on top (y 4.78..5.48).
// The whole board sits above head height so characters never overlap its text in any shot.
// Devon's contestant podium with buzzer at x -1.25, z -0.75 (top 0.86); host stands at x 0.95, z -1.05.
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import { ctex } from './paint.js';
export const TEXTPROPS = [];
const reg = (name, set, obj, opt = {}) => { TEXTPROPS.push({ name, set, obj, ...opt }); return obj; };
const G = new THREE.Group(); scene.add(G);
const cyl = (g, r0, r1, h, c, x, y, z, o = {}) => add(g, new THREE.CylinderGeometry(r0, r1, h, 28), typeof c === 'string' ? mat(c) : c, x, y + h / 2, z, o);
const SANS = (px) => `bold ${px}px "Arial Black", Arial, sans-serif`;
const fit = (g, txt, px, maxW) => { g.font = SANS(px); const w = g.measureText(txt).width; if (w > maxW) g.font = SANS(Math.floor(px * maxW / w)); };
// floor: dark blue grid + gold ring
box(G, mat('#ffffff', ctex('sfFloor', 512, 512, (g, w, h) => { g.fillStyle = '#28305f'; g.fillRect(0, 0, w, h); g.strokeStyle = '#323b72'; g.lineWidth = 6; for (let i = 0; i <= w; i += 64) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, h); g.stroke(); g.beginPath(); g.moveTo(0, i); g.lineTo(w, i); g.stroke(); } })), -9, -0.1, -6, 18, 0.1, 14, 2.5, { cast: false });
add(G, new THREE.TorusGeometry(1.1, 0.05, 6, 64), flat('#ffd84a'), -0.05, 0.03, -0.6, { rx: Math.PI / 2, cast: false });
// back wall + curtains + light columns
box(G, mat('#3a2a6b'), -9, 0, -4.5, 18, 6.8, 0.2, 0, { cast: false });
const curtain = mat('#ffffff', ctex('sfCurtain', 256, 256, (g, w, h) => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#b8274a' : '#d6375c'; g.fillRect(i * w / 8, 0, w / 8, h); } }));
for (const x of [-5.2, 2.4]) box(G, curtain, x, 0, -4.2, 2.8, 6.4, 0.15, 1.2, { cast: false });
for (const x of [-2.05, 1.85]) { box(G, mat('#2b2e36'), x, 0, -4.15, 0.2, 5.6, 0.2, 0, { cast: false }); for (let i = 0; i < 9; i++) add(G, new THREE.SphereGeometry(0.05, 10, 8), flat('#7fd3ff'), x + 0.1, 0.5 + i * 0.6, -3.93, { cast: false }); }
// ---------------- survey board ----------------
export const BOARD = new THREE.Group(); G.add(BOARD);
const BZ = -3.9;
box(BOARD, mat('#121a3a'), -1.3, 2.1, BZ - 0.05, 2.6, 2.26, 0.1, 0, { cast: false });                 // dark back panel (front z -3.85)
const gold = mat('#e0b23c');
box(BOARD, gold, -1.42, 1.98, BZ - 0.05, 0.12, 2.5, 0.36, 0); box(BOARD, gold, 1.3, 1.98, BZ - 0.05, 0.12, 2.5, 0.36, 0);   // side rails (front z -3.59)
box(BOARD, gold, -1.42, 1.98, BZ - 0.05, 2.84, 0.12, 0.36, 0); box(BOARD, gold, -1.42, 4.36, BZ - 0.05, 2.84, 0.12, 0.36, 0); // bottom / top rails
box(BOARD, mat('#2b2e36'), -0.15, 0, BZ - 0.02, 0.3, 1.98, 0.2, 0, { cast: false });                  // stand
// SNACK FEUD bulb sign on top + "100 GYM BROS SURVEYED" strip
export const SIGN_Y = 5.13;
box(BOARD, mat('#f2c14e'), -1.45, SIGN_Y - 0.37, BZ - 0.08, 2.9, 0.74, 0.1, 0, { cast: false });
reg('sign', 'studio', add(BOARD, new THREE.PlaneGeometry(2.62, 0.58), flat('#ffffff', ctex('sfSign', 1024, 228, (g, w, h) => { g.fillStyle = '#e8483f'; g.fillRect(0, 0, w, h); g.fillStyle = '#ffffff'; g.textAlign = 'center'; g.textBaseline = 'middle'; fit(g, 'SNACK FEUD', 170, w - 80); g.lineWidth = 14; g.strokeStyle = '#2a1630'; g.strokeText('SNACK FEUD', w / 2, h / 2 + 8); g.fillText('SNACK FEUD', w / 2, h / 2 + 8); g.lineWidth = 16; g.strokeRect(8, 8, w - 16, h - 16); })), 0, SIGN_Y, BZ + 0.05, { cast: false }));
export const BULBS = [];
for (let i = 0; i < 26; i++) { const t = i / 26, per = 2 * (2.9 + 0.74); let d = t * per, x, y;
  if (d < 2.9) { x = -1.45 + d; y = SIGN_Y + 0.37; } else if ((d -= 2.9) < 0.74) { x = 1.45; y = SIGN_Y + 0.37 - d; } else if ((d -= 0.74) < 2.9) { x = 1.45 - d; y = SIGN_Y - 0.37; } else { d -= 2.9; x = -1.45; y = SIGN_Y - 0.37 + d; }
  BULBS.push(add(BOARD, new THREE.SphereGeometry(0.05, 10, 8), flat('#fff3b0'), x, y, BZ + 0.06, { cast: false })); }
box(BOARD, mat('#2b2e36'), -1.2, 4.42, BZ - 0.06, 2.4, 0.3, 0.06, 0, { cast: false });
reg('surveyed', 'studio', add(BOARD, new THREE.PlaneGeometry(2.3, 0.24), flat('#ffffff', ctex('sfSub', 1024, 108, (g, w, h) => { g.fillStyle = '#ffd84a'; g.fillRect(0, 0, w, h); g.fillStyle = '#1f2b55'; g.textAlign = 'center'; g.textBaseline = 'middle'; fit(g, '100 GYM BROS SURVEYED', 64, w - 60); g.fillText('100 GYM BROS SURVEYED', w / 2, h / 2 + 4); })), 0, 4.57, BZ + 0.03, { cast: false }));
// flip panels
export const ANSWERS = { 1: ['DEVON', 41], 2: ['RICE CAKE', 23], 3: ['ONE ALMOND', 15], 4: ['EGG WHITE', 9], 5: ['CELERY', 6] };
const hidTex = (n) => ctex('sfHid' + n, 768, 120, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#3d7be0'); gr.addColorStop(1, '#1d4fb0'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.lineWidth = 8; g.strokeStyle = '#0d2a6b'; g.strokeRect(4, 4, w - 8, h - 8); g.fillStyle = '#0d2a6b'; g.beginPath(); g.ellipse(w / 2, h / 2, 58, 44, 0, 0, 7); g.fill(); g.lineWidth = 5; g.strokeStyle = '#ffffff'; g.stroke();
  g.fillStyle = '#ffffff'; g.font = SANS(64); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(n), w / 2, h / 2 + 4); });
const ansTex = (n) => ctex('sfAns' + n, 768, 120, (g, w, h) => { g.translate(w, h); g.rotate(Math.PI); // drawn upside-down: the back face comes round after a half turn about x
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#f4f7ff'); gr.addColorStop(1, '#cfdcff'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.lineWidth = 8; g.strokeStyle = '#1d4fb0'; g.strokeRect(4, 4, w - 8, h - 8);
  g.fillStyle = '#1d4fb0'; g.fillRect(w - 150, 8, 142, h - 16); g.fillStyle = '#ffffff'; g.font = SANS(66); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(ANSWERS[n][1]), w - 79, h / 2 + 4);
  g.fillStyle = '#0d2a6b'; g.textAlign = 'left'; fit(g, ANSWERS[n][0], 66, w - 220); g.fillText(ANSWERS[n][0], 34, h / 2 + 4); });
export const SLOTS = {};
for (let n = 1; n <= 5; n++) { const piv = new THREE.Group(); BOARD.add(piv); piv.position.set(0, 4.05 - (n - 1) * 0.4, -3.7);
  const side = mat('#0d2a6b');
  const m = add(piv, new THREE.BoxGeometry(2.3, 0.36, 0.03), [side, side, side, side, flat('#ffffff', hidTex(n)), flat('#ffffff', ansTex(n))], 0, 0, 0, { cast: false });
  SLOTS[n] = piv; reg('slot' + n, 'studio', m); }
// ---------------- Devon's contestant podium + buzzer ----------------
export const PODIUM = { x: -0.85, z: -0.25, top: 0.86 };
const plate = (name, col) => flat('#ffffff', ctex('sfPod' + name, 320, 300, (g, w, h) => { g.fillStyle = col; g.fillRect(0, 0, w, h); g.fillStyle = '#ffffff'; g.fillRect(16, 100, w - 32, 100); g.fillStyle = '#2a1630'; g.textAlign = 'center'; g.textBaseline = 'middle'; fit(g, name, 64, w - 60); g.fillText(name, w / 2, 152); g.strokeStyle = '#2a1630'; g.lineWidth = 12; g.strokeRect(6, 6, w - 12, h - 12); }));
const pc = '#2a9d8f';
add(G, new THREE.BoxGeometry(0.64, 0.86, 0.42), [mat(pc), mat(pc), mat('#ffd84a'), mat(pc), mat(pc), mat(pc)], PODIUM.x, 0.43, PODIUM.z);
add(G, new THREE.PlaneGeometry(0.56, 0.52), flat('#ffffff', ctex('sfPodBolt', 300, 280, (g, w, h) => { g.fillStyle = pc; g.fillRect(0, 0, w, h); g.fillStyle = '#ffffff'; g.beginPath(); g.arc(w / 2, h / 2, 100, 0, 7); g.fill(); g.lineWidth = 10; g.strokeStyle = '#2a1630'; g.stroke();
  g.fillStyle = '#ffd84a'; g.beginPath(); g.moveTo(170, 60); g.lineTo(110, 150); g.lineTo(150, 150); g.lineTo(125, 225); g.lineTo(195, 120); g.lineTo(155, 120); g.closePath(); g.fill(); g.lineWidth = 7; g.stroke(); g.lineWidth = 12; g.strokeRect(6, 6, w - 12, h - 12); })), PODIUM.x, 0.47, PODIUM.z + 0.214, { cast: false });
export const BUZZER = [PODIUM.x + 0.14, PODIUM.top, PODIUM.z - 0.15];
cyl(G, 0.075, 0.085, 0.04, '#2b2e36', BUZZER[0], PODIUM.top, BUZZER[2]);
export const BUZZ = add(G, new THREE.SphereGeometry(0.065, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), mat('#e8483f'), BUZZER[0], PODIUM.top + 0.04, BUZZER[2]);
BUZZ.scale.set(1.15, 0.45, 1.15);
// spotlight cans high on the side light columns (no truss crossing the board)
for (const [x, ry] of [[-1.95, -0.5], [1.95, 0.5]]) add(G, new THREE.CylinderGeometry(0.14, 0.18, 0.32, 16), mat('#2b2e36'), x, 5.9, -3.8, { rx: 0.6, rz: ry });
export const SETS = { studio: { group: G, light: { dir: [-0.35, 0.9, 0.55], tgt: [0, 0, -1.5], lit: [1.5, 1.4, 1.36], shade: [0.6, 0.55, 0.9], lift: [0.04, 0.03, 0.08], bg: '#1d1a3a', sat: 1.12, tint: '#ffffff' } } };
export function setWorld(st, f) {
  for (let n = 1; n <= 5; n++) SLOTS[n].rotation.x = Math.PI * Math.max(0, Math.min(1, (st.flip && st.flip[n]) || 0));
  BULBS.forEach((b, i) => b.material.color.set((Math.floor(f / 5) + i) % 3 === 0 ? '#ffb000' : '#fff3b0'));
  BUZZ.position.y = PODIUM.top + 0.04 - (st.press || 0) * 0.025; BUZZ.material.color.set(st.lit || st.press ? '#ffe45c' : '#e8483f');
}
