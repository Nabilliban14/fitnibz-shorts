// Rina's Cereal Has One Gram of Fiber — shot plan (30 fps). High fiber. Day kitchen; Rina (new lead) at the table.
import { clamp01, smooth, V, camKeys, blinkAt, jolt, handAt, biteK, chewing, biteHand, EAT_ANG } from './kit.js';
export const TOTAL = 913;
const RINA = { jacket: '#f2a02c', pants: '#2f3448', boots: '#f4f1ea', hat: 'pony', hair: '#1a1a1a', skin: '#c98f6a', collar: '#ffffff', glasses: true, buttons: true };
export const SHOTS = [
  { id: 1, a: 0, b: 49 }, { id: 2, a: 50, b: 200 }, { id: 3, a: 201, b: 328 }, { id: 4, a: 329, b: 733 },
  { id: 5, a: 734, b: 781 }, { id: 6, a: 782, b: 819 }, { id: 7, a: 820, b: 912 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
const SEATZ = -0.62, SEAT = 0.51, T = 0.77, BOXY = T + 0.15, BOXZ = -0.2;
export const B2 = [118, 150], B3 = [214, 240], B5 = [738, 758], B6 = [786, 802];
export const FLOUR = [-2.55, 0.93 + 0.19, -3.0];
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'home', food: [], actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, bowl: [0, -0.15], bowlKind: 'M', mound: 0.3 };
  const rina = (op) => st.actors.push({ id: 'rina', o: RINA, view: 'front', x: 0, y: 0, z: SEATZ, blob: 0.4, op: { mode: 'sit', seat: SEAT, seed: 6, blink: blinkAt(f, 3), ...op } });
  const eat = (bites, extra = {}) => { const k = biteK(f, bites, 6, 4, 6), o = { mode: 'sit', seat: SEAT, seed: 6, prop: 'spoon', propAng: EAT_ANG };
    return { prop: 'spoon', propAng: EAT_ANG, overHead: true, hands: [handAt(-0.14, 0.8), biteHand(RINA, o, k, [0.04, 0.84], 'spoon', EAT_ANG)], expr: k > 0.6 ? 'shock' : chewing(f, bites) ? 'smile' : 'grin', ...extra, _k: k }; };
  const table = (z0, z1, fov = 46, x = 0.15) => camKeys([{ f: s.a, pos: V(x, 1.5, z0), look: V(0.05, 0.98, -0.5), fov }, { f: s.b, pos: V(x, 1.49, z1), look: V(0.05, 0.99, -0.5), fov: fov - 1 }], f, 0);
  const cut = (n = 5, a = 0.45) => (f < s.a + n ? a * (1 - (f - s.a) / n) : 0);
  const fz = () => st.cam.pos.distanceTo(V(0, 1.0, -0.4));
  switch (s.id) {
    case 1: // wants more fiber
      st.cam = table(2.4, 2.25); st.mallow = { p: [0.34, BOXY, BOXZ] };
      rina({ expr: 'smile', facing: 0, look: 0.2, hands: [handAt(-0.12, 0.8), handAt(0.12, 0.8)] });
      st.focus = fz(); st.cInf = 4; break;
    case 2: { // one gram a bowl; mostly marshmallows
      st.cam = table(2.1, 1.95, 46, 0.25); st.mallow = { p: [0.34, BOXY, BOXZ] }; st.mound = 0.3;
      const e = eat(B2); rina({ ...e, expr: f > 165 ? 'nervous' : e.expr, facing: 0, look: f > 165 ? 0.5 : 0 });
      st.focus = fz(); st.cInf = 4; st.flash = cut(); break;
    }
    case 3: { // the high fiber cereal tastes like the box
      st.cam = table(2.1, 1.95, 46, 0.25); st.bran = { p: [0.34, BOXY, BOXZ] }; st.bowlKind = 'B'; st.mound = 0.35;
      const e = eat(B3); rina({ ...e, expr: f > 262 ? 'nervous' : e.expr, headTilt: f > 262 ? 5 * Math.sin(f * 0.35) : 0 });
      st.focus = fz(); st.cInf = 4; st.flash = cut(); st.kick = jolt(f, 264, 5); break;
    }
    case 4: // phone: asks Nibz
      st.cam = table(1.7, 1.5, 46, 0.05); st.bran = { p: [0.34, BOXY, BOXZ] }; st.bowlKind = 'B';
      rina({ prop: 'phone', expr: f > 690 ? 'grin' : 'smile', facing: 0, look: 0.1 });
      st.focus = fz(); st.cInf = f < 340 ? 4 : 4 + 12 * smooth((f - 340) / 12); st.flash = f < 335 ? 1 - (f - 329) / 6 : 0;
      if (f > 708) st.cInf = 16 - 12 * smooth((f - 708) / 10); break;
    case 5: { // eats a bowl (Kashi GO)
      st.cam = table(2.0, 1.9, 46, 0.25); st.kashi = { p: [0.34, BOXY, BOXZ] }; st.bowlKind = 'K'; st.mound = 0.55 - 0.3 * smooth((f - 734) / 45);
      rina(eat(B5)); st.focus = fz(); st.cInf = 4; st.flash = cut(); break;
    }
    case 6: { // then another (refilled)
      st.cam = table(1.95, 1.85, 46, 0.25); st.kashi = { p: [0.34, BOXY, BOXZ] }; st.bowlKind = 'K'; st.mound = 0.7;
      rina(eat(B6)); st.focus = fz(); st.cInf = 4; st.flash = cut(); break;
    }
    case 7: { // the marshmallow cereal now lives behind the flour (counter close-up; the sack slides in front)
      st.bowl = null;
      st.cam = camKeys([{ f: 820, pos: V(-2.3, 1.3, -1.5), look: V(-2.35, 1.08, -3.05), fov: 44 }, { f: 912, pos: V(-2.3, 1.29, -1.6), look: V(-2.35, 1.08, -3.05), fov: 44 }], f, 0);
      st.mallow = { p: [-2.42, 0.93 + 0.15, -3.18] };
      const k = smooth((f - 840) / 14); st.flour = { p: [-2.3 + 0.9 * (1 - k), 0.93 + 0.15, -2.98] };
      st.focus = st.cam.pos.distanceTo(V(-2.35, 1.05, -3.05)); st.cInf = 6; st.flash = cut(5, 0.6); st.kick = jolt(f, 854, 5); break;
    }
  }
  return st;
}
