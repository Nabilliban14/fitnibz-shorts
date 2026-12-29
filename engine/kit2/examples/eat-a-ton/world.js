// I Eat a Ton (Dec 30, bulking, Type B) — home kitchen (day) at x 0: Marcus at the middle chair, his buddy standing at the table's right end.
// Props: the buddy's notepad (3D: page front with the food log, cardboard back), breakfast rice cakes / salads (home food groups),
// a stack of ten rice cakes that pops onto the table for the comparison.
import * as THREE from 'three';
import { scene, mat, flat, add } from './engine.js';
import { makeHome } from './sets.js';
import { ctex } from './paint.js';
import { backOut, clamp01 } from './kit.js';
const home = makeHome(0, false);
export const T = 0.77;
export const TEXTPROPS = [];
export const PAD_W = 0.3, PAD_H = 0.4;
// notepad page textures (made lazily, after the fonts load): stage 1 = the three meals, stage 2 = + the Perfect Bar entry on two lines
const pageTex = (stage) => ctex('page' + stage, 500, 660, (g, w, h) => {
  g.fillStyle = '#fffdf3'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#2a1630'; g.fillRect(0, 0, w, 34); // binding strip
  g.fillStyle = '#c9ccd2'; for (let i = 0; i < 11; i++) { g.beginPath(); g.arc(30 + i * 44, 17, 7, 0, 7); g.fill(); }
  g.strokeStyle = '#9cc3e6'; g.lineWidth = 3; for (let y = 120; y < h - 10; y += 46) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
  g.strokeStyle = '#ef9a9a'; g.lineWidth = 3; g.beginPath(); g.moveTo(48, 34); g.lineTo(48, h); g.stroke();
  g.fillStyle = '#2a1630'; g.font = '34px Archivo'; g.textBaseline = 'alphabetic'; g.fillText('WHAT MARCUS ATE', 58, 102);
  g.fillStyle = '#1d3f8f'; g.font = '700 33px Manrope';
  const L = stage < 1 ? [] : ['Breakfast: 2 rice cakes', 'Lunch: salad', 'Dinner: bigger salad'];
  if (stage > 1) L.push('Snack: Perfect Bar,', '340 cal, 17g protein');
  L.forEach((t, i) => g.fillText(t, i === 4 ? 96 : 58, 156 + i * 46));
  if (stage > 1) { g.strokeStyle = '#e8483f'; g.lineWidth = 5; g.lineCap = 'round'; g.beginPath(); g.moveTo(66, 312); g.lineTo(66, 334); g.lineTo(86, 334); g.stroke(); g.beginPath(); g.moveTo(78, 327); g.lineTo(87, 334); g.lineTo(78, 341); g.stroke(); }
});
const back = ctex('padback', 128, 160, (g, w, h) => { g.fillStyle = '#b9875a'; g.fillRect(0, 0, w, h); g.fillStyle = '#2a1630'; g.fillRect(0, 0, w, 8); g.strokeStyle = 'rgba(90,59,34,0.35)'; g.lineWidth = 2; for (let i = 0; i < 9; i++) { g.beginPath(); g.moveTo(0, 20 + i * 16); g.lineTo(w, 24 + i * 16); g.stroke(); } });
let P0 = null, P1 = null, P2 = null;
const PAD = new THREE.Group(); PAD.rotation.order = 'YXZ'; scene.add(PAD);
const pageMat = flat('#ffffff', null);
const padBox = add(PAD, new THREE.BoxGeometry(PAD_W, PAD_H, 0.012), [mat('#b9875a'), mat('#b9875a'), mat('#2a1630'), mat('#b9875a'), pageMat, flat('#ffffff', back)], 0, 0, 0, { cast: false, recv: false });
TEXTPROPS.push({ name: 'notepad', set: 'home', obj: padBox });
PAD.visible = false;
// ten rice cakes stacked on the table (pop in one by one)
const STACK = new THREE.Group(); scene.add(STACK); export const STACKP = [-0.36, T, -0.12];
const cakes = [];
for (let i = 0; i < 10; i++) { const c = add(STACK, new THREE.CylinderGeometry(0.068, 0.068, 0.024, 22), mat('#f3e3c3'), 0, 0.012 + i * 0.026, 0); cakes.push(c);
  for (let k = 0; k < 5; k++) add(c, new THREE.CylinderGeometry(0.008, 0.008, 0.002, 8), mat('#d9b98a'), 0.04 * Math.cos(k * 1.3), 0.0125, 0.04 * Math.sin(k * 1.3)); }
