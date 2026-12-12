// The Case of the Soy Sauce — Sam's apartment at night (home set, x 0), noir grade. Sushi night on the dining table:
// suspects 1–3 (rice bowl, salmon nigiri board, seaweed maki plate) in front of a lineup board, the soy sauce bottle
// (contains wheat) and later a gluten-free tamari bottle that Sam carries in and sets down.
import * as THREE from 'three';
import { mat, flat, add, box } from './engine.js';
import { makeHome } from './sets.js';
import { ctex } from './paint.js';

const home = makeHome(0, true), G = home.group, T = 0.77, INK = '#2a1630';
export const SUS = [[-0.45, 0.16], [0.0, 0.16], [0.45, 0.16]]; // rice, salmon, seaweed (x, z)
export const SOY = [0.7, 0.3];
// --- suspect 1: rice bowl
const s1 = new THREE.Group(); G.add(s1);
add(s1, new THREE.SphereGeometry(0.1, 24, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), mat('#2f3f6b'), SUS[0][0], T + 0.1, SUS[0][1], { rx: 0 });
add(s1, new THREE.CylinderGeometry(0.04, 0.05, 0.02, 20), mat('#2f3f6b'), SUS[0][0], T + 0.01, SUS[0][1]);
add(s1, new THREE.SphereGeometry(0.095, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), mat('#fbf7ee'), SUS[0][0], T + 0.095, SUS[0][1]).scale.y = 0.55;
// --- suspect 2: salmon nigiri on a wooden board
const s2 = new THREE.Group(); G.add(s2);
box(s2, mat('#b88452'), SUS[1][0] - 0.16, T, SUS[1][1] - 0.07, 0.32, 0.03, 0.14);
for (const k of [-0.09, 0, 0.09]) {
  add(s2, new THREE.BoxGeometry(0.062, 0.034, 0.042), mat('#fbf7ee'), SUS[1][0] + k, T + 0.047, SUS[1][1]);
  add(s2, new THREE.BoxGeometry(0.074, 0.018, 0.05), mat('#f28a5a'), SUS[1][0] + k, T + 0.073, SUS[1][1]);
  for (const d of [-0.018, 0.0, 0.018]) add(s2, new THREE.BoxGeometry(0.006, 0.019, 0.052), mat('#ffd2b8'), SUS[1][0] + k + d, T + 0.0735, SUS[1][1], { rz: 0.35 });
}
// --- suspect 3: seaweed maki on a plate
const s3 = new THREE.Group(); G.add(s3);
add(s3, new THREE.CylinderGeometry(0.13, 0.11, 0.02, 28), mat('#ffffff'), SUS[2][0], T + 0.01, SUS[2][1]);
for (const [dx, dz] of [[-0.06, -0.03], [0.05, -0.04], [0.0, 0.05], [-0.07, 0.06], [0.07, 0.05]]) {
  add(s3, new THREE.CylinderGeometry(0.034, 0.034, 0.04, 20), mat('#24402c'), SUS[2][0] + dx, T + 0.04, SUS[2][1] + dz);
  add(s3, new THREE.CylinderGeometry(0.026, 0.026, 0.042, 20), mat('#fbf7ee'), SUS[2][0] + dx, T + 0.041, SUS[2][1] + dz);
  add(s3, new THREE.CylinderGeometry(0.009, 0.009, 0.044, 10), mat('#f28a5a'), SUS[2][0] + dx, T + 0.042, SUS[2][1] + dz);
}
// --- numbered tent cards in front of each suspect (free-standing, nothing coplanar)
const num = (n) => ctex('num' + n, 128, 96, (g, w, h) => { g.fillStyle = '#f4f1ea'; g.fillRect(0, 0, w, h); g.fillStyle = INK; g.font = 'bold 72px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(n), w / 2, h / 2 + 4); });
const tents = new THREE.Group(); G.add(tents);
SUS.forEach(([x, z], i) => add(tents, new THREE.BoxGeometry(0.07, 0.05, 0.012), [mat('#f4f1ea'), mat('#f4f1ea'), mat('#f4f1ea'), mat('#f4f1ea'), flat('#ffffff', num(i + 1)), mat('#f4f1ea')], x + 0.15, T + 0.026, z + 0.12, { rx: -0.25, ry: -0.3 }));
// --- lineup board standing on the back of the table (only in lineup shots)
const lineTex = ctex('lineup', 512, 192, (g, w, h) => { g.fillStyle = '#3a3f4f'; g.fillRect(0, 0, w, h); g.strokeStyle = '#c9ccd6'; g.fillStyle = '#c9ccd6'; g.font = 'bold 20px sans-serif';
  for (let i = 0; i < 6; i++) { const y = h - 18 - i * 30; g.lineWidth = i % 2 ? 2 : 4; g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); g.fillText(`${2 + i}"`, 8, y - 6); } });
const board = add(G, new THREE.BoxGeometry(1.55, 0.58, 0.03), [mat('#2b2e36'), mat('#2b2e36'), mat('#2b2e36'), mat('#2b2e36'), flat('#ffffff', lineTex), mat('#2b2e36')], 0, T + 0.29, -0.4);
// --- bottles: soy sauce (dark, red cap) and tamari (dark, green cap)
const bottleTex = (key, word, band) => ctex('bt' + key, 256, 256, (g, w, h) => { g.fillStyle = '#2a1810'; g.fillRect(0, 0, w, h); g.fillStyle = '#f4f1ea'; g.fillRect(w * 0.34, h * 0.25, w * 0.32, h * 0.5);
  g.fillStyle = band; g.fillRect(w * 0.34, h * 0.25, w * 0.32, h * 0.12); g.fillStyle = INK; g.textAlign = 'center'; g.textBaseline = 'middle';
  let fs = 34; g.font = `bold ${fs}px sans-serif`; while (g.measureText(word).width > w * 0.26 && fs > 12) { fs -= 1; g.font = `bold ${fs}px sans-serif`; } g.fillText(word, w / 2, h * 0.55); });
function bottle(key, word, cap) {
  const b = new THREE.Group();
  add(b, new THREE.CylinderGeometry(0.045, 0.05, 0.17, 24), mat('#ffffff', bottleTex(key, word, cap)), 0, 0.085, 0, { ry: Math.PI });
  add(b, new THREE.CylinderGeometry(0.018, 0.045, 0.06, 20), mat('#2a1810'), 0, 0.2, 0);
  add(b, new THREE.CylinderGeometry(0.02, 0.02, 0.035, 16), mat(cap), 0, 0.245, 0);
  return b;
}
export const soy = bottle('soy', 'SOY', '#d63a3a'); soy.position.set(SOY[0], T, SOY[1]); G.add(soy);
export const tamari = bottle('tam', 'TAMARI', '#3f8f4f'); G.add(tamari);
const dish = add(G, new THREE.CylinderGeometry(0.05, 0.04, 0.015, 20), mat('#ffffff'), 0.25, T + 0.008, 0.36);
export const SETS = { home };
export function setWorld(st) {
  board.visible = !!st.board;
  tents.visible = !!st.board && st.tents !== false;
  const t = st.tamari; tamari.visible = !!t; if (t) { tamari.position.set(t[0], t[1], t[2]); tamari.rotation.y = t[3] || 0; }
  const sp = st.soyPos || [SOY[0], T, SOY[1]]; soy.position.set(sp[0], sp[1], sp[2]); soy.visible = st.soy !== false;
}
