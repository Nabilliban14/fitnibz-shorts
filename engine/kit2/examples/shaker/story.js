// The Shaker Bottle Quits — shot plan (30 fps). Gym at origin, home at x 100.
import { clamp01, smooth, easeOut, backOut, V, camKeys, blinkAt, jolt, handAt, biteK, chewing } from './kit.js';
import { TOP } from './world.js';
export const TOTAL = 960;
const MARCUS0 = { jacket: '#4f8fd6', pants: '#2f3448', boots: '#f4f1ea', hat: 'hair', hair: '#2a1a12', skin: '#c99067', bare: true, sleeve: true, muscle: 0 };
const MARCUS = (m = 0) => ({ ...MARCUS0, muscle: m, build: m > 0.5 ? 'stout' : 'adult' });
const H = 100;
export const SHOTS = [
  { id: 1, a: 0, b: 109, set: 'gym' }, { id: 2, a: 110, b: 155, set: 'gym' }, { id: 3, a: 156, b: 224, set: 'gym' },
  { id: 4, a: 225, b: 285, set: 'gym' }, { id: 5, a: 286, b: 325, set: 'gym' }, { id: 6, a: 326, b: 436, set: 'gym' },
  { id: 7, a: 437, b: 760, set: 'gym' }, { id: 8, a: 761, b: 846, set: 'home' }, { id: 9, a: 847, b: 959, set: 'gym' },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const MX = -0.5, MZ = -1.15, SX = 0.14, SZ = -1.02;
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: s.set, food: [], actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, shk: [SX, TOP, SZ, 0], suit: null };
  const marcus = (op, m = 0, x = MX, z = MZ, extra = {}) => st.actors.push({ id: 'marcus', o: MARCUS(m), view: 'front', x, y: 0, z, blob: 0.45, scale: 1 + 0.05 * m, op: { mode: 'stand', seed: 5, blink: blinkAt(f, 2), ...op }, ...extra });
  const two = (a, b, p0, p1, l, fov = 44) => camKeys([{ f: a, pos: p0, look: l, fov }, { f: b, pos: p1, look: l.clone().add(V(0, 0.01, 0)), fov: fov - 1 }], f, 0);
  switch (s.id) {
    case 1: // six shakes a day
      st.cam = two(0, 109, V(-0.15, 1.45, 2.4), V(-0.17, 1.44, 2.1), V(-0.25, 1.05, -1.1), 46);
      marcus({ expr: f < 86 ? 'smile' : 'grin', facing: 0.4, look: 0.4, hands: [handAt(-0.18, 0.98), handAt(0.18, 0.98)] });
      st.focus = st.cam.pos.distanceTo(V(-0.3, 1.1, -1.1)); st.cInf = 3; break;
    case 2: // the whole diet
      st.cam = two(110, 155, V(-0.2, 1.4, 1.9), V(-0.21, 1.39, 1.7), V(-0.28, 1.08, -1.1), 46);
      marcus({ expr: 'grin', facing: 0, look: 0, hands: [handAt(-0.18, 0.98), handAt(0.18, 0.98)] });
      st.focus = st.cam.pos.distanceTo(V(-0.2, 1.1, -1.1)); st.cInf = 4; break;
    case 3: // the shaker quits
      st.cam = two(156, 224, V(-0.2, 1.4, 1.85), V(-0.2, 1.39, 1.7), V(-0.2, 1.12, -1.1), 46);
      marcus({ expr: f < 204 ? 'neutral' : 'shock', facing: 0.6, look: 0.7 });
      st.shk[3] = f >= 204 && f < 214 ? 0.08 * Math.sin((f - 204) * 1.05) : 0;
      st.focus = st.cam.pos.distanceTo(V(SX, 1.05, SZ)); st.cInf = 5; st.kick = jolt(f, 205, 5); break;
    case 4: { // packs a tiny suitcase, then scoots off
      st.cam = two(225, 285, V(-0.2, 1.4, 1.8), V(-0.2, 1.39, 1.7), V(-0.2, 1.12, -1.1), 46);
      const sin = easeOut((f - 232) / 14), go = smooth((f - 262) / 22), hop = Math.abs(Math.sin((f - 262) * 0.45)) * 0.025 * (go > 0 && go < 1 ? 1 : 0);
      const x = SX - 0.32 * go;
      st.shk = [x, TOP + hop, SZ, 0]; st.suit = [x + 0.13 + 0.25 * (1 - sin), TOP + hop, SZ + 0.02];
      marcus({ expr: 'shock', facing: 0.6, look: 0.7 });
      st.focus = st.cam.pos.distanceTo(V(SX, 1.05, SZ)); st.cInf = 5; break;
    }
    case 5: // Marcus begs
      st.cam = two(286, 325, V(-0.4, 1.4, 1.3), V(-0.41, 1.39, 1.15), V(-0.42, 1.14, -1.1), 46);
      st.shk = [SX - 0.32, TOP, SZ, 0]; st.suit = [SX - 0.19, TOP, SZ + 0.02];
      marcus({ expr: 'pained', facing: 0.5, look: 0.6, hands: [handAt(-0.03, 1.12), handAt(0.03, 1.12)], headTilt: 3 * Math.sin(f * 0.35) });
      st.focus = st.cam.pos.distanceTo(V(MX, 1.3, MZ)); st.cInf = 5; st.kick = jolt(f, 290, 5); break;
    case 6: // "I'm a supplement, not a meal plan"
      st.cam = two(326, 436, V(-0.25, 1.4, 1.8), V(-0.25, 1.39, 1.7), V(-0.25, 1.12, -1.1), 46);
      st.shk = [SX - 0.32, TOP, SZ, 0]; st.suit = [SX - 0.19, TOP, SZ + 0.02];
      marcus({ expr: f < 400 ? 'nervous' : 'dazed', facing: 0.5, look: 0.6 });
      st.focus = st.cam.pos.distanceTo(V(-0.18, 1.05, SZ)); st.cInf = 5; break;
    case 7: // phone on the bench (seat top 0.48, front edge z -1.28)
      st.cam = two(437, 760, V(-0.5, 1.35, 1.7), V(-0.5, 1.34, 1.4), V(-0.55, 0.95, -1.3), 44);
      st.shk = [SX - 0.32, TOP, SZ, 0]; st.suit = [SX - 0.19, TOP, SZ + 0.02];
      marcus({ mode: 'sit', seat: 0.48, prop: 'phone', expr: f > 705 ? 'grin' : 'smile', facing: 0, look: 0.1 }, 0, -0.55, -1.2);
      st.focus = st.cam.pos.distanceTo(V(-0.55, 0.9, -1.25)); st.cInf = f < 450 ? 4 : 4 + 12 * smooth((f - 450) / 12);
      st.flash = f < 443 ? 1 - (f - 437) / 6 : 0; if (f > 745) st.cInf = 16 - 12 * smooth((f - 745) / 10); break;
    case 8: { // real meals, shake on the side
      st.cam = camKeys([{ f: 761, pos: V(H + 0.15, 1.45, 2.25), look: V(H + 0.05, 0.95, -0.5), fov: 44 }, { f: 846, pos: V(H + 0.13, 1.43, 1.95), look: V(H + 0.05, 0.97, -0.5), fov: 43 }], f, 0);
      st.meal = true; st.shaker2 = true;
      const B = [770, 795], k = biteK(f, B);
      st.actors.push({ id: 'marcus', o: MARCUS(0.15), view: 'front', x: H, y: 0, z: -0.62, blob: 0.4, op: { mode: 'sit', seat: 0.51, seed: 5, blink: blinkAt(f, 2), prop: 'fork', overHead: k > 0.05, hands: [null, handAt(0.2 - 0.18 * k, 0.8 + (1.07 - 0.11 - 0.8) * k)], expr: chewing(f, B) ? 'smile_closed' : 'grin', look: 0.1 } });
      st.focus = st.cam.pos.distanceTo(V(H, 1.0, -0.5)); st.cInf = 5; st.flash = f < 767 ? 1 - (f - 761) / 6 : 0; break;
    }
    case 9: { // the shaker comes back, asks for a raise
      st.cam = two(847, 959, V(-0.05, 1.42, 1.9), V(-0.06, 1.41, 1.7), V(-0.12, 1.1, -1.1), 46);
      const back = smooth((f - 850) / 22), hop = back < 1 ? Math.abs(Math.sin((f - 850) * 0.45)) * 0.025 : 0;
      const x = SX + 0.5 * (1 - back);
      st.shk = [x, TOP + hop, SZ, 0]; st.suit = [x + 0.13, TOP + hop, SZ + 0.02];
      marcus({ expr: f < 870 ? 'shock' : 'laugh', facing: 0.5, look: 0.6, hands: f > 870 ? [handAt(-0.18, 0.98), handAt(0.18, 0.98)] : null }, 0.3);
      st.focus = st.cam.pos.distanceTo(V(-0.2, 1.1, -1.1)); st.cInf = 4; st.flash = f < 853 ? 1 - (f - 847) / 6 : 0; st.kick = jolt(f, 912, 5); break;
    }
  }
  return st;
}
