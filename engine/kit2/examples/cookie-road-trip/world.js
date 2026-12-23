// Four Stores, One Cookie Swap — sets.
// road (x 0): kit2 carset.js car seen head-on, plus a rear bench + booster for Marco's son and a tall plain H-E-B pylon sign that the
//   car has just driven past (it recedes behind the car in shot 1: the twist pays it off).
// bakery (x 100), gas (x 200), almond (x 300), heb (x 400): small shop interiors built by makeShop(); counter/rack along the back wall,
//   customers stand on the floor in front of it (z >= -1.2). All signs/tags are boxes >= 3 cm in front of what is behind them.
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import * as P from './paint.js';
import { ctex } from './paint.js';
import { makeRoad } from './carset.js';

const cyl = (G, r0, r1, h, c, x, y, z, o = {}) => add(G, new THREE.CylinderGeometry(r0, r1, h, 20), typeof c === 'string' ? mat(c) : c, x, y + h / 2, z, o);
const sph = (G, r, c, x, y, z, sx = 1, sy = 1, sz = 1) => { const m = add(G, new THREE.SphereGeometry(r, 14, 10), typeof c === 'string' ? mat(c) : c, x, y, z); m.scale.set(sx, sy, sz); return m; };
// real H-E-B logo (from Nabil's app repo; replaces the old plain-text store tags, Nabil Dec 22)
export const HEB_IMG = new Image(); HEB_IMG.src = 'assets/heb.png'; await HEB_IMG.decode();
/** every text-bearing mesh, for tools/check_text.mjs (must be fully in frame with 40 px margin or fully out, never covered) */
export const TEXT = [];
const reg = (m, name, set) => { TEXT.push({ m, name, set }); return m; };
export const signTex = (text, bg, fg = '#2a1630', w = 1024, h = 256, size = 120, sub = '', subSize = 0) => ctex('sg' + text + bg + fg + sub + subSize, w, h, (g) => {
  g.fillStyle = bg; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(20,12,24,0.85)'; g.lineWidth = 14; g.strokeRect(7, 7, w - 14, h - 14);
  g.fillStyle = fg; g.font = `bold ${size}px sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, w / 2, sub ? h * 0.4 : h / 2 + 6);
  if (sub) { g.font = `bold ${subSize || Math.round(size * 0.42)}px sans-serif`; g.fillText(sub, w / 2, h * 0.78); }
});

// ---------------- ROAD ----------------
const road = makeRoad(0);
road.dashBox.visible = false;
{ // rear bench + booster (car group space; car faces +z, rear wall at z -1.5)
  const seatM = mat('#e8833a');
  box(road.car, seatM, -0.8, 0.3, -1.38, 1.6, 0.5, 0.46);          // rear bench, top 0.8
  box(road.car, seatM, -0.8, 0.8, -1.42, 1.6, 0.62, 0.1);          // rear seat back
  box(road.car, mat('#4f8fd6'), -0.64, 0.8, -1.32, 0.44, 0.14, 0.42); // booster behind the (folded) passenger seat, top 0.94
  box(road.car, mat('#4f8fd6'), -0.64, 0.94, -1.36, 0.44, 0.36, 0.08);
  for (const x of [-0.64, -0.24]) box(road.car, mat('#4f8fd6'), x, 0.94, -1.32, 0.04, 0.12, 0.4); // booster arm rests
  // the front passenger seat back + headrest are folded away so the back seat and booster read clearly
  for (const m of road.car.children) if (Math.abs(m.position.x + 0.42) < 0.01 && m.position.y > 0.9 && m.position.z < -0.4 && m.position.z > -0.7) m.visible = false;
}
// the H-E-B the car already passed: a tall plain pylon on the right shoulder behind the car (sign faces the road / camera)
const pylon = new THREE.Group(); road.group.add(pylon);
for (const x of [-0.7, 0.7]) box(pylon, mat('#8a8f98'), x - 0.08, 0, -0.08, 0.16, 4.0, 0.16);
box(pylon, mat('#3b3f52'), -1.5, 3.9, -0.12, 3.0, 1.35, 0.14);
box(pylon, mat('#f7f3ea'), -1.42, 3.97, 0.0, 2.84, 1.21, 0.05, 0, { cast: false });
const hebLogoTex = ctex('hebLogo', 1000, 348, (g, w, h) => { g.clearRect(0, 0, w, h); g.drawImage(HEB_IMG, 0, 0, w, h); });
const pylonLogo = add(pylon, new THREE.PlaneGeometry(2.5, 2.5 * 174 / 500), new THREE.MeshBasicMaterial({ map: hebLogoTex, transparent: true, alphaTest: 0.5 }), 0, 4.575, 0.09, { cast: false, recv: false });
reg(pylonLogo, 'pylon H-E-B logo', 'road');
export const PYLON_X = 2.1, PYLON_Z0 = -16.5;
// hands on the rim at 10 and 2 (in front of the rim so they read; the card's arms reach to them)
const skinM = mat('#c98d5e');
const WHANDS = [-1, 1].map((sd) => add(road.wheel, new THREE.SphereGeometry(0.038, 14, 10), skinM, sd * 0.147, 0.085, 0.03));
// hazard lights (amber, blink while pulled over)
const HAZ = [-0.72, 0.72].map((x) => add(road.car, new THREE.BoxGeometry(0.16, 0.08, 0.04), flat('#ffb020'), x, 0.52, 1.535, { cast: false }));

// ---------------- SHOP INTERIORS ----------------
function shell(ox, wall, floorA, floorB) {
  const G = new THREE.Group(); G.position.set(ox, 0, 0); scene.add(G);
  box(G, mat('#ffffff', P.tiles(floorA, floorB, 6)), -6, -0.1, -2.8, 12, 0.1, 10, 1.2, { cast: false });
  box(G, mat('#ffffff', P.plaster(wall, 'w' + ox)), -6, 0, -2.8, 12, 3.4, 0.2, 2.5, { cast: false });
  box(G, mat('#ffffff', P.plaster(wall, 'wl' + ox)), -6.2, 0, -2.8, 0.2, 3.4, 10, 2.5, { cast: false });
  box(G, mat('#ffffff', P.plaster(wall, 'wr' + ox)), 6, 0, -2.8, 0.2, 3.4, 10, 2.5, { cast: false });
  box(G, mat('#f6f3ec'), -6, 3.4, -2.8, 12, 0.1, 10, 0, { cast: false });
  for (const x of [-3, 0, 3]) box(G, flat('#fffbe8'), x - 0.7, 3.32, -1.0, 1.4, 0.06, 0.35, 0, { cast: false });
  return G;
}
const LIGHT_IN = (bg) => ({ dir: [-0.35, 0.9, 0.45], tgt: [0, 0, -1.5], lit: [1.44, 1.42, 1.36], shade: [0.62, 0.62, 0.82], lift: [0.03, 0.035, 0.06], bg, sat: 1.08, tint: '#ffffff' });
const tag = (text, bg = '#fffdf4', fg = '#d63a3a') => ctex('tagfit' + text + bg, 256, 128, (g, w, h) => { g.fillStyle = bg; g.fillRect(0, 0, w, h); g.strokeStyle = '#2a1630'; g.lineWidth = 8; g.strokeRect(4, 4, w - 8, h - 8);
  g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle'; const ls = text.split('|'), base = ls.length > 1 ? 40 : 52;
  ls.forEach((l, i) => { g.font = `bold ${base}px sans-serif`; const sz = Math.min(base, Math.floor(base * (w - 36) / g.measureText(l).width)); g.font = `bold ${sz}px sans-serif`; g.fillText(l, w / 2, h / 2 + (i - (ls.length - 1) / 2) * 46 + 3); }); }); // text auto-fits inside the tag

// bakery: glass display case with three trays of cookies, each with a "MAY CONTAIN PEANUTS" tag; menu board behind
function makeBakery(ox) {
  const G = shell(ox, '#f6dfe6', '#f3ece0', '#d8ccb8');
  box(G, mat('#e0457b'), -6, 2.5, -2.62, 12, 0.16, 0.05, 0, { cast: false });
  reg(box(G, flat('#ffffff', signTex('BAKERY', '#fff6f0', '#c0567a', 768, 256, 150)), -0.6, 2.0, -2.55, 1.8, 0.6, 0.06, 0, { cast: false }), 'BAKERY sign', 'bakery');
  // back shelf with cakes
  box(G, mat('#ffffff', P.cabinet('#e9d3c0')), -3, 0, -2.6, 6, 0.95, 0.55);
  box(G, mat('#f7f3ea'), -3.05, 0.95, -2.62, 6.1, 0.05, 0.6, 0, { cast: false });
  for (const [x, c] of [[-0.85, '#f8bbd0'], [0.15, '#f2c14e'], [1.15, '#c98a4a']]) { cyl(G, 0.22, 0.22, 0.22, c, x, 1.0, -2.3); cyl(G, 0.23, 0.23, 0.04, '#e0457b', x, 1.2, -2.3); }
  // display case (front face z -0.55)
  box(G, mat('#ffffff', P.wood('#d9a05a', '#8a5a32', 'bakecase')), -2.0, 0, -1.4, 4.0, 0.7, 0.85);
  box(G, mat('#e0457b'), -2.02, 0.55, -0.57, 4.04, 0.08, 0.04, 0, { cast: false });
  box(G, mat('#f4ecd8'), -2.0, 0.7, -1.4, 4.0, 0.04, 0.85, 0, { cast: false });
  const glassM = new THREE.MeshLambertMaterial({ color: '#cfeaf2', transparent: true, opacity: 0.16, depthWrite: false });
  add(G, new THREE.PlaneGeometry(4.0, 0.55), glassM, 0, 1.0, -0.6, { rx: -0.25, cast: false, recv: false });
  box(G, mat('#c9ced6'), -2.02, 0.7, -0.66, 0.04, 0.55, 0.1); box(G, mat('#c9ced6'), 1.98, 0.7, -0.66, 0.04, 0.55, 0.1);
  const cookieCols = [['#c98a4a', '#5a3b22'], ['#e9c46a', '#c0567a'], ['#8a5a32', '#f4ecd8']];
  [-0.6, 0.3, 1.2].forEach((x, i) => {
    box(G, mat('#d9dde3'), x - 0.42, 0.74, -1.2, 0.84, 0.03, 0.5, 0, { cast: false });
    for (let k = 0; k < 6; k++) { const cx = x - 0.27 + (k % 3) * 0.27, cz = -1.08 + Math.floor(k / 3) * 0.22; cyl(G, 0.11, 0.11, 0.035, cookieCols[i][0], cx, 0.77, cz); for (let c = 0; c < 3; c++) sph(G, 0.018, cookieCols[i][1], cx + 0.05 * Math.cos(c * 2.1 + k), 0.81, cz + 0.05 * Math.sin(c * 2.1 + k)); }
    // tag on a little stand at the front of the tray, leaning back, 4 cm behind the glass
    if (i < 2) reg(box(G, flat('#ffffff', tag('MAY CONTAIN|PEANUTS')), x - 0.22, 0.8, -0.74, 0.44, 0.22, 0.02, 0, { cast: false }), 'bakery tag ' + i, 'bakery');
  });
  for (const x of [-4.5, 4.5]) { box(G, mat('#c4673f'), x - 0.25, 0, -2.2, 0.5, 0.5, 0.5); for (let k = 0; k < 5; k++) sph(G, 0.25, k % 2 ? '#3f8f4f' : '#56a85e', x + 0.15 * Math.cos(k * 1.3), 0.75 + 0.08 * (k % 2), -1.95 + 0.15 * Math.sin(k * 1.3)); }
  return { group: G, light: LIGHT_IN('#f6dfe6') };
}

// gas-station mini-mart: a snack rack where everything is peanut butter + a header sign
function makeGas(ox) {
  const G = shell(ox, '#dfe9f2', '#e6e6e6', '#c9c9c9');
  box(G, mat('#e8483f'), -6, 2.6, -2.62, 12, 0.14, 0.05, 0, { cast: false });
  reg(box(G, flat('#ffffff', signTex('GAS & GO', '#ffffff', '#e8483f', 1024, 256, 140)), 1.6, 2.05, -2.55, 2.4, 0.6, 0.06, 0, { cast: false }), 'GAS & GO sign', 'gas');
  // drinks cooler on the right (doors 4 cm proud)
  box(G, mat('#c9ced6'), 2.2, 0, -2.6, 3.2, 1.95, 0.5);
  for (let i = 0; i < 4; i++) { box(G, mat('#ffffff', ctex('cool' + i, 128, 256, (g, w, h) => { g.fillStyle = '#7fb6d9'; g.fillRect(0, 0, w, h); for (let r = 0; r < 4; r++) for (let k = 0; k < 3; k++) { g.fillStyle = ['#e8483f', '#56a85e', '#f2c14e', '#4f8fd6'][(r + k + i) % 4]; g.fillRect(14 + k * 38, 30 + r * 58, 24, 44); } g.fillStyle = 'rgba(255,255,255,0.25)'; g.fillRect(10, 0, 18, h); })), 2.3 + i * 0.77, 0.12, -2.06, 0.72, 1.75, 0.04, 0, { cast: false }); }
  // the rack (x -2.6..0.6), three shelves of PB products
  const rack = new THREE.Group(); G.add(rack); rack.position.set(-1.0, 0, -2.0);
  box(rack, mat('#b9c2c9'), -1.6, 0, -0.45, 3.2, 0.1, 0.6);
  box(rack, mat('#8a8f98'), -1.6, 0, -0.5, 3.2, 1.9, 0.05);
  for (const x of [-1.6, 1.55]) box(rack, mat('#8a8f98'), x, 0, -0.5, 0.05, 1.9, 0.6);
  const pbTex = (k) => ctex('pbp' + k, 128, 192, (g, w, h) => { const c = ['#c98a4a', '#e8483f', '#f2a02c', '#7a3b1f'][k]; g.fillStyle = c; g.fillRect(0, 0, w, h); g.fillStyle = '#fff3c4'; g.fillRect(0, h * 0.35, w, h * 0.3); g.fillStyle = '#c98a4a'; g.strokeStyle = '#7a3b1f'; g.lineWidth = 5; g.beginPath(); g.ellipse(w / 2, h * 0.43, 22, 15, 0, 0, 7); g.ellipse(w / 2, h * 0.57, 22, 15, 0, 0, 7); g.fill(); g.stroke(); /* peanut icon, no lettering */ g.strokeStyle = '#2a1630'; g.lineWidth = 8; g.strokeRect(4, 4, w - 8, h - 8); });
  for (let r = 0; r < 3; r++) {
    const y = 0.35 + r * 0.5;
    box(rack, mat('#c9d1d6'), -1.55, y, -0.45, 3.1, 0.04, 0.55);
    for (let i = 0; i < 9; i++) {
      const x = -1.4 + i * 0.34, k = (i + r) % 4;
      if (k === 3) { cyl(rack, 0.1, 0.1, 0.2, mat('#c98a4a'), x + 0.1, y + 0.04, -0.2); cyl(rack, 0.105, 0.105, 0.05, '#e8483f', x + 0.1, y + 0.24, -0.2); }
      else box(rack, mat('#ffffff', pbTex(k)), x, y + 0.04, -0.3, 0.24, 0.32, 0.16);
    }
  }
  reg(box(rack, flat('#ffffff', signTex('PEANUT BUTTER', '#ffd84a', '#7a3b1f', 1024, 400, 112, 'EVERYTHING!', 104)), -0.9, 1.98, -0.48, 1.8, 0.7, 0.05, 0, { cast: false }), 'PB EVERYTHING sign', 'gas');
  return { group: G, light: LIGHT_IN('#dfe9f2') };
}

// almond shop: wooden bins heaped with almonds, sacks, a big sign
const almondM = mat('#c98a4a'), almondD = mat('#a8683a');
function heap(G, x, z, w, d, y0) { for (let i = 0; i < 28; i++) { const a = i * 2.39, r = Math.sqrt(i / 28); sph(G, 0.045, i % 3 ? almondM : almondD, x + Math.cos(a) * r * w * 0.42, y0 + 0.08 * (1 - r) + 0.02, z + Math.sin(a) * r * d * 0.42, 1, 0.55, 1.6); } }
function makeAlmond(ox) {
  const G = shell(ox, '#f2e6cf', '#e9dcc2', '#cbb894');
  box(G, mat('#7a4a2f'), -6, 2.5, -2.62, 12, 0.16, 0.05, 0, { cast: false });
  reg(box(G, flat('#ffffff', signTex('ALMONDS', '#fff8ea', '#7a4a2f', 768, 256, 140)), -0.9, 2.05, -2.55, 1.8, 0.6, 0.06, 0, { cast: false }), 'ALMONDS sign', 'almond');
  // tiered bins along the back
  [-1.8, -0.6, 0.6, 1.8].forEach((x, i) => {
    box(G, mat('#ffffff', P.wood('#b97a4a', '#6a4528', 'bin' + i)), x - 0.5, 0, -2.2, 1.0, 0.75, 0.8);
    box(G, mat('#3b2a24'), x - 0.46, 0.75, -2.16, 0.92, 0.02, 0.72, 0, { cast: false });
    heap(G, x, -1.8, 0.92, 0.72, 0.76);
  });
  // burlap sacks at the sides
  for (const x of [-3.2, 3.2]) { sph(G, 0.38, '#c9a36a', x, 0.38, -1.8, 1, 1.15, 1); heap(G, x, -1.8, 0.5, 0.5, 0.78); }
  return { group: G, light: LIGHT_IN('#f2e6cf') };
}

// H-E-B refrigerated aisle: an open dairy case whose middle shelf is cookie-dough tubes; plain "AISLE 12" sign
export const TUBE_LEN = 0.32, TUBE_R = 0.052;
export const tubeTex = () => ctex('sltube', 512, 160, (g, w, h) => {
  g.fillStyle = '#f2c14e'; g.fillRect(0, 0, w, h); g.fillStyle = '#2a1630'; g.fillRect(0, h * 0.62, w, h * 0.16);
  g.fillStyle = '#2a1630'; g.font = 'bold 44px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('COOKIE DOUGH', w / 2, h * 0.34);
  g.fillStyle = '#ffffff'; g.font = 'bold 22px sans-serif'; g.fillText('CHOCOLATE CHUNK', w / 2, h * 0.7);
  for (let i = 0; i < 9; i++) { g.fillStyle = '#6b3e22'; g.beginPath(); g.arc(30 + i * 56, h * 0.9, 7, 0, 7); g.fill(); }
});
const tubePlain = () => ctex('sltubeP', 256, 80, (g, w, h) => { g.fillStyle = '#f2c14e'; g.fillRect(0, 0, w, h); g.fillStyle = '#2a1630'; g.fillRect(0, h * 0.62, w, h * 0.16); for (let i = 0; i < 6; i++) { g.fillStyle = '#6b3e22'; g.beginPath(); g.arc(20 + i * 44, h * 0.3, 6, 0, 7); g.fill(); } });
function makeTube(parent, hero = false) {
  const T = new THREE.Group(); parent.add(T);
  const side = mat('#ffffff', hero ? tubeTex() : tubePlain()), cap = mat('#2a1630');
  add(T, new THREE.CylinderGeometry(TUBE_R, TUBE_R, TUBE_LEN, 22), [side, cap, cap], 0, 0, 0, { rz: Math.PI / 2 });
  for (const s of [-1, 1]) add(T, new THREE.CylinderGeometry(0.012, TUBE_R * 0.8, 0.03, 12), cap, s * (TUBE_LEN / 2 + 0.014), 0, 0, { rz: s * Math.PI / 2 });
  return T;
}
function makeHeb(ox) {
  const G = shell(ox, '#e3efe8', '#ece7dc', '#c9c0ae');
  box(G, mat('#2a9d8f'), -6, 2.55, -2.62, 12, 0.14, 0.05, 0, { cast: false });
  const aisleTex = ctex('aisle12logo', 1024, 300, (g, w, h) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(20,12,24,0.85)'; g.lineWidth = 14; g.strokeRect(7, 7, w - 14, h - 14);
    g.drawImage(HEB_IMG, 40, 85, 375, 130); g.fillStyle = '#2a6f8f'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = 'bold 120px sans-serif'; g.fillText('AISLE 12', 715, 120); g.font = 'bold 50px sans-serif'; g.fillText('REFRIGERATED', 715, 222); });
  reg(box(G, flat('#ffffff', aisleTex), -0.95, 2.1, -2.55, 1.9, 0.557, 0.06, 0, { cast: false }), 'AISLE 12 sign', 'heb');
  // hanging aisle sign
  reg(add(G, new THREE.PlaneGeometry(1.2, 0.5), flat('#ffffff', signTex('AISLE 12', '#2a9d8f', '#ffffff', 768, 320, 150)), 2.6, 2.75, -1.2, { cast: false, recv: false }), 'hanging AISLE 12', 'heb');
  for (const x of [2.1, 3.1]) add(G, new THREE.CylinderGeometry(0.008, 0.008, 0.45, 6), mat('#4a4f5c'), x, 3.15, -1.2);
  // open case: body, 3 shelves, cold lip
  box(G, mat('#d9dde3'), -2.6, 0, -2.6, 5.2, 2.0, 0.85);
  box(G, mat('#b9c2c9'), -2.55, 0.05, -2.5, 5.1, 1.9, 0.05, 0, { cast: false });
  const prodCols = ['#ffffff', '#4f8fd6', '#f2c14e', '#e8483f', '#56a85e'];
  for (let r = 0; r < 3; r++) {
    const y = 0.45 + r * 0.5;
    box(G, mat('#c9d1d6'), -2.55, y, -2.45, 5.1, 0.04, 0.68);
    box(G, mat('#ffffff'), -2.55, y - 0.04, -1.77, 5.1, 0.07, 0.03, 0, { cast: false });
    if (r === 1) { for (let i = 0; i < 13; i++) for (let s = 0; s < 2; s++) { const t = makeTube(G); t.position.set(-2.3 + i * 0.36 + 0.16, y + 0.04 + TUBE_R + s * 0.105, -2.05); } }
    else for (let i = 0; i < 12; i++) { const c = prodCols[(i + r) % 5]; if ((i + r) % 2) cyl(G, 0.1, 0.1, 0.3, c, -2.3 + i * 0.42 + 0.1, y + 0.04, -2.15); else box(G, mat(c), -2.3 + i * 0.42, y + 0.04, -2.3, 0.22, 0.28, 0.22); }
  }
  // glass doors on the case: mullions every 0.85 m + handles (in front of the case at z -1.70), faint glass
  const glassD = new THREE.MeshLambertMaterial({ color: '#dff3fb', transparent: true, opacity: 0.12, depthWrite: false });
  for (let i = 0; i <= 6; i++) box(G, mat('#c9ced6'), -2.6 + i * 0.86 - 0.03, 0.05, -1.71, 0.06, 1.95, 0.05, 0, { cast: false });
  box(G, mat('#c9ced6'), -2.6, 1.95, -1.71, 5.2, 0.08, 0.05, 0, { cast: false }); box(G, mat('#c9ced6'), -2.6, 0.05, -1.71, 5.2, 0.06, 0.05, 0, { cast: false });
  for (let i = 0; i < 6; i++) { add(G, new THREE.PlaneGeometry(0.8, 1.85), glassD, -2.6 + i * 0.86 + 0.43, 1.0, -1.68, { cast: false, recv: false }); box(G, mat('#8a8f98'), -2.6 + i * 0.86 + 0.72, 0.8, -1.66, 0.04, 0.5, 0.04, 0, { cast: false }); }
  // shelf tag for the dough (4 cm proud of the shelf lip)
  // (no shelf tag: it sat behind a door mullion / the characters)
  return { group: G, light: LIGHT_IN('#e3efe8') };
}

const bakery = makeBakery(100), gas = makeGas(200), almond = makeAlmond(300), heb = makeHeb(400);
// the hero tube Marco holds in the last shot (same model as the shelf tubes)
const heroTube = makeTube(scene, true);
reg(heroTube.children[0], 'hero tube label', 'heb');
export const SETS = { road, bakery, gas, almond, heb };
export function setWorld(st) {
  road.update(st.dist || 0, st.steer || 0, st.bump || 0);
  road.car.position.x = st.carX || 0;
  const wh = st.wheelHands || [false, false]; WHANDS.forEach((m, i) => { m.visible = !!wh[i]; });
  HAZ.forEach((m) => { m.visible = !!st.hazard; });
  pylon.position.set(PYLON_X, 0, PYLON_Z0 - (st.dist || 0));
  pylon.visible = st.set === 'road' && st.shot === 1;
  const t = st.tube; heroTube.visible = !!t; if (t) { heroTube.position.set(t[0], t[1], t[2]); heroTube.rotation.set(0, t[3] || 0, t[4] || 0); }
}
