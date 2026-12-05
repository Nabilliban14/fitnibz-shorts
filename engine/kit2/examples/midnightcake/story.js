// Dana vs. the Midnight Cake — shot plan (30 fps), night home set at origin.
import { clamp01, smooth, easeOut, V, camKeys, blinkAt, jolt, handAt, biteK, chewing } from './kit.js';
export const TOTAL = 968;
const DANA = { jacket: '#7f8fd6', pants: '#5a6ab0', boots: '#f4f1ea', hat: 'pony', hair: '#4a2c20', skin: '#f1c9a5', collar: '#ffffff', buttons: true };
export const SHOTS = [
  { id: 1, a: 0, b: 110 }, { id: 2, a: 111, b: 190 }, { id: 3, a: 191, b: 282 }, { id: 4, a: 283, b: 355 }, { id: 5, a: 356, b: 418 },
  { id: 6, a: 419, b: 725 }, { id: 7, a: 726, b: 787 }, { id: 8, a: 788, b: 830 }, { id: 9, a: 831, b: 895 }, { id: 10, a: 896, b: 967 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
const DX = 0.62, DZ = -2.0, OPEN = 0.9, SEATZ = -0.62, SEAT = 0.51;
const handle = (th) => [1.8 - 0.82 * Math.cos(th) + 0.09 * Math.sin(th), -2.65 + 0.82 * Math.sin(th) + 0.09 * Math.cos(th)];
const doorAt = (f, keys) => { let a = 0; for (const [f0, f1, from, to] of keys) { if (f >= f0) a = from + (to - from) * smooth((f - f0) / (f1 - f0)); } return a; };
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'home', food: [], actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, door: 0 };
  const dana = (op, x, z, extra = {}) => st.actors.push({ id: 'dana', o: DANA, view: 'front', x, y: 0, z, blob: 0.45, op: { mode: 'stand', seed: 3, blink: blinkAt(f, 1), ...op }, ...extra });
  const fridgeCam = (a, b) => camKeys([{ f: a, pos: V(0.72, 1.95, 0.7), look: V(1.0, 0.98, -2.5), fov: 50 }, { f: b, pos: V(0.73, 1.93, 0.45), look: V(1.0, 0.99, -2.5), fov: 49 }], f, 0);
  // hand on the handle while the door moves; free otherwise
  const doorHand = (on) => { if (!on) return null; const [hx, hz] = handle(st.door); return handAt(hx - DX, 0.88); };
  switch (s.id) {
    case 1: // 11 p.m., stomach complaint
      st.cam = camKeys([{ f: 0, pos: V(-1.75, 1.45, 0.9), look: V(-2.0, 1.05, -1.7), fov: 48 }, { f: 110, pos: V(-1.78, 1.43, 0.55), look: V(-2.0, 1.06, -1.7), fov: 47 }], f, 0);
      dana({ expr: f < 70 ? 'neutral' : 'pained', facing: 0, look: 0, hands: f > 60 ? [handAt(-0.1, 0.92), handAt(0.12, 0.88)] : null }, -2.0, -1.7);
      st.focus = st.cam.pos.distanceTo(V(-2.0, 1.1, -1.7)); st.cInf = 4; st.kick = jolt(f, 86, 5); break;
    case 2: // the fridge
      st.cam = camKeys([{ f: 111, pos: V(1.0, 1.35, -0.2), look: V(1.35, 1.0, -2.65), fov: 50 }, { f: 190, pos: V(1.1, 1.3, -1.0), look: V(1.35, 1.0, -2.65), fov: 48 }], f, 0, easeOut);
      st.focus = st.cam.pos.distanceTo(V(1.35, 1.0, -2.65)); st.cInf = 4; break;
    case 3: { // she opens the door; the cake says hi
      st.cam = fridgeCam(191, 282);
      st.door = doorAt(f, [[198, 214, 0, OPEN]]);
      dana({ expr: f < 258 ? 'neutral' : 'shock', facing: 1, look: 0.6, hands: [null, doorHand(f < 222)] }, DX, DZ);
      st.focus = st.cam.pos.distanceTo(V(1.1, 1.0, -2.3)); st.cInf = 5; st.kick = jolt(f, 259, 5); break;
    }
    case 4: { // closes it, opens it again
      st.cam = fridgeCam(283, 355);
      st.door = doorAt(f, [[0, 1, OPEN, OPEN], [288, 299, OPEN, 0], [318, 330, 0, OPEN]]);
      const on = (f < 304) || (f > 313 && f < 336);
      dana({ expr: f < 310 ? 'stern' : 'nervous', facing: 1, look: 0.6, hands: [null, doorHand(on)] }, DX, DZ);
      st.focus = st.cam.pos.distanceTo(V(1.1, 1.0, -2.3)); st.cInf = 5; break;
    }
    case 5: // negotiations
      st.cam = camKeys([{ f: 356, pos: V(0.75, 1.85, 0.2), look: V(1.0, 1.02, -2.5), fov: 48 }, { f: 418, pos: V(0.76, 1.83, -0.05), look: V(1.0, 1.03, -2.5), fov: 47 }], f, 0);
      st.door = OPEN;
      dana({ expr: 'stern', facing: 1, look: 0.7, hands: [handAt(0.1, 1.08), handAt(-0.1, 1.1)] }, DX, DZ);
      st.focus = st.cam.pos.distanceTo(V(1.0, 1.0, -2.3)); st.cInf = 5; break;
    case 6: // phone at the table
      st.cam = camKeys([{ f: 419, pos: V(0.05, 1.5, 2.4), look: V(0, 1.02, -0.6), fov: 46 }, { f: 725, pos: V(0.05, 1.48, 1.9), look: V(0, 1.04, -0.6), fov: 45 }], f, 0);
      dana({ mode: 'sit', seat: SEAT, prop: 'phone', expr: f > 690 ? 'grin' : 'smile', facing: 0, look: 0.1 }, 0, SEATZ);
      st.focus = st.cam.pos.distanceTo(V(0, 1.0, -0.6)); st.cInf = f < 432 ? 4 : 4 + 12 * smooth((f - 432) / 12); st.flash = f < 425 ? 1 - (f - 419) / 6 : 0;
      if (f > 712) st.cInf = 16 - 12 * smooth((f - 712) / 10); break;
    case 7: { // eats the pudding
      st.cam = camKeys([{ f: 726, pos: V(0.1, 1.3, 1.5), look: V(0.02, 0.98, -0.5), fov: 46 }, { f: 787, pos: V(0.1, 1.29, 1.3), look: V(0.02, 0.99, -0.5), fov: 45 }], f, 0);
      st.pudding = true; const bites = [738, 760], k = biteK(f, bites, 6, 6, 7);
      dana({ mode: 'sit', seat: SEAT, prop: 'spoon', hands: [null, handAt(0.14 - 0.1 * k, 0.83 + 0.16 * k)], overHead: k > 0.05, expr: k > 0.6 ? 'shock' : chewing(f, bites) ? 'smile' : 'grin', facing: 0, look: 0.1 }, 0, SEATZ);
      st.focus = st.cam.pos.distanceTo(V(0, 1.0, -0.5)); st.cInf = 5; st.flash = f < 730 ? 0.6 * (1 - (f - 726) / 4) : 0; break;
    }
    case 8: case 10: // the cake, untouched / filing its complaint
      st.cam = camKeys([{ f: s.a, pos: V(0.85, 1.22, -1.45), look: V(1.3, 0.98, -2.5), fov: 44 }, { f: s.b, pos: V(0.9, 1.2, -1.65), look: V(1.32, 0.98, -2.5), fov: 43, roll: s.id === 10 ? -3 : 0 }], f, 0);
      st.door = OPEN; st.focus = st.cam.pos.distanceTo(V(1.32, 0.95, -2.5)); st.cInf = 6; st.kick = s.id === 10 ? jolt(f, 912, 5) : 0; break;
    case 9: // stomach drops the complaint
      st.cam = camKeys([{ f: 831, pos: V(0.08, 1.45, 2.2), look: V(0, 1.0, -0.6), fov: 46 }, { f: 895, pos: V(0.08, 1.44, 1.95), look: V(0, 1.01, -0.6), fov: 45 }], f, 0);
      st.pudding = true;
      dana({ mode: 'sit', seat: SEAT, expr: 'grin', facing: 0, look: 0, hands: [handAt(-0.1, 0.8), handAt(0.1, 0.78)], headTilt: 3 }, 0, SEATZ);
      st.focus = st.cam.pos.distanceTo(V(0, 1.0, -0.6)); st.cInf = 4; break;
  }
  return st;
}
