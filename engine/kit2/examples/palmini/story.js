// Palmini (Dec 31, bulking, Type B) — shot plan (30 fps, voice 35.97 s → N = 1079). See work/PLAN.md.
// 1 shop wide: Ezra spins a wheel in the truing stand · 2 SUNDAY prep: five containers of Palmini + sauce, lids snapped on one by one ·
// 3 the numbers (20 cal · 1 g protein / serving) · 4 holds one up: HEALTHY ✓ … FOR A CUT · 5 2:00 PM at the truing stand, drooping,
// fuel gauge → E, stomach growl · 6 phone: search "pasta" → Filters → Macros → Goal Presets → Bulking → Sort by Calories → Barilla
// Protein+ Rotini → Meets every filter (H-E-B) · 7 NEXT SUNDAY: same five containers, rotini + the same sauce, lids on · 8 ×10 CALORIES ·
// 9 shop counter: Ezra eats rotini with a fork (computed bites with dips), Rhonda points at the old container ("salad?"), Ezra nods.
import { smooth, V, camKeys, handAt, lerp, clamp01, chewing, biteK, biteHand, BITE, EAT_ANG } from './kit.js';
import { mouthAnchor } from './lib/toon.js';
import { HUB, WR, KNOB, PREP, SLOTX, STACKS, CH, CW } from './world.js';
export const TOTAL = 1079;
export const EZRA = { jacket: '#7f9fb8', bare: true, sleeve: true, pants: '#3b3f52', boots: '#5a3a22', hat: 'beanie', hatCol: '#3f8f4f', hair: '#c8642a', skin: '#f0c4a0',
  sbeard: '#c25e26', apron: '#4a4e58', smudge: '#33363e' };
