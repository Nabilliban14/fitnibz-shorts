// Garage Mac (Jan 1, bulking, Type B) — shot plan (30 fps, voice 31.48 s → N = 944). See PLAN.md.
// 1 woodshop wide: Kenji sands the half-built side table on the bench · 2 lunch at the bench: half a box of mac (fork bites from the bowl he
// holds; the blue box on the bench), numbers card · 3 he holds the box up: "1 SERVING" callout; nods at it, trusting · 4 phone: search
// "mac and cheese" → Filters → Macros → Goal Presets → Bulking → Sort by Calories → Goodles → Meets every filter (SoCo H-E-B) ·
// 5 same bowl, same fork, the pink PROTEIN MAC box on the bench · 6 ≈2× PROTEIN · 7 he sets the bowl on the new table: it wobbles; shrug.
import { smooth, V, camKeys, handAt, lerp, clamp01, chewing, biteK, biteHand, BITE, EAT_ANG } from './kit.js';
import { mouthAnchor } from './lib/toon.js';
import { BENCH, TBL, TTOP, BOXPOS, BXW, BXH, BH } from './world.js';
export const TOTAL = 944;
export const KENJI = { jacket: '#4a6fa5', collar: '#2f4f7a', pants: '#3b3f52', boots: '#6b4a2a', hat: 'hair', style: 'topknot', hair: '#1b1b22', skin: '#e8c19a',
  apron: '#c9a36a', smudge: '#e8d3a6', sglasses: '#bfe3f2', tie2: '#1b1b22' };
