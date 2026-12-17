// Coming Soon: The Sandwich — shot plan (30 fps). Low fat. Movie-trailer parody of a deli order: "In a world…" → Marlon (new)
// watches his fat, ticket #42 → beef salami 9 g fat a serving → "This summer, he opens Fitnibz" → Macros → Other Filters →
// Low Fat (Fat ≤3g per 100 cal) → smoked turkey breast, 1 g fat → "Rated: delicious" → "Coming soon" (clerk slices the turkey)
// → twist: #43 (new) has been waiting behind him the entire trailer.
import { clamp01, smooth, V, camKeys, blinkAt, jolt, handAt, lerp } from './kit.js';
import { TRAYS, SLICER } from './world.js';
export const TOTAL = 870;
export const MARLON = { jacket: '#3b5b8a', pants: '#2b2e36', boots: '#3b2a24', hat: 'hair', hair: '#1a1a1a', skin: '#8a5a3c', moustache: '#1a1a1a', collar: '#ffffff', build: 'stout', buttons: true };
export const CLERK = { jacket: '#f4f1ea', pants: '#2f3448', boots: '#2b2e36', hat: 'cap', cap: '#e8483f', hair: '#6b4a2f', skin: '#f1c9a5', collar: '#e8483f' };
export const NEXT = { jacket: '#f2c14e', pants: '#3b3f52', boots: '#ffffff', hat: 'bald', hair: '#a7adb5', skin: '#e2b08c', glasses: true, moustache: '#a7adb5', collar: '#ffffff' };
export const SHOTS = [
  { id: 1, a: 0, b: 107 }, { id: 2, a: 108, b: 185 }, { id: 3, a: 186, b: 262 }, { id: 4, a: 263, b: 360 }, { id: 5, a: 361, b: 430 },
  { id: 6, a: 431, b: 633 }, { id: 7, a: 634, b: 689 }, { id: 8, a: 690, b: 766 }, { id: 9, a: 767, b: 869 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const MX = -0.6, MZ = 0.35, CX = 0.25, CZ = -1.72, NX = 0.95, NZ = 1.55;
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'deli', actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, serving: f >= 222 ? 42 : 41, slice: 0 };
  const put = (id, o, x, z, op, extra = {}) => st.actors.push({ id, o, view: 'front', x, y: 0, z, blob: 0.45, op: { mode: 'stand', seed: id.length * 7 + 3, blink: blinkAt(f, id.length + 2), ...op }, ...extra });
  const still = (p0, p1, l0, fov = 46) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p1, look: l0.clone(), fov }], f, 0);
  const fin = (k = 0.45) => (s.a === 0 ? 0 : f < s.a + 5 ? k * (1 - (f - s.a) / 5) : 0);
  const rest = [handAt(-0.2, 0.86), handAt(0.2, 0.86)];
  const next = (expr = 'neutral', extra = {}) => put('next', NEXT, NX, NZ, { expr, facing: -0.3, look: -0.3, hands: rest, ...extra });
  const clerk = (op = {}) => put('clerk', CLERK, CX, CZ, { expr: 'smile', facing: 0, look: 0.1, hands: [handAt(-0.22, 1.2), handAt(0.22, 1.2)], ...op });
  switch (s.id) {
    case 1: { // In a world… (title card until ~50) where every sandwich has a secret… (slow push across the case)
      st.cam = camKeys([{ f: 0, pos: V(-1.2, 1.35, 2.6), look: V(-0.2, 0.85, -0.9), fov: 50 }, { f: 107, pos: V(0.6, 1.3, 2.1), look: V(0.2, 0.85, -0.9), fov: 50 }], f, 0);
      clerk({ expr: 'neutral' });
      st.focus = st.cam.pos.distanceTo(V(0, 0.8, -0.85)); st.cInf = 1.5; break;
    }
    case 2: { // one man is watching his fat.
      st.cam = camKeys([{ f: 108, pos: V(MX, 1.5, 3.6), look: V(MX, 1.2, MZ), fov: 46 }, { f: 185, pos: V(MX, 1.48, 3.0), look: V(MX, 1.25, MZ), fov: 46, roll: 2 }], f, 0);
      put('marlon', MARLON, MX, MZ, { expr: 'stern', facing: 0, look: 0, hands: rest });
      st.focus = st.cam.pos.distanceTo(V(MX, 1.3, MZ)); st.cInf = 3; st.flash = fin(); break;
    }
    case 3: { // Marlon. Number forty-two. (wide: counter, clerk, NOW SERVING flips to 42, #43 waiting behind)
      st.cam = still(V(0.1, 1.7, 6.0), V(0.1, 1.69, 5.8), V(0.15, 1.2, -0.5), 54);
      clerk({ expr: f > 228 ? 'grin' : 'smile', hands: f > 224 ? [handAt(-0.22, 1.2), handAt(0.32, 1.55)] : undefined });
      put('marlon', MARLON, MX, MZ, { expr: f > 230 ? 'grin' : 'neutral', facing: 0.2, look: 0.3, hands: rest });
      next('neutral');
      st.focus = st.cam.pos.distanceTo(V(MX, 1.2, MZ)); st.cInf = 1; st.flash = fin(); break;
    }
    case 4: { // Beef salami: nine grams of fat a serving. (over the case, salami tray front and centre)
      st.cam = still(V(-0.85, 1.5, 3.0), V(-0.85, 1.49, 2.85), V(-0.75, 1.0, -0.8), 50);
      put('marlon', MARLON, MX, MZ, { expr: f > 300 ? 'shock' : 'nervous', facing: -0.2, look: -0.4, hands: rest }, { blob: 0 });
      clerk({ expr: 'neutral' });
      st.kick = jolt(f, 301, 6); st.focus = st.cam.pos.distanceTo(V(TRAYS.salami[0], 0.8, TRAYS.salami[1])); st.cInf = 2.5; st.flash = fin(); break;
    }
    case 5: { // This summer, he opens Fitnibz. (low heroic angle, phone up)
      st.cam = camKeys([{ f: 361, pos: V(MX + 0.3, 0.95, 2.9), look: V(MX, 1.35, MZ), fov: 48 }, { f: 430, pos: V(MX + 0.25, 1.0, 2.55), look: V(MX, 1.38, MZ), fov: 48, roll: -3 }], f, 0);
      put('marlon', MARLON, MX, MZ, { prop: 'phone', expr: f > 395 ? 'grin' : 'stern', facing: 0, look: 0.1 });
      st.focus = st.cam.pos.distanceTo(V(MX, 1.3, MZ)); st.cInf = 2.5; st.flash = fin(); break;
    }
    case 6: { // phone: Macros → Other Filters → Low Fat → smoked turkey breast
      st.cam = still(V(MX + 0.1, 1.5, 3.05), V(MX + 0.1, 1.49, 2.9), V(MX + 0.05, 1.25, MZ), 46);
      put('marlon', MARLON, MX, MZ, { prop: 'phone', expr: f > 600 ? 'grin' : 'smile', facing: 0, look: 0.1 });
      st.focus = st.cam.pos.distanceTo(V(MX, 1.2, MZ)); st.flash = fin(0.6);
      st.cInf = f < 436 ? 3 : 3 + 12 * smooth((f - 436) / 12) * (1 - smooth((f - 616) / 12)); break;
    }
    case 7: { // Rated: delicious. (Marlon points at the turkey; clerk nods)
      st.cam = still(V(-0.6, 1.55, 3.8), V(-0.6, 1.54, 3.6), V(-0.6, 1.2, -0.6), 50);
      put('marlon', MARLON, MX, MZ, { expr: 'grin', facing: -0.1, look: -0.1, hands: [rest[0], handAt(0.3, 1.25)] });
      clerk({ expr: 'grin' });
      st.focus = st.cam.pos.distanceTo(V(MX, 1.2, MZ)); st.cInf = 2; st.flash = fin(); break;
    }
    case 8: { // Coming soon, to a sandwich near you. (insert: the automatic slicer runs, turkey slices stack up)
      st.cam = still(V(0.85, 1.48, -1.0), V(0.86, 1.47, -1.1), V(0.95, 1.12, -2.25), 44);
      st.slice = clamp01((f - 700) / 60);
      st.focus = st.cam.pos.distanceTo(V(SLICER.x - 0.2, 1.2, SLICER.z)); st.cInf = 2.5; st.flash = fin(); break;
    }
    case 9: { // And number forty-three has been waiting this entire trailer. (#43, ticket in hand; the sign still says 42)
      st.cam = camKeys([{ f: 767, pos: V(NX - 0.1, 1.55, 4.4), look: V(NX - 0.05, 1.25, NZ), fov: 46 }, { f: 869, pos: V(NX - 0.1, 1.53, 3.9), look: V(NX - 0.05, 1.28, NZ), fov: 46 }], f, 0);
      next(f > 820 ? 'dazed' : 'stern', { headTilt: f > 820 ? -6 : 0 });
      st.focus = st.cam.pos.distanceTo(V(NX, 1.3, NZ)); st.cInf = 2.5; st.flash = fin(); break;
    }
  }
  return st;
}
