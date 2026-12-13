// Airport sets (Dec 14, "TSA Took the Peanut Butter"): gate (x 0), food kiosk (x 20), security lane (x 40).
// Built from boxes; every sign/decal sits ≥3 cm in front of the face behind it (no coplanar surfaces).
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import * as P from './paint.js';
import { ctex } from './paint.js';
const cyl = (G, r0, r1, h, c, x, y, z, o = {}) => add(G, new THREE.CylinderGeometry(r0, r1, h, 22), typeof c === 'string' ? mat(c) : c, x, y + h / 2, z, o);
export const signTex = (lines, bg, fg = '#ffffff', w = 1024, h = 256, size = 96) => ctex('as' + lines.join('|') + bg + fg + w + h, w, h, (g) => {
  g.fillStyle = bg; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(20,12,24,0.9)'; g.lineWidth = 14; g.strokeRect(7, 7, w - 14, h - 14);
  g.fillStyle = fg; g.font = `bold ${size}px sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
  lines.forEach((l, i) => g.fillText(l, w / 2, h / 2 + (i - (lines.length - 1) / 2) * size * 1.15 + 4));
});
const skyTex = () => ctex('apSky', 1024, 512, (g, w, h) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#7cc4ef'); gr.addColorStop(1, '#cfeaf8'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = '#9aa3ad'; g.fillRect(0, h * 0.72, w, h * 0.28); g.fillStyle = '#f4f1ea'; for (let i = 0; i < 8; i++) g.fillRect(i * 140 + 20, h * 0.85, 70, 8);
  // a cartoon plane parked at the gate
  g.save(); g.translate(w * 0.52, h * 0.58); g.fillStyle = '#ffffff'; g.strokeStyle = '#2a1630'; g.lineWidth = 8;
  g.beginPath(); g.ellipse(0, 0, 330, 58, 0, 0, 7); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(230, -20); g.lineTo(330, -150); g.lineTo(370, -150); g.lineTo(320, -10); g.closePath(); g.fillStyle = '#4f8fd6'; g.fill(); g.stroke();
  g.beginPath(); g.moveTo(-40, 20); g.lineTo(80, 120); g.lineTo(130, 120); g.lineTo(60, 20); g.closePath(); g.fillStyle = '#d9dde3'; g.fill(); g.stroke();
  g.fillStyle = '#2a3550'; for (let i = 0; i < 11; i++) { g.beginPath(); g.arc(-230 + i * 40, -10, 11, 0, 7); g.fill(); }
  g.fillStyle = '#4f8fd6'; g.fillRect(-320, 12, 620, 12); g.restore();
  g.fillStyle = 'rgba(255,255,255,0.85)'; for (const [x, y, r] of [[120, 90, 40], [170, 80, 55], [230, 95, 38], [760, 70, 45], [820, 60, 60], [880, 78, 40]]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
});
const labelTex = (key, bg, band, text, fg = '#ffffff', w = 512, h = 160, size = 52) => ctex(key, w, h, (g) => {
  g.fillStyle = bg; g.fillRect(0, 0, w, h); g.fillStyle = band; g.fillRect(0, h * 0.28, w, h * 0.44);
  g.fillStyle = fg; g.font = `bold ${size}px sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; for (const x of [w * 0.25, w * 0.75]) g.fillText(text, x, h / 2 + 2);
});
/** the hero peanut-butter jar (same model on the table, in the bin, in the agent's hand). Origin = jar bottom centre. */
export function pbJar(parent) {
  const G = new THREE.Group(); parent.add(G);
  const lab = mat('#ffffff', labelTex('pbLabel', '#c98a4a', '#f4ecd8', 'PEANUT', '#e8483f', 512, 160, 50));
  add(G, new THREE.CylinderGeometry(0.075, 0.075, 0.16, 26), [lab, mat('#c98a4a'), mat('#c98a4a')], 0, 0.08, 0, { ry: -Math.PI / 2 });
  add(G, new THREE.CylinderGeometry(0.07, 0.07, 0.045, 26), mat('#e8483f'), 0, 0.18, 0);
  return G;
}
/** Clif Builders bar, jerky bag, trail-mix bag (packing flashback). Origin = bottom centre, label faces +z. */
export function bar(parent) { const G = new THREE.Group(); parent.add(G);
  const lab = mat('#ffffff', ctex('clifLab', 256, 128, (g, w, h) => { g.fillStyle = '#3b3f52'; g.fillRect(0, 0, w, h); g.fillStyle = '#e8833a'; g.fillRect(0, 40, w, 48); g.fillStyle = '#fff'; g.font = 'bold 40px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('20g', w / 2, 66); }));
  add(G, new THREE.BoxGeometry(0.3, 0.06, 0.1), [mat('#3b3f52'), mat('#3b3f52'), mat('#3b3f52'), mat('#3b3f52'), lab, mat('#3b3f52')], 0, 0.03, 0); return G; }
export function bag(parent, key, c1, c2, text) { const G = new THREE.Group(); parent.add(G);
  const lab = mat('#ffffff', ctex('bag' + key, 256, 320, (g, w, h) => { g.fillStyle = c1; g.fillRect(0, 0, w, h); g.fillStyle = c2; g.fillRect(0, h * 0.36, w, h * 0.3); g.fillStyle = '#fff'; g.font = 'bold 50px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, w / 2, h * 0.51); g.strokeStyle = '#2a1630'; g.lineWidth = 10; g.strokeRect(5, 5, w - 10, h - 10); }));
  add(G, new THREE.BoxGeometry(0.22, 0.28, 0.07), [mat(c1), mat(c1), mat(c1), mat(c1), lab, mat(c1)], 0, 0.14, 0);
  add(G, new THREE.BoxGeometry(0.22, 0.03, 0.04), mat(c1), 0, 0.295, 0); return G; }

export const SEATY = 0.47;
export function makeAirport(ox = 0) {
  const G = new THREE.Group(); G.position.set(ox, 0, 0); scene.add(G);
  const wall = mat('#ffffff', P.plaster('#e9edf2', 'apwall')), dark = mat('#3b3f52'), steel = mat('#c9ced6');
  // ---------- GATE (x -6..6) ----------
  box(G, mat('#ffffff', P.carpet('#5b7fa3')), -8, -0.1, -4, 16, 0.1, 10, 2, { cast: false });
  box(G, wall, -8, 0, -4.2, 16, 3.6, 0.2, 2.5, { cast: false });
  box(G, mat('#f6f3ec'), -8, 3.5, -4.2, 16, 0.1, 10, 0, { cast: false });
  // big window: frame boxes + sky plane 4 cm in front of the wall face (z -4.0)
  box(G, dark, -4.2, 0.4, -4.04, 8.4, 2.8, 0.06, 0, { cast: false });
  add(G, new THREE.PlaneGeometry(8.2, 2.6), flat('#ffffff', skyTex()), 0, 1.8, -3.94, { cast: false, recv: false });
  for (const x of [-2.1, 0, 2.1]) box(G, dark, x - 0.04, 0.4, -3.92, 0.08, 2.8, 0.06, 0, { cast: false });
  // departures board + gate sign (boxes 6 cm in front of wall)
  box(G, flat('#ffffff', signTex(['GATE B7', 'DEPARTS 9:40'], '#1d2230', '#ffd84a', 768, 256, 80)), 4.6, 2.3, -3.98, 1.6, 0.53, 0.06, 0, { cast: false });
  // seat rows (seat top 0.47, front edge z -1.0) + armrests
  const seatM = mat('#2a9d8f');
  for (const x0 of [-3.2, 0.6]) { for (let i = 0; i < 4; i++) { const x = x0 + i * 0.62; box(G, seatM, x, 0.4, -1.5, 0.56, 0.07, 0.5); box(G, seatM, x, 0.47, -1.55, 0.56, 0.5, 0.06); box(G, steel, x - 0.04, 0.4, -1.5, 0.04, 0.28, 0.46); }
    box(G, steel, x0 + 2.44, 0.4, -1.5, 0.04, 0.28, 0.46); for (const lx of [x0 + 0.2, x0 + 2.2]) box(G, dark, lx, 0, -1.3, 0.08, 0.4, 0.08); box(G, dark, x0, 0.33, -1.35, 2.5, 0.07, 0.1); }
  // pillar + plant
  box(G, mat('#ffffff', P.plaster('#d9dde3', 'pill')), 5.6, 0, -2.4, 0.6, 3.5, 0.6);
  cyl(G, 0.22, 0.18, 0.4, '#c4673f', -5.6, 0, -2.6); for (let i = 0; i < 7; i++) add(G, new THREE.SphereGeometry(0.2, 10, 8), mat(i % 2 ? '#3f8f4f' : '#56a85e'), -5.6 + 0.18 * Math.cos(i * 0.9), 0.6 + 0.12 * (i % 3), -2.6 + 0.18 * Math.sin(i * 0.9));

  // ---------- KIOSK (x 14..26, centre 20) ----------
  const K = 20;
  box(G, mat('#ffffff', P.tiles('#ece7dc', '#c9c0ae', 4)), K - 6, -0.1, -4, 12, 0.1, 10, 2.4, { cast: false });
  box(G, mat('#ffffff', P.plaster('#f4e3c3', 'kwall')), K - 6, 0, -4.2, 12, 3.6, 0.2, 2.5, { cast: false });
  // shelves of tiny snack bags behind the counter
  for (let r = 0; r < 3; r++) { box(G, mat('#7a5532'), K - 2, 1.0 + r * 0.5, -4.0, 4, 0.05, 0.4);
    for (let i = 0; i < 12; i++) box(G, mat(['#e8483f', '#4f8fd6', '#f2c14e', '#56a85e', '#f06ea9', '#f2a02c'][(i + r) % 6]), K - 1.9 + i * 0.32, 1.05 + r * 0.5, -3.9, 0.16, 0.2, 0.06); }
  // counter (top 1.0, front z -1.6) with price sign + the hero tiny almond bag
  box(G, mat('#ffffff', P.cabinet('#e8833a')), K - 1.4, 0, -2.3, 2.8, 0.95, 0.7);
  box(G, mat('#ffffff', P.wood('#e7c79a', '#7a5532', 'kc')), K - 1.45, 0.95, -2.35, 2.9, 0.05, 0.8);
  // price card standing on the counter (card box 2 cm thick)
  box(G, flat('#ffffff', signTex(['ALMONDS', '6 PCS · $9'], '#fffdf4', '#2a1630', 512, 384, 84)), K + 0.25, 1.0, -1.85, 0.5, 0.375, 0.02, 0, { cast: false });
  const tiny = bag(G, 'alm', '#d9a05a', '#7a4a2f', '6'); tiny.position.set(K - 0.2, 1.0, -1.85); tiny.scale.setScalar(0.5);

  // ---------- SECURITY (x 34..46, centre 40) ----------
  const S = 40;
  box(G, mat('#ffffff', P.tiles('#dfe4e8', '#b9c2c9', 4)), S - 6, -0.1, -4, 12, 0.1, 10, 2.4, { cast: false });
  box(G, mat('#ffffff', P.plaster('#dfe9f2', 'swall')), S - 6, 0, -4.2, 12, 3.6, 0.2, 2.5, { cast: false });
  box(G, flat('#ffffff', signTex(['SECURITY'], '#4f8fd6', '#ffffff', 768, 192, 100)), S - 0.25, 2.7, -3.98, 2.0, 0.5, 0.06, 0, { cast: false });
  // conveyor along x (top 0.85, z -1.9..-1.3) + x-ray tunnel on the left
  box(G, dark, S - 3.2, 0.78, -1.9, 4.6, 0.07, 0.6); box(G, mat('#5b5f6b'), S - 3.2, 0.85, -1.88, 4.6, 0.01, 0.56, 0, { cast: false });
  for (const x of [S - 3.0, S - 0.2, S + 1.2]) box(G, dark, x, 0, -1.8, 0.08, 0.78, 0.4);
  box(G, mat('#d9dde3'), S - 3.6, 0.7, -2.05, 1.3, 1.1, 0.9); box(G, mat('#1d2230'), S - 3.0, 0.86, -1.13, 0.6, 0.5, 0.02, 0, { cast: false });
  // grey bins on the belt
  const bin = (x) => { const B = new THREE.Group(); G.add(B); B.position.set(x, 0.86, -1.6); const bm = mat('#8a949e');
    box(B, bm, -0.3, 0, -0.22, 0.6, 0.02, 0.44); box(B, bm, -0.3, 0, -0.22, 0.6, 0.12, 0.02); box(B, bm, -0.3, 0, 0.2, 0.6, 0.12, 0.02); box(B, bm, -0.3, 0, -0.22, 0.02, 0.12, 0.44); box(B, bm, 0.28, 0, -0.22, 0.02, 0.12, 0.44); return B; };
  const bins = [bin(S - 1.6), bin(S + 0.6)];
  // a clear "surrendered items" tub on a stand at the right
  box(G, dark, S + 1.7, 0, -1.2, 0.08, 0.8, 0.08);
  const tub = new THREE.Group(); G.add(tub); tub.position.set(S + 1.74, 0.8, -1.16);
  add(tub, new THREE.CylinderGeometry(0.26, 0.22, 0.3, 26, 1, true), mat('#cfe6f2', null, { transparent: true, opacity: 0.55, side: THREE.DoubleSide }), 0, 0.15, 0);
  add(tub, new THREE.CylinderGeometry(0.22, 0.22, 0.02, 26), mat('#cfe6f2'), 0, 0.01, 0);
  const L = { dir: [-0.4, 0.85, 0.55], tgt: [0, 0, -1.5], lit: [1.42, 1.4, 1.34], shade: [0.6, 0.62, 0.84], lift: [0.03, 0.035, 0.06], bg: '#dfe9f2', sat: 1.06, tint: '#ffffff' };
  return { group: G, light: L, bins, tub, K, S };
}
