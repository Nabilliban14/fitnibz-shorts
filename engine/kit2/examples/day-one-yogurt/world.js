// Day One (Jan 1, 2027, cutting, Type B) — the holiday-party living room of examples/plate-auction, re-dressed as NEW YEAR'S
// MORNING: daylight window (snowy garden, blue sky), auction podium/gavel/plate removed, garland swapped for a HAPPY NEW YEAR
// pennant banner (6 cm in front of the window frame), streamers, party hats and a little confetti on the cloth.
// Snack table widened (x -1.55..0.95, z -1.98..-1.32, top 0.76, red cloth) with NINE leftover party bowls in one row along the
// back edge (z -1.86) so a hand reaching into a bowl from behind the table is never hidden by the table top.
// Hero props (3D, one look everywhere): the Yoplait-style cup (pink cone cup, fictional print) and the Oikos-Pro-style cup
// (navy cup, white band, fictional print), posed per frame from the story (st.yop / st.oik).
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import * as P from './paint.js';
import { ctex } from './paint.js';

export const TEXTPROPS = [];
const reg = (name, set, obj, opt = {}) => { TEXTPROPS.push({ name, set, obj, ...opt }); return obj; };
const G = new THREE.Group(); scene.add(G);
const cyl = (g, r0, r1, h, c, x, y, z, o = {}) => add(g, new THREE.CylinderGeometry(r0, r1, h, 24), typeof c === 'string' ? mat(c) : c, x, y + h / 2, z, o);
const sph = (g, r, c, x, y, z) => add(g, new THREE.SphereGeometry(r, 14, 10), mat(c), x, y, z);
const rnd = (s) => { const x = Math.sin(s * 127.1) * 43758.5453; return x - Math.floor(x); };
const DS = { side: THREE.DoubleSide };
export const TOP = 0.76;
// room
box(G, mat('#ffffff', P.wood('#9a6a44', '#4a2e1c', 'paFloor')), -6, -0.1, -3.4, 12, 0.1, 10, 1.2, { cast: false });
box(G, mat('#ffffff', P.plaster('#4a6a5a', 'nyWall')), -6, 0, -3.6, 12, 3.2, 0.2, 2.5, { cast: false });
box(G, mat('#ffffff', P.plaster('#3f5d4e', 'nyWall2')), -6.2, 0, -3.6, 0.2, 3.2, 10, 2.5, { cast: false });
box(G, mat('#ffffff', P.plaster('#3f5d4e', 'nyWall2')), 6, 0, -3.6, 0.2, 3.2, 10, 2.5, { cast: false });
box(G, mat('#f4efe4'), -6, 3.2, -3.6, 12, 0.1, 10, 0, { cast: false });
box(G, mat('#e9e2d2'), -6, 0, -3.42, 12, 0.14, 0.04, 0, { cast: false });               // baseboard (4 cm proud)
box(G, mat('#ffffff', P.carpet('#8a2f3a')), -2.4, 0, -2.6, 4.6, 0.008, 3.4, 1.5, { cast: false });
// window with a snowy MORNING view (view plane 4 cm behind the frame front)
box(G, mat('#f4efe4'), -1.25, 1.2, -3.4, 1.3, 1.25, 0.06, 0, { cast: false });
const day = ctex('nyDay', 256, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#7fc3f2'); gr.addColorStop(1, '#cfe9fb'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = '#ffffff'; for (const [x, y, r] of [[60, 50, 22], [88, 44, 28], [118, 52, 20], [190, 80, 18], [212, 74, 24]]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
  g.fillStyle = '#3f7d5a'; for (const x of [30, 200]) { g.beginPath(); g.moveTo(x, h * 0.45); g.lineTo(x - 30, h * 0.8); g.lineTo(x + 30, h * 0.8); g.fill(); }
  g.fillStyle = '#f4f8ff'; g.beginPath(); g.moveTo(0, h * 0.78); g.quadraticCurveTo(w * 0.35, h * 0.68, w * 0.6, h * 0.76); g.quadraticCurveTo(w * 0.85, h * 0.82, w, h * 0.72); g.lineTo(w, h); g.lineTo(0, h); g.fill(); });
