// Kev Misses Chips — shot plan (30 fps), night home set at origin.
import { clamp01, smooth, easeOut, V, camKeys, blinkAt, jolt, handAt, biteK, chewing } from './kit.js';
export const TOTAL = 925;
const KEV = { jacket: '#e8833a', pants: '#2f3448', boots: '#3b2a24', hat: 'cap', cap: '#2a9d8f', hair: '#3a2418', skin: '#d9a37a', collar: '#fff1d6' };
const PAL1 = { jacket: '#4f8fd6', pants: '#3b3f52', boots: '#f4f1ea', hat: 'pony', hair: '#c9853a', skin: '#f1c9a5' };
const PAL2 = { jacket: '#56a85e', pants: '#2b2e36', boots: '#3b2a24', hat: 'hair', hair: '#1f1612', skin: '#8d5a3b' };
const T = 0.77, SEATZ = -0.62, SEAT = 0.51;
export const XL = [-0.32, T, -0.12];
export const SHOTS = [
  { id: 1, a: 0, b: 116 }, { id: 2, a: 117, b: 175 }, { id: 3, a: 176, b: 268 }, { id: 4, a: 269, b: 341 }, { id: 5, a: 342, b: 419 },
  { id: 6, a: 420, b: 472 }, { id: 7, a: 473, b: 745 }, { id: 8, a: 746, b: 803 }, { id: 9, a: 804, b: 846 }, { id: 10, a: 847, b: 924 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'home', food: [], actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, xl: null, quest: null, burst: 0 };
  const sit = (id, o, seed, op, x, z = SEATZ) => st.actors.push({ id, o, view: 'front', x, y: 0, z, blob: 0.4, op: { mode: 'sit', seat: SEAT, seed, blink: blinkAt(f, seed % 5), ...op } });
  const kev = (op, x = 0) => sit('kev', KEV, 7, op, x);
  const rest = [handAt(-0.12, 0.8), handAt(0.12, 0.8)];
  const pals = (op1 = {}, op2 = {}) => { sit('p1', PAL1, 11, { expr: 'smile', facing: 0.5, look: 0.4, hands: rest, ...op1 }, -0.55); sit('p2', PAL2, 17, { expr: 'smile', facing: -0.5, look: -0.4, hands: rest, ...op2 }, 0.55); };
  const cam = (a, b, p0, p1, l, fov = 46) => camKeys([{ f: a, pos: p0, look: l, fov }, { f: b, pos: p1, look: l.clone(), fov }], f, 0);
  const wide = () => cam(s.a, s.b, V(0.05, 1.55, 3.2), V(0.05, 1.54, 2.95), V(0, 1.02, -0.7), 48);
  const solo = () => cam(s.a, s.b, V(0.15, 1.5, 2.6), V(0.15, 1.49, 2.4), V(0.0, 1.0, -0.5), 46);
  switch (s.id) {
    case 1: // day 9, misses chips
      st.cam = solo(); kev({ expr: f < 70 ? 'neutral' : 'pained', facing: 0, look: 0, hands: [handAt(-0.1, 0.86), handAt(0.1, 0.86)] });
      st.focus = st.cam.pos.distanceTo(V(0, 1.0, -0.5)); st.cInf = 4; break;
    case 2: // dreams about chips
      st.cam = solo(); kev({ expr: 'relief', blink: 1, facing: 0, look: 0, headTilt: 4 * Math.sin(f * 0.12), hands: rest });
      st.focus = st.cam.pos.distanceTo(V(0, 1.0, -0.5)); st.cInf = 4; st.tint = 0; break;
    case 3: { // game night: a friend opens the XL bag
      st.cam = wide(); st.xl = { p: XL };
      const reach = smooth((f - 212) / 10) * (1 - smooth((f - 258) / 10));
      pals({ expr: f > 248 ? 'laugh' : 'grin', hands: [handAt(-0.12, 0.8), handAt(0.12 + 0.11 * reach, 0.8 + 0.27 * reach)] }, { expr: 'grin' });
      kev({ expr: f > 248 ? 'shock' : 'smile', facing: -0.4, look: -0.6, hands: rest });
      st.burst = f >= 248 && f < 268 ? f - 248 : 0;
      st.focus = st.cam.pos.distanceTo(V(0, 1.0, -0.6)); st.cInf = 3; st.flash = f < 182 ? 0.6 * (1 - (f - 176) / 6) : 0; st.kick = jolt(f, 248, 5); break;
    }
    case 4: case 5: // stares at it like a lost love / 15 g carbs
      st.cam = s.id === 4 ? cam(269, 341, V(-0.55, 1.15, 1.6), V(-0.55, 1.15, 1.45), V(-0.15, 1.0, -0.4), 46) : cam(342, 419, V(-0.2, 1.5, 2.5), V(-0.2, 1.49, 2.35), V(-0.15, 1.0, -0.4), 46);
      st.xl = { p: XL };
      kev({ expr: s.id === 4 ? 'relief' : f > 360 ? 'shock' : 'relief', facing: -0.5, look: -0.7, hands: rest, headTilt: s.id === 4 ? 6 : 0 });
      if (s.id === 5) pals({}, { expr: 'grin' });
      st.focus = st.cam.pos.distanceTo(V(-0.1, 1.0, -0.4)); st.cInf = 5; st.kick = s.id === 5 ? jolt(f, 362, 5) : 0; break;
    case 6: // sits on his hands
      st.cam = solo(); st.xl = { p: XL };
      kev({ expr: 'stern', facing: 0, look: -0.3, hands: [handAt(-0.16, 0.52), handAt(0.16, 0.52)], headTilt: f > 446 ? 2 * Math.sin(f * 0.9) : 0 });
      st.focus = st.cam.pos.distanceTo(V(0, 1.0, -0.5)); st.cInf = 4; st.kick = jolt(f, 446, 5); break;
    case 7: // the phone
      st.cam = cam(473, 745, V(0.05, 1.55, 3.3), V(0.05, 1.53, 3.0), V(0, 1.0, -0.8), 50); st.xl = { p: XL };
      kev({ prop: 'phone', expr: f > 700 ? 'grin' : 'smile', facing: 0, look: 0.1 }); pals();
      st.focus = st.cam.pos.distanceTo(V(0, 1.05, -0.65)); st.cInf = f < 486 ? 4 : 4 + 12 * smooth((f - 486) / 12);
      st.flash = f < 479 ? 1 - (f - 473) / 6 : 0; if (f > 733) st.cInf = 16 - 12 * smooth((f - 733) / 10); break;
    case 8: { // crunch restored
      st.cam = solo(); st.quest = { p: [0.28, T, -0.15] };
      const bites = [756, 784], k = biteK(f, bites, 6, 6, 7);
      kev({ prop: 'chip1', expr: k > 0.6 ? 'shock' : chewing(f, bites) ? 'grin' : 'smile', facing: 0, look: 0.1, hands: [handAt(-0.12, 0.8), handAt(0.18 - 0.14 * k, 0.9 + 0.17 * k)], overHead: k > 0.05 });
      st.focus = st.cam.pos.distanceTo(V(0, 1.0, -0.5)); st.cInf = 4; st.flash = f < 751 ? 0.6 * (1 - (f - 746) / 5) : 0; break;
    }
    case 9: { // friends try one
      st.cam = wide(); st.quest = { p: [0.02, T, -0.15] };
      const k = biteK(f, [812], 6, 6, 7), k2 = biteK(f, [818], 6, 6, 7);
      pals({ prop: 'chip1', expr: k > 0.6 ? 'shock' : chewing(f, [812]) ? 'grin' : 'smile', hands: [handAt(-0.12, 0.8), handAt(0.15 - 0.11 * k, 0.9 + 0.17 * k)], overHead: k > 0.05 },
        { prop: 'chip1', expr: k2 > 0.6 ? 'shock' : chewing(f, [818]) ? 'grin' : 'smile', hands: [handAt(-0.12, 0.8), handAt(0.15 - 0.11 * k2, 0.9 + 0.17 * k2)], overHead: k2 > 0.05 });
      kev({ expr: f > 826 ? 'nervous' : 'smile', facing: 0, look: 0, hands: rest });
      st.focus = st.cam.pos.distanceTo(V(0, 1.0, -0.6)); st.cInf = 3; break;
    }
    case 10: { // Kev guards his chips
      st.cam = wide(); st.quest = { p: [0.0, 0.92, -0.48] };
      kev({ expr: 'stern', facing: 0, look: f % 40 < 20 ? -0.7 : 0.7, hands: [handAt(-0.1, 1.02), handAt(0.1, 1.02)] });
      pals({ expr: 'grin', hands: [handAt(-0.12, 0.8), handAt(0.2, 0.95)] }, { expr: 'grin', hands: [handAt(-0.2, 0.95), handAt(0.12, 0.8)] });
      st.focus = st.cam.pos.distanceTo(V(0, 1.0, -0.6)); st.cInf = 3; st.flash = f < 853 ? 0.5 * (1 - (f - 847) / 6) : 0; break;
    }
  }
  return st;
}
