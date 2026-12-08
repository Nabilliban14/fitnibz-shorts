// The 3 PM Candy Bar Meeting — shot plan (30 fps). Home (day); Maya seated at the middle chair, laptop to her right.
import { clamp01, smooth, V, camKeys, blinkAt, jolt, handAt, biteK, chewing, biteHand } from './kit.js';
export const TOTAL = 964;
const MAYA = { jacket: '#c39be0', pants: '#5a4a7a', boots: '#f4f1ea', hat: 'pony', hair: '#1f140f', skin: '#d9a37a', collar: '#ffffff' };
const SEATZ = -0.62, SEAT = 0.51;
export const SHOTS = [
  { id: 1, a: 0, b: 188 }, { id: 2, a: 189, b: 295 }, { id: 3, a: 296, b: 347 }, { id: 4, a: 348, b: 412 },
  { id: 5, a: 413, b: 785 }, { id: 6, a: 786, b: 917 }, { id: 7, a: 918, b: 963 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'home', food: [], actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null };
  const OP = { mode: 'sit', seat: SEAT, seed: 31, facing: 0 };
  const maya = (op) => st.actors.push({ id: 'maya', o: MAYA, view: 'front', x: 0, y: 0, z: SEATZ, blob: 0.4, op: { ...OP, blink: blinkAt(f, 5), ...op } });
  const typing = () => [handAt(-0.2, 0.8 + 0.015 * Math.sin(f * 0.9)), handAt(-0.05, 0.8 + 0.015 * Math.sin(f * 0.9 + 2))];
  const bite = (bites, prop, rest = [0.16, 0.82]) => { const k = biteK(f, bites, 6, 6, 7);
    return { prop, propAng: 0, overHead: true, hands: [handAt(-0.14, 0.8), biteHand(MAYA, { ...OP, prop }, k, rest, prop, 0)], expr: k > 0.6 ? 'shock' : chewing(f, bites) ? 'smile' : 'grin' }; };
  const cam = (a, b, p0, p1, l, fov = 46) => camKeys([{ f: a, pos: p0, look: l, fov }, { f: b, pos: p1, look: l.clone(), fov }], f, 0);
  const foc = () => st.cam.pos.distanceTo(V(0, 1.05, -0.5));
  const wide = (a, b) => cam(a, b, V(0.15, 1.62, 3.2), V(0.15, 1.6, 2.95), V(0.1, 1.2, -0.6), 48);
  const med = (a, b) => cam(a, b, V(0.2, 1.45, 2.3), V(0.2, 1.44, 2.15), V(0.0, 1.0, -0.4), 45);
  switch (s.id) {
    case 1: // PCOS; every day at 3 PM the candy bar calls a meeting (bar rests on the table in her hand)
      st.cam = wide(0, 188);
      maya(f < 130 ? { expr: 'neutral', look: -0.4, hands: typing() } : { prop: 'mwbar', expr: f > 160 ? 'onebrow' : 'smile', look: 0.3, hands: [handAt(-0.18, 0.8), handAt(0.17, 0.82)] });
      st.focus = foc(); st.cInf = 3; break;
    case 2: // Milky Way Midnight, 30 g sugar: holds it up
      st.cam = med(189, 295);
      maya({ prop: 'mwbar', expr: f > 245 ? 'nervous' : 'smile', look: 0.4, facing: 0.2, hands: [handAt(-0.14, 0.8), handAt(0.2, 0.82 + 0.25 * smooth((f - 192) / 10))], overHead: true });
      st.focus = foc(); st.cInf = 4; st.flash = f < 194 ? 0.5 * (1 - (f - 189) / 5) : 0; st.kick = jolt(f, 266, 5); break;
    case 3: // she never misses it: bites
      st.cam = med(296, 347);
      maya(bite([300, 322], 'mwbar'));
      st.focus = foc(); st.cInf = 4; break;
    case 4: // rescheduling: puts the bar down, back to the laptop
      st.cam = wide(348, 412);
      maya({ prop: 'mwbar', expr: 'stern', look: -0.3, hands: [handAt(-0.12, 0.82), handAt(0.22, 0.79)] });
      st.focus = foc(); st.cInf = 3; st.flash = f < 353 ? 0.5 * (1 - (f - 348) / 5) : 0; break;
    case 5: // phone
      st.cam = cam(413, 785, V(0.1, 1.55, 3.0), V(0.1, 1.53, 2.7), V(0.05, 1.02, -0.5), 47);
      maya({ prop: 'phone', expr: f > 740 ? 'grin' : 'smile', look: 0.1 });
      st.focus = foc(); st.cInf = f < 426 ? 4 : 4 + 12 * smooth((f - 426) / 12); st.flash = f < 419 ? 1 - (f - 413) / 6 : 0;
      if (f > 772) st.cInf = 16 - 12 * smooth((f - 772) / 10); break;
    case 6: // still chocolate, still caramel: Barebells bites
      st.cam = med(786, 917);
      maya({ ...bite([798, 834, 870], 'bbar'), look: 0.2 });
      st.focus = foc(); st.cInf = 4; st.flash = f < 791 ? 0.6 * (1 - (f - 786) / 5) : 0; break;
    case 7: // better minutes: back to work, bar in hand
      st.cam = wide(918, 963);
      maya({ prop: 'bbar', expr: 'grin', look: -0.2, headTilt: 4, hands: [handAt(-0.2, 0.8 + 0.015 * Math.sin(f * 0.9)), handAt(0.17, 0.85)], overHead: true });
      st.focus = foc(); st.cInf = 3; st.flash = f < 923 ? 0.5 * (1 - (f - 918) / 5) : 0; break;
  }
  return st;
}
