// Thirty-Eight Trillion on Strike — Leo's standing desk (x 0) + the gut city (x 100): a pink tunnel town of tiny microbe workers.
import * as THREE from 'three';
import { scene, mat, flat, box, add } from './engine.js';
import * as P from './paint.js';
import { ctex } from './paint.js';

// ---------------- Leo's standing desk ----------------
export const desk = new THREE.Group(); scene.add(desk);
export const DESKY = 1.0, DESKZ = -1.2, DESKX = -0.65; // standing desk on Leo's left (Leo at x 0.32, z -1.1)
const canTex = ctex('nrgcan', 256, 128, (q, w, h) => { q.fillStyle = '#1f2233'; q.fillRect(0, 0, w, h); q.fillStyle = '#7dff5a'; q.beginPath(); q.moveTo(120, 8); q.lineTo(92, 70); q.lineTo(126, 66); q.lineTo(108, 122); q.lineTo(162, 50); q.lineTo(128, 54); q.lineTo(150, 8); q.closePath(); q.fill(); q.fillRect(0, h * 0.86, w, h * 0.06); q.strokeStyle = '#2a1630'; q.lineWidth = 6; q.strokeRect(0, 0, w, h); });
export const CANS = [[-0.56, DESKZ + 0.05], [-0.42, DESKZ + 0.12], [-0.28, DESKZ + 0.02]];
const cans = CANS.map(([x, z]) => { const g = new THREE.Group(); desk.add(g); g.position.set(x, DESKY + 0.01, z);
  add(g, new THREE.CylinderGeometry(0.036, 0.036, 0.17, 20), [flat('#ffffff', canTex), mat('#c9ccd2'), mat('#c9ccd2')], 0, 0.085, 0); return g; });
