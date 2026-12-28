// Fourteen Floors of Donuts (Dec 29, cutting) — NEW set: office elevator (brushed steel, seams 3 cm proud, handrails, button
// panel, floor indicator above the doors, two sliding doors) that opens onto an office (HAPPY BIRTHDAY DANA banner, balloons).
// Inside: x -1.2..1.2, floor y 0, door wall face z -1.40, opening x ±0.6, y 0..2.09. Office floor z < -1.52.
// Hero props (3D): Greg's pink donut box (hinged lid, 12 vanilla-glazed donuts, one with a candle), Dana's donut, Maya's lighter.
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import * as P from './paint.js';
import { ctex } from './paint.js';
export const TEXTPROPS = [];
const EL = new THREE.Group(); scene.add(EL);
const cyl = (g, r0, r1, h, m, x, y, z, o = {}, seg = 18) => add(g, new THREE.CylinderGeometry(r0, r1, h, seg), typeof m === 'string' ? mat(m) : m, x, y, z, o);

// ---------------- elevator ----------------
const brushed = (base, key) => ctex('br' + key, 256, 512, (g, w, h) => {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 260; i++) { const x = (Math.sin(i * 91.7) * 0.5 + 0.5) * w; g.fillStyle = i % 2 ? 'rgba(255,255,255,0.07)' : 'rgba(40,50,60,0.05)'; g.fillRect(x, 0, 1 + (i % 3), h); }
});
const steel = mat('#ffffff', brushed('#b8c0c9', 'wall')), steelD = mat('#ffffff', brushed('#a4adb8', 'door')), trim = mat('#8e97a3'), dark = mat('#2a2d35');
box(EL, mat('#ffffff', P.tiles('#6d6862', '#4a4642', 3)), -1.2, -0.04, -1.52, 2.4, 0.04, 3.3, 0.8, { cast: false });
// door wall (front face z -1.40) around the opening x ±0.6, y 0..2.1
box(EL, steel, -1.32, 0, -1.52, 0.72, 3.0, 0.12, 0, { cast: false });
box(EL, steel, 0.6, 0, -1.52, 0.72, 3.0, 0.12, 0, { cast: false });
box(EL, steel, -0.6, 2.36, -1.52, 1.2, 0.64, 0.12, 0, { cast: false });
// jambs + header (4 cm proud of the wall face, 1 cm into the opening)
box(EL, trim, -0.68, 0, -1.52, 0.09, 2.35, 0.16, 0, { cast: false });
box(EL, trim, 0.59, 0, -1.52, 0.09, 2.35, 0.16, 0, { cast: false });
box(EL, trim, -0.68, 2.35, -1.52, 1.36, 0.09, 0.16, 0, { cast: false });
box(EL, mat('#9aa2ad'), -0.59, 0, -1.52, 1.18, 0.012, 0.15, 0, { cast: false }); // threshold
// side walls + ceiling
box(EL, steel, -1.32, 0, -1.4, 0.12, 3.0, 3.1, 0, { cast: false });
box(EL, steel, 1.2, 0, -1.4, 0.12, 3.0, 3.1, 0, { cast: false });
box(EL, mat('#d9dde2'), -1.32, 3.0, -1.52, 2.64, 0.06, 3.3, 0, { cast: false });
for (const x of [-0.75, 0, 0.75]) box(EL, flat('#fffbea'), x - 0.28, 2.96, -1.1, 0.56, 0.03, 2.4, 0, { cast: false });
// panel seams: 3 cm proud strips
for (const z of [-0.55, 0.35, 1.2]) { box(EL, trim, -1.2, 0.02, z - 0.015, 0.03, 2.96, 0.03, 0, { cast: false }); box(EL, trim, 1.17, 0.02, z - 0.015, 0.03, 2.96, 0.03, 0, { cast: false }); }
for (const x of [-1.06, 1.06]) box(EL, trim, x - 0.015, 0.02, -1.40, 0.03, 2.96, 0.03, 0, { cast: false });
// handrails on the side walls (y 0.92, 7 cm off the wall) with brackets
for (const sx of [-1, 1]) { const x = sx * 1.13;
  add(EL, new THREE.CylinderGeometry(0.02, 0.02, 2.0, 12), mat('#d7dce2'), x, 0.92, -0.2, { rx: Math.PI / 2 });
  for (const z of [-1.0, -0.2, 0.6]) box(EL, mat('#c5cbd2'), sx < 0 ? -1.17 : 1.13, 0.9, z - 0.015, 0.04, 0.03, 0.03, 0); }
