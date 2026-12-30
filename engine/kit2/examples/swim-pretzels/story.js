// Swim Lesson Pretzels (Dec 31, cutting, Type B) — shot plan (30 fps, N = 1035, word starts from work/words.json).
// Gwen (new: dark brown bob with bangs, plum puffer vest over a grey hoodie, jeans, tote bag) sits on the parents' bench of an
// indoor pool viewing gallery with a big bag of tiny twist pretzels, eating them by the handful while her daughter (~8, swim cap,
// goggles) has a swim lesson with an instructor (red polo, whistle) in the pool beyond the window. See work/PLAN.md.
import * as THREE from 'three';
import { smooth, V, camKeys, handAt, lerp, clamp01, chewing, biteHand, EAT_ANG, blinkAt } from './kit.js';
import { BENCH, WATER, OLD, HERO, LX, CAR, DOOR, doorHandle, BOARD } from './world.js';
export const TOTAL = 1035;
export const GWEN = { jacket: '#9aa0a8', hoodie: true, pvest: '#7a3b6e', pants: '#3d5a8a', boots: '#f4f1ea', hat: 'hair', style: 'bob', hair: '#3a2418', skin: '#e8b48f' };
export const KID = { jacket: '#2f9d8f', bare: true, pants: '#2f9d8f', boots: '#f2c9a8', hat: 'swimcap', hatCol: '#f06ea9', goggles: '#4fc3f7', skin: '#f0c19a' };
export const COACH = { jacket: '#d63a3a', collar: '#d63a3a', bare: true, sleeve: true, pants: '#2a2f3a', boots: '#2a2f3a', hat: 'hair', style: 'curly', hair: '#1d1a22', skin: '#8a5a3c', whistle: '#2a2f3a' };
export const DAD = { jacket: '#56a85e', pants: '#4a4f5c', boots: '#3b2a24', hat: 'hair', style: 'spiky', hair: '#6b4426', skin: '#f1c9a5', glasses: true };
export const GX = 1.2, GZ = BENCH.front + 0.04, SEAT = BENCH.seat, DX = 1.85;
export const KS = 0.62;
export const SHOTS = [
  { id: 1, a: 0, b: 129, set: 'gallery' },    // Gwen is cutting, and she watches her daughter's swim lesson with a bag of pretzels.
  { id: 2, a: 130, b: 229, set: 'gallery' },  // A hundred twenty calories a serving, three grams of protein.
  { id: 3, a: 230, b: 291, set: 'gallery' },  // The lesson is forty-five minutes.
  { id: 4, a: 292, b: 354, set: 'gallery' },  // "Pretzels are basically air."
  { id: 51, a: 355, b: 398, set: 'gallery' }, // By the backstroke,
  { id: 52, a: 399, b: 492, set: 'gallery' }, // she's had four servings. Four hundred eighty calories,
  { id: 6, a: 493, b: 548, set: 'lot' },      // and she's hungry in the parking lot.
  { id: 7, a: 549, b: 869, set: 'lot' },      // So she opens Fitnibz ... twenty-eight grams of protein.
  { id: 8, a: 870, b: 928, set: 'gallery' },  // One bag lasts the whole lesson.
  { id: 91, a: 929, b: 999, set: 'gallery' }, // Her daughter still can't do the backstroke.
  { id: 92, a: 1000, b: 1034, set: 'gallery' }, // One thing at a time.
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
// bites (frame the hand leaves the bag with a handful; the bite lands at g+6..g+9)
export const B1 = [60], B2 = [160], B4 = [326], B51 = [], B52 = [400, 417, 434, 451], B8 = [886];
// serving counter 1..4 = the frame each S52 handful reaches her mouth (quick cycle: k = 1 from g + 5)
export const SERV = B52.map((g) => g + 5);
// ---- card-plane geometry (cards yaw toward the camera position) ----
const basis = (cam, cx, cz) => { const th = Math.atan2(cam.pos.x - cx, cam.pos.z - cz); return { r: V(Math.cos(th), 0, -Math.sin(th)), n: V(Math.sin(th), 0, Math.cos(th)), th }; };
export const handWorld = (cam, cx, cz, dx, dy, depth = 0) => { const { r, n } = basis(cam, cx, cz); return V(cx + r.x * dx + n.x * depth, dy, cz + r.z * dx + n.z * depth); };
export function cardPt(cam, cx, cz, P) { const { r, n } = basis(cam, cx, cz), C = V(cx, 0, cz), d = P.clone().sub(cam.pos), t = n.dot(C.clone().sub(cam.pos)) / n.dot(d);
  const X = cam.pos.clone().addScaledVector(d, t); return [r.dot(X.clone().sub(C)), X.y]; }
const rotY = (v, ry) => [v[0] * Math.cos(ry) + v[2] * Math.sin(ry), v[1], -v[0] * Math.sin(ry) + v[2] * Math.cos(ry)];
const objPt = (pose, l) => { const q = rotY(l, pose.ry || 0); return V(pose.p[0] + q[0], pose.p[1] + q[1], pose.p[2] + q[2]); };
/** a bag held by its side in the card's left hand h=[dx,dy] (metres on the card), the bag 9 cm toward the camera */
function heldBag(cam, cx, cz, h, D, level, depth = 0.09) { const { th } = basis(cam, cx, cz), w = handWorld(cam, cx, cz, h[0], h[1], depth), grip = [-D.w / 2 + 0.015, D.h * 0.38, 0], q = rotY(grip, th);
  return { p: [w.x - q[0], w.y - q[1], w.z - q[2]], ry: th, level }; }
const H = (p) => handAt(p[0], p[1]);
const lerp2 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
// clock: minutes after 4:00 by shot
const CLK = { 1: 3, 2: 4, 3: 4, 4: 6, 51: 31, 52: 33, 8: 0, 91: 47, 92: 47 };
// old-bag level by shot (a cut always separates two levels)
const LEVEL = { 1: 1, 2: 0.96, 3: 0.93, 4: 0.9, 51: 0.6, 52: 0.5, 6: 0, 7: 0 };
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: s.set, actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, old: null, hero: null,
    clock: { min: CLK[s.id] ?? 0, arc: 0 }, door: 0, splash: null, f };
  const still = (p0, l0, fov = 46, p1 = p0, l1 = l0) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p1, look: l1, fov }], f, 0);
  const fin = () => 0; // hard cuts (review Dec 31: the white flash read as a dissolve that made Gwen see-through)
  const gwen = (op, x = GX, z = GZ) => st.actors.push({ id: 'gwen', o: GWEN, view: 'front', x, y: 0, z, blob: 0, op: { mode: 'sit', seat: SEAT, seed: 31, expr: 'smile', facing: 0, ...op } });
  const dad = (op = {}) => st.actors.push({ id: 'dad', o: DAD, view: 'front', x: DX, y: 0, z: GZ, blob: 0, op: { mode: 'sit', seat: SEAT, seed: 44, expr: 'neutral', facing: -0.1, look: 0.1, prop: 'phone', overHead: true, hands: [handAt(-0.12, 0.66), handAt(0.1, 0.9)], ...op } });
  // pool cast: daughter (scaled card) standing chest-deep, instructor waist-deep
  const kid = (x, z, op = {}, extra = {}) => st.actors.push({ id: 'kid', o: KID, view: 'front', x, y: WATER - 0.62, z, scale: KS, blob: 0, ...extra, op: { mode: 'stand', seed: 52, expr: 'grin', facing: 0, ...op } });
  const coach = (x, z, op = {}) => st.actors.push({ id: 'coach', o: COACH, view: 'front', x, y: WATER - 0.9, z, blob: 0, op: { mode: 'stand', seed: 61, expr: 'smile', facing: 0, ...op } });
  const kh = (dx, dy) => handAt(dx / KS, dy / KS);
  // eating from the old bag: handful (pretz3) from the bag top to the mouth; g = hand leaves the bag
  const handful = (g, rest, top, prop = 'pretz3', op0 = {}) => {
    const op = { mode: 'sit', seat: SEAT, prop, propAng: EAT_ANG, ...op0 };
    if (f < g - 7) return { hand: H(rest), prop: null, k: 0 };
    if (f < g - 2) return { hand: H(lerp2(rest, top, smooth((f - g + 7) / 5))), prop: null, k: 0 };
    if (f < g) return { hand: H([top[0], top[1] - 0.04 * Math.sin((f - g + 2) / 2 * Math.PI)]), prop: null, k: 0 }; // dip into the bag
    if (f < g + 9) { const k = smooth((f - g) / 6); return { hand: biteHand(GWEN, op, k, top, prop, EAT_ANG), prop, k }; }
    const back = smooth((f - g - 9) / 6), m = biteHand(GWEN, op, 1, top, prop, EAT_ANG), r = H(rest);
    return { hand: [lerp(m[0], r[0], back), lerp(m[1], r[1], back)], prop: null, k: 1 - back };
  };
  // quick handful (the four-servings montage): the hand lives at the bag; dip g-4..g, up to the mouth g..g+5, hold, back g+8..g+13
  const quick = (g, top, prop = 'pretz3') => { const op = { mode: 'sit', seat: SEAT, prop, propAng: EAT_ANG };
    if (f < g - 4 || f >= g + 13) return { hand: H(top), prop: null, k: 0 };
    if (f < g) return { hand: H([top[0], top[1] - 0.04 * Math.sin((f - g + 4) / 4 * Math.PI)]), prop: null, k: 0 };
    if (f < g + 8) { const k = smooth((f - g) / 5); return { hand: biteHand(GWEN, op, k, top, prop, EAT_ANG), prop, k }; }
    const back = smooth((f - g - 8) / 5), m = biteHand(GWEN, op, 1, top, prop, EAT_ANG), r = H(top);
    return { hand: [lerp(m[0], r[0], back), lerp(m[1], r[1], back)], prop: null, k: 1 - back }; };
  const BAGH = [-0.15, 0.64], REST = [0.16, 0.66];
  const eating = (bites, level, extra = {}, D = OLD, which = 'old', prop = 'pretz3') => {
    const bag = heldBag(st.cam, GX, GZ, BAGH, D, level); st[which] = bag;
    const top = cardPt(st.cam, GX, GZ, objPt(bag, [0.0, D.h * 0.97, 0]));
    const cur = extra.quick ? (bites.filter((g) => f >= g - 4).pop() ?? bites[0]) : bites.find((g) => f >= g - 7 && f < g + 15) ?? null;
    const c = extra.quick ? quick(cur, top, prop) : cur !== null ? handful(cur, REST, top, prop) : { hand: H(REST), prop: null, k: 0 };
    delete extra.quick;
    return { prop: c.prop, propAng: EAT_ANG, overHead: true, expr: c.k > 0.6 ? 'shock' : chewing(f, bites) ? 'smile' : 'grin', look: c.k > 0.2 ? 0 : -0.45, hands: [H(BAGH), c.hand], k: c.k, ...extra };
  };
  const WATCHZ = -4.45, KIDX = -0.22, COACHX = 0.22, COACHZ = -4.95;
  switch (s.id) {
    case 1: { // WIDE: gallery, window onto the pool, Gwen on the bench eating; daughter at the wall with the instructor
      st.cam = still(V(0.88, 1.5, 1.05), V(0.7, 0.98, -3.0), 54, V(0.88, 1.49, 0.9));
      const e = eating(B1, LEVEL[1]); delete e.k; gwen(e);
      const bob = 0.02 * Math.sin(f * 0.15);
      kid(KIDX, WATCHZ, { expr: 'grin', look: 0.3, hands: [kh(-0.25, 0.75 + bob), kh(0.25, 0.75 + bob)] });
      coach(COACHX, COACHZ, { expr: 'smile', look: -0.4, hands: [handAt(-0.25, 1.0), handAt(0.32, 1.25 + 0.05 * Math.sin(f * 0.2))] });
      st.focus = st.cam.pos.distanceTo(V(GX, 1.0, GZ)); st.cInf = 1.0; break;
    }
    case 2: { // MEDIUM: handfuls from the bag; 120 cal / serving, 3 g protein card
      st.cam = still(V(1.48, 1.35, 1.05), V(1.24, 1.0, -2.2), 48, V(1.48, 1.35, 0.92));
      const e = eating(B2, LEVEL[2]); delete e.k; gwen(e);
      st.focus = st.cam.pos.distanceTo(V(GX, 1.0, GZ)); st.cInf = 1.3; st.flash = fin(); break;
    }
    case 3: { // the wall clock above Gwen: 45-minute wedge fills on "forty-five minutes"
      st.cam = still(V(0.8, 1.48, 1.15), V(0.76, 1.48, -2.6), 54, V(0.8, 1.48, 1.0));
      st.clock.arc = smooth((f - 250) / 22);
      gwen({ ...(() => { const e = eating([], LEVEL[3]); delete e.k; return e; })(), look: -0.1, headTilt: -6, expr: 'smile' });
      st.focus = st.cam.pos.distanceTo(V(1.2, 2.0, -2.5)); st.cInf = 1.1; st.flash = fin(); break;
    }
    case 4: { // "Pretzels are basically air." — holds a handful up, shrugs, eats it on "air"
      st.cam = still(V(1.42, 1.32, 0.85), V(1.24, 1.05, -2.2), 48, V(1.42, 1.32, 0.75));
      const bag = heldBag(st.cam, GX, GZ, BAGH, OLD, LEVEL[4]); st.old = bag;
      const top = cardPt(st.cam, GX, GZ, objPt(bag, [0, OLD.h * 0.97, 0])), show = [0.2, 1.02];
      let hand, prop = null, k = 0;
      if (f < 300) hand = H(lerp2(REST, top, smooth((f - 292) / 8)));
      else if (f < B4[0]) { prop = 'pretz3'; hand = H(lerp2(top, show, smooth((f - 300) / 10))); }
      else { const c = handful(B4[0], show, show); hand = c.hand; prop = c.prop; k = c.k; }
      const shrug = smooth((f - 306) / 8) * (1 - smooth((f - 322) / 6));
      gwen({ prop, propAng: f < B4[0] ? -0.25 : EAT_ANG, overHead: true, expr: k > 0.6 ? 'shock' : chewing(f, B4) ? 'smile' : 'grin', look: f < B4[0] ? 0.25 : 0, headTilt: 7 * shrug, hands: [H([BAGH[0], BAGH[1] + 0.04 * shrug]), hand] });
      st.focus = st.cam.pos.distanceTo(V(GX, 1.0, GZ)); st.cInf = 1.4; st.flash = fin(); break;
    }
    case 51: { // through the window: the daughter's first try at floating on her back, the instructor's hand under her back
      st.cam = still(V(-0.1, 1.35, -2.15), V(-0.1, -0.05, -4.7), 50); // static (same framing as the later attempt)
      kickboard(st, f, lerp(-0.2, -0.42, clamp01((f - 355) / 44)), -4.4, f - 355);
      st.focus = st.cam.pos.distanceTo(V(-1.2, 0, -4.4)); st.cInf = 1.0; st.flash = fin(); break;
    }
    case 52: { // Gwen eats handfuls fast while the counter reaches 4; the bag is nearly empty
      st.cam = still(V(1.62, 1.35, 1.0), V(1.32, 1.0, -2.2), 48, V(1.62, 1.35, 0.88));
      const lv = lerp(0.5, 0.06, smooth((f - 399) / 60));
      const e = eating(B52, lv, { quick: true }, OLD); delete e.k;
      if (f > 470) { e.expr = 'nervous'; e.look = 0.2; }
      gwen(e);
      st.focus = st.cam.pos.distanceTo(V(GX, 1.0, GZ)); st.cInf = 1.3; st.flash = fin(); break;
    }
    case 6: { // parking lot: she shuts the rear door, stomach growls, hand to her stomach, hungry face
      const PX = LX + 0.0, PZ = -3.75;
      st.cam = still(V(LX - 1.0, 1.55, 0.3), V(LX + 0.05, 0.95, -4.5), 48, V(LX - 0.95, 1.55, 0.15));
      st.door = lerp(0.5, 0, smooth((f - 494) / 12)); // she pushes it shut with her hand on the handle the whole way (494-506)
      const hd = cardPt(st.cam, PX, PZ, doorHandle(st.door)); const stom = [0.0, 0.98];
      const toS = smooth((f - 509) / 8);
      const hand = f < 509 ? H(hd) : H(lerp2(hd, stom, toS));
      // empty old bag crumpled in the other hand
      const bag = heldBag(st.cam, PX, PZ, [-0.3, 0.74], OLD, 0); st.old = { ...bag, rx: 0, crumple: 1 };
      st.actors.push({ id: 'gwen', o: GWEN, view: 'front', x: PX, y: 0, z: PZ, blob: 0.45, op: { mode: 'stand', seed: 31, facing: 0.1,
        expr: f < 510 ? 'smile' : 'nervous', look: f < 510 ? -0.4 : 0.05, hands: [H([-0.3, 0.74]), hand], headTilt: f > 516 ? -5 : 0 } });
      st.kick = f >= 510 && f < 517 ? f - 510 : 0;
      st.focus = st.cam.pos.distanceTo(V(PX, 1.0, PZ)); st.cInf = 1.3; st.flash = fin(); break;
    }
    case 7: { // phone at the car (overlay holds the app moment)
      const PX = LX + 0.0, PZ = -3.75;
      st.cam = still(V(LX - 0.3, 1.5, -0.2), V(LX - 0.4, 1.4, -5.5), 46);
      st.old = heldBag(st.cam, PX, PZ, [-0.3, 0.74], OLD, 0); // the empty bag stays in her other hand
      st.actors.push({ id: 'gwen', o: GWEN, view: 'front', x: PX, y: 0, z: PZ, blob: 0.45, op: { mode: 'stand', seed: 31, facing: 0.05, prop: 'phone', grip: true, overHead: true,
        expr: f > 770 ? 'grin' : f < 600 ? 'nervous' : 'smile', look: 0.05, hands: [handAt(-0.3, 0.74), handAt(0.12, 1.1)] } });
      st.focus = st.cam.pos.distanceTo(V(PX, 1.2, PZ)); st.cInf = f < 556 ? 1.3 : lerp(1.3, 9, smooth((f - 556) / 12)) - (f > 856 ? lerp(0, 7.7, smooth((f - 856) / 10)) : 0); st.flash = fin(); break;
    }
    case 8: { // next lesson: the small protein-pretzel bag, one pretzel at a time; the clock runs the whole 45 minutes
      st.cam = still(V(0.8, 1.48, 1.15), V(0.76, 1.48, -2.6), 54, V(0.8, 1.48, 1.02));
      st.clock.min = 45 * smooth((f - 884) / 38); st.clock.arc = 1;
      const lv = lerp(0.9, 0.55, smooth((f - 884) / 38));
      const e = eating(B8, lv, {}, HERO, 'hero', 'pretz1'); delete e.k;
      if (f > 905) { e.expr = 'relief'; e.look = -0.3; }
      gwen(e);
      st.focus = st.cam.pos.distanceTo(V(GX, 1.2, GZ)); st.cInf = 1.1; st.flash = fin(); break;
    }
    case 91: { // the backstroke attempt: she tips back, flails, splashes, sinks to her chin, stands up; the instructor shrugs
      st.cam = still(V(-0.1, 1.35, -2.15), V(-0.1, -0.05, -4.7), 50); // static
      flail(st, f, -0.35, -4.4, f - 929);
      const sh = smooth((f - 968) / 8) * (1 - smooth((f - 994) / 6));
      coach(0.45, -6.0, { expr: f > 966 ? 'nervous' : 'smile', look: -0.5, headTilt: 9 * sh, hands: [handAt(-0.3 - 0.12 * sh, 1.05 + 0.32 * sh), handAt(0.3 + 0.12 * sh, 1.05 + 0.32 * sh)] });
      st.focus = st.cam.pos.distanceTo(V(-1.0, 0, -4.4)); st.cInf = 1.0; st.flash = fin(); break;
    }
    case 92: { // One thing at a time: Gwen content on the bench with the small bag, the daughter waving from the pool behind the glass
      st.cam = still(V(0.88, 1.5, 1.05), V(0.7, 0.98, -3.0), 54, V(0.88, 1.495, 0.95));
      const bag = heldBag(st.cam, GX, GZ, BAGH, HERO, 0.5); st.hero = bag;
      const sh = smooth((f - 1004) / 7) * (1 - smooth((f - 1022) / 8));
      gwen({ expr: 'grin', look: 0.05, headTilt: 7 * sh, hands: [H([BAGH[0], BAGH[1] + 0.03 * sh]), H([0.24 + 0.06 * sh, 0.7 + 0.1 * sh])] });
      kid(KIDX, WATCHZ, { expr: 'nervous', look: 0.3, hands: [kh(-0.25, 0.75), kh(0.32, 1.0 + 0.06 * Math.sin(f * 0.5))] }); // sheepish wave after the flop
      coach(COACHX, COACHZ, { expr: 'smile', look: -0.3, hands: [handAt(-0.25, 1.0), handAt(0.25, 1.0)] });
      st.focus = st.cam.pos.distanceTo(V(GX, 1.0, GZ)); st.cInf = 1.0; st.flash = fin(); break;
    }
  }
  return st;
}
// ---- the first try (S51): a kickboard drill — chest-deep, both hands on the foam board floating in front of her, small kicks
// splashing behind her, nervous face; the instructor walks beside her in the next lane space, coaching ----
function kickboard(st, f, x, z, t) {
  const y0 = WATER - 0.62, bob = 0.012 * Math.sin(t * 0.7);
  const bp = V(x, WATER + 0.03 + bob, z + 0.17); st.board = { p: [bp.x, bp.y, bp.z], ry: 0 };
  const th = Math.atan2(st.cam.pos.x - x, st.cam.pos.z - z), r = V(Math.cos(th), 0, -Math.sin(th)), n = V(Math.sin(th), 0, Math.cos(th));
  const onCard = (P) => { const C = V(x, 0, z), d = P.clone().sub(st.cam.pos), k = n.dot(C.clone().sub(st.cam.pos)) / n.dot(d), X = st.cam.pos.clone().addScaledVector(d, k); return handAt(r.dot(X.clone().sub(C)) / KS, (X.y - y0) / KS); };
  const grip = (sx) => onCard(V(x + sx * (BOARD.w / 2 - 0.04), bp.y + BOARD.h + 0.01, bp.z - BOARD.d * 0.42));
  st.actors.push({ id: 'kid', o: KID, view: 'front', x, y: y0 + bob, z, scale: KS, blob: 0,
    op: { mode: 'stand', seed: 52, expr: t > 18 && t < 28 ? 'shock' : 'nervous', facing: 0, still: true, look: 0, headTilt: 3 * Math.sin(t * 0.35), hands: [grip(-1), grip(1)] } });
  st.splash = { kind: 'kick', x: x - 0.3, y: WATER, z: z - 0.3, t }; // her kicks splash up behind her, to the left of her head
  const cg = Math.sin(t * 0.25);
  st.actors.push({ id: 'coach', o: COACH, view: 'front', x: x + 0.45, y: WATER - 0.9, z: -5.2, blob: 0, op: { mode: 'stand', seed: 61, expr: 'smile', facing: -0.2, look: -0.45,
    hands: [handAt(-0.32, 1.12 + 0.06 * cg), handAt(0.3, 1.05)] } });
}
// ---- the attempt: upright → tips back (k 0..1) → arms flail fast with splashes → sinks to the chin → stands back up ----
function flail(st, f, x, z, t) {
  const tip = smooth((t - 6) / 12) * (1 - smooth((t - 52) / 12));
  const fl = t > 16 && t < 56 ? 1 : 0, w = Math.sin(t * 1.25), w2 = Math.sin(t * 1.25 + 1.9);
  const sink = smooth((t - 26) / 10) * (1 - smooth((t - 54) / 10));
  const hands = fl ? [handAt((-0.34 + 0.08 * w) / KS, (0.95 + 0.25 * w2) / KS), handAt((0.34 + 0.08 * w2) / KS, (0.95 + 0.25 * w) / KS)]
    : [handAt(-0.25 / KS, 0.75 / KS), handAt(0.25 / KS, 0.75 / KS)];
  st.actors.push({ id: 'kid', o: KID, view: 'front', x, y: WATER - 0.62 - 0.07 * sink + 0.1 * tip, z, scale: KS, blob: 0, rx: -0.55 * tip, rz: 0.12 * w * fl,
    op: { mode: 'stand', seed: 52, expr: fl ? 'shock' : t > 60 ? 'grin' : 'smile', facing: 0, still: true, look: 0, hands } });
  st.splash = fl ? { kind: 'flail', x, y: WATER, z, t } : null;
}