const KEFIR = new THREE.Group(); desk.add(KEFIR); KEFIR.position.set(-0.12, DESKY + 0.01, DESKZ + 0.24);
add(KEFIR, new THREE.CylinderGeometry(0.05, 0.05, 0.17, 20), mat('#ffffff'), 0, 0.085, 0);
add(KEFIR, new THREE.CylinderGeometry(0.052, 0.052, 0.05, 20), mat('#2f6fb3'), 0, 0.09, 0);
add(KEFIR, new THREE.CylinderGeometry(0.03, 0.04, 0.04, 16), mat('#ffffff'), 0, 0.19, 0);
add(KEFIR, new THREE.CylinderGeometry(0.031, 0.031, 0.03, 16), mat('#2f6fb3'), 0, 0.225, 0);
const KIMJ = new THREE.Group(); desk.add(KIMJ); KIMJ.position.set(-0.62, DESKY + 0.01, DESKZ + 0.22);
add(KIMJ, new THREE.CylinderGeometry(0.06, 0.06, 0.15, 20), mat('#e2553a'), 0, 0.075, 0);
add(KIMJ, new THREE.CylinderGeometry(0.062, 0.062, 0.05, 20), mat('#fff1d6'), 0, 0.07, 0);
add(KIMJ, new THREE.CylinderGeometry(0.064, 0.064, 0.03, 20), mat('#f4f1ea'), 0, 0.165, 0);
{
  const G = desk;
  box(G, mat('#ffffff', P.wood('#c9a77e', '#6a4a2e', 'lfloor')), -5, -0.1, -2.6, 10, 0.1, 8, 1.2, { cast: false });
  box(G, mat('#ffffff', P.plaster('#bfe0f0', 'lwall')), -5, 0, -2.8, 10, 3.1, 0.2, 2.5, { cast: false });
  box(G, mat('#ffffff', P.plaster('#a9d2e6', 'lwall2')), -5.2, 0, -2.8, 0.2, 3.1, 8, 2.5, { cast: false });
  box(G, mat('#ffffff', P.plaster('#a9d2e6', 'lwall2')), 5, 0, -2.8, 0.2, 3.1, 8, 2.5, { cast: false });
  box(G, mat('#f6f3ec'), -5, 3.0, -2.8, 10, 0.12, 8, 0, { cast: false });
  box(G, mat('#ffffff', P.carpet('#e9b44c')), -1.6, 0, -2.0, 3.2, 0.006, 2.6, 2, { cast: false });
  // window (frame ≥3 cm in front of the wall face at z -2.6)
  box(G, mat('#f4f1ea'), -2.4, 1.05, -2.64, 1.7, 1.3, 0.08, 0, { cast: false });
  add(G, new THREE.PlaneGeometry(1.5, 1.1), flat('#ffffff', P.cityDay()), -1.55, 1.7, -2.52, { cast: false, recv: false });
  box(G, mat('#f4f1ea'), -1.58, 1.05, -2.5, 0.06, 1.3, 0.06, 0, { cast: false });
  // poster + clock
  add(G, new THREE.PlaneGeometry(0.6, 0.8), mat('#ffffff', P.poster('#e8483f', '#f2c14e', '#2a9d8f')), 1.55, 1.75, -2.55, { cast: false });
  add(G, new THREE.CircleGeometry(0.2, 40), flat('#ffffff', P.clockFace(12, 15)), 0.55, 2.35, -2.55, { cast: false, recv: false });
  add(G, new THREE.TorusGeometry(0.2, 0.024, 8, 40), mat('#2a2230'), 0.55, 2.35, -2.55);
  // shelf with books + plant
  box(G, mat('#ffffff', P.wood('#b9875a', '#5a3b22', 'shelf')), 2.3, 0, -2.55, 1.2, 1.6, 0.4, 0.6);
  for (let i = 0; i < 9; i++) box(G, mat(['#e8483f', '#4f8fd6', '#f2c14e', '#56a85e', '#c39be0'][i % 5]), 2.38 + i * 0.115, 1.6, -2.45, 0.09, 0.22 + 0.06 * (i % 3), 0.24);
  add(G, new THREE.CylinderGeometry(0.2, 0.16, 0.38, 16), mat('#c4673f'), -3.3, 0.19, -2.2);
  for (let i = 0; i < 7; i++) add(G, new THREE.SphereGeometry(0.2, 10, 8), mat(i % 2 ? '#3f8f4f' : '#56a85e'), -3.3 + 0.18 * Math.cos(i * 0.9), 0.58 + 0.12 * (i % 3), -2.2 + 0.18 * Math.sin(i * 0.9));
  // standing desk: top + two frame legs + laptop (screen turned toward Leo on the right)
  box(G, mat('#ffffff', P.wood('#f0dcc0', '#8a6a45', 'ldesk')), DESKX - 0.6, DESKY - 0.04, DESKZ - 0.32, 1.2, 0.05, 0.64, 0.8);
  const leg = mat('#3b3f52');
  for (const sx of [-0.5, 0.44]) { box(G, leg, DESKX + sx, 0, DESKZ - 0.04, 0.06, DESKY - 0.04, 0.08); box(G, leg, DESKX + sx - 0.02, 0, DESKZ - 0.3, 0.1, 0.04, 0.6); }
  box(G, mat('#4a4f5c'), -0.44, DESKY + 0.01, DESKZ - 0.2, 0.28, 0.02, 0.36);
  add(G, new THREE.BoxGeometry(0.015, 0.24, 0.36), mat('#4a4f5c'), -0.46, DESKY + 0.13, DESKZ - 0.02, { rz: -0.22 });
}

