// Thirty Boxes (Jan 2, 2027, cutting, Type B) — shot plan (30 fps, voice 30.20 s → N = 906). See PLAN.md.
// 1 medium: night apartment full of boxes, Maren lifts a mug out of the hero box · 2a the box is empty (EMPTY ✓) ·
// 2b freezer door swings open, hand in, out with a Magnum-style bar · 3 MCU: two computed bites (240 CAL · 4g) ·
// 4 high wide: the room, thirty boxes · 5 she opens another box: two forks, holds them up, tally 3 → 4 "IT COUNTED" ·
// 6 sitting on a box with the phone (search "ice cream bars" → Cutting → Sort by Protein → Enlightened) ·
// 7 MCU sitting: Enlightened bar, bites, SAME REWARD SYSTEM / 240 → 100 CAL · 8 wide: 26 TO GO, one small bite, a nod.
import { smooth, V, camKeys, handAt, lerp, chewing, biteK, biteHand } from './kit.js';
import { HB, SEATB, FRZ } from './world.js';
export const TOTAL = 906;
export const MAREN = { jacket: '#a9abb3', pants: '#26262d', boots: '#f0ece4', hat: 'hair', style: 'pigtails', hair: '#e9c46e', skin: '#f3cdb0', collar: '#9a9ca4' };
export const SHOTS = [
  { id: 1, a: 0, b: 109 }, { id: 2, a: 110, b: 149 }, { id: 3, a: 150, b: 196 }, { id: 4, a: 197, b: 286 }, { id: 5, a: 287, b: 341 },
  { id: 6, a: 342, b: 427 }, { id: 7, a: 428, b: 721 }, { id: 8, a: 722, b: 813 }, { id: 9, a: 814, b: 905 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
const basis = (cam, cx, cz) => { const th = Math.atan2(cam.pos.x - cx, cam.pos.z - cz); return { r: V(Math.cos(th), 0, -Math.sin(th)), n: V(Math.sin(th), 0, Math.cos(th)), th }; };
export const handWorld = (cam, cx, cz, dx, dy, depth = 0) => { const { r, n } = basis(cam, cx, cz); return V(cx + r.x * dx + n.x * depth, dy, cz + r.z * dx + n.z * depth); };
export function cardPt(cam, cx, cz, P) { const { r, n } = basis(cam, cx, cz), C = V(cx, 0, cz), d = P.clone().sub(cam.pos), t = n.dot(C.clone().sub(cam.pos)) / n.dot(d);
  const X = cam.pos.clone().addScaledVector(d, t); return [r.dot(X.clone().sub(C)), X.y]; }
const H = (p) => handAt(p[0], p[1]);
const lerp2 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
const toM = (c) => [(c[0] - 300) * 0.00216, (975 - c[1]) * 0.00216];
// ---- positions ----
export const MX = HB.x - 0.36, MZ = HB.z + 0.5;          // Maren just in front of and left of the hero box (feet visible, hands reach over the rim)
export const FX = 0.42, FZ = -2.02;                        // Maren at the freezer (left of it)
export const SX = SEATB.x, SZ = SEATB.zf + 0.06;           // seated on the seat box (card on the floor at its front edge)
const SEAT = SEATB.h;
const flapEdge = (side, k) => { const a = k * 2.2, L = HB.sx / 2; return [HB.x + side * (HB.sx / 2 - L * Math.cos(a)), HB.sy + L * Math.sin(a), HB.z]; };
export const BITES3 = [214, 252], BITES8 = [734, 780], BITES9 = [846];
export const tally = (f) => (f >= 404 ? 4 : 3);
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'apt', actors: [], cInf: 0, focus: 3, flash: 0, tint: 0, cam: null, flaps: 1, door: 0, mug: null, forks: null };
  const still = (p0, l0, fov = 46, p1 = p0, l1 = l0) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p1, look: l1, fov }], f, 0);
  const maren = (x, z, op) => st.actors.push({ id: 'maren', o: MAREN, view: 'front', x, y: 0, z, blob: 0.45, op: { mode: 'stand', seed: 5, expr: 'neutral', facing: 0, ...op } });
  const onCard = (P, cx, cz) => cardPt(st.cam, cx, cz, P instanceof Array ? V(...P) : P);
  const eat = (op, bites, rest, f0) => { const k = biteK(f, bites); return { k, hand: biteHand(MAREN, op, k, rest, op.prop, op.propAng) }; };
  switch (s.id) {
    case 1: { // Maren is cutting, and she's still unpacking her new apartment.  (reaches over the rim into the box, lifts a mug out)
      st.cam = still(V(HB.x - 0.18, 1.42, 1.85), V(HB.x - 0.18, 0.9, -1.7), 46, V(HB.x - 0.18, 1.42, 1.65));
      const rim = onCard([HB.x + 0.02, HB.sy + 0.02, HB.z], MX, MZ), deep = onCard([HB.x + 0.02, HB.sy - 0.04, HB.z], MX, MZ);
      const rest = [0.2, 0.93], up = [0.18, 1.2];
      let hR = rest, mug = false;
      if (f < 8) hR = rest;
      else if (f < 20) hR = lerp2(rest, rim, smooth((f - 8) / 12));
      else if (f < 26) hR = lerp2(rim, deep, smooth((f - 20) / 6));
      else if (f < 32) { hR = lerp2(deep, rim, smooth((f - 26) / 6)); mug = true; }
      else { hR = lerp2(rim, up, smooth((f - 32) / 16)); mug = true; }
      maren(MX, MZ, { prop: mug ? 'mug' : null, overHead: true, expr: f > 50 ? 'smile' : 'neutral', look: f < 34 ? 0.35 : f > 50 ? 0.3 : 0, headTilt: f > 50 ? 4 : 0,
        hands: [H([-0.2, 0.93]), H(hR)] });
      st.focus = st.cam.pos.distanceTo(V(MX, 1.3, MZ)); st.cInf = 1.0; break;
    }
    case 2: { // Every box she empties  (the last thing comes out: a bowl; then the box is empty)
      st.cam = still(V(HB.x - 0.18, 1.5, 1.6), V(HB.x - 0.18, 0.85, -1.6), 44, V(HB.x - 0.18, 1.48, 1.45));
      st.mug = { p: [HB.x + 0.45, 0, HB.z + 0.1] };
      const rim = onCard([HB.x + 0.02, HB.sy + 0.02, HB.z], MX, MZ), deep = onCard([HB.x + 0.02, HB.sy - 0.04, HB.z], MX, MZ);
      const rest = [0.2, 0.93], up = [0.18, 1.08];
      let hR = rest, bowl = false;
      if (f < 118) hR = lerp2(rest, rim, smooth((f - 110) / 8));
      else if (f < 122) hR = lerp2(rim, deep, smooth((f - 118) / 4));
      else if (f < 126) { hR = lerp2(deep, rim, smooth((f - 122) / 4)); bowl = true; }
      else { hR = lerp2(rim, up, smooth((f - 126) / 8)); bowl = true; }
      maren(MX, MZ, { prop: bowl ? 'bowl' : null, overHead: true, expr: f > 134 ? 'grin' : 'neutral', look: f < 128 ? 0.35 : 0, headTilt: f > 134 ? -6 : 0, hands: [H([-0.2, 0.93]), H(hR)] });
      st.focus = st.cam.pos.distanceTo(V(HB.x, 0.4, HB.z)); st.cInf = 1.2; break;
    }
    case 3: { // earns her a Magnum bar.  (freezer door open, hand into the freezer, out with the bar, door closes)
      st.cam = still(V(FX - 0.35, 1.5, 0.95), V(FX + 0.25, 1.2, -2.3), 44, V(FX - 0.32, 1.5, 0.8));
      st.door = smooth((f - 150) / 9) * (1 - smooth((f - 184) / 10));
      const mouth = onCard([0.92, 1.1, -2.37], FX, FZ), inF = onCard([0.95, 1.04, -2.6], FX, FZ), rest = [0.2, 0.95], hold = [0.18, 1.1];
      let hR = rest, bar = false;
      if (f < 156) hR = rest;
      else if (f < 164) hR = lerp2(rest, mouth, smooth((f - 156) / 8));
      else if (f < 168) hR = lerp2(mouth, inF, smooth((f - 164) / 4));
      else if (f < 172) { hR = lerp2(inF, mouth, smooth((f - 168) / 4)); bar = true; }
      else { hR = lerp2(mouth, hold, smooth((f - 172) / 10)); bar = true; }
      maren(FX, FZ, { prop: bar ? 'magbar' : null, propAng: -0.25, overHead: true, expr: bar ? 'grin' : 'smile', look: f < 178 ? 0.45 : 0.1,
        hands: [H([-0.2, 0.95]), H(hR)] });
      st.focus = st.cam.pos.distanceTo(V(FX, 1.3, FZ)); st.cInf = 1.2; break;
    }
    case 4: { // Two hundred forty calories, four grams of protein.  (MCU, two bites)
      st.cam = still(V(FX - 0.14, 1.45, 0.95), V(FX, 1.12, FZ), 44, V(FX - 0.14, 1.45, 0.8));
      const op = { mode: 'stand', seed: 5, prop: 'magbar', propAng: -0.25, overHead: true };
      const n = BITES3.filter((b) => f >= b + 5).length;
      const { k, hand } = eat(op, BITES3, [0.17, 1.12]);
      maren(FX, FZ, { ...op, barLeft: 1 - 0.2 * n, expr: k > 0.6 ? 'shock' : chewing(f, BITES3) ? 'smile' : 'grin', look: 0, hands: [H([-0.2, 0.95]), hand] });
      st.focus = st.cam.pos.distanceTo(V(FX, 1.5, FZ)); st.cInf = 1.5; break;
    }
    case 5: { // She has thirty boxes.  (high wide over the whole room)
      st.cam = still(V(0.0, 4.4, 2.6), V(0.0, 0.0, -0.9), 70, V(0.0, 4.25, 2.35));
      st.mug = { p: [HB.x + 0.45, 0, HB.z + 0.1] };
      maren(MX, MZ, { prop: 'magbar', barLeft: 0.6, propAng: -0.25, overHead: true, expr: 'smile', look: 0, hands: [H([-0.2, 0.95]), H([0.17, 1.12])] });
      st.focus = 4; st.cInf = 0; break;
    }
    case 6: { // One box had two forks in it. It counted.  (hands fold the flaps open, reach in, two forks, held up)
      st.cam = still(V(HB.x - 0.18, 1.35, 1.6), V(HB.x - 0.18, 0.9, -1.7), 44, V(HB.x - 0.18, 1.35, 1.45));
      const k = smooth((f - 344) / 12); st.flaps = k;
      const rim = onCard([HB.x + 0.02, HB.sy + 0.02, HB.z], MX, MZ), deep = onCard([HB.x + 0.02, HB.sy - 0.04, HB.z], MX, MZ);
      const rest = [0.2, 0.93], restL = [-0.2, 0.93], up = [0.24, 1.5];
      const eL = onCard(flapEdge(-1, k), MX, MZ), eR = onCard(flapEdge(1, k), MX, MZ);
      let hR = rest, hL = restL, forks = false;
      if (f < 344) { const t = smooth((f - 336) / 8); hL = lerp2(restL, eL, t); hR = lerp2(rest, eR, t); }
      else if (f < 358) { hL = eL; hR = eR; }
      else if (f < 364) { hL = lerp2(eL, restL, smooth((f - 358) / 8)); hR = lerp2(eR, rim, smooth((f - 358) / 6)); }
      else if (f < 368) { hL = restL; hR = lerp2(rim, deep, smooth((f - 364) / 4)); }
      else if (f < 373) { hR = lerp2(deep, rim, smooth((f - 368) / 5)); forks = true; }
      else { hR = lerp2(rim, up, smooth((f - 373) / 12)); forks = true; }
      if (f < 362) hL = hL; 
      st.forks = null;
      maren(MX, MZ, { prop: forks ? 'forks2' : null, overHead: true, expr: f > 398 ? 'grin' : f > 380 ? 'smile' : 'neutral', look: f < 376 ? 0.35 : 0, nod: f > 400 && f < 412 ? Math.sin((f - 400) / 12 * Math.PI) : 0,
        hands: [H(hL), H(hR)] });
      st.focus = st.cam.pos.distanceTo(V(MX, 1.3, MZ)); st.cInf = 1.0; break;
    }
    case 7: { // So she opens Fitnibz ... seven grams of protein.  (sits on the seat box with the phone; phone overlay)
      st.cam = still(V(SX - 0.32, 1.2, 1.75), V(SX - 0.32, 0.86, -1.6), 44, V(SX - 0.32, 1.2, 1.65));
      st.flaps = 1; st.forks = { p: [HB.x + 0.3, 0.42, HB.z - 0.05], ry: 0.2 };
      maren(SX, SZ, { mode: 'sit', seat: SEAT, prop: 'phone', overHead: true, expr: f > 690 ? 'grin' : f > 600 ? 'smile' : 'neutral', look: 0.05,
        hands: [H([-0.1, 0.86]), H([0.1, 0.9])] });
      st.focus = st.cam.pos.distanceTo(V(SX, 1.1, SZ)); st.cInf = f < 440 ? 1.2 : 1.2 + 9 * smooth((f - 440) / 12) * (1 - smooth((f - 706) / 10)); break;
    }
    case 8: { // Same reward system. Less than half the calories.  (MCU seated: Enlightened bar, two bites)
      st.cam = still(V(SX - 0.03, 1.15, 1.55), V(SX, 0.8, -1.3), 44, V(SX - 0.03, 1.15, 1.4));
      const op = { mode: 'sit', seat: SEAT, seed: 5, prop: 'enbar', propAng: -0.25, overHead: true };
      const n = BITES8.filter((b) => f >= b + 5).length;
      const { k, hand } = eat(op, BITES8, [0.17, 0.86]);
      maren(SX, SZ, { ...op, barLeft: 1 - 0.18 * n, expr: k > 0.6 ? 'shock' : chewing(f, BITES8) ? 'smile' : 'grin', look: 0, hands: [H([-0.2, 0.7]), hand] });
      st.focus = st.cam.pos.distanceTo(V(SX, 1.2, SZ)); st.cInf = 1.5; break;
    }
    case 9: { // Twenty-six boxes to go. She's pacing herself.  (wide; one small bite; a nod)
      st.cam = still(V(-0.55, 1.55, 2.3), V(-0.6, 0.85, -1.5), 50, V(-0.55, 1.52, 2.0));
      st.flaps = 1; st.forks = { p: [HB.x + 0.3, 0.42, HB.z - 0.05], ry: 0.2 };
      st.mug = { p: [HB.x + 0.45, 0, HB.z + 0.1] };
      const op = { mode: 'sit', seat: SEAT, seed: 5, prop: 'enbar', propAng: -0.25, overHead: true };
      const { k, hand } = eat(op, BITES9, [0.17, 0.86]);
      const nod = f > 872 && f < 890 ? Math.sin((f - 872) / 18 * Math.PI) : 0;
      maren(SX, SZ, { ...op, barLeft: 0.64 - (f >= 851 ? 0.08 : 0), expr: k > 0.6 ? 'shock' : chewing(f, BITES9) ? 'smile' : f > 868 ? 'grin' : 'smile', look: f > 868 ? 0 : -0.3, nod,
        hands: [H([-0.2, 0.7]), hand] });
      st.focus = st.cam.pos.distanceTo(V(SX, 1.0, SZ)); st.cInf = 0.8; break;
    }
  }
  return st;
}