// button panel right of the doors (3 cm plate, buttons 2 cm more), floor 14 lit
box(EL, mat('#c9cfd6'), 0.76, 0.95, -1.40, 0.2, 0.56, 0.03, 0, { cast: false });
for (let r = 0; r < 6; r++) for (let c = 0; c < 2; c++) { const lit = r === 0 && c === 1;
  add(EL, new THREE.CylinderGeometry(0.022, 0.022, 0.02, 20), lit ? flat('#ffb347') : mat('#eef1f4'), 0.82 + c * 0.08, 1.42 - r * 0.075, -1.36, { rx: Math.PI / 2, cast: false }); }
box(EL, dark, 0.8, 0.99, -1.37, 0.12, 0.03, 0.02, 0, { cast: false }); // small speaker slot
// floor indicator housing above the doors + display (3 cm in front of the housing)
box(EL, dark, -0.3, 2.52, -1.40, 0.6, 0.22, 0.05, 0, { cast: false });
const indTex = (n) => ctex('ind' + n, 512, 176, (g, w, h) => {
  g.fillStyle = '#14161c'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#ffb347'; g.beginPath(); g.moveTo(92, 40); g.lineTo(140, 112); g.lineTo(44, 112); g.closePath(); g.fill();
  g.font = 'bold 132px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(n), 320, 96);
  g.strokeStyle = '#3a3d46'; g.lineWidth = 10; g.strokeRect(5, 5, w - 10, h - 10);
});
const FLOORS = [1, 2, 5, 8, 11, 14]; for (const n of FLOORS) indTex(n);
const indMat = flat('#ffffff', indTex(1));
const IND = add(EL, new THREE.PlaneGeometry(0.5, 0.17), indMat, 0, 2.63, -1.32, { cast: false, recv: false });
TEXTPROPS.push({ name: 'indicator', set: 'elev', obj: IND });
// sliding doors (behind the jambs, slide into the wall)
const doorL = box(EL, steelD, -0.61, 0.005, -1.475, 0.61, 2.36, 0.03, 0, { cast: false });
const doorR = box(EL, steelD, 0, 0.005, -1.475, 0.61, 2.36, 0.03, 0, { cast: false });
const DLX = doorL.position.x, DRX = doorR.position.x;

