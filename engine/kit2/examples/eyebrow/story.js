// The Auntie Eyebrow Test — shot plan (30 fps), home (day) at origin.
import { clamp01, smooth, easeOut, V, camKeys, blinkAt, jolt, handAt, biteK, chewing } from './kit.js';
export const TOTAL = 1032;
const NOOR = { jacket: '#e07a9a', pants: '#3b3f52', boots: '#5a3b2a', hat: 'bonnet', hatCol: '#f4d35e', hatCol2: '#e0b43a', hair: '#2a1a12', skin: '#c99067', collar: '#fff1d6' };
const AUNTIE = { jacket: '#2a9d8f', pants: '#2f3448', boots: '#3b2a24', hat: 'bonnet', hatCol: '#7a3b6f', hatCol2: '#5a2a52', hair: '#2a1a12', skin: '#b07a52', glasses: true, collar: '#f4f1ea', build: 'stout' };
export const SHOTS = [
  { id: 1, a: 0, b: 88, food: ['dinner'] }, { id: 2, a: 89, b: 135, food: ['dinner'] }, { id: 3, a: 136, b: 250, food: ['dinner'] }, { id: 4, a: 251, b: 330, food: ['dinner'] },
  { id: 5, a: 331, b: 470, food: ['dinner'] }, { id: 6, a: 471, b: 825, food: ['dinner'] }, { id: 7, a: 826, b: 967, food: ['dessert'] }, { id: 8, a: 968, b: 1031, food: ['dessert'] },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
const SEATZ = -0.62, SEAT = 0.51, AX = -0.55, NX = 0.5, NZ = -0.55;
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'home', food: s.food, actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null };
  const auntie = (op) => st.actors.push({ id: 'auntie', o: AUNTIE, view: 'front', x: AX, y: 0, z: SEATZ, blob: 0.4, op: { mode: 'sit', seat: SEAT, seed: 31, blink: blinkAt(f, 5), ...op } });
  const noor = (op, x = NX, z = NZ) => st.actors.push({ id: 'noor', o: NOOR, view: 'front', x, y: 0, z, blob: 0.45, op: { mode: 'stand', seed: 8, blink: blinkAt(f, 2), ...op } });
  const wide = (a, b) => camKeys([{ f: a, pos: V(0.0, 1.65, 3.7), look: V(0.0, 1.05, -0.6), fov: 48 }, { f: b, pos: V(0.0, 1.63, 3.4), look: V(0.0, 1.06, -0.6), fov: 47 }], f, 0);
  switch (s.id) {
    case 1: // Noor arrives with dessert; Auntie at the table
      st.cam = wide(0, 88); noor({ prop: 'bag2', expr: 'smile', facing: -1, look: -0.5 }); auntie({ expr: 'neutral', facing: 1, look: 0.6 });
      st.focus = st.cam.pos.distanceTo(V(0.3, 1.1, -0.6)); st.cInf = 3; break;
    case 2: // Auntie is watching
      st.cam = camKeys([{ f: 89, pos: V(AX + 0.05, 1.35, 2.1), look: V(AX, 1.02, -0.6), fov: 46 }, { f: 135, pos: V(AX + 0.05, 1.34, 1.85), look: V(AX, 1.03, -0.6), fov: 45 }], f, 0);
      auntie({ expr: 'stern', facing: 1, look: 0.8 }); st.focus = st.cam.pos.distanceTo(V(AX, 1.0, -0.6)); st.cInf = 5; break;
    case 3: case 4: // gummy bears / marshmallows, held up
      st.cam = camKeys([{ f: s.a, pos: V(NX - 0.05, 1.5, 2.1), look: V(NX, 1.08, NZ), fov: 48 }, { f: s.b, pos: V(NX - 0.05, 1.49, 1.85), look: V(NX, 1.09, NZ), fov: 47 }], f, 0);
      noor({ prop: s.id === 3 ? 'chips' : 'bag2', expr: f > s.a + 40 ? 'nervous' : 'neutral', facing: 0, look: f > s.a + 40 ? -0.6 : 0.1 });
      st.focus = st.cam.pos.distanceTo(V(NX, 1.2, NZ)); st.cInf = 5; break;
    case 5: { // the eyebrow
      st.cam = camKeys([{ f: 331, pos: V(AX + 0.05, 1.33, 1.6), look: V(AX, 1.05, -0.6), fov: 44 }], f, 0);
      auntie({ expr: f < 343 ? 'stern' : 'onebrow', facing: 0, look: 0.2, headTilt: f > 343 ? 3 * Math.sin((f - 343) * 0.12) : 0 });
      st.focus = st.cam.pos.distanceTo(V(AX, 1.05, -0.6)); st.cInf = 6; st.kick = jolt(f, 369, 5); break;
    }
    case 6: // Noor opens Fitnibz
      st.cam = camKeys([{ f: 471, pos: V(0.4, 1.55, 2.3), look: V(0.4, 1.08, -0.6), fov: 46 }, { f: 825, pos: V(0.4, 1.53, 1.85), look: V(0.4, 1.1, -0.6), fov: 45 }], f, 0);
      noor({ prop: 'phone', expr: f > 790 ? 'grin' : 'smile', facing: 0, look: 0.1 }); auntie({ expr: 'onebrow', facing: 1, look: 0.6 });
      st.focus = st.cam.pos.distanceTo(V(0.6, 1.0, -0.6)); st.cInf = f < 490 ? 4 : 4 + 12 * smooth((f - 490) / 12); st.flash = f < 477 ? 1 - (f - 471) / 6 : 0;
      if (f > 810) st.cInf = 16 - 12 * smooth((f - 810) / 10); break;
    case 7: { // Auntie takes one bite. Then another.
      st.cam = camKeys([{ f: 826, pos: V(AX + 0.15, 1.38, 2.05), look: V(AX + 0.05, 0.98, -0.5), fov: 46 }, { f: 967, pos: V(AX + 0.15, 1.36, 1.8), look: V(AX + 0.05, 0.99, -0.5), fov: 45 }], f, 0);
      const bites = [856, 884, 912], k = biteK(f, bites, 6, 7, 7);
      auntie({ prop: 'baklava', hands: [null, handAt(0.16 - 0.1 * k, 0.83 + 0.15 * k)], overHead: k > 0.05, expr: k > 0.6 ? 'shock' : chewing(f, bites) ? 'smile' : f > 930 ? 'grin' : 'onebrow', facing: 0, look: 0.1 });
      st.focus = st.cam.pos.distanceTo(V(AX, 1.0, -0.5)); st.cInf = 5; st.flash = f < 832 ? 1 - (f - 826) / 6 : 0; break;
    }
    case 8: // quietly asks for the app
      st.cam = camKeys([{ f: 968, pos: V(0.0, 1.6, 3.4), look: V(0.0, 1.06, -0.6), fov: 48 }, { f: 1031, pos: V(0.0, 1.58, 3.1), look: V(0.0, 1.07, -0.6), fov: 47 }], f, 0);
      auntie({ prop: 'phone', expr: 'smile', facing: 1, look: 0.7, headTilt: 4 }); noor({ expr: 'grin', facing: -1, look: -0.6 });
      st.focus = st.cam.pos.distanceTo(V(0.1, 1.05, -0.6)); st.cInf = 4; break;
  }
  return st;
}
