// Night Guard Ramen (Jan 1, bulking, Type B) — shot plan (30 fps, voice 29.47 s → N = 884). See PLAN.md.
// 1 gallery at night: Wes strolls toward camera, flashlight beam sweeping the fruit paintings · 2 10:00 PM at the security podium:
// kettle pours into the ramen cup · 3 eats (fork dips + computed bites), card 290 CAL · 7g PROTEIN · 4 12:00 AM: stares at the
// fruit-bowl painting, growl, the painting glows · 5 phone (same spot) · 6 same kettle → new immi bowl, slurp · 7 ×4 PROTEIN ·
// 8 strolls past the painting, keeps walking, one quick look back on "Mostly".
import { smooth, V, camKeys, handAt, lerp, chewing, biteK, biteHand, BITE, EAT_ANG } from './kit.js';
import { mouthAnchor } from './lib/toon.js';
import { POD, KET0, HANDLE, SPOUT, kettlePose, kpt, PAINT, ARTZ, CUPS } from './world.js';
export const TOTAL = 884;
export const WES = { jacket: '#22325a', collar: '#1f2d4f', pants: '#262b3a', boots: '#15171c', hat: 'peaked', cap: '#1c2846', hair: '#9a9a9e', skin: '#d9a07a',
  moustache: '#b9b9bd', badge: '#8fb3e0', gbelt: '#16181e', holster: true, gloves: '#d9a07a' };
