// Dad Reads the Label Anyway — shot plan (30 fps). Snack aisle; Ben (new lead) reads granola-bar labels for Ivy (new, kid, peanut allergy).
import { clamp01, smooth, V, camKeys, blinkAt, jolt, handAt, lerp } from './kit.js';
export const TOTAL = 1057;
const BEN = { jacket: '#4f8fd6', pants: '#3b3f52', boots: '#3b2a24', hat: 'hair', hair: '#5a3b22', skin: '#e0b088', collar: '#f4f1ea', glasses: true, buttons: true };
const IVY = { jacket: '#f06ea9', pants: '#4f8fd6', boots: '#ffffff', hat: 'pony', hair: '#5a3b22', skin: '#e0b088', collar: '#ffffff', build: 'kid' };
export const SHOTS = [
  { id: 1, a: 0, b: 131 }, { id: 2, a: 132, b: 205 }, { id: 3, a: 206, b: 306 }, { id: 4, a: 307, b: 418 }, { id: 5, a: 419, b: 521 },
  { id: 6, a: 522, b: 906 }, { id: 7, a: 907, b: 964 }, { id: 8, a: 965, b: 1056 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const KX = -0.5, KZ = -3.0, IX = 0.18, IZ = -2.3;
const lerp2 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'aisle', actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, cartPos: [0.6, 3.5], boxes: 0 };
  const ben = (op, x = KX, z = KZ, flip = false) => st.actors.push({ id: 'ben', o: BEN, view: 'front', x, y: 0, z, flip, op: { mode: 'stand', seed: 6, blink: blinkAt(f, 5), ...op } });
  const ivy = (op, x = IX, z = IZ) => st.actors.push({ id: 'ivy', o: IVY, view: 'front', x, y: 0, z, op: { mode: 'stand', seed: 3, blink: blinkAt(f, 3), expr: 'smile', facing: -0.4, look: -0.5, hands: [handAt(-0.1, 0.55), handAt(0.1, 0.55)], ...op } });
  const shelfCam = () => (st.hideSign = true) && camKeys([{ f: s.a, pos: V(0.45, 1.5, 0.45), look: V(-0.35, 1.1, -3.2), fov: 48 }, { f: s.b, pos: V(0.45, 1.5, 0.45), look: V(-0.4, 1.15, -3.2), fov: 48 }], f, 0);
  // pick a bar off the left shelf, read it up close, put it back (Ben is mirrored so the prop hand reaches left)
  const read = (prop, a, b, verdictF, close = 0) => { const shelf = [-0.45, 1.27], face = [-0.3 + 0.08 * close, 1.32 + 0.06 * close];
    const up = smooth((f - a - 3) / 10), dn = smooth((f - (b - 14)) / 10); const h = lerp2(lerp2(shelf, face, up), shelf, dn);
    const holding = f > a + 3 && f < b - 5;
    return { prop: holding ? prop : null, overHead: true, hands: [handAt(0.13, 0.86), handAt(-h[0], h[1])], facing: 0.6, look: 0.4, expr: f > verdictF ? (close ? 'nervous' : 'stern') : 'neutral', headTilt: f > verdictF ? 4 * Math.sin((f - verdictF) * 0.3) * clamp01((b - 14 - f) / 6) : 0 }; };
  const still = (pos, look, fov = 48) => camKeys([{ f: s.a, pos, look, fov }, { f: s.b, pos, look, fov }], f, 0);
  switch (s.id) {
    case 1: // Ivy has a peanut allergy; class party tomorrow
      st.cam = still(V(0.0, 1.3, 1.0), V(0.0, 0.92, -3.0), 46); st.hideSign = true;
      ivy({ expr: f > 60 ? 'grin' : 'smile', facing: 0, look: 0, hands: [handAt(-0.12, 0.55), f > 66 ? handAt(0.16, 0.85 + 0.03 * Math.sin(f * 0.4)) : handAt(0.12, 0.55)] }, 0.32, -2.1);
      ben({ expr: 'smile', facing: 0.5, look: 0.6, hands: [handAt(-0.14, 0.86), handAt(0.14, 0.86)] }, -0.32, -2.4);
      st.focus = st.cam.pos.distanceTo(V(0.3, 0.8, -2.1)); st.cInf = 3; break;
    case 2: { // her dad Ben is in the snack aisle
      st.cam = still(V(0.15, 1.55, 1.3), V(0.15, 1.05, -3.0), 48);
      const cz = -3.0 + 1.0 * smooth((f - 132) / 60);
      st.cartPos = [0.0, cz];
      ben({ mode: f < 190 ? 'stroll' : 'stand', phase: f / 26, expr: 'neutral', facing: 0, look: 0, hands: [handAt(-0.22, 0.97), handAt(0.22, 0.97)] }, 0.0, cz - 0.62);
      ivy({ mode: f < 190 ? 'stroll' : 'stand', phase: f / 20 + 0.3, facing: -0.3, look: -0.3 }, 0.6, cz - 0.3);
      st.focus = st.cam.pos.distanceTo(V(0.1, 1.1, cz - 0.6)); st.cInf = 3; st.flash = f < 137 ? 0.4 * (1 - (f - 132) / 5) : 0; break;
    }
    case 3: st.cam = shelfCam(); ben(read('pnbar', 206, 306, 270), KX, KZ, true); ivy({}, IX, IZ); st.focus = st.cam.pos.distanceTo(V(KX, 1.2, KZ)); st.cInf = 4; st.flash = f < 211 ? 0.4 * (1 - (f - 206) / 5) : 0; break;
    case 4: st.cam = shelfCam(); ben(read('tnbar', 307, 418, 380), KX, KZ, true); ivy({ expr: 'neutral' }, IX, IZ); st.focus = st.cam.pos.distanceTo(V(KX, 1.2, KZ)); st.cInf = 4; break;
    case 5: st.cam = shelfCam(); ben(read('bar3', 419, 521, 470, 1), KX, KZ, true); ivy({ expr: 'neutral', look: -0.7 }, IX, IZ); st.focus = st.cam.pos.distanceTo(V(KX, 1.2, KZ)); st.cInf = 4; st.kick = jolt(f, 476, 5); break;
    case 6: // phone: Scan, avoid list, MadeGood bar, verdict
      st.cam = camKeys([{ f: 522, pos: V(0.1, 1.55, 0.6), look: V(0.0, 1.12, -3.0), fov: 48 }, { f: 906, pos: V(0.1, 1.53, 0.3), look: V(0.0, 1.13, -3.0), fov: 47 }], f, 0);
      ben({ prop: 'phone', expr: f > 855 ? 'grin' : 'smile', facing: 0, look: 0.1 }, 0.0, -2.0);
      st.focus = st.cam.pos.distanceTo(V(0, 1.2, -2.0)); st.cInf = f < 534 ? 4 : 4 + 12 * smooth((f - 534) / 12); st.flash = f < 528 ? 1 - (f - 522) / 6 : 0;
      if (f > 888) st.cInf = 16 - 12 * smooth((f - 888) / 10); break;
    case 7: { // Ben buys twenty-four (boxes pile into the cart)
      st.cam = still(V(0.15, 1.5, 1.1), V(0.15, 1.0, -3.0), 48); st.hideSign = true;
      st.cartPos = [0.15, -1.75]; st.boxes = Math.min(12, Math.floor((f - 912) / 2.4));
      ben({ expr: 'grin', facing: 0.2, look: 0.3, hands: [handAt(-0.22, 0.97), handAt(0.22, 0.97)] }, 0.15, -2.37);
      ivy({ expr: 'grin', facing: -0.3, look: -0.3, hands: [handAt(-0.16, 0.85 + 0.04 * Math.sin(f * 0.5)), handAt(0.16, 0.85 + 0.04 * Math.sin(f * 0.5 + 1))] }, 0.75, -2.2);
      st.focus = st.cam.pos.distanceTo(V(0.2, 1.0, -2.2)); st.cInf = 3; st.flash = f < 912 ? 0.4 * (1 - (f - 907) / 5) : 0; break;
    }
    case 8: { // then he reads the label anyway. Twice.
      st.cam = still(V(0.32, 1.45, 0.75), V(0.27, 1.05, -3.0), 47); st.hideSign = true;
      st.cartPos = [-0.35, -1.75]; st.boxes = 12;
      const up = smooth((f - 970) / 10), twice = f > 1030 ? smooth((f - 1030) / 6) - smooth((f - 1040) / 6) : 0;
      ben({ prop: 'mgbar', overHead: true, expr: f > 1036 ? 'grin' : 'neutral', facing: 0, look: 0.1, hands: [handAt(-0.13, 0.86), handAt(0.22 - 0.04 * up, 0.86 + 0.3 * up + 0.04 * twice)] }, 0.2, -2.15);
      ivy({ expr: f > 1036 ? 'smile' : 'neutral', facing: -0.5, look: -0.6 }, 0.66, -2.5);
      st.focus = st.cam.pos.distanceTo(V(0.3, 1.1, -2.1)); st.cInf = 3; st.flash = f < 970 ? 0.4 * (1 - (f - 965) / 5) : 0; break;
    }
  }
  return st;
}
