// Pudding Cups (Dec 31, cutting) — shot plan (30 fps, N = 1023). NEW set: daycare playroom. See work/PLAN.md.
// Paula (new: 40s daycare owner, auburn topknot, mustard cardigan over a teal top, lanyard) and five small kids (scale 0.55)
// on 11-inch chairs at a low table. Snack time = pudding cups (100 cal · 1 g protein); the kids leave them half eaten; Paula
// finishes every single cup (computed spoon bites from the held cup); "They're tiny. They don't count."; 5 × ½ = 2½ cups;
// phone: search pudding → Goal Presets → Cutting → Sort by Protein → Winky Protein Pudding (90 cal · 10 g) → Meets every filter;
// her own Winky cup (one 3D look), full till pickup; last: Paula on an 11-inch chair, knees high — "Fitnibz can't fix that."
import { smooth, V, camKeys, handAt, lerp, clamp01, chewing, biteHand, biteK, EAT_ANG, BITE, jolt } from './kit.js';
import { mouthAnchor } from './lib/toon.js';
import { SEAT, KIDX, KZ, TAB, PCH, CUP, WCUP } from './world.js';
export const TOTAL = 1023;
export const PAULA = { jacket: '#d9a32c', pants: '#3b3f52', boots: '#7a4a2f', hat: 'hair', style: 'topknot', hair: '#a0452a', tie2: '#2a9d8f', skin: '#e8b48f', collar: '#2a9d8f', lanyard: '#e8483f' };
export const KS = 0.55;
const KIDS = [
  { jacket: '#e8483f', pants: '#4f8fd6', boots: '#ffffff', hat: 'hair', style: 'pigtails', hair: '#2a1a12', tie2: '#f2c14e', skin: '#8a5a3c', collar: '#ffffff' },
  { jacket: '#56a85e', pants: '#2f3448', boots: '#e8483f', hat: 'hair', style: 'afro', hair: '#1d1410', skin: '#6b4228', collar: '#f4f1ea' },
  { jacket: '#f2c14e', pants: '#5b616b', boots: '#4f8fd6', hat: 'hair', style: 'bob', hair: '#c9772f', skin: '#f0c8a0', collar: '#ffffff' },
  { jacket: '#4f8fd6', pants: '#2b2e36', boots: '#f2c14e', hat: 'hair', style: 'spiky', hair: '#3a2216', skin: '#c98e66', collar: '#ffffff' },
  { jacket: '#f06ea9', pants: '#3b4256', boots: '#ffffff', hat: 'hair', style: 'spacebuns', hair: '#5a3424', tie2: '#8a4fd6', skin: '#e0b088', collar: '#ffffff' },
];
export const SHOTS = [
  { id: 1, a: 0, b: 85 }, { id: 2, a: 86, b: 216 }, { id: 3, a: 217, b: 277 }, { id: 41, a: 278, b: 317 }, { id: 42, a: 318, b: 362 },
  { id: 5, a: 363, b: 424 }, { id: 6, a: 425, b: 506 }, { id: 7, a: 507, b: 781 }, { id: 8, a: 782, b: 893 }, { id: 9, a: 894, b: 1022 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
// ---- card-plane geometry (cards yaw toward the camera) ----
const basis = (cam, cx, cz) => { const th = Math.atan2(cam.pos.x - cx, cam.pos.z - cz); return { r: V(Math.cos(th), 0, -Math.sin(th)), n: V(Math.sin(th), 0, Math.cos(th)), th }; };
const handWorld = (cam, cx, cz, dx, dy, depth = 0) => { const { r, n } = basis(cam, cx, cz); return V(cx + r.x * dx + n.x * depth, dy, cz + r.z * dx + n.z * depth); };
/** where a world point appears on the card plane seen from the camera: [dx, dy] metres */
export function cardPt(cam, cx, cz, P) { const { r, n } = basis(cam, cx, cz), C = V(cx, 0, cz), d = P.clone().sub(cam.pos), t = n.dot(C.clone().sub(cam.pos)) / n.dot(d);
  const X = cam.pos.clone().addScaledVector(d, t); return [r.dot(X.clone().sub(C)), X.y]; }
const rotY = (v, ry) => [v[0] * Math.cos(ry) + v[2] * Math.sin(ry), v[1], -v[0] * Math.sin(ry) + v[2] * Math.cos(ry)];
const objPt = (pose, l) => { const q = rotY(l, pose.ry || 0); return V(pose.p[0] + q[0], pose.p[1] + q[1], pose.p[2] + q[2]); };
const H = (p) => handAt(p[0], p[1]);
const lerp2 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
const toM = (h) => [(h[0] - 300) * 0.00216, (975 - h[1]) * 0.00216];
/** hand (design units) that puts the spoon bowl on a design-unit point */
function tipHand(o, op, tip, prop = 'spoon', ang = EAT_ANG) { const m = mouthAnchor(o, op), b0 = BITE[prop], b = [b0[0] * Math.cos(ang) - b0[1] * Math.sin(ang), b0[0] * Math.sin(ang) + b0[1] * Math.cos(ang)];
  return [tip[0] - b[0] * m.u, tip[1] - b[1] * m.u]; }
// ---- positions ----
const PX1 = 1.22, PZ1 = -1.75;         // Paula standing just past the table's right end (all standing shots)
const PXB = PX1, PZB = PZ1;
const CUPZ = -2.02;                      // kid cups on the table, in front of each kid
const cupAt = (i, level) => ({ p: [KIDX[i] + 0.06, TAB.top, CUPZ], ry: 0, level });
/** the empties, lined up in a row on the table's right end (shots 42-8, one layout throughout) */
const ROW = (i) => ({ p: [0.5 + i * 0.1, TAB.top, -1.76], ry: 0, level: 0 });
const spoonAt = (i) => [KIDX[i] + 0.15, TAB.top, CUPZ + 0.02, 0.5];
// kid bite starts (shot 2), per kid
const KB = [[24, 62, 96, 150], [36, 74, 110, 170], [14, 50, 124, 186], [44, 80, 138, 200], [104, 160]];
const cupLevelKid = (i, f) => 1 - 0.07 * KB[i].filter((b) => f >= b + 6).length;
// Paula's spoon bites
const B41 = [288, 304], B42 = [328, 344], B8 = [800, 832];
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'room', actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, cups: [], winky: null, spoons: [], clock: [2, 45] };
  const still = (p0, l0, fov = 46, p1 = p0, l1 = l0) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p1, look: l1, fov }], f, 0);
  const fin = () => 0; // hard cuts (review Dec 31: the white cut-flash read as a dissolve with ghosted characters)
  const paula = (x, z, op) => st.actors.push({ id: 'paula', o: PAULA, view: 'front', x, y: 0, z, blob: 0.45, op: { mode: 'stand', seed: 21, expr: 'smile', facing: 0, ...op } });
  const kidSit = (i, op) => st.actors.push({ id: 'kid' + i, o: KIDS[i], view: 'front', x: KIDX[i], y: 0, z: KZ, scale: KS, blob: 0, op: { mode: 'sit', seat: SEAT / KS, seed: 40 + i * 7, expr: 'smile', facing: 0, ...op } });
  const kidStand = (i, x, z, op) => st.actors.push({ id: 'kid' + i, o: KIDS[i], view: 'front', x, y: 0, z, scale: KS, blob: 0.35, op: { mode: 'stand', seed: 40 + i * 7, expr: 'grin', facing: 0, ...op } });
  const kh = (dx, dy) => handAt(dx / KS, dy / KS);
  /** a kid eating from its cup on the table (spoon dips 8 frames before each bite) */
  const kidEat = (i, B, extra = {}) => {
    const c = st.cups[i], top = cardPt(st.cam, KIDX[i], KZ, objPt(c, [0, CUP.h * (0.25 + 0.6 * c.level), 0]));
    const base = { mode: 'sit', seat: SEAT / KS, seed: 40 + i * 7, prop: 'spoon', propAng: EAT_ANG, overHead: true };
    const nb = B.find((b) => f >= b - 8 && f < b), dip = nb ? 0.02 * Math.sin(Math.PI * clamp01((f - nb + 8) / 8)) : 0;
    const rest = toM(tipHand(KIDS[i], base, handAt((top[0]) / KS, (top[1] - dip) / KS)));
    const k = biteK(f, B), food = B.some((b) => f >= b - 4 && f < b + 8);
    kidSit(i, { ...base, forkFood: food, expr: k > 0.6 ? 'shock' : chewing(f, B) ? 'smile' : 'grin', look: k > 0.2 ? 0 : 0.1, ...extra,
      hands: [kh(-0.12, TAB.top + 0.01), biteHand(KIDS[i], base, k, rest, 'spoon', EAT_ANG)] });
  };
  /** Paula holding a cup in her screen-left hand and eating from it with the spoon in her other hand */
  const POP = { mode: 'stand', seed: 21, prop: 'spoon', propAng: EAT_ANG, overHead: true };
  const paulaEat = (x, z, cupKey, C, B, holdH, extra = {}) => {
    const pose = { p: [0, 0, 0], ry: basis(st.cam, x, z).th };
    const w = handWorld(st.cam, x, z, holdH[0], holdH[1], 0.07); pose.p = [w.x, w.y - C.h * 0.3, w.z];
    const cupS = cupKey === 'winky' ? st.winky = { ...st.winky, ...pose } : Object.assign(st.cups[cupKey], pose);
    const top = cardPt(st.cam, x, z, objPt(cupS, [0, C.h * (0.2 + 0.65 * (cupS.level ?? 1)), 0]));
    const nb = B.find((b) => f >= b - 8 && f < b), dip = nb ? 0.025 * Math.sin(Math.PI * clamp01((f - nb + 8) / 8)) : 0;
    const rest = toM(tipHand(PAULA, POP, handAt(top[0], top[1] - dip)));
    const k = biteK(f, B), food = B.some((b) => f >= b - 4 && f < b + 8);
    paula(x, z, { ...POP, forkFood: food, expr: k > 0.6 ? 'shock' : chewing(f, B) ? 'smile' : 'grin', look: k > 0.2 ? 0 : -0.15, ...extra,
      hands: [H(holdH), biteHand(PAULA, POP, k, rest, 'spoon', EAT_ANG)] });
  };
  const levelAfter = (L0, B, per) => Math.max(0, L0 - per * B.filter((b) => f >= b + 6).length);
  const WIDE = () => still(V(0.32, 1.45, 3.2), V(0.3, 0.88, -1.6), 52, V(0.32, 1.44, 3.06));
  switch (s.id) {
    case 1: { // Paula is cutting, and she runs a daycare. (wide: kids at the low table with pudding cups; Paula watches)
      st.cam = WIDE();
      for (let i = 0; i < 4; i++) st.cups[i] = cupAt(i, cupLevelKid(i, f), 1);
      for (let i = 0; i < 4; i++) kidEat(i, KB[i]);
      kidSit(4, { look: 0.5, expr: 'grin', facing: 0.2, hands: [kh(-0.12, TAB.top + 0.01), kh(0.12, TAB.top + 0.01)] });
      st.cups[4] = cupAt(4, 1);
      paula(PX1, PZ1, { expr: f > 56 ? 'grin' : 'smile', look: -0.45, facing: -0.15, hands: [H([-0.2, 0.92]), H([0.2, 0.92])] });
      st.focus = st.cam.pos.distanceTo(V(0.3, 0.8, -2.0)); st.cInf = 1.2; break;
    }
    case 2: { // Snack time is pudding cups. A hundred calories, one gram of protein. (kids eating, real spoon bites)
      st.cam = still(V(0.0, 1.1, 2.2), V(0.0, 0.8, -2.2), 46, V(0.0, 1.1, 2.1));
      for (let i = 0; i < 5; i++) st.cups[i] = cupAt(i, cupLevelKid(i, f), 1);
      for (let i = 0; i < 5; i++) kidEat(i, KB[i]);
      st.focus = st.cam.pos.distanceTo(V(0.4, 0.75, -2.1)); st.cInf = 1.4; st.flash = fin(); break;
    }
    case 3: { // The kids never finish theirs. (kids off playing on the rug; five half cups + spoons left; Paula looks at them)
      st.cam = still(V(0.25, 1.22, 4.0), V(0.22, 0.92, -1.6), 54, V(0.25, 1.21, 3.86));
      for (let i = 0; i < 5; i++) { st.cups[i] = cupAt(i, 0.5, 1); st.spoons[i] = spoonAt(i); }
      kidStand(0, -0.88, -1.0, { look: 0.3, facing: 0.2, hands: [kh(-0.14, 0.42), kh(0.14, 0.42)] });
      kidStand(1, -0.33, -1.38, { look: -0.4, facing: -0.2, hands: [kh(-0.13, 0.35), kh(0.13, 0.35)] });
      kidStand(2, -0.52, -0.78, { look: -0.5, expr: 'grin', facing: -0.3, hands: [kh(-0.2, 0.62 + 0.06 * Math.sin(f / 3)), kh(0.2, 0.62 - 0.06 * Math.sin(f / 3))] });
      kidStand(3, -0.14, -1.0, { look: 0.4, facing: 0.3, hands: [kh(-0.13, 0.4), kh(0.13, 0.4)] });
      kidStand(4, 0.18, -0.72, { look: -0.3, expr: 'smile', facing: -0.2, hands: [kh(-0.13, 0.4), kh(0.13, 0.4)] });
      paula(PX1, PZ1, { expr: f > 240 ? 'nervous' : 'smile', look: -0.55, facing: -0.25, hands: [H([-0.2, 0.92]), H([0.2, 0.92])] });
      st.focus = st.cam.pos.distanceTo(V(0.4, 0.6, -1.2)); st.cInf = 1.2; st.flash = fin(); break;
    }
    case 41: case 42: { // So Paula does. Every single cup. (behind the table, eating from a kid's cup; jump cut; empties stack up)
      st.cam = still(V(1.05, 1.42, 0.9), V(1.05, 1.3, -2.0), 46);
      const B = s.id === 41 ? B41 : B42, held = s.id === 41 ? 0 : 4;
      for (let i = 0; i < 5; i++) {
        if (i === held) continue;
        if (s.id === 41) { st.cups[i] = cupAt(i, 0.5, 1); st.spoons[i] = spoonAt(i); }
        else st.cups[i] = ROW(i); // empties lined up
      }
      if (s.id === 41) for (const i of [0]) st.spoons[i] = null;
      st.cups[held] = { level: levelAfter(0.5, B, 0.25) };
      paulaEat(PXB, PZB, held, CUP, B, [-0.1, 1.0], { look: biteK(f, B) > 0.2 ? 0 : -0.1 });
      st.focus = st.cam.pos.distanceTo(V(0.2, 1.1, -2.2)); st.cInf = 1.3; st.flash = fin(0.08); break;
    }
    case 5: { // "They're tiny. They don't count." (holds the empty cup up between finger and thumb, shrugs)
      st.cam = still(V(1.12, 1.5, 0.75), V(1.12, 1.32, -2.0), 44, V(1.12, 1.5, 0.65));
      for (let i = 0; i < 4; i++) st.cups[i] = ROW(i);
      const up = smooth((f - 366) / 8), shrug = smooth((f - 394) / 8);
      const hold = lerp2([-0.1, 1.0], [-0.24, 1.42], up), pose = { ry: basis(st.cam, PXB, PZB).th }, w = handWorld(st.cam, PXB, PZB, hold[0], hold[1], 0.07);
      st.cups[4] = { p: [w.x, w.y - CUP.h * 0.3, w.z], ry: pose.ry, level: 0 };
      paula(PXB, PZB, { prop: 'spoon', propAng: -0.3, overHead: true, forkFood: false, expr: f > 392 ? 'grin' : 'smile', look: f < 392 ? -0.4 : 0.05, headTilt: 7 * shrug, facing: 0.05,
        hands: [H(hold), H(lerp2([0.16, 0.9], [0.27, 1.0], shrug))] });
      st.focus = st.cam.pos.distanceTo(V(0.2, 1.4, -2.2)); st.cInf = 1.4; st.flash = fin(); break;
    }
    case 6: { // Five half cups is two and a half cups. (five empties in a row in front of her; math overlay)
      st.cam = still(V(1.12, 1.36, 1.1), V(1.1, 1.36, -2.0), 46, V(1.12, 1.35, 1.0));
      for (let i = 0; i < 5; i++) st.cups[i] = ROW(i);
      const shock = f > 466;
      paula(PXB, PZB, { prop: 'spoon', propAng: -0.2, overHead: true, forkFood: false, expr: shock ? 'shock' : 'smile', look: shock ? 0 : -0.1, still: f > 466 && f < 476,
        hands: [H([-0.2, shock ? 1.12 : 0.92]), H([0.2, 0.92])] });
      st.kick = jolt(f, 467, 6);
      st.focus = st.cam.pos.distanceTo(V(0.2, 1.0, -2.1)); st.cInf = 1.3; st.flash = fin(); break;
    }
    case 7: { // So she opens Fitnibz ... ten grams of protein. (phone on the left, Paula on the right)
      st.cam = still(V(0.9, 1.42, 1.2), V(0.86, 1.2, -2.0), 46);
      for (let i = 0; i < 5; i++) st.cups[i] = ROW(i);
      paula(PXB, PZB, { prop: 'phone', grip: true, overHead: true, expr: f > 700 ? 'grin' : 'smile', look: -0.05, facing: -0.05, hands: [H([-0.18, 0.92]), H([0.1, 1.08])] });
      st.focus = st.cam.pos.distanceTo(V(0.2, 1.2, -2.2)); st.cInf = f < 516 ? 1.3 : lerp(1.3, 9, smooth((f - 516) / 12)) - (f > 768 ? lerp(0, 7.7, smooth((f - 768) / 10)) : 0); st.flash = fin(); break;
    }
    case 8: { // Now she has one cup of her own, and she's full till pickup. (Winky cup, two real bites, content)
      st.cam = still(V(1.05, 1.42, 0.9), V(1.05, 1.3, -2.0), 46);
      for (let i = 0; i < 5; i++) st.cups[i] = ROW(i);
      st.winky = { level: levelAfter(1, B8, 0.22) };
      paulaEat(PXB, PZB, 'winky', WCUP, B8, [-0.1, 1.0], f > 856 ? { expr: 'relief', look: 0.05 } : {});
      st.focus = st.cam.pos.distanceTo(V(0.2, 1.1, -2.2)); st.cInf = 1.3; st.flash = fin(); break;
    }
    case 9: { // The chair is still eleven inches tall. Fitnibz can't fix that. (Paula on the tiny chair, knees high; tries to get up)
      st.cam = still(V(1.36, 1.02, 1.5), V(1.31, 0.5, -1.8), 50, V(1.36, 1.01, 1.42));
      st.clock = [4, 50];
      for (let i = 4; i < 5; i++) kidSit(i, { look: i === 4 ? 0.6 : 0.3, expr: 'smile', facing: i === 4 ? 0.3 : 0.1, hands: [kh(-0.12, TAB.top + 0.01), kh(0.12, TAB.top + 0.01)] });
      const rise = smooth((f - 990) / 8) * (1 - smooth((f - 1001) / 6));
      const seat = SEAT + 0.12 * rise;
      // (later in the day: the table has been cleared, two kids already picked up)
      paula(PCH.x, PCH.front + 0.02, { mode: 'sit', seat, kneesUp: true, expr: f > 1004 ? 'nervous' : f > 975 ? 'smile' : 'grin', look: f < 940 ? -0.4 : 0.05, facing: -0.05, still: rise > 0.01,
        hands: [H([-0.14, seat + 0.27]), H([0.14, seat + 0.27])] });
      st.kick = jolt(f, 1006, 6);
      st.focus = st.cam.pos.distanceTo(V(0.9, 0.6, -1.9)); st.cInf = 1.2; st.flash = fin(); break;
    }
  }

  return st;
}
