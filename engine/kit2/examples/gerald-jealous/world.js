// Gerald Is Jealous — day kitchen at x 0 with Gerald the kombucha jar on the counter, three cola cans, haul.
import * as THREE from 'three';
import { scene, mat, flat, add } from './engine.js';
import { makeHome } from './sets.js';
import { ctex } from './paint.js';
import { backOut, clamp01 } from './kit.js';
const day = makeHome(0, false);
export const JAR = [-2.45, 0.93, -2.95];
{ const g = new THREE.Group(); day.group.add(g); g.position.set(...JAR);
  add(g, new THREE.CylinderGeometry(0.14, 0.14, 0.3, 28), mat('#f0b860'), 0, 0.15, 0);
  add(g, new THREE.CylinderGeometry(0.15, 0.15, 0.02, 28), mat('#f6f3ec'), 0, 0.31, 0);
  add(g, new THREE.TorusGeometry(0.145, 0.008, 6, 28), mat('#e8483f'), 0, 0.295, 0, { rx: Math.PI / 2 }); }
const canTex = ctex('colacan', 256, 128, (q, w, h) => { q.fillStyle = '#d63a3a'; q.fillRect(0, 0, w, h); q.fillStyle = '#ffffff'; q.fillRect(0, h * 0.42, w, h * 0.18); q.strokeStyle = '#2a1630'; q.lineWidth = 6; q.strokeRect(0, 0, w, h); });
export const CANS = [[-1.72, -3.02], [-1.57, -2.98], [-1.42, -3.04]];
const cans = CANS.map(([x, z]) => { const g = new THREE.Group(); day.group.add(g); g.position.set(x, 0.93, z);
  add(g, new THREE.CylinderGeometry(0.034, 0.034, 0.12, 20), [flat('#ffffff', canTex), mat('#c9ccd2'), mat('#c9ccd2')], 0, 0.06, 0); return g; });
export const SETS = { day };
export function setWorld(st, f) {
  day.update(st);
  cans.forEach((c, i) => { const t0 = st.cans?.[i]; if (t0 === undefined || f < t0) { c.visible = false; return; } c.visible = true; const k = Math.max(0.01, backOut(clamp01((f - t0) / 7), 2.2)); c.scale.set(k, k, k); });
}