export const SHOTS = [
  { id: 1, a: 0, b: 112 }, { id: 2, a: 113, b: 198 }, { id: 3, a: 199, b: 296 }, { id: 4, a: 297, b: 400 },
  { id: 5, a: 401, b: 686 }, { id: 6, a: 687, b: 752 }, { id: 7, a: 753, b: 804 }, { id: 8, a: 805, b: 883 },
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
export const WX = 3.0, WZ = -1.42;                 // Wes behind the podium (back edge z -1.15)
export const CUP0 = [2.98, POD.top, -0.95];        // cup on the podium
export const GX = -0.12, GZ = -2.2;                // Wes at the fruit-bowl painting (S4/S5)
const forkV = (o, op) => { const m = mouthAnchor(o, op), b0 = BITE.noodfork, c = Math.cos(EAT_ANG), s = Math.sin(EAT_ANG); return [(b0[0] * c - b0[1] * s) * m.u, (b0[0] * s + b0[1] * c) * m.u]; };
const CUPH = [-0.13, 1.08];                         // left hand holding the cup (card metres)
export const BITES3 = [216, 242, 268], BITES6 = [733], BITES7 = [762, 790];
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'gallery', actors: [], cInf: 0, focus: 3, flash: 0, tint: 0, cam: null, clock: [10, 0], kettle: null, cup: null, glow: 0, beam: null };
  const still = (p0, l0, fov = 46, p1 = p0, l1 = l0) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p1, look: l1, fov }], f, 0);
  const wes = (x, z, op, extra = {}) => st.actors.push({ id: 'wes', o: WES, view: 'front', x, y: 0, z, blob: 0.45, ...extra, op: { mode: 'stand', seed: 9, expr: 'neutral', facing: 0, ...op } });
  const onCard = (P, cx = WX, cz = WZ) => cardPt(st.cam, cx, cz, P instanceof Array ? V(...P) : P);
  const podRest = (dx) => onCard([WX + dx, POD.top + 0.02, POD.z0 + 0.06]);
  const deskCam = (close = false) => close ? still(V(WX - 0.02, 1.5, 1.15), V(WX - 0.02, 1.27, -1.6), 46, V(WX - 0.02, 1.49, 1.05)) : still(V(WX - 0.05, 1.5, 1.55), V(WX - 0.05, 1.25, -1.6), 46, V(WX - 0.05, 1.49, 1.45));
  // eating with the cup in the left hand: fork dips into the cup (10 frames before each bite), then a computed bite at the mouth
  const eat = (bites, kind, liftF, level0, eop) => {
    const box = handWorld(st.cam, WX, WZ, CUPH[0] + 0.03, CUPH[1] - 0.035, 0.1);
    const lift = smooth((f - liftF) / 8), cupP = [lerp(CUP0[0], box.x, lift), lerp(CUP0[1], box.y, lift), lerp(CUP0[2], box.z, lift)];
    const eaten = bites.filter((b) => f >= b + 7).length, level = Math.max(0.25, level0 - 0.18 * eaten);
    st.cup = { kind, p: cupP, level, filled: 1 };
    const hold = lift < 1 ? onCard([cupP[0] + 0.05, cupP[1] + 0.04, cupP[2]]) : CUPH;
    const ud = CUPS[kind].userData, surf = onCard(V(box.x - 0.005, box.y + ud.h * (0.25 + 0.55 * level), box.z)), above = [surf[0], surf[1] + 0.06];
    const fv = forkV(WES, eop), tip2hand = (m) => { const c = handAt(m[0], m[1]); return toM([c[0] - fv[0], c[1] - fv[1]]); };
    const REST = tip2hand(above), DIP = tip2hand(surf);
    let hR, food = false; // card units
    const bi = bites.findIndex((b) => f >= b - 10 && f < b), bj = bites.findIndex((b) => f >= b && f < b + 16);
    if (lift < 1) hR = H(podRest(0.3));
    else if (bi >= 0) { const b = bites[bi], kin = smooth((f - (b - 10)) / 4), kout = smooth((f - (b - 4)) / 4); hR = H(lerp2(lerp2(REST, DIP, kin), REST, kout)); food = f >= b - 6; }
    else { hR = biteHand(WES, eop, biteK(f, bites), REST, 'noodfork', EAT_ANG); if (bj >= 0) food = f < bites[bj] + 7; }
    return { hands: [H(hold), hR], food, k: biteK(f, bites), chew: chewing(f, bites) };
  };
  // pouring: right hand on the kettle handle; left hand steadies the cup on the podium
  const pour = (t, kind) => { const tc = Math.max(0.0001, Math.min(0.9999, t)), kp = kettlePose(tc, CUP0[0]); st.kettle = { t: tc, cupX: CUP0[0] }; st.cup = { kind, p: CUP0, level: 1, filled: smooth((t - 0.3) / 0.5) };
    const reach = smooth((t + 0.2) / 0.2) * (1 - smooth((t - 1) / 0.2)), hR = lerp2(podRest(0.32), onCard(kpt(kp, HANDLE)), reach);
    return { hands: [H(onCard([CUP0[0] - 0.065, CUP0[1] + 0.05, CUP0[2]])), H(hR)], kp }; };
  // flashlight beam: from the lens toward a spot on the back wall
  const beam = (x, z, hand, ang) => { const lens = [hand[0] + 0.082 * Math.sin(ang), hand[1] + 0.082 * Math.cos(ang)]; st.beam = { from: handWorld(st.cam, x, z, lens[0], lens[1], 0.06), to: V(x + 0.1, 0, z + 0.75) }; };
  switch (s.id) {
    case 1: { // Wes is bulking, and he guards a museum all night.  (strolls toward camera, beam sweeping the paintings)
      st.cam = still(V(-0.1, 1.55, 2.9), V(-0.25, 1.35, -2.6), 50);
      const z = lerp(-2.1, -1.35, f / 112), sweep = smooth(f / 100);
      const hand = [0.2, 1.22];
      wes(0.18, z, { mode: 'stroll', phase: f / 24, prop: 'flashl', propAng: -0.5, expr: 'neutral', look: -0.3 + 0.5 * sweep, facing: -0.15, hands: [H([-0.2, 0.92]), H(hand)] });
      beam(0.18, z, hand, -0.5);
      st.focus = st.cam.pos.distanceTo(V(0.18, 1.5, z)); st.cInf = 0.8; break;
    }
    case 2: { // Ten P.M. is dinner: one ramen cup.  (kettle pours)
      st.cam = deskCam(); st.clock = [10, 0];
      const t = (f - 128) / 60, P = pour(t, 'old');
      wes(WX, WZ, { expr: f > 150 ? 'smile' : 'neutral', look: 0.1, facing: 0.05, overHead: true, hands: P.hands });
      st.focus = st.cam.pos.distanceTo(V(WX, 1.3, WZ)); st.cInf = 1.2; break;
    }
    case 3: { // Two hundred ninety calories, seven grams of protein.  (eats)
      st.cam = deskCam(); st.clock = [10, 5];
      const eop = { mode: 'stand', seed: 9, prop: 'noodfork', propAng: EAT_ANG, overHead: true };
      const E = eat(BITES3, 'old', 199, 1, eop);
      wes(WX, WZ, { ...eop, forkFood: E.food, forkFoodColor: '#f2c14e', expr: E.k > 0.6 ? 'shock' : E.chew ? 'smile' : 'grin', look: E.k > 0.2 ? 0 : -0.1, hands: E.hands });
      st.focus = st.cam.pos.distanceTo(V(WX, 1.4, WZ)); st.cInf = 1.4; break;
    }
    case 4: { // By midnight, he's so hungry the fruit paintings look good.
      st.cam = still(V(-0.45, 1.5, 1.2), V(-0.55, 1.42, -2.8), 46, V(-0.45, 1.5, 1.0)); st.clock = [12, 0];
      const lean = smooth((f - 362) / 14);
      st.glow = smooth((f - 366) / 10);
      wes(GX, GZ, { expr: f > 370 ? 'shock' : f > 335 ? 'nervous' : 'neutral', look: -0.65, facing: -0.45, headTilt: -6 * lean, hands: [H([-0.18, 0.95]), H([0.15, 1.0])] }, { rz: 0.07 * lean, x: GX - 0.04 * lean });
      st.focus = st.cam.pos.distanceTo(V(GX, 1.5, GZ)); st.cInf = 1.2; break;
    }
    case 5: { // So he opens Fitnibz ... twenty-eight grams of protein.
      st.cam = camKeys([{ f: s.a, pos: V(-0.45, 1.5, 0.9), look: V(-0.45, 1.45, -2.8), fov: 46 }, { f: s.b, pos: V(-0.45, 1.5, 0.9), look: V(-0.45, 1.45, -2.8), fov: 46 }], f, 0.00016); // slow creep: no frozen phone stretch st.clock = [12, 2]; st.glow = 1 - smooth((f - 401) / 30);
      wes(GX, GZ, { prop: 'phone', overHead: true, expr: f > 600 ? 'grin' : f > 520 ? 'smile' : 'nervous', look: 0.05, facing: -0.05, hands: [H([-0.1, 0.94]), H([0.1, 0.98])] });
      st.focus = st.cam.pos.distanceTo(V(GX, 1.5, GZ)); st.cInf = f < 413 ? 1.2 : 1.2 + 8 * smooth((f - 413) / 12) * (1 - smooth((f - 664) / 10)); break;
    }
    case 6: { // Same kettle. Same slurp.  (new bowl: pour, lift, slurp)
      st.cam = deskCam(); st.clock = [10, 0];
      if (f < 721) { const t = (f - 689) / 32, P = pour(t, 'immi'); wes(WX, WZ, { expr: 'smile', look: 0.1, overHead: true, hands: P.hands }); }
      else { const eop = { mode: 'stand', seed: 9, prop: 'noodfork', propAng: EAT_ANG, overHead: true };
        const E = eat(BITES6, 'immi', 721, 1, eop);
        wes(WX, WZ, { ...eop, forkFood: E.food, forkFoodColor: '#d99a4e', expr: E.k > 0.6 ? 'shock' : E.chew ? 'smile' : 'grin', look: E.k > 0.2 ? 0 : -0.1, hands: E.hands }); }
      st.focus = st.cam.pos.distanceTo(V(WX, 1.3, WZ)); st.cInf = 1.2; break;
    }
    case 7: { // Four times the protein.
      st.cam = deskCam(true); st.clock = [10, 10];
      const eop = { mode: 'stand', seed: 9, prop: 'noodfork', propAng: EAT_ANG, overHead: true };
      const E = eat([...BITES6, ...BITES7], 'immi', 700, 1, eop);
      wes(WX, WZ, { ...eop, forkFood: E.food, forkFoodColor: '#d99a4e', expr: E.k > 0.6 ? 'shock' : E.chew ? 'smile' : 'grin', look: E.k > 0.2 ? 0 : -0.1, hands: E.hands });
      st.focus = st.cam.pos.distanceTo(V(WX, 1.4, WZ)); st.cInf = 1.6; break;
    }
    case 8: { // The fruit paintings are safe now. Mostly.  (strolls past, one look back)
      st.cam = still(V(-0.3, 1.55, 2.4), V(-0.38, 1.4, -2.8), 48); st.clock = [12, 30];
      const z = lerp(-2.15, -1.0, (f - 805) / 78), back = f >= 860 && f < 878 ? smooth((f - 860) / 4) * (1 - smooth((f - 874) / 4)) : 0;
      const hand = [0.2, 1.1];
      wes(0.05, z, { mode: 'stroll', phase: (f - 805) / 24, prop: 'flashl', propAng: -0.3, lit: false, expr: back > 0.5 ? 'nervous' : 'smile', look: lerp(0.1, -0.85, back), facing: lerp(0, -0.6, back), hands: [H([-0.2, 0.92]), H(hand)] });
      st.focus = st.cam.pos.distanceTo(V(0.05, 1.5, z)); st.cInf = 0.8; break;
    }
  }
  return st;
}
