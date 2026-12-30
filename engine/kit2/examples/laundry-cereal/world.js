// Laundry Night Cereal (Dec 30) — NEW set: an evening laundromat. Back wall: two stacked rows of front-load dryers with round
// windows and tumbling clothes; side wall: top-load washers; night window; plastic bench + folding table in front (Bianca sits
// at the table like the eating-air layout: card z -0.62, seat 0.51, table top 0.77). Cereal box + bowl on the table.
// Every decal/layer sits >= 3 cm in front of what is behind it. No 3D text: all text is overlay.
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import * as P from './paint.js';
import { cerealBowl, panel } from './props.js';

export const T = 0.77;                 // folding-table top
export const BOWL = [0, -0.15];        // bowl x, z on the table
export const TEXTPROPS = [];
export const STACK = [-0.42, T, -0.3]; // folded shirts on the table (left)
export const shirtW = (k) => 1 - 0.35 * smooth2(k / 0.5), shirtH = (k) => 1 - 0.5 * smooth2((k - 0.5) / 0.5); // body scale while folding // top edge of the held shirt
const clamp = (x) => Math.max(0, Math.min(1, x)), smooth2 = (x) => { const u = clamp(x); return u * u * (3 - 2 * u); };
const G = new THREE.Group(); scene.add(G);
const cyl = (r0, r1, h, c, x, y, z, o = {}) => add(G, new THREE.CylinderGeometry(r0, r1, h, 24), typeof c === 'string' ? mat(c) : c, x, y + h / 2, z, o);
// ---- room shell
box(G, mat('#ffffff', P.tiles('#e9eef2', '#b9c6cf', 8)), -6, -0.1, -3.8, 12, 0.1, 9, 1.0, { cast: false });
box(G, mat('#ffffff', P.plaster('#9fd3cf', 'lmw')), -6, 0, -4.0, 12, 3.2, 0.2, 2.5, { cast: false });
box(G, mat('#ffffff', P.plaster('#8cc4c0', 'lmw2')), -4.2, 0, -4.0, 0.2, 3.2, 9, 2.5, { cast: false });
box(G, mat('#ffffff', P.plaster('#8cc4c0', 'lmw3')), 4.0, 0, -4.0, 0.2, 3.2, 9, 2.5, { cast: false });
box(G, mat('#f6f3ec'), -6, 3.1, -4.0, 12, 0.1, 9, 0, { cast: false });
for (const x of [-1.6, 0.4, 2.4]) add(G, new THREE.BoxGeometry(1.2, 0.03, 0.5), new THREE.MeshBasicMaterial({ color: '#fff8e6' }), x, 3.08, -1.6);
box(G, mat('#f2c14e'), -4.0, 2.05, -3.8, 8, 0.12, 0.04, 0, { cast: false });
// ---- dryers: 2 rows x 5, front face at z = -3.1
const DRY = [];
const DX0 = -2.15, DW = 0.78;
for (let r = 0; r < 2; r++) for (let i = 0; i < 5; i++) {
  const x = DX0 + i * (DW + 0.04), y = r * 0.92;
  box(G, mat('#eef2f4'), x, y + 0.02, -3.8, DW, 0.88, 0.7);
  const cx = x + DW / 2, cy = y + 0.42, fz = -3.1;
  box(G, mat('#cfd8de'), x + 0.04, y + 0.78, fz, DW - 0.08, 0.09, 0.03, 0, { cast: false });
  box(G, new THREE.MeshBasicMaterial({ color: '#ff9a3c' }), x + 0.1, y + 0.8, fz + 0.03, 0.2, 0.05, 0.03, 0, { cast: false });
  for (const k of [0.45, 0.6]) add(G, new THREE.CylinderGeometry(0.03, 0.03, 0.03, 16), mat('#2b2e36'), x + k, y + 0.825, fz + 0.045, { rx: Math.PI / 2 });
  add(G, new THREE.CylinderGeometry(0.25, 0.25, 0.02, 32), mat('#3a4250'), cx, cy, fz + 0.01, { rx: Math.PI / 2 });
  const drum = new THREE.Group(); drum.position.set(cx, cy, fz + 0.05); G.add(drum);
  const cols = [['#e8483f', '#4f8fd6', '#f2c14e', '#ffffff'], ['#56a85e', '#c39be0', '#f06ea9', '#ffffff'], ['#2a9d8f', '#e8833a', '#ffffff', '#4f8fd6']][(r * 5 + i) % 3];
  const busy = !(r === 1 && i % 2 === 1);
  if (busy) for (let k = 0; k < 6; k++) { const a = k * 1.05, rr = 0.12 + 0.05 * (k % 2);
    const m = add(drum, new THREE.SphereGeometry(0.075, 12, 8), mat(cols[k % 4]), rr * Math.cos(a), rr * Math.sin(a) - 0.04, 0); m.scale.set(1.3, 0.8, 0.45); }
  add(G, new THREE.TorusGeometry(0.27, 0.04, 10, 36), mat('#b9c2c9'), cx, cy, fz + 0.1);
  add(G, new THREE.BoxGeometry(0.05, 0.14, 0.04), mat('#9aa3ad'), cx + 0.3, cy, fz + 0.1);
  DRY.push({ drum, busy, speed: 0.11 + 0.02 * ((r * 5 + i) % 3), phase: i * 0.7 + r });
}
// ---- side wall (left): top-load washers + a night window above them
for (let i = 0; i < 3; i++) { const z = -3.3 + i * 0.75; box(G, mat('#f7f9fa'), -4.0, 0, z, 0.7, 0.92, 0.68);
  box(G, mat('#cfd8de'), -3.98, 0.92, z + 0.06, 0.66, 0.03, 0.56); add(G, new THREE.CylinderGeometry(0.03, 0.03, 0.03, 16), mat('#2b2e36'), -3.5, 0.97, z + 0.34); }
