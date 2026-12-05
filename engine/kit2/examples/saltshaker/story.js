// Grandpa Joe's Salt Shaker — shot plan (30 fps). Home set at x 0, clinic at x 100.
import { clamp01, smooth, easeOut, V, camKeys, blinkAt, jolt, handAt, biteK, chewing } from './kit.js';
export const TOTAL = 909;
const JOE = { jacket: '#2a9d8f', pants: '#4a4f5c', boots: '#5a3b2a', hat: 'bald', hair: '#dedee3', skin: '#e0b088', build: 'stout', moustache: '#e6e6ea', glasses: true, collar: '#ffffff', buttons: true };
const GMA = { jacket: '#9b7fd1', pants: '#4a4f5c', boots: '#7a4a2f', hat: 'hair', hair: '#dedee3', skin: '#c99067', glasses: true, collar: '#fff1d6' };
const DOC = { jacket: '#ffffff', pants: '#4a5568', boots: '#2b2e36', hat: 'pony', hair: '#2a1a12', skin: '#a86d4a', collar: '#9fd4ff', lapel: true, glasses: true };
const C = 100; // clinic offset
export const SHOTS = [
  { id: 1, a: 0, b: 68, set: 'home', food: ['eggs'] },
  { id: 2, a: 69, b: 90, set: 'home', food: ['eggs'] }, { id: 3, a: 91, b: 121, set: 'home', food: ['soup'] }, { id: 4, a: 122, b: 157, set: 'home', food: ['melon'] },
  { id: 5, a: 158, b: 245, set: 'clinic' }, { id: 6, a: 246, b: 330, set: 'clinic' },
  { id: 7, a: 331, b: 655, set: 'home', food: [] },
  { id: 8, a: 656, b: 725, set: 'home', food: [] },
  { id: 9, a: 726, b: 845, set: 'home', food: [] },
  { id: 10, a: 846, b: 908, set: 'home', food: [] },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
const SEATZ = -0.62, SEAT = 0.51;
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: s.set, food: s.food || [], actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, shaker: null, freezer: 0 };
  const joe = (op, x = 0, z = SEATZ, extra = {}) => st.actors.push({ id: 'joe', o: JOE, view: 'front', x, y: 0, z, blob: 0.4, op: { mode: 'sit', seat: SEAT, seed: 9, blink: blinkAt(f, 2), ...op }, ...extra });
  const gma = (op, x, z, extra = {}) => st.actors.push({ id: 'gma', o: GMA, view: 'front', x, y: 0, z, blob: 0.4, op: { seed: 21, blink: blinkAt(f, 4), ...op }, ...extra });
  // salting: hand over the plate, shake period 8 frames
  const salting = (x = 0) => {
    const sh = 0.035 * Math.sin((f / 8) * Math.PI * 2), hy = 0.98 + sh;
    st.shaker = [x + 0.13, hy - 0.01, SEATZ + 0.06]; st.shakerRot = 2.4 + 0.15 * Math.sin((f / 8) * Math.PI * 2);
    return { hands: [null, handAt(0.13, hy)] };
  };
  const home = (a, b, p0, p1, l0, l1, fov = 44) => camKeys([{ f: a, pos: p0, look: l0, fov }, { f: b, pos: p1, look: l1, fov }], f, 0);
  switch (s.id) {
    case 1:
      st.cam = home(0, 68, V(0.2, 1.5, 2.35), V(0.2, 1.5, 2.35), V(0, 0.98, -0.5), V(0, 0.98, -0.5), 46);
      joe({ expr: 'smile', facing: 0, look: 0.2, ...salting() }); st.focus = st.cam.pos.distanceTo(V(0, 1.0, -0.4)); st.cInf = 4; break;
    case 2: case 3: case 4: {
      const p = { 2: [V(0.12, 1.32, 1.4), V(0.12, 1.32, 1.4)], 3: [V(-0.3, 1.34, 1.35), V(-0.3, 1.34, 1.35)], 4: [V(0.35, 1.36, 1.5), V(0.35, 1.36, 1.5)] }[s.id];
      st.cam = home(s.a, s.b, p[0], p[1], V(0.02, 0.98, -0.4), V(0.02, 0.98, -0.4), 46);
      joe({ expr: s.id === 3 ? 'whistle' : 'smile', facing: 0, look: 0.3, ...salting() }); st.focus = st.cam.pos.distanceTo(V(0, 0.9, -0.25)); st.cInf = 5;
      st.flash = f < s.a + 3 ? 0.5 * (1 - (f - s.a) / 3) : 0; break;
    }
    case 5: // clinic: Joe on the patient chair (front edge z -0.56), doctor standing
      st.cam = camKeys([{ f: 158, pos: V(C + 0.15, 1.5, 2.8), look: V(C + 0.1, 1.05, -1.0), fov: 48 }, { f: 245, pos: V(C + 0.15, 1.48, 2.45), look: V(C + 0.1, 1.07, -1.0), fov: 47 }], f, 0);
      joe({ expr: 'neutral', facing: 1, look: 0.5 }, C - 0.4, -0.52);
      st.actors.push({ id: 'doc', o: DOC, view: 'front', x: C + 0.65, y: 0, z: -1.25, op: { mode: 'stand', seed: 12, expr: f > 195 ? 'smile' : 'neutral', facing: -1, look: -0.5, blink: blinkAt(f, 5), wave: f > 192 && f < 236 ? 1 : 0 } });
      st.focus = st.cam.pos.distanceTo(V(C + 0.1, 1.2, -1.0)); st.cInf = 3; st.flash = f < 164 ? 1 - (f - 158) / 6 : 0; break;
    case 6: // gasp
      st.cam = camKeys([{ f: 246, pos: V(C - 0.3, 1.32, 1.7), look: V(C - 0.4, 1.0, -0.6), fov: 48 }, { f: 330, pos: V(C - 0.32, 1.3, 1.45), look: V(C - 0.4, 1.02, -0.6), fov: 45, roll: -3 }], f, 0);
      joe({ expr: f < 254 ? 'neutral' : 'shock', facing: 0, look: 0, headTilt: f > 254 ? 3 * Math.sin(f * 0.9) : 0 }, C - 0.4, -0.52);
      st.focus = st.cam.pos.distanceTo(V(C - 0.4, 1.0, -0.5)); st.cInf = 6; st.kick = jolt(f, 255); st.tint = f > 290 ? 0.25 : 0; break;
    case 7: // Grandma opens Fitnibz at the table, Joe beside her
      st.cam = camKeys([{ f: 331, pos: V(0.05, 1.5, 2.45), look: V(0, 1.02, -0.6), fov: 46 }, { f: 655, pos: V(0.05, 1.48, 1.95), look: V(0, 1.04, -0.6), fov: 45 }], f, 0);
      gma({ mode: 'sit', seat: SEAT, prop: 'phone', expr: f > 560 ? 'grin' : 'smile', facing: 1, look: 0.4 }, -0.55, SEATZ);
      joe({ expr: f < 520 ? 'nervous' : 'smile', facing: -1, look: -0.5 }, 0.55, SEATZ - 0.02);
      st.focus = st.cam.pos.distanceTo(V(0, 1.0, -0.6)); st.cInf = f < 345 ? 4 : 4 + 12 * smooth((f - 345) / 12); st.flash = f < 337 ? 1 - (f - 331) / 6 : 0;
      if (f > 640) st.cInf = 16 - 12 * smooth((f - 640) / 10); break;
    case 8: { // Joe sips the low-sodium soup (mug), then nods
      st.cam = camKeys([{ f: 656, pos: V(0.05, 1.32, 1.55), look: V(0, 1.0, -0.5), fov: 46 }, { f: 725, pos: V(0.05, 1.3, 1.35), look: V(0, 1.01, -0.5), fov: 45 }], f, 0);
      const bites = [660, 684], k = biteK(f, bites, 6, 8, 7);
      const nod = f >= 703 ? 5 * Math.sin((f - 703) / 7 * Math.PI) : 0;
      joe({ prop: 'mug', hands: [null, handAt(0.1 - 0.05 * k, 0.8 + 0.2 * k)], overHead: k > 0.05, expr: k > 0.6 ? 'shock' : chewing(f, bites) ? 'smile' : f >= 700 ? 'smile' : 'neutral', facing: 0, look: 0.1, headTilt: nod });
      st.focus = st.cam.pos.distanceTo(V(0, 1.0, -0.5)); st.cInf = 5; break;
    }
    case 9: { // Grandma hides the shaker in the freezer
      st.cam = camKeys([{ f: 726, pos: V(0.85, 1.55, 0.9), look: V(1.2, 1.25, -2.5), fov: 50 }, { f: 845, pos: V(0.85, 1.54, 0.6), look: V(1.2, 1.27, -2.5), fov: 49 }], f, 0);
      st.freezer = f < 736 ? 0 : f < 750 ? easeOut((f - 736) / 14) : f < 784 ? 1 : 1 - smooth((f - 784) / 12);
      const up = smooth((f - 744) / 14), out = smooth((f - 776) / 10);
      const hx = 0.18 + 0.2 * up - 0.2 * out, hy = 1.02 + 0.62 * up - 0.5 * out;
      const GX = 0.95, GZ = -2.2;
      gma({ mode: 'stand', expr: 'smile', facing: f < 790 ? 1 : 0, look: f < 790 ? 0.6 : 0, hands: [null, handAt(hx, hy)] }, GX, GZ);
      if (f < 774) st.shaker = [GX + hx, hy - 0.01, GZ + 0.06];
      st.focus = st.cam.pos.distanceTo(V(1.2, 1.4, -2.3)); st.cInf = 5; break;
    }
    case 10: // a week later: Joe at the table, searching
      st.cam = camKeys([{ f: 846, pos: V(0.1, 1.48, 2.4), look: V(0, 1.02, -0.6), fov: 46 }, { f: 908, pos: V(0.1, 1.46, 2.05), look: V(0, 1.04, -0.6), fov: 45 }], f, 0);
      joe({ expr: f < 868 ? 'nervous' : 'stern', facing: f < 860 ? -1 : 1, look: f < 860 ? -0.7 : 0.7 }, 0, SEATZ);
      st.focus = st.cam.pos.distanceTo(V(0, 1.0, -0.6)); st.cInf = 4; st.flash = f < 852 ? 1 - (f - 846) / 6 : 0; break;
  }
  return st;
}