add(G, new THREE.PlaneGeometry(1.12, 1.07), flat('#ffffff', day), -0.6, 1.825, -3.30, { cast: false, recv: false });
box(G, mat('#f4efe4'), -0.64, 1.2, -3.27, 0.08, 1.25, 0.05, 0, { cast: false });
box(G, mat('#f4efe4'), -1.25, 1.8, -3.27, 1.3, 0.06, 0.05, 0, { cast: false });
// HAPPY NEW YEAR pennant banner on a string, centred over the snack table
const BAN = ctex('nyBanner', 1536, 256, (g, w, h) => {
  const txt = 'HAPPY NEW YEAR', n = txt.length, cw = w / n, cols = ['#f2c14e', '#e8483f', '#4f8fd6', '#9b6ad6', '#3fb3a3'];
  g.clearRect(0, 0, w, h); g.strokeStyle = '#2a1630'; g.lineWidth = 6; g.beginPath(); g.moveTo(0, 14); g.lineTo(w, 14); g.stroke();
  for (let i = 0; i < n; i++) { if (txt[i] === ' ') continue; const x = i * cw;
    g.fillStyle = cols[i % cols.length]; g.beginPath(); g.moveTo(x + 6, 14); g.lineTo(x + cw - 6, 14); g.lineTo(x + cw / 2, h - 8); g.closePath(); g.fill(); g.lineWidth = 6; g.strokeStyle = '#2a1630'; g.stroke();
    g.fillStyle = '#ffffff'; g.font = 'bold 82px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 10; g.strokeText(txt[i], x + cw / 2, 92); g.fillText(txt[i], x + cw / 2, 92); } });
export const BANNER = reg('banner', 'party', add(G, new THREE.PlaneGeometry(1.75, 0.29), new THREE.MeshBasicMaterial({ map: BAN, transparent: true, alphaTest: 0.4 }), -0.35, 2.86, -3.24, { cast: false, recv: false }));
// framed pictures (≥4 cm in front of the wall)
for (const [x, y, c1, c2] of [[-3.6, 1.8, '#f2c14e', '#e8483f'], [-2.85, 1.95, '#4f8fd6', '#ffffff']]) { box(G, mat('#3a2418'), x - 0.27, y - 0.33, -3.4, 0.54, 0.66, 0.05, 0, { cast: false }); add(G, new THREE.PlaneGeometry(0.44, 0.56), mat('#ffffff', P.poster(c1, c2, '#fff7e0')), x, y, -3.30, { cast: false }); }
// tree back-left (still up on Jan 1)
export const TREE = [-2.95, -2.7];
cyl(G, 0.22, 0.26, 0.28, '#b3263f', TREE[0], 0, TREE[1]);
for (const [r, y, h] of [[0.75, 0.25, 0.9], [0.6, 0.75, 0.8], [0.44, 1.2, 0.7], [0.28, 1.62, 0.55]]) add(G, new THREE.ConeGeometry(r, h, 18), mat('#2f7d4f'), TREE[0], y + h / 2, TREE[1]);
add(G, new THREE.OctahedronGeometry(0.11), flat('#ffd84a'), TREE[0], 2.27, TREE[1]);
for (let i = 0; i < 20; i++) { const a = i * 2.3, y = 0.45 + (i % 10) * 0.16, r = 0.68 - (y - 0.25) * 0.36; sph(G, 0.045, ['#e8483f', '#f2c14e', '#4f8fd6', '#ffffff'][i % 4], TREE[0] + r * Math.cos(a), y, TREE[1] + r * Math.sin(a)); }
// fireplace back-right with mantel (cold this morning: logs, no fire)
const brick = ctex('paBrick', 256, 256, (g, w, h) => { g.fillStyle = '#9a4a36'; g.fillRect(0, 0, w, h); g.strokeStyle = '#5a2a1e'; g.lineWidth = 5; for (let r = 0; r < 8; r++) { const y = r * 32; g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); for (let x = (r % 2) * 32; x < w; x += 64) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 32); g.stroke(); } } });
box(G, mat('#ffffff', brick), 1.9, 0, -3.4, 1.6, 1.15, 0.35, 0.8);
box(G, mat('#1b1418'), 2.35, 0.08, -3.06, 0.7, 0.62, 0.02, 0, { cast: false });            // firebox mouth (2 cm proud)
for (let i = 0; i < 3; i++) box(G, mat('#5a3a26'), 2.45 + i * 0.14, 0.1, -3.2, 0.1, 0.07, 0.25);
box(G, mat('#ffffff', P.wood('#7a4a2f', '#3a2418', 'paMantel')), 1.8, 1.15, -3.42, 1.8, 0.08, 0.48);
// party hats
const hatTex = (k, a, b) => ctex('nyHat' + k, 128, 128, (g, w, h) => { g.fillStyle = a; g.fillRect(0, 0, w, h); g.fillStyle = b; for (let i = -1; i < 5; i++) { g.beginPath(); g.moveTo(i * 32, 0); g.lineTo(i * 32 + 16, 0); g.lineTo(i * 32 + 48, h); g.lineTo(i * 32 + 32, h); g.fill(); } });
const HATM = [hatTex('a', '#4f8fd6', '#f2c14e'), hatTex('b', '#e8483f', '#ffffff'), hatTex('c', '#9b6ad6', '#3fb3a3'), hatTex('d', '#f2c14e', '#e8483f')].map((t) => mat('#ffffff', t));
const partyHat = (g, s, mi, x, y, z, o = {}) => { const h = new THREE.Group(); g.add(h); h.position.set(x, y, z); if (o.rz) h.rotation.z = o.rz; if (o.ry) h.rotation.y = o.ry;
  add(h, new THREE.ConeGeometry(0.06 * s, 0.16 * s, 18), HATM[mi % 4], 0, 0.08 * s, 0); add(h, new THREE.SphereGeometry(0.017 * s, 10, 8), mat(['#ffffff', '#f2c14e', '#e8483f', '#4f8fd6'][mi % 4]), 0, 0.165 * s, 0); return h; };
