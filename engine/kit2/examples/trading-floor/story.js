// Fruit Snacks Are Up 300% — shot plan (30 fps). Halal. Middle-school cafeteria lunch table as a trading floor.
// Idris (new: green hoodie, glasses, swoop) eats halal → gummy bears are hot (Maya waves a bag) → he scans it: Misses: Halal, gelatin
// → no deal, he slides it back → Filters → Tags → Dietary: Halal → YumEarth Fruit Snacks (70 cal, no gelatin) → next day he walks in
// with a carton of six packs → the market goes wild → FRUIT SNACKS ▲300% → twist: he holds. Idris is not selling.
import { smooth, V, camKeys, blinkAt, handAt, lerp, clamp01 } from './kit.js';
import { TOP, BENCH, GUM, CART } from './world.js';
export const TOTAL = 937;
export const IDRIS = { build: 'kid', jacket: '#3f8f4f', hoodie: true, pants: '#2f3a56', boots: '#f4f1ea', hat: 'hair', style: 'swoop', hair: '#1d1410', skin: '#a8724a', collar: '#2f6b3f', glasses: true };
export const MAYA = { build: 'kid', jacket: '#e8483f', pants: '#3b4256', boots: '#ffffff', hat: 'hair', style: 'pigtails', hair: '#5a3424', tie2: '#f2c14e', skin: '#e8b48f', collar: '#ffffff' };
export const BEN = { build: 'kid', jacket: '#4f8fd6', pants: '#2b2e36', boots: '#e8483f', hat: 'hair', style: 'afro', hair: '#1d1410', skin: '#6b4228', collar: '#f4f1ea' };
export const ZOE = { build: 'kid', jacket: '#f2c14e', pants: '#5b616b', boots: '#4f8fd6', hat: 'hair', style: 'bob', hair: '#c9772f', skin: '#f0c8a0', collar: '#ffffff' };
export const SHOTS = [
  { id: 1, a: 0, b: 125 }, { id: 2, a: 126, b: 200 }, { id: 3, a: 201, b: 345 }, { id: 4, a: 346, b: 385 },
  { id: 5, a: 386, b: 612 }, { id: 6, a: 613, b: 712 }, { id: 7, a: 713, b: 785 }, { id: 8, a: 786, b: 870 }, { id: 9, a: 871, b: 936 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const SZ = -0.70, XB = -1.6, XM = -0.8, XI = 0.4, XZ = 1.1;
const SEAT = BENCH;
const basis = (cam, cx, cz) => { const th = Math.atan2(cam.pos.x - cx, cam.pos.z - cz); return { r: V(Math.cos(th), 0, -Math.sin(th)), n: V(Math.sin(th), 0, Math.cos(th)), th }; };
export function handWorld(cam, cx, cz, dx, dy, depth = 0) { const { r, n } = basis(cam, cx, cz); return [cx + r.x * dx + n.x * depth, dy, cz + r.z * dx + n.z * depth]; }
/** hand (card dx, dy) that lands on world point P, projected along the camera ray onto the card plane */
export function planeHand(cam, cx, cz, P) {
  const { r, n } = basis(cam, cx, cz), C = V(cx, 0, cz), c = cam.pos, Q = V(...P), d = Q.clone().sub(c);
  const t = n.dot(C.clone().sub(c)) / n.dot(d), Hh = c.clone().add(d.multiplyScalar(t));
  return [Hh.clone().sub(C).dot(r), Hh.y];
}
const mix = (a, b, k) => a.map((v, i) => lerp(v, b[i], k));
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'cafe', actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, gum: null, carton: null, banner: ![3, 5, 8, 9].includes(s.id) };
  const put = (id, o, x, z, op, extra = {}) => st.actors.push({ id, o, view: 'front', x, y: 0, z, blob: 0.4, ...extra, op: { mode: 'stand', seed: id.length * 7 + 3, expr: 'smile', facing: 0, look: 0, ...op } });
  const sit = (id, o, x, op) => put(id, o, x, SZ, { mode: 'sit', seat: SEAT, hands: [handAt(-0.13, 0.72), handAt(0.13, 0.72)], ...op }, { blob: 0 });
  const still = (p0, p1, l0, fov = 50) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p1, look: l0.clone(), fov }], f, 0);
  const fin = (k = 0.45) => (s.a === 0 ? 0 : f < s.a + 5 ? k * (1 - (f - s.a) / 5) : 0);
  const wave = (k, a = 0.04) => a * Math.sin(f / 7 + k);   // slow trader waves (≥ 6-frame period)
  // trader poses: a snack held up high in the right hand, left hand cupped at the mouth (shouting an offer)
  const trader = (id, o, x, prop, k, op = {}) => sit(id, o, x, { prop, expr: 'grin', hands: [handAt(-0.06, 0.98), handAt(0.2 + wave(k, 0.03), 0.98 + wave(k, 0.06))], ...op });
  const gumHeldBy = (cx, h, depth = 0.05, rz = 0) => { st.gum = { p: handWorld(st.cam, cx, SZ, h[0], h[1] + GUM.h / 2 - 0.03, depth), ry: basis(st.cam, cx, SZ).th, rz }; };
  switch (s.id) {
    case 1: { // Idris eats halal, and the lunch table is a trading floor. (wide: four kids on the far bench, three holding snacks up like traders)
      st.cam = still(V(0.15, 1.55, 4.1), V(0.15, 1.54, 3.95), V(0.15, 0.85, -0.7), 54);
      const hm = [0.2 + wave(2, 0.02), 1.12 + wave(2)];
      sit('maya', MAYA, XM, { expr: 'grin', look: 0.2, hands: [handAt(-0.06, 0.98), handAt(...hm)] }); gumHeldBy(XM, hm);
      sit('idris', IDRIS, XI, { expr: 'smile', look: f < 60 ? 0 : -0.4, facing: 0 });
      trader('zoe', ZOE, XZ, 'bar', 4, { look: -0.4, facing: -0.2 });
      st.focus = st.cam.pos.distanceTo(V(0, 1.0, SZ)); st.cInf = 0.6; break;
    }
    case 2: { // Today, gummy bears are hot. (Maya waves the bag; Ben and Zoe reach; she offers it to Idris, he takes it)
      st.cam = still(V(-0.2, 1.1, 2.5), V(-0.2, 1.095, 2.4), V(-0.2, 0.92, -0.7), 54);
      const off = smooth((f - 172) / 12), take = smooth((f - 188) / 9);
      const up = [0.2 + wave(2, 0.03) * (1 - off), 1.14 + wave(2, 0.05) * (1 - off)];
      const gOff = [XM + 0.42, 0.9, SZ + 0.18];           // offered over the table between them
      const gUp = handWorld(st.cam, XM, SZ, up[0], up[1] + GUM.h / 2 - 0.03, 0.05);
      const gIdris = [XI - 0.17, 0.95, SZ + 0.1];
      const gp = f < 188 ? mix(gUp, gOff, off) : mix(gOff, gIdris, take);
      st.gum = { p: gp, ry: basis(st.cam, XM, SZ).th };
      const grip = [gp[0], gp[1] - GUM.h / 2 + 0.03, gp[2]];
      const mh = f < 192 ? planeHand(st.cam, XM, SZ, grip) : mix(planeHand(st.cam, XM, SZ, grip), [0.13, 0.72], smooth((f - 192) / 8));
      sit('maya', MAYA, XM, { expr: 'grin', look: 0.5, facing: 0.3, hands: [handAt(-0.13, 0.72), handAt(...mh)] });
      const reach = smooth((f - 150) / 10) * (1 - smooth((f - 180) / 10));
      const ih = f < 180 ? [-0.13, 0.72] : f < 188 ? mix([-0.13, 0.72], planeHand(st.cam, XI, SZ, grip), smooth((f - 180) / 8)) : planeHand(st.cam, XI, SZ, grip);
      sit('idris', IDRIS, XI, { expr: f > 182 ? 'neutral' : 'smile', look: -0.5, facing: -0.2, hands: [handAt(...ih), handAt(0.13, 0.72)] });
      sit('zoe', ZOE, XZ, { expr: 'shock', look: -0.6, facing: -0.3, hands: [handAt(lerp(-0.13, -0.3, reach), lerp(0.72, 1.0, reach)), handAt(0.13, 0.72)] });
      st.focus = st.cam.pos.distanceTo(V(0, 1.0, SZ)); st.cInf = 1.0; st.flash = fin(); break;
    }
    case 3: case 5: { // He scans a bag with Fitnibz: Misses: Halal. Gelatin. / So he checks Tags, Dietary, Halal … (phone left, Idris right)
      st.cam = still(V(XI - 0.29, 1.22, 1.6), V(XI - 0.29, 1.218, 1.55), V(XI - 0.29, 0.9, SZ), 50);
      const hb = [-0.3, 0.7];
      const left = s.id === 3 ? hb : [-0.13, 0.72];
      sit('idris', IDRIS, XI, { prop: 'phone', expr: s.id === 3 ? (f > 276 ? 'stern' : 'neutral') : (f > 548 ? 'grin' : 'neutral'), look: -0.3, facing: -0.1, hands: [handAt(...left), handAt(s.id === 3 ? 0.04 : 0.12, 0.69)] });
      if (s.id === 3) gumHeldBy(XI, hb, -0.06);
      const ph = s.id === 3 ? [205, 340] : [388, 600];
      st.focus = st.cam.pos.distanceTo(V(XI, 1.0, SZ)); st.flash = fin();
      st.cInf = 1.2 + 10 * smooth((f - ph[0]) / 10) * (1 - smooth((f - ph[1]) / 10)); break;
    }
    case 4: { // No deal. (two-shot: Idris slides the bag back across the table to Maya, shakes his head)
      st.cam = still(V(-0.2, 1.1, 2.5), V(-0.2, 1.095, 2.42), V(-0.2, 0.92, -0.7), 54);
      const k = smooth((f - 350) / 16), back = smooth((f - 368) / 8);
      const g0 = [XI - 0.2, TOP + 0.016, -0.38], g1 = [XI - 0.55, TOP + 0.016, -0.38], gp = mix(g0, g1, k);
      st.gum = { p: [gp[0], gp[1], gp[2]], rx: -Math.PI / 2, ry: 0, rz: 0.3 };
      const touch = planeHand(st.cam, XI, SZ, [gp[0] + 0.06, TOP + 0.03, gp[2]]);
      const ih = f < 368 ? touch : mix(touch, [-0.13, 0.72], back);
      const shake = f >= 352 && f < 376 ? 5 * Math.sin((f - 352) * (2 * Math.PI / 8)) : 0;
      sit('idris', IDRIS, XI, { expr: 'stern', look: -0.5, facing: -0.2, headTilt: shake, hands: [handAt(...ih), handAt(0.13, 0.72)] });
      sit('maya', MAYA, XM, { expr: f > 360 ? 'shock' : 'neutral', look: 0.5, facing: 0.3 });
      sit('zoe', ZOE, XZ, { expr: 'neutral', look: -0.6, facing: -0.3 });
      st.focus = st.cam.pos.distanceTo(V(0, 1.0, SZ)); st.cInf = 1.0; st.flash = fin(); break;
    }
    case 6: { // Next day, he walks in with six packs. (wide: the others at the table; Idris strolls in from the right with the carton)
      st.cam = still(V(0.15, 1.2, 3.9), V(0.15, 1.19, 3.75), V(0.15, 0.92, -0.7), 54);
      for (const [id, o, x, lk] of [['maya', MAYA, XM, 0.5], ['zoe', ZOE, XZ, 0.2]]) sit(id, o, x, { expr: 'neutral', look: f > 650 ? 0.8 : lk, facing: f > 650 ? 0.4 : 0 });
      const w = smooth((f - 630) / 52), x = lerp(0.6, 0.1, w), z = 1.35;
      const ch = [handAt(-0.15, 0.7), handAt(0.15, 0.7)];
      put('idris', IDRIS, x, z, { mode: w > 0.01 && w < 0.99 ? 'stroll' : 'stand', phase: f / 10, expr: 'smile', facing: -0.5, look: -0.6, hands: ch });
      st.carton = { p: handWorld(st.cam, x, z, 0, 0.64, 0.1), ry: basis(st.cam, x, z).th };
      st.focus = st.cam.pos.distanceTo(V(1.6, 1.0, 0.5)); st.cInf = 0.7;
      st.flash = f >= 613 && f < 619 ? 0.9 * (1 - (f - 613) / 6) : 0; break;
    }
    case 7: case 8: { // The market goes wild. / Fruit snacks are up three hundred percent. (Idris at the table end, carton on the table; offers fly)
      const P8 = s.id === 8;
      st.cam = P8 ? still(V(1.5, 1.12, 2.4), V(1.5, 1.11, 2.3), V(1.5, 0.95, -0.5), 52) : still(V(0.66, 1.35, 5.2), V(0.66, 1.348, 5.17), V(0.66, 0.9, -0.5), 58);
      const IX = 1.85, IZ = 0.1;
      const set = smooth((f - 713) / 10), cp = mix([IX - 0.12, 0.64, IZ + 0.12], [1.42, TOP, 0.0], set);
      st.carton = { p: cp, ry: -0.2 };
      const hl = planeHand(st.cam, IX, IZ, [cp[0] - CART.w / 2 + 0.02, cp[1] + 0.06, cp[2]]), hr = planeHand(st.cam, IX, IZ, [cp[0] + CART.w / 2 - 0.02, cp[1] + 0.06, cp[2]]);
      put('idris', IDRIS, IX, IZ, { expr: 'smile', facing: -0.4, look: -0.7, hands: [handAt(...hl), handAt(...hr)] });
      const go = smooth((f - 716) / 8);
      const hm = [lerp(0.13, 0.26, go) + wave(2, 0.02) * go, lerp(0.72, 1.12, go) + wave(2) * go];
      sit('maya', MAYA, XM, { prop: 'chips', expr: 'grin', look: 0.9, facing: 0.5, hands: [handAt(-0.06, 0.98), handAt(...hm)] });
      st.gum = { p: [XI - 0.55, TOP + 0.016, -0.38], rx: -Math.PI / 2, ry: 0, rz: 0.3 };
      trader('zoe', ZOE, XZ, 'bar', 4, { expr: 'grin', look: 0.8, facing: 0.4, hands: [handAt(-0.06, 0.98), handAt(lerp(0.13, 0.26, go) + wave(4, 0.02) * go, lerp(0.72, 1.14, go) + wave(4) * go)] });
      st.focus = st.cam.pos.distanceTo(V(0.6, 1.0, -0.3)); st.cInf = P8 ? 1.0 : 0.6; st.flash = fin(); break;
    }
    case 9: { // Idris is not selling. (Idris seated, arms around the carton; the others reach across)
      st.cam = still(V(0.75, 1.08, 1.85), V(0.75, 1.075, 1.78), V(0.75, 0.92, -0.7), 52);
      const cp = [XI, TOP, -0.12]; st.carton = { p: cp, ry: 0 };
      const hl = planeHand(st.cam, XI, SZ, [cp[0] - CART.w / 2 - 0.01, TOP + 0.06, cp[2]]), hr = planeHand(st.cam, XI, SZ, [cp[0] + CART.w / 2 + 0.01, TOP + 0.06, cp[2]]);
      sit('idris', IDRIS, XI, { expr: 'smile', look: f > 890 ? 0 : -0.3, facing: 0, headTilt: 4, hands: [handAt(...hl), handAt(...hr)] });
      const r = 0.5 + 0.5 * Math.sin(f / 8);
      sit('maya', MAYA, XM, { expr: 'nervous', look: 0.9, facing: 0.5, hands: [handAt(-0.13, 0.72), handAt(0.28, 0.9 + 0.04 * r)] });
      st.gum = { p: [XI - 0.55, TOP + 0.016, -0.38], rx: -Math.PI / 2, ry: 0, rz: 0.3 };
      sit('zoe', ZOE, XZ, { expr: 'nervous', look: -0.9, facing: -0.5, hands: [handAt(-0.34, 0.74 + 0.03 * (1 - r)), handAt(0.13, 0.66)] });
      st.focus = st.cam.pos.distanceTo(V(XI, 1.0, SZ)); st.cInf = 1.2; st.flash = fin(); break;
    }
  }
  return st;
}