// ---------------- office outside ----------------
const OF = new THREE.Group(); EL.add(OF);
box(OF, mat('#ffffff', P.carpet('#9fb4c7')), -3, -0.04, -4.4, 6, 0.04, 2.88, 2, { cast: false });
box(OF, mat('#ffffff', P.plaster('#f3d9e3', 'pinkwall')), -3, 0, -4.6, 6, 3.2, 0.2, 2.5, { cast: false });
box(OF, mat('#ffffff', P.plaster('#f1e4cc', 'cream')), -3.2, 0, -4.6, 0.2, 3.2, 3.1, 2.5, { cast: false });
box(OF, mat('#ffffff', P.plaster('#f1e4cc', 'cream')), 3, 0, -4.6, 0.2, 3.2, 3.1, 2.5, { cast: false });
box(OF, mat('#f6f3ec'), -3.2, 3.2, -4.6, 6.4, 0.1, 3.1, 0, { cast: false });
for (const x of [-1.2, 1.2]) box(OF, flat('#fffbea'), x - 0.5, 3.16, -3.6, 1.0, 0.03, 0.6, 0, { cast: false });
// banner on the back wall (wall face z -4.4; banner 4 cm in front)
const bannerTex = ctex('bdayBanner', 1024, 256, (g, w, h) => {
  g.fillStyle = '#2f6fb3'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 16; i++) { g.fillStyle = ['#ffd84a', '#f06ea9', '#ffffff', '#56c27a'][i % 4]; g.beginPath(); g.moveTo(i * 64, 0); g.lineTo(i * 64 + 64, 0); g.lineTo(i * 64 + 32, 40); g.closePath(); g.fill(); }
  g.fillStyle = '#ffffff'; g.font = 'bold 92px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('HAPPY BIRTHDAY', w / 2, 112);
  g.fillStyle = '#ffd84a'; g.font = 'bold 84px sans-serif'; g.fillText('DANA!', w / 2, 200);
  g.strokeStyle = '#2a1630'; g.lineWidth = 12; g.strokeRect(6, 6, w - 12, h - 12);
});
export const BANNER = { x: 0, y: 2.5, z: -4.36, w: 1.3, h: 0.325 };
const BAN = add(OF, new THREE.PlaneGeometry(BANNER.w, BANNER.h), flat('#ffffff', bannerTex), BANNER.x, BANNER.y, BANNER.z, { cast: false, recv: false });
TEXTPROPS.push({ name: 'banner', set: 'elev', obj: BAN, shots: [7, 8, 9] });
// streamers + balloons (strings to small weights on the floor)
const BAL = [[-0.8, 1.95, -3.3, '#f06ea9'], [-0.62, 2.2, -3.5, '#ffd84a'], [-0.95, 2.3, -3.7, '#4f8fd6'], [0.78, 2.0, -3.3, '#56c27a'], [0.95, 2.28, -3.6, '#f06ea9'], [0.62, 2.22, -3.8, '#ffd84a']];
for (const [x, y, z, c] of BAL) { add(OF, new THREE.SphereGeometry(0.13, 18, 14), mat(c), x, y, z, { cast: false }).scale.set(1, 1.18, 1);
  add(OF, new THREE.CylinderGeometry(0.004, 0.004, y - 0.15, 5), mat('#ffffff'), x, (y - 0.15) / 2, z, { cast: false });
  box(OF, mat('#c0392b'), x - 0.04, 0, z - 0.04, 0.08, 0.06, 0.08, 0, { cast: false }); }
// desk at the back left with a plant, water cooler right
box(OF, mat('#ffffff', P.wood('#f0dcc0', '#8a6a45', 'desk')), -2.6, 0.72, -4.3, 1.4, 0.04, 0.7);
for (const sx of [-2.55, -1.3]) box(OF, mat('#4a4f5c'), sx, 0, -4.25, 0.04, 0.72, 0.6);
cyl(OF, 0.13, 0.11, 0.24, '#c4673f', -1.5, 0.88, -4.0);
for (let i = 0; i < 6; i++) add(OF, new THREE.SphereGeometry(0.13, 10, 8), mat(i % 2 ? '#3f8f4f' : '#56a85e'), -1.5 + 0.1 * Math.cos(i), 1.08 + 0.06 * (i % 3), -4.0 + 0.1 * Math.sin(i));
box(OF, mat('#e9eef2'), 1.9, 0, -4.3, 0.36, 1.0, 0.36); cyl(OF, 0.15, 0.15, 0.42, '#8fd0f2', 2.08, 1.21, -4.12);

