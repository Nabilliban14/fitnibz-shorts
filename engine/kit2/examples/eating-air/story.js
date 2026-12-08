// Marcus Is Eating Air — shot plan (30 fps). Home (day) at x 0; Marcus seated at the middle chair.
import { clamp01, smooth, V, camKeys, blinkAt, jolt, handAt, biteK, chewing, biteHand, EAT_ANG } from './kit.js';
export const TOTAL = 877;
const MARCUS = { jacket: '#4f8fd6', pants: '#2f3448', boots: '#f4f1ea', hat: 'hair', hair: '#2a1a12', skin: '#c99067', bare: true, sleeve: true, muscle: 0.35 };
const SEATZ = -0.62, SEAT = 0.51;
export const SHOTS = [
  { id: 1, a: 0, b: 113 }, { id: 2, a: 114, b: 232 }, { id: 3, a: 233, b: 326 }, { id: 4, a: 327, b: 413 },
  { id: 5, a: 414, b: 752 }, { id: 6, a: 753, b: 817 }, { id: 7, a: 818, b: 876 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const BOWL = [0, -0.15];
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'home', food: [], actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, box: { p: [0.36, 0.77 + 0.15, -0.3], ry: -0.3 }, bowl: [...BOWL, 0.3], gbowl: null, pouch: null, empties: [] };
  const OP = { mode: 'sit', seat: SEAT, seed: 14, facing: 0, propAng: EAT_ANG };
  const marcus = (op) => st.actors.push({ id: 'marcus', o: MARCUS, view: 'front', x: 0, y: 0, z: SEATZ, blob: 0.4, op: { ...OP, blink: blinkAt(f, 3), ...op } });
  const spoon = (bites, up = 6, hold = 6, down = 7, extra = {}) => { const k = biteK(f, bites, up, hold, down);
    return { prop: 'spoonv', propAng: EAT_ANG, overHead: true, hands: [handAt(-0.14, 0.8), biteHand(MARCUS, { ...OP, ...extra }, k, [0.16, 0.84], 'spoonv')], expr: k > 0.6 ? 'shock' : chewing(f, bites) ? 'smile' : 'grin', k, ...extra }; };
  const cam = (a, b, p0, p1, l, fov = 46) => camKeys([{ f: a, pos: p0, look: l, fov }, { f: b, pos: p1, look: l.clone(), fov }], f, 0);
  const foc = () => st.cam.pos.distanceTo(V(0, 1.0, -0.45));
  switch (s.id) {
    case 1: { // bulking; cereal mostly air
      st.cam = cam(0, 113, V(0.12, 1.55, 2.9), V(0.12, 1.54, 2.7), V(0.05, 1.0, -0.5), 47);
      const e = spoon([30, 64]); marcus({ ...e, expr: f > 92 ? 'onebrow' : e.expr });
      st.focus = foc(); st.cInf = 3; break;
    }
    case 2: { // one bowl: 120 cal, 1 g protein
      st.cam = cam(114, 232, V(0.25, 1.45, 2.3), V(0.25, 1.44, 2.15), V(0.05, 0.98, -0.4), 45);
      const e = spoon([125, 170, 205]); marcus({ ...e, expr: f > 210 ? 'nervous' : e.expr });
      st.focus = foc(); st.cInf = 4; st.flash = f < 119 ? 0.5 * (1 - (f - 114) / 5) : 0; break;
    }
    case 3: { // three bowls, scale shrugs
      st.cam = cam(233, 326, V(-0.1, 1.55, 2.8), V(-0.1, 1.54, 2.6), V(-0.1, 1.0, -0.5), 47);
      st.empties = [248, 258]; st.bowl = [...BOWL, 0.08];
      marcus({ expr: f > 285 ? 'stern' : 'neutral', look: -0.4, facing: 0, hands: [handAt(-0.14, 0.8), handAt(0.16, 0.84)], prop: 'spoonv', propAng: EAT_ANG, overHead: true, headTilt: f > 295 && f < 320 ? 5 * Math.sin((f - 295) / 4) : 0 });
      st.focus = foc(); st.cInf = 3; st.kick = jolt(f, 292, 5); st.flash = f < 238 ? 0.5 * (1 - (f - 233) / 5) : 0; break;
    }
    case 4: { // spoon working overtime: fast bites, 9-frame cycle
      st.cam = cam(327, 413, V(0.25, 1.45, 2.25), V(0.25, 1.44, 2.1), V(0.05, 0.98, -0.4), 45);
      const starts = []; for (let t = 330; t < 400; t += 10) starts.push(t);
      const e = spoon(starts, 3, 3, 3); marcus({ ...e, expr: e.k > 0.5 ? 'shock' : f > 386 ? 'nervous' : 'stern' });
      st.focus = foc(); st.cInf = 4; st.flash = f < 332 ? 0.5 * (1 - (f - 327) / 5) : 0; break;
    }
    case 5: // phone
      st.cam = cam(414, 752, V(0.1, 1.55, 3.0), V(0.1, 1.53, 2.7), V(0.05, 1.02, -0.5), 47);
      marcus({ prop: 'phone', propAng: 0, overHead: false, expr: f > 700 ? 'grin' : 'smile', look: 0.1 });
      st.focus = foc(); st.cInf = f < 428 ? 4 : 4 + 12 * smooth((f - 428) / 12); st.flash = f < 420 ? 1 - (f - 414) / 6 : 0;
      if (f > 740) st.cInf = 16 - 12 * smooth((f - 740) / 10); break;
    case 6: { // same bowl, same spoon: granola
      st.cam = cam(753, 817, V(0.25, 1.45, 2.3), V(0.25, 1.44, 2.15), V(0.05, 0.98, -0.4), 45);
      st.bowl = null; st.gbowl = [...BOWL, 0.45]; st.box = null; st.pouch = { p: [0.38, 0.77, -0.3], ry: -0.3 };
      const e = spoon([762, 790]); marcus(e);
      st.focus = foc(); st.cInf = 4; st.flash = f < 758 ? 0.6 * (1 - (f - 753) / 5) : 0; break;
    }
    case 7: { // the spoon needs a rest day: Marcus flexes, spoon laid on the napkin
      st.cam = cam(818, 876, V(0.1, 1.55, 2.95), V(0.1, 1.54, 2.75), V(0.05, 1.05, -0.5), 47);
      st.bowl = null; st.gbowl = [...BOWL, 0.4]; st.box = null; st.pouch = { p: [0.38, 0.77, -0.3], ry: -0.3 }; st.restSpoon = true;
      const up = smooth((f - 824) / 8);
      marcus({ expr: 'grin', look: 0.1, hands: [handAt(-0.3, 0.95 + 0.3 * up), handAt(0.3, 0.95 + 0.3 * up)] });
      st.focus = foc(); st.cInf = 3; st.flash = f < 823 ? 0.5 * (1 - (f - 818) / 5) : 0; break;
    }
  }
  return st;
}
