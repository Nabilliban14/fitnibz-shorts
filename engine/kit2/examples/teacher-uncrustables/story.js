// Teacher Uncrustables (Jan 1, bulking, Type B) — shot plan (30 fps, voice 29.15 s → N = 875). See work/PLAN.md.
// 1 classroom lunch, wide: three second graders + Caleb at the end of their desk pod, all eating the same round crustless sandwich ·
// 2 "Same lunch, too": Caleb and Mia hold theirs up side by side · 3 the numbers; Caleb finishes his in three bites ·
// 4 "They're seven": the kids grin · 5 "He's six foot three": Caleb standing by the growth chart next to Leo (tilt up) ·
// 6 phone: search "uncrustables" → Filters → Macros → Goal Presets → Bulking → Done → Sort by Calories → Uncrustables 12g Protein →
// Meets every filter (Meyerland Market H-E-B) · 7 NEXT DAY: the bigger protein one, same circle, ×2 PROTEIN · 8 the kids offer
// trades (TRADE?), Caleb shakes his head and keeps eating.
import { smooth, V, camKeys, handAt, lerp, clamp01, chewing, biteK, biteHand } from './kit.js';
import { KIDX, KZ, SEAT, CCH, CHART, POD } from './world.js';
export const TOTAL = 875;
export const CALEB = { jacket: '#dbe7f3', collar: '#ffffff', tie: '#c0392b', vest: '#3f7f5a', lanyard: '#4f8fd6', pants: '#4a4e5c', boots: '#5a3a22',
  hat: 'hair', style: 'curly', hair: '#1d1410', skin: '#9a6644', glasses: true, build: 'lanky' };
