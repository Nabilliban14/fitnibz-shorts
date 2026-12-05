// The 10-Minute Vegan Pit Stop — shot plan.
import { clamp01, smooth, easeOut, backOut, V, camKeys, blinkAt, jolt, walkX, handAt } from './kit.js';
export const TOTAL = 1061;
const JESS = { jacket: '#56a85e', pants: '#3b3f52', boots: '#f4f1ea', hat: 'pony', hair: '#c9853a', skin: '#f1c9a5' };
const F1 = { jacket: '#4f8fd6', pants: '#2f3448', boots: '#ffffff', hat: 'cap', cap: '#e8483f', skin: '#c99067' };
const F2 = { jacket: '#f2a02c', pants: '#3b3f52', boots: '#3b2a24', hat: 'hair', hair: '#2a1a12', skin: '#8d5a3b' };
const F3 = { jacket: '#c39be0', pants: '#2f3448', boots: '#3b2a24', hat: 'pony', hair: '#3a2418', skin: '#ffe2c2', glasses: true };
export const SHOTS = [
  { id: 1, a: 0, b: 90 }, { id: 2, a: 91, b: 131 }, { id: 3, a: 132, b: 275 }, { id: 4, a: 276, b: 345 }, { id: 5, a: 346, b: 435 },
  { id: 6, a: 436, b: 530 }, { id: 7, a: 531, b: 575 }, { id: 8, a: 576, b: 862 }, { id: 9, a: 863, b: 925 }, { id: 10, a: 926, b: 1060 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'aisle', actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null };
  const P = (id, o, x, z, op, extra = {}) => st.actors.push({ id, o, view: 'front', x, y: 0, z, op: { mode: 'stand', blink: blinkAt(f, id.length), ...op }, ...extra });
  const shelfCam = (a, b, dx = 0) => camKeys([{ f: a, pos: V(0.55 + dx, 1.5, 2.4), look: V(-0.4, 1.0, -1.6), fov: 47 }, { f: b, pos: V(0.5 + dx, 1.48, 2.1), look: V(-0.4, 1.02, -1.6), fov: 46 }], f, 0);
  switch (s.id) {
    case 1: { // the gang walks in down the aisle
      const z = walkX(f, 0, 90, -4.6, -1.6);
      st.cam = camKeys([{ f: 0, pos: V(0.1, 1.55, 2.4), look: V(0, 1.05, -3), fov: 48 }, { f: 90, pos: V(0.1, 1.5, 2.0), look: V(0, 1.05, -2.5), fov: 47 }], f, 0);
      const ph = (f / 30) * 0.95;
      P('jess', JESS, -0.25, z, { mode: 'march', phase: ph, expr: 'smile', seed: 2 });
      P('f1', F1, 0.45, z - 0.5, { mode: 'march', phase: ph + 0.3, expr: 'neutral', seed: 4 });
      P('f2', F2, -0.75, z - 0.8, { mode: 'march', phase: ph + 0.6, expr: 'neutral', seed: 7 });
      P('f3', F3, 0.15, z - 1.1, { mode: 'march', phase: ph + 0.15, expr: 'smile', seed: 9 });
      st.focus = st.cam.pos.distanceTo(V(0, 1.2, z)); st.cInf = 2; break;
    }
    case 2:
      st.cam = camKeys([{ f: 91, pos: V(0.15, 1.45, 1.7), look: V(-0.1, 1.05, -1.6), fov: 46 }, { f: 131, pos: V(0.14, 1.45, 1.45), look: V(-0.1, 1.07, -1.6), fov: 45 }], f, 0, easeOut);
      P('jess', JESS, -0.1, -1.6, { expr: f > 110 ? 'grin' : 'smile', seed: 2, wave: f > 108 ? 1 : 0 });
      st.focus = st.cam.pos.distanceTo(V(-0.1, 1.4, -1.6)); st.cInf = 8; break;
    case 3: { // the three friends, starving; "not vegan, but whatever"
      st.cam = camKeys([{ f: 132, pos: V(0.0, 1.45, 2.7), look: V(0, 1.0, -1.8), fov: 50 }, { f: 275, pos: V(0.02, 1.44, 2.35), look: V(0, 1.02, -1.8), fov: 49 }], f, 0.0002);
      const wh = f > 214;
      P('f1', F1, -0.62, -1.75, { expr: wh ? 'whistle' : 'pained', seed: 4, headTilt: wh ? -6 : 3 * Math.sin(f * 0.3) });
      P('f2', F2, 0.0, -1.95, { expr: wh ? 'smile_closed' : 'dazed', seed: 7 });
      P('f3', F3, 0.62, -1.75, { expr: wh ? 'whistle' : 'pained', seed: 9, headTilt: wh ? 6 : -3 * Math.sin(f * 0.3) });
      st.focus = st.cam.pos.distanceTo(V(0, 1.3, -1.8)); st.cInf = 4; break;
    }
    case 4: case 5: case 6: {
      st.cam = shelfCam(s.a, s.b, s.id === 5 ? 0.15 : 0);
      P('jess', JESS, -0.35, -1.55, { expr: s.id === 4 ? (f > 318 ? 'shock' : 'neutral') : s.id === 5 ? (f > 390 ? 'stern' : 'neutral') : (f > 500 ? 'shock' : 'neutral'), seed: 2, facing: -1, look: -0.6 });
      P('f2', F2, 0.3, -2.7, { expr: 'pained', seed: 7, facing: -1, look: -0.4 });
      st.focus = st.cam.pos.distanceTo(V(-0.35, 1.35, -1.55)); st.cInf = 6;
      st.kick = jolt(f, s.id === 4 ? 320 : s.id === 5 ? 392 : 502); break;
    }
    case 7:
      st.cam = camKeys([{ f: 531, pos: V(0.1, 1.45, 1.3), look: V(-0.1, 1.1, -1.6), fov: 46, roll: 0 }, { f: 575, pos: V(0.1, 1.45, 1.0), look: V(-0.1, 1.12, -1.6), fov: 45, roll: -4 }], f, 0, easeOut);
      P('jess', JESS, -0.1, -1.6, { expr: 'nervous', seed: 2, headTilt: 4 * Math.sin(f * 0.7) });
      st.focus = st.cam.pos.distanceTo(V(-0.1, 1.4, -1.6)); st.cInf = 8; st.kick = jolt(f, 535); break;
    case 8:
      st.cam = camKeys([{ f: 576, pos: V(0.4, 1.45, 1.6), look: V(0.3, 1.1, -1.6), fov: 46 }, { f: 862, pos: V(0.4, 1.42, 1.3), look: V(0.3, 1.12, -1.6), fov: 45 }], f, 0);
      P('jess', JESS, -0.1, -1.6, { prop: 'phone', expr: f > 750 ? 'grin' : 'stern', seed: 2 });
      st.focus = st.cam.pos.distanceTo(V(-0.1, 1.4, -1.6)); st.cInf = f < 590 ? 8 : 8 + 9 * smooth((f - 590) / 12); break;
    case 9: { // pushing the cart up the aisle toward the camera, with a minute to spare
      const z = walkX(f, 863, 925, -2.4, -0.6);
      st.cartX = 0.0; st.cartZ = z + 0.62; // handle (on the cart's -z side) sits just in front of Jess
      st.cam = camKeys([{ f: 863, pos: V(1.0, 1.5, 2.8), look: V(0, 0.95, -1.2), fov: 48 }, { f: 925, pos: V(0.9, 1.48, 2.5), look: V(0, 0.98, -0.8), fov: 47 }], f, 0);
      P('jess', JESS, 0.0, z, { mode: 'march', phase: (f / 30) * 1.1, expr: 'laugh', seed: 2, hands: [handAt(-0.2, 0.98), handAt(0.2, 0.98)] });
      st.focus = st.cam.pos.distanceTo(V(0, 1.2, z)); st.cInf = 3; st.flash = f < 869 ? 1 - (f - 863) / 6 : 0; break;
    }
    case 10: { // friends finished everything
      st.cartZ = -7.5;
      st.cam = camKeys([{ f: 926, pos: V(0.0, 1.5, 2.9), look: V(0, 1.0, -1.6), fov: 54 }, { f: 1060, pos: V(0.02, 1.48, 2.5), look: V(0, 1.02, -1.6), fov: 53, roll: 2 }], f, 0);
      const chew = Math.floor(f / 6) % 2;
      P('jess', JESS, -0.55, -1.4, { expr: f > 990 ? 'shock' : 'neutral', seed: 2, facing: 1, look: 0.6 });
      P('f1', F1, -0.05, -2.1, { prop: 'chips', expr: chew ? 'grin' : 'smile_closed', seed: 4 });
      P('f2', F2, 0.38, -2.35, { prop: 'bag2', expr: f > 990 ? 'laugh' : chew ? 'smile_closed' : 'grin', seed: 7 });
      P('f3', F3, 0.68, -1.85, { prop: 'bag2', expr: chew ? 'smile_closed' : 'grin', seed: 9 });
      st.focus = st.cam.pos.distanceTo(V(0, 1.3, -1.7)); st.cInf = 3; st.kick = jolt(f, 1001); break;
    }
  }
  return st;
}
