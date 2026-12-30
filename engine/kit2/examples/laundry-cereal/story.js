// Laundry Night Cereal (Dec 30, Type B, original story) — 30 fps, N = 880. Evening laundromat; Bianca seated on the bench at the
// folding table (eating-air geometry: card z -0.62, seat 0.51, table top 0.77), dryers tumbling behind her.
import { clamp01, smooth, V, camKeys, blinkAt, jolt, handAt, biteK, chewing, biteHand, EAT_ANG } from './kit.js';
import { T, BOWL, boxPose, STACK, shirtW, shirtH } from './world.js';
export { BOWL };
export const TOTAL = 880;
export const BIANCA = { jacket: '#f2c14e', hoodie: true, pants: '#8a909e', boots: '#ffffff', hat: 'hair', style: 'spacebuns', hair: '#3b2418', skin: '#c68a5e' };
const BX = 0, BZ = -0.62, SEAT = 0.51;
export const SHOTS = [
  { id: 1, a: 0, b: 120 }, { id: 2, a: 121, b: 270 }, { id: 3, a: 271, b: 320 }, { id: 4, a: 321, b: 360 },
  { id: 5, a: 361, b: 437 }, { id: 6, a: 438, b: 742 }, { id: 7, a: 743, b: 800 }, { id: 8, a: 801, b: 879 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const B2 = [146, 196, 240], B5 = [372], B7 = [750, 776];
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'laundry', food: [], actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, f,
    cbox: { kind: 'cin', k: 0, lift: 0 }, bowl: null, pbowl: null, empties: 0, flow: 0, shirt: null, folded: false };
  const OP = { mode: 'sit', seat: SEAT, seed: 21, facing: 0, propAng: EAT_ANG };
  const bianca = (op) => st.actors.push({ id: 'bianca', o: BIANCA, view: 'front', x: BX, y: 0, z: BZ, blob: 0.4, op: { ...OP, blink: blinkAt(f, 6), ...op } });
  // a world point seen through the camera, moved onto Bianca's card plane: where her hand must be drawn to touch it
  const onCard = (x, y, z) => { const C = st.cam.pos, k = (BZ - C.z) / (z - C.z); return handAt(C.x + (x - C.x) * k - BX, C.y + (y - C.y) * k); };
  const LEFT = () => onCard(BOWL[0] - 0.13, T + 0.07, BOWL[1] + 0.02); // left hand steadies the bowl rim
  const spoon = (bites, extra = {}) => { const k = biteK(f, bites, 6, 6, 7);
    return { prop: 'spoonv', propAng: EAT_ANG, overHead: true, forkFoodColor: '#d9a05a', hands: [LEFT(), biteHand(BIANCA, { ...OP, ...extra }, k, [0.16, 0.84], 'spoonv')], expr: k > 0.6 ? 'shock' : chewing(f, bites) ? 'smile' : 'grin', k, ...extra }; };
  // pour: hand reaches the standing box, lifts it over the bowl, tips it (squares stream out of the opening), puts it back
  const pour = (t0, kind = 'cin', maxFlow = 1, shake = false) => {
    const reach = smooth((f - t0) / 10), lift = smooth((f - t0 - 10) / 10) * (1 - smooth((f - t0 - 44) / 10)),
      tip = smooth((f - t0 - 18) / 8) * (1 - smooth((f - t0 - 38) / 7)), sh = shake ? 0.12 * Math.sin((f - t0) * 2 * Math.PI / 8) * tip : 0;
    st.cbox = { kind, k: tip + sh, lift };
    st.flow = tip > 0.85 ? maxFlow * clamp01((f - t0 - 24) / 4) * (1 - clamp01((f - t0 - 36) / 3)) : 0;
    const g = onCard(...boxPose(tip + sh, lift).grip), r = handAt(0.16, 0.84);
    const hand = f - t0 < 10 ? [r[0] + (g[0] - r[0]) * reach, r[1] + (g[1] - r[1]) * reach] : f - t0 > 54 ? [g[0] + (r[0] - g[0]) * smooth((f - t0 - 54) / 8), g[1] + (r[1] - g[1]) * smooth((f - t0 - 54) / 8)] : g;
    return { prop: null, overHead: true, hands: [LEFT(), hand] };
  };
  const cam = (p0, p1, l, fov = 46) => camKeys([{ f: s.a, pos: p0, look: l, fov }, { f: s.b, pos: p1, look: l.clone(), fov }], f, 0);
  const foc = () => st.cam.pos.distanceTo(V(0, 1.0, -0.45));
  const cut = (n = 5, a = 0.45) => (f < s.a + n ? a * (1 - (f - s.a) / n) : 0);
  switch (s.id) {
    case 1: { // Bianca is cutting, and on laundry night, dinner is cereal: wide laundromat, she pours a bowl
      st.cam = cam(V(0.15, 1.6, 3.05), V(0.15, 1.6, 3.05), V(0.0, 1.05, -0.9), 50); // static: busy dryer wall shimmers on camera creeps
      st.bowl = f < 86 ? 0 : 0.04 + 0.31 * clamp01((f - 86) / 20);
      const e = f >= 60 ? pour(60) : { hands: [LEFT(), handAt(0.16, 0.84)] };
      bianca({ ...e, expr: f > 90 ? 'grin' : 'smile', look: f > 60 && f < 112 ? 0.25 : 0 });
      st.focus = foc(); st.cInf = 3; break;
    }
    case 2: { // one bowl of Cinnamon Toast Crunch: 170 cal, 2 g protein
      st.cam = cam(V(0.25, 1.45, 2.3), V(0.25, 1.44, 2.12), V(0.05, 0.98, -0.4), 45);
      const n = B2.filter((b) => f >= b + 8).length; st.bowl = 0.35 - 0.06 * n;
      const e = spoon(B2); bianca({ ...e, expr: f > 248 && e.k < 0.3 ? 'nervous' : e.expr });
      st.focus = foc(); st.cInf = 4; st.flash = cut(); break;
    }
    case 3: // the dryer takes an hour: close on the dryers (Bianca is behind the camera)
      st.cam = camKeys([{ f: 271, pos: V(-0.12, 1.3, -1.55), look: V(-0.12, 0.98, -3.1), fov: 50 }, { f: 320, pos: V(-0.12, 1.29, -1.7), look: V(-0.12, 0.98, -3.1), fov: 50 }], f, 0);
      st.bowl = 0.17; st.focus = 1.8; st.cInf = 3; st.flash = cut(); break;
    case 4: { // the box doesn't: a second bowl, poured fast, the box shaken for the last squares
      st.cam = cam(V(0.25, 1.45, 2.22), V(0.25, 1.45, 2.22), V(0.05, 0.98, -0.4), 45);
      st.empties = 1; st.bowl = f < 346 ? 0 : 0.04 + 0.26 * clamp01((f - 346) / 11);
      bianca({ ...pour(321, 'cin', 0.55, true), expr: f > 340 ? 'nervous' : 'stern', look: 0.25 });
      st.focus = foc(); st.cInf = 4; st.flash = cut(); break;
    }
    case 5: { // by the second cycle she's on bowl three: two empties stacked, box tipped over empty
      st.cam = cam(V(0.1, 1.55, 2.9), V(0.1, 1.55, 2.9), V(0.0, 1.02, -0.6), 48);
      st.empties = 2; st.cbox = { kind: 'cin', tipped: true }; st.bowl = 0.22;
      const e = spoon(B5); bianca({ ...e, expr: f > 400 ? 'nervous' : e.expr, headTilt: f > 405 ? 4 * Math.sin((f - 405) / 4) : 0 });
      st.focus = foc(); st.cInf = 3; st.flash = cut(); st.kick = jolt(f, 414, 5); break;
    }
    case 6: // phone: Bianca framed low, the phone overlay high above her head
      st.cam = camKeys([{ f: 438, pos: V(0.0, 1.8, 3.15), look: V(0.0, 2.02, -0.62), fov: 48 }, { f: 742, pos: V(0.0, 1.8, 3.05), look: V(0.0, 2.02, -0.62), fov: 48 }], f, 0);
      st.empties = 2; st.cbox = { kind: 'cin', tipped: true }; st.bowl = 0.22;
      bianca({ prop: 'phone', propAng: 0, overHead: true, expr: f > 690 ? 'grin' : 'smile', look: 0.1 });
      st.focus = st.cam.pos.distanceTo(V(0, 1.3, BZ)); st.cInf = f < 452 ? 4 : 4 + 12 * smooth((f - 452) / 12); st.flash = f < 444 ? 0.8 * (1 - (f - 438) / 6) : 0;
      if (f > 728) st.cInf = 16 - 12 * smooth((f - 728) / 10); break;
    case 7: { // one bowl, one cycle: the protein cereal
      st.cam = cam(V(0.25, 1.45, 2.3), V(0.25, 1.44, 2.15), V(0.05, 0.98, -0.4), 45);
      st.cbox = { kind: 'pro', k: 0, lift: 0 }; const n = B7.filter((b) => f >= b + 8).length; st.pbowl = 0.3 - 0.08 * n;
      bianca(spoon(B7)); st.focus = foc(); st.cInf = 4; st.flash = cut(); break;
    }
    case 8: { // now the only thing still spinning is the dryer: she folds a shirt, calm; dryers tumble behind her
      st.cam = cam(V(0.12, 1.6, 3.1), V(0.12, 1.6, 3.1), V(0.0, 1.05, -0.9), 50);
      st.cbox = { kind: 'pro', k: 0, lift: 0 }; st.folded = true;
      // standing at the folding table, she holds a T-shirt out by its shoulders over the table (to her side, clear of her torso),
      // tucks the sleeves in, folds it in half, then lays it flat on the stack; hands stay on the shirt's edges throughout
      const t = f - 801, k = smooth((t - 10) / 30) * 0.5 + smooth((t - 42) / 12) * 0.5, put = smooth((t - 56) / 14), back = smooth((t - 70) / 8);
      const H0 = [-0.4, 1.17, -0.42], top = H0[1], hh = 0.36 * shirtH(k), hw = 0.17 * shirtW(k);
      const P1 = [STACK[0], STACK[1] + 0.09, STACK[2]];
      const sx = H0[0] + (P1[0] - H0[0]) * put, sz = H0[2] + (P1[2] - H0[2]) * put, sy = (top - hh / 2) + (P1[1] - (top - hh / 2)) * put;
      st.shirt = { x: sx, y: sy, z: sz, k, flat: put };
      const ey = (top + (P1[1] + 0.02 - top) * put) + 0.008 * Math.sin(t * 0.5) * (1 - put); // hands on the shoulder corners (upright) / side edges (laid down)
      const L = onCard(sx - hw - 0.01, ey, sz), Rr = onCard(sx + hw + 0.01, ey, sz), rl = handAt(-0.22, 0.82), rr = handAt(0.22, 0.82);
      const mix = (a, b) => [a[0] + (b[0] - a[0]) * back, a[1] + (b[1] - a[1]) * back];
      bianca({ mode: 'stand', seat: undefined, expr: f > 846 ? 'smile' : 'neutral', look: f > 852 ? -0.3 : -0.25, overHead: true, hands: [mix(L, rl), mix(Rr, rr)] });
      st.focus = foc(); st.cInf = 3; st.flash = cut(); break;
    }
  }
  return st;
}
