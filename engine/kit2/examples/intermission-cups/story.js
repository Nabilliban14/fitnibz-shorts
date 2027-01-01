// Fuel for Act Two (Jan 2, cutting, Type B) — shot plan (30 fps, voice 29.96 s → N = 899). See PLAN.md.
// 1 backstage wide: Harper on headset at the calling desk, cue light · 2 INTERMISSION lights up; she takes cups from the king-size pack and
// eats them; numbers card · 3 "fuel for act two": a toast with a cup · 4 "act two is forty minutes": the clock, the last cup ·
// 5 phone: search "peanut butter cups" → Goal Presets → Cutting → Sort by Protein → Quest PB Cups → Meets every filter (Far West H-E-B) ·
// 6 the protein PB cup box on the desk, a cup, half the calories · 7 act two drags on stage; she checks her watch, shrugs.
import { smooth, V, camKeys, handAt, lerp, clamp01, chewing, biteK, biteHand } from './kit.js';
import { DESK, PACK, QBOX } from './world.js';
export const TOTAL = 899;
export const HARPER = { jacket: '#24252d', collar: '#24252d', pants: '#1c1d24', boots: '#15151a', hat: 'pony', hair: '#a8452a', skin: '#f1c9a5', headset: '#2b2e36' };
export const ACTOR = { jacket: '#7a2a4a', pants: '#2a1630', boots: '#3b2a24', hat: 'tophat', hatCol: '#1b1b22', skin: '#c98d64', sash: '#e9b949', moustache: '#3b2a24', build: 'stout' };
export const SHOTS = [
  { id: 1, a: 0, b: 146 }, { id: 2, a: 147, b: 303 }, { id: 3, a: 304, b: 372 }, { id: 4, a: 373, b: 425 },
  { id: 5, a: 426, b: 713 }, { id: 6, a: 714, b: 800 }, { id: 7, a: 801, b: 898 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
// ---- card-plane geometry (cards yaw toward the camera position) ----
const basis = (cam, cx, cz) => { const th = Math.atan2(cam.pos.x - cx, cam.pos.z - cz); return { r: V(Math.cos(th), 0, -Math.sin(th)), n: V(Math.sin(th), 0, Math.cos(th)), th }; };
export const handWorld = (cam, cx, cz, dx, dy, depth = 0) => { const { r, n } = basis(cam, cx, cz); return V(cx + r.x * dx + n.x * depth, dy, cz + r.z * dx + n.z * depth); };
export function cardPt(cam, cx, cz, P) { const { r, n } = basis(cam, cx, cz), C = V(cx, 0, cz), d = P.clone().sub(cam.pos), t = n.dot(C.clone().sub(cam.pos)) / n.dot(d);
  const X = cam.pos.clone().addScaledVector(d, t); return [r.dot(X.clone().sub(C)), X.y]; }
const H = (p) => handAt(p[0], p[1]);
const lerp2 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
export const KX = -0.1, KZ = -1.5;
// cups: [pick frame, bite1, bite2]; pack cups PCUPS[i] sit at PACK + x (world.js), taken in order
const PX = [-0.11, -0.037, 0.037, 0.11];
export const CUPS = [[160, 188, 214], [246, 262, 278], [300, 348, 0, 373], [382, 402, 0]];   // [pick, bite1, bite2, gone]   // cup 3: toast then one bite (the rest off-shot); cup 4: one bite on "forty minutes"
export const QCUP = [722, 748, 0];
const inShotBites = (s) => CUPS.flatMap((c) => c.slice(1)).filter((b) => b && b >= s.a && b <= s.b);
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'back', actors: [], cInf: 0, focus: 3, flash: 0, cam: null, inter: 0, clock: 52, cue: false, pack: true, cupsTaken: 0, qbox: false, qTaken: 0 };
  const still = (p0, l0, fov = 46, p1 = p0, l1 = l0) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p1, look: l1, fov }], f, 0);
  const harper = (op) => st.actors.push({ id: 'harper', o: HARPER, view: 'front', x: KX, y: 0, z: KZ, blob: 0.45, op: { mode: 'stand', seed: 21, expr: 'smile', facing: 0, ...op } });
  const onCard = (P) => cardPt(st.cam, KX, KZ, P instanceof Array ? V(...P) : P);
  const restL = () => onCard([KX - 0.24, DESK.top + 0.02, DESK.z1 - 0.06]);      // left hand resting on the binder edge
  st.clock = f < 147 ? 52 + f / 146 : f < 426 ? 100 : f < 801 ? 102 : 142 + (f - 801) / 98 * 2;   // one timeline: 7:52 act one · 8:40 intermission · 8:42 after the phone · 9:22 deep in act two
  st.inter = f >= 147 && f < 714 ? 1 : 0;
  // eat cups from the pack: reach to the cup, lift it, computed bites at the mouth, chew
  const REST = [0.2, 1.16];
  const eatCup = (list, fromBox = false) => {
    let hand = REST, prop = null, food = 0;
    for (let i = 0; i < list.length; i++) { const [p, b1, b2] = list[i];
      const src = fromBox ? [QBOX.position.x + (i ? 0.045 : -0.045), DESK.top + 0.03, QBOX.position.z + 0.035] : [PACK.position.x + PX[i], DESK.top + 0.03, PACK.position.z];
      if (f >= p - 12 && f < p) { hand = lerp2(REST, onCard(src), smooth((f - (p - 12)) / 10)); }
      else if (f >= p && f < p + 12) { hand = lerp2(onCard(src), REST, smooth((f - p) / 12)); prop = fromBox ? 'qcup' : 'pbcup'; }
      if (f >= p) food = i + 1;
      const end = list[i][3] ?? (b2 ? b2 + 9 : 99999);
      if (f >= p && f < end) { prop = (b1 && f >= b1 + 8) ? (fromBox ? 'qcuph' : 'pbcuph') : (fromBox ? 'qcup' : 'pbcup'); }
    }
    if (fromBox) st.qTaken = food; else st.cupsTaken = food;
    return { hand, prop };
  };
  const bites = inShotBites(s), QB = [QCUP[1]];
  const eatOp = (list, bl, fromBox) => { const e = eatCup(list, fromBox), op = { mode: 'stand', seed: 21, prop: e.prop, overHead: true };
    const k = biteK(f, bl); const hR = e.prop && k > 0 ? biteHand(HARPER, op, k, REST, e.prop, 0) : H(e.hand);
    return { ...op, hands: [H(restL()), hR], expr: k > 0.6 && e.prop ? 'shock' : chewing(f, bl) ? 'smile' : 'grin' }; };
  switch (s.id) {
    case 1: { // Harper is cutting, and she stage-manages the Saturday show at her community theater.
      st.cam = still(V(-0.5, 1.5, 2.5), V(-0.1, 1.35, -1.8), 50, V(-0.42, 1.5, 2.3));
      st.cue = f > 60 && f < 110;
      const talk = f > 40 && f < 120; // fingers at the headset mic while she calls a cue; left hand on the binder
      const hR = lerp2(REST, [0.16, 1.62], smooth((f - 34) / 10) * (1 - smooth((f - 120) / 10)));
      harper({ expr: talk ? 'grin' : 'smile', look: talk ? 0.2 : 0.05, hands: [H(restL()), H(hR)] });
      st.focus = st.cam.pos.distanceTo(V(KX, 1.4, KZ)); st.cInf = 0.9; break;
    }
    case 2: { // Every intermission, a king-size Reese's. Four hundred calories, eight grams of protein.
      st.cam = still(V(-0.05, 1.45, 1.55), V(0.0, 1.32, -1.6), 46, V(-0.05, 1.45, 1.42));
      st.flash = f >= 147 && f < 153 ? 0.25 * (1 - (f - 147) / 6) : 0;
      harper({ ...eatOp(CUPS, bites, false), look: f < 160 ? -0.35 : 0 });
      st.focus = st.cam.pos.distanceTo(V(KX, 1.4, KZ)); st.cInf = 1.2; break;
    }
    case 3: { // She calls it fuel for act two. (a toast with the third cup)
      st.cam = still(V(0.08, 1.48, 1.4), V(0.0, 1.38, -1.6), 46, V(0.08, 1.48, 1.28));
      const e = eatCup(CUPS), k = biteK(f, [348]), op = { mode: 'stand', seed: 21, prop: e.prop, overHead: true };
      const TOAST = [0.3, 1.66], up = smooth((f - 310) / 10) * (1 - smooth((f - 336) / 10));
      const base = lerp2(REST, TOAST, up), hR = k > 0 ? biteHand(HARPER, op, k, REST, e.prop, 0) : H(base);
      harper({ ...op, hands: [H(restL()), hR], expr: k > 0.6 ? 'shock' : chewing(f, [348]) ? 'smile' : 'grin', headTilt: up * 6 });
      st.focus = st.cam.pos.distanceTo(V(KX, 1.45, KZ)); st.cInf = 1.3; break;
    }
    case 4: { // Act two is forty minutes. (the clock; the last cup)
      st.cam = still(V(-0.2, 1.55, 1.7), V(-0.25, 1.62, -2.0), 48, V(-0.2, 1.55, 1.6));
      const op = eatOp(CUPS, [402], false);
      harper({ ...op, look: f < 392 ? 0.4 : 0, headTilt: f < 392 ? -8 : 0 });
      st.focus = st.cam.pos.distanceTo(V(KX, 1.5, KZ)); st.cInf = 1.0; break;
    }
    case 5: { // So she opens Fitnibz … eleven grams of protein. (phone)
      st.cupsTaken = 4; st.pack = false;   // the empty wrapper is gone
      st.cam = still(V(-0.22, 1.5, 1.9), V(-0.22, 1.78, -1.8), 46);
      harper({ prop: 'phone', overHead: true, expr: f > 640 ? 'grin' : 'smile', look: 0.05, hands: [H([-0.1, 1.08]), H([0.1, 1.12])] });
      st.focus = st.cam.pos.distanceTo(V(KX, 1.4, KZ)); st.cInf = f < 440 ? 1.2 : 1.2 + 9 * smooth((f - 440) / 12) * (1 - smooth((f - 700) / 10)); break;
    }
    case 6: { // Still peanut butter cups. Half the calories. (the protein PB cup box; a cup)
      st.pack = false; st.qbox = true;
      st.cam = still(V(-0.05, 1.45, 1.55), V(0.0, 1.32, -1.6), 46, V(-0.05, 1.45, 1.42));
      harper({ ...eatOp([QCUP], QB, true) });
      st.focus = st.cam.pos.distanceTo(V(KX, 1.4, KZ)); st.cInf = 1.2; break;
    }
    case 7: { // Act two is still too long. That one's on the playwright. (wide: actor on the lit stage; watch check; shrug)
      st.pack = false; st.qbox = true; st.qTaken = 1;
      st.cam = still(V(0.5, 1.5, 2.9), V(0.5, 1.2, -1.6), 50, V(0.5, 1.5, 2.75));
      const w = smooth((f - 806) / 8) * (1 - smooth((f - 858) / 8));            // left wrist up to her face
      const shrug = smooth((f - 866) / 8);
      const hL = lerp2(lerp2(restL(), [-0.06, 1.46], w), [-0.36, 1.2], shrug), hR = lerp2(REST, [0.36, 1.2], shrug);
      harper({ overHead: true, expr: f > 870 ? 'smile' : f > 820 ? 'nervous' : 'neutral', look: w > 0.5 ? -0.3 : f > 866 ? 0 : 0.5, headTilt: w > 0.5 ? 8 : 6 * shrug, hands: [H(hL), H(hR)] });
      // the actor mid-monologue, one arm raised, slow gestures
      const g = Math.sin(f / 14);
      st.actors.push({ id: 'actor', o: ACTOR, view: 'front', x: 1.12, y: 0, z: -1.95, blob: 0.4, op: { mode: 'stand', seed: 5, expr: 'grin', look: -0.2, hands: [H([-0.3, 1.0]), H([0.34 + 0.04 * g, 1.6 + 0.08 * g])] } });
      st.focus = st.cam.pos.distanceTo(V(KX, 1.4, KZ)); st.cInf = 0.6; break;
    }
  }
  return st;
}
