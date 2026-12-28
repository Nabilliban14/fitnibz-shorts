// This Lunch Cannot Fly (Dec 29, bulking) — shot plan (30 fps). Airline check-in parody: the agent rejects Deshawn's lunch bag
// for being UNDERweight (the scale reads calories: 115, min 500). Fitnibz: Goal Presets → Bulking → Sort by Calories → Gatorade
// Recover Bar (360 cal, 20 g). He grabs four at the airport shop, drops them in the bag on the scale: 1,555 → OVERWEIGHT, $35 fee.
// Loophole: he eats one right at the counter → 1,195 ✓ WEIGHT APPROVED → NOW BOARDING: DESHAWN.
// Deshawn (new: lanky, red hoodie, afro) is a FLIPPED front card everywhere, so his prop hand (hands[1]) is on screen-left
// (toward the scale / the shelf). Hand targets for him are written in screen terms with D(dx, dy) = handAt(-dx, dy).
import { smooth, V, camKeys, handAt, lerp, clamp01, biteK, biteHand, chewing, jolt, BITE } from './kit.js';
import { SCALE, SHELF } from './checkin.js';
export const TOTAL = 947;
export const DESHAWN = { jacket: '#d64545', hoodie: true, pants: '#2f3448', boots: '#f4f1ea', hat: 'hair', style: 'afro', hair: '#1a1414', skin: '#6b4030', muscle: 0 };
export const AGENT = { jacket: '#24365c', pants: '#24365c', boots: '#1d2230', hat: 'hair', style: 'topknot', hair: '#2a1a12', tie2: '#e8483f', skin: '#e0a77e', collar: '#ffffff', lapel: true, tie: '#e8483f', buttons: true };
export const SHOTS = [
  { id: 1, a: 0, b: 132 }, { id: 2, a: 133, b: 333 }, { id: 3, a: 334, b: 603 }, { id: 4, a: 604, b: 664 }, { id: 5, a: 665, b: 849 }, { id: 6, a: 850, b: 946 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const AX = 0.16, AZ = -2.3, DX = 1.12, DZ = -0.95, SX = 21.35, SZ = -0.62, PX = 3.55, PZ = -0.55;
export const BAGP = [SCALE.x, SCALE.top, SCALE.z];
const BAG_H = 0.25; // grip height above the bag origin (top of the folded cuff)
const D = (dx, dy) => handAt(-dx, dy);
const basis = (cam, cx, cz) => { const th = Math.atan2(cam.pos.x - cx, cam.pos.z - cz); return { r: V(Math.cos(th), 0, -Math.sin(th)), n: V(Math.sin(th), 0, Math.cos(th)), th }; };
/** world position of a card-relative point: dx metres to the card's screen-right, dy up, depth toward the camera */
export function handWorld(cam, cx, cz, dx, dy, depth = 0) { const { r, n } = basis(cam, cx, cz); return [cx + r.x * dx + n.x * depth, dy, cz + r.z * dx + n.z * depth]; }
/** a world point → the card-plane point the camera sees in the same pixel: [screen dx, dy] (metres, card at y 0) */
export function toCard(cam, cx, cz, P) { const { r, n } = basis(cam, cx, cz), C = cam.pos, d = V(P[0] - C.x, P[1] - C.y, P[2] - C.z);
  const t = (n.x * (cx - C.x) + n.z * (cz - C.z)) / (n.x * d.x + n.y * 0 + n.z * d.z); const X = V(C.x + d.x * t, C.y + d.y * t, C.z + d.z * t);
  return [r.x * (X.x - cx) + r.z * (X.z - cz), X.y]; }
const L3 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
const add3 = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
// bag contents → calories on the readout (rice cakes 70, cucumber 45, Gatorade Recover Bar 360 each)
const cal = (c) => (c.rc ? 70 : 0) + (c.cu ? 45 : 0) + 360 * (c.bars || 0);
const fmt = (v) => v.toLocaleString('en-US');
export const BITES = [798, 818, 838];
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'checkin', actors: [], cInf: 0, focus: 4, kick: 0, flash: 0, tint: 0, cam: null, bag: null, rc: null, cu: null, stack: null, shelfTaken: 0, read: ['0', 'idle'], boarding: false };
  const still = (p0, p1, l0, fov = 50) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p1, look: l0.clone(), fov }], f, 0);
  const fin = (k = 0.35) => (s.a === 0 ? 0 : f < s.a + 4 ? k * (1 - (f - s.a) / 4) : 0);
  const desh = (op, x = DX, z = DZ) => st.actors.push({ id: 'deshawn', o: DESHAWN, view: 'front', x, y: 0, z, blob: 0.42, flip: true, op: { mode: 'stand', seed: 7, expr: 'smile', facing: 0.2, look: 0.3, ...op } });
  const agent = (op) => st.actors.push({ id: 'agent', o: AGENT, view: 'front', x: AX, y: 0, z: AZ, blob: 0, op: { mode: 'stand', seed: 19, expr: 'neutral', facing: -0.15, look: -0.2, ...op } });
  const onScale = (c) => { st.bag = { p: BAGP, c }; st.read = [fmt(cal(c)), 'under']; };
  const aRest = [handAt(-0.22, 1.1), handAt(0.2, 1.1)];
  const dSide = [D(0.24, 0.86), D(-0.24, 0.86)]; // [hands[0] screen-right, hands[1] screen-left]
  const wide = () => still(V(0.62, 1.4, 4.2), V(0.62, 1.4, 4.02), V(0.56, 1.45, -1.5), 50);
  const two = () => still(V(0.66, 1.3, 3.0), V(0.66, 1.3, 2.88), V(0.62, 1.35, -1.6), 48);
  const full = { rc: true, cu: true };
  switch (s.id) {
    case 1: { // Deshawn is bulking, and his lunch just got stopped at check-in. (wide; he sets the bag on the scale)
      st.cam = wide();
      const hold = (k = 0) => add3(handWorld(st.cam, DX, DZ, -0.27, 0.9, -0.05), [0, -BAG_H + 0.02 * k, 0]);
      let bp, hL;
      if (f < 14) bp = hold();
      else if (f < 40) { const k = smooth((f - 14) / 26); bp = L3(hold(), BAGP, k); bp[1] += 0.12 * Math.sin(Math.PI * k); }
      else bp = BAGP;
      if (f < 44) { const c = toCard(st.cam, DX, DZ, add3(bp, [0, BAG_H + 0.01, 0])); hL = D(c[0], c[1]); }
      else { const k = smooth((f - 44) / 14), c = toCard(st.cam, DX, DZ, add3(BAGP, [0, BAG_H + 0.01, 0])); hL = D(lerp(c[0], -0.24, k), lerp(c[1], 0.86, k)); }
      st.bag = { p: bp, c: full };
      if (f >= 42) { const v = Math.round(115 * smooth((f - 42) / 8)); st.read = [fmt(v), f >= 50 ? 'under' : 'idle']; }
      desh({ expr: f > 86 ? 'shock' : 'grin', look: f < 60 ? -0.4 : -0.1, hands: [D(0.24, 0.86), hL] });
      agent({ expr: f > 80 ? 'stern' : 'neutral', look: f > 44 ? 0.4 : 0.1, hands: aRest });
      st.kick = jolt(f, 88, 6);
      st.focus = st.cam.pos.distanceTo(V(0.6, 1.2, -1.5)); st.cInf = 0.6; break;
    }
    case 2: { // "Sir, this bag is underweight." Two rice cakes. One cucumber. "This lunch cannot fly."
      st.cam = two();
      const inBagRC = add3(BAGP, [0.04, 0.24, 0]), inBagCU = add3(BAGP, [-0.05, 0.25, -0.015]);
      const hold = handWorld(st.cam, AX, AZ, 0.4, 1.4, 0.08);
      const c = { ...full }; let hR = aRest[1];
      const reach = (P) => { const q = toCard(st.cam, AX, AZ, add3(P, [0, 0.02, 0])); return handAt(q[0], q[1]); };
      const toCardH = (P) => reach(add3(P, [0, -0.02, 0]));
      if (f >= 178 && f < 194) { const k = smooth((f - 178) / 16), q = reach(inBagRC); hR = [lerp(aRest[1][0], q[0], k), lerp(aRest[1][1], q[1], k)]; }
      else if (f >= 194 && f < 242) { // rice cakes out: lift 194..208, hold, back 228..242
        const k = f < 228 ? smooth((f - 194) / 14) : 1 - smooth((f - 228) / 14), w = 0.015 * Math.sin((f - 194) * 0.5) * (f > 208 && f < 228 ? 1 : 0);
        const p = add3(L3(inBagRC, hold, k), [w, 0, 0]); st.rc = { p, rx: 0, rz: 0.1 * k }; c.rc = k < 0.2; hR = toCardH(p); }
      else if (f >= 242 && f < 252) { hR = reach(inBagRC.map((v, i) => lerp(v, inBagCU[i], smooth((f - 242) / 10)))); }
      else if (f >= 252 && f < 322) { // cucumber out: lift 252..264, hold (wag on "cannot fly"), back 308..322
        const k = f < 308 ? smooth((f - 252) / 12) : 1 - smooth((f - 308) / 14), wag = f > 274 && f < 304 ? 0.1 * Math.sin((f - 274) * 0.45) : 0;
        const p = L3(inBagCU, hold, k); st.cu = { p, rz: 0.5 * k + wag }; c.cu = k < 0.2; hR = toCardH(p); }
      else if (f >= 322) { const k = smooth((f - 322) / 10), q = reach(inBagCU); hR = [lerp(q[0], aRest[1][0], k), lerp(q[1], aRest[1][1], k)]; }
      onScale(c);
      agent({ expr: f < 192 ? 'stern' : f > 270 ? 'stern' : 'neutral', look: f > 194 && f < 312 ? 0.55 : -0.3, hands: [aRest[0], hR] });
      desh({ expr: f > 300 ? 'shock' : f > 196 ? 'nervous' : 'neutral', look: 0.45, facing: 0.3, hands: dSide });
      st.kick = jolt(f, 306, 6);
      st.focus = st.cam.pos.distanceTo(V(0.6, 1.3, -1.6)); st.cInf = 0.9; st.flash = fin(); break;
    }
    case 3: { // He opens Fitnibz: Goal Presets, Bulking, sort by calories. Gatorade Recover Bar: 360 cal, 20 g protein.
      st.cam = still(V(3.2, 1.45, 3.1), V(3.2, 1.45, 2.98), V(3.2, 1.2, -1.0), 46);
      onScale(full);
      const k = smooth((f - 334) / 12);
      const hP = D(lerp(-0.26, -0.14, smooth((f - 334) / 14)), lerp(0.8, 1.02, smooth((f - 334) / 14)));
      desh({ expr: f > 528 ? 'grin' : 'neutral', look: 0.1, facing: 0.1, prop: 'phone', hands: [D(0.24, 0.86), hP] }, PX, PZ);
      agent({ expr: 'neutral', hands: aRest });
      st.focus = st.cam.pos.distanceTo(V(PX, 1.3, PZ)); st.flash = fin(); st.cInf = 1.4 + 8 * smooth((f - 342) / 10) * (1 - smooth((f - 588) / 10)); break;
    }
    case 4: { // He grabs four at the airport shop.
      st.set = 'shop';
      st.cam = still(V(21.0, 1.4, 3.0), V(21.0, 1.4, 2.88), V(20.95, 1.3, -0.9), 50);
      const grip = [SHELF.x0 + 0.6 + 0.075 * 5.5, SHELF.rowY + 0.13, SHELF.zf - 0.08];
      const held = add3(handWorld(st.cam, SX, SZ, -0.3, 1.1, 0.08), [0, 0, 0]);
      let hR;
      if (f < 624) { const k = smooth((f - 606) / 18), q = toCard(st.cam, SX, SZ, grip); hR = D(lerp(-0.24, q[0], k), lerp(0.86, q[1], k)); }
      else { const k = smooth((f - 626) / 16), p = L3(grip, held, k); st.stack = { p, rz: 0.15 * k }; const q = toCard(st.cam, SX, SZ, p); hR = D(q[0], q[1]); }
      st.shelfTaken = f >= 624 ? 4 : 0;
      desh({ expr: f > 630 ? 'grin' : 'smile', look: f < 630 ? 0.6 : 0.1, facing: 0.35, hands: [D(0.24, 0.86), hR] }, SX, SZ);
      st.focus = st.cam.pos.distanceTo(V(20.9, 1.2, -0.8)); st.flash = fin(); st.cInf = 1.0; break;
    }
    case 5: { // Back on the scale. Overweight. Thirty-five dollar fee. So he eats one, right at the counter.
      st.cam = still(V(0.72, 1.3, 3.05), V(0.72, 1.3, 2.92), V(0.68, 1.35, -1.6), 48);
      const c = { ...full, bars: 0 };
      const held = handWorld(st.cam, DX, DZ, -0.3, 1.1, 0.08), above = add3(BAGP, [0, 0.5, 0.01]), inBag = add3(BAGP, [0, 0.21, 0.01]);
      let hR, eat = null;
      if (f < 698) { // stack: held → over the bag (672..688) → down into it (688..698)
        const p = f < 672 ? held : f < 688 ? L3(held, above, smooth((f - 672) / 16)) : L3(above, inBag, smooth((f - 688) / 10));
        st.stack = { p, rz: 0.15 * (1 - smooth((f - 672) / 16)) }; const q = toCard(st.cam, DX, DZ, p); hR = D(q[0], q[1]); }
      else { c.bars = 4; const v = 115 + Math.round(1440 * smooth((f - 698) / 10)); st.read = [fmt(v), 'over']; }
      const barTop = add3(BAGP, [-0.035, 0.34, -0.02]), REST = [-0.22, 1.02];
      if (f >= 698 && f < 781) { const k = smooth((f - 700) / 12), q = toCard(st.cam, DX, DZ, inBag); hR = D(lerp(q[0], -0.24, k), lerp(q[1], 0.86, k)); }
      if (f >= 781 && f < 792) { const k = smooth((f - 781) / 11), q = toCard(st.cam, DX, DZ, barTop); hR = D(lerp(-0.24, q[0], k), lerp(0.86, q[1], k)); }
      if (f >= 792) c.bars = 3;
      const has = f >= 792 && f < BITES[2] + 8, eating = f >= 792 && f < 854;
      const left = f < BITES[0] + 8 ? 1 : f < BITES[1] + 8 ? 0.66 : f < BITES[2] + 8 ? 0.33 : 0;
      const lPk = f < BITES[1] ? 1 : f < BITES[2] ? 0.66 : 0.33; BITE.gator = [0, 4 - 48 * lPk + 7]; // bite point just below the (shrinking) bitten top, so the top meets the mouth
      const eop = { mode: 'stand', facing: 0.2, seed: 7, propAng: 0 };
      if (eating) { const q = toCard(st.cam, DX, DZ, barTop), k0 = smooth((f - 792) / 6), from = [lerp(-q[0], -REST[0], k0), lerp(q[1], REST[1], k0)];
        const bh = biteHand(DESHAWN, { ...eop, prop: 'gator' }, biteK(f, BITES), f < 798 ? from : [-REST[0], REST[1]], 'gator'); hR = bh; eat = true; }
      if (f >= 854) { const k = smooth((f - 854) / 8); hR = handAt(lerp(-REST[0], 0.24, k), lerp(REST[1], 0.86, k)); }
      st.read = f < 698 ? ['115', 'under'] : f < 792 ? [fmt(115 + Math.round(1440 * smooth((f - 698) / 10))), 'over'] : ['1,195', 'mid'];
      st.bag = { p: BAGP, c };
      const chew = chewing(f, BITES);
      desh({ expr: f > 790 ? (chew ? 'smile' : 'grin') : f > 735 ? 'shock' : f > 706 ? 'nervous' : 'grin', look: f > 790 ? 0.2 : 0.45, facing: 0.2, prop: has ? 'gator' : null, barLeft: left, overHead: true, hands: [D(0.24, 0.86), hR] });
      const point = f >= 731 && f < 776;
      agent({ expr: f > 800 ? 'shock' : f > 704 ? 'stern' : 'neutral', look: f > 790 ? 0.6 : 0.4, hands: point ? [aRest[0], handAt(0.36, 1.32)] : aRest });
      st.kick = jolt(f, 706, 6);
      st.focus = st.cam.pos.distanceTo(V(0.6, 1.3, -1.6)); st.cInf = 0.9; st.flash = fin(); break;
    }
    case 6: { // Weight approved. Now boarding: Deshawn. (wide; board flips, he lifts his bag and strolls off toward the gates)
      st.cam = wide();
      const c = { rc: true, cu: true, bars: 3 };
      st.read = ['1,195', f >= 853 ? 'ok' : 'mid'];
      st.boarding = f >= 889;
      const lift0 = 896, gone = f >= lift0 + 12;
      // he picks the bag up 884..896, lifts 896..908, then strolls toward screen-right/front
      const walk = smooth((f - 912) / 34), x = lerp(DX, DX + 0.12, walk), z = lerp(DZ, DZ + 0.85, walk);
      const grip = add3(BAGP, [0, BAG_H + 0.01, 0]);
      let hL, bp = BAGP;
      if (f < 884) hL = D(-0.24, 0.86);
      else if (f < 896) { const q = toCard(st.cam, DX, DZ, grip), k = smooth((f - 884) / 12); hL = D(lerp(-0.24, q[0], k), lerp(0.86, q[1], k)); }
      else { const q = toCard(st.cam, DX, DZ, grip), k = smooth((f - 896) / 14); const hd = [lerp(q[0], -0.3, k), lerp(q[1], 1.12, k)]; hL = D(...hd);
        bp = add3(handWorld(st.cam, x, z, hd[0], hd[1], -0.05), [0, -BAG_H, 0]); if (k < 1) bp = L3(BAGP, bp, k); }
      st.bag = { p: bp, c };
      if (f >= 906) st.read = ['0', 'idle'];
      const walking = f >= 912;
      desh({ mode: walking ? 'stroll' : 'stand', phase: walking ? (f - 912) / 20 : 0, expr: 'grin', look: f > 889 ? 0.1 : 0.4, facing: walking ? -0.25 : 0.2, hands: [D(0.24, 0.86), hL] }, x, z);
      agent({ expr: f > 853 ? 'smile' : 'shock', look: 0.4, hands: f > 856 && f < 900 ? [aRest[0], handAt(0.3, 1.36)] : aRest });
      st.focus = st.cam.pos.distanceTo(V(0.6, 1.2, -1.5)); st.cInf = 0.6; st.flash = fin(); break;
    }
  }
  return st;
}
