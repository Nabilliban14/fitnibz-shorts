// Day One (Jan 1, 2027, cutting, Type B) — shot plan (30 fps, voice 31.32 s → N = 940). See work/PLAN.md.
// 1 wide: New Year's morning-after living room, Priya behind the snack table with her empty Yoplait cup, stomach growl ·
// 2 MCU: she tips the empty cup toward us (140 CAL · 5g PROTEIN) · 3 tracking along the table: one chip from each of nine bowls
// (hand into the bowl, computed bite, counter 1/9 … 9/9) · 4 phone: search "yogurt" → Filters → Macros → Goal Presets → Cutting →
// Sort by Protein → Oikos Pro → Meets every filter (H-E-B) · 5 MCU, same spot as 2: the Oikos cup in the same hand, ×4 PROTEIN ·
// 6 wide: the nine bowls wearing party hats like a centrepiece; Priya eats her cup with a spoon (computed dips + bites).
import { smooth, V, camKeys, handAt, lerp, clamp01, chewing, biteK, biteHand, BITE, EAT_ANG } from './kit.js';
import { mouthAnchor } from './lib/toon.js';
import { TOP, BX, BZ, BH, TBL } from './world.js';
export const TOTAL = 940;
export const PRIYA = { jacket: '#b9a3e3', pants: '#3f4f86', boots: '#f4b6c8', hat: 'hair', style: 'braids', hair: '#1d1416', skin: '#b97a55', collar: '#a58fd6' };
export const SHOTS = [
  { id: 1, a: 0, b: 147 }, { id: 2, a: 148, b: 294 }, { id: 3, a: 295, b: 493 }, { id: 4, a: 494, b: 750 }, { id: 5, a: 751, b: 839 }, { id: 6, a: 840, b: 939 },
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
export const PX = -0.35, PZ = -2.2;                 // Priya behind the table (centre)
export const CHIPS = Array.from({ length: 9 }, (_, i) => 352 + 15 * i);   // bite frames, one chip per bowl
const xAt3 = (f) => { let x = BX[0] - 0.17; for (let i = 0; i < 8; i++) { const b = CHIPS[i]; x = lerp(x, BX[i + 1] - 0.17, smooth((f - (b + 3)) / 7)); } return x; };
const stepAt3 = (f) => { for (let i = 0; i < 8; i++) { const b = CHIPS[i], t = (f - (b + 3)) / 7; if (t > 0 && t < 1) return t; } return -1; };
export const chipCount = (f) => CHIPS.filter((b) => f >= b + 5).length;
const CUPH = [-0.15, 1.06];                         // cup hand when holding a cup at the chest
const SPOONB = [866, 906];
const oikLevel = (f) => 1 - 0.18 * SPOONB.filter((b) => f >= b - 4).length;
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'party', actors: [], cInf: 0, focus: 3, flash: 0, tint: 0, cam: null, yop: null, oik: null, hats: false };
  const still = (p0, l0, fov = 46, p1 = p0, l1 = l0) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p1, look: l1, fov }], f, 0);
  const priya = (x, z, op) => st.actors.push({ id: 'priya', o: PRIYA, view: 'front', x, y: 0, z, blob: 0.45, op: { mode: 'stand', seed: 9, expr: 'neutral', facing: 0, ...op } });
  const onCard = (P, cx = PX, cz = PZ) => cardPt(st.cam, cx, cz, P instanceof Array ? V(...P) : P);
  // a cup held in hand 0: base 3.5 cm under the hand, 8 cm in front of the card
  const held = (hand, cx = PX, cz = PZ, rx = 0) => { const w = handWorld(st.cam, cx, cz, hand[0] + 0.03, hand[1] - 0.035, 0.08); return { p: [w.x, w.y, w.z], ry: basis(st.cam, cx, cz).th, rx }; };
  const yopOnTable = { p: [TBL.x0 + 0.17, TOP, -1.62], ry: 0.3 };
  switch (s.id) {
    case 1: { // Priya is cutting, starting today, and by nine A.M. she's starving.
      st.cam = still(V(-0.32, 1.38, 1.25), V(-0.33, 1.42, -2.2), 46, V(-0.32, 1.38, 1.1));
      const belly = smooth((f - 104) / 8);
      const hc = [-0.2, 0.98];
      st.yop = held(hc);
      priya(PX, PZ, { expr: f > 108 ? 'nervous' : 'smile', look: f > 108 ? 0 : -0.3, headTilt: f > 108 ? -4 : 0,
        hands: [H(hc), H(lerp2([0.22, 0.92], [0.06, 1.0], belly))] });
      st.focus = st.cam.pos.distanceTo(V(PX, 1.4, PZ)); st.cInf = 0.9; break;
    }
    case 2: { // Breakfast was one Yoplait. A hundred forty calories, five grams of protein.  (lifts and tips the empty cup toward us)
      st.cam = still(V(-0.3, 1.42, 0.25), V(-0.35, 1.26, -2.2), 40, V(-0.3, 1.42, 0.12));
      const up = smooth((f - 160) / 12), tip = 0; // no tilt (review: lid must stay on the rim, one cup model)
      const hc = lerp2([-0.2, 0.98], [-0.17, 1.24], up);
      st.yop = held(hc, PX, PZ, 0.7 * tip);
      priya(PX, PZ, { expr: f > 270 ? 'nervous' : 'neutral', look: -0.25 * up, headTilt: -3 * tip, hands: [H(hc), H([0.2, 0.92])] });
      st.focus = st.cam.pos.distanceTo(V(PX, 1.45, PZ)); st.cInf = 1.4; break;
    }
    case 3: { // So she starts cleaning up last night's party. One chip from every bowl. There are nine bowls.
      const x = xAt3(f), cx = lerp(x, x + 0.2, 1);
      const cam = (ff) => { const xx = xAt3(ff); return V(xx + 0.22, 1.45, 0.5); };
      // camera trails her with a short lag (average of the last 10 frames) so the steps glide
      let ax = 0; for (let k = 0; k < 10; k++) ax += xAt3(f - k); ax /= 10;
      st.cam = { pos: V(ax + 0.22, 1.12, 0.55), look: V(ax + 0.22, 1.16, -2.0), fov: 42 };
      st.yop = yopOnTable;
      let i = CHIPS.findIndex((b) => f < b + 7); if (i < 0) i = 8; const b = CHIPS[i];
      const op = { mode: 'stand', seed: 9, prop: null, overHead: true };
      const bowlPt = (j) => onCard([BX[j] - 0.01, TOP + BH + 0.045, BZ + 0.01], x, PZ);
      const mouth = toM(biteHand(PRIYA, { ...op, prop: 'chip1' }, 1, [0, 0], 'chip1'));
      const rest = [0.2, 0.92];
      let hR = rest, chip = false;
      if (f >= CHIPS[0] - 8 && f < CHIPS[8] + 7) {
        const L = f - b, prev = i > 0 ? mouth : rest;
        if (L < -3) hR = lerp2(prev, bowlPt(i), smooth((L + 8) / 5));
        else if (L < 0) { hR = bowlPt(i); chip = true; }
        else if (L < 4) { hR = lerp2(bowlPt(i), mouth, smooth(L / 4)); chip = true; }
        else { hR = mouth; chip = L < 5; }
      } else if (f >= CHIPS[8] + 7) hR = lerp2(mouth, rest, smooth((f - CHIPS[8] - 7) / 8));
      const stp = stepAt3(f), chew = chewing(f, CHIPS);
      priya(x, PZ, { ...op, prop: chip ? 'chip1' : null, mode: stp >= 0 ? 'stroll' : 'stand', phase: stp >= 0 ? 0.5 * stp : 0,
        expr: f < 340 ? (f > 322 ? 'grin' : 'smile') : chew ? (Math.floor(f / 3) % 2 ? 'grin' : 'smile') : 'grin', look: f < 340 ? 0.35 : 0.15,
        hands: [H([-0.2, 0.93]), H(hR)] });
      st.focus = st.cam.pos.distanceTo(V(x, 1.3, PZ)); st.cInf = 1.3; break;
    }
    case 4: { // So she opens Fitnibz ... twenty grams of protein.  (phone, she is at the end of the table)
      const x = BX[8] - 0.17;
      st.cam = still(V(x - 0.36, 1.36, 1.0), V(x - 0.36, 1.05, -2.2), 44, V(x - 0.36, 1.36, 0.92));
      st.yop = yopOnTable;
      priya(x, PZ, { prop: 'phone', overHead: true, expr: f > 700 ? 'grin' : f > 610 ? 'smile' : 'nervous', look: 0.05, facing: -0.05, hands: [H([-0.1, 0.94]), H([0.1, 0.98])] });
      st.focus = st.cam.pos.distanceTo(V(x, 1.3, PZ)); st.cInf = f < 505 ? 1.3 : 1.3 + 9 * smooth((f - 505) / 12) * (1 - smooth((f - 730) / 10)); break;
    }
    case 5: { // Same little cup. Four times the protein.  (same framing and hand as shot 2, now the Oikos cup)
      st.cam = still(V(-0.3, 1.42, 0.25), V(-0.35, 1.26, -2.2), 40, V(-0.3, 1.42, 0.14));
      st.yop = yopOnTable;
      const hc = [-0.17, 1.24], tip = smooth((f - 760) / 8) * (1 - smooth((f - 826) / 10));
      st.oik = { ...held(hc, PX, PZ, 0.45 * tip), level: 1 };
      priya(PX, PZ, { prop: 'spoon', propAng: EAT_ANG, forkFood: false, overHead: true, expr: f > 784 ? 'grin' : 'smile', look: -0.2, hands: [H(hc), H([0.2, 0.92])] });
      st.focus = st.cam.pos.distanceTo(V(PX, 1.45, PZ)); st.cInf = 1.4; break;
    }
    case 6: { // The party bowls are still out. Now they're just decorations.  (bowls wear party hats; she eats her Oikos)
      st.cam = still(V(-0.3, 1.36, 1.45), V(-0.31, 1.4, -2.2), 48, V(-0.3, 1.36, 1.3));
      st.hats = true; st.yop = yopOnTable;
      const eop = { mode: 'stand', seed: 9, prop: 'spoon', propAng: EAT_ANG, overHead: true };
      const cup = held(CUPH);
      st.oik = { ...cup, level: oikLevel(f) };
      const m = mouthAnchor(PRIYA, eop), b0 = BITE.spoon, c = Math.cos(EAT_ANG), sn = Math.sin(EAT_ANG), fv = [(b0[0] * c - b0[1] * sn) * m.u, (b0[0] * sn + b0[1] * c) * m.u];
      const surf = onCard(V(cup.p[0], cup.p[1] + 0.02 + 0.055 * oikLevel(f), cup.p[2])), above = [surf[0], surf[1] + 0.06];
      const tip2hand = (pt) => { const cc = handAt(pt[0], pt[1]); return toM([cc[0] - fv[0], cc[1] - fv[1]]); };
      const REST = tip2hand(above), DIP = tip2hand(surf);
      let hR, food = false;
      const bi = SPOONB.findIndex((b) => f >= b - 10 && f < b), bj = SPOONB.findIndex((b) => f >= b && f < b + 16);
      if (bi >= 0) { const b = SPOONB[bi], kin = smooth((f - (b - 10)) / 4), kout = smooth((f - (b - 4)) / 4); hR = H(lerp2(lerp2(REST, DIP, kin), REST, kout)); food = f >= b - 6; }
      else { hR = biteHand(PRIYA, eop, biteK(f, SPOONB), REST, 'spoon', EAT_ANG); if (bj >= 0) food = f < SPOONB[bj] + 7; }
      const k = biteK(f, SPOONB), lookB = f >= 890 && f < 900 || f >= 922;
      priya(PX, PZ, { ...eop, forkFood: food, forkFoodColor: '#fbe6ee', expr: k > 0.6 ? 'shock' : chewing(f, SPOONB) ? 'smile' : 'grin',
        look: lookB ? -0.45 : k > 0.2 ? 0 : 0.1, facing: lookB ? -0.2 : 0, hands: [H(CUPH), hR] });
      st.focus = st.cam.pos.distanceTo(V(PX, 1.3, PZ)); st.cInf = 0.9; break;
    }
  }
  return st;
}
