// A Milkshake With a Job (Jan 3, 2027, cutting, Type B) — shot plan (30 fps, voice 31.79 s → N = 960). See PLAN.md.
// 1 wide showroom: Joanna hands the keys to a customer by the red show car · 2 at the cooler: door open (hand on the handle), takes a
// Frappuccino-style bottle, door swings shut, twists the cap · 3 medium: two sips (270 CAL · 46g SUGAR) · 4 other angle: a proud sip, "COFFEE" ·
// 5a–d montage at the desk: each test drive a customer waves the keys behind her while she sets one more empty bottle down (1..4) ·
// 6 seated at the desk, phone over the bottle → Fitnibz (scan → not a fit; search → Cutting → Sort by Protein → Coffee & Protein) ·
// 7 next day at the cooler: the dark mocha bottle, cap, sip · 8 two-shot: she hands a customer a water (hand to hand) · 9 at the desk: her ONE bottle.
import { smooth, V, camKeys, handAt, lerp, biteK, biteHand, mouthAt, clamp01 } from './kit.js';
import { CARA, DESK, DESKB, CHAIR, FR, TAKE, handleAt, DOOR_OPEN } from './world.js';
export const TOTAL = 960;
export const JO = { jacket: '#3b3d45', pants: '#3b3d45', boots: '#1f1f24', hat: 'hair', style: 'bangs', hair: '#1a1416', skin: '#c99067', collar: '#2f5fd0', lapel: true, namebadge: '#d4af37', lips: '#d62f3f', longHair: true };
const CUST = {
  c1: { jacket: '#5f8f6a', pants: '#c9b48a', boots: '#6b4426', hat: 'hair', style: 'swoop', hair: '#b9b9b9', skin: '#f5c9a0', collar: '#f4f1ea' },
  c2: { jacket: '#e8833a', pants: '#2b3550', boots: '#f0ece4', hat: 'hair', style: 'curly', hair: '#3a2418', skin: '#8d5a3b' },
  c3: { jacket: '#4f8fd6', pants: '#3b3f52', boots: '#2b2e36', hat: 'hair', style: 'spiky', hair: '#d9a05a', skin: '#f3cdb0' },
  c4: { jacket: '#c39be0', pants: '#26262d', boots: '#f0ece4', hat: 'hair', style: 'wavy', hair: '#7a3b1f', skin: '#ecd0b6' },
  c5: { jacket: '#f2c14e', pants: '#2b3550', boots: '#2b2e36', hat: 'hair', style: 'afro', hair: '#1a1416', skin: '#6b4426' },
  c6: { jacket: '#2a9d8f', pants: '#d9d4c7', boots: '#6b4426', hat: 'hair', style: 'braids', hair: '#2a1a14', skin: '#a86b48', tie2: '#e8483f' },
};
export const SHOTS = [
  { id: 1, a: 0, b: 84 }, { id: 2, a: 85, b: 174 }, { id: 3, a: 175, b: 283 }, { id: 4, a: 284, b: 328 },
  { id: 5, a: 329, b: 345, k: 0 }, { id: 6, a: 346, b: 362, k: 1 }, { id: 7, a: 363, b: 379, k: 2 }, { id: 8, a: 380, b: 396, k: 3 },
  { id: 9, a: 397, b: 743 }, { id: 10, a: 744, b: 807 }, { id: 11, a: 808, b: 884 }, { id: 12, a: 885, b: 959 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
const basis = (cam, cx, cz) => { const th = Math.atan2(cam.pos.x - cx, cam.pos.z - cz); return { r: V(Math.cos(th), 0, -Math.sin(th)), n: V(Math.sin(th), 0, Math.cos(th)), th }; };
/** a world point as seen on a card's plane: [dx right of the card centre, dy height] in metres */
export function cardPt(cam, cx, cz, P) { const { r, n } = basis(cam, cx, cz), C = V(cx, 0, cz), d = P.clone().sub(cam.pos), t = n.dot(C.clone().sub(cam.pos)) / n.dot(d);
  const X = cam.pos.clone().addScaledVector(d, t); return [r.dot(X.clone().sub(C)), X.y]; }
const H = (p) => handAt(p[0], p[1]);
const lerp2 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
const toM = (c) => [(c[0] - 300) * 0.00216, (975 - c[1]) * 0.00216];
// ---- positions ----
export const JX1 = -1.4, JZ1 = 0.95, C1X = -0.6, C1Z = 1.2;          // shot 1, in front of the turntable
export const FX = 4.72, FZ = -2.95;                                     // at the cooler (left of it)
export const DX = 2.75, DZ = -2.3;                                      // standing behind the desk (montage, ending)
export const SX = CHAIR.x, SZ = CHAIR.zf + 0.03, SEAT = CHAIR.seat;     // seated at the desk
export const WX = 4.02, WZ = -3.2;                                      // customer 6 beside the cooler
export const SIPS3 = [186, 236], SIPS4 = [293], SIPS10 = [787];
export const HANDOFF1 = 46, HANDOFF11 = 852;
export const empties = (f) => (f < 329 ? 0 : f < 336 ? 0 : f < 353 ? 1 : f < 370 ? 2 : f < 387 ? 3 : 4);
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'show', actors: [], cInf: 0, focus: 3, flash: 0, tint: 0, cam: null, door: 0, empties: 0, hero: null, one: null, taken: {} };
  const still = (p0, l0, fov = 46, p1 = p0, l1 = l0) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p1, look: l1, fov }], f, 0);
  const put = (id, o, x, z, op, extra = {}) => st.actors.push({ id, o, view: 'front', x, y: 0, z, blob: 0.45, op: { mode: 'stand', seed: 5, expr: 'neutral', facing: 0, ...op }, ...extra });
  const jo = (x, z, op, extra) => put('jo', JO, x, z, { seed: 5, ...op }, extra);
  const on = (P, cx, cz) => cardPt(st.cam, cx, cz, P instanceof Array ? V(...P) : P);
  const J = (op) => ({ mode: 'stand', seed: 5, facing: 0, ...op });
  // sip with the right hand: bottle tilts toward the mouth, its open top at the computed mouth
  const sip = (op, starts, rest) => { const k = biteK(f, starts, 6, 8, 6), ang = -1.05 * k, o2 = { ...op, propAng: ang };
    return { k, op: { ...o2, overHead: true, hands: [op.hands[0], biteHand(JO, o2, k, rest, op.prop, ang)], expr: k > 0.5 ? 'shock' : op.expr ?? 'smile' } }; };
  const mu = mouthAt(JO, J({})).u;                                      // metres per prop unit
  // cooler door + hand on the handle; opening a: 0..1
  const doorSeq = (t0, lx, lz, rest, kind) => {   // t0 = first frame of the reach; returns { hand, door, holding, taken }
    const hdl = (a) => on(handleAt(a * DOOR_OPEN), lx, lz), inF = on(V(TAKE[kind][0], TAKE[kind][1] + 0.05, TAKE[kind][2]), lx, lz);
    const mouthF = on(V(TAKE[kind][0] - 0.05, TAKE[kind][1] + 0.08, FR.z1 + 0.1), lx, lz), hold = [0.17, 1.1];
    const t = f - t0; let hand = rest, door = 0, holding = false;
    if (t < 0) hand = rest;
    else if (t < 8) hand = lerp2(rest, hdl(0), smooth(t / 8));
    else if (t < 18) { door = smooth((t - 8) / 10); hand = hdl(door); }
    else if (t < 24) { door = 1; hand = lerp2(hdl(1), mouthF, smooth((t - 18) / 6)); }
    else if (t < 28) { door = 1; hand = lerp2(mouthF, inF, smooth((t - 24) / 4)); }
    else if (t < 31) { door = 1; hand = inF; holding = t >= 30; }
    else if (t < 36) { door = 1; hand = lerp2(inF, mouthF, smooth((t - 31) / 5)); holding = true; }
    else { door = 1 - smooth((t - 37) / 12); hand = lerp2(mouthF, hold, smooth((t - 36) / 10)); holding = true; }
    return { hand, door, holding, taken: t >= 30 };
  };
  switch (s.id) {
    case 1: { // Joanna is cutting, and she sells cars.  (wide showroom: keys hand to hand)
      st.cam = still(V(-0.95, 1.6, 5.6), V(-0.95, 1.25, -2.2), 50, V(-0.95, 1.58, 5.35));
      const M = V((JX1 + C1X) / 2, 1.1, (JZ1 + C1Z) / 2), jM = on(M, JX1, JZ1), cM = on(M, C1X, C1Z); // the handoff point on each card
      const jRest = [0.2, 0.95], jHold = [0.18, 1.02], cRest = [-0.2, 0.95], cUp = [-0.27, 1.2];   // customer is flipped: card dx = −screen dx
      const keysJ = f < HANDOFF1;
      let jh = jHold, ch = cRest;
      if (f >= 12 && f < HANDOFF1) jh = lerp2(jHold, jM, smooth((f - 12) / 16));
      if (f >= HANDOFF1) jh = lerp2(jM, jRest, smooth((f - HANDOFF1 - 2) / 12));
      const cMf = [-cM[0], cM[1]];
      if (f >= 26 && f < HANDOFF1) ch = lerp2(cRest, cMf, smooth((f - 26) / 14));
      if (f >= HANDOFF1) ch = lerp2(cMf, cUp, smooth((f - HANDOFF1 - 2) / 12));
      if (f >= HANDOFF1 + 14) ch = [cUp[0], cUp[1] + 0.02 * Math.sin((f - HANDOFF1) * 0.9)];   // a little jingle
      jo(JX1, JZ1, J({ prop: keysJ ? 'keys' : null, expr: f > 50 ? 'grin' : 'smile', look: 0.35, hands: [H([-0.2, 0.93]), H(jh)] }));
      put('c1', CUST.c1, C1X, C1Z, { seed: 11, prop: keysJ ? null : 'keys', expr: f > 48 ? 'grin' : 'smile', look: 0.35, hands: [H([0.2, 0.93]), H(ch)] }, { flip: true });
      st.focus = st.cam.pos.distanceTo(V(-1, 1.4, 1)); st.cInf = 0.6; break;
    }
    case 2: { // Every test drive, she grabs a bottled Frappuccino.  (cooler: handle, door, bottle out, door swings shut, cap twist)
      st.cam = still(V(5.0, 1.38, 0.05), V(5.0, 1.0, -3.4), 46, V(5.0, 1.38, -0.15));
      const rest = [0.2, 0.93], D = doorSeq(86, FX, FZ, rest, 'frap');
      st.door = D.door; st.taken.frap = D.taken;
      const held = [0.17, 1.1], cap = [held[0], held[1] + 45 * mu];
      let hL = [-0.2, 0.93], capOff = false, cap0 = null;
      if (f >= 134 && f < 142) hL = lerp2([-0.2, 0.93], [cap[0] - 0.01, cap[1]], smooth((f - 134) / 8));
      else if (f >= 142 && f < 156) { hL = [cap[0] - 0.01 + 0.012 * Math.sin((f - 142) * 1.2), cap[1]]; }
      else if (f >= 156) { hL = lerp2([cap[0] - 0.01, cap[1] + 0.02], [-0.2, 1.0], smooth((f - 156) / 10)); capOff = true; cap0 = 'cap'; }
      jo(FX, FZ, J({ prop: D.holding ? 'frapg' : null, capOff, prop0: cap0, expr: D.holding ? 'grin' : 'smile', look: f < 132 ? 0.45 : 0.1, facing: f < 132 ? 0.35 : 0,
        hands: [H(hL), H(D.hand)] }));
      st.focus = st.cam.pos.distanceTo(V(FX, 1.3, FZ)); st.cInf = 0.9; break;
    }
    case 3: { // Two hundred seventy calories, forty-six grams of sugar.  (medium: two sips)
      st.cam = still(V(FX + 0.05, 1.5, -0.75), V(FX, 1.25, FZ), 44, V(FX + 0.05, 1.5, -0.9));
      const base = J({ prop: 'frapg', capOff: true, prop0: 'cap', hands: [H([-0.2, 1.0])] });
      const e = sip(base, SIPS3, [0.17, 1.1]);
      jo(FX, FZ, { ...e.op, look: 0, expr: e.k > 0.5 ? 'shock' : 'smile' });
      st.focus = st.cam.pos.distanceTo(V(FX, 1.5, FZ)); st.cInf = 1.2; break;
    }
    case 4: { // She calls it coffee.  (other angle, proud sip)
      st.cam = still(V(FX + 0.6, 1.45, -0.25), V(FX + 0.2, 1.15, FZ - 0.2), 46, V(FX + 0.57, 1.45, -0.38));
      const base = J({ prop: 'frapg', capOff: true, prop0: 'cap', hands: [H([-0.2, 1.0])], facing: 0.3 });
      const e = sip(base, SIPS4, [0.17, 1.12]);
      jo(FX, FZ, { ...e.op, look: 0.3, expr: e.k > 0.5 ? 'shock' : f > 312 ? 'grin' : 'smile', headTilt: f > 312 ? 6 : 0 });
      st.focus = st.cam.pos.distanceTo(V(FX, 1.5, FZ)); st.cInf = 1.2; break;
    }
    case 5: case 6: case 7: case 8: { // Today she had four test drives.  (montage: one more empty set down per test drive)
      const k = s.k, side = k % 2 ? 1 : -1;
      st.cam = still(V(3.1 + side * 0.12, 1.6, 0.8), V(3.1, 0.95, DZ), 51 - k, V(3.1 + side * 0.11, 1.6, 0.7));
      const t = f - s.a, spot = DESKB[k], down = on(V(spot[0], DESK.top + 6 * mu + 0.005, spot[1]), DX, DZ), hold = [0.15, 1.08];
      let hand = hold, holding = true;
      if (t < 7) hand = lerp2(hold, down, smooth(t / 7));
      else if (t < 8) hand = down;
      else { hand = lerp2(down, [0.2, 0.95], smooth((t - 8) / 7)); holding = false; }
      st.empties = k + (t >= 8 ? 1 : 0);
      const ck = ['c2', 'c3', 'c4', 'c5'][k];
      put(ck, CUST[ck], 3.6, -3.45, { seed: 13 + k, prop: 'keys', expr: 'grin', look: 0.3, hands: [H([-0.2, 0.93]), H([0.3, 1.12 + 0.03 * Math.sin(f * 0.9)])] }, { flip: false });
      jo(DX, DZ, J({ prop: holding ? 'frapg' : null, empty: true, capOff: true, expr: t >= 8 ? 'grin' : 'smile', look: 0.35, hands: [H([-0.2, 0.93]), H(hand)] }));
      st.focus = st.cam.pos.distanceTo(V(DX, 1.2, DZ)); st.cInf = 0.9; break;
    }
    case 9: { // So she scans the bottle in Fitnibz. ... twenty-two grams of protein.  (seated at the desk, phone over the bottle; phone overlay)
      st.cam = still(V(2.9, 1.55, 0.75), V(2.9, 0.8, -2.0), 46, V(2.9, 1.55, 0.62));
      st.empties = 4;
      const over = on(V(DESKB[3][0] + 0.02, DESK.top + 0.2, DESKB[3][1]), SX, SZ), chest = [0.12, 0.84];
      let hand = chest;
      if (f < 405) hand = lerp2(chest, over, smooth((f - 397) / 8));
      else if (f < 440) hand = [over[0], over[1] + 0.006 * Math.sin(f * 0.5)];
      else hand = lerp2(over, chest, smooth((f - 440) / 10));
      jo(SX, SZ, J({ mode: 'sit', seat: SEAT, prop: 'phone', expr: f > 690 ? 'grin' : 'smile', look: f < 445 ? 0.35 : 0.05, hands: [H([-0.12, 0.98]), H(hand)] }));
      st.focus = st.cam.pos.distanceTo(V(SX, 1.0, SZ)); st.cInf = f < 418 ? 0.9 : 0.9 + 8 * smooth((f - 418) / 12) * (1 - smooth((f - 726) / 10)); break;
    }
    case 10: { // Same brand. Same little bottle.  (next day at the cooler: the dark mocha bottle, cap, sip)
      st.cam = still(V(5.0, 1.42, -0.35), V(4.95, 1.05, -3.4), 46, V(5.0, 1.42, -0.5));
      const rest = [0.2, 0.93], D = doorSeq(744, FX, FZ, rest, 'sbcp');
      st.door = D.door; st.taken.sbcp = D.taken;
      const held = [0.17, 1.1], cap = [held[0], held[1] + 45 * mu];
      let hL = [-0.2, 0.93], capOff = false, cap0 = null, hand = D.hand, ang = 0, k = 0;
      if (f >= 770 && f < 776) hL = lerp2([-0.2, 0.93], [cap[0] - 0.01, cap[1]], smooth((f - 770) / 6));
      else if (f >= 776 && f < 783) hL = [cap[0] - 0.01 + 0.012 * Math.sin((f - 776) * 1.4), cap[1]];
      else if (f >= 783) { hL = lerp2([cap[0] - 0.01, cap[1] + 0.02], [-0.2, 1.0], smooth((f - 783) / 6)); capOff = true; cap0 = 'cap'; }
      let op = J({ prop: D.holding ? 'sbcp' : null, capOff, prop0: cap0, expr: D.holding ? 'grin' : 'smile', look: f < 770 ? 0.45 : 0.1, facing: f < 770 ? 0.35 : 0, hands: [H(hL), H(hand)] });
      if (f >= SIPS10[0]) { const e = sip({ ...op, facing: 0 }, SIPS10, held); op = { ...e.op, look: 0, expr: e.k > 0.5 ? 'shock' : 'grin' }; }
      jo(FX, FZ, op);
      st.focus = st.cam.pos.distanceTo(V(FX, 1.3, FZ)); st.cInf = 0.9; break;
    }
    case 11: { // She still offers every customer a drink.  (two-shot: water from the cooler, hand to hand)
      st.cam = still(V(4.55, 1.45, 0.35), V(4.45, 1.0, -3.1), 48, V(4.55, 1.45, 0.2));
      st.one = { p: [DESKB[3][0], DESK.top, DESKB[3][1]] }; st.taken.sbcp = true;
      const rest = [0.2, 0.93], D = doorSeq(808, FX, FZ, rest, "water");
      st.door = D.door; st.taken.water = D.taken;
      const M = V(WX + 0.55 * (FX - WX), 0.9, WZ + 0.55 * (FZ - WZ)), meetW = on(M, FX, FZ), meetC = on(M, WX, WZ);
      let hand = D.hand, water = D.holding && f < HANDOFF11;
      if (f >= 844 && f < HANDOFF11) hand = lerp2(D.hand, meetW, smooth((f - 844) / 8));
      if (f >= HANDOFF11) hand = lerp2(meetW, rest, smooth((f - HANDOFF11 - 2) / 12));
      let cHand = [0.2, 0.93];
      if (f >= 840 && f < HANDOFF11) cHand = lerp2([0.2, 0.93], meetC, smooth((f - 840) / 12));
      if (f >= HANDOFF11) cHand = lerp2(meetC, [0.06, 0.96], smooth((f - HANDOFF11 - 2) / 12));
      jo(FX, FZ, J({ prop: water ? 'wbottle' : null, expr: f > 846 ? 'grin' : 'smile', look: f < 836 ? 0.45 : -0.4, facing: f < 836 ? 0.3 : -0.3, hands: [H([-0.2, 0.93]), H(hand)] }));
      put('c6', CUST.c6, WX, WZ, { seed: 19, prop: f >= HANDOFF11 ? 'wbottle' : null, expr: f > 856 ? 'grin' : 'smile', look: 0.4, facing: 0.3, hands: [H([-0.2, 0.93]), H(cHand)] });
      st.focus = st.cam.pos.distanceTo(V(4.4, 1.3, -3.0)); st.cInf = 0.6; break;
    }
    case 12: { // She just stopped offering herself four.  (at the desk: picks up her one bottle, holds it up)
      st.cam = still(V(DX + 0.22, 1.6, 0.5), V(DX + 0.22, 0.95, DZ), 46, V(DX + 0.22, 1.6, 0.3));
      const spot = on(V(DESKB[3][0], DESK.top + 6 * mu + 0.005, DESKB[3][1]), DX, DZ), up = [0.24, 1.0], rest = [0.2, 0.95];
      let hand = rest, holding = false;
      if (f < 897) hand = lerp2(rest, spot, smooth((f - 887) / 10));
      else if (f < 900) { hand = spot; holding = f >= 899; }
      else { hand = lerp2(spot, up, smooth((f - 900) / 14)); holding = true; }
      st.one = holding ? null : { p: [DESKB[3][0], DESK.top, DESKB[3][1]] };
      jo(DX, DZ, J({ prop: holding ? 'sbcp' : null, capOff: true, expr: f > 912 ? 'grin' : 'smile', look: f < 900 ? 0.35 : 0, nod: f > 930 && f < 946 ? 3 * Math.sin((f - 930) / 16 * Math.PI) : 0, hands: [H([-0.2, 0.93]), H(hand)] }));
      st.focus = st.cam.pos.distanceTo(V(DX, 1.2, DZ)); st.cInf = 0.9; break;
    }
  }
  return st;
}