box(G, mat('#ffffff'), -4.0, 1.25, -3.2, 0.04, 1.1, 1.6, 0, { cast: false });
add(G, new THREE.PlaneGeometry(1.4, 0.9), flat('#ffffff', P.cityNight()), -3.95, 1.8, -2.4, { ry: Math.PI / 2, cast: false, recv: false });
// ---- right side: soap vending box, laundry cart with clothes, a plant
box(G, mat('#4f8fd6'), 2.4, 0, -3.75, 0.6, 1.5, 0.5);
box(G, mat('#ffffff', P.poster('#f2c14e', '#4f8fd6', '#ffffff')), 2.48, 0.95, -3.22, 0.44, 0.4, 0.03, 0, { cast: false });
{ const cart = new THREE.Group(); cart.position.set(1.55, 0, -2.0); G.add(cart);
  for (const [x, z] of [[-0.25, -0.2], [0.25, -0.2], [-0.25, 0.2], [0.25, 0.2]]) { add(cart, new THREE.CylinderGeometry(0.012, 0.012, 0.75, 8), mat('#b9c2c9'), x, 0.42, z); add(cart, new THREE.SphereGeometry(0.035, 10, 8), mat('#2b2e36'), x, 0.035, z); }
  add(cart, new THREE.BoxGeometry(0.56, 0.3, 0.46), mat('#d9dee2'), 0, 0.65, 0);
  for (let k = 0; k < 5; k++) { const m = add(cart, new THREE.SphereGeometry(0.11, 12, 8), mat(['#e8483f', '#ffffff', '#c39be0', '#2a9d8f', '#f2c14e'][k]), -0.18 + k * 0.09, 0.82, (k % 2 ? 0.06 : -0.06)); m.scale.set(1.2, 0.6, 1.0); } }
{ cyl(0.16, 0.13, 0.32, '#c4673f', 3.3, 0, -3.4); for (let i = 0; i < 7; i++) add(G, new THREE.SphereGeometry(0.16, 14, 10), mat(i % 2 ? '#3f8f4f' : '#56a85e'), 3.3 + 0.14 * Math.cos(i * 0.9), 0.48 + 0.1 * (i % 3), -3.4 + 0.14 * Math.sin(i * 0.9)); }
// ---- plastic bench (seat 0.51) behind Bianca + folding table in front of her
const benchM = mat('#e8833a');
box(G, benchM, -1.0, 0.46, -1.14, 2.0, 0.05, 0.44); box(G, benchM, -1.0, 0.62, -1.18, 2.0, 0.32, 0.05);
for (const x of [-0.95, 0.9]) for (const z of [-1.1, -0.74]) box(G, mat('#7a8090'), x, 0, z, 0.04, 0.46, 0.04);
box(G, mat('#ffffff', P.wood('#e9e3d6', '#b9ae98', 'fold')), -0.8, T - 0.04, -0.5, 1.6, 0.04, 0.8, 0.8);
for (const [x, z] of [[-0.74, -0.44], [0.72, -0.44], [-0.74, 0.22], [0.72, 0.22]]) box(G, mat('#9aa3ad'), x, 0, z, 0.04, T - 0.04, 0.04);
{ cyl(0.05, 0.05, 0.2, '#2a9d8f', 0.6, T, -0.35); cyl(0.025, 0.025, 0.04, '#f2c14e', 0.6, T + 0.2, -0.35); }