// ---------------- the gut city ----------------
export const gut = new THREE.Group(); gut.position.set(100, 0, 0); scene.add(gut);
const FSIGN = [];
const signTex = (text, bg, fg = '#2a1630') => ctex('gs' + text + bg + fg, 512, 320, (g, w, h) => {
  g.fillStyle = bg; g.fillRect(0, 0, w, h); g.strokeStyle = '#2a1630'; g.lineWidth = 18; g.strokeRect(9, 9, w - 18, h - 18);
  g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
  const lines = text.split('|'); const size = lines.length > 1 ? 100 : 130;
  lines.forEach((l, i) => { let s = size; g.font = `bold ${s}px sans-serif`; while (g.measureText(l).width > w - 60) { s -= 4; g.font = `bold ${s}px sans-serif`; } g.fillText(l, w / 2, h / 2 + (i - (lines.length - 1) / 2) * size * 1.08 + 6); });
});
{
  const G = gut;
  box(G, mat('#ffffff', P.plaster('#f4a9b8', 'gutfloor')), -8, -0.1, -20, 16, 0.1, 26, 4, { cast: false });
  add(G, new THREE.CylinderGeometry(4.2, 4.2, 26, 40, 1, true), mat('#f7b9c6', null, { side: THREE.BackSide }), 0, 2.0, -7, { rx: Math.PI / 2, cast: false });
  for (let i = 0; i < 7; i++) add(G, new THREE.TorusGeometry(4.0, 0.22, 10, 48), mat('#ee9aac'), 0, 2.0, 3 - i * 3.2, { cast: false });
  add(G, new THREE.CircleGeometry(4.3, 40), mat('#e88aa0'), 0, 2.0, -19.5, { cast: false });
  const villus = (x, z, h, c) => { add(G, new THREE.CapsuleGeometry(0.14, h, 6, 12), mat(c), x, h / 2 + 0.14, z); add(G, new THREE.SphereGeometry(0.17, 14, 10), mat('#ffd3dc'), x, h + 0.22, z); };
  for (let i = 0; i < 9; i++) for (const sd of [-1, 1]) villus(sd * (2.6 + 0.35 * ((i * 7) % 3)), 1.0 - i * 1.6, 0.9 + 0.5 * ((i * 5) % 3), i % 2 ? '#f08aa2' : '#f59fb2');
  const house = (x, z, w, h, c, roof) => { box(G, mat(c), x - w / 2, 0, z - w / 2, w, h, w); add(G, new THREE.ConeGeometry(w * 0.78, w * 0.6, 4), mat(roof), x, h + w * 0.3, z, { ry: Math.PI / 4 });
    box(G, mat('#2a1630'), x - 0.08, 0, z + w / 2, 0.16, 0.28, 0.04, 0, { cast: false });
    for (const dx of [-w * 0.28, w * 0.28]) box(G, mat('#fff3b0'), x + dx - 0.07, h * 0.55, z + w / 2, 0.14, 0.14, 0.04, 0, { cast: false }); };
  [[-1.75, -3.4, 0.8, 0.9, '#bde3d7', '#4f8fd6'], [1.75, -3.6, 0.85, 1.0, '#fff1c9', '#e8483f'], [-2.2, -5.6, 0.9, 1.2, '#d9c8f2', '#56a85e'], [2.1, -6.0, 0.8, 0.8, '#cfe6f7', '#f2a02c'],
    [-1.2, -8.4, 0.9, 1.0, '#ffe0b8', '#c39be0'], [1.4, -8.9, 1.0, 1.3, '#d7f0c4', '#e8483f']].forEach((h) => house(...h));
  // the factory behind the picket line ("GUT WORKS"), front face z -3.4
  box(G, mat('#c9b8e8'), -0.95, 0, -4.4, 1.9, 1.5, 1.0);
  add(G, new THREE.CylinderGeometry(0.16, 0.2, 1.1, 16), mat('#a993d6'), 0.62, 2.05, -4.0);
  FSIGN.push(box(G, mat('#ffffff'), -0.64, 1.12, -3.4, 1.28, 0.32, 0.04, 0, { cast: false }));
  FSIGN.push(add(G, new THREE.PlaneGeometry(1.2, 0.26), flat('#ffffff', signTex('GUT WORKS', '#ffd84a')), 0, 1.28, -3.325, { cast: false, recv: false }));
  // foreground: soft bubbles + little villus sprouts on the street so the floor isn't empty
  for (let i = 0; i < 16; i++) { const x = -1.6 + ((i * 0.73) % 3.4), z = 1.6 - ((i * 0.41) % 2.6), r = 0.05 + 0.04 * ((i * 3) % 4) / 3;
    add(G, new THREE.SphereGeometry(r, 14, 10), mat(['#ffd3dc', '#f8c1cf', '#fde4ea', '#f6a8bb'][i % 4]), x, r * 0.8, z); }
  for (let i = 0; i < 6; i++) { const x = [-1.45, 1.55, -1.2, 1.3, -0.6, 0.9][i], z = [0.9, 0.6, 0.0, -0.2, 1.4, 1.2][i]; add(G, new THREE.CapsuleGeometry(0.06, 0.18, 4, 10), mat('#f08aa2'), x, 0.15, z); add(G, new THREE.SphereGeometry(0.075, 12, 8), mat('#ffd3dc'), x, 0.29, z); }
  for (const dx of [-0.55, 0.55]) box(G, mat('#fff3b0'), dx - 0.15, 0.55, -3.4, 0.3, 0.3, 0.04, 0, { cast: false });
  box(G, mat('#7a5aa0'), -0.25, 0, -3.4, 0.5, 0.7, 0.04, 0, { cast: false });
}

