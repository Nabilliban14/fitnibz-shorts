// Priya and Gerald — shot plan (30 fps). Day kitchen at x 0, night kitchen at x 100.
import { clamp01, smooth, easeOut, V, camKeys, blinkAt, jolt, handAt } from './kit.js';
import { JAR } from './world.js';
export const TOTAL = 912;
const PRIYA = { jacket: '#f2a02c', pants: '#2f3448', boots: '#5a3b2a', hat: 'pony', hair: '#1f1410', skin: '#b07a52', collar: '#fff1d6' };
const PJ = { ...PRIYA, jacket: '#c39be0', pants: '#8a7ac0', boots: '#f4f1ea', collar: '#ffffff', buttons: true };
export const SHOTS = [
  { id: 1, a: 0, b: 64, set: 'day' }, { id: 2, a: 65, b: 138, set: 'day' }, { id: 3, a: 139, b: 230, set: 'day' }, { id: 4, a: 231, b: 292, set: 'day' },
  { id: 5, a: 293, b: 369, set: 'day' }, { id: 6, a: 370, b: 667, set: 'day' }, { id: 7, a: 668, b: 775, set: 'day' }, { id: 8, a: 776, b: 911, set: 'night' },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
const PX = -2.0, PZ = -2.5;
export function frameState(f) {
  const s = shotAt(f), ox = s.set === 'night' ? 100 : 0;
  const st = { shot: s.id, set: s.set, food: [], actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, ox };
  const priya = (op, x = PX, z = PZ, o = PRIYA) => st.actors.push({ id: 'priya', o, view: 'front', x: x + ox, y: 0, z, op: { mode: 'stand', seed: 27, blink: blinkAt(f, 4), ...op } });
  const jarTop = handAt(JAR[0] - PX, JAR[1] + 0.33);
  const counterCam = (a, b, z0 = 0.2, z1 = -0.1, fov = 48) => camKeys([{ f: a, pos: V(ox - 2.22, 1.55, z0 + 1.1), look: V(ox - 2.22, 1.05, -2.8), fov }, { f: b, pos: V(ox - 2.22, 1.54, z1 + 1.1), look: V(ox - 2.22, 1.06, -2.8), fov: fov - 1 }], f, 0);
  const jarFocus = () => st.cam.pos.distanceTo(V(ox + JAR[0], 1.15, JAR[2]));
  switch (s.id) {
    case 1: // started making kombucha: hand on the jar
      st.cam = counterCam(0, 64); priya({ expr: 'smile', facing: -1, look: -0.5, hands: [jarTop, null] }); st.focus = jarFocus(); st.cInf = 3; break;
    case 2: // two weeks later: not a drink
      st.cam = counterCam(65, 138, 0.0, -0.3); priya({ prop: 'cup', expr: f < 100 ? 'neutral' : 'stern', facing: -1, look: -0.6, headTilt: f > 104 && f < 130 ? 6 * Math.sin(((f - 104) / 8) * Math.PI * 2) : 0 }); st.focus = jarFocus(); st.cInf = 4; break;
    case 3: { // it's a pet; named Gerald — petting the cloth cover
      st.cam = counterCam(139, 230, -0.2, -0.5, 46);
      const pet = 0.02 * Math.sin(((f - 139) / 12) * Math.PI * 2);
      priya({ expr: f > 175 ? 'grin' : 'smile', facing: -1, look: -0.6, hands: [handAt(JAR[0] - PX + pet, JAR[1] + 0.33), null], headTilt: 4 }); st.focus = jarFocus(); st.cInf = 4; break;
    }
    case 4: // Gerald is slow: close on the jar
      st.cam = camKeys([{ f: 231, pos: V(JAR[0] + 0.1, 1.2, -1.75), look: V(JAR[0], 1.08, JAR[2]), fov: 44 }, { f: 292, pos: V(JAR[0] + 0.1, 1.19, -1.95), look: V(JAR[0], 1.08, JAR[2]), fov: 43 }], f, 0);
      st.focus = jarFocus(); st.cInf = 7; break;
    case 5: // wants gut-friendly snacks TODAY — impatient
      st.cam = counterCam(293, 369, 0.4, 0.15, 48);
      priya({ expr: f < 330 ? 'nervous' : 'stern', facing: f < 330 ? -1 : 0, look: f < 330 ? -0.6 : 0, hands: [handAt(-0.2, 1.0), handAt(0.2, 1.0)] }); st.focus = st.cam.pos.distanceTo(V(PX, 1.2, PZ)); st.cInf = 4; st.kick = jolt(f, 352, 5); break;
    case 6: // phone
      st.cam = counterCam(370, 667, 0.5, 0.05, 48);
      priya({ prop: 'phone', expr: f > 620 ? 'grin' : 'smile', facing: 0, look: 0.1 });
      st.focus = st.cam.pos.distanceTo(V(PX, 1.2, PZ)); st.cInf = f < 385 ? 4 : 4 + 12 * smooth((f - 385) / 12); st.flash = f < 376 ? 1 - (f - 370) / 6 : 0;
      if (f > 655) st.cInf = 16 - 12 * smooth((f - 655) / 10); break;
    case 7: // groceries done, Gerald still hasn't bubbled
      st.cam = camKeys([{ f: 668, pos: V(-2.05, 1.55, 1.2), look: V(-2.05, 1.05, -2.8), fov: 50 }, { f: 775, pos: V(-2.05, 1.54, 0.95), look: V(-2.05, 1.06, -2.8), fov: 49 }], f, 0);
      st.haul = true; priya({ prop: 'bag2', expr: 'grin', facing: -1, look: -0.5 }, -1.85, PZ);
      st.focus = st.cam.pos.distanceTo(V(-1.6, 1.15, -2.7)); st.cInf = 3; st.flash = f < 674 ? 1 - (f - 668) / 6 : 0; break;
    case 8: // goodnight, Gerald
      st.cam = camKeys([{ f: 776, pos: V(ox - 2.22, 1.55, 1.2), look: V(ox - 2.22, 1.05, -2.8), fov: 48 }, { f: 911, pos: V(ox - 2.22, 1.53, 0.85), look: V(ox - 2.22, 1.06, -2.8), fov: 47 }], f, 0);
      priya({ expr: f < 838 ? 'smile' : 'neutral', facing: -1, look: -0.6, wave: f > 786 && f < 836 ? 1 : 0 }, PX, PZ, PJ);
      st.focus = jarFocus(); st.cInf = 4; st.flash = f < 782 ? 1 - (f - 776) / 6 : 0; break;
  }
  return st;
}
