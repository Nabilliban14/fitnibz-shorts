// Grandpa's Secret Is Ice Cream (Dec 29, bone-health) — shot plan (30 fps).
// Lily (new: ~9, small card, pigtails, yellow sweater) interviews Grandpa Gus (new: 80s, silver swoop, glasses, brown cardigan) at
// the kitchen table for her school report on strong bones. His secret: ice cream, every night (bowl + spoon, real bites).
// Lily checks Fitnibz: Health → Bones, Tags → Attributes → Calcium → Enlightened Frozen Yogurt → Find where to buy (Kyle H-E-B plus!).
// Monday: she hands her report to her teacher, who holds up the cover: "Grandpa's Secret Is Still Ice Cream. Kind Of."
// Tail: Gus happily eating the Enlightened pint.
import { smooth, V, camKeys, handAt, lerp, clamp01, biteK, biteHand, chewing, EAT_ANG, BITE, jolt } from './kit.js';
import { mouthAnchor } from './lib/toon.js';
import { CX, DESK } from './world.js';
export const TOTAL = 904;
export const GUS = { jacket: '#8a5a3a', pants: '#3b3f52', boots: '#3b2a24', hat: 'hair', style: 'swoop', hair: '#e4e6ee', skin: '#e0ad86', glasses: true, buttons: true, collar: '#f4f1ea' };
export const LILY = { jacket: '#f2c14e', pants: '#4f8fd6', boots: '#f06ea9', hat: 'hair', style: 'pigtails', hair: '#5a3220', tie2: '#e8483f', skin: '#c98e66', collar: '#ffffff' };
export const TEACH = { jacket: '#2a9d8f', pants: '#3b3f52', boots: '#7a4a2f', hat: 'hair', style: 'curly', hair: '#2a1a12', skin: '#8a5a3c', collar: '#fff6dc' };
export const KS = 0.7, SEAT = 0.51;
export const SHOTS = [
  { id: 1, a: 0, b: 160 }, { id: 2, a: 161, b: 218 }, { id: 3, a: 219, b: 287 }, { id: 4, a: 288, b: 711 },
  { id: 5, a: 712, b: 779, set: 'classroom' }, { id: 6, a: 780, b: 871, set: 'classroom' }, { id: 7, a: 872, b: 903 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const GX = 0.55, GZ = -0.62, LX = 1.12, LZ = -0.05;
export const BOWLP = [0.66, 0.775, -0.3];
// classroom (world): teacher behind the desk, Lily at the desk's left corner
export const TX = CX + 0.75, TZ = -1.55, LCX = CX - 0.12, LCZ = -0.62;
const basis = (cam, cx, cz) => { const th = Math.atan2(cam.pos.x - cx, cam.pos.z - cz); return { r: V(Math.cos(th), 0, -Math.sin(th)), n: V(Math.sin(th), 0, Math.cos(th)), th }; };
/** world point of a card-relative point: dx metres to screen-right, dy up, depth toward the camera */
export function handWorld(cam, cx, cz, dx, dy, depth = 0) { const { r, n } = basis(cam, cx, cz); return [cx + r.x * dx + n.x * depth, dy, cz + r.z * dx + n.z * depth]; }
/** where a world point appears on the card plane (seen from the camera): [dx screen-right, dy up] in metres */
export function onCard(cam, cx, cz, P) { const { r, n } = basis(cam, cx, cz), O = cam.pos, D = V(P[0] - O.x, P[1] - O.y, P[2] - O.z);
  const t = ((cx - O.x) * n.x + (cz - O.z) * n.z) / (D.x * n.x + D.z * n.z); const X = V(O.x + D.x * t, O.y + D.y * t, O.z + D.z * t);
  return [(X.x - cx) * r.x + (X.z - cz) * r.z, X.y]; }
/** card hand target (design units) for a world point, card scale s, flipped cards mirror x */
const handFor = (cam, cx, cz, P, s = 1, flip = false) => { const [dx, dy] = onCard(cam, cx, cz, P); return handAt((flip ? -dx : dx) / s, dy / s); };
/** hand (design units) that puts the prop's bite point (spoon bowl) on a design-unit point */
function tipHand(o, op, tip, prop = 'spoon', ang = EAT_ANG) { const m = mouthAnchor(o, op), b0 = BITE[prop], b = [b0[0] * Math.cos(ang) - b0[1] * Math.sin(ang), b0[0] * Math.sin(ang) + b0[1] * Math.cos(ang)];
  return [tip[0] - b[0] * m.u, tip[1] - b[1] * m.u]; }
const toM = (h) => [(h[0] - 300) * 0.00216, (975 - h[1]) * 0.00216];
// Gus's bites from the bowl (spoon rests in the bowl between bites; dips 8 frames before each)
export const BOWL_BITES = [34, 92, 132, 240];
export const PINT_BITES = [876];
const bitesBefore = (f, list) => list.filter((s) => f >= s + 6).length;
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: s.set || 'home', actors: [], cInf: 0, focus: 4, kick: 0, flash: 0, tint: 0, cam: null, food: [], bowl: null, pint: null, rep: null };
  const still = (p0, p1, l0, fov = 50, l1 = l0) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p1, look: l1, fov }], f, 0);
  const fin = (k = 0.35) => (s.a === 0 ? 0 : f < s.a + 4 ? k * (1 - (f - s.a) / 4) : 0);
  const push = (a) => { st.actors.push(a); return a; };
  const kh = (dx, dy) => handAt(dx / KS, dy / KS);
  const lily = (op, x = LX, z = LZ, flip = true) => push({ id: 'lily', o: LILY, view: 'front', flip, x, y: 0, z, scale: KS, blob: 0.4, op: { mode: 'stand', seed: 14, expr: 'smile', facing: 0.3, ...op } });
  const teach = (op) => push({ id: 'teach', o: TEACH, view: 'front', x: TX, y: 0, z: TZ, blob: 0.45, op: { mode: 'stand', seed: 27, expr: 'smile', facing: -0.2, ...op } });
  // Gus seated at the chair x 0.55 (card on the floor just in front of the seat), eating from the bowl with the spoon in his right hand
  const GOP = { mode: 'sit', seat: SEAT, seed: 31, prop: 'spoon', propAng: EAT_ANG, overHead: true };
  const gusBowl = (op = {}) => {
    const k = biteK(f, BOWL_BITES), tip = handFor(st.cam, GX, GZ, [BOWLP[0], BOWLP[1] + 0.085, BOWLP[2]]);
    const dip = BOWL_BITES.some((b) => f >= b - 8 && f < b) ? 0.03 * Math.sin(Math.PI * clamp01((f - BOWL_BITES.find((b) => f >= b - 8 && f < b) + 8) / 8)) : 0;
    const base = { ...GOP, facing: op.facing ?? 0.25 };
    const rest = toM(tipHand(GUS, base, [tip[0], tip[1] + dip / 0.00216]));
    const food = BOWL_BITES.some((b) => f >= b - 4 && f < b + 7);
    push({ id: 'gus', o: GUS, view: 'front', x: GX, y: 0, z: GZ, blob: 0.4, op: { ...base, forkFood: food, forkFoodColor: '#6b3e22', expr: chewing(f, BOWL_BITES) ? 'smile' : 'grin', look: 0.5, ...op,
      hands: [handAt(-0.2, 0.82), biteHand(GUS, base, k, rest, 'spoon', EAT_ANG)] } });
    st.bowl = { p: BOWLP, left: 1 - 0.13 * bitesBefore(f, BOWL_BITES) };
  };
  switch (s.id) {
    case 1: { // Lily is writing her school report on strong bones, so she's interviewing Grandpa Gus. (wide kitchen)
      st.cam = still(V(0.62, 1.28, 3.05), V(0.63, 1.27, 2.9), V(0.75, 1.12, -0.5), 50);
      const out = smooth((f - 104) / 12); // mic swings toward Grandpa as she starts the interview
      lily({ prop: 'tmic', propAng: 0.25 * out, expr: 'grin', look: 0.6, hands: [kh(-0.13, 0.48), kh(0.16 + 0.1 * out, 0.6 + 0.12 * out)] });
      gusBowl({ look: f > 108 ? 0.6 : 0.1, facing: f > 108 ? 0.3 : 0.15 });
      st.focus = st.cam.pos.distanceTo(V(0.8, 1.0, -0.3)); st.cInf = 1.2; break;
    }
    case 2: { // "Grandpa, what's your secret?" (closer two-shot, Lily speaks into the toy mic, then points it at him)
      st.cam = still(V(0.95, 1.22, 2.55), V(0.95, 1.21, 2.42), V(0.85, 0.98, -0.4), 50);
      const out = smooth((f - 206) / 8);
      lily({ prop: 'tmic', propAng: 0.25 * out, expr: f > 166 ? 'grin' : 'smile', look: 0.5, headTilt: -4, hands: [kh(-0.13, 0.48), kh(lerp(0.1, 0.26, out), lerp(0.62, 0.72, out))] });
      gusBowl({ look: 0.6, expr: 'smile' });
      st.focus = st.cam.pos.distanceTo(V(0.9, 0.95, -0.3)); st.cInf = 1.4; st.flash = fin(); break;
    }
    case 3: { // "Ice cream. Every night." (Gus raises the spoon after a bite, grinning)
      st.cam = still(V(0.55, 1.25, 2.6), V(0.56, 1.24, 2.47), V(0.82, 1.02, -0.5), 50);
      lily({ prop: 'tmic', propAng: 0.25, expr: f > 262 ? 'grin' : 'smile', look: 0.5, hands: [kh(-0.13, 0.48), kh(0.26, 0.72)] });
      gusBowl({ look: 0.3, facing: 0.2, expr: f > 250 && !chewing(f, BOWL_BITES) ? 'grin' : chewing(f, BOWL_BITES) ? 'smile' : 'grin', headTilt: 4 * smooth((f - 258) / 10) });
      st.focus = st.cam.pos.distanceTo(V(0.6, 1.1, -0.5)); st.cInf = 1.4; st.flash = fin(); break;
    }
    case 4: { // Lily checks Fitnibz (phone overlay on the right; Lily + Gus on the left of the frame)
      st.cam = still(V(0.9, 1.15, 2.6), V(0.92, 1.15, 2.5), V(1.6, 0.95, -0.4), 50);
      lily({ prop: 'phone', expr: f > 560 ? 'grin' : 'smile', look: f > 660 ? 0.6 : 0.0, facing: 0.1, hands: [kh(-0.13, 0.48), kh(0.06, 0.66)] });
      gusBowl({ look: f > 560 ? 0.5 : 0.35, facing: 0.25, expr: f > 590 ? 'grin' : chewing(f, BOWL_BITES) ? 'smile' : 'smile' });
      st.focus = st.cam.pos.distanceTo(V(0.9, 1.0, -0.3)); st.flash = fin(); st.cInf = 1.2 + 8 * smooth((f - 296) / 10) * (1 - smooth((f - 696) / 10)); break;
    }
    case 5: { // MONDAY: Lily hands in her report (classroom, wide)
      st.cam = still(V(CX + 0.22, 1.25, 2.35), V(CX + 0.22, 1.25, 2.24), V(CX + 0.24, 1.12, -0.9), 50);
      // report path: Lily's right hand (reaching right) → teacher's left hand over the desk corner at 754, teacher lifts it to read
      const hold = [0.17, 0.62], meet = [CX + 0.34, 0.98, DESK.z1 + 0.04];
      const lk = smooth((f - 738) / 14), tk = smooth((f - 744) / 10), has = f >= 754, back = smooth((f - 756) / 12), up = smooth((f - 760) / 14);
      const lw = handWorld(st.cam, LCX, LCZ, hold[0], hold[1], 0.06);
      const repL = [lerp(lw[0], meet[0], lk), lerp(lw[1], meet[1], lk), lerp(lw[2], meet[2], lk)];
      const tHold = handWorld(st.cam, TX, TZ, -0.32, 1.08, 0.12);
      const repT = [lerp(meet[0], tHold[0], up), lerp(meet[1], tHold[1], up), lerp(meet[2], tHold[2], up)];
      const rp = has ? repT : repL;
      st.rep = { p: [rp[0], rp[1] + 0.2, rp[2]], s: 1 };
      const lHand = has ? kh(lerp(meet ? onCard(st.cam, LCX, LCZ, meet)[0] : 0, 0.14, back), lerp(meet[1], 0.5, back)) : handFor(st.cam, LCX, LCZ, rp, KS);
      lily({ expr: f > 754 ? 'grin' : 'smile', look: 0.6, facing: 0.3, hands: [kh(-0.13, 0.48), lHand] }, LCX, LCZ, false);
      const tReach = handFor(st.cam, TX, TZ, has ? rp : meet);
      teach({ expr: f > 756 ? 'grin' : 'smile', look: f > 760 ? -0.1 : -0.5, hands: [f >= 744 ? (has ? handFor(st.cam, TX, TZ, rp) : [lerp(handAt(-0.16, 0.95)[0], tReach[0], tk), lerp(handAt(-0.16, 0.95)[1], tReach[1], tk)]) : handAt(-0.16, 0.95), handAt(0.16, 0.95)] });
      st.focus = st.cam.pos.distanceTo(V(CX + 0.3, 1.0, -0.9)); st.cInf = 1.2; st.flash = fin(); break;
    }
    case 6: { // Title: "Grandpa's Secret Is Still Ice Cream. Kind Of." (teacher holds the cover up, Lily beams)
      st.cam = still(V(TX - 0.12, 1.36, 0.95), V(TX - 0.12, 1.36, 0.82), V(TX - 0.12, 1.25, TZ), 50);
      const lift = smooth((f - 786) / 12);
      const h0 = handWorld(st.cam, TX, TZ, -0.32, 1.08, 0.12), h1 = handWorld(st.cam, TX, TZ, -0.39, 1.1, 0.32);
      const rp = [lerp(h0[0], h1[0], lift), lerp(h0[1], h1[1], lift), lerp(h0[2], h1[2], lift)], sc = 1;
      st.rep = { p: [rp[0], rp[1] + 0.2 * sc, rp[2]], s: sc };
      const hL = handFor(st.cam, TX, TZ, [rp[0] - 0.152 * sc, rp[1] + 0.12 * sc, rp[2]]), hR = handFor(st.cam, TX, TZ, [rp[0] + 0.152 * sc, rp[1] + 0.12 * sc, rp[2]]);
      teach({ expr: f > 836 ? 'grin' : 'smile', look: f > 846 ? 0.3 : -0.1, facing: 0, hands: [hL, hR] });
      st.focus = st.cam.pos.distanceTo(V(TX, 1.2, TZ)); st.cInf = 1.0; st.flash = fin(); break;
    }
    case 7: { // Kind of. (Gus at the kitchen table, happily eating the Enlightened pint)
      st.cam = still(V(0.52, 1.25, 2.3), V(0.53, 1.24, 2.15), V(0.56, 1.05, -0.6), 50);
      const base = { ...GOP, facing: 0.1 };
      const pw = handWorld(st.cam, GX, GZ, -0.12, 0.84, 0.3); // pint held over the table in his left hand
      st.pint = { p: pw, ry: 0, fill: 1 - 0.3 * clamp01((f - 882) / 4) };
      const tip = handFor(st.cam, GX, GZ, [pw[0], pw[1] + 0.105, pw[2]]);
      const dip = f >= 868 && f < 876 ? 0.025 * Math.sin(Math.PI * (f - 868) / 8) : 0;
      const rest = toM(tipHand(GUS, base, [tip[0], tip[1] + dip / 0.00216]));
      const k = biteK(f, PINT_BITES);
      const lh = handFor(st.cam, GX, GZ, [pw[0], pw[1] + 0.03, pw[2]]);
      push({ id: 'gus', o: GUS, view: 'front', x: GX, y: 0, z: GZ, blob: 0.4, op: { ...base, forkFood: f < 882, forkFoodColor: '#6b3e22', expr: chewing(f, PINT_BITES) ? 'smile' : 'grin', look: 0.1,
        hands: [lh, biteHand(GUS, base, k, rest, 'spoon', EAT_ANG)] } });
      st.focus = st.cam.pos.distanceTo(V(GX, 1.1, GZ)); st.cInf = 1.2; st.flash = fin(); st.kick = jolt(f, 881, 4); break;
    }
  }
  return st;
}
