// The People vs. Tobi's Snack — shot plan (30 fps). Courtroom (new set). Courtroom format (bulking).
// Judge (new) bangs the gavel → Tobi (new, bulking) accused of snacking like a bird → Exhibit A: Kodiak chewy granola bar, 140 cal
// → jury gasps → defense (new) opens Fitnibz: Goal Presets Bulking, Sort Calories → Clif Builders 290 cal / 20 g (product sheet with H-E-B aisle)
// → NOT GUILTY → twist: the judge quietly asks which aisle → Aisle 11 → adjourned.
import { clamp01, smooth, V, camKeys, blinkAt, jolt, handAt } from './kit.js';
import { BLOCK } from './world.js';
export const TOTAL = 900;
export const JUDGE = { jacket: '#1f1f24', pants: '#1f1f24', boots: '#1f1f24', hat: 'bald', skin: '#d9a37a', glasses: true, collar: '#ffffff', moustache: '#d8d8d8' };
export const TOBI = { jacket: '#3b5b8a', pants: '#2b2e36', boots: '#3b2a24', hat: 'hair', hair: '#1a1a1a', skin: '#8a5a3c', collar: '#ffffff', tie: '#e8833a' };
export const DEF = { jacket: '#7a3b5f', pants: '#2b2e36', boots: '#2b2e36', hat: 'pony', hair: '#c0562a', skin: '#f1c9a5', collar: '#ffffff', lapel: true };
export const PROS = { jacket: '#56606e', pants: '#3b3f4a', boots: '#2b2e36', hat: 'hair', hair: '#6b4a2f', skin: '#f1c9a5', collar: '#ffffff', tie: '#2a6f5a', glasses: true };
const JURY = [
  { o: { jacket: '#e8483f', pants: '#2f3448', hat: 'pony', hair: '#2a1a12', skin: '#a8714c' }, x: 2.35, z: -1.75 },
  { o: { jacket: '#56a85e', pants: '#2f3448', hat: 'cap', cap: '#f2c14e', skin: '#f1c9a5' }, x: 2.95, z: -1.95 },
  { o: { jacket: '#c39be0', pants: '#2f3448', hat: 'pony', hair: '#d9c27a', skin: '#f1c9a5', glasses: true }, x: 3.5, z: -1.75 },
  { o: { jacket: '#f2a02c', pants: '#2f3448', hat: 'hair', hair: '#1a1a1a', skin: '#6b3f2a' }, x: 2.65, z: -2.45 },
  { o: { jacket: '#4f8fd6', pants: '#2f3448', hat: 'fedora', hatCol: '#3b2a24', skin: '#d9a37a', moustache: '#3b2a24' }, x: 3.25, z: -2.45 },
];
export const SHOTS = [
  { id: 1, a: 0, b: 45 }, { id: 2, a: 46, b: 170 }, { id: 3, a: 171, b: 308 }, { id: 4, a: 309, b: 362 }, { id: 5, a: 363, b: 655 },
  { id: 6, a: 656, b: 694 }, { id: 7, a: 695, b: 812 }, { id: 8, a: 813, b: 855 }, { id: 9, a: 856, b: 899 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const JX = 0.12, JY = 0.35, JZ = -3.35, TX = -1.45, TZ = -1.15, DX = -0.75, DZ = -1.25, PX = 1.25, PZ = -1.15;
/** gavel strike: 0 up, 1 head on the block; strikes start at the given frames (6 down, 2 hold, 6 up) */
const strikeK = (f, starts) => { for (const s of starts) { const L = f - s; if (L >= 0 && L < 14) return L < 4 ? smooth(L / 4) : L < 6 ? 1 : 1 - smooth((L - 6) / 8); } return 0; };
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'court', actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, gavel: null };
  const actor = (id, o, x, z, op, extra = {}) => st.actors.push({ id, o, view: 'front', x, y: extra.y ?? 0, z, blob: 0.45, ...extra, op: { mode: 'stand', seed: id.length * 3 + 1, blink: blinkAt(f, id.length * 3 + 1), ...op } });
  const still = (p0, p1, l0, fov = 46) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p0.clone(), look: l0.clone(), fov }], f, 0); // static: wood textures shimmer under any creep
  const fin = (k = 0.45) => (s.a === 0 ? 0 : f < s.a + 5 ? k * (1 - (f - s.a) / 5) : 0);
  const rest = [handAt(-0.2, 0.82), handAt(0.2, 0.82)];
  const onTable = [handAt(-0.2, 0.8), handAt(0.2, 0.8)];
  const judge = (op, strikes = []) => { const k = strikeK(f, strikes), dx = 0.36, dy = 1.18 - 0.3 * k;
    const hold = !!strikes.length;
    actor('judge', JUDGE, JX, JZ, { expr: 'stern', facing: 0, look: 0, ...op, hands: [handAt(-0.22, 0.95), hold ? handAt(dx, dy) : handAt(0.22, 0.95)] }, { y: JY });
    if (hold) st.gavel = [JX + dx + 0.02, JY + dy + 0.2, JZ + 0.42, -0.15 * (1 - k)];
    return k; };
  const jury = (expr) => JURY.forEach((j, i) => actor('jur' + i, j.o, j.x, j.z, { expr, facing: -0.5, look: -0.6, seed: 10 + i, blink: blinkAt(f, 10 + i), hands: expr === 'shock' ? [handAt(-0.1, 1.42), handAt(0.1, 1.42)] : rest }));
  const tobi = (op) => actor('tobi', TOBI, TX, TZ, { expr: 'nervous', facing: 0.2, look: 0.2, hands: onTable, ...op });
  const def = (op) => actor('def', DEF, DX, DZ, { expr: 'smile', facing: 0.2, look: 0.3, hands: rest, ...op });
  const pros = (op) => actor('pros', PROS, PX, PZ, { expr: 'stern', facing: -0.3, look: -0.4, hands: rest, ...op });
  switch (s.id) {
    case 1: { // Order in the court.
      st.cam = still(V(0.15, 1.75, 0.6), V(0.15, 1.74, 0.4), V(0.12, 1.65, -3.2), 44);
      const k = judge({ expr: 'stern' }, [8, 26]); st.kick = jolt(f, 12, 5) || jolt(f, 30, 5);
      st.focus = st.cam.pos.distanceTo(V(JX, 1.7, JZ)); st.cInf = 3; break;
    }
    case 2: { // Tobi is bulking, and he stands accused of snacking like a bird.
      st.cam = still(V(-1.1, 1.5, 2.5), V(-1.1, 1.5, 2.35), V(-1.1, 1.18, -1.2), 46);
      tobi({ expr: f > 110 ? 'nervous' : 'neutral', facing: 0.3, look: 0.4, headTilt: f > 120 ? -4 : 0 });
      def({ expr: 'neutral' });
      st.focus = st.cam.pos.distanceTo(V(-1.1, 1.2, -1.2)); st.cInf = 3; st.flash = fin(); break;
    }
    case 3: { // Exhibit A: one chewy granola bar. One hundred forty calories.
      st.cam = still(V(1.2, 1.5, 2.35), V(1.2, 1.5, 2.2), V(1.25, 1.2, -1.2), 46);
      const up = smooth((f - 182) / 10);
      pros({ prop: 'bar1', expr: f > 240 ? 'grin' : 'stern', facing: -0.2, look: -0.2, hands: [rest[0], handAt(0.26 + 0.06 * up, 0.9 + 0.32 * up)] });
      st.focus = st.cam.pos.distanceTo(V(PX, 1.3, PZ)); st.cInf = 3; st.flash = fin(); break;
    }
    case 4: { // The jury gasps.
      st.cam = still(V(2.9, 1.6, 2.3), V(2.9, 1.6, 2.15), V(2.92, 1.2, -2.1), 48);
      jury(f > 318 ? 'shock' : 'neutral'); st.kick = jolt(f, 318, 6);
      st.focus = st.cam.pos.distanceTo(V(2.9, 1.3, -2.0)); st.cInf = 3; st.flash = fin(); break;
    }
    case 5: { // The defense opens Fitnibz ... twenty grams of protein.
      st.cam = still(V(-0.85, 1.45, 1.0), V(-0.85, 1.45, 1.0), V(-0.8, 1.12, -1.2), 46); // static: wood floor shimmers under a creep
      def({ prop: 'phone', expr: f > 600 ? 'grin' : 'smile', facing: 0, look: 0.1 });
      tobi({ expr: f > 600 ? 'grin' : 'nervous', facing: 0.5, look: 0.6 });
      st.focus = st.cam.pos.distanceTo(V(DX, 1.1, DZ)); st.flash = fin(0.6);
      st.cInf = f < 372 ? 3 : 3 + 12 * smooth((f - 372) / 12) * (1 - smooth((f - 640) / 12)); break;
    }
    case 6: { // Not guilty.
      st.cam = still(V(0.15, 1.75, 0.6), V(0.15, 1.74, 0.45), V(0.12, 1.65, -3.2), 44);
      judge({ expr: 'neutral' }, [660, 676]); st.kick = jolt(f, 664, 5) || jolt(f, 680, 5);
      st.focus = st.cam.pos.distanceTo(V(JX, 1.7, JZ)); st.cInf = 3; st.flash = fin(); break;
    }
    case 7: { // One more thing, says the judge, quietly. Which aisle?
      st.cam = still(V(0.15, 1.72, 0.0), null, V(0.12, 1.66, -3.2), 44);
      const lean = smooth((f - 740) / 12);
      actor('judge', JUDGE, JX, JZ, { expr: f > 780 ? 'smile' : 'neutral', facing: 0.35 * lean, look: 0.5 * lean, headTilt: 6 * lean,
        hands: [handAt(-0.22, 0.95), lean > 0.3 ? handAt(0.2, 1.42) : handAt(0.22, 0.95)] }, { y: JY });
      st.focus = st.cam.pos.distanceTo(V(JX, 1.8, JZ)); st.cInf = 3; st.flash = fin(); break;
    }
    case 8: { // Aisle eleven.
      st.cam = still(V(-1.1, 1.5, 2.4), V(-1.1, 1.5, 2.3), V(-1.1, 1.2, -1.2), 46);
      tobi({ prop: 'phone', expr: 'grin', facing: 0.3, look: 0.5, hands: [onTable[0], handAt(0.3, 1.12)] });
      def({ expr: 'grin', facing: 0.3, look: 0.5 });
      st.focus = st.cam.pos.distanceTo(V(TX, 1.3, TZ)); st.cInf = 3; st.flash = fin(); break;
    }
    case 9: { // Court is adjourned.
      st.cam = still(V(-0.8, 1.75, 2.2), V(-0.8, 1.75, 2.2), V(-0.45, 1.45, -3.0), 52);
      judge({ expr: 'smile' }, [872]); st.kick = jolt(f, 876, 5);
      actor('tobi', TOBI, -1.0, TZ, { expr: 'grin', facing: 0.2, look: 0.3, hands: [handAt(-0.25, 1.3), handAt(0.25, 1.3)] });
      actor('def', DEF, -0.35, DZ - 0.15, { expr: 'grin', facing: 0.2, look: 0.3, hands: rest });
      pros({ expr: 'nervous' });
      st.focus = st.cam.pos.distanceTo(V(0.4, 1.2, -1.8)); st.cInf = 2; st.flash = fin(); break;
    }
  }
  return st;
}
