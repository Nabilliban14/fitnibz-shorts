// Frozen-food aisle: a row of glass-door freezers along the back (door fronts at z = -2.4), stocked shelves behind
// each door, a fog sheet per door (st.fog = {door index: 0..1}). Doors are 0.75 m wide, door i centred at x = -2.625 + 0.75 i.
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import * as P from './paint.js';
import { ctex } from './paint.js';
import { pint, nugBox } from './props.js';

export const DOORX = (i) => -2.625 + 0.75 * i;
export const SHELVES = [0.45, 0.88, 1.31, 1.74];
export function makeFreezer(ox = 0, stock = 'pints') {
  const G = new THREE.Group(); G.position.set(ox, 0, 0); scene.add(G);
  box(G, mat('#ffffff', P.tiles('#ece7dc', '#c9c0ae', 4)), -6, -0.1, -4, 12, 0.1, 10, 2.4, { cast: false });
  box(G, mat('#ffffff', P.plaster('#dfe9e2', 'fzw')), -6, 0, -3.3, 12, 3.4, 0.2, 2.5, { cast: false });
  box(G, mat('#f6f3ec'), -6, 3.3, -4, 12, 0.1, 10, 0, { cast: false });
  for (const x of [-3, 0, 3]) box(G, flat('#fffbea'), x - 0.6, 3.27, -1.5, 1.2, 0.02, 0.3, 0, { cast: false });
  const sign = ctex('fzSign' + stock, 512, 128, (g, w, h) => { g.fillStyle = '#4f8fd6'; g.fillRect(0, 0, w, h); g.fillStyle = '#fff'; g.font = 'bold 72px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('FROZEN  ❄', w / 2, h / 2 + 4); });
  // freezer cabinet body (x -3..3, z -3.1..-2.45), frame and header
  box(G, mat('#e9eef2'), -3.05, 0, -3.1, 6.1, 0.15, 0.68);
  box(G, mat('#e9eef2'), -3.05, 2.1, -3.1, 6.1, 0.45, 0.68);
  add(G, new THREE.PlaneGeometry(2.0, 0.42), flat('#ffffff', sign), 0, 2.32, -2.39, { cast: false, recv: false });
  // interior: back panel + shelves + stock
  box(G, flat('#cfe6f7'), -3.0, 0.15, -3.08, 6.0, 1.95, 0.02, 0, { cast: false });
  const cols = [['#e8483f', '#ffd24a'], ['#6b3e22', '#f4f1ea'], ['#f8bbd0', '#ffffff'], ['#56a85e', '#ffffff'], ['#f2c14e', '#7a3b1f'], ['#c39be0', '#ffffff'], ['#4f8fd6', '#ffffff']];
  const rnd = (i) => { const x = Math.sin(i * 78.233) * 43758.5453; return x - Math.floor(x); };
  for (const y of SHELVES) {
    box(G, mat('#c9d3d8'), -3.0, y - 0.02, -3.06, 6.0, 0.02, 0.55);
    for (let i = 0; i < 26; i++) {
      const x = -2.85 + i * 0.23, k = Math.floor(rnd(i + y * 10) * cols.length), [c1, c2] = cols[k];
      if (Math.abs(x - DOORX(4)) < 0.15 && Math.abs(y - SHELVES[2]) < 0.01) continue; // hero slot
      if (stock === 'pints') {
        add(G, new THREE.CylinderGeometry(0.052, 0.045, 0.11, 16), mat(c1), x, y + 0.055, -2.72);
        add(G, new THREE.CylinderGeometry(0.055, 0.055, 0.018, 16), mat(c2), x, y + 0.118, -2.72);
        add(G, new THREE.CylinderGeometry(0.052, 0.045, 0.11, 16), mat(c1), x + 0.1, y + 0.055, -2.85);
      } else {
        const tex = ctex('nbx' + k, 128, 96, (g, w, h) => { g.fillStyle = c1; g.fillRect(0, 0, w, h); g.fillStyle = c2; g.fillRect(0, h * 0.22, w, h * 0.22); g.fillStyle = '#e0a24a'; for (const [a, b] of [[0.3, 0.7], [0.55, 0.66], [0.75, 0.74]]) { g.beginPath(); g.ellipse(w * a, h * b, 12, 9, 0, 0, 7); g.fill(); } g.strokeStyle = '#2a1630'; g.lineWidth = 5; g.strokeRect(2, 2, w - 4, h - 4); });
        const m = flat('#ffffff', tex);
        add(G, new THREE.BoxGeometry(0.2, 0.15, 0.06), [mat(c1), mat(c1), mat(c1), mat(c1), m, m], x, y + 0.08, -2.7, { rx: -0.05 });
      }
    }
  }
  // doors: frames (in front of the stock), handles, fog sheets
  const fogs = [];
  for (let i = 0; i < 8; i++) {
    const x = DOORX(i);
    box(G, mat('#b9c2c9'), x - 0.375, 0.15, -2.46, 0.04, 1.95, 0.05); box(G, mat('#b9c2c9'), x + 0.335, 0.15, -2.46, 0.04, 1.95, 0.05);
    box(G, mat('#b9c2c9'), x - 0.375, 0.15, -2.46, 0.75, 0.05, 0.05); box(G, mat('#b9c2c9'), x - 0.375, 2.05, -2.46, 0.75, 0.05, 0.05);
    box(G, mat('#8a949c'), x + 0.27, 0.8, -2.38, 0.03, 0.6, 0.04);
    const fm = new THREE.MeshBasicMaterial({ color: '#f4fbff', transparent: true, opacity: 0, depthWrite: false });
    const fp = add(G, new THREE.PlaneGeometry(0.68, 1.85), fm, x - 0.02, 1.12, -2.43, { cast: false, recv: false }); fogs.push(fp);
  }
  const L = { dir: [-0.35, 0.9, 0.4], tgt: [0, 0, -1.5], lit: [1.44, 1.42, 1.38], shade: [0.62, 0.64, 0.84], lift: [0.03, 0.035, 0.06], bg: '#dfe9e2', sat: 1.08, tint: '#ffffff' };
  return { group: G, light: L, fogs, update(st) { fogs.forEach((p, i) => { const v = (st.fog || {})[i] || 0; p.material.opacity = 0.85 * v; p.visible = v > 0.01; }); } };
}
/** hero slot position (door 4, third shelf) in set-local coords */
export const HERO = [DOORX(4), SHELVES[2], -2.72];
