// Goodnight, Desmond — shot plan (30 fps). Sleep. A bedtime storybook read by Romeo: Desmond (new) has trouble sleeping; every
// night at 11 he eats coffee ice cream from the pint, every night at 2 he counts ceiling tiles → Fitnibz: Health: Sleep → Protein
// Pints Vanilla (no coffee; 130 cal, 10 g protein, tagged sleep friendly) → same pint, same spoon, same bed → his eyes grow heavy…
// and so do the narrator's (yawn) → "The end."
import { smooth, V, camKeys, blinkAt, handAt, biteK, chewing, biteHand, EAT_ANG, lerp, clamp01 } from './kit.js';
import { BED } from './world.js';
export const TOTAL = 1080;
export const DES = { jacket: '#4f8fd6', pants: '#4f8fd6', boots: '#f4f1ea', hat: 'hair', hair: '#2a1a12', skin: '#d9a577', collar: '#9fd0e6', buttons: true, glasses: true };
export const SHOTS = [
  { id: 1, a: 0, b: 159 }, { id: 2, a: 160, b: 305 }, { id: 3, a: 306, b: 420 }, { id: 4, a: 421, b: 470 }, { id: 5, a: 471, b: 692 },
  { id: 6, a: 693, b: 790 }, { id: 7, a: 791, b: 960 }, { id: 8, a: 961, b: 1079 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const SZ = BED.foot + 0.02, DX = 0.05, IX = 0.2, IZ = -2.3, IY = -0.4;
export const B1 = [214, 246, 278], B2 = [700, 734, 766];
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'room', actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, clock: 11, coffee: null, vanilla: null, dark: false };
  const put = (op, x = DX, y = 0, z = SZ) => st.actors.push({ id: 'des', o: DES, view: 'front', x, y, z, blob: y ? 0 : 0.4, op: { mode: 'stand', seed: 11, blink: blinkAt(f, 2), facing: 0, look: 0, expr: 'smile', ...op } });
  const sit = (op) => put({ mode: 'sit', seat: BED.top, ...op });
  const inBed = (op, y = IY) => put({ ...op }, IX, y, IZ);
  const still = (p0, p1, l0, fov = 46) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p1, look: l0.clone(), fov }], f, 0);
  const fin = (k = 0.4) => (s.a === 0 ? 0 : f < s.a + 6 ? k * (1 - (f - s.a) / 6) : 0);
  const knees = [handAt(-0.16, 0.62), handAt(0.16, 0.62)];
  const wide = () => still(V(0.25, 1.75, 3.3), V(0.25, 1.74, 3.1), V(0.3, 0.9, -1.8), 48);
  const bedCam = () => still(V(0.32, 1.6, -0.2), V(0.32, 1.59, -0.32), V(0.32, 0.95, -2.3), 48);
  // pint held low in the left hand, spoon bites aimed at the computed mouth (Tessa pattern)
  const PX = -0.1, PY = 0.6;
  const eat = (bites, spoon, expr0) => { const op = { mode: 'sit', seat: BED.top, seed: 11, prop: spoon, propAng: EAT_ANG }, k = biteK(f, bites, 5, 5, 6);
    sit({ prop: spoon, propAng: EAT_ANG, overHead: true, expr: k > 0.6 ? 'shock' : chewing(f, bites) ? 'smile' : expr0, hands: [handAt(PX - 0.02, PY + 0.06), biteHand(DES, op, k, [PX + 0.03, PY + 0.14], spoon, EAT_ANG)] });
    return [DX + PX, PY, SZ + 0.06]; };
  switch (s.id) {
    case 1: { // Once upon a time, there was a man named Desmond who had trouble sleeping.
      st.cam = wide(); st.clock = 11;
      sit({ expr: f > 100 ? 'nervous' : 'smile', hands: knees, headTilt: f > 100 ? 5 : 0 });
      st.focus = st.cam.pos.distanceTo(V(0, 0.9, SZ)); st.cInf = 1; break;
    }
    case 2: { // Every night at eleven, he ate coffee ice cream straight from the pint.
      st.cam = still(V(DX + 0.05, 1.35, 1.95), V(DX + 0.05, 1.34, 1.8), V(DX, 0.88, SZ), 46);
      const p = eat(B1, 'spoon', 'grin'); st.coffee = p;
      st.focus = st.cam.pos.distanceTo(V(DX, 0.9, SZ)); st.cInf = 2.2; st.flash = fin(); break;
    }
    case 3: { // Every night at two, he counted the ceiling tiles. (sitting up in bed, eyes wide; clock at 2)
      st.cam = bedCam(); st.clock = 2;
      inBed({ expr: 'shock', look: 0.2, headTilt: -8, hands: [handAt(-0.18, 0.95), handAt(0.18, 0.95)] });
      st.focus = st.cam.pos.distanceTo(V(IX, 0.9, IZ)); st.cInf = 2; st.flash = fin(); break;
    }
    case 4: { // Then one night, Desmond opened Fitnibz. (phone from the nightstand side)
      st.cam = bedCam(); st.clock = 11;
      const up = smooth((f - 430) / 14);
      inBed({ prop: 'phone', expr: 'smile', look: 0.1, hands: [handAt(-0.12, 0.95 + 0.2 * up), handAt(0.16, 0.95 + 0.25 * up)] });
      st.focus = st.cam.pos.distanceTo(V(IX, 0.9, IZ)); st.cInf = 2; st.flash = fin(); break;
    }
    case 5: { // phone: Health → Sleep → Protein Pints Vanilla
      st.cam = still(V(0.28, 1.55, -0.45), V(0.28, 1.54, -0.55), V(0.25, 1.0, -2.3), 46); st.clock = 11;
      inBed({ prop: 'phone', expr: f > 640 ? 'grin' : 'smile', look: 0.1, hands: [handAt(-0.12, 1.15), handAt(0.16, 1.2)] });
      st.focus = st.cam.pos.distanceTo(V(IX, 0.9, IZ)); st.flash = fin(0.3);
      st.cInf = f < 478 ? 2 : 2 + 12 * smooth((f - 478) / 10) * (1 - smooth((f - 680) / 10)); break;
    }
    case 6: { // Same pint, same spoon, same bed. (vanilla protein pint now)
      st.cam = still(V(DX + 0.05, 1.35, 1.95), V(DX + 0.05, 1.34, 1.8), V(DX, 0.88, SZ), 46);
      st.vanilla = eat(B2, 'spoonv', 'grin');
      st.focus = st.cam.pos.distanceTo(V(DX, 0.9, SZ)); st.cInf = 2.2; st.flash = fin(); break;
    }
    case 7: { // And that night, Desmond's eyes grew heavy… and so did the narrator's. (eyes close, he sinks into the pillows; lamp off)
      st.cam = camKeys([{ f: 791, pos: V(0.32, 1.6, -0.2), look: V(0.32, 0.95, -2.3), fov: 48 }, { f: 960, pos: V(0.3, 1.4, -0.3), look: V(0.25, 0.85, -2.3), fov: 46 }], f, 0);
      const lid = clamp01((f - 836) / 50), sink = smooth((f - 880) / 40);
      inBed({ expr: 'smile', blink: Math.max(lid, blinkAt(f, 2)), headTilt: 10 * sink, hands: [handAt(-0.18, 0.9 - 0.1 * sink), handAt(0.18, 0.9 - 0.1 * sink)] }, IY - 0.17 * sink);
      st.dark = f > 925;
      st.focus = st.cam.pos.distanceTo(V(IX, 0.85, IZ)); st.cInf = 2; st.flash = fin(); break;
    }
    case 8: { // [yawn] The end.
      st.cam = still(V(0.3, 1.4, -0.3), V(0.3, 1.39, -0.36), V(0.25, 0.85, -2.3), 46); st.dark = true;
      inBed({ expr: 'smile', blink: 1, headTilt: 10, hands: [handAt(-0.18, 0.8), handAt(0.18, 0.8)] }, IY - 0.17);
      st.focus = st.cam.pos.distanceTo(V(IX, 0.85, IZ)); st.cInf = 2; break;
    }
  }
  return st;
}