STACK.position.set(...STACKP); STACK.visible = false;
// Theo's pen (3D so its tip really sits on the page): st.pen = {a: hand end, b: tip}
const PEN = new THREE.Group(); scene.add(PEN); PEN.visible = false;
const penBody = add(PEN, new THREE.CylinderGeometry(0.0065, 0.0065, 1, 12), mat('#2f6fb3'), 0, 0, 0, { cast: false });
const penTip = add(PEN, new THREE.ConeGeometry(0.0065, 0.018, 12), mat('#2a1630'), 0, 0, 0, { cast: false });
const UP = new THREE.Vector3(0, 1, 0);
// thumbs pressing on the pad's front where the hands grip it: st.thumbs = [[x,y,z], ...]
const THUMBS = [0, 1].map(() => { const m = add(scene, new THREE.SphereGeometry(0.017, 14, 10), mat('#7a4a30'), 0, 0, 0, { cast: false }); m.scale.set(1, 1.35, 0.6); m.visible = false; return m; });
// breakfast plate with two rice cakes (st.plate = cakes left on it)
const PLATE = new THREE.Group(); scene.add(PLATE); export const PLATEP = [0.0, T, -0.12];
add(PLATE, new THREE.CylinderGeometry(0.17, 0.145, 0.02, 28), mat('#ffffff'), 0, 0.01, 0);
const pcakes = [-0.055, 0.06].map((dx, i) => { const c = add(PLATE, new THREE.CylinderGeometry(0.068, 0.068, 0.024, 22), mat('#f3e3c3'), dx, 0.032 + i * 0.012, 0, { rz: i ? 0.12 : 0 });
  for (let k = 0; k < 5; k++) add(c, new THREE.CylinderGeometry(0.008, 0.008, 0.002, 8), mat('#d9b98a'), 0.04 * Math.cos(k * 1.3), 0.0125, 0.04 * Math.sin(k * 1.3)); return c; });
PLATE.position.set(...PLATEP); PLATE.visible = false;
export const SETS = { home };
/** st.pad = {p:[x,y,z], ry, stage} | null ; st.stack = frame the cakes start popping | null */
export function setWorld(st, f) {
  home.update(st);
  if (!P1) { P0 = pageTex(0); P1 = pageTex(1); P2 = pageTex(2); }
  PAD.visible = !!st.pad;
  if (st.pad) { PAD.position.set(...st.pad.p); PAD.rotation.set(st.pad.rx || 0, st.pad.ry || 0, 0); const m = st.pad.stage > 1 ? P2 : st.pad.stage < 1 ? P0 : P1; if (pageMat.map !== m) { pageMat.map = m; pageMat.needsUpdate = true; } }
  PEN.visible = !!st.pen;
  if (st.pen) { const a = new THREE.Vector3(...st.pen.a), b = new THREE.Vector3(...st.pen.b), d = b.clone().sub(a), L = d.length(); d.normalize();
    const q = new THREE.Quaternion().setFromUnitVectors(UP, d); penBody.quaternion.copy(q); penBody.scale.set(1, L - 0.018, 1); penBody.position.copy(a.clone().add(d.clone().multiplyScalar((L - 0.018) / 2)));
    penTip.quaternion.copy(new THREE.Quaternion().setFromUnitVectors(UP, d.clone().negate())); penTip.position.copy(b.clone().sub(d.clone().multiplyScalar(0.009))); }
  THUMBS.forEach((m, i) => { const t = st.thumbs?.[i]; m.visible = !!t; if (t) { m.position.set(...t); if (st.pad) m.rotation.set(st.pad.rx || 0, st.pad.ry || 0, 0, 'YXZ'); } });
  PLATE.visible = st.plate != null; if (st.plate != null) pcakes.forEach((c, i) => { c.visible = i < st.plate; });
  STACK.visible = st.stack != null;
  if (st.stack != null) cakes.forEach((c, i) => { const t0 = st.stack + i * 2.6, L = f - t0, k = L < 0 ? 0 : backOut(clamp01(L / 5), 2); c.visible = k > 0.01; const s = Math.max(0.01, k); c.scale.set(s, s, s); c.position.y = 0.012 + i * 0.026 + (1 - Math.min(1, k)) * 0.06; });
}
