// Something Fermented — shot plan (30 fps). Office break room; Priya (gut health) + Dale from accounting (new) + coworker Kim (new, background).
import { clamp01, smooth, V, camKeys, blinkAt, jolt, handAt, biteK, chewing, biteHand, EAT_ANG } from './kit.js';
export const TOTAL = 954;
const PRIYA = { jacket: '#f2a02c', pants: '#2f3448', boots: '#5a3b2a', hat: 'pony', hair: '#1f1410', skin: '#b07a52', collar: '#fff1d6' };
const DALE = { jacket: '#8a9aa8', pants: '#3b3f52', boots: '#3b2a24', hat: 'hair', hair: '#6b5a4a', skin: '#e8b892', collar: '#ffffff', glasses: true, moustache: '#5a4636', build: 'stout', buttons: true };
const KIM = { jacket: '#c39be0', pants: '#2f3448', boots: '#ffffff', hat: 'pony', hair: '#3b2a24', skin: '#d9a77a', collar: '#ffffff' };
export const SHOTS = [
  { id: 1, a: 0, b: 148 }, { id: 2, a: 149, b: 245 }, { id: 3, a: 246, b: 315 }, { id: 4, a: 316, b: 635 },
  { id: 5, a: 636, b: 765 }, { id: 6, a: 766, b: 884 }, { id: 7, a: 885, b: 953 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const BZ = -0.82, PX = -0.5, DX = 0.42, KX = -0.02;
export const FZ = -2.05, FX = 0.02; // Priya at the fridge
export const BITES = [889, 909, 929];
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'office', actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, food: s.id >= 5, stack: s.id === 7, plate: null };
  const actor = (id, o, x, z, op) => st.actors.push({ id, o, view: 'front', x, y: 0, z, op: { mode: 'stand', seed: id.length * 3 + 2, blink: blinkAt(f, id.length + 1), ...op } });
  const counter = [handAt(-0.16, 0.95), handAt(0.16, 0.95)];
  const priya = (op, x = PX, z = BZ) => actor('priya', PRIYA, x, z, { hands: counter, ...op });
  const dale = (op, x = DX, z = BZ - 0.05) => actor('dale', DALE, x, z, { hands: counter, ...op });
  const kim = (op) => actor('kim', KIM, KX, BZ - 0.28, { hands: counter, ...op });
  const still = (p0, p1, l0, l1, fov0, fov1 = fov0) => camKeys([{ f: s.a, pos: p0, look: l0, fov: fov0 }, { f: s.b, pos: p1, look: l1, fov: fov1 }], f, 0);
  const fin = (k) => (s.a === 0 ? 0 : f < s.a + 5 ? k * (1 - (f - s.a) / 5) : 0);
  switch (s.id) {
    case 1: { // Priya is working on her gut health; potluck starts in twenty minutes
      st.cam = still(V(0.05, 1.5, 4.7), V(0.0, 1.5, 4.35), V(0, 1.32, -1.2), V(-0.05, 1.34, -1.2), 46, 45);
      const up = f > 92 ? smooth((f - 92) / 10) : 0;
      priya({ prop: 'mug', expr: f > 127 ? 'nervous' : 'smile', facing: 0.5 * up, look: 0.6 * up, headTilt: f > 127 ? 4 : 0, hands: [handAt(-0.16, 0.95), handAt(0.14, 1.12)] }, -0.1, 0.95);
      st.focus = st.cam.pos.distanceTo(V(-0.1, 1.2, 0.95)); st.cInf = 3; break;
    }
    case 2: // she signed up for "something fermented" (reading the sheet on the fridge)
      st.cam = still(V(-0.95, 1.5, 1.25), V(-0.85, 1.5, 0.95), V(0.3, 1.3, -2.3), V(0.3, 1.32, -2.3), 44); st.noBanner = true;
      priya({ expr: f > 214 ? 'shock' : 'smile', facing: 0.8, look: 0.9, hands: [handAt(-0.16, 0.9), handAt(0.16, 0.9)] }, FX, FZ);
      st.focus = st.cam.pos.distanceTo(V(FX, 1.3, FZ)); st.cInf = 4; st.flash = fin(0.4); break;
    case 3: // she has no idea what that means
      st.cam = still(V(0.05, 1.5, 0.95), V(0.05, 1.5, 0.75), V(0.05, 1.3, -2.1), V(0.05, 1.31, -2.1), 42); st.noBanner = true;
      priya({ expr: 'nervous', facing: 0, look: 0.1, headTilt: 7 * Math.sin((f - 246) * 0.12), hands: [handAt(-0.16, 0.9), handAt(0.12, 1.32)] }, FX, FZ);
      st.focus = st.cam.pos.distanceTo(V(FX, 1.3, FZ)); st.cInf = 4; st.flash = fin(0.3); break;
    case 4: // asks Nibz; Cleveland Kitchen kimchi
      st.cam = camKeys([{ f: 316, pos: V(0.05, 1.5, 1.15), look: V(0.05, 1.25, -2.1), fov: 44 }, { f: 635, pos: V(0.05, 1.5, 0.95), look: V(0.05, 1.26, -2.1), fov: 43 }], f, 0); st.noBanner = true;
      priya({ prop: 'phone', expr: f > 590 ? 'grin' : 'smile', facing: 0, look: 0.1 }, FX, FZ);
      st.focus = st.cam.pos.distanceTo(V(FX, 1.2, FZ)); st.cInf = f < 328 ? 4 : 4 + 12 * smooth((f - 328) / 12); st.flash = fin(0.4);
      if (f > 618) st.cInf = 16 - 12 * smooth((f - 618) / 12); break;
    case 5: // at the potluck: six bowls of chips, one kimchi
      st.cam = still(V(0.0, 2.08, 4.2), V(0.0, 2.08, 4.2), V(0.0, 1.05, -0.45), V(0.0, 1.05, -0.45), 44); // static: a push-in shimmered on the fridge edge
      priya({ expr: f > 736 ? 'grin' : 'smile', facing: 0.4, look: 0.5, headTilt: 4 * Math.sin(f * 0.16), hands: [handAt(-0.16, 0.95), handAt(0.16, 0.95 + 0.04 * Math.max(0, Math.sin(f * 0.2)))] }, PX - 0.15);
      kim({ expr: 'smile', facing: -0.3 + 0.3 * Math.sin(f * 0.07), look: -0.3 + 0.4 * Math.sin(f * 0.07), headTilt: 3 * Math.sin(f * 0.21 + 1) });
      dale({ expr: f > 736 ? 'stern' : 'smile', facing: -0.3, look: f > 726 ? 0.2 : -0.4, headTilt: f > 736 ? -5 * Math.sin((f - 736) * 0.25) : 2 * Math.sin(f * 0.13) }, DX + 0.12);
      st.focus = st.cam.pos.distanceTo(V(0, 1.0, -0.2)); st.cInf = 2; st.flash = fin(0.4); break;
    case 6: { // Dale from accounting says fermented food is gross
      st.cam = still(V(0.0, 2.0, 3.0), V(0.02, 1.98, 2.75), V(0.0, 1.3, -0.7), V(0.02, 1.31, -0.7), 44); st.noBanner = true;
      const shake = f > 846 && f < 878 ? 7 * Math.sin((f - 846) * 0.55) : 0;
      dale({ expr: 'stern', facing: 0, look: f > 840 ? 0 : -0.3, headTilt: shake, hands: [handAt(-0.16, 0.95), f > 800 && f < 846 ? handAt(-0.02, 1.18) : handAt(0.16, 0.95)] }, 0.36);
      priya({ expr: f > 850 ? 'nervous' : 'smile', facing: 0.5, look: 0.6 }, -0.36);
      st.focus = st.cam.pos.distanceTo(V(DX, 1.3, BZ)); st.cInf = 3; st.flash = fin(0.4); break;
    }
    case 7: { // Dale is on his third plate
      st.cam = still(V(0.05, 1.98, 2.9), V(0.07, 1.96, 2.65), V(0.05, 1.3, -0.7), V(0.07, 1.31, -0.7), 44); st.noBanner = true;
      const k = biteK(f, BITES, 5, 5, 6), op = { mode: 'stand', seed: 14, prop: 'fork', propAng: EAT_ANG };
      const x = 0.38, z = BZ - 0.05;
      st.plate = [x - 0.19, 1.0, z + 0.08];
      dale({ prop: 'fork', propAng: EAT_ANG, overHead: true, expr: k > 0.6 ? 'shock' : chewing(f, BITES) ? 'smile' : 'grin', facing: 0, look: 0,
        hands: [handAt(-0.31, 1.0), biteHand(DALE, op, k, [0.0, 1.05], 'fork', EAT_ANG)] }, x, z);
      priya({ expr: 'grin', facing: 0.5, look: 0.6 }, -0.36);
      st.focus = st.cam.pos.distanceTo(V(x, 1.3, z)); st.cInf = 3; st.flash = fin(0.4); break;
    }
  }
  return st;
}