export const KS = 0.62;
export const KIDS = [
  { jacket: '#e8483f', pants: '#4f8fd6', boots: '#ffffff', hat: 'hair', style: 'braids', hair: '#2a1a12', tie2: '#f2c14e', skin: '#7a4a2e', collar: '#ffffff', build: 'kid' },
  { jacket: '#f2c14e', pants: '#2f3448', boots: '#e8483f', hat: 'hair', style: 'swoop', hair: '#8a4a22', skin: '#f0c8a0', collar: '#ffffff', build: 'kid' },
  { jacket: '#8a4fd6', pants: '#3b4256', boots: '#4f8fd6', hat: 'hair', style: 'pigtails', hair: '#1d1410', tie2: '#f06ea9', skin: '#c98e66', collar: '#ffffff', build: 'kid' },
];
export const SHOTS = [
  { id: 1, a: 0, b: 119 }, { id: 2, a: 120, b: 203 }, { id: 3, a: 204, b: 294 }, { id: 4, a: 295, b: 325 }, { id: 5, a: 326, b: 369 },
  { id: 6, a: 370, b: 683 }, { id: 7, a: 684, b: 769 }, { id: 8, a: 770, b: 874 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
const H = (p) => handAt(p[0], p[1]);
const lerp2 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
// ---- positions ----
export const CX = CCH.x, CZ = CCH.front + 0.02;      // Caleb seated at the pod's end
export const SX = 1.92, SZ = -3.0;                   // Caleb standing left of the growth chart
export const LX = 2.98, LZ = -3.05;                  // Leo (kid 1) standing right of the chart
const KZS = KZ;
const peaks = (f, bites) => bites.filter((b) => f >= b + 5).length;
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'room', actors: [], cInf: 0, focus: 3, flash: 0, tint: 0, cam: null };
  const still = (p0, l0, fov = 46, p1 = p0, l1 = l0) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p1, look: l1, fov }], f, 0);
  // Caleb seated: right hand holds the sandwich (computed bites), left hand on his knee
  const calebSit = (bites, op = {}, kind = 'uncr', gone = 99) => {
    const opc = Object.fromEntries(Object.entries(op).filter(([k2, v]) => v !== undefined && k2 !== 'rest' && k2 !== 'restEmpty' && k2 !== 'base'));
    const eop = { mode: 'sit', seat: SEAT, seed: 5, prop: kind, propAng: 0, overHead: true, bites: Math.min(4, (op.base || 0) + peaks(f, bites)), ...opc };
    if (peaks(f, bites) >= gone) { delete eop.prop; }
    const rest = op.rest ?? [0.12, 0.8], k = biteK(f, bites);
    const hR = eop.prop ? biteHand(CALEB, eop, k, rest, kind, 0) : H(op.restEmpty ?? [0.16, 0.66]);
    st.actors.push({ id: 'caleb', o: CALEB, view: 'front', x: CX, y: 0, z: CZ, blob: 0, op: { expr: k > 0.6 ? 'shock' : chewing(f, bites) ? 'smile' : 'grin', look: 0, facing: 0, hands: [H([-0.16, 0.66]), hR], ...Object.fromEntries(Object.entries(eop).filter(([k2]) => !(k2 === 'expr' && opc.expr === undefined))) } });
  };
  // a kid seated behind the pod, eating (card units = world / KS)
  const kidSit = (i, bites, op = {}) => {
    const kind = op.kind ?? 'uncrk', eop = { mode: 'sit', seat: SEAT / KS, seed: 40 + i * 7, prop: kind, propAng: 0, overHead: true, bites: Math.min(3, (op.base || 0) + peaks(f, bites)) };
    const rest = op.rest ?? [0.3, 0.98], k = biteK(f, bites);
    const hR = op.hand ?? biteHand(KIDS[i], eop, k, rest, kind, 0);
    const ex = { ...op }; delete ex.rest; delete ex.hand; delete ex.kind; delete ex.base;
    st.actors.push({ id: 'kid' + i, o: KIDS[i], view: 'front', x: KIDX[i], y: 0, z: KZS, scale: KS, blob: 0,
      op: { ...eop, expr: k > 0.6 ? 'shock' : 'smile', facing: 0, hands: [H([-0.17, (POD.top + 0.03) / KS]), hR], ...ex } });
  };
  switch (s.id) {
    case 1: { // Caleb is bulking, and he eats lunch with his second graders.
      st.cam = still(V(0.04, 1.4, 3.7), V(0.04, 0.85, -1.9), 48, V(0.04, 1.39, 3.5));
      calebSit([40], { look: f > 50 && f < 70 ? -0.4 : 0.05 });
      kidSit(0, [12, 70], { look: 0.1 }); kidSit(1, [40, 96], { look: -0.1 }); kidSit(2, [58, 104], { look: 0.3 });
      st.focus = st.cam.pos.distanceTo(V(0, 1.0, -1.8)); st.cInf = 0.8; break;
    }
    case 2: { // Same lunch, too. One Uncrustables.  (Caleb and Mia hold theirs up side by side)
      st.cam = still(V(0.69, 1.15, 1.15), V(0.69, 0.98, -1.9), 46, V(0.69, 1.14, 1.0));
      const up = smooth((f - 126) / 8);
      calebSit([], { base: 1, rest: lerp2([0.12, 0.8], [0.24, 0.84], up), look: f < 150 ? -0.45 : 0.05, expr: 'grin' });
      kidSit(2, [], { base: 2, rest: lerp2([0.3, 0.98], [0.44, 1.1], up), look: f < 150 ? 0.45 : 0.1, expr: 'grin' });
      kidSit(1, [150], { base: 2, look: 0.2 });
      st.focus = st.cam.pos.distanceTo(V(0.8, 1.0, -1.9)); st.cInf = 1.2; break;
    }
    case 3: { // Two hundred ten calories, six grams of protein.  (three bites and it's gone)
      st.cam = still(V(0.7, 1.16, 0.85), V(0.7, 1.0, -1.9), 46, V(0.7, 1.15, 0.7));
      calebSit([212, 240, 268], { base: 1, look: f > 285 ? -0.3 : 0.05, expr: f > 285 ? 'nervous' : undefined }, 'uncr');
      kidSit(2, [230], { base: 2, look: f > 280 ? 0.45 : 0.1 });
      st.focus = st.cam.pos.distanceTo(V(1.0, 1.1, -1.8)); st.cInf = 1.3; break;
    }
    case 4: { // They're seven.  (the kids grin, holding their sandwiches)
      st.cam = still(V(-0.3, 1.0, 1.7), V(-0.3, 0.86, -2.0), 46, V(-0.3, 1.0, 1.55));
      for (let i = 0; i < 3; i++) kidSit(i, [], { base: [2, 3, 3][i], expr: 'grin', look: 0, rest: [0.34, 1.0] });
      st.focus = st.cam.pos.distanceTo(V(-0.3, 0.9, -2.0)); st.cInf = 1.0; break;
    }
    case 5: { // He's six foot three.  (standing by the growth chart beside Leo; camera tilts up)
      const k = smooth((f - 330) / 26);
      st.cam = still(V(2.38, 1.25, 0.32), V(2.38, 1.18, -3.2), 50); // static: the chart's thin ticks shimmer under a moving camera
      st.actors.push({ id: 'caleb', o: CALEB, view: 'front', x: SX, y: 0, z: SZ, blob: 0.45, op: { mode: 'stand', seed: 5, expr: 'grin', look: 0.35, facing: 0.1, hands: [H([-0.2, 0.86]), H([0.18, 0.92])] } });
      st.actors.push({ id: 'kid1', o: KIDS[1], view: 'front', x: LX, y: 0, z: LZ, scale: KS, blob: 0.3, op: { mode: 'stand', seed: 47, expr: 'grin', look: -0.4, facing: -0.1, prop: 'uncrk', propAng: 0, bites: 3, overHead: true, hands: [H([-0.2, 0.86]), H([0.22, 1.05])] } });
      st.focus = st.cam.pos.distanceTo(V(2.4, 1.2, -3.0)); st.cInf = 0.9 * (1 - k * 0.3); break;
    }
    case 6: { // So he opens Fitnibz … twelve grams of protein.
      st.cam = still(V(1.62, 1.42, 0.5), V(1.62, 1.3, -3.2), 46, V(1.62, 1.41, 0.38));
      st.actors.push({ id: 'caleb', o: CALEB, view: 'front', x: SX + 0.1, y: 0, z: SZ + 0.3, blob: 0.45,
        op: { mode: 'stand', seed: 5, prop: 'phone', grip: true, overHead: true, expr: f > 640 ? 'grin' : f > 520 ? 'smile' : 'neutral', look: 0.05, facing: -0.05, hands: [H([-0.1, 1.02]), H([0.1, 1.06])] } });
      st.focus = st.cam.pos.distanceTo(V(SX, 1.4, SZ)); st.cInf = f < 382 ? 1.2 : 1.2 + 9 * smooth((f - 382) / 12) * (1 - smooth((f - 666) / 10)); break;
    }
    case 7: { // NEXT DAY. Same crustless circle. Twice the protein.  (the bigger protein one in the same hand, beside Mia's)
      st.cam = still(V(0.69, 1.15, 1.15), V(0.69, 0.98, -1.9), 46, V(0.69, 1.14, 1.0));
      const up = smooth((f - 688) / 8) * (1 - smooth((f - 736) / 8));
      calebSit(f >= 736 ? [748] : [], { rest: lerp2([0.12, 0.8], [0.24, 0.84], up), look: f < 726 && f > 690 ? -0.45 : 0.05, expr: f > 726 ? 'grin' : 'smile' }, 'uncrp');
      kidSit(2, [], { rest: lerp2([0.3, 0.98], [0.44, 1.1], up), look: 0.45, expr: f > 726 ? 'shock' : 'smile' });
      kidSit(1, [700], { look: 0.3 });
      st.focus = st.cam.pos.distanceTo(V(0.8, 1.0, -1.9)); st.cInf = 1.2; break;
    }
    case 8: { // Now the whole class wants to trade. He's not trading.
      st.cam = still(V(0.45, 1.25, 1.75), V(0.43, 0.95, -1.9), 50, V(0.45, 1.24, 1.66));
      // kids hold their sandwiches out toward Caleb (staggered), lean in with hopeful grins
      for (let i = 1; i < 3; i++) { const t0 = 778 + (i - 1) * 12, k = smooth((f - t0) / 8);
        kidSit(i, [], { base: i === 1 ? 1 : 0, look: 0.55 * k + 0.05, expr: 'grin', headTilt: 6 * k, rest: lerp2([0.3, 0.98], [0.42, 1.38], k) }); }
      // Caleb: looks at the offers, shakes his head (840-856), takes a bite (860)
      const sh = f >= 840 && f < 858 ? Math.sin((f - 840) / 18 * Math.PI * 3) : 0;
      calebSit([860], { look: f < 838 ? -0.5 : sh * 0.5, headTilt: sh * 6, expr: f < 838 ? 'smile' : f < 858 ? 'stern' : undefined, bites: 1 + peaks(f, [860]) }, 'uncrp');
      st.focus = st.cam.pos.distanceTo(V(0.1, 1.0, -1.8)); st.cInf = 0.9; break;
    }
  }
  return st;
}