// ---------------- microbe workers ----------------
const DARK = '#2a1630';
export class Microbe {
  constructor(parent, { col, shape = 'round', size = 0.2, band = null, spots = null }) {
    this.g = new THREE.Group(); parent.add(this.g); this.size = size; this.shape = shape;
    const s = size; this.body = new THREE.Group(); this.g.add(this.body);
    if (shape === 'rod') add(this.body, new THREE.CapsuleGeometry(s * 0.7, s * 1.1, 8, 16), mat(col), 0, s * 1.25, 0);
    else { const m = add(this.body, new THREE.SphereGeometry(s, 24, 16), mat(col), 0, s * 0.95, 0); m.scale.set(1.08, 0.95, 0.9); }
    if (band) add(this.body, new THREE.CylinderGeometry(s * (shape === 'rod' ? 0.73 : 1.0), s * (shape === 'rod' ? 0.73 : 1.0), s * 0.3, 24), mat(band), 0, s * (shape === 'rod' ? 0.75 : 0.62), 0, { cast: false });
    if (spots) for (let i = 0; i < 4; i++) { const a = -2.2 + i * 1.3; add(this.body, new THREE.SphereGeometry(s * 0.13, 10, 8), mat(spots), s * 0.95 * Math.sin(a), s * (0.55 + 0.3 * (i % 2)), s * 0.75 * Math.cos(a) - 0.1 * s); }
    this.ey = shape === 'rod' ? s * 1.62 : s * 1.12; const ez = shape === 'rod' ? s * 0.66 : s * 0.8;
    this.eyes = [-1, 1].map((sd) => { const e = add(this.body, new THREE.SphereGeometry(s * 0.2, 14, 10), mat('#ffffff'), sd * s * 0.3, this.ey, ez);
      add(e, new THREE.SphereGeometry(s * 0.11, 12, 8), mat(DARK), 0, 0, s * 0.12); return e; });
    this.brows = [-1, 1].map((sd) => add(this.body, new THREE.BoxGeometry(s * 0.34, s * 0.07, s * 0.08), mat(DARK), sd * s * 0.3, this.ey + s * 0.3, ez + s * 0.04));
    this.mouth = add(this.body, new THREE.TorusGeometry(s * 0.17, s * 0.045, 8, 16, Math.PI), mat(DARK), 0, this.ey - s * 0.42, ez + s * 0.04);
    this.legs = [-1, 1].map((sd) => add(this.g, new THREE.CylinderGeometry(s * 0.09, s * 0.09, s * 0.3, 8), mat(DARK), sd * s * 0.4, s * 0.12, 0));
    this.signs = [];
  }
  holdSign(tex, w = 0.6, h = 0.375) {
    const S = new THREE.Group(); this.g.add(S);
    add(S, new THREE.CylinderGeometry(0.018, 0.018, 0.75, 8), mat('#9a6a3a'), 0, 0.375, 0);
    add(S, new THREE.BoxGeometry(w, h, 0.03), [mat('#f4f1ea'), mat('#f4f1ea'), mat('#f4f1ea'), mat('#f4f1ea'), flat('#ffffff', tex), mat('#f4f1ea')], 0, 0.75 + h / 2, 0.035);
    S.position.set(this.size * 1.05, this.size * 0.55, 0.06); this.signs.push(S); return S;
  }
  /** x, y, z, hop 0..1, mood 'angry' | 'happy' | 'calm', sign (index, -1 none), signUp 0..1, sc scale */
  pose({ x = 0, y = 0, z = 0, hop = 0, mood = 'calm', signUp = 1, sign = 0, sc = 1, vis = true }) {
    this.g.visible = vis; if (!vis) return; const s = this.size;
    this.g.position.set(x, y + hop * s * 0.9, z); this.g.scale.setScalar(sc);
    const sq = hop < 0.05 ? 0.94 : 1.0; this.body.scale.set(1 / Math.sqrt(sq), sq, 1 / Math.sqrt(sq));
    const ang = mood === 'angry' ? 0.45 : mood === 'happy' ? -0.25 : 0;
    this.brows[0].rotation.z = -ang; this.brows[1].rotation.z = ang;
    this.mouth.rotation.z = mood === 'happy' ? Math.PI : 0; this.mouth.position.y = this.ey - s * (mood === 'happy' ? 0.3 : 0.45);
    this.signs.forEach((S, i) => { S.visible = i === sign && signUp > 0.04; if (S.visible) { S.rotation.z = 0; S.position.y = s * 0.55 - (1 - signUp) * 1.05; } });
  }
}
export const SIGNS = { strike: signTex('ON|STRIKE', '#ffffff', '#e8483f'), send: signTex('SEND|REINFORCEMENTS', '#ffd84a'), backup: signTex('WE WANT|BACKUP', '#ffffff', '#2f6fb3'), tril: signTex('38 TRILLION|STRONG', '#7cc36a'),
  welcome: signTex('WELCOME|KEFIR!', '#ffffff', '#2f6fb3'), kim: signTex('KIMCHI|CREW', '#e2553a', '#ffffff'), kraut: signTex('SAUERKRAUT|FRIDAYS', '#ffd84a') };
