// Twelve Chips Per Round (Dec 30, 10 PM, cutting) — shot plan (30 fps, N = 865). NEW set: late-night gaming corner.
// Felix (new: purple hoodie, swoop hair, green headset) games with a party-size nacho bag on the side table.
// 1 wide: gaming, CUTTING, PARTY SIZE · 2 medium: chip from the bag to the mouth, 1 SERVING card (150 cal · 2 g protein) ·
// 3 holds one chip, ≈12 CHIPS row · 4a/b/c jump cuts: ROUND 1/2/3 on the monitor, a chip each, bag level drops ·
// 5 phone: Goal Presets → Cutting, Sort by Protein → Legendary Protein Chips 150 cal · 20 g → Meets every filter ·
// 6 small protein-chip bag: one chip, crumples it, sets it on his lap · 7 wide: monitor YOU LOSE, Felix calm.
import { smooth, V, camKeys, handAt, lerp, clamp01, chewing, biteHand, EAT_ANG, jolt, blinkAt } from './kit.js';
import { SEAT, FX, FZ, BIG, BIG0, SM, MONC } from './world.js';
export const TOTAL = 865;
export const FELIX = { jacket: '#7a45c9', hoodie: true, pants: '#2f3448', boots: '#e8e4dc', hat: 'hair', style: 'swoop', hair: '#24170f', skin: '#c98e62', headset: '#3fbf6a', collar: '#5a2f9a' };
export const SHOTS = [
  { id: 1, a: 0, b: 150 }, { id: 2, a: 151, b: 268 }, { id: 3, a: 269, b: 333 }, { id: 41, a: 334, b: 358 }, { id: 42, a: 359, b: 383 }, { id: 43, a: 384, b: 408 },
  { id: 5, a: 409, b: 722 }, { id: 6, a: 723, b: 785 }, { id: 7, a: 786, b: 864 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
// ---- card-plane geometry (cards yaw toward the camera position) ----
const basis = (cam, cx, cz) => { const th = Math.atan2(cam.pos.x - cx, cam.pos.z - cz); return { r: V(Math.cos(th), 0, -Math.sin(th)), n: V(Math.sin(th), 0, Math.cos(th)), th }; };
export const handWorld = (cam, cx, cz, dx, dy, depth = 0) => { const { r, n } = basis(cam, cx, cz); return V(cx + r.x * dx + n.x * depth, dy, cz + r.z * dx + n.z * depth); };
export function cardPt(cam, cx, cz, P) { const { r, n } = basis(cam, cx, cz), C = V(cx, 0, cz), d = P.clone().sub(cam.pos), t = n.dot(C.clone().sub(cam.pos)) / n.dot(d);
  const X = cam.pos.clone().addScaledVector(d, t); return [r.dot(X.clone().sub(C)), X.y]; }
const rotY = (v, ry) => [v[0] * Math.cos(ry) + v[2] * Math.sin(ry), v[1], -v[0] * Math.sin(ry) + v[2] * Math.cos(ry)];
const objPt = (pose, l) => { const q = rotY(l, pose.ry || 0); return V(pose.p[0] + q[0], pose.p[1] + q[1], pose.p[2] + q[2]); };
function heldPose(cam, h, grip, depth = 0.1, extra = {}) { const { th } = basis(cam, FX, FZ), w = handWorld(cam, FX, FZ, h[0], h[1], depth), q = rotY(grip, th);
  return { p: [w.x - q[0], w.y - q[1], w.z - q[2]], ry: th, ...extra }; }
const H = (p) => handAt(p[0], p[1]);
const lerp2 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
// bag level by shot (one look, lower after each round; a jump cut always separates two levels)
const LEVEL = { 1: 1, 2: 0.97, 3: 0.95, 41: 0.75, 42: 0.5, 43: 0.25, 5: 0.22, 6: 0.22, 7: 0.22 };
// screen state
function screenAt(f, s) {
  const round = s.id === 42 ? 2 : [43, 5, 6, 7].includes(s.id) ? 3 : 1;
  if (s.id === 7 && f >= 792) return { mode: 'lose', round: 0, k: clamp01((f - 792) / 8), frozen: 792 };
  return { mode: 'play', round };
}
const REST_R = [0.16, 0.66], REST_L = [-0.16, 0.66];
const PADY = 0.8;
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'room', actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, big: { ...BIG0, level: LEVEL[s.id] ?? 0.22 }, small: null, pad: null, screen: screenAt(f, s) };
  const still = (p0, l0, fov = 46, p1 = p0, l1 = l0) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p1, look: l1, fov }], f, 0);
  const fin = (k = 0.12) => (s.a === 0 ? 0 : f < s.a + 4 ? k * (1 - (f - s.a) / 4) : 0);
  const felix = (op) => st.actors.push({ id: 'felix', o: FELIX, view: 'front', x: FX, y: 0, z: FZ, blob: 0, op: { mode: 'sit', seat: SEAT, seed: 11, expr: 'smile', facing: 0, ...op } });
  // pad held between both hands (hands at its ends, pad 9 cm toward the camera so the grips cover the hand dots' inner halves)
  const padHeld = (dy = PADY, tw = 0) => { const p = handWorld(st.cam, FX, FZ, 0, dy, 0.09); st.pad = { p: [p.x, p.y + tw, p.z], ry: basis(st.cam, FX, FZ).th, rx: 0.35 }; return [H([-0.1, dy + tw]), H([0.1, dy + tw])]; };
  const padLap = () => { const p = handWorld(st.cam, FX, FZ, -0.04, 0.6, 0.16); st.pad = { p: [p.x, p.y, p.z], ry: basis(st.cam, FX, FZ).th, rx: -1.15 }; return cardPt(st.cam, FX, FZ, V(p.x, p.y + 0.02, p.z)); };
  // one chip: dip into the bag (g-6..g), chip in hand from g, lifted to the mouth (g..g+6), held (g+6..g+9), eaten at g+9, hand back (g+9..g+15)
  const chip = (g, rest, bagTop, prop = 'dchip') => {
    const op = { mode: 'sit', seat: SEAT, prop, propAng: EAT_ANG };
    const bag = bagTop;
    if (f < g - 6) return { hand: H(rest), prop: null, k: 0 };
    if (f < g) return { hand: H(lerp2(rest, bag, smooth((f - g + 6) / 6))), prop: null, k: 0 };
    if (f < g + 9) { const k = smooth((f - g) / 6); return { hand: biteHand(FELIX, op, k, bag, prop, EAT_ANG), prop, k }; }
    const back = smooth((f - g - 9) / 6), m = biteHand(FELIX, op, 1, bag, prop, EAT_ANG), r = H(rest);
    return { hand: [lerp(m[0], r[0], back), lerp(m[1], r[1], back)], prop: null, k: 1 - back };
  };
  const bigTop = () => cardPt(st.cam, FX, FZ, objPt(st.big, [0, BIG.h * 0.92, 0.0]));
  const eatOp = (c, G0, lapHand) => ({ prop: c.prop, propAng: EAT_ANG, overHead: true, expr: c.k > 0.6 ? 'shock' : chewing(f, G0) ? 'smile' : 'grin',
    look: c.k > 0.2 ? 0 : 0.35, facing: 0.05, hands: [H(lapHand), c.hand] });
  const WIDE = () => still(V(-0.12, 1.42, 1.75), V(-0.14, 0.98, -2.2), 50, V(-0.12, 1.42, 1.62));
  switch (s.id) {
    case 1: { // Felix is cutting, and he games until midnight with a party-size bag of Doritos.
      st.cam = WIDE();
      const tw = 0.006 * Math.sin(f * 2 * Math.PI / 14);
      felix({ expr: f > 60 ? 'grin' : 'smile', look: -0.55, facing: -0.25, hands: padHeld(PADY, tw) });
      st.focus = st.cam.pos.distanceTo(V(-0.3, 1.0, -2.1)); st.cInf = 1.2; break;
    }
    case 2: { // One serving: 150 cal, 2 g protein.  (chip from the bag to his mouth, twice)
      st.cam = still(V(0.28, 1.26, 0.55), V(0.22, 0.92, -2.1), 46, V(0.28, 1.26, 0.45));
      const lap = padLap(), G0 = [178, 222], c = f < 205 ? chip(G0[0], REST_R, bigTop()) : chip(G0[1], REST_R, bigTop());
      felix(eatOp(c, G0, lap));
      st.focus = st.cam.pos.distanceTo(V(0.2, 0.95, -2.05)); st.cInf = 1.4; st.flash = fin(); break;
    }
    case 3: { // A serving is about twelve chips.  (holds one chip up and looks at it)
      st.cam = still(V(0.25, 1.28, 0.25), V(0.22, 1.18, -2.05), 46);
      // hand into the bag (269-277), chip up beside his face to look at it (277-305), then eaten (bite at 312, peak 318-321)
      const lap = padLap(), top = bigTop(), G0 = [312];
      let hand, prop = null, k = 0;
      if (f < 277) hand = H(lerp2(REST_R, top, smooth((f - 269) / 8)));
      else if (f < 312) { prop = 'dchip'; hand = H(lerp2(top, [0.22, 1.0], smooth((f - 277) / 10))); }
      else { const c = chip(G0[0], [0.22, 1.0], [0.22, 1.0]); hand = c.hand; prop = c.prop; k = c.k; }
      felix({ prop, propAng: f < 312 ? -0.3 : EAT_ANG, overHead: true, expr: k > 0.6 ? 'shock' : chewing(f, G0) ? 'smile' : f > 290 ? 'grin' : 'smile', look: f < 312 ? 0.45 : 0, facing: 0.1, headTilt: f < 312 ? 6 : 0, hands: [H(lap), hand] });
      st.focus = st.cam.pos.distanceTo(V(0.15, 0.95, -2.0)); st.cInf = 1.3; st.flash = fin(); break;
    }
    case 41: case 42: case 43: { // Felix eats twelve chips per round.  (jump cuts: ROUND 1/2/3, one chip each, bag lower each time)
      st.cam = still(V(-0.24, 1.36, 1.25), V(-0.26, 0.98, -2.2), 48);
      const lap = padLap(), g = s.a + 9, c = chip(g, REST_R, bigTop());
      felix({ ...eatOp(c, [g], lap), look: c.k > 0.2 ? 0 : -0.5, facing: c.k > 0.2 ? 0 : -0.15 });
      st.focus = st.cam.pos.distanceTo(V(-0.3, 1.0, -2.15)); st.cInf = 1.2; st.flash = fin(0.08); break;
    }
    case 5: { // So he opens Fitnibz ... Legendary Protein Chips, 150 cal, 20 g protein.
      st.cam = still(V(-0.3, 1.32, 1.05), V(-0.33, 1.3, -2.1), 46);
      const lap = padLap();
      felix({ prop: 'phone', grip: true, overHead: true, expr: f > 640 ? 'grin' : 'smile', look: 0.05, hands: [H(lap), H([0.13, 0.9])] });
      st.focus = st.cam.pos.distanceTo(V(0, 1.0, -2.0)); st.cInf = f < 418 ? 1.3 : lerp(1.3, 10, smooth((f - 418) / 12)) - (f > 712 ? lerp(0, 8.7, smooth((f - 712) / 10)) : 0); st.flash = fin(); break;
    }
    case 6: { // One bag, and he's done.  (small bag in his left hand; one chip; crumples it; rests it on his lap)
      st.cam = still(V(0.17, 1.22, 0.15), V(0.15, 0.98, -2.05), 46);
      const lapPad = padLap();
      const hL0 = [-0.16, 0.86], lower = smooth((f - 772) / 12), hL = lerp2(hL0, [-0.12, 0.66], lower);
      const crumple = smooth((f - 756) / 16);
      st.small = heldPose(st.cam, hL, [-SM.w / 2 + 0.01, SM.h * 0.35, 0], 0.1, { crumple });
      const top = cardPt(st.cam, FX, FZ, objPt(st.small, [0.01, SM.h * 0.9, 0]));
      const G0 = [742];
      let hR, prop = null, k = 0;
      if (f < 757) { const c = chip(G0[0], REST_R, top, 'chip1'); hR = c.hand; prop = c.prop; k = c.k; }
      else { const sq = smooth((f - 754) / 4) * (1 - smooth((f - 772) / 5)); hR = lerp2(REST_R, [top[0] + 0.04, top[1] - 0.04], sq); hR = H(hR); }
      felix({ prop, propAng: EAT_ANG, overHead: true, expr: k > 0.6 ? 'shock' : chewing(f, G0) ? 'smile' : f > 770 ? 'relief' : 'grin', look: k > 0.2 ? 0 : f > 756 && f < 772 ? -0.3 : 0.1, hands: [H(hL), hR] });
      st.focus = st.cam.pos.distanceTo(V(0, 0.95, -2.0)); st.cInf = 1.3; st.flash = fin(); break;
    }
    case 7: { // He still loses. He's just not hungry about it.
      st.cam = WIDE();
      const shrug = smooth((f - 826) / 8) * (1 - smooth((f - 846) / 10));
      st.small = (() => { const p = handWorld(st.cam, FX, FZ, -0.17, 0.62, 0.14); return { p: [p.x, p.y - 0.06, p.z], ry: basis(st.cam, FX, FZ).th, rx: -1.3, crumple: 1 }; })();
      felix({ expr: f < 800 ? 'grin' : 'smile', look: f < 826 ? -0.55 : 0.05, facing: f < 826 ? -0.25 : 0, headTilt: 8 * shrug, hands: padHeld(PADY + 0.05 * shrug) });
      st.focus = st.cam.pos.distanceTo(V(-0.3, 1.0, -2.1)); st.cInf = 1.2; st.flash = fin(); break;
    }
  }
  return st;
}
