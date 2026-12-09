// Dana vs. the Toaster — night kitchen at x 0: toaster on the counter (waffles pop up), Eggo-style box, Kodiak-style box.
import * as THREE from 'three';
import { mat, flat, add, box } from './engine.js';
import { makeHome } from './sets.js';
import { panel } from './props.js';
import { ctex } from './paint.js';
const night = makeHome(0, true);
const G = night.group;
export const TOASTER = [-1.55, 0.93, -3.05];
const toaster = new THREE.Group(); G.add(toaster); toaster.position.set(...TOASTER);
box(toaster, mat('#c9ccd2'), -0.16, 0.0, -0.09, 0.32, 0.19, 0.18);
box(toaster, mat('#e8483f'), -0.165, 0.0, 0.07, 0.33, 0.05, 0.03);
for (const dz of [-0.035, 0.035]) box(toaster, mat('#2b2e36'), -0.11, 0.185, dz - 0.012, 0.22, 0.01, 0.024);
box(toaster, mat('#2b2e36'), 0.16, 0.09, -0.02, 0.03, 0.03, 0.04); // lever
// two waffle slices in the slots (raised by st.pop 0..1)
const waf = (col, grid) => ctex('wf' + col, 128, 128, (q, w, h) => { q.fillStyle = col; q.fillRect(0, 0, w, h); q.strokeStyle = grid; q.lineWidth = 7; for (let i = 1; i < 5; i++) { q.beginPath(); q.moveTo(i * w / 5, 0); q.lineTo(i * w / 5, h); q.stroke(); q.beginPath(); q.moveTo(0, i * h / 5); q.lineTo(w, i * h / 5); q.stroke(); } q.strokeStyle = '#2a1630'; q.lineWidth = 8; q.strokeRect(0, 0, w, h); });
const slices = new THREE.Group(); toaster.add(slices);
const eggoM = flat('#ffffff', waf('#f2c14e', '#c98a2c')), kodM = flat('#ffffff', waf('#b9783f', '#7a4a22'));
const sl = [-0.035, 0.035].map((dz) => add(slices, new THREE.BoxGeometry(0.18, 0.17, 0.012), [mat('#e0a24a'), mat('#e0a24a'), mat('#e0a24a'), mat('#e0a24a'), eggoM, eggoM], 0, 0.1, dz));
// boxes on the counter
const eggoBox = new THREE.Group(); G.add(eggoBox); eggoBox.position.set(-2.55, 0.93, -3.0);
{ const fr = flat('#ffffff', panel('eggo', '#f2c14e', '#e8483f', '#f4ecd8', 'WAFFLES', '#ffffff', 384, 256)); add(eggoBox, new THREE.BoxGeometry(0.3, 0.2, 0.07), [mat('#f2c14e'), mat('#f2c14e'), mat('#e8483f'), mat('#f2c14e'), fr, fr], 0, 0.1, 0); }
const kodBox = new THREE.Group(); G.add(kodBox); kodBox.position.set(-2.55, 0.93, -3.0);
{ const fr = flat('#ffffff', panel('kod', '#7a4a2f', '#f4ecd8', '#2a6f5a', '16g', '#7a4a2f', 384, 256)); add(kodBox, new THREE.BoxGeometry(0.3, 0.2, 0.07), [mat('#7a4a2f'), mat('#7a4a2f'), mat('#f4ecd8'), mat('#7a4a2f'), fr, fr], 0, 0.1, 0); }
// a plate on the counter in front of the toaster
add(G, new THREE.CylinderGeometry(0.11, 0.09, 0.015, 24), mat('#ffffff'), -1.95, 0.94, -2.95);
export const SETS = { night };
export function setWorld(st) {
  night.update(st);
  slices.position.y = 0.1 * (st.pop || 0); slices.visible = st.pop !== undefined && st.pop !== null;
  for (const m of sl) m.material[4] = m.material[5] = st.kod ? kodM : eggoM;
  eggoBox.visible = !st.kod || st.eggoBack; eggoBox.position.x = st.kod && !st.eggoBack ? -9 : (st.eggoAt ?? -2.55);
  kodBox.visible = !!st.kod; kodBox.position.x = st.eggoBack ? -2.9 : -2.55;
}
