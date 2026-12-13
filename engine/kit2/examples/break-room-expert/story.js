// The Break Room Expert — shot plan (30 fps). Office break room; Lena (cutting, new) + Phil, the self-made expert (new).
// Phil says granola bars are the healthy pick → Lena scans one → Goal Presets Cutting + Sort Protein → Built Puff.
// Twist (the app beats the "expert"): Phil scans his own green smoothie and goes quiet.
import { clamp01, smooth, V, camKeys, blinkAt, jolt, handAt } from './kit.js';
export const TOTAL = 846;
const LENA = { jacket: '#f2c14e', pants: '#2f3448', boots: '#5a3b2a', hat: 'pony', hair: '#7a3b1f', skin: '#f0c09a', collar: '#ffffff' };
const PHIL = { jacket: '#4f8fd6', pants: '#3b3f52', boots: '#3b2a24', hat: 'bald', skin: '#e8b892', collar: '#ffffff', glasses: true, tie: '#e8483f', buttons: true };
export const SHOTS = [
  { id: 1, a: 0, b: 122 }, { id: 2, a: 123, b: 207 }, { id: 3, a: 208, b: 690 }, { id: 4, a: 691, b: 787 }, { id: 5, a: 788, b: 845 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const BZ = -0.82, LX = -0.45, PX = 0.42;
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'office', actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, food: false, noBanner: true, stack: false, plate: null, juice: s.id >= 4 };
  const actor = (id, o, x, z, op) => st.actors.push({ id, o, view: 'front', x, y: 0, z, op: { mode: 'stand', seed: id.length * 3 + 2, blink: blinkAt(f, id.length + 1), ...op } });
  const counter = [handAt(-0.16, 0.95), handAt(0.16, 0.95)];
  const lena = (op, x = LX, z = BZ) => actor('lena', LENA, x, z, { hands: counter, ...op });
  const phil = (op, x = PX, z = BZ - 0.2) => actor('phil', PHIL, x, z, { hands: counter, ...op });
  const still = (p0, p1, l0, l1, fov0, fov1 = fov0) => camKeys([{ f: s.a, pos: p0, look: l0, fov: fov0 }, { f: s.b, pos: p1, look: l1, fov: fov1 }], f, 0);
  const fin = (k) => (s.a === 0 ? 0 : f < s.a + 5 ? k * (1 - (f - s.a) / 5) : 0);
  switch (s.id) {
    case 1: { // Lena is cutting, and the break room has an expert: Phil.
      st.cam = still(V(0.0, 1.5, 4.6), V(0.0, 1.5, 4.3), V(0, 1.3, -1.0), V(0, 1.31, -1.0), 46, 45);
      const turn = f > 92 ? smooth((f - 92) / 10) : 0;
      lena({ prop: 'mug', expr: 'smile', facing: 0.5 * turn, look: 0.6 * turn, hands: [handAt(-0.16, 0.95), handAt(0.14, 1.12)] });
      const z = BZ - 0.2, x = f < 96 ? PX + 1.6 - 1.6 * smooth((f - 60) / 36) : PX;
      phil({ mode: f > 60 && f < 96 ? 'stroll' : 'stand', phase: f / 20, expr: f > 96 ? 'grin' : 'smile', facing: -0.2, look: -0.3, headTilt: f > 100 ? -4 : 0,
        hands: [handAt(-0.16, 0.95), f > 100 ? handAt(0.2, 1.4) : handAt(0.16, 0.95)] }, x, z);
      st.focus = st.cam.pos.distanceTo(V(0, 1.2, BZ)); st.cInf = 3; break;
    }
    case 2: { // Phil says granola bars are the healthy pick.
      st.cam = still(V(0.0, 1.62, 3.6), V(0.0, 1.62, 3.6), V(0.0, 1.28, -1.0), V(0.0, 1.28, -1.0), 46);
      const up = smooth((f - 140) / 8), hy = 1.0 + 0.16 * up + 0.02 * Math.sin(f * 0.3) * up;
      phil({ prop: 'bar3', overHead: true, expr: 'grin', facing: -0.25, look: -0.35, headTilt: 3 * Math.sin(f * 0.2), hands: [handAt(-0.16, 0.95), handAt(0.34, hy)] });
      lena({ expr: f > 180 ? 'nervous' : 'neutral', facing: 0.55, look: 0.7, hands: counter });
      st.focus = st.cam.pos.distanceTo(V(PX, 1.3, BZ)); st.cInf = 3; st.flash = fin(0.4); break;
    }
    case 3: { // So Lena scans one with Fitnibz … Meets every filter.
      st.cam = camKeys([{ f: 208, pos: V(-0.35, 1.55, 2.2), look: V(-0.35, 1.28, -1.0), fov: 44 }, { f: 690, pos: V(-0.35, 1.55, 1.9), look: V(-0.35, 1.29, -1.0), fov: 43 }], f, 0);
      lena({ prop: 'phone', expr: f > 640 ? 'grin' : f > 360 ? 'nervous' : 'neutral', facing: 0, look: 0.1 });
      phil({ expr: f > 360 ? 'nervous' : 'smile', facing: -0.4, look: -0.5 }, PX + 0.55);
      st.focus = st.cam.pos.distanceTo(V(LX, 1.2, BZ)); st.flash = fin(0.4);
      st.cInf = f < 222 ? 3 : 3 + 12 * smooth((f - 222) / 12) * (1 - smooth((f - 668) / 12)); break;
    }
    case 4: { // Phil borrows her phone. He scans his own lunch.
      st.cam = still(V(0.1, 1.6, 3.4), V(0.12, 1.58, 3.2), V(0.1, 1.25, -1.0), V(0.12, 1.25, -1.0), 46);
      const has = f >= 712;
      phil({ prop: has ? 'phone' : null, expr: f > 768 ? 'shock' : 'grin', facing: has ? 0.15 : -0.5, look: has ? 0.3 : -0.5,
        hands: has ? [handAt(-0.16, 0.95), handAt(0.2, 1.12)] : [handAt(-0.16, 0.95), handAt(-0.32, 1.1)] }, PX, BZ - 0.2);
      lena({ prop: has ? null : 'phone', expr: 'smile', facing: 0.55, look: 0.7, hands: has ? counter : [handAt(-0.16, 0.95), handAt(0.3, 1.1)] }, LX + 0.25);
      st.kick = jolt(f, 770, 6);
      st.focus = st.cam.pos.distanceTo(V(PX, 1.3, BZ)); st.cInf = 3; st.flash = fin(0.4); break;
    }
    case 5: { // Phil hasn't said a word since.
      st.cam = still(V(0.42, 1.55, 1.95), V(0.42, 1.55, 1.85), V(0.42, 1.35, -1.0), V(0.42, 1.35, -1.0), 42);
      phil({ prop: 'phone', expr: 'dazed', facing: 0, look: 0, blink: 0, hands: [handAt(-0.16, 0.95), handAt(0.2, 1.05)] });
      lena({ expr: 'smile', facing: 0.5, look: 0.6, headTilt: 3 * Math.sin(f * 0.15) }, LX - 0.35);
      st.focus = st.cam.pos.distanceTo(V(PX, 1.3, BZ)); st.cInf = 3; st.flash = fin(0.3); break;
    }
  }
  return st;
}
