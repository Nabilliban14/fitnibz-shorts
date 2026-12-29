// It Was Never Willpower — night kitchen (from Dana vs. the Toaster): toaster (waffles pop up), Eggo box, Kodiak box,
// plate, syrup bottle (one model everywhere; pours in the insert shot from its live opening), lights that dim at bedtime.
import * as THREE from 'three';
import { mat, flat, add, box } from './engine.js';
import { makeHome } from './sets.js';
import { panel } from './props.js';
import { ctex } from './paint.js';
const night = makeHome(0, true);
const G = night.group;
export const TEXTPROPS = [];
export const TOASTER = [-1.55, 0.93, -3.05];
export const PLATE = [-1.95, 0.94, -2.95];
const toaster = new THREE.Group(); G.add(toaster); toaster.position.set(...TOASTER);
const tb = new THREE.Group(); toaster.add(tb); // body pivots at its base centre for the wiggle
box(tb, mat('#c9ccd2'), -0.16, 0.0, -0.09, 0.32, 0.19, 0.18);
box(tb, mat('#e8483f'), -0.165, 0.0, 0.07, 0.33, 0.05, 0.03);
for (const dz of [-0.035, 0.035]) box(tb, mat('#2b2e36'), -0.11, 0.185, dz - 0.012, 0.22, 0.01, 0.024);
const lever = new THREE.Group(); tb.add(lever); box(lever, mat('#2b2e36'), 0.16, 0.0, -0.02, 0.03, 0.03, 0.04);
const waf = (col, grid) => ctex('wf' + col, 128, 128, (q, w, h) => { q.fillStyle = col; q.fillRect(0, 0, w, h); q.strokeStyle = grid; q.lineWidth = 7; for (let i = 1; i < 5; i++) { q.beginPath(); q.moveTo(i * w / 5, 0); q.lineTo(i * w / 5, h); q.stroke(); q.beginPath(); q.moveTo(0, i * h / 5); q.lineTo(w, i * h / 5); q.stroke(); } q.strokeStyle = '#2a1630'; q.lineWidth = 8; q.strokeRect(0, 0, w, h); });
const slices = new THREE.Group(); tb.add(slices);
const eggoM = flat('#ffffff', waf('#f2c14e', '#c98a2c')), kodM = flat('#ffffff', waf('#b9783f', '#7a4a22'));
const sl = [-0.035, 0.035].map((dz) => add(slices, new THREE.BoxGeometry(0.18, 0.17, 0.012), [mat('#e0a24a'), mat('#e0a24a'), mat('#e0a24a'), mat('#e0a24a'), eggoM, eggoM], 0, 0.1, dz));
const eggoBox = new THREE.Group(); G.add(eggoBox); eggoBox.position.set(-2.55, 0.93, -3.0);
let eggoMesh, kodMesh;
{ const fr = flat('#ffffff', panel('eggo', '#f2c14e', '#e8483f', '#f4ecd8', 'WAFFLES', '#ffffff', 384, 256)); eggoMesh = add(eggoBox, new THREE.BoxGeometry(0.3, 0.2, 0.07), [mat('#f2c14e'), mat('#f2c14e'), mat('#e8483f'), mat('#f2c14e'), fr, fr], 0, 0.1, 0); }
const kodBox = new THREE.Group(); G.add(kodBox); kodBox.position.set(-2.55, 0.93, -3.0);
{ const fr = flat('#ffffff', panel('kod12', '#7a4a2f', '#f4ecd8', '#2a6f5a', '12g', '#7a4a2f', 384, 256)); kodMesh = add(kodBox, new THREE.BoxGeometry(0.3, 0.2, 0.07), [mat('#7a4a2f'), mat('#7a4a2f'), mat('#f4ecd8'), mat('#7a4a2f'), fr, fr], 0, 0.1, 0); }
TEXTPROPS.push({ name: 'eggoBox', set: 'night', obj: eggoMesh }, { name: 'kodBox', set: 'night', obj: kodMesh });
add(G, new THREE.CylinderGeometry(0.11, 0.09, 0.015, 24), mat('#ffffff'), PLATE[0], PLATE[1], PLATE[2]);
const stack = new THREE.Group(); G.add(stack); stack.position.set(PLATE[0], PLATE[1] + 0.008, PLATE[2]);
for (let i = 0; i < 2; i++) add(stack, new THREE.BoxGeometry(0.15, 0.014, 0.15), [mat('#b9783f'), mat('#b9783f'), kodM, mat('#b9783f'), mat('#b9783f'), mat('#b9783f')], 0.01 * i, 0.01 + 0.015 * i, -0.006 * i, { ry: 0.25 * i });
const puddle = add(stack, new THREE.CylinderGeometry(1, 1, 0.004, 24), mat('#b8641c'), 0.01, 0.037, -0.006);
const SYR = [-2.25, 0.93, -3.08];
const syr = new THREE.Group(); G.add(syr);
add(syr, new THREE.CylinderGeometry(0.042, 0.046, 0.15, 20), mat('#c2701e'), 0, 0.075, 0);
add(syr, new THREE.CylinderGeometry(0.047, 0.047, 0.05, 20), mat('#f4ecd8'), 0, 0.085, 0);
add(syr, new THREE.CylinderGeometry(0.018, 0.04, 0.04, 20), mat('#c2701e'), 0, 0.17, 0);
add(syr, new THREE.CylinderGeometry(0.019, 0.019, 0.03, 16), mat('#e8483f'), 0, 0.2, 0);
const OPEN = new THREE.Vector3(0, 0.215, 0);
const hand = add(G, new THREE.SphereGeometry(0.036, 14, 10), mat("#f1c9a5"), 0, 0, 0);
const sleeve = add(G, new THREE.CylinderGeometry(0.04, 0.045, 1, 14), mat('#2a9d8f'), 0, 0, 0);
const cuff = add(G, new THREE.CylinderGeometry(0.043, 0.043, 1, 14), mat('#ffffff'), 0, 0, 0);
const stream = add(G, new THREE.CylinderGeometry(0.005, 0.005, 1, 10), mat('#b8641c'), 0, 0, 0);
const UP = new THREE.Vector3(0, 1, 0);
function between(m, a, b) { const d = b.clone().sub(a), L = d.length(); m.position.copy(a).addScaledVector(d, 0.5); m.scale.set(1, Math.max(L, 1e-4), 1); m.quaternion.setFromUnitVectors(UP, d.normalize()); }
// hide the counter fruit bowl (busy behind Dana and the insert); hidden for the whole video
G.updateMatrixWorld(true);
for (const m of [...G.children]) { const q = m.position; if (Math.abs(q.x + 2.0) < 0.12 && Math.abs(q.z + 3.1) < 0.02 && q.y > 0.95 && q.y < 1.2) m.visible = false; }
const L0 = JSON.parse(JSON.stringify(night.light));
export const SETS = { night };
export function setWorld(st) {
  night.update(st);
  slices.position.y = 0.1 * (st.pop || 0); slices.visible = (st.pop || 0) > 0.01;
  for (const m of sl) m.material[4] = m.material[5] = st.kod ? kodM : eggoM;
  lever.position.y = 0.09 - 0.07 * (st.leverDown || 0);
  tb.rotation.z = st.toastRot || 0; tb.position.y = st.toastHop || 0;
  eggoBox.visible = !st.kod && !st.hideBoxes; kodBox.visible = !!st.kod && !st.hideBoxes;
  stack.visible = !!st.stack; const s = st.syrup || 0; puddle.visible = s > 0.02; puddle.scale.set(0.006 + 0.05 * s, 1, 0.006 + 0.05 * s);
  const pr = st.pour;
  if (pr) { syr.position.set(pr.x, pr.y, pr.z); syr.rotation.set(0, 0, pr.tilt); } else { syr.position.set(...SYR); syr.rotation.set(0, 0, 0); }
  syr.updateMatrixWorld(true);
  const arm = !!pr && !!pr.arm; hand.visible = sleeve.visible = cuff.visible = arm;
  if (arm) { const hp = new THREE.Vector3(0.025, 0.08, 0.05).applyMatrix4(syr.matrixWorld); hand.position.copy(hp);
    const far = hp.clone().add(new THREE.Vector3(0.6, 0.1, 0.4)); between(cuff, hp.clone().lerp(far, 0.03), hp.clone().lerp(far, 0.07)); between(sleeve, hp.clone().lerp(far, 0.07), far); }
  stream.visible = !!pr && (pr.flow || 0) > 0.02;
  if (stream.visible) { const o = OPEN.clone().applyMatrix4(syr.matrixWorld), tgt = new THREE.Vector3(stack.position.x + 0.01, stack.position.y + 0.037, stack.position.z);
    between(stream, o, o.clone().lerp(tgt, Math.min(1, pr.flow))); }
}
export function lightK(k) { /* dims the kitchen; applied via the set light object before applySet each frame */
  const L = night.light; L.lit = L0.lit.map((v, i) => v * (1 - 0.6 * k) + [0.22, 0.27, 0.5][i] * 0.4 * k);
  L.shade = L0.shade.map((v) => v * (1 - 0.4 * k)); L.bg = k > 0.5 ? '#10142e' : L0.bg; }