partyHat(G, 1.1, 0, 2.05, 1.23, -3.2); partyHat(G, 1.1, 1, 3.15, 1.23 + 0.066, -3.25, { rz: 1.57 });
// snack table (widened) with red cloth
const CLOTH = mat('#ffffff', ctex('paCloth', 128, 128, (g, w, h) => { g.fillStyle = '#b3263f'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(255,255,255,0.10)'; for (let i = 0; i < w; i += 32) { g.fillRect(i, 0, 10, h); g.fillRect(0, i, w, 10); } }));
export const TBL = { x0: -1.55, x1: 0.95, z0: -1.98, z1: -1.32 };
box(G, CLOTH, TBL.x0, 0.38, TBL.z0, TBL.x1 - TBL.x0, 0.38, TBL.z1 - TBL.z0, 0.5);
for (const [x, z] of [[TBL.x0 + 0.08, -1.9], [TBL.x1 - 0.1, -1.9], [TBL.x0 + 0.08, -1.43], [TBL.x1 - 0.1, -1.43]]) box(G, mat('#3a2418'), x, 0, z, 0.05, 0.38, 0.05);
// confetti on the cloth (small chips standing 6 mm proud)
for (let i = 0; i < 46; i++) { const x = TBL.x0 + 0.1 + rnd(i) * (TBL.x1 - TBL.x0 - 0.2), z = -1.4 - rnd(i + 50) * 0.32; box(G, mat(['#f2c14e', '#4f8fd6', '#9b6ad6', '#3fb3a3', '#ffffff'][i % 5]), x, TOP, z, 0.022, 0.006, 0.022, 0, { cast: false }); }
// NINE party bowls along the back edge: chips, pretzels, popcorn, cheese puffs, tortilla chips … last night's leftovers
export const BZ = -1.86, BR = 0.085, BH = 0.07;
export const BX = Array.from({ length: 9 }, (_, i) => -1.32 + i * 0.26);
const bowlCols = ['#f4efe4', '#4f8fd6', '#f2c14e', '#e8483f', '#3fb3a3', '#9b6ad6', '#f4efe4', '#e8833a', '#4f8fd6'];
const fillKinds = ['chip', 'pretz', 'pop', 'puff', 'tort', 'chip', 'pop', 'pretz', 'chip'];
export const BOWLS = BX.map((x, i) => { const b = new THREE.Group(); G.add(b); b.position.set(x, TOP, BZ);
  add(b, new THREE.CylinderGeometry(BR, BR * 0.62, BH, 28, 1, true), mat(bowlCols[i], null, DS), 0, BH / 2, 0);
  add(b, new THREE.CylinderGeometry(BR * 0.62, BR * 0.62, 0.006, 24), mat(bowlCols[i]), 0, 0.003, 0);
  add(b, new THREE.TorusGeometry(BR, 0.006, 6, 28), mat(bowlCols[i]), 0, BH, 0, { rx: Math.PI / 2 });
  const k = fillKinds[i], col = { chip: '#f2c14e', pretz: '#a8622e', pop: '#fff6dc', puff: '#f08a2c', tort: '#e9c46a' }[k];
  const heap = add(b, new THREE.SphereGeometry(BR * 0.92, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), mat(k === 'pop' ? '#f1e2bf' : k === 'pretz' ? '#8a4e22' : '#e0a73a'), 0, BH - 0.03, 0); heap.scale.y = 0.45;
  for (let j = 0; j < 9; j++) { const a = j * 2.4 + i, r = (j % 3) * 0.024, y = BH + 0.004 + 0.01 * (2 - (j % 3)), x2 = r * Math.cos(a), z2 = r * Math.sin(a);
    if (k === 'pop') add(b, new THREE.SphereGeometry(0.017, 8, 6), mat(col), x2, y, z2);
    else if (k === 'puff') add(b, new THREE.CapsuleGeometry(0.008, 0.03, 4, 8), mat(col), x2, y, z2, { rz: a, rx: 1.2 });
    else if (k === 'pretz') add(b, new THREE.TorusGeometry(0.016, 0.005, 6, 12), mat(col), x2, y, z2, { rx: 1.2 + 0.3 * Math.sin(a), ry: a });
    else add(b, new THREE.CylinderGeometry(0.02, 0.02, 0.004, k === 'tort' ? 3 : 14), mat(col), x2, y, z2, { rx: 0.5 * Math.sin(a), rz: 0.5 * Math.cos(a) }); }
  b.hat = partyHat(b, 0.62, i, 0.0, BH + 0.02, 0.0); b.hat.rotation.z = 0.12 * Math.sin(i * 1.9); b.hat.visible = false;
  return b; });
// spare party hats lying on their sides on the cloth (front edge)
for (const [x, z, mi, rz] of [[-1.2, -1.45, 2, 1.57], [0.6, -1.5, 3, -1.57]]) partyHat(G, 1, mi, x, TOP + 0.06, z, { rz, ry: 0.4 });
// ---- the two cups: origin at the base centre, axis up ----
const label = (k, base, band, word, wc) => ctex('nyCup' + k, 256, 128, (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h); g.fillStyle = band; g.fillRect(0, h * 0.3, w, h * 0.4);
  for (const x of [w * 0.25, w * 0.75]) { if (word === 'berry') { g.fillStyle = '#e8483f'; g.beginPath(); g.moveTo(x - 16, h / 2 - 10); g.quadraticCurveTo(x, h / 2 + 30, x + 16, h / 2 - 10); g.closePath(); g.fill(); g.fillStyle = '#3f8f4f'; g.fillRect(x - 10, h / 2 - 16, 20, 7); }
    else { g.fillStyle = wc; g.beginPath(); g.arc(x, h / 2, 14, 0, 7); g.fill(); g.fillStyle = '#e8483f'; g.beginPath(); g.arc(x, h / 2, 7, 0, 7); g.fill(); } } });
function cup(kind) { const c = new THREE.Group(); G.add(c); c.visible = false;
  if (kind === 'yop') { // pink cone cup (wide base, narrow mouth), foil lid peeled back, empty
    add(c, new THREE.CylinderGeometry(0.03, 0.046, 0.11, 24, 1, true), mat('#ffffff', label('y2', '#f6a8bd', '#ffffff', 'berry', '#d6335c'), DS), 0, 0.055, 0);
    add(c, new THREE.CylinderGeometry(0.046, 0.046, 0.004, 24), mat('#f6a8bd'), 0, 0.002, 0);
    add(c, new THREE.CylinderGeometry(0.03, 0.03, 0.003, 20), mat('#fbe3ea'), 0, 0.02, 0);
    add(c, new THREE.TorusGeometry(0.03, 0.004, 6, 24), mat('#f6a8bd'), 0, 0.11, 0, { rx: Math.PI / 2 });
    const lid = new THREE.Group(); c.add(lid); lid.position.set(0, 0.112, -0.03); lid.rotation.x = 1.2;   // foil lid hinged on the back of the rim, peeled up
    add(lid, new THREE.BoxGeometry(0.064, 0.003, 0.064), mat('#d9dde3'), 0, 0, -0.032);
  } else {              // navy straight cup with a white band; open, yogurt surface (level set per frame)
    add(c, new THREE.CylinderGeometry(0.047, 0.04, 0.085, 24, 1, true), mat('#ffffff', label('o2', '#1f2a5a', '#ffffff', 'dot', '#1f2a5a'), DS), 0, 0.0425, 0);
    add(c, new THREE.CylinderGeometry(0.04, 0.04, 0.004, 24), mat('#1f2a5a'), 0, 0.002, 0);
    add(c, new THREE.TorusGeometry(0.047, 0.004, 6, 24), mat('#1f2a5a'), 0, 0.085, 0, { rx: Math.PI / 2 });
    c.surf = add(c, new THREE.CylinderGeometry(0.044, 0.044, 0.004, 24), mat('#fbe6ee'), 0, 0.075, 0);
  }
  return c; }
export const YOP = cup('yop'), OIK = cup('oik');
export const SETS = { party: { group: G, light: { dir: [-0.45, 0.85, 0.6], tgt: [-0.3, 0, -1.8], lit: [1.45, 1.36, 1.22], shade: [0.56, 0.52, 0.62], lift: [0.04, 0.035, 0.05], bg: '#cfe9fb', sat: 1.05, tint: '#fffaf0' } } };
const pose = (o, p) => { o.visible = !!p; if (!p) return; o.position.set(p.p[0], p.p[1], p.p[2]); o.rotation.set(p.rx || 0, p.ry || 0, p.rz || 0); };
export function setWorld(st) {
  pose(YOP, st.yop); pose(OIK, st.oik);
  if (st.oik && OIK.surf) { const lv = st.oik.level ?? 1; OIK.surf.position.y = 0.02 + 0.055 * lv; }
  BOWLS.forEach((b) => (b.hat.visible = !!st.hats));
}
