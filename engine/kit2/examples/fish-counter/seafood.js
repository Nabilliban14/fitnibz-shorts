// Seafood counter (new set, Dec 15 "This Is How Ana Missed Dinner"): tiled back wall with FISH COUNTER sign,
// "CLOSES 9:00 PM" sign, live wall clock, glass display case (front face z -0.9) with fish/fillets/shrimp on ice,
// fishmonger zone behind the case (z ~ -2.0), roll-down shutter (st.shutter 0..1) dropping in front of the case.
// All wall decals sit >= 3 cm in front of the wall face (z -3.0).
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import * as P from './paint.js';
import { ctex } from './paint.js';

const signTex = (key, w, h, bg, fg, text, size) => ctex(key, w, h, (g) => {
  g.fillStyle = bg; g.fillRect(0, 0, w, h); g.fillStyle = fg; g.font = `bold ${size}px sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, w / 2, h / 2 + 4);
  g.strokeStyle = '#2a1630'; g.lineWidth = 10; g.strokeRect(5, 5, w - 10, h - 10);
});
function fish(G, x, y, z, s, body, belly, ry = 0) {
  const F = new THREE.Group(); F.position.set(x, y, z); F.rotation.y = ry; G.add(F);
  const b = add(F, new THREE.SphereGeometry(0.1, 18, 12), mat(body), 0, 0, 0); b.scale.set(1.7 * s, 0.42 * s, 0.6 * s);
  const bl = add(F, new THREE.SphereGeometry(0.1, 16, 10), mat(belly), 0, -0.012 * s, 0.01); bl.scale.set(1.45 * s, 0.3 * s, 0.55 * s);
  add(F, new THREE.ConeGeometry(0.06 * s, 0.09 * s, 3), mat(body), -0.2 * s, 0, 0, { rz: Math.PI / 2 });
  add(F, new THREE.SphereGeometry(0.014 * s, 8, 6), mat('#1c1820'), 0.12 * s, 0.012 * s, 0.045 * s);
  return F;
}
function fillet(G, x, y, z, s = 1) {
  const m = add(G, new THREE.BoxGeometry(0.26 * s, 0.035, 0.11 * s), mat('#f2895a'), x, y, z, { ry: 0.15 });
  for (let i = 0; i < 4; i++) add(G, new THREE.BoxGeometry(0.012, 0.004, 0.1 * s), mat('#ffd9c2'), x - 0.09 * s + i * 0.06 * s, y + 0.019, z, { ry: 0.15 + 0.3 });
  return m;
}
export function makeSeafood(ox = 0) {
  const G = new THREE.Group(); G.position.set(ox, 0, 0); scene.add(G);
  box(G, mat('#ffffff', P.tiles('#e9e4d8', '#bdb4a2', 4)), -6, -0.1, -3.2, 12, 0.1, 10, 2.4, { cast: false });
  box(G, mat('#ffffff', P.tiles('#cfe3ef', '#8fb0c4', 6)), -6, 0, -3.2, 12, 3.4, 0.2, 2.5, { cast: false });
  box(G, mat('#ffffff', P.plaster('#e6eef0', 'sfs')), -6.2, 0, -3.2, 0.2, 3.4, 10, 2.5, { cast: false });
  box(G, mat('#ffffff', P.plaster('#e6eef0', 'sfs')), 6, 0, -3.2, 0.2, 3.4, 10, 2.5, { cast: false });
  box(G, mat('#f6f3ec'), -6, 3.4, -3.2, 12, 0.1, 10, 0, { cast: false });
  for (const x of [-2.5, 0, 2.5]) for (const z of [-1.5, 1.5]) box(G, flat('#fffbea'), x - 0.6, 3.37, z - 0.3, 1.2, 0.02, 0.6, 0, { cast: false });
  // back counter (prep) behind the fishmonger
  box(G, mat('#ffffff', P.cabinet('#dfe4e8')), -2.4, 0, -3.0, 4.8, 0.9, 0.6);
  box(G, mat('#b9c2c9'), -2.45, 0.9, -3.02, 4.9, 0.05, 0.64);
  box(G, mat('#f4f1ea'), -1.0, 0.95, -2.7, 0.5, 0.03, 0.32); // cutting board
  box(G, mat('#ffffff', P.cabinet('#f4f1ea')), 1.2, 0.95, -2.95, 0.7, 0.45, 0.45); // scale/wrap station
  box(G, mat('#2b2e36'), 1.35, 1.2, -2.49, 0.4, 0.14, 0.02, 0, { cast: false });
  // signs on the wall (wall face z -3.0)
  add(G, new THREE.TorusGeometry(0.21, 0.025, 8, 40), mat('#2a2230'), 1.85, 2.1, -2.95);
  const clockM = flat('#ffffff', P.clockFace(8, 57));
  add(G, new THREE.CircleGeometry(0.21, 40), clockM, 1.85, 2.1, -2.955, { cast: false, recv: false });
  // fish poster
  const poster = ctex('fishPoster', 256, 340, (g, w, h) => { g.fillStyle = '#fbf3e4'; g.fillRect(0, 0, w, h); g.fillStyle = '#7cc1e0'; g.fillRect(16, 16, w - 32, h - 32);
    for (const [y, c] of [[110, '#f2895a'], [200, '#e9c46a'], [280, '#9fb4c7']]) { g.fillStyle = c; g.beginPath(); g.ellipse(w / 2, y, 70, 26, 0, 0, 7); g.fill(); g.beginPath(); g.moveTo(w / 2 - 66, y); g.lineTo(w / 2 - 100, y - 24); g.lineTo(w / 2 - 100, y + 24); g.fill(); g.fillStyle = '#1c1820'; g.beginPath(); g.arc(w / 2 + 42, y - 6, 6, 0, 7); g.fill(); } });
  add(G, new THREE.PlaneGeometry(0.55, 0.73), flat('#ffffff', poster), -3.6, 1.8, -2.96, { cast: false });
  add(G, new THREE.PlaneGeometry(0.55, 0.73), mat('#ffffff', P.poster('#4f8fd6', '#2a9d8f', '#f2c14e')), 3.6, 1.8, -2.96, { cast: false });
  box(G, mat('#ffffff', P.carpet('#4a4f5c')), -1.9, 0, -2.4, 3.8, 0.16, 0.78); // raised floor mat behind the case
  // display case: base, ice bed, glass front (sloped), stainless top rail
  const CX0 = -1.9, CX1 = 1.9, ZF = -0.9, ZB = -1.6;
  box(G, mat('#ffffff', P.cabinet('#2f6fb3')), CX0, 0, ZB, CX1 - CX0, 0.75, ZF - ZB);
  box(G, mat('#d8dde2'), CX0, 0.75, ZB, CX1 - CX0, 0.05, ZF - ZB);
  const ice = ctex('ice', 256, 256, (g, w, h) => { g.fillStyle = '#eef6fb'; g.fillRect(0, 0, w, h); for (let i = 0; i < 260; i++) { g.fillStyle = i % 3 ? '#ffffff' : '#cfe3ef'; g.beginPath(); g.arc((i * 73) % w, (i * 151) % h, 5 + (i % 4) * 2, 0, 7); g.fill(); } });
  box(G, mat('#ffffff', ice), CX0 + 0.05, 0.8, ZB + 0.05, CX1 - CX0 - 0.1, 0.08, ZF - ZB - 0.1, 1.0);
  // contents (on ice top y 0.88)
  const C = new THREE.Group(); G.add(C);
  fish(C, -1.45, 0.93, -1.3, 1.0, '#8a9bb0', '#e6edf2', 0.2);
  fish(C, -1.05, 0.93, -1.15, 0.9, '#9fb4c7', '#f4f1ea', -0.1);
  fish(C, 1.05, 0.93, -1.3, 1.1, '#d9a05a', '#f6e7c8', 0.1);
  fish(C, 1.45, 0.93, -1.12, 0.9, '#c9746a', '#f6dcd2', -0.2);
  for (let i = 0; i < 4; i++) fillet(C, -0.55 + i * 0.3, 0.9, -1.25 + (i % 2) * 0.12);
  for (let i = 0; i < 9; i++) { const t = add(C, new THREE.TorusGeometry(0.03, 0.013, 8, 14, Math.PI * 1.3), mat('#f29a8a'), 0.45 + (i % 3) * 0.1, 0.91, -1.35 + Math.floor(i / 3) * 0.1, { rx: -Math.PI / 2, rz: i }); }
  // price tags stuck in the ice (small white cards facing the camera)
  for (const x of [-1.25, -0.4, 0.55, 1.25]) { box(G, mat('#ffffff'), x - 0.07, 0.88, -0.98, 0.14, 0.09, 0.01); box(G, mat('#e8483f'), x - 0.05, 0.94, -0.965, 0.1, 0.02, 0.01, 0, { cast: false }); }
  const glass = mat('#bfe3f2', null, { transparent: true, opacity: 0.28, depthWrite: false });
  add(G, new THREE.PlaneGeometry(CX1 - CX0, 0.5), glass, 0, 1.0, ZF + 0.08, { rx: -0.35, cast: false, recv: false });
  box(G, mat('#c9ccd2'), CX0, 1.22, ZB, CX1 - CX0, 0.04, 0.35);
  box(G, mat('#c9ccd2'), CX0, 0.75, ZF - 0.02, CX1 - CX0, 0.05, 0.08);
  for (const x of [CX0, CX1 - 0.05]) box(G, mat('#c9ccd2'), x, 0.8, ZB, 0.05, 0.46, ZF - ZB + 0.08);
  // header above the counter + roll-down shutter (drops from y 2.35 to 0, z -0.78)
  box(G, mat('#2f6fb3'), CX0 - 0.1, 2.32, -0.82, CX1 - CX0 + 0.2, 0.5, 0.12);
  for (const x of [CX0 - 0.1, CX1]) box(G, mat('#9aa3ab'), x, 0, -0.82, 0.1, 2.32, 0.1);
  // header signs, 3.5 cm in front of the header face (z -0.70)
  const fcSign = add(G, new THREE.PlaneGeometry(1.5, 0.38), flat('#ffffff', signTex('sfSign2', 1024, 260, '#ffffff', '#2f6fb3', 'FISH COUNTER', 112)), 0.65, 2.57, -0.665, { cast: false, recv: false });
  const clSign = add(G, new THREE.PlaneGeometry(0.75, 0.3), flat('#ffffff', signTex('sfClose2', 512, 205, '#ffd84a', '#2a1630', 'CLOSES 9:00 PM', 50)), -0.88, 2.57, -0.665, { cast: false, recv: false });
  const shutTex = ctex('shutter', 512, 512, (g, w, h) => { g.fillStyle = '#c3c9cf'; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 22) { g.fillStyle = '#a9b0b7'; g.fillRect(0, y, w, 6); g.fillStyle = '#dde1e5'; g.fillRect(0, y + 8, w, 3); }
    });
  const SH = new THREE.Group(); SH.position.set(0, 2.32, -0.79); G.add(SH);
  const sm = new THREE.Mesh(new THREE.PlaneGeometry(CX1 - CX0, 2.35), flat('#ffffff', shutTex)); sm.position.y = -2.35 / 2; SH.add(sm);
  const LBL = add(SH, new THREE.PlaneGeometry(1.0, 0.32), flat('#ffffff', signTex('shutLbl', 512, 164, '#e8483f', '#ffffff', 'CLOSED', 96)), -0.6, -1.05, 0.035, { cast: false, recv: false });
  box(SH, mat('#8a929a'), CX0, -2.35, -0.02, CX1 - CX0, 0.05, 0.05);
  // side shelving with frozen boxes (left, out of the way) + floor mat
  box(G, mat('#ffffff', P.carpet('#5a6b7a')), -1.6, 0, -0.3, 3.2, 0.006, 1.1, 2, { cast: false });
  const L = { dir: [-0.35, 0.9, 0.45], tgt: [0, 0, -1.2], lit: [1.44, 1.42, 1.38], shade: [0.62, 0.64, 0.82], lift: [0.03, 0.035, 0.06], bg: '#cfe3ef', sat: 1.08, tint: '#ffffff' };
  return {
    group: G, light: L,
    setClock(h, m) { if (this._c === h * 60 + m) return; this._c = h * 60 + m; clockM.map = P.clockFace(h, m); clockM.needsUpdate = true; },
    signs(fc, cl) { fcSign.visible = fc; clSign.visible = cl; },
    setShutter(k) { SH.scale.y = Math.max(0.001, k); SH.visible = k > 0.001; LBL.scale.y = 1 / Math.max(0.001, k); LBL.visible = k > 0.6; },
  };
}
/** the hero frozen keta salmon box (blue box, salmon band, white KETA label) — one model for every shot */
export function ketaBox() {
  const B = new THREE.Group(); scene.add(B);
  const face = ctex('ketaFace', 256, 192, (g, w, h) => { g.fillStyle = '#2f6fb3'; g.fillRect(0, 0, w, h); g.fillStyle = '#f2a07a'; g.fillRect(0, h * 0.55, w, h * 0.28);
    g.fillStyle = '#ffffff'; g.font = 'bold 58px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('KETA', w / 2, h * 0.3);
    g.fillStyle = '#f2895a'; g.beginPath(); g.ellipse(w / 2, h * 0.69, 58, 16, 0, 0, 7); g.fill(); g.strokeStyle = '#2a1630'; g.lineWidth = 8; g.strokeRect(4, 4, w - 8, h - 8); });
  const side = mat('#2f6fb3');
  add(B, new THREE.BoxGeometry(0.24, 0.18, 0.05), [side, side, side, side, flat('#ffffff', face), side], 0, 0, 0);
  return B;
}