// ---- props on the table
const mkBox = (key, base, band, badge, word) => { const g = new THREE.Group(); const front = flat('#ffffff', panel(key, base, band, badge, word, '#ffffff'));
  add(g, new THREE.BoxGeometry(0.2, 0.3, 0.07), [mat(base), mat(base), mat(band), mat(base), front, front], 0, 0, 0); scene.add(g); return g; };
const cinBox = mkBox('lcin', '#e8833a', '#7a3b1f', '#ffe6a8', 'CINNA');
const proBox = mkBox('lpro', '#2a1630', '#c98a4a', '#f4ecd8', '11g');
TEXTPROPS.push({ name: 'cinbox', obj: cinBox.children[0], set: 'laundry' }, { name: 'probox', obj: proBox.children[0], set: 'laundry' });
const emptyBox = mkBox('lcinE', '#e8833a', '#7a3b1f', '#ffe6a8', ''); // same box, lying face-up empty: print without the word (no text prop near the captions)
const bowl = cerealBowl('#d9a05a'), pbowl = cerealBowl('#8a5a34');
const empties = [cerealBowl('#d9a05a'), cerealBowl('#d9a05a')];
scene.add(bowl, pbowl, ...empties);
const spill = new THREE.Group(); scene.add(spill);
for (let k = 0; k < 6; k++) add(spill, new THREE.BoxGeometry(0.022, 0.006, 0.022), mat('#d9a05a'), 0.05 * Math.cos(k * 1.9), 0.003, 0.04 * Math.sin(k * 2.3), { ry: k });
const flakes = []; for (let k = 0; k < 18; k++) flakes.push(add(scene, new THREE.BoxGeometry(0.026, 0.008, 0.026), mat(k % 3 ? '#d9a05a' : '#b9773e'), 0, 0, 0, { ry: k }));
const shirt = new THREE.Group(); scene.add(shirt);
const shirtBody = add(shirt, new THREE.BoxGeometry(0.34, 0.012, 0.36), mat('#f06ea9'), 0, 0.006, 0);
add(shirtBody, new THREE.CylinderGeometry(0.045, 0.045, 0.014, 20, 1, false, 0, Math.PI), mat('#c94f86'), 0, 0.001, -0.18);
const sleeves = [-1, 1].map((s) => add(shirt, new THREE.BoxGeometry(0.12, 0.012, 0.12), mat('#f06ea9'), s * 0.22, 0.006, -0.1));
const folded = []; for (let k = 0; k < 2; k++) folded.push(add(scene, new THREE.BoxGeometry(0.24, 0.035, 0.2), mat(['#4f8fd6', '#ffffff'][k]), 0, 0, 0));