export const SHOTS = [
  { id: 1, a: 0, b: 136 }, { id: 2, a: 137, b: 316 }, { id: 3, a: 317, b: 421 }, { id: 4, a: 422, b: 724 },
  { id: 5, a: 725, b: 781 }, { id: 6, a: 782, b: 839 }, { id: 7, a: 840, b: 943 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
// ---- card-plane geometry (cards yaw toward the camera position) ----
const basis = (cam, cx, cz) => { const th = Math.atan2(cam.pos.x - cx, cam.pos.z - cz); return { r: V(Math.cos(th), 0, -Math.sin(th)), n: V(Math.sin(th), 0, Math.cos(th)), th }; };
export const handWorld = (cam, cx, cz, dx, dy, depth = 0) => { const { r, n } = basis(cam, cx, cz); return V(cx + r.x * dx + n.x * depth, dy, cz + r.z * dx + n.z * depth); };
export function cardPt(cam, cx, cz, P) { const { r, n } = basis(cam, cx, cz), C = V(cx, 0, cz), d = P.clone().sub(cam.pos), t = n.dot(C.clone().sub(cam.pos)) / n.dot(d);
  const X = cam.pos.clone().addScaledVector(d, t); return [r.dot(X.clone().sub(C)), X.y]; }
const H = (p) => handAt(p[0], p[1]);
const lerp2 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
const lerp3 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
const toM = (c) => [(c[0] - 300) * 0.00216, (975 - c[1]) * 0.00216];
export const KX = 0.08, KZ = -1.62;
const CUPH = [-0.14, 1.06];                       // left hand holding the bowl (card metres)
export const BITES2 = [160, 188, 248, 292], BITES5 = [748], BITES6 = [796];
const ALLB = [...BITES2, ...BITES5, ...BITES6];
const levelAt = (f) => 1 - 0.11 * ALLB.filter((b) => f >= b + 7).length;
const BENCHBOWL = [-0.08, BENCH.top, -0.93];     // the bowl set down on the bench (S3, S4)
const forkV = (o, op) => { const m = mouthAnchor(o, op), b0 = BITE.fork, c = Math.cos(EAT_ANG), s = Math.sin(EAT_ANG); return [(b0[0] * c - b0[1] * s) * m.u, (b0[0] * s + b0[1] * c) * m.u]; };
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'garage', actors: [], cInf: 0, focus: 3, flash: 0, tint: 0, cam: null, box: 'kraft', held: null, eat: null, sand: null, wobble: 0, tbowl: null };
  const still = (p0, l0, fov = 46, p1 = p0, l1 = l0) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p1, look: l1, fov }], f, 0);
  const kenji = (op) => st.actors.push({ id: 'kenji', o: KENJI, view: 'front', x: KX, y: 0, z: KZ, blob: 0.45, op: { mode: 'stand', seed: 14, expr: 'smile', facing: 0, ...op } });
  const onCard = (P) => cardPt(st.cam, KX, KZ, P instanceof Array ? V(...P) : P);
  const restL = () => onCard([KX - 0.3, BENCH.top + 0.02, BENCH.z0 + 0.04]), restR = () => onCard([KX + 0.28, BENCH.top + 0.02, BENCH.z0 + 0.04]);
  // eating with the held bowl (palmini fork pattern: dip into the bowl, computed bite at the mouth, chew)
  const eating = (bites, extra = {}) => {
    const eop = { mode: 'stand', seed: 14, prop: 'fork', propAng: EAT_ANG, overHead: true };
    const bw = handWorld(st.cam, KX, KZ, CUPH[0] + 0.035, CUPH[1] - 0.045, 0.1), lv = levelAt(f);
    st.eat = { p: [bw.x, bw.y, bw.z], ry: basis(st.cam, KX, KZ).th, level: lv };
    const surf = onCard(V(bw.x + 0.01, bw.y + 0.01 + 0.06 * lv, bw.z)), above = [surf[0], surf[1] + 0.05];
    const fv = forkV(KENJI, eop), tip2hand = (m) => { const c = handAt(m[0], m[1]); return toM([c[0] - fv[0], c[1] - fv[1]]); };
    const REST = tip2hand(above), DIP = tip2hand(surf);
    let hR, food = false;
    const bi = bites.findIndex((b) => f >= b - 10 && f < b), bj = bites.findIndex((b) => f >= b && f < b + 16);
    if (bi >= 0) { const b = bites[bi], kin = smooth((f - (b - 10)) / 4), kout = smooth((f - (b - 4)) / 4); hR = H(lerp2(lerp2(REST, DIP, kin), REST, kout)); food = f >= b - 6; }
    else { hR = biteHand(KENJI, eop, biteK(f, bites), REST, 'fork', EAT_ANG); if (bj >= 0) food = f < bites[bj] + 7; }
    const k = biteK(f, bites);
    { const hm = toM(hR); const w = handWorld(st.cam, KX, KZ, hm[0], hm[1] + 0.06, 0.02); st.forkW = [w.x, w.y, w.z]; }
    kenji({ ...eop, forkFood: food, forkFoodColor: '#f2b632', expr: k > 0.6 ? 'shock' : chewing(f, bites) ? 'smile' : 'grin', look: k > 0.2 ? 0 : -0.1, hands: [H(CUPH), hR], ...extra });
    return { REST, k };
  };
  switch (s.id) {
    case 1: { // Kenji is bulking, and he builds furniture in his garage every Saturday. (sanding the side table top)
      st.cam = still(V(-0.1, 1.45, 1.55), V(0.02, 1.18, -1.8), 50); // static: busy pegboard + lumber
      const ph = f * 0.21, sx = TBL.x - 0.02 + 0.085 * Math.sin(ph), sz = TBL.z + 0.02 * Math.cos(ph * 0.5);
      st.sand = [sx, TTOP, sz];
      const hR = onCard([sx + 0.01, TTOP + 0.05, sz]), hL = restL();   // right hand ON the block (sanding), left hand resting on the bench
      kenji({ expr: f > 70 ? 'grin' : 'smile', look: f > 60 && f < 100 ? 0 : 0.35, headTilt: f > 60 && f < 100 ? 0 : -4, hands: [H(hL), H(hR)] });
      st.focus = st.cam.pos.distanceTo(V(KX, 1.3, KZ)); st.cInf = 0.9; break;
    }
    case 2: { // Lunch is half a box of Kraft mac and cheese. Two hundred fifty calories, nine grams of protein.
      st.cam = still(V(-0.07, 1.42, 1.0), V(-0.09, 1.3, -1.6), 46, V(-0.07, 1.42, 0.92));
      eating(BITES2);
      st.focus = st.cam.pos.distanceTo(V(KX, 1.35, KZ)); st.cInf = 1.4; break;
    }
    case 3: { // The box says that's one serving. He believed the box. (holds it up beside him, then a trusting nod)
      st.cam = still(V(-0.08, 1.42, 1.05), V(-0.1, 1.32, -1.6), 46, V(-0.08, 1.42, 0.97));
      st.eat = { p: BENCHBOWL, ry: 0, level: levelAt(f) }; st.box = null;
      const up = handWorld(st.cam, KX, KZ, -0.3, 1.2, 0.16);
      const k = smooth((f - 323) / 12);
      const p = lerp3(BOXPOS, [up.x, up.y, up.z], k);
      st.held = { p, ry: lerp(0.18, basis(st.cam, KX, KZ).th, k) };
      const grip = onCard([p[0] + BXW / 2 + 0.005, p[1] + BXH * 0.45, p[2]]), gripL = onCard([p[0] - BXW / 2 - 0.022, p[1] + BXH * 0.45, p[2]]);
      const reach = f < 323 ? lerp2(restL(), gripL, smooth((f - 317) / 6)) : gripL;
      const nod = f >= 384 && f < 414 ? 6 * Math.max(0, Math.sin((f - 384) / 15 * Math.PI * 2)) : 0;
      kenji({ expr: f > 382 ? 'grin' : 'smile', look: f > 334 && f < 384 ? -0.45 : 0.0, headTilt: f > 334 && f < 384 ? 4 : 0, nod, hands: [H(reach), H(restR())] });
      void grip;
      st.focus = st.cam.pos.distanceTo(V(KX, 1.35, KZ)); st.cInf = 1.4; break;
    }
    case 4: { // So he opens Fitnibz … sixteen grams of protein a serving. (phone)
      st.cam = still(V(-0.26, 1.4, 1.24), V(-0.26, 1.3, -1.8), 46);
      st.eat = { p: BENCHBOWL, ry: 0, level: levelAt(f) };
      kenji({ prop: 'phone', overHead: true, expr: f > 640 ? 'grin' : f > 560 ? 'smile' : 'neutral', look: 0.05, hands: [H([-0.1, 0.94]), H([0.1, 0.98])] });
      st.focus = st.cam.pos.distanceTo(V(KX, 1.3, KZ)); st.cInf = f < 438 ? 1.4 : 1.4 + 9 * smooth((f - 438) / 12) * (1 - smooth((f - 708) / 10)); break;
    }
    case 5: { // Same bowl. Same fork. (the pink PROTEIN MAC box on the bench; a bite)
      st.cam = still(V(-0.14, 1.38, 0.95), V(-0.16, 1.22, -1.6), 46, V(-0.14, 1.38, 0.9));
      st.box = 'good'; eating(BITES5);
      st.focus = st.cam.pos.distanceTo(V(KX, 1.3, KZ)); st.cInf = 1.4; break;
    }
    case 6: { // Almost double the protein.
      st.cam = still(V(-0.08, 1.42, 0.95), V(-0.1, 1.32, -1.6), 46, V(-0.08, 1.42, 0.85));
      st.box = 'good'; eating(BITES6);
      st.focus = st.cam.pos.distanceTo(V(KX, 1.35, KZ)); st.cInf = 1.4; break;
    }
    case 7: { // The table he's building still wobbles. That one's on him. (sets the bowl down on the side table; it rocks; shrug)
      st.cam = still(V(0.12, 1.45, 1.6), V(0.08, 1.2, -1.4), 48);
      st.box = 'good';
      const TB = [TBL.x - 0.04, TTOP, TBL.z + 0.02];  // bowl spot on the table top
      const bw0 = handWorld(st.cam, KX, KZ, CUPH[0] + 0.035, CUPH[1] - 0.045, 0.1);
      // carry (left hand) from the held spot across to the table: 842–860; release; hand back 862–872
      const kc = smooth((f - 842) / 18);
      const lv = levelAt(f);
      let hL;
      const PEAK = [lerp(bw0.x, TB[0], 0.5), Math.max(bw0.y, TB[1]) + 0.03, lerp(bw0.z, TB[2], 0.5)];
      if (f < 861) { const p = kc < 0.5 ? lerp3([bw0.x, bw0.y, bw0.z], PEAK, smooth(kc * 2)) : lerp3(PEAK, TB, smooth(kc * 2 - 1));
        st.eat = { p, ry: lerp(basis(st.cam, KX, KZ).th, 0, kc), level: lv };
        hL = onCard([p[0] - 0.088, p[1] + 0.035, p[2]]); }
      else { st.tbowl = lv; const rel = smooth((f - 862) / 10); hL = lerp2(onCard([TB[0] - 0.088, TB[1] + 0.035, TB[2]]), restL(), rel); }
      // wobble: rocks when the bowl lands (861) and again on "wobbles" (886), decaying
      const rock = (f0, A) => (f >= f0 ? A * Math.exp(-(f - f0) / 14) * Math.sin((f - f0) / 3.2) : 0);
      st.wobble = Math.max(0, rock(861, 0.07) + rock(884, 0.13));
      const shrug = smooth((f - 910) / 8);
      const hR = lerp2([0.24, 0.95], [0.4, 1.22], shrug), hL2 = f >= 900 ? lerp2(hL, [-0.34, 1.16], shrug) : hL;
      kenji({ expr: f > 922 ? 'smile' : f > 880 ? 'nervous' : 'smile', look: f < 905 ? 0.55 : 0.0, headTilt: f > 880 && f < 905 ? -5 : f >= 910 ? 6 * shrug : 0, hands: [H(hL2), H(hR)] });
      st.focus = st.cam.pos.distanceTo(V(KX + 0.2, 1.3, KZ)); st.cInf = 1.0; break;
    }
  }
  return st;
}
