// Gerald Is Jealous — shot plan (30 fps). Day kitchen at x 0. Priya at the counter, Gerald the kombucha jar on her left.
import { clamp01, smooth, V, camKeys, blinkAt, jolt, handAt, biteK, biteHand } from './kit.js';
import { JAR, CANS } from './world.js';
export const TOTAL = 987;
const PRIYA = { jacket: '#f2a02c', pants: '#2f3448', boots: '#5a3b2a', hat: 'pony', hair: '#1f1410', skin: '#b07a52', collar: '#fff1d6' };
export const SHOTS = [
  { id: 1, a: 0, b: 154 }, { id: 2, a: 155, b: 211 }, { id: 3, a: 212, b: 290 }, { id: 4, a: 291, b: 382 },
  { id: 5, a: 383, b: 735 }, { id: 6, a: 736, b: 873 }, { id: 7, a: 874, b: 986 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const PX = -2.0, PZ = -2.5;
const ALL = [157, 171, 183];
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'day', food: [], actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, cans: s.id === 1 ? [] : ALL };
  const priya = (op, x = PX, z = PZ) => st.actors.push({ id: 'priya', o: PRIYA, view: 'front', x, y: 0, z, op: { mode: 'stand', seed: 27, blink: blinkAt(f, 4), ...op } });
  // a sip: the can's rim is computed onto the mouth, can tilts toward the lips while it is up
  const sip = (base, starts, prop) => { const k = biteK(f, starts, 6, 9, 7), ang = -1.0 * k; const op = { mode: 'stand', seed: 27, ...base, prop, propAng: ang };
    return { ...base, prop, propAng: ang, overHead: true, hands: [handAt(-0.14, 0.86), biteHand(PRIYA, op, k, [0.17, 1.0], prop, ang)], expr: k > 0.5 ? 'shock' : base.expr, k }; };
  const cc = (a, b, z0, z1, fov = 48, x = -2.22) => camKeys([{ f: a, pos: V(x, 1.55, z0), look: V(x, 1.05, -2.8), fov }, { f: b, pos: V(x, 1.54, z1), look: V(x, 1.06, -2.8), fov: fov - 1 }], f, 0);
  const pFocus = () => st.cam.pos.distanceTo(V(PX, 1.2, PZ));
  switch (s.id) {
    case 1: { // working on her gut health; soda habit (sip on "soda")
      st.cam = cc(0, 154, 1.35, 1.1);
      const e = sip({ expr: f > 125 ? 'nervous' : 'smile', facing: 0, look: 0.2, headTilt: f > 128 && f < 150 ? 5 * Math.sin((f - 128) / 4) : 0 }, [78], 'cola');
      priya(e); st.focus = pFocus(); st.cInf = 3; break;
    }
    case 2: // three cans a day: they pop onto the counter
      st.cam = camKeys([{ f: 155, pos: V(-1.57, 1.2, -1.78), look: V(-1.57, 1.0, -3.05), fov: 40 }, { f: 211, pos: V(-1.57, 1.2, -1.86), look: V(-1.57, 1.0, -3.05), fov: 40 }], f, 0);
      st.focus = st.cam.pos.distanceTo(V(-1.57, 1.0, -3.0)); st.cInf = 7; st.flash = f < 160 ? 0.5 * (1 - (f - 155) / 5) : 0; break;
    case 3: // 39 g sugar each
      st.cam = cc(212, 290, 1.0, 0.85, 48, -1.95);
      priya({ prop: 'cola', overHead: true, expr: f > 262 ? 'shock' : 'nervous', facing: 0.3, look: 0.4, hands: [handAt(-0.14, 0.86), handAt(0.2, 1.12)] });
      st.focus = pFocus(); st.cInf = 4; st.kick = jolt(f, 264, 5); break;
    case 4: // Gerald has noticed
      st.cam = camKeys([{ f: 291, pos: V(JAR[0] + 0.12, 1.2, -1.85), look: V(JAR[0], 1.08, JAR[2]), fov: 44 }, { f: 382, pos: V(JAR[0] + 0.12, 1.2, -1.85), look: V(JAR[0], 1.08, JAR[2]), fov: 44 }], f, 0);
      st.focus = st.cam.pos.distanceTo(V(JAR[0], 1.08, JAR[2])); st.cInf = 7; st.flash = f < 296 ? 0.5 * (1 - (f - 291) / 5) : 0; break;
    case 5: // phone
      st.cam = cc(383, 735, 1.55, 1.15);
      priya({ prop: 'phone', expr: f > 690 ? 'grin' : 'smile', facing: 0, look: 0.1 });
      st.focus = pFocus(); st.cInf = f < 398 ? 4 : 4 + 12 * smooth((f - 398) / 12); st.flash = f < 389 ? 1 - (f - 383) / 6 : 0;
      if (f > 722) st.cInf = 16 - 12 * smooth((f - 722) / 10); break;
    case 6: { // same fizz, same can, the crack; sip on "opens"
      st.cam = cc(736, 873, 1.0, 0.8, 48, -2.0);
      const e = sip({ expr: f > 826 && f < 840 ? 'shock' : 'grin', facing: 0, look: 0.2 }, [842], 'olipop');
      priya(e); st.focus = pFocus(); st.cInf = 4; st.flash = f < 741 ? 0.5 * (1 - (f - 736) / 5) : 0; break;
    }
    case 7: { // Priya thrilled; Gerald jealous (camera drifts toward the jar)
      const k = smooth((f - 930) / 26);
      st.cam = camKeys([{ f: 874, pos: V(-2.22, 1.5, 1.25), look: V(-2.22, 1.08, -2.8), fov: 48 }, { f: 986, pos: V(-2.22, 1.5, 1.25), look: V(-2.22, 1.08, -2.8), fov: 48 }], f, 0);
      priya({ prop: 'olipop', expr: 'grin', facing: -0.2, look: -0.3, overHead: true, headTilt: f < 930 ? 4 * Math.sin((f - 874) / 5) : 0, hands: [handAt(-0.14, 0.86), handAt(0.13, 1.02)] });
      st.focus = st.cam.pos.distanceTo(V(-2.3, 1.1, -2.7)); st.cInf = 3 + 2 * k; st.flash = f < 879 ? 0.5 * (1 - (f - 874) / 5) : 0; break;
    }
  }
  return st;
}