const COLS = ['#7cc36a', '#c39be0', '#4fb3d9', '#f2c14e', '#f28c5a'];
export const LINEX = [-0.84, -0.42, 0.0, 0.42, 0.84], LINEZ = -1.6;
export const LINE = COLS.map((c, i) => { const m = new Microbe(gut, { col: c, shape: i % 2 ? 'rod' : 'round', size: 0.19 + 0.02 * (i % 3), spots: i === 3 ? '#e9a23b' : null });
  m.holdSign([SIGNS.strike, SIGNS.send, SIGNS.backup, SIGNS.send, SIGNS.tril][i], 0.4, 0.25); return m; });
LINE[2].holdSign(SIGNS.kraut, 0.56, 0.35); // final demand = sign index 1 on the middle worker
LINE[0].holdSign(SIGNS.welcome, 0.4, 0.25); LINE[4].holdSign(SIGNS.welcome, 0.4, 0.25);
export const TOWN = [[-1.55, -2.7, '#a5dc8f'], [1.5, -2.9, '#f8bbd0'], [-2.0, -4.7, '#9fd4ff'], [2.0, -5.1, '#ffd3a0']].map(([x, z, c], i) => ({ m: new Microbe(gut, { col: c, shape: i % 2 ? 'rod' : 'round', size: 0.15 }), x, z }));
export const REIN = [0, 1, 2, 3].map((i) => new Microbe(gut, i < 2 ? { col: '#ffffff', band: '#2f6fb3', size: 0.18 } : { col: '#e2553a', spots: '#7cc36a', size: 0.18 }));
REIN[3].holdSign(SIGNS.kim, 0.44, 0.27);
export const FLOAT = new THREE.Group(); gut.add(FLOAT);
box(FLOAT, mat('#ffd84a'), -0.55, 0.08, -0.3, 1.1, 0.3, 0.6);
for (const sx of [-0.38, 0.38]) for (const sz of [-0.2, 0.2]) add(FLOAT, new THREE.CylinderGeometry(0.09, 0.09, 0.05, 16), mat(DARK), sx, 0.09, sz, { rz: Math.PI / 2 });
add(FLOAT, new THREE.PlaneGeometry(1.0, 0.22), flat('#ffffff', signTex('PARADE', '#e8483f', '#ffffff')), 0, 0.23, 0.335, { cast: false, recv: false });
for (const [dx, c] of [[-0.38, '#e8483f'], [0.38, '#56a85e']]) { add(FLOAT, new THREE.CylinderGeometry(0.004, 0.004, 0.7, 6), mat('#ffffff'), dx, 0.73, -0.15); add(FLOAT, new THREE.SphereGeometry(0.13, 16, 12), mat(c), dx, 1.12, -0.15); }
export const FLOATMB = new Microbe(FLOAT, { col: '#ffffff', band: '#2f6fb3', size: 0.2 });
export const BUNT = new THREE.Group(); gut.add(BUNT);
for (let i = 0; i < 14; i++) { const t = i / 13, x = -2.3 + 4.6 * t, y = 2.6 - 0.35 * Math.sin(Math.PI * t);
  add(BUNT, new THREE.ConeGeometry(0.1, 0.22, 3), mat(['#e8483f', '#ffd84a', '#4f8fd6', '#56a85e'][i % 4]), x, y - 0.12, -2.4, { rx: Math.PI }); }
