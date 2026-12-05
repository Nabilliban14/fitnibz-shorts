// The Case of the Sneaky Sugar — shot plan.
import { clamp01, smooth, easeOut, backOut, V, camKeys, blinkAt, jolt, handAt } from './kit.js';
export const TOTAL = 921;
const RAY = { jacket: '#4f8fd6', pants: '#3b3f52', boots: '#3b2a24', hat: 'bald', hair: '#7a6a5a', skin: '#a86d4a', build: 'stout', moustache: '#8a8a8a', glasses: true, collar: '#ffffff' };
const RAYDET = { ...RAY, jacket: '#c9a36a', hat: 'fedora', hatCol: '#6b5038', collar: '#e9dcc6', lapel: true };
const LENA = { jacket: '#f2a02c', pants: '#2f3448', boots: '#f4f1ea', hat: 'pony', hair: '#2a1a12', skin: '#a86d4a' };
const H = 100;
export const SHOTS = [
  { id: 1, a: 0, b: 160 }, { id: 2, a: 161, b: 232 }, { id: 3, a: 233, b: 307 }, { id: 4, a: 308, b: 385 },
  { id: 5, a: 386, b: 725 }, { id: 6, a: 726, b: 772 }, { id: 7, a: 773, b: 870 }, { id: 8, a: 871, b: 920 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
const RX = H - 1.55, RZ = -2.35;
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'home', food: [], actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null };
  const ray = (op, o = RAY, x = RX, z = RZ, extra = {}) => st.actors.push({ id: 'ray', o, view: 'front', x, y: 0, z, op: { mode: 'stand', seed: 13, blink: blinkAt(f, 3), ...op }, ...extra });
  const ccam = (a, b, z0 = 0.9, z1 = 0.55) => camKeys([{ f: a, pos: V(H - 1.2, 1.5, z0), look: V(H - 1.75, 1.05, -2.6), fov: 46 }, { f: b, pos: V(H - 1.22, 1.48, z1), look: V(H - 1.75, 1.07, -2.6), fov: 45 }], f, 0);
  switch (s.id) {
    case 1: st.cam = ccam(0, 160, 1.3, 0.8); ray({ prop: 'juice', expr: f < 100 ? 'grin' : 'shock', facing: 0 }); st.focus = st.cam.pos.distanceTo(V(RX, 1.3, RZ)); st.cInf = 4; st.kick = jolt(f, 101); break;
    case 2: st.cam = ccam(161, 232, 1.0, 0.75); ray({ prop: 'bar', expr: f < 195 ? 'smile' : 'nervous' }); st.focus = st.cam.pos.distanceTo(V(RX, 1.3, RZ)); st.cInf = 5; st.kick = jolt(f, 196); break;
    case 3: // the jar on the counter, Ray leaning in
      st.cam = camKeys([{ f: 233, pos: V(H - 1.9, 1.5, 1.0), look: V(H - 1.9, 1.02, -2.7), fov: 46 }, { f: 307, pos: V(H - 1.9, 1.48, 0.65), look: V(H - 1.9, 1.04, -2.7), fov: 45, roll: 3 }], f, 0);
      ray({ expr: f > 280 ? 'shock' : 'stern', facing: -1, look: -0.6 }, RAY, H - 1.58, -2.4);
      st.focus = st.cam.pos.distanceTo(V(H - 2.35, 1.05, -3.0)); st.cInf = 8; st.tint = f > 283 ? 0.3 * (0.5 + 0.5 * Math.sin((f - 283) * 0.4)) : 0; st.kick = jolt(f, 283); break;
    case 4: st.cam = ccam(308, 385, 1.4, 1.1); ray({ prop: 'magnifier', expr: 'stern', facing: -1, look: -0.4 }); st.focus = st.cam.pos.distanceTo(V(RX, 1.3, RZ)); st.cInf = 6; break;
    case 5: // the daughter with the phone at the table
      st.cam = camKeys([{ f: 386, pos: V(H + 0.05, 1.55, 3.4), look: V(H, 0.98, -0.8), fov: 50 }, { f: 725, pos: V(H + 0.05, 1.52, 3.05), look: V(H, 1.0, -0.8), fov: 50 }], f, 0);
      st.actors.push({ id: 'lena', o: LENA, view: 'front', x: H - 0.55, y: 0, z: -0.62, blob: 0.4, op: { mode: 'sit', seat: 0.51, seed: 4, expr: 'smile', facing: 1, look: 0.5, blink: blinkAt(f, 2) } });
      st.actors.push({ id: 'ray', o: RAY, view: 'front', x: H + 0.55, y: 0, z: -0.62, blob: 0.4, op: { mode: 'sit', seat: 0.51, seed: 13, expr: f > 600 ? 'grin' : 'neutral', facing: -1, look: -0.5, blink: blinkAt(f, 3) } });
      st.focus = st.cam.pos.distanceTo(V(H, 1.05, -0.85)); st.cInf = f < 400 ? 4 : 4 + 12 * smooth((f - 400) / 12); st.flash = f < 392 ? 1 - (f - 386) / 6 : 0; break;
    case 6: st.cam = ccam(726, 772, 1.2, 0.9); ray({ prop: 'magnifier', expr: 'laugh', facing: 0 }); st.focus = st.cam.pos.distanceTo(V(RX, 1.3, RZ)); st.cInf = 5; st.kick = jolt(f, 737); break;
    case 7:
      st.cam = camKeys([{ f: 773, pos: V(H - 1.3, 1.45, 0.1), look: V(H - 2.0, 1.05, -2.8), fov: 46 }, { f: 870, pos: V(H - 1.35, 1.44, -0.25), look: V(H - 2.0, 1.07, -2.8), fov: 45 }], f, 0);
      ray({ prop: 'magnifier', expr: Math.floor(f / 20) % 2 ? 'stern' : 'neutral', facing: 1, look: 0.7, hands: [null, handAt(0.45 + 0.03 * Math.sin(f * 0.15), 0.98 + 0.03 * Math.sin(f * 0.11))], overHead: true }, RAY, H - 1.75, -2.5, { flip: true });
      st.focus = st.cam.pos.distanceTo(V(H - 1.9, 1.2, -2.7)); st.cInf = 6; break;
    case 8:
      st.cam = camKeys([{ f: 871, pos: V(H - 1.3, 1.5, 1.3), look: V(H - 1.75, 1.15, -2.6), fov: 46, roll: 0 }, { f: 920, pos: V(H - 1.35, 1.48, 0.7), look: V(H - 1.75, 1.2, -2.6), fov: 44, roll: 4 }], f, 0, easeOut);
      ray({ prop: 'magnifier', expr: 'grin', facing: 0, headTilt: 4 }, RAYDET);
      st.focus = st.cam.pos.distanceTo(V(RX, 1.4, RZ)); st.cInf = 6; st.flash = f < 877 ? 1 - (f - 871) / 6 : 0; break;
  }
  return st;
}
