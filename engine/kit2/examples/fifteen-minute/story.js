// Fifteen-Minute Spot, Forty Minutes of Fudge — shot plan (30 fps). Cutting. H-E-B parking lot (new set).
// Tom (new: lanky office guy, light-blue button-down, loosened tie, office lanyard) sits in the open hatch of his car in a
// 15-minute curbside spot eating fudge from an office gift-exchange tin → Minute 40, still eating → Officer Reyes (new: navy
// parking-enforcement uniform, peaked cap, hi-vis vest, ticket book) knocks on the car → writes a ticket, then shows him her phone:
// Fitnibz Goal Presets → Cutting, Sort by Protein → Atkins Brownie Delight (200 cal, 15 g protein; I-35 & William Cannon H-E-B,
// Aisle 25, A13, $7.67) → tears off the ticket: "AISLE 25 / FINE: $0.00" → takes the fudge tin and walks off with it (IMPOUNDED).
import * as THREE from 'three';
import { smooth, V, camKeys, blinkAt, handAt, lerp, clamp01, biteK, chewing, biteHand, jolt } from './kit.js';
import { CAR, SLIP } from './world.js';
export const TOTAL = 1020;
export const TOM = { jacket: '#9cc7ee', pants: '#3b4256', boots: '#5a3b22', hat: 'hair', hair: '#7a5232', skin: '#f0c4a0', collar: '#d6e8fa', tie: '#2f4f7a', lanyard: '#2a9d8f', buttons: '#ffffff' };
export const REYES = { jacket: '#1f2d4f', pants: '#1f2d4f', boots: '#15171c', hat: 'peaked', cap: '#1f2d4f', hair: '#3a2216', bun: true, skin: '#c68a5e', collar: '#d9dee6', tie: '#15171c', vest: '#c6ef3a', buttons: '#e8c45a' };
export const SHOTS = [
  { id: 1, a: 0, b: 129 }, { id: 2, a: 130, b: 218 }, { id: 3, a: 219, b: 297 }, { id: 4, a: 298, b: 456 },
  { id: 6, a: 457, b: 540 }, { id: 61, a: 541, b: 812 }, { id: 7, a: 813, b: 855 }, { id: 8, a: 856, b: 935 }, { id: 9, a: 936, b: 1019 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const TX = -0.06, TZ = CAR.rear + 0.08, SEAT = CAR.sill;    // Tom: card just behind the bumper, seated on the trunk sill
export const OX = -1.5, OZ = 0.52;                                // Officer Reyes beside the car's left rear corner (0.36 m in front)
export const KNOCK = [-0.77, 1.3, 0.0];                            // left D-pillar / window frame, rear face
export const TIN_P = [TX + 0.06, 0.645, TZ + 0.13];                // tin on Tom's lap (in front of his card)
// fudge pieces: each cycle starts with a dip into the tin; bite 1 at s+10, bite 2 at s+36
const PIECES = [4, 66, 222, 276];
const BITES = [14, 40, 76, 102, 232, 258, 286, 470];
// ---- card-plane geometry (cards turn about y to face the camera) ----
const basis = (cam, cx, cz) => { const th = Math.atan2(cam.pos.x - cx, cam.pos.z - cz); return { r: V(Math.cos(th), 0, -Math.sin(th)), n: V(Math.sin(th), 0, Math.cos(th)), th }; };
/** world point -> hand target (metres from the card origin) on the card plane, as seen from the camera */
export function planeHand(cam, cx, cz, P) {
  const { r, n } = basis(cam, cx, cz), C = V(cx, 0, cz), c = cam.pos, Q = V(...P), d = Q.clone().sub(c);
  const t = n.dot(C.clone().sub(c)) / n.dot(d), H = c.clone().add(d.multiplyScalar(t));
  return [H.clone().sub(C).dot(r), H.y];
}
/** hand point (metres on the card) -> world point, pushed `depth` m toward the camera (negative = behind the card plane) */
export function handWorld(cam, cx, cz, dx, dy, depth = 0) { const { r, n } = basis(cam, cx, cz); return [cx + r.x * dx + n.x * depth, dy, cz + r.z * dx + n.z * depth]; }
const mixH = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
const mix3 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
/** fudge state at frame f: pieces left in the tin, prop in Tom's hand, dip amount 0..1 */
function fudgeAt(f) {
  let n = f < 219 ? 9 : 4, prop = null, dip = 0;
  for (const s of PIECES) { if ((s < 219) !== (f < 219)) continue; const L = f - s, end = s === 276 ? 477 - s : 43;
    if (L >= 3) n--; if (L >= 0 && L < 8) dip = Math.sin(Math.PI * L / 8);
    if (L >= 3 && L < 17) prop = 'fudge'; else if (L >= 17 && L < end) prop = 'fudgeh'; }
  return { n, prop, dip };
}
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'lot', actors: [], cInf: 0, focus: 4, kick: 0, flash: 0, tint: 0, cam: null, tin: null, book: null, slip: null };
  const put = (id, o, x, z, op, extra = {}) => st.actors.push({ id, o, view: 'front', x, y: 0, z, blob: 0.45, ...extra, op: { mode: 'stand', seed: id.length * 7 + 3, blink: blinkAt(f, id.length), facing: 0, look: 0, expr: 'smile', ...op } });
  const still = (p0, p1, l0, fov = 46) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p1, look: l0.clone(), fov }], f, 0);
  const fin = (k = 0.45) => (s.a === 0 ? 0 : f < s.a + 5 ? k * (1 - (f - s.a) / 5) : 0);
  const fz = fudgeAt(f);
  // ---- cameras ----
  const wide = () => still(V(0.75, 1.6, 4.95), V(0.74, 1.6, 4.78), V(0.7, 1.95, -6.0), 56);
  const two = () => still(V(-2.6, 2.05, 4.85), V(-2.56, 2.045, 4.72), V(-0.75, 1.12, 0.0), 54);
  if (s.id === 1) st.cam = wide();
  else if (s.id === 2) st.cam = still(V(2.9, 1.75, 3.9), V(2.85, 1.75, 3.7), V(1.6, 2.2, -6.0), 50);
  else if (s.id === 3) st.cam = still(V(0.6, 1.25, 3.05), V(0.59, 1.245, 2.92), V(-0.05, 1.02, 0.0), 44);
  else if (s.id === 4) st.cam = two();
  else if (s.id === 6) st.cam = two();
  else if (s.id === 61) st.cam = still(V(1.55, 1.0, 5.5), V(1.53, 1.0, 5.4), V(-1.05, 1.95, 0.0), 50);
  else if (s.id === 7) st.cam = two();
  else if (s.id === 8) st.cam = still(V(TX + 0.7, 1.35, 2.35), V(TX + 0.69, 1.35, 2.26), V(TX + 0.14, 1.3, 0.0), 42);
  else st.cam = still(V(-2.7, 2.1, 5.7), V(-2.67, 2.095, 5.57), V(-1.0, 1.15, 0.0), 54);
  const cam = st.cam;
  // ---- Tom ----
  const tinP = TIN_P.slice();
  const tinTop = [tinP[0], tinP[1] + 0.1, tinP[2]], tinIn = [tinP[0], tinP[1] + 0.045, tinP[2]];
  const restR = mixH(planeHand(cam, TX, TZ, tinTop), planeHand(cam, TX, TZ, tinIn), fz.dip);
  const holdL = planeHand(cam, TX, TZ, [tinP[0] - 0.125, tinP[1] + 0.05, tinP[2]]);
  let tinHeld = 'tom';
  const tomOp = { mode: 'sit', seat: SEAT, overHead: true, prop: fz.prop, expr: 'smile', facing: 0, look: 0.0 };
  const tomBite = (op) => { const k = biteK(f, BITES, 5, 5, 6); op.hands = [handAt(...holdL), biteHand(TOM, { ...tomOp, ...op }, k, restR, op.prop || 'fudge')]; if (k > 0.6) op.expr = 'grin'; else if (chewing(f, BITES)) op.expr = op.chew ?? 'grin'; return op; };
  const tom = (op) => put('tom', TOM, TX, TZ, { ...tomOp, ...op }, { blob: 0 });
  // ---- Officer Reyes ----
  const rest = [handAt(-0.2, 0.86), handAt(0.2, 0.86)];
  const reyes = (op, x = OX, z = OZ) => put('reyes', REYES, x, z, { expr: 'stern', facing: 0.3, look: 0.6, hands: rest, ...op });
  // book in her left hand (held out at her side, 3 cm behind her card plane so her hand and pen read in front)
  const BOOK_H = [-0.36, 0.9];
  const bookAt = (slipOn = true, H0 = BOOK_H) => { const c = handWorld(cam, OX, OZ, H0[0], H0[1] + 0.12, -0.03); st.book = { p: c, ry: basis(cam, OX, OZ).th, rz: 0.08, slip: slipOn }; };
  switch (s.id) {
    case 1: { // Tom is cutting, and the office gift exchange got him a tin of fudge. (wide lot, eating)
      tom(tomBite({ expr: 'smile', look: 0.1 }));
      st.focus = cam.pos.distanceTo(V(TX, 1.1, TZ)); st.cInf = 0.8; break;
    }
    case 2: { // H-E-B parking lot. Fifteen-minute spot. (storefront + sign; Tom chewing at the car)
      tom({ expr: chewing(f, [128]) ? 'grin' : 'smile', hands: [handAt(...holdL), handAt(...restR)], look: 0.2 });
      st.focus = cam.pos.distanceTo(V(-1.0, 1.6, -4.0)); st.cInf = 0.6; st.flash = fin(); break;
    }
    case 3: { // Minute forty: still eating fudge. (medium on Tom, real bites, tin half empty)
      tom(tomBite({ expr: 'smile', look: 0.05 }));
      st.focus = cam.pos.distanceTo(V(TX, 1.1, TZ)); st.cInf = 1.4; st.flash = fin(); break;
    }
    case 4: { // Tap, tap. Officer Reyes, parking enforcement. "Sir. Fifteen-minute spot." (two-shot; knock on the pillar)
      const kp = planeHand(cam, OX, OZ, KNOCK);
      const tap = (t) => { const L = f - t; return L >= -4 && L < 4 ? Math.max(0, 1 - Math.abs(L) / 4) : 0; };
      const kk = f < 330 ? 1 : 1 - smooth((f - 330) / 8);
      const knockH = [kp[0] - 0.06 * (1 - Math.min(1, tap(305) + tap(312))), kp[1]];   // hovers 6 cm off, knuckles land on the pillar at 305 and 312
      const point = 0;   // points back at the 15 MIN sign
      reyes({ expr: 'stern', facing: 0.35, look: 0.7, hands: [rest[0], handAt(...mixH(mixH([0.2, 0.86], knockH, kk), [0.55, 1.45], point))] });
      const startled = f >= 304 && f < 330;
      tom(tomBite({ expr: startled ? 'shock' : f > 400 ? 'nervous' : 'smile', chew: 'nervous', facing: f >= 306 ? -0.45 : 0, look: f >= 306 ? -0.9 : 0.1 }));
      st.kick = jolt(f, 305, 3) || jolt(f, 312, 3);
      st.focus = cam.pos.distanceTo(V(-0.6, 1.2, 0.3)); st.cInf = 1.2; st.flash = fin(); break;
    }
    case 6: case 61: { // She writes him a ticket... then shows him her phone. (+ phone overlay above them)
      const LH = s.id === 6 ? mixH([-0.16, 0.9], BOOK_H, smooth((f - 457) / 8)) : BOOK_H;   // book comes up from her belt at the start of the shot
      bookAt(true, LH);
      const page = handWorld(cam, OX, OZ, LH[0], LH[1] + 0.12, -0.03);
      const pg = planeHand(cam, OX, OZ, page);
      let h1 = [0.2, 0.86], prop = null, pAng = 0;
      if (f < 503) { const w = smooth((f - 463) / 6), t = clamp01((f - 469) / 32);
        const sc = [pg[0] + 0.045 * Math.sin(f * 0.95) - 0.01, pg[1] + 0.085 - 0.07 * t + 0.008 * Math.sin(f * 1.7)];
        h1 = mixH([0.2, 0.86], sc, w); prop = 'pen'; pAng = 0.5; }
      else if (f < 516) { const k = smooth((f - 503) / 6); h1 = mixH([pg[0], pg[1] + 0.05], [0.22, 0.93], k); prop = f < 510 ? 'pen' : 'phone'; pAng = 0.5 * (1 - k); }
      else { h1 = mixH([0.22, 0.93], [0.42, 0.9], smooth((f - 516) / 10)); prop = 'phone'; }
      reyes({ prop, propAng: pAng, expr: f > 600 && f < 790 ? 'smile' : 'stern', facing: 0.35, look: f < 503 ? -0.4 : 0.7, hands: [handAt(...LH), handAt(...h1)] });
      tom(tomBite({ expr: f > 700 ? 'grin' : f > 560 ? 'smile' : 'nervous', chew: 'nervous', facing: -0.4, look: -0.8 }));
      st.focus = cam.pos.distanceTo(V(-0.6, 1.2, 0.3)); st.flash = fin();
      st.cInf = 1.0 + 2 * smooth((f - 546) / 10) * (1 - smooth((f - 796) / 10)); break;
    }
    case 7: { // The ticket just says… (she tears the slip off and hands it over)
      const top = handWorld(cam, OX, OZ, BOOK_H[0], BOOK_H[1] + 0.12 + SLIP.h / 2 - 0.02, -0.02);
      const topH = planeHand(cam, OX, OZ, top);
      const E = [-0.6, 1.08, 0.36];                                           // exchange point (between the two card planes)
      const eO = planeHand(cam, OX, OZ, [E[0], E[1] + 0.14, E[2]]), eT = planeHand(cam, TX, TZ, [E[0] + 0.07, E[1] - 0.1, E[2]]);
      let h1, slipTop = null;
      if (f < 819) h1 = mixH([0.2, 0.86], topH, smooth((f - 813) / 6));
      else if (f < 823) h1 = [topH[0] + 0.03 * smooth((f - 819) / 4), topH[1] + 0.02 * smooth((f - 819) / 4)];   // tear (pulls up + right)
      else if (f < 838) h1 = mixH([topH[0] + 0.03, topH[1] + 0.02], eO, smooth((f - 823) / 15));
      else if (f < 846) h1 = eO; else h1 = mixH(eO, [0.2, 0.86], smooth((f - 846) / 8));
      if (f >= 819 && f < 846) slipTop = handWorld(cam, OX, OZ, h1[0], h1[1] - 0.005, 0.03);
      bookAt(f < 819);
      reyes({ expr: 'stern', facing: 0.35, look: 0.7, hands: [handAt(...BOOK_H), handAt(...h1)] });
      // Tom: right hand comes up to take it at 838–846, then holds it up in front of his chest
      const readH = [0.2, 0.86 + 0.18], rd = planeHand(cam, TX, TZ, handWorld(cam, TX, TZ, readH[0], readH[1], 0.05));
      let t1 = restR; if (f >= 830 && f < 846) t1 = mixH(restR, eT, smooth((f - 830) / 8)); else if (f >= 846) t1 = mixH(eT, rd, smooth((f - 846) / 9));
      if (f >= 846) { const hw = handWorld(cam, TX, TZ, t1[0], t1[1], 0.05); slipTop = [hw[0] - 0.06, hw[1] + SLIP.h - 0.02, hw[2]]; }
      if (slipTop) st.slip = { p: [slipTop[0], slipTop[1] - SLIP.h / 2, slipTop[2]], ry: basis(cam, f >= 846 ? TX : OX, f >= 846 ? TZ : OZ).th, rz: f >= 846 ? 0.04 : -0.1 };
      tom({ expr: f > 845 ? 'smile' : 'nervous', facing: -0.35, look: f > 846 ? 0.2 : -0.8, hands: [handAt(...holdL), handAt(...t1)] });
      st.focus = cam.pos.distanceTo(V(-0.6, 1.2, 0.3)); st.cInf = 1.2; st.flash = fin(); break;
    }
    case 8: { // …aisle twenty-five. Fine: zero dollars. (insert: the ticket in Tom's hand, hands + face in frame)
      const readH = [0.24, 1.08], hw = handWorld(cam, TX, TZ, readH[0], readH[1], 0.1);
      st.slip = { p: [hw[0] - 0.06, hw[1] + SLIP.h / 2 - 0.02, hw[2]], ry: basis(cam, TX, TZ).th, rz: 0.04 };
      tom({ expr: f > 870 ? 'grin' : 'smile', facing: 0, look: 0.2, hands: [handAt(...holdL), handAt(...planeHand(cam, TX, TZ, hw))] });
      st.focus = cam.pos.distanceTo(V(TX, 1.05, TZ + 0.05)); st.cInf = 1.5; st.flash = fin(); break;
    }
    case 9: { // Fudge: impounded. (she takes the tin, tucks it under her arm and walks off; Tom reads, then looks at the store)
      bookAt(false);
      const walk = clamp01((f - 968) / 52), ox = lerp(OX, OX - 0.6, walk), oz = OZ;
      const lap = TIN_P.slice(), tuckAt = (x) => handWorld(cam, x, oz, 0.3, 0.9, 0.05);
      let tinW = lap; if (f >= 952) { tinW = mix3(lap, tuckAt(ox), smooth((f - 952) / 14)); tinHeld = 'reyes'; }
      tinP[0] = tinW[0]; tinP[1] = tinW[1]; tinP[2] = tinW[2];
      const grip = planeHand(cam, ox, oz, [tinW[0] + 0.1, tinW[1] + 0.05, tinW[2]]);   // her hand on the tin's rim: reaches 938-948, closes, then carries it
      const h1 = f < 952 ? mixH([0.2, 0.86], grip, smooth((f - 938) / 10)) : grip;
      const walking = f >= 968 && walk < 1;
      st.actors.push({ id: 'reyes', o: REYES, view: 'front', x: ox, y: 0, z: oz, blob: 0.45, op: { mode: walking ? 'stroll' : 'stand', phase: f / 9, seed: 'reyes'.length * 7 + 3, blink: blinkAt(f, 5),
        expr: 'stern', facing: f >= 966 ? -0.6 : 0.35, look: f >= 966 ? -0.7 : 0.6, hands: [handAt(...BOOK_H), handAt(...h1)] } });
      const slipH = [0.2, 1.04], hw = handWorld(cam, TX, TZ, slipH[0], slipH[1], 0.05);
      st.slip = { p: [hw[0] - 0.06, hw[1] + SLIP.h / 2 - 0.02, hw[2]], ry: basis(cam, TX, TZ).th, rz: 0.04 };
      const lookStore = smooth((f - 992) / 8);
      tom({ expr: f > 992 ? 'grin' : f > 950 ? 'nervous' : 'smile', facing: lerp(-0.2, -0.75, lookStore), look: lerp(-0.4, -1, lookStore), headTilt: 6 * lookStore,
        hands: [f < 954 ? handAt(...holdL) : handAt(...mixH(holdL, [-0.22, 0.86], smooth((f - 954) / 8))), handAt(...planeHand(cam, TX, TZ, hw))] });
      st.focus = cam.pos.distanceTo(V(-0.7, 1.2, 0.3)); st.cInf = 1.0; st.flash = fin(); break;
    }
  }
  st.tin = { p: tinP, ry: 0, n: fz.n, held: tinHeld };
  return st;
}
