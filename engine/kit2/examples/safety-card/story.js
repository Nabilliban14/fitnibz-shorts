// Please Review the Safety Card — shot plan (30 fps). Egg allergy. Flight-safety-demo parody at a family picnic: Aunt Rita (new)
// does the "safety demonstration" for Ava (new, egg allergy) → potato salad: mayo → mayo: eggs → deviled eggs → Mom (new) scans
// the mayo with the Fitnibz barcode scanner: "Contains Eggs, which you avoid" → Tags → Avoid allergens: Eggs → Hellmann's Plant
// Based Mayo (no eggs, still read the label) → "Thank you for choosing Aunt Rita's picnic" → she points everyone to the
// (now plant-based) potato salad.
import { clamp01, smooth, V, camKeys, blinkAt, jolt, handAt, lerp } from './kit.js';
import { TOP, BOWL, EGGS, JAR0 } from './world.js';
export const TOTAL = 920;
export const AVA = { jacket: '#f2c14e', pants: '#4f8fd6', boots: '#ffffff', hat: 'pony', hair: '#3a1f14', skin: '#a8714a', collar: '#ffffff', build: 'kid' };
export const MOM = { jacket: '#2a9d8f', pants: '#2f3448', boots: '#f4f1ea', hat: 'hair', hair: '#2a1a12', skin: '#a8714a', collar: '#ffffff', buttons: true };
export const RITA = { jacket: '#d64545', pants: '#2b2e36', boots: '#2b2e36', hat: 'pony', hair: '#c0562a', skin: '#e8b48f', collar: '#ffffff', tie: '#ffd84a', lapel: true };
export const SHOTS = [
  { id: 1, a: 0, b: 70 }, { id: 2, a: 71, b: 158 }, { id: 3, a: 159, b: 185 }, { id: 4, a: 186, b: 265 }, { id: 5, a: 266, b: 333 },
  { id: 6, a: 334, b: 417 }, { id: 7, a: 418, b: 487 }, { id: 8, a: 488, b: 732 }, { id: 9, a: 733, b: 780 }, { id: 10, a: 781, b: 854 }, { id: 11, a: 855, b: 919 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const AX = -1.62, AZ = -0.45, MX = -1.12, MZ = 0.08, RX = 1.45, RZ = -0.35;
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'park', actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, jar: null, card: null, newJar: f >= 781 };
  const put = (id, o, x, z, op) => st.actors.push({ id, o, view: 'front', x, y: 0, z, blob: 0.45, op: { mode: 'stand', seed: id.length * 9 + 1, blink: blinkAt(f, id.length + 1), ...op } });
  const still = (p0, p1, l0, fov = 46) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p1, look: l0.clone(), fov }], f, 0);
  const fin = (k = 0.45) => (s.a === 0 ? 0 : f < s.a + 5 ? k * (1 - (f - s.a) / 5) : 0);
  const rest = [handAt(-0.2, 0.86), handAt(0.2, 0.86)], kidRest = [handAt(-0.15, 0.6), handAt(0.15, 0.6)];
  const ava = (op = {}) => put('ava', AVA, AX, AZ, { expr: 'smile', facing: 0.2, look: 0.3, hands: kidRest, ...op });
  const mom = (op = {}) => put('mom', MOM, MX, MZ, { expr: 'smile', facing: 0.2, look: 0.3, hands: rest, ...op });
  const rita = (op = {}) => put('rita', RITA, RX, RZ, { expr: 'smile', facing: -0.2, look: -0.3, hands: rest, ...op });
  const wide = () => still(V(-0.1, 1.7, 6.6), V(-0.1, 1.69, 6.35), V(-0.1, 1.0, -0.6), 58);
  // flight-attendant arm keys: both arms out pointing to the "exits" (left/right), waves of the hands
  const demo = (t) => [handAt(-0.5 - 0.03 * Math.sin(t), 1.32), handAt(0.5 + 0.03 * Math.sin(t), 1.32)];
  switch (s.id) {
    case 1: { // Welcome to Aunt Rita's picnic. (wide; Rita's welcome "exits" gesture)
      st.cam = wide();
      ava(); mom(); rita({ expr: 'grin', facing: -0.1, look: -0.1, hands: f > 14 ? demo(f * 0.25) : rest });
      st.focus = 5.6; st.cInf = 0.8; break;
    }
    case 2: { // Ava has an egg allergy, so please review…
      st.cam = still(V(-1.35, 1.3, 2.9), V(-1.35, 1.29, 2.75), V(-1.35, 0.98, -0.25), 48);
      ava({ expr: f > 96 ? 'nervous' : 'smile', facing: 0.1, look: 0.1 }); mom({ facing: -0.2, look: -0.4 });
      st.focus = st.cam.pos.distanceTo(V(-1.35, 0.9, -0.2)); st.cInf = 2; st.flash = fin(); break;
    }
    case 3: { // …the safety card. (Rita holds the card up beside her face)
      st.cam = still(V(RX + 0.1, 1.5, 2.6), V(RX + 0.1, 1.49, 2.45), V(RX + 0.1, 1.3, RZ), 46);
      const h = handAt(0.24, 1.42); rita({ expr: 'grin', facing: 0, look: 0.1, hands: [rest[0], h], overHead: true });
      st.card = [RX + 0.24, 1.42 + 0.15, RZ - 0.03];
      st.focus = st.cam.pos.distanceTo(V(RX, 1.4, RZ)); st.cInf = 2.5; st.flash = fin(); break;
    }
    case 4: { // Potato salad: made with mayo. (insert across the table: bowl + jar)
      st.cam = still(V(0.1, 1.45, 1.7), V(0.1, 1.44, 1.55), V(0.1, 0.85, -1.1), 48);
      st.focus = st.cam.pos.distanceTo(V(0.0, TOP, -1.1)); st.cInf = 2.5; st.flash = fin(); break;
    }
    case 5: { // Mayo: made with eggs. (Rita holds the jar up)
      st.cam = still(V(RX + 0.1, 1.5, 2.6), V(RX + 0.1, 1.49, 2.45), V(RX + 0.1, 1.3, RZ), 46);
      const hy = 1.3; rita({ expr: f > 296 ? 'stern' : 'smile', facing: 0, look: 0.1, hands: [rest[0], handAt(0.26, hy)], overHead: true });
      st.jar = [RX + 0.26, hy - 0.07, RZ - 0.03];
      st.focus = st.cam.pos.distanceTo(V(RX, 1.4, RZ)); st.cInf = 2.5; st.flash = fin(); break;
    }
    case 6: { // Deviled eggs: self-explanatory. (insert: the platter, then Ava's flat look)
      if (f < 368) { st.cam = still(V(0.25, 1.22, 0.15), V(0.25, 1.21, 0.05), V(0.22, 0.8, -1.15), 44); st.focus = st.cam.pos.distanceTo(V(EGGS[0], TOP, EGGS[1])); st.cInf = 2.5; }
      else { st.cam = camKeys([{ f: 368, pos: V(AX + 0.1, 1.2, 2.0), look: V(AX + 0.05, 0.95, AZ), fov: 46 }, { f: 417, pos: V(AX + 0.1, 1.19, 1.85), look: V(AX + 0.05, 0.95, AZ), fov: 46 }], f, 0);
        ava({ expr: 'stern', facing: 0, look: 0.1 }); st.focus = st.cam.pos.distanceTo(V(AX, 0.8, AZ)); st.cInf = 2.5; }
      st.jar = [RX + 0.24, 1.23, RZ + 0.08]; st.flash = fin() + (f >= 368 && f < 373 ? 0.45 * (1 - (f - 368) / 5) : 0); break;
    }
    case 7: { // Mom scans the mayo with Fitnibz. (jar in one hand, phone in the other)
      st.cam = still(V(MX + 0.15, 1.45, 2.75), V(MX + 0.15, 1.44, 2.6), V(MX + 0.1, 1.18, MZ), 46);
      mom({ prop: 'phone', expr: 'smile', facing: 0, look: -0.2, hands: [handAt(-0.24, 1.08), handAt(0.2, 1.12)] });
      st.jar = [MX - 0.24, 1.08 - 0.065, MZ + 0.08];
      st.focus = st.cam.pos.distanceTo(V(MX, 1.2, MZ)); st.cInf = 2; st.flash = fin(); break;
    }
    case 8: { // phone: scanner → "Contains Eggs, which you avoid" → Tags → Avoid allergens: Eggs → Hellmann's Plant Based Mayo
      st.cam = still(V(MX + 0.15, 1.45, 2.6), V(MX + 0.15, 1.44, 2.45), V(MX + 0.1, 1.2, MZ), 46);
      mom({ prop: 'phone', expr: f > 690 ? 'grin' : 'smile', facing: 0, look: 0.1, hands: [handAt(-0.24, 1.08), handAt(0.2, 1.12)] });
      st.jar = [MX - 0.24, 1.08 - 0.065, MZ + 0.08];
      st.focus = st.cam.pos.distanceTo(V(MX, 1.2, MZ)); st.flash = fin(0.3);
      st.cInf = f < 490 ? 2 : 2 + 12 * smooth((f - 490) / 10) * (1 - smooth((f - 712) / 12)); break;
    }
    case 9: { // No eggs. Still read the label. (Mom nods, jar back on the table)
      st.cam = still(V(-1.35, 1.35, 2.9), V(-1.35, 1.34, 2.75), V(-1.35, 1.0, -0.25), 48);
      mom({ prop: 'phone', expr: 'smile', facing: -0.1, look: -0.3, headTilt: 4 * Math.sin(f * 0.25) }); ava({ expr: 'grin' });
      st.focus = st.cam.pos.distanceTo(V(-1.35, 1.0, -0.2)); st.cInf = 2; st.flash = fin(); break;
    }
    case 10: { // Thank you for choosing Aunt Rita's picnic. (wide; Rita takes a bow; plant-based jar now on the table)
      st.cam = wide();
      const bow = smooth((f - 800) / 10) * (1 - smooth((f - 836) / 10));
      ava({ expr: 'grin' }); put('mom', MOM, -1.4, -1.0, { expr: 'grin', facing: 0.2, look: 0.2, hands: rest }); rita({ expr: 'grin', facing: -0.1, look: -0.1, headTilt: 12 * bow, hands: [handAt(-0.1, 1.0), handAt(0.1, 1.0)] });
      st.focus = 5.6; st.cInf = 0.8; st.flash = fin(); break;
    }
    case 11: { // Please exit toward the potato salad. (Rita points both arms at the bowl; Ava steps up to it)
      st.cam = still(V(-0.1, 1.6, 5.6), V(-0.1, 1.59, 5.4), V(-0.1, 0.95, -0.6), 60);
      const w = smooth((f - 862) / 44), P0 = [AX, AZ], P1 = [-1.2, 0.08], P2 = [-0.42, 0.05], L1 = Math.hypot(P1[0] - P0[0], P1[1] - P0[1]), L2 = Math.hypot(P2[0] - P1[0], P2[1] - P1[1]);
      const d = w * (L1 + L2), [a, b] = d < L1 ? [P0, P1] : [P1, P2], u = d < L1 ? d / L1 : (d - L1) / L2;
      put('ava', AVA, lerp(a[0], b[0], u), lerp(a[1], b[1], u), { mode: w > 0.02 && w < 0.98 ? 'march' : 'stand', phase: f / 7, expr: 'grin', facing: 0.4, look: 0.5, hands: kidRest, seed: 37, blink: blinkAt(f, 4) });
      put('mom', MOM, -1.4, -1.0, { expr: 'grin', facing: 0.3, look: 0.4, hands: rest });
      rita({ expr: 'grin', facing: -0.3, look: -0.5, hands: [handAt(-0.55, 1.12), handAt(-0.25, 1.15)] });
      st.focus = st.cam.pos.distanceTo(V(0, 1.0, -0.6)); st.cInf = 1.2; st.flash = fin(); break;
    }
  }
  return st;
}