// ---------------- the donut box ----------------
export const BW = 0.42, BD = 0.3, BH = 0.09;
const pink = mat('#f7a8c4'), pinkIn = mat('#fde3ec');
// the brand print is on the box's BACK wall (it faces Greg until he turns the box round in shot 8)
const labelTex = ctex('boxLabel', 512, 134, (g, w, h) => {
  g.fillStyle = '#f7a8c4'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#ffffff'; g.strokeStyle = '#2a1630'; g.lineWidth = 6; g.beginPath(); g.roundRect(14, 10, w - 28, h - 20, 18); g.fill(); g.stroke();
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#c2185b'; g.font = 'bold 50px sans-serif'; g.fillText('LEGENDARY', w / 2, 46);
  g.fillStyle = '#2a1630'; g.font = 'bold 40px sans-serif'; g.fillText('PROTEIN DONUTS', w / 2, 96);
});
const lidTex = ctex('lidTop', 512, 366, (g, w, h) => {
  g.fillStyle = '#f7a8c4'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 40; i++) { g.fillStyle = ['#ffffff', '#ffd84a', '#7cc8f0'][i % 3]; g.save(); g.translate((i * 97) % w, (i * 53) % h); g.rotate(i); g.fillRect(-9, -3, 18, 6); g.restore(); }
});
export const BOXG = new THREE.Group(); scene.add(BOXG);
box(BOXG, pinkIn, -BW / 2, 0, -BD / 2, BW, 0.008, BD, 0, { cast: true });
box(BOXG, pink, -BW / 2, 0, BD / 2 - 0.006, BW, BH, 0.006);
const LABEL = new THREE.Mesh(new THREE.BoxGeometry(BW, BH, 0.006), [pink, pink, pink, pink, pinkIn, mat('#ffffff', labelTex)]); LABEL.position.set(0, BH / 2, -BD / 2 + 0.003); LABEL.castShadow = true; BOXG.add(LABEL);
box(BOXG, pink, -BW / 2, 0, -BD / 2 + 0.006, 0.006, BH, BD - 0.012); box(BOXG, pink, BW / 2 - 0.006, 0, -BD / 2 + 0.006, 0.006, BH, BD - 0.012);
// lid hinged along the box's LEFT short edge (local -x): it flops open sideways, so it never covers the donuts or the print
const LIDP = new THREE.Group(); LIDP.position.set(-BW / 2, BH, 0); BOXG.add(LIDP);
const LID = new THREE.Mesh(new THREE.BoxGeometry(BW + 0.008, 0.008, BD + 0.006), [pink, pink, mat('#ffffff', lidTex), pinkIn, pink, pink]);
LID.position.set((BW + 0.008) / 2, 0.004, 0); LID.castShadow = true; LIDP.add(LID);
TEXTPROPS.push({ name: 'boxlabel', set: 'elev', obj: LABEL, shots: [8, 9] });
// donuts: golden dough torus + vanilla glaze torus on top (one look everywhere, incl. Dana's)
const DOUGH = mat('#d9a05a'), GLAZE = mat('#fbf1dc');
export const DR = 0.034, DT = 0.015;
export function makeDonut(arc = Math.PI * 2) {
  const g = new THREE.Group();
  add(g, new THREE.TorusGeometry(DR, DT, 12, 28, arc), DOUGH, 0, 0, 0, { rx: Math.PI / 2 });
  const gl = add(g, new THREE.TorusGeometry(DR, DT * 1.06, 12, 28, arc), GLAZE, 0, 0.0055, 0, { rx: Math.PI / 2 }); gl.scale.set(1, 1, 0.62);
  return g;
}
export const DONUT_XZ = []; for (const z of [-0.096, 0, 0.096]) for (const x of [-0.153, -0.051, 0.051, 0.153]) DONUT_XZ.push([x, z]);
export const TAKE = 7; // Dana's donut (local x 0.153, z 0)
export const CANDLE_I = 9; // local x -0.051, z 0.096 (front row until the box is turned, then the back row)
const DONUTS = DONUT_XZ.map(([x, z]) => { const d = makeDonut(); d.position.set(x, 0.008 + DT, z); BOXG.add(d); return d; });
// candle in the candle donut + its flame
const CAND = new THREE.Group(); CAND.position.set(DONUT_XZ[CANDLE_I][0], 0.008 + DT, DONUT_XZ[CANDLE_I][1]); BOXG.add(CAND);
// a real 6 cm birthday candle: wick top 0.087 < lid underside 0.09, so it fits inside the closed box
cyl(CAND, 0.0055, 0.0055, 0.058, '#4f8fd6', 0, 0.022, 0, {}, 10);
for (let i = 0; i < 3; i++) cyl(CAND, 0.0058, 0.0058, 0.008, '#ffffff', 0, 0.03 + i * 0.016, 0, {}, 10);
cyl(CAND, 0.0012, 0.0012, 0.006, '#2a2230', 0, 0.083, 0, {}, 5);
const FLAME = new THREE.Group(); FLAME.position.set(0, 0.1, 0); CAND.add(FLAME);
add(FLAME, new THREE.SphereGeometry(0.014, 12, 10), flat('#ffb020'), 0, 0, 0, { cast: false }).scale.set(1, 1.7, 1);
add(FLAME, new THREE.SphereGeometry(0.008, 10, 8), flat('#fff3b0'), 0, -0.004, 0.004, { cast: false }).scale.set(1, 1.5, 1);
// Dana's donut (free, follows her hand), whole + bitten versions
const DN = makeDonut(); scene.add(DN); const DNB = makeDonut(Math.PI * 1.62); scene.add(DNB);
// Maya's long candle lighter: red grip + steel wand + flame at the tip (built along +z)
const LIGHTER = new THREE.Group(); scene.add(LIGHTER);
add(LIGHTER, new THREE.CylinderGeometry(0.02, 0.02, 0.13, 12), mat('#e8483f'), 0, 0, 0.065, { rx: Math.PI / 2 });
add(LIGHTER, new THREE.CylinderGeometry(0.008, 0.008, 0.3, 8), mat('#c9ccd2'), 0, 0, 0.28, { rx: Math.PI / 2 });
const LFL = add(LIGHTER, new THREE.SphereGeometry(0.016, 10, 8), flat('#ffb020'), 0, 0.012, 0.445, { cast: false }); LFL.scale.set(1, 1.6, 1);
const NOSZ = 0.43; export const LIGHTER_LEN = NOSZ;

