// Dana and the Cookie Jar — shot plan (30 fps). Night kitchen; Dana at the counter, cookie jar on her left.
import { clamp01, smooth, V, camKeys, blinkAt, jolt, handAt, biteK, chewing, biteHand } from './kit.js';
import { JAR } from './world.js';
export const TOTAL = 853;
const DANA = { jacket: '#7f8fd6', pants: '#5a6ab0', boots: '#f4f1ea', hat: 'pony', hair: '#4a2c20', skin: '#f1c9a5', collar: '#ffffff', buttons: true };
export const SHOTS = [
  { id: 1, a: 0, b: 97 }, { id: 2, a: 98, b: 228 }, { id: 3, a: 229, b: 290 }, { id: 4, a: 291, b: 404 },
  { id: 5, a: 405, b: 739 }, { id: 6, a: 740, b: 790 }, { id: 7, a: 791, b: 852 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const PX = -2.0, PZ = -2.5;
export const SLEEVE_BITES = []; for (let t = 296; t < 372; t += 10) SLEEVE_BITES.push(t);
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'night', food: [], actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, sleeve: s.id <= 4, qbox: s.id >= 6 };
  const OP = { mode: 'stand', seed: 3, facing: 0 };
  const dana = (op) => st.actors.push({ id: 'dana', o: DANA, view: 'front', x: PX, y: 0, z: PZ, op: { ...OP, blink: blinkAt(f, 1), ...op } });
  const bite = (bites, prop, up = 6, hold = 6, down = 7) => { const k = biteK(f, bites, up, hold, down);
    return { prop, overHead: true, hands: [handAt(-0.14, 0.86), biteHand(DANA, { ...OP, prop }, k, [0.17, 1.0], prop, 0)], expr: k > 0.6 ? 'shock' : chewing(f, bites) ? 'smile' : 'grin', k }; };
  const cc = (a, b, z0, z1, fov = 48, x = -2.22) => camKeys([{ f: a, pos: V(x, 1.55, z0), look: V(x, 1.05, -2.8), fov }, { f: b, pos: V(x, 1.54, z1), look: V(x, 1.06, -2.8), fov: fov - 1 }], f, 0);
  const pf = () => st.cam.pos.distanceTo(V(PX, 1.2, PZ));
  switch (s.id) {
    case 1: // cutting; the cookie jar knows her name
      st.cam = cc(0, 97, 1.35, 1.15);
      dana({ expr: f < 55 ? 'smile' : 'nervous', facing: -0.6, look: -0.6, hands: [handAt(-0.14, 0.86), handAt(0.14, 0.86)] });
      st.focus = pf(); st.cInf = 3; break;
    case 2: // two cookies: 140 cal, 1 g protein
      st.cam = cc(98, 228, 1.0, 0.85, 48, -1.95);
      dana({ prop: 'cookie', expr: f > 195 ? 'nervous' : 'smile', facing: 0.2, look: 0.4, overHead: true, hands: [handAt(-0.14, 0.86), handAt(0.2, 0.95 + 0.17 * smooth((f - 102) / 10))] });
      st.focus = pf(); st.cInf = 4; st.flash = f < 103 ? 0.5 * (1 - (f - 98) / 5) : 0; break;
    case 3: // never eaten two
      st.cam = cc(229, 290, 1.0, 0.85, 48, -1.95);
      dana(bite([238, 262], 'cookie'));
      st.focus = pf(); st.cInf = 4; break;
    case 4: { // eats the sleeve (8 quick bites); hungry again
      st.cam = cc(291, 404, 1.2, 1.0, 48, -1.9);
      const e = bite(SLEEVE_BITES, 'cookie', 3, 2, 3);
      dana(f < 375 ? e : { expr: 'nervous', look: 0.3, hands: [handAt(-0.1, 0.95), handAt(0.1, 0.95)] });
      st.focus = pf(); st.cInf = 4; st.kick = jolt(f, 378, 6); break;
    }
    case 5: // phone
      st.cam = cc(405, 739, 1.55, 1.15);
      dana({ prop: 'phone', expr: f > 690 ? 'grin' : 'smile', look: 0.1 });
      st.focus = pf(); st.cInf = f < 420 ? 4 : 4 + 12 * smooth((f - 420) / 12); st.flash = f < 411 ? 1 - (f - 405) / 6 : 0;
      if (f > 726) st.cInf = 16 - 12 * smooth((f - 726) / 10); break;
    case 6: // one cookie; Dana is done
      st.cam = cc(740, 790, 1.0, 0.85, 48, -1.95);
      { const e = bite([744], 'qcookie'); dana(f < 762 ? e : { prop: 'qcookie', overHead: true, expr: 'grin', look: 0.2, hands: [handAt(-0.14, 0.86), handAt(0.17, 1.0)] }); }
      st.focus = pf(); st.cInf = 4; st.flash = f < 745 ? 0.6 * (1 - (f - 740) / 5) : 0; break;
    case 7: // the cookie jar files a complaint
      st.cam = camKeys([{ f: 791, pos: V(JAR[0] + 0.12, 1.2, -1.85), look: V(JAR[0], 1.08, JAR[2]), fov: 44 }, { f: 852, pos: V(JAR[0] + 0.1, 1.19, -2.0), look: V(JAR[0], 1.08, JAR[2]), fov: 43 }], f, 0);
      st.focus = st.cam.pos.distanceTo(V(JAR[0], 1.08, JAR[2])); st.cInf = 7; st.flash = f < 796 ? 0.5 * (1 - (f - 791) / 5) : 0; break;
  }
  return st;
}
