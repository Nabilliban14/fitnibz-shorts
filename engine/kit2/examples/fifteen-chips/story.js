// Fifteen Chips Is Not a Snack — shot plan (30 fps). Living room at night; Theo (new lead) on the couch, roommate Lou at the other end.
import { clamp01, smooth, V, camKeys, blinkAt, jolt, handAt, biteK, chewing, biteHand, EAT_ANG } from './kit.js';
export const TOTAL = 887;
const THEO = { jacket: '#d64545', pants: '#2f3448', boots: '#f4f1ea', hat: 'cap', cap: '#f2c14e', hair: '#2a1a12', skin: '#c98f6a', collar: '#ffffff', glasses: true };
const LOU = { jacket: '#6a8f3a', pants: '#3b3f5a', boots: '#3b2a24', hat: 'hair', hair: '#d9a05a', skin: '#f1c9a5', collar: '#f4f1ea', build: 'stout' };
export const SHOTS = [
  { id: 1, a: 0, b: 86 }, { id: 2, a: 87, b: 211 }, { id: 3, a: 212, b: 272 }, { id: 4, a: 273, b: 639 },
  { id: 5, a: 640, b: 723 }, { id: 6, a: 724, b: 820 }, { id: 7, a: 821, b: 886 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const SZ = -1.95, SEAT = 0.51, TX = 0.3, LX = -0.6;
export const CHIPB = [16, 44, 96, 126, 156, 186], POPB = [650, 676, 702, 734, 760, 786, 812, 834, 860];
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'room', actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null };
  const sit = (id, o, x, op, z = SZ) => st.actors.push({ id, o, view: 'front', x, y: 0, z, op: { mode: 'sit', seat: SEAT, seed: id.length * 2 + 1, blink: blinkAt(f, id.length), ...op } });
  const rest = [handAt(-0.14, 0.62), handAt(0.14, 0.62)];
  // eating from a lap container: the hand rests on the container, the bite point is computed onto the mouth
  const eat = (bites, prop, restAt, extra = {}) => { const k = biteK(f, bites, 5, 4, 5), op = { mode: 'sit', seat: SEAT, seed: 9, prop, propAng: EAT_ANG };
    const holding = k > 0.02;
    sit('theo', THEO, TX, { prop: holding ? prop : null, propAng: EAT_ANG, overHead: true, expr: k > 0.6 ? 'shock' : chewing(f, bites) ? 'smile' : 'grin', hands: [handAt(-0.16, 0.66), biteHand(THEO, op, k, restAt, prop, EAT_ANG)], ...extra }); };
  const wide = (z0, z1, fov = 41, x = 0) => camKeys([{ f: s.a, pos: V(x, 1.3, z0), look: V(x, 1.02, -2.2), fov }, { f: s.b, pos: V(x, 1.3, z1), look: V(x, 1.03, -2.2), fov: fov - 1 }], f, 0);
  const med = (z0, z1) => camKeys([{ f: s.a, pos: V(TX, 1.25, z0), look: V(TX, 0.95, -2.2), fov: 48 }, { f: s.b, pos: V(TX, 1.24, z1), look: V(TX, 0.96, -2.2), fov: 47 }], f, 0);
  const lou = (op) => sit('lou', LOU, LX, { expr: 'neutral', facing: 0.4, look: 0.5, hands: rest, ...op }, SZ - 0.02);
  switch (s.id) {
    case 1: // Theo loves chips. The problem:
      st.cam = wide(3.0, 2.8, 41, 0.15);
      st.bag = [TX + 0.13, 0.48, SZ + 0.2];
      eat(CHIPB.slice(0, 2), 'chip1', [0.13, 0.74], { facing: 0, look: 0 });
      st.focus = st.cam.pos.distanceTo(V(TX, 0.9, SZ)); st.cInf = 3; break;
    case 2: // fifteen chips is one serving; 160 calories
      st.cam = med(2.0, 1.75);
      st.bag = [TX + 0.13, 0.48, SZ + 0.2];
      eat(CHIPB.slice(2), 'chip1', [0.13, 0.74], { facing: 0, look: 0 });
      st.focus = st.cam.pos.distanceTo(V(TX, 0.9, SZ)); st.cInf = 4; st.flash = f < 92 ? 0.4 * (1 - (f - 87) / 5) : 0; break;
    case 3: { // gone in about forty seconds
      st.cam = med(1.9, 1.75);
      const lift = smooth((f - 214) / 10), shake = f > 226 ? 0.025 * Math.sin((f - 226) * 0.9) : 0;
      const hy = 0.74 + 0.36 * lift;
      st.bag = [TX + 0.13 + 0.07 * lift + shake, hy + 0.02 * lift, SZ + 0.2]; st.bagRot = Math.PI * lift;
      sit('theo', THEO, TX, { expr: f > 236 ? 'nervous' : 'shock', facing: 0, look: 0.2, headTilt: f > 236 ? 6 : 0, hands: [handAt(-0.16, 0.66), handAt(0.2 + shake, hy + 0.02)] });
      st.focus = st.cam.pos.distanceTo(V(TX, 0.9, SZ)); st.cInf = 4; st.kick = jolt(f, 234, 6); break;
    }
    case 4: // asks Nibz; High Volume; SkinnyPop
      st.cam = camKeys([{ f: 273, pos: V(TX, 1.25, 1.8), look: V(TX, 0.95, -2.2), fov: 48 }, { f: 639, pos: V(TX, 1.24, 1.6), look: V(TX, 0.96, -2.2), fov: 47 }], s.a, 0);
      sit('theo', THEO, TX, { prop: 'phone', expr: f > 600 ? 'grin' : 'smile', facing: 0, look: 0.1 });
      st.focus = st.cam.pos.distanceTo(V(TX, 0.9, SZ)); st.cInf = f < 285 ? 4 : 4 + 12 * smooth((f - 285) / 12); st.flash = f < 279 ? 1 - (f - 273) / 6 : 0;
      if (f > 624) st.cInf = 16 - 12 * smooth((f - 624) / 10); break;
    case 5: // same crunch, a way bigger bowl
      st.cam = wide(2.9, 2.7, 41, -0.1);
      st.bowl = [TX, 0.47, SZ + 0.24];
      eat(POPB.slice(0, 3), 'pop1', [0.08, 0.74], { facing: 0, look: 0 });
      lou({ expr: f > 680 ? 'shock' : 'neutral' });
      st.focus = st.cam.pos.distanceTo(V(0, 0.9, SZ)); st.cInf = 3; st.flash = f < 645 ? 0.4 * (1 - (f - 640) / 5) : 0; break;
    case 6: // movie night: still eating at the credits
      st.cam = wide(3.1, 2.9, 41, -0.1);
      st.bowl = [TX, 0.47, SZ + 0.24];
      eat(POPB.slice(3, 7), 'pop1', [0.08, 0.74], { facing: 0, look: 0 });
      lou({ expr: f > 780 ? 'dazed' : 'neutral', facing: 0, look: 0, headTilt: f > 780 ? 6 : 0 });
      st.focus = st.cam.pos.distanceTo(V(0, 0.9, SZ)); st.cInf = 3; st.flash = f < 729 ? 0.5 * (1 - (f - 724) / 5) : 0; break;
    case 7: // the roommate fell asleep an hour ago
      st.cam = wide(3.0, 2.85, 41, -0.1);
      st.bowl = [TX, 0.47, SZ + 0.24];
      eat(POPB.slice(7), 'pop1', [0.08, 0.74], { facing: 0, look: 0 });
      lou({ blink: 1, expr: 'neutral', facing: 0, look: 0, headTilt: 14 });
      st.focus = st.cam.pos.distanceTo(V(0, 0.9, SZ)); st.cInf = 3; st.flash = f < 826 ? 0.4 * (1 - (f - 821) / 5) : 0; break;
  }
  return st;
}