export const RHONDA = { jacket: '#4f7fb8', collar: '#3a6496', pants: '#3b3f52', boots: '#3b2a24', hat: 'hair', style: 'bob', hair: '#cdc9c2', skin: '#e3b48f', glasses: true };
export const SHOTS = [
  { id: 1, a: 0, b: 99 }, { id: 2, a: 100, b: 249 }, { id: 3, a: 250, b: 335 }, { id: 4, a: 336, b: 424 }, { id: 5, a: 425, b: 522 },
  { id: 6, a: 523, b: 830 }, { id: 7, a: 831, b: 905 }, { id: 8, a: 906, b: 964 }, { id: 9, a: 965, b: 1078 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
// ---- card-plane geometry (cards yaw toward the camera position) ----
const basis = (cam, cx, cz) => { const th = Math.atan2(cam.pos.x - cx, cam.pos.z - cz); return { r: V(Math.cos(th), 0, -Math.sin(th)), n: V(Math.sin(th), 0, Math.cos(th)), th }; };
export const handWorld = (cam, cx, cz, dx, dy, depth = 0) => { const { r, n } = basis(cam, cx, cz); return V(cx + r.x * dx + n.x * depth, dy, cz + r.z * dx + n.z * depth); };
/** world point → [dx, dy] metres on the card plane at (cx, cz), along the camera ray (so a hand drawn there covers the point) */
export function cardPt(cam, cx, cz, P) { const { r, n } = basis(cam, cx, cz), C = V(cx, 0, cz), d = P.clone().sub(cam.pos), t = n.dot(C.clone().sub(cam.pos)) / n.dot(d);
  const X = cam.pos.clone().addScaledVector(d, t); return [r.dot(X.clone().sub(C)), X.y]; }
const H = (p) => handAt(p[0], p[1]);
const lerp2 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
const lerp3 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
const toM = (c) => [(c[0] - 300) * 0.00216, (975 - c[1]) * 0.00216];
// ---- positions ----
export const EX = 0.38, EZ = -1.36;              // shop: Ezra at the truing stand (bench front edge z −1.5)
export const PEX = 30.0, PEZ = -1.15;            // prep: Ezra just behind the island's back edge (z −1.08)
export const CEX = -1.36, CEZ = -0.72;           // shop: Ezra at the counter end (S9)
export const RX = -2.08, RZ = -1.7;              // Rhonda behind the counter
const OLD = V(-1.68, 1.0 + CH, -1.12);           // top of the old container on the counter
// ---- wheel spin ----
const coast = (f, f0, w0, tau) => (f < f0 ? 0 : w0 * tau * (1 - Math.exp(-(f - f0) / tau)));
const SPIN1 = (f) => coast(f, 16, 0.16, 90);
// S5: two lazy pushes (433–455, 467–490) and a slow coast
const SPIN5 = (f) => { let a = 0.004 * (f - 425); for (const [p0, p1] of [[433, 455], [467, 490]]) a += 0.9 * smooth((f - p0) / (p1 - p0)); return a; };
const rimPt = (th) => V(HUB[0] + WR * Math.cos(th), HUB[1] + WR * Math.sin(th), HUB[2] + 0.03);
// ---- lids (prep): slots 0-2 from the left stack (left hand), slots 3-4 from the right stack (right hand) ----
const LIDSRC = [[0, 2], [0, 1], [0, 0], [1, 1], [1, 0]]; // [stack, index in stack]
const lidSeq = (f, starts, dur) => { // { lids, stacks, hand: [left target, right target] (world points or {reach/back}) }
  const lids = [0, 0, 0, 0, 0], stacks = [3, 2], hand = [null, null];
  const top = (k, n) => [PEX + STACKS[k][0], STACKS[k][1] + n * 0.014 + 0.012, STACKS[k][2]];
  const slot = (i, up = 0) => [PEX + SLOTX[i], PREP.top + CH + up, PREP.zc];
  starts.forEach((a, i) => {
    const [k, n] = LIDSRC[i], hi = k, t = (f - a) / dur; // phases: .0–.22 reach the stack, .22–.62 carry, .62–.78 lower, .78 snap, .78–1 back
    if (t >= 0.22) stacks[k] = Math.min(stacks[k], n);
    if (t >= 0.78) lids[i] = 1;
    else if (t >= 0.22) { const c = t < 0.62 ? smooth((t - 0.22) / 0.4) : 1, d = t < 0.62 ? 0 : smooth((t - 0.62) / 0.16);
      const p = c < 1 ? lerp3(top(k, n), slot(i, 0.08), c) : lerp3(slot(i, 0.08), slot(i, 0), d); p[1] += 0.05 * Math.sin(Math.PI * c) * (1 - d); lids[i] = { p, ry: 0 };
      hand[hi] = [p[0] + (k ? 0.03 : -0.03), p[1] + 0.012, p[2]]; }
    else if (t >= 0) { const q = top(k, n); hand[hi] = { reach: smooth(t / 0.22), to: [q[0] + (k ? 0.03 : -0.03), q[1] + 0.012, q[2]] }; }
    if (t >= 0.78 && t < 1) hand[hi] = { back: smooth((t - 0.78) / 0.22), from: [PEX + SLOTX[i] + (k ? 0.03 : -0.03), PREP.top + CH + 0.012, PREP.zc] };
  });
  return { lids, stacks, hand };
};
// ---- eating (S9): fork bite point (card units) relative to the hand ----
const forkV = (o, op) => { const m = mouthAnchor(o, op), b0 = BITE.fork, c = Math.cos(EAT_ANG), s = Math.sin(EAT_ANG); return [(b0[0] * c - b0[1] * s) * m.u, (b0[0] * s + b0[1] * c) * m.u]; };
const BITES = [974, 998, 1058];
const levelAt = (f) => 1 - 0.14 * BITES.filter((b) => f >= b + 7).length;
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'shop', actors: [], cInf: 0, focus: 3, flash: 0, tint: 0, cam: null, spin: 0, clock: [9, 30], prep: null, held: null, old: false, eat: null };
  const still = (p0, l0, fov = 46, p1 = p0, l1 = l0) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p1, look: l1, fov }], f, 0);
  const fin = () => 0; // hard cuts (review: the flash read as a dissolve)
  const ezra = (x, z, op) => st.actors.push({ id: 'ezra', o: EZRA, view: 'front', x, y: 0, z, blob: 0.45, op: { mode: 'stand', seed: 5, expr: 'smile', facing: 0, ...op } });
  const rhonda = (op) => st.actors.push({ id: 'rhonda', o: RHONDA, view: 'front', x: RX, y: 0, z: RZ, blob: 0, op: { mode: 'stand', seed: 23, expr: 'neutral', facing: 0.2, ...op } });
  const onCard = (P, cx = EX, cz = EZ) => cardPt(st.cam, cx, cz, P instanceof Array ? V(...P) : P);
  const prepCam = (close = false) => close ? still(V(PEX + 0.02, 1.98, 1.15), V(PEX, 1.13, -1.1), 50, V(PEX + 0.02, 1.96, 1.0)) : still(V(PEX + 0.02, 2.0, 1.35), V(PEX, 1.15, -1.1), 52, V(PEX + 0.02, 1.99, 1.25));
  const counterRest = (dx) => onCard([PEX + dx, PREP.top + 0.025, PREP.zBack + 0.03], PEX, PEZ);
  const lidHands = (L) => [0, 1].map((k) => { // each hand carries the lids from its own stack; otherwise it rests on the counter's back edge
    const rest = counterRest(k ? 0.3 : -0.3), h = L.hand[k];
    if (h && h.reach !== undefined) return H(lerp2(rest, onCard(h.to, PEX, PEZ), h.reach));
    if (h && h.back !== undefined) return H(lerp2(onCard(h.from, PEX, PEZ), rest, h.back));
    if (h) return H(onCard(h, PEX, PEZ));
    return H(rest); });
  switch (s.id) {
    case 1: { // Ezra is bulking, and he fixes bikes all day.  (hand on the rim pushes it down → wheel spins; hand to the caliper knob)
      st.cam = still(V(0.32, 1.42, 2.7), V(0.22, 1.18, -2.2), 50); // static: thin spokes shimmer under a moving camera
      st.spin = SPIN1(f); st.clock = [9, 30];
      const th0 = 0.2;
      let hL;
      if (f < 26) hL = onCard(rimPt(th0 - SPIN1(f)));
      else hL = lerp2(onCard(rimPt(th0 - SPIN1(26))), onCard(V(KNOB[0] + 0.005, 1.1, KNOB[2])) /* grips the caliper post below the knob */, smooth((f - 26) / 10));
      ezra(EX, EZ, { expr: f > 30 ? 'grin' : 'smile', look: -0.45, facing: -0.2, hands: [H(hL), H([0.22, 0.92])] });
      st.focus = st.cam.pos.distanceTo(V(EX, 1.2, EZ)); st.cInf = 1.0; break;
    }
    case 2: { // Every Sunday he meal-preps five lunches of Palmini. Hearts of palm pasta.
      st.set = 'prep'; st.cam = prepCam();
      const L = lidSeq(f, [104, 130, 156, 182, 208], 26);
      st.prep = { kind: 'palmini', lids: L.lids, stacks: L.stacks };
      ezra(PEX, PEZ, { expr: 'smile', look: L.hand[0] ? -0.25 : L.hand[1] ? 0.25 : 0, facing: 0, hands: lidHands(L) });
      st.focus = st.cam.pos.distanceTo(V(PEX, 1.1, -1.0)); st.cInf = 1.2; st.flash = fin(); break;
    }
    case 3: { // Twenty calories a serving, one gram of protein.
      st.set = 'prep'; st.cam = prepCam(true);
      st.prep = { kind: 'palmini', lids: [1, 1, 1, 1, 1], stacks: [0, 0] };
      ezra(PEX, PEZ, { expr: f > 300 ? 'nervous' : 'smile', look: 0.05, hands: [H(counterRest(-0.3)), H(counterRest(0.3))] });
      st.focus = st.cam.pos.distanceTo(V(PEX, 1.0, -0.97)); st.cInf = 1.6; st.flash = fin(); break;
    }
    case 4: { // He heard it was healthy. It is. For a cut.  (picks up the middle container and holds it up)
      st.set = 'prep'; st.cam = prepCam();
      const k = smooth((f - 342) / 12), slot = [PEX + SLOTX[2], PREP.top, PREP.zc], up = handWorld(st.cam, PEX, PEZ, 0.22, 1.14, 0.12);
      const p = lerp3(slot, [up.x, up.y, up.z], k);
      st.prep = { kind: 'palmini', lids: [1, 1, 1, 1, 1], stacks: [0, 0], hide: 2 }; st.held = { p, ry: 0 };
      const grip = onCard([p[0] + CW / 2 - 0.01, p[1] + CH * 0.5, p[2]], PEX, PEZ);
      const reach = f < 342 ? lerp2(counterRest(0.3), grip, smooth((f - 336) / 6)) : grip;
      ezra(PEX, PEZ, { expr: f > 398 ? 'nervous' : f > 350 ? 'grin' : 'smile', look: f > 398 ? 0.3 : 0.12, headTilt: f > 398 ? -5 : 3, hands: [H(counterRest(-0.3)), H(reach)] });
      st.focus = st.cam.pos.distanceTo(V(PEX, 1.2, -1.1)); st.cInf = 1.2; st.flash = fin(); break;
    }
    case 5: { // By two P.M., he's truing wheels on an empty tank.
      st.cam = still(V(0.2, 1.45, 1.95), V(0.18, 1.42, -2.2), 46);
      st.clock = [2, 0]; st.spin = SPIN1(99) + SPIN5(f);
      // lazy pushes: hand rides the rim from th 0.9 down to th 0 during each push, then lifts back
      const pushes = [[433, 455], [467, 490]];
      let hL = onCard(rimPt(0.9));
      for (const [p0, p1] of pushes) { if (f >= p0 && f < p1) hL = onCard(rimPt(0.9 - 0.9 * smooth((f - p0) / (p1 - p0)))); if (f >= p1 && f < p1 + 10) hL = lerp2(onCard(rimPt(0)), onCard(rimPt(0.9)), smooth((f - p1) / 10)); }
      if (f >= 500) hL = lerp2(onCard(rimPt(0.9)), onCard(V(KNOB[0] + 0.005, 1.1, KNOB[2])) /* grips the caliper post below the knob */, smooth((f - 500) / 8));
      const droop = smooth((f - 440) / 30);
      ezra(EX, EZ, { expr: f > 495 ? 'nervous' : 'neutral', look: -0.35, facing: -0.2, headTilt: -7 * droop, nod: 5 * droop, blink: f > 470 && f < 476 ? 1 : undefined,
        hands: [H(hL), H(f > 498 ? lerp2([0.22, 0.92], [0.06, 1.0], smooth((f - 498) / 6)) : [0.22, 0.92])] });
      st.focus = st.cam.pos.distanceTo(V(EX, 1.3, EZ)); st.cInf = 1.4; st.flash = fin(); break;
    }
    case 6: { // So he opens Fitnibz ... two hundred calories, ten grams of protein a serving.
      st.cam = still(V(0.02, 1.42, 1.95), V(0.02, 1.32, -1.8), 46, V(0.02, 1.41, 1.85));
      st.clock = [2, 3]; st.spin = SPIN1(99) + SPIN5(522) + 0.004 * (f - 522);
      ezra(EX, EZ, { prop: 'phone', overHead: true, expr: f > 745 ? 'grin' : f > 640 ? 'smile' : 'nervous', look: 0.05, facing: -0.05, hands: [H([-0.1, 0.94]), H([0.1, 0.98])] });
      st.focus = st.cam.pos.distanceTo(V(EX, 1.3, EZ)); st.cInf = f < 535 ? 1.4 : 1.4 + 9 * smooth((f - 535) / 12) * (1 - smooth((f - 812) / 10)); st.flash = fin(); break;
    }
    case 7: { // Same sauce. Same five containers.  (next Sunday: rotini + the same sauce, lids snapped on)
      st.set = 'prep'; st.cam = prepCam();
      const L = lidSeq(f, [836, 850, 864, 878, 892], 14);
      st.prep = { kind: 'rotini', lids: L.lids, stacks: L.stacks };
      ezra(PEX, PEZ, { expr: 'smile', look: L.hand[0] ? -0.25 : L.hand[1] ? 0.25 : 0, hands: lidHands(L) });
      st.focus = st.cam.pos.distanceTo(V(PEX, 1.1, -1.0)); st.cInf = 1.2; st.flash = fin(); break;
    }
    case 8: { // Ten times the calories.
      st.set = 'prep'; st.cam = prepCam(true);
      st.prep = { kind: 'rotini', lids: [1, 1, 1, 1, 1], stacks: [0, 0] };
      ezra(PEX, PEZ, { expr: 'grin', look: 0.05, hands: [H(counterRest(-0.3)), H(counterRest(0.3))] });
      st.focus = st.cam.pos.distanceTo(V(PEX, 1.0, -0.97)); st.cInf = 1.6; st.flash = fin(); break;
    }
    case 9: { // His coworker asked if the old lunch was a salad. Fair question.
      st.cam = still(V(-1.72, 1.42, 2.75), V(-1.74, 1.18, -1.4), 46, V(-1.72, 1.41, 2.62));
      st.old = true;
      const eop = { mode: 'stand', seed: 5, prop: 'fork', propAng: EAT_ANG, overHead: true };
      const CUPH = [-0.12, 1.06];
      const box = handWorld(st.cam, CEX, CEZ, CUPH[0] + 0.03, CUPH[1] - 0.035, 0.1);
      st.eat = { p: [box.x, box.y, box.z], ry: basis(st.cam, CEX, CEZ).th, level: levelAt(f) };
      const surf = onCard(V(box.x - 0.01, box.y + CH * (0.35 + 0.45 * levelAt(f)), box.z), CEX, CEZ), above = [surf[0], surf[1] + 0.05];
      const fv = forkV(EZRA, eop), tip2hand = (m) => { const c = handAt(m[0], m[1]); return toM([c[0] - fv[0], c[1] - fv[1]]); };
      const REST = tip2hand(above), DIP = tip2hand(surf);
      let hR, food = false;
      const bi = BITES.findIndex((b) => f >= b - 10 && f < b), bj = BITES.findIndex((b) => f >= b && f < b + 16);
      if (bi >= 0) { const b = BITES[bi], kin = smooth((f - (b - 10)) / 4), kout = smooth((f - (b - 4)) / 4); hR = H(lerp2(lerp2(REST, DIP, kin), REST, kout)); food = f >= b - 6; }
      else { hR = biteHand(EZRA, eop, biteK(f, BITES), REST, 'fork', EAT_ANG); if (bj >= 0) food = f < BITES[bj] + 7; }
      const k = biteK(f, BITES);
      const nod = f >= 1050 && f < 1074 ? 5 * Math.max(0, Math.sin((f - 1050) / 12 * Math.PI * 2)) : 0;
      const lookOld = f >= 1026 && f < 1048;
      ezra(CEX, CEZ, { ...eop, forkFood: food, forkFoodColor: '#e2a94a', expr: k > 0.6 ? 'shock' : chewing(f, BITES) ? 'smile' : lookOld ? 'smile' : 'grin',
        look: lookOld ? -0.6 : k > 0.2 ? 0 : -0.15, facing: lookOld ? -0.25 : 0, nod, hands: [H(CUPH), hR] });
      // Rhonda: at the register, looks over (974), points at the old container (1012–1046), back to the counter
      const pt = onCard(OLD, RX, RZ), restR = [0.2, 1.04], point = lerp2(restR, [lerp(restR[0], pt[0], 0.72), lerp(restR[1], pt[1] + 0.04, 0.72)], smooth((f - 1010) / 8) * (1 - smooth((f - 1046) / 8)));
      rhonda({ expr: f > 1052 ? 'smile' : f > 1012 ? 'stern' : 'neutral', look: f < 972 ? -0.35 : f > 1012 && f < 1030 ? 0.45 : 0.6, headTilt: f > 1014 && f < 1046 ? 5 : 0, hands: [H([-0.2, 1.04]), H(point)] });
      st.focus = st.cam.pos.distanceTo(V(-1.5, 1.3, -1.1)); st.cInf = 1.3; st.flash = fin(); break;
    }
  }
  return st;
}