// box pose: k 0 = upright, 1 = tipped over the bowl (top toward -x); lift 0 = standing on the table, 1 = raised over the bowl
const BOXREST = [0.3, T + 0.15, -0.22];
export function boxPose(k, lift = 1) {
  const c = [BOXREST[0] + (0.22 - BOXREST[0]) * lift, BOXREST[1] + (T + 0.25 - BOXREST[1]) * lift, BOXREST[2] + (-0.17 - BOXREST[2]) * lift];
  const rz = 1.95 * k, s = Math.sin(rz), co = Math.cos(rz);
  const loc = (x, y, z) => [c[0] + x * co - y * s, c[1] + x * s + y * co, c[2] + z];
  return { c, rz, top: loc(0, 0.15, 0), grip: loc(0.125, -0.07, 0) };
}
export const SETS = { laundry: { group: G, light: { dir: [-0.45, 0.8, 0.55], tgt: [0, 0, -1.2], lit: [1.32, 1.26, 1.18], shade: [0.5, 0.58, 0.72], lift: [0.03, 0.03, 0.05], bg: '#1b2148', sat: 1.04, tint: '#ffffff' } } };
export function setWorld(st, f) {
  for (const d of DRY) if (d.busy) d.drum.rotation.z = -(f * d.speed + d.phase);
  const b = st.cbox; cinBox.visible = !!b && b.kind !== 'pro'; proBox.visible = !!b && b.kind === 'pro';
  const B = b?.kind === 'pro' ? proBox : cinBox;
  emptyBox.visible = !!b?.tipped; if (b?.tipped) { cinBox.visible = false; emptyBox.position.set(0.32, T + 0.035, -0.3); emptyBox.rotation.set(-Math.PI / 2, 0, 0.5); }
  if (b && !b.tipped) {
    const p = boxPose(b.k || 0, b.lift ?? 0); B.position.set(...p.c); B.rotation.set(0, 0, p.rz); }
  spill.visible = !!b?.tipped; spill.position.set(0.18, T, -0.16);
  const fl = st.flow || 0, P0 = b && !b.tipped ? boxPose(b.k || 0, b.lift ?? 0).top : [0, 1, 0];
  flakes.forEach((m, k) => { const t = (f * 0.09 + k / flakes.length) % 1; m.visible = fl > 0 && k / flakes.length < fl;
    m.position.set(P0[0] + (BOWL[0] - P0[0]) * t + 0.035 * Math.sin(k * 2.7 + t * 4), P0[1] + (T + 0.12 - P0[1]) * t, P0[2] + (BOWL[1] - P0[2]) * t + 0.03 * Math.cos(k * 1.9)); m.rotation.set(k + f * 0.3, k * 2, f * 0.25 + k); });
  for (const [bw, s] of [[bowl, st.bowl], [pbowl, st.pbowl]]) { bw.visible = s !== undefined && s !== null; if (bw.visible) { bw.position.set(BOWL[0], T, BOWL[1]); bw.mound(s); } }
  empties.forEach((e, i) => { e.visible = (st.empties || 0) > i; e.position.set(-0.42, T + 0.055 * i, -0.2); e.userData.mound.visible = false; });
  bowl.userData.mound.visible = (st.bowl ?? 0) > 0.03; pbowl.userData.mound.visible = (st.pbowl ?? 0) > 0.03; // an empty bowl shows no cereal
  shirt.visible = st.shirt !== undefined && st.shirt !== null;
  if (shirt.visible) { const s = st.shirt, k = s.k, h = shirtH(k); shirt.position.set(s.x, s.y, s.z); shirt.rotation.set((Math.PI / 2) * (1 - s.flat), 0, 0);
    shirtBody.scale.set(shirtW(k), 1, h);
    sleeves.forEach((sl, i) => { sl.visible = k < 0.45; sl.position.set((i ? 1 : -1) * (0.22 - 0.1 * clamp(k / 0.45)), 0.006, -0.12 * h); }); }
  folded.forEach((m, k) => { m.visible = !!st.folded; m.position.set(...STACK.slice(0, 1), T + 0.018 + k * 0.036, STACK[2]); });
}
