// Rosa's Tiny Tank — shot plan (30 fps). Home (night) at x 100: Rosa seated at the middle chair. Aisle at x 0 for the phone.
import { clamp01, smooth, V, camKeys, blinkAt, jolt, handAt, biteK, chewing, biteHand } from './kit.js';
export const TOTAL = 1005;
const ROSA = { jacket: '#e07a9a', pants: '#3b3f52', boots: '#5a3b2a', hat: 'pony', hair: '#3a2418', skin: '#e0b088', collar: '#fff1d6' };
const H = 100, SEATZ = -0.62, SEAT = 0.51;
export const SHOTS = [
  { id: 1, a: 0, b: 138 }, { id: 2, a: 139, b: 201 }, { id: 3, a: 202, b: 295 }, { id: 4, a: 296, b: 505 },
  { id: 5, a: 506, b: 785, set: 'aisle' }, { id: 6, a: 786, b: 885 }, { id: 7, a: 886, b: 1004 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const RX = H, RZ = SEATZ;
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: s.set || 'home', food: [], actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null };
  const OP = { mode: 'sit', seat: SEAT, seed: 17, facing: 0 };
  const rosa = (op, x = H, z = SEATZ, base = OP) => st.actors.push({ id: 'rosa', o: ROSA, view: 'front', x, y: 0, z, blob: 0.4, op: { ...base, blink: blinkAt(f, 2), ...op } });
  // sip: bottle's mouth computed onto the lips; it tilts toward the mouth only while lifted
  const sip = (starts, prop) => { const k = biteK(f, starts, 6, 9, 7), ang = -1.0 * k;
    return { prop, propAng: ang, overHead: true, hands: [handAt(-0.14, 0.8), biteHand(ROSA, { ...OP, prop, propAng: ang }, k, [0.17, 0.84], prop, ang)], expr: k > 0.5 ? 'shock' : 'smile', k }; };
  const cam = (a, b, p0, p1, l, fov = 46) => camKeys([{ f: a, pos: p0, look: l, fov }, { f: b, pos: p1, look: l.clone(), fov }], f, 0);
  const foc = () => st.cam.pos.distanceTo(V(H, 1.05, -0.5));
  const wide = (a, b) => cam(a, b, V(H + 0.12, 1.58, 3.0), V(H + 0.12, 1.57, 2.8), V(H + 0.05, 1.05, -0.5), 47);
  const med = (a, b) => cam(a, b, V(H + 0.22, 1.45, 2.3), V(H + 0.22, 1.44, 2.15), V(H, 1.0, -0.4), 45);
  switch (s.id) {
    case 1: // GLP-1; appetite got tiny
      st.cam = wide(0, 138);
      rosa({ prop: 'nesq', expr: f > 100 ? 'onebrow' : 'smile', look: 0.2, overHead: true, hands: [handAt(-0.14, 0.8), handAt(0.17, 0.84)] });
      st.focus = foc(); st.cInf = 3; break;
    case 2: { // a few sips and she's done
      st.cam = med(139, 201);
      const e = sip([142, 164], 'nesq'); rosa(f > 186 ? { prop: 'nesq', overHead: true, expr: 'neutral', look: 0.2, hands: [handAt(-0.14, 0.8), handAt(0.17, 0.84)], headTilt: 5 * Math.sin((f - 186) / 3) } : e);
      st.focus = foc(); st.cInf = 4; st.flash = f < 144 ? 0.5 * (1 - (f - 139) / 5) : 0; break;
    }
    case 3: // her chocolate milk better pull its weight: holds it up and stares it down
      st.cam = med(202, 295);
      rosa({ prop: 'nesq', overHead: true, expr: f > 240 ? 'stern' : 'neutral', facing: 0.2, look: 0.5, hands: [handAt(-0.14, 0.8), handAt(0.22, 0.84 + 0.26 * smooth((f - 206) / 10))] });
      st.focus = foc(); st.cInf = 4; st.kick = jolt(f, 256, 5); break;
    case 4: // 14 g protein, 39 g sugar; tiny tank
      st.cam = wide(296, 505);
      rosa({ prop: 'nesq', overHead: true, expr: f > 440 ? 'nervous' : 'neutral', facing: 0.2, look: 0.5, hands: [handAt(-0.14, 0.8), handAt(0.22, 1.08)] });
      st.focus = foc(); st.cInf = 3; st.flash = f < 301 ? 0.5 * (1 - (f - 296) / 5) : 0; break;
    case 5: // phone, in the dairy aisle (static camera: shelves shimmer under a push)
      st.cam = cam(506, 785, V(0.1, 1.5, 2.3), V(0.1, 1.5, 2.3), V(0.0, 1.1, -1.6), 48);
      rosa({ prop: 'phone', expr: f > 740 ? 'grin' : 'smile', look: 0.1 }, 0.05, -0.6, { mode: 'stand', seed: 17, facing: 0 });
      st.focus = st.cam.pos.distanceTo(V(0.05, 1.2, -0.6)); st.cInf = f < 520 ? 4 : 4 + 12 * smooth((f - 520) / 12); st.flash = f < 512 ? 1 - (f - 506) / 6 : 0;
      if (f > 772) st.cInf = 16 - 12 * smooth((f - 772) / 10); break;
    case 6: // same chocolate, more protein per sip
      st.cam = med(786, 885);
      rosa(sip([798, 842], 'fshake'));
      st.focus = foc(); st.cInf = 4; st.flash = f < 791 ? 0.6 * (1 - (f - 786) / 5) : 0; break;
    case 7: // appetite small, standards not
      st.cam = wide(886, 1004);
      rosa({ prop: 'fshake', overHead: true, expr: f > 945 ? 'grin' : 'smile', facing: 0, look: 0.1, headTilt: f > 950 ? 5 : 0, hands: [handAt(-0.14, 0.8), handAt(0.2, 0.84 + 0.28 * smooth((f - 948) / 10))] });
      st.focus = foc(); st.cInf = 3; st.flash = f < 891 ? 0.5 * (1 - (f - 886) / 5) : 0; break;
  }
  return st;
}
