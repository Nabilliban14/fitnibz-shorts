// Dec 8 batch hero props (3D, one look everywhere): cereal boxes, cereal bowl with a growing mound, ice-cream pints,
// noodle cup, soup bowl, chip bags, nugget boxes, nugget plate. Each maker returns a THREE.Group whose origin is the
// object's centre of its base unless noted.
import * as THREE from 'three';
import { mat, flat, add, box } from './engine.js';
import { ctex } from './paint.js';

const INK = '#2a1630';
/** printed front panel: base colour, a band, an oval badge and a short word (no brand art) */
export const panel = (key, base, band, badge, word = '', wc = '#ffffff', w = 256, h = 384) => ctex('pp' + key, w, h, (g) => {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  g.fillStyle = band; g.fillRect(0, h * 0.18, w, h * 0.2);
  if (word) { g.fillStyle = wc; g.font = `bold ${Math.round(w * 0.2)}px sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(word, w / 2, h * 0.28 + 2); }
  g.fillStyle = badge; g.beginPath(); g.ellipse(w / 2, h * 0.66, w * 0.3, h * 0.15, 0, 0, 7); g.fill();
  g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  g.strokeStyle = INK; g.lineWidth = 10; g.strokeRect(5, 5, w - 10, h - 10);
});
/** cereal box centred at its middle (so it can be held / tilted around the hand) */
export function cerealBox(kind) {
  const g = new THREE.Group();
  const K = { zero: ['#ffffff', '#e8483f', '#f2a02c', 'ZERO'], mallow: ['#f06ea9', '#ffffff', '#ffd24a', 'MALLOWS'], bran: ['#c9a36a', '#7a4a2f', '#f4ecd8', 'BRAN'], kashi: ['#7a3b1f', '#e8833a', '#f4ecd8', '10g'], flour: ['#ffffff', '#c9a36a', '#f4ecd8', 'FLOUR'] };
  const [base, band, badge, word] = K[kind] || ['#4f8fd6', '#ffd24a', '#f7f1e1', 'FROSTED'];
  const front = flat('#ffffff', panel('cb' + kind, base, band, badge, word, kind === 'zero' || kind === 'mallow' || kind === 'kashi' ? '#ffffff' : INK));
  const side = mat(base);
  add(g, new THREE.BoxGeometry(0.2, 0.3, 0.07), [side, side, mat(band), side, front, front], 0, 0, 0);
  return g;
}
/** bowl (origin at the table surface) with a cereal mound that scales by .mound(k) */
export function cerealBowl(flakes = '#f2c14e') {
  const g = new THREE.Group();
  add(g, new THREE.SphereGeometry(0.1, 24, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), mat('#e8f1f6'), 0, 0.1, 0);
  add(g, new THREE.CylinderGeometry(0.093, 0.093, 0.008, 24), mat('#fbf8f0'), 0, 0.085, 0); // milk
  const mound = new THREE.Group(); g.add(mound); mound.position.y = 0.085;
  const rnd = (i) => { const x = Math.sin(i * 12.9898) * 43758.5453; return x - Math.floor(x); };
  for (let i = 0; i < 70; i++) {
    const r = Math.sqrt(rnd(i)) * 0.085, a = i * 2.39996, h = 0.12 * (1 - (r / 0.09) ** 2) * rnd(i + 99) ** 0.3;
    add(mound, new THREE.CylinderGeometry(0.017, 0.017, 0.006, 8), mat(i % 3 ? flakes : '#e0a24a'), r * Math.cos(a), h, r * Math.sin(a), { rx: rnd(i + 7) * 1.2, rz: rnd(i + 11) * 1.2 });
  }
  g.userData.mound = mound;
  g.mound = (k) => { mound.scale.set(0.9 + 0.5 * k, Math.max(0.05, 0.2 + 2.2 * k), 0.9 + 0.5 * k); };
  return g;
}
/** ice-cream pint (origin at base centre) */
export function pint(kind) {
  const g = new THREE.Group();
  const K = { protein: ['#ffffff', '#4f8fd6', '40g'], sodel: ['#3b2a24', '#c39be0', 'DF'], cdough: ['#f4ecd8', '#c98a4a', 'DOUGH'], rroad: ['#6b3e22', '#f4ecd8', 'ROAD'], chcake: ['#fff1c9', '#e8483f', 'CHEESE'], lite: ['#ffffff', '#6b3e22', 'LIGHT'] };
  const [c1, c2, word] = K[kind] || ['#6b3e22', '#f4f1ea', 'CHOC'];
  const tex = ctex('pint' + kind, 512, 128, (q, w, h) => { q.fillStyle = c1; q.fillRect(0, 0, w, h); q.fillStyle = c2; q.fillRect(0, h * 0.3, w, h * 0.4); q.fillStyle = kind === 'protein' ? '#ffffff' : c1; q.font = word.length > 6 ? 'bold 26px sans-serif' : 'bold 44px sans-serif'; q.textAlign = 'center'; q.textBaseline = 'middle'; for (const x of [0.125, 0.375, 0.625, 0.875]) q.fillText(word, w * x, h * 0.5 + 2); });
  add(g, new THREE.CylinderGeometry(0.052, 0.045, 0.11, 24), [flat('#ffffff', tex), mat(c1), mat(c1)], 0, 0.055, 0);
  add(g, new THREE.CylinderGeometry(0.055, 0.055, 0.018, 24), mat(c2), 0, 0.118, 0);
  return g;
}
/** noodle cup (origin at base) */
export function noodleCup() {
  const g = new THREE.Group();
  const tex = ctex('ncup', 512, 128, (q, w, h) => { q.fillStyle = '#ffffff'; q.fillRect(0, 0, w, h); q.fillStyle = '#e8483f'; q.fillRect(0, h * 0.34, w, h * 0.34); q.fillStyle = '#ffffff'; q.font = 'bold 40px sans-serif'; q.textAlign = 'center'; q.textBaseline = 'middle'; for (const x of [0.125, 0.375, 0.625, 0.875]) q.fillText('NOODLE', w * x, h * 0.51 + 2); });
  add(g, new THREE.CylinderGeometry(0.06, 0.045, 0.12, 24), [flat('#ffffff', tex), mat('#f4d27a'), mat('#ffffff')], 0, 0.06, 0);
  for (let i = 0; i < 9; i++) add(g, new THREE.TorusGeometry(0.012, 0.004, 6, 12), mat('#f2c14e'), 0.03 * Math.cos(i * 0.7) * (i % 3 ? 1 : 0.4), 0.122, 0.03 * Math.sin(i * 0.7) * (i % 3 ? 1 : 0.4), { rx: Math.PI / 2 });
  return g;
}
/** soup bowl with noodles (origin at table) */
export function soupBowl() {
  const g = new THREE.Group();
  add(g, new THREE.SphereGeometry(0.11, 24, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), mat('#f4f7f9'), 0, 0.11, 0);
  add(g, new THREE.CylinderGeometry(0.103, 0.103, 0.008, 24), mat('#f4d27a'), 0, 0.095, 0);
  for (let i = 0; i < 10; i++) add(g, new THREE.TorusGeometry(0.014, 0.0045, 6, 12), mat('#f2c14e'), 0.055 * Math.cos(i * 0.9) * (i % 2 ? 1 : 0.5), 0.1, 0.055 * Math.sin(i * 0.9) * (i % 2 ? 1 : 0.5), { rx: Math.PI / 2 });
  for (let i = 0; i < 5; i++) add(g, new THREE.SphereGeometry(0.012, 8, 6), mat(i % 2 ? '#e8833a' : '#7cc36a'), 0.06 * Math.cos(i * 1.3 + 0.4), 0.102, 0.06 * Math.sin(i * 1.3 + 0.4));
  return g;
}
/** standing chip bag (origin at base) */
export function chipBag(kind, s = 1) {
  const g = new THREE.Group();
  const [base, band, badge, word] = kind === 'quest' ? ['#c39be0', '#2a1630', '#f2c14e', '19g'] : ['#f2a02c', '#e8483f', '#ffd24a', 'XL'];
  const front = flat('#ffffff', panel('chip' + kind, base, band, badge, word, '#ffffff'));
  add(g, new THREE.BoxGeometry(0.22 * s, 0.3 * s, 0.07 * s), [mat(base), mat(base), mat(band), mat(base), front, front], 0, 0.15 * s, 0);
  add(g, new THREE.BoxGeometry(0.22 * s, 0.02 * s, 0.03 * s), mat(band), 0, 0.305 * s, 0);
  return g;
}
/** frozen-nugget box (centred at middle) */
export function nugBox(kind) {
  const g = new THREE.Group();
  const [base, band, badge, word] = kind === 'halal' ? ['#2a9d8f', '#ffffff', '#f2c14e', 'HALAL'] : kind === 'b' ? ['#e8483f', '#ffd24a', '#f7f1e1', 'NUGS'] : ['#f2a02c', '#4f8fd6', '#f7f1e1', 'NUGS'];
  const front = flat('#ffffff', panel('nb' + kind, base, band, badge, word, kind === 'halal' ? '#2a9d8f' : '#ffffff', 384, 256));
  add(g, new THREE.BoxGeometry(0.3, 0.2, 0.08), [mat(base), mat(base), mat(band), mat(base), front, front], 0, 0, 0);
  return g;
}
/** plate of golden nuggets (origin at table) */
export function nugPlate(n = 12) {
  const g = new THREE.Group();
  add(g, new THREE.CylinderGeometry(0.2, 0.17, 0.02, 28), mat('#ffffff'), 0, 0.01, 0);
  for (let i = 0; i < n; i++) { const r = 0.05 + 0.09 * ((i * 7) % 5) / 4, a = i * 2.4; const m = add(g, new THREE.SphereGeometry(0.032, 12, 8), mat(i % 3 ? '#e0a24a' : '#d18f3a'), r * Math.cos(a), 0.035 + 0.02 * (i % 2), r * Math.sin(a), { ry: a }); m.scale.set(1.3, 0.7, 1); }
  return g;
}
/** apply a pose to a group: p [x,y,z], rx/ry/rz */
export function pose(o, p, r = {}) { o.visible = !!p; if (!p) return; o.position.set(...p); o.rotation.set(r.rx || 0, r.ry || 0, r.rz || 0); }