add(BUNT, new THREE.CylinderGeometry(0.008, 0.008, 4.7, 6), mat(DARK), 0, 2.55, -2.4, { rz: Math.PI / 2 });

export const SETS = {
  desk: { group: desk, light: { dir: [-0.45, 0.85, 0.5], tgt: [0, 0, -1.0], lit: [1.42, 1.38, 1.3], shade: [0.62, 0.62, 0.82], lift: [0.03, 0.035, 0.06], bg: '#bfe0f0', sat: 1.06, tint: '#ffffff' } },
  gut: { group: gut, light: { dir: [-0.3, 0.9, 0.45], tgt: [0, 0, -2.0], lit: [1.4, 1.26, 1.26], shade: [0.78, 0.52, 0.66], lift: [0.05, 0.02, 0.04], bg: '#f7c6cf', sat: 1.08, tint: '#ffffff' } },
};
export function setWorld(st, f) {
  cans.forEach((c, i) => { const t0 = st.cans?.[i]; if (t0 === undefined || f < t0) { c.visible = false; return; } c.visible = true; const u = Math.min(1, Math.max(0, (f - t0) / 7)) - 1, k = Math.max(0.01, u * u * (3.2 * u + 2.2) + 1); c.scale.set(k, k, k); });
  KEFIR.visible = !!st.kefirDesk; KIMJ.visible = !!st.kimDesk;
  const G = st.gut || {};
  LINE.forEach((m, i) => m.pose(G.line ? G.line(i) : { vis: false }));
  TOWN.forEach((t, i) => t.m.pose(G.town === false ? { vis: false } : { x: t.x, z: t.z, hop: Math.max(0, Math.sin(f * 0.16 + i * 1.7)) * 0.35, mood: G.parade ? 'happy' : 'calm', sign: -1 }));
  REIN.forEach((m, i) => m.pose(G.rein ? G.rein(i) : { vis: false }));
  FLOAT.visible = !!G.float; if (G.float) FLOAT.position.set(...G.float);
  if (G.float) FLOATMB.pose({ x: 0, y: 0.38, z: 0, hop: Math.max(0, Math.sin(f * 0.3)) * 0.5, mood: 'happy', sign: -1 });
  BUNT.visible = !!G.bunting;
  FSIGN.forEach((m) => { m.visible = !!G.fsign; });
}
