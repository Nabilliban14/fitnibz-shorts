// Grandpa's Secret Is Ice Cream (Dec 29, bone-health) — grandparents' day kitchen (sets.js makeHome, x 0) + a classroom front (x 50).
// Hero props (3D, one look everywhere): Grandpa's nightly bowl of ice cream on the table (scoops shrink bite by bite), the
// Enlightened pint (props.js pint('enl'), same purple/yellow as the phone icon 'enl'), Lily's report (cover with the title).
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import * as P from './paint.js';
import { ctex } from './paint.js';
import { makeHome } from './sets.js';
import { pint } from './props.js';
export const TEXTPROPS = [];
const home = makeHome(0, false);
// ---------------- classroom front (x 50) ----------------
export const CX = 50;
const C = new THREE.Group(); C.position.set(CX, 0, 0); scene.add(C);
const cyl = (g, r0, r1, h, c, x, y, z, o = {}) => add(g, new THREE.CylinderGeometry(r0, r1, h, 20), typeof c === 'string' ? mat(c) : c, x, y + h / 2, z, o);
box(C, mat('#ffffff', P.wood('#c9955f', '#6b4423', 'clfloor')), -6, -0.1, -3.4, 12, 0.1, 9, 1.2, { cast: false });
box(C, mat('#ffffff', P.plaster('#cfe6d2', 'clwall')), -6, 0, -3.6, 12, 3.2, 0.2, 2.5, { cast: false });
box(C, mat('#ffffff', P.plaster('#bcd9c1', 'clwall2')), -6.2, 0, -3.6, 0.2, 3.2, 9, 2.5, { cast: false });
box(C, mat('#ffffff', P.plaster('#bcd9c1', 'clwall2')), 6, 0, -3.6, 0.2, 3.2, 9, 2.5, { cast: false });
box(C, mat('#f6f3ec'), -6, 3.2, -3.6, 12, 0.1, 9, 0, { cast: false });
box(C, mat('#7a5532'), -6, 0, -3.4, 12, 0.12, 0.04, 0, { cast: false }); // baseboard (4 cm proud)
// chalkboard: wood frame on the wall, green board 4 cm proud of the frame, chalk doodles (a bone, a smiley sun, lines) — no lettering
const chalk = ctex('chalkboard', 1024, 512, (g, w, h) => {
  g.fillStyle = '#2f5d4a'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(255,255,255,${0.02 + 0.03 * ((i * 37) % 7) / 7})`; g.beginPath(); g.ellipse((i * 173) % w, (i * 97) % h, 80, 30, 0.3, 0, 7); g.fill(); }
  g.strokeStyle = 'rgba(245,245,235,0.85)'; g.lineWidth = 9; g.lineCap = 'round';
  // bone doodle
  const bone = (x, y, s) => { g.beginPath(); g.moveTo(x - 90 * s, y); g.lineTo(x + 90 * s, y); g.moveTo(x - 90 * s, y + 34 * s); g.lineTo(x + 90 * s, y + 34 * s); g.stroke();
    for (const [a, b] of [[-1, 0], [-1, 34], [1, 0], [1, 34]]) { g.beginPath(); g.arc(x + a * 104 * s, y + b * s, 20 * s, 0, 7); g.stroke(); } };
  bone(300, 220, 1.3);
  g.beginPath(); g.arc(760, 200, 60, 0, 7); g.stroke(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; g.beginPath(); g.moveTo(760 + Math.cos(a) * 80, 200 + Math.sin(a) * 80); g.lineTo(760 + Math.cos(a) * 110, 200 + Math.sin(a) * 110); g.stroke(); }
  g.beginPath(); g.arc(740, 190, 6, 0, 7); g.arc(780, 190, 6, 0, 7); g.stroke(); g.beginPath(); g.arc(760, 205, 26, 0.3, Math.PI - 0.3); g.stroke();
  g.lineWidth = 6; for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(120, 380 + i * 40); g.lineTo(520 - i * 90, 380 + i * 40); g.stroke(); }
  g.fillStyle = 'rgba(245,245,235,0.6)'; g.fillRect(860, 470, 70, 16);
});
box(C, mat('#8a5a32'), -1.7, 0.95, -3.4, 3.4, 1.5, 0.04, 0, { cast: false });
add(C, new THREE.PlaneGeometry(3.2, 1.3), flat('#ffffff', chalk), 0, 1.7, -3.32, { cast: false, recv: false });
box(C, mat('#8a5a32'), -1.7, 0.95, -3.36, 3.4, 0.05, 0.12, 0, {}); // chalk tray
// bulletin board with coloured papers (left) + a window (right)
box(C, mat('#c98a4a'), -4.3, 1.0, -3.4, 1.8, 1.2, 0.04, 0, { cast: false });
for (let i = 0; i < 6; i++) box(C, mat(['#ffd84a', '#f06ea9', '#4f8fd6', '#ffffff', '#7cc36a', '#f2a02c'][i]), -4.15 + (i % 3) * 0.55, 1.15 + Math.floor(i / 3) * 0.5, -3.32, 0.4, 0.38, 0.02, 0, { cast: false });
box(C, mat('#ffffff'), 2.5, 1.1, -3.4, 1.4, 1.3, 0.04, 0, { cast: false });
add(C, new THREE.PlaneGeometry(1.25, 1.15), flat('#ffffff', P.cityDay()), 3.2, 1.75, -3.32, { cast: false, recv: false });
box(C, mat('#ffffff'), 3.17, 1.1, -3.29, 0.06, 1.3, 0.04, 0, { cast: false });
// teacher's desk (x 0.35..1.55, z -1.25..-0.6, top 0.76): wood top, front modesty panel, apple, a stack of reports, a pencil cup
export const DESK = { x0: 0.25, x1: 1.55, z0: -1.25, z1: -0.6, top: 0.76 };
const dw = mat('#ffffff', P.wood('#b07a4a', '#5a3b22', 'cldesk'));
box(C, dw, DESK.x0, DESK.top - 0.05, DESK.z0, DESK.x1 - DESK.x0, 0.05, DESK.z1 - DESK.z0, 0.8);
box(C, mat('#8a5a32'), DESK.x0 + 0.03, 0, DESK.z1 - 0.06, DESK.x1 - DESK.x0 - 0.06, DESK.top - 0.05, 0.04);
for (const x of [DESK.x0 + 0.03, DESK.x1 - 0.07]) box(C, mat('#8a5a32'), x, 0, DESK.z0 + 0.03, 0.04, DESK.top - 0.05, DESK.z1 - DESK.z0 - 0.06);
add(C, new THREE.SphereGeometry(0.05, 16, 10), mat('#e8483f'), 1.3, DESK.top + 0.045, -0.85);
add(C, new THREE.CylinderGeometry(0.006, 0.006, 0.03, 6), mat('#5a3b22'), 1.3, DESK.top + 0.1, -0.85);
for (let i = 0; i < 4; i++) box(C, mat(['#ffffff', '#fff6dc', '#ffffff', '#f4f1ea'][i]), 0.95 + 0.01 * (i % 2), DESK.top + i * 0.012, -1.05, 0.24, 0.012, 0.3, 0, {});
cyl(C, 0.04, 0.035, 0.11, '#4f8fd6', 0.5, DESK.top, -1.05); for (const [dx, c] of [[-0.012, '#f2c14e'], [0.014, '#e8483f']]) add(C, new THREE.CylinderGeometry(0.005, 0.005, 0.14, 6), mat(c), 0.5 + dx, DESK.top + 0.14, -1.05, { rz: dx * 8 });
// a couple of kids' desks in the foreground-left, chairs tucked
for (const [x, z] of [[-1.5, -0.2], [-2.6, -1.4]]) { box(C, mat('#ffffff', P.wood('#d9b28a', '#7a5532', 'clkd')), x - 0.35, 0.62, z - 0.25, 0.7, 0.04, 0.5, 0.8);
  for (const [a, b] of [[-0.32, -0.22], [0.28, -0.22], [-0.32, 0.18], [0.28, 0.18]]) box(C, mat('#5b6270'), x + a, 0, z + b, 0.04, 0.62, 0.04); }
const classroom = { group: C, light: { dir: [-0.45, 0.8, 0.55], tgt: [0, 0, -1.0], lit: [1.44, 1.38, 1.24], shade: [0.64, 0.64, 0.8], lift: [0.03, 0.03, 0.05], bg: '#cfe6d2', sat: 1.05, tint: '#ffffff' } };
// ---------------- hero props ----------------
// Grandpa's nightly ice cream: white bowl, three scoops (choc, vanilla, choc) that shrink bite by bite (st.bowl = {p, left 0..1})
const BOWL = new THREE.Group(); scene.add(BOWL);
add(BOWL, new THREE.CylinderGeometry(0.1, 0.065, 0.07, 28, 1, true), mat('#f4f6f8', null, { side: THREE.DoubleSide }), 0, 0.035, 0);
add(BOWL, new THREE.CylinderGeometry(0.065, 0.065, 0.006, 28), mat('#f4f6f8'), 0, 0.003, 0);
add(BOWL, new THREE.TorusGeometry(0.1, 0.006, 6, 32), mat('#4f8fd6'), 0, 0.07, 0, { rx: Math.PI / 2 });
const SCOOPS = [[-0.035, '#6b3e22', 0.012], [0.035, '#f4ecd8', -0.01], [0.0, '#6b3e22', 0.03]].map(([dx, c, dz], i) => add(BOWL, new THREE.SphereGeometry(0.042, 16, 12), mat(c), dx, 0.07 + (i === 2 ? 0.012 : 0), dz));
// Enlightened pint (same colours as the phone icon); lid off while he eats from it
export const PINT = pint('enl'); scene.add(PINT); PINT.children[1].visible = false;
const PFILL = add(PINT, new THREE.CylinderGeometry(0.049, 0.049, 0.008, 24), mat('#6b3e22'), 0, 0.1, 0);
// Lily's report: card-stock cover (0.30 x 0.40 m) with the title; texture built on first use (fonts loaded by then)
const REP = new THREE.Group(); scene.add(REP);
const repBack = add(REP, new THREE.BoxGeometry(0.3, 0.4, 0.008), mat('#4f8fd6'), 0, 0, -0.006);
let repFace = null;
function coverTex() {
  return ctex('reportCover', 600, 800, (g, w, h) => {
    g.fillStyle = '#fff6dc'; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#4f8fd6'; g.lineWidth = 18; g.strokeRect(20, 20, w - 40, h - 40);
    g.strokeStyle = '#f2c14e'; g.lineWidth = 6; g.setLineDash([18, 12]); g.strokeRect(46, 46, w - 92, h - 92); g.setLineDash([]);
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#2a1630';
    g.font = '60px Archivo'; ["Grandpa's", 'Secret Is', 'Still', 'Ice Cream.'].forEach((l, i) => g.fillText(l, w / 2, 130 + i * 74));
    g.fillStyle = '#e8483f'; g.font = '54px Archivo'; g.fillText('Kind Of.', w / 2, 438);
    // crayon pint + spoon
    g.save(); g.translate(w / 2, 600); g.scale(0.75, 0.75); g.translate(-w / 2, -560);
    const px = w / 2 - 20, py = 560; g.lineWidth = 6; g.strokeStyle = '#2a1630';
    g.fillStyle = '#2a1630'; g.beginPath(); g.moveTo(px - 70, py); g.lineTo(px + 70, py); g.lineTo(px + 58, py + 130); g.lineTo(px - 58, py + 130); g.closePath(); g.fill();
    g.fillStyle = '#f2c14e'; g.fillRect(px - 64, py + 45, 128, 36);
    g.fillStyle = '#6b3e22'; g.beginPath(); g.ellipse(px, py, 70, 14, 0, 0, 7); g.fill(); g.stroke();
    g.strokeStyle = '#9aa3ad'; g.lineWidth = 10; g.lineCap = 'round'; g.beginPath(); g.moveTo(px + 30, py - 10); g.lineTo(px + 95, py - 85); g.stroke();
    g.fillStyle = '#9aa3ad'; g.beginPath(); g.ellipse(px + 104, py - 96, 20, 13, -0.8, 0, 7); g.fill(); g.restore();
    g.fillStyle = '#4f8fd6'; g.font = '34px Archivo'; g.fillText('by Lily', w / 2, 735);
  });
}
REP.visible = false;
export const SETS = { home, classroom };
/** st.bowl = {p:[x,y,z], left 0..1} | null ; st.pint = {p, ry, fill 0..1} | null ; st.rep = {p, ry, rz, s} | null */
export function setWorld(st) {
  home.update(st);
  BOWL.visible = !!st.bowl; if (st.bowl) { BOWL.position.set(...st.bowl.p); const L = st.bowl.left ?? 1; SCOOPS.forEach((m, i) => { const k = Math.max(0, Math.min(1, L * 3 - (2 - i))); m.visible = k > 0.02; m.scale.setScalar(0.35 + 0.65 * k); }); }
  PINT.visible = !!st.pint; if (st.pint) { PINT.position.set(...st.pint.p); PINT.rotation.set(st.pint.rx || 0, st.pint.ry || 0, st.pint.rz || 0); PFILL.position.y = 0.1 - 0.03 * (1 - (st.pint.fill ?? 1)); }
  if (!repFace) { repFace = add(REP, new THREE.PlaneGeometry(0.29, 0.39), flat('#ffffff', coverTex()), 0, 0, 0.0, { cast: false, recv: false }); TEXTPROPS.push({ name: 'report', set: 'classroom', obj: repFace }); TEXTPROPS.push({ name: 'reportH', set: 'home', obj: repFace }); }
  REP.visible = !!st.rep; if (st.rep) { REP.position.set(...st.rep.p); REP.rotation.set(0, st.rep.ry || 0, st.rep.rz || 0); REP.scale.setScalar(st.rep.s || 1); }
}