export const SETS = { elev: { group: EL, light: { dir: [-0.25, 0.9, 0.55], tgt: [0, 0, -1], lit: [1.38, 1.36, 1.32], shade: [0.66, 0.68, 0.84], lift: [0.04, 0.045, 0.07], bg: '#cfd6de', sat: 1.06, tint: '#ffffff' } } };
const _q = new THREE.Quaternion(), _a = new THREE.Vector3(), _b = new THREE.Vector3();
/** st: floor, doors 0..1, box {p,ry,lid}, taken, dn {p, up 0..1, ry, bitten} | null, candle 0/1, lighter {from:[..], to:[..]} | null */
export function setWorld(st, f) {
  indMat.map = indTex(st.floor ?? 1);
  const k = st.doors || 0; doorL.position.x = DLX - 0.6 * k; doorR.position.x = DRX + 0.6 * k;
  OF.visible = k > 0.001;
  const B = st.box; BOXG.visible = !!B;
  if (B) { BOXG.position.set(...B.p); BOXG.rotation.set(0, B.ry || 0, 0); LIDP.rotation.z = B.lid || 0; }
  DONUTS[TAKE].visible = !st.taken;
  CAND.visible = true; FLAME.visible = !!st.candle; if (st.candle) { const s = 1 + 0.12 * Math.sin(f * 1.7) + 0.06 * Math.sin(f * 3.1); FLAME.scale.set(1, s, 1); }
  DN.visible = !!(st.dn && !st.dn.bitten); DNB.visible = !!(st.dn && st.dn.bitten);
  for (const d of [DN, DNB]) if (st.dn) { d.position.set(...st.dn.p); d.rotation.set((Math.PI / 2) * (st.dn.up || 0), st.dn.ry || 0, st.dn.rz || 0, 'YXZ'); }
  LIGHTER.visible = !!st.lighter;
  if (st.lighter) { _a.set(...st.lighter.from); _b.set(...st.lighter.to).sub(_a).normalize(); _q.setFromUnitVectors(new THREE.Vector3(0, 0, 1), _b); LIGHTER.position.copy(_a); LIGHTER.quaternion.copy(_q); LFL.visible = st.lighter.on !== false; LFL.scale.set(1, 1.6 + 0.2 * Math.sin(f * 2.1), 1); }
}
