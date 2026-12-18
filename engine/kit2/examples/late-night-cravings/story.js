// Late Night Cravings — shot plan (30 fps). Cutting. Late-night radio call-in: DJ Marv (new) takes a call from Tasha (new, cutting)
// holding family-size cookies in aisle 7 at 10 PM → "put the cookies down" (she puts the box back in its gap) → Fitnibz: Goal
// Presets: Cutting, Sort by protein → Quest Protein Cookie (240 cal, 15 g protein) → product locator: Slaughter and Manchaca H-E-B,
// Aisle 3 → she's in aisle 7 → "Walk, Tasha" → the next song goes out to the cookies she left behind.
import { smooth, V, camKeys, blinkAt, jolt, handAt, lerp, clamp01 } from './kit.js';
import { SX, BTN, MIC, BOX0 } from './world.js';
export const TOTAL = 880;
export const MARV = { jacket: '#2a1630', pants: '#3b3f5a', boots: '#2b2e36', hat: 'cap', cap: '#2a9d8f', hair: '#1a1a1a', skin: '#8a5a3a', collar: '#ffd84a', glasses: true, moustache: true };
export const TASHA = { jacket: '#e0457b', pants: '#2f3448', boots: '#f4f1ea', hat: 'pony', hair: '#1a1a1a', skin: '#6b4026', collar: '#ffffff' };
export const SHOTS = [
  { id: 1, a: 0, b: 64, set: 'studio' }, { id: 2, a: 65, b: 115, set: 'studio' }, { id: 3, a: 116, b: 266 }, { id: 4, a: 267, b: 300, set: 'studio' }, { id: 5, a: 301, b: 332 },
  { id: 6, a: 333, b: 690 }, { id: 7, a: 691, b: 725 }, { id: 8, a: 726, b: 770 }, { id: 9, a: 771, b: 820, set: 'studio' }, { id: 10, a: 821, b: 879 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const MX = SX, MZ = -1.3, TX = -0.72, TZ = -2.8;
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: s.set || 'aisle', actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, ckbox: null, spin: false };
  const put = (id, o, x, z, op) => st.actors.push({ id, o, view: 'front', x, y: 0, z, blob: id === 'marv' ? 0 : 0.45, op: { mode: 'stand', seed: id.length * 7 + 3, blink: blinkAt(f, id.length), facing: 0, look: 0, expr: 'smile', ...op } });
  const still = (p0, p1, l0, fov = 46) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p1, look: l0.clone(), fov }], f, 0);
  const fin = (k = 0.45) => (s.a === 0 ? 0 : f < s.a + 5 ? k * (1 - (f - s.a) / 5) : 0);
  const rest = [handAt(-0.2, 0.86), handAt(0.2, 0.86)], desk = [handAt(-0.3, 1.0), handAt(0.3, 1.0)];
  const studioWide = () => still(V(SX + 0.1, 1.7, 3.2), V(SX + 0.1, 1.69, 3.0), V(SX + 0.1, 1.25, -1.3), 50);
  const studioMed = () => still(V(SX, 1.6, 1.9), V(SX, 1.59, 1.76), V(SX, 1.3, -1.3), 46);
  const aisleMed = () => still(V(-0.1, 1.5, 0.3), V(-0.1, 1.5, 0.3), V(-0.55, 1.2, -2.8), 46);
  // Tasha holding the box in her left hand (box in front of the hand plane), phone at her ear
  const boxHeld = (hx, hy) => { st.ckbox = [TX + hx - 0.1, hy - 0.17, TZ - 0.05, 0]; return handAt(hx, hy); };
  switch (s.id) {
    case 1: { // You're listening to Late Night Cravings. (studio wide, DJ at the mic)
      st.cam = studioWide();
      put('marv', MARV, MX, MZ, { expr: 'grin', facing: -0.2, look: -0.3, hands: desk });
      st.focus = st.cam.pos.distanceTo(V(SX, 1.3, MZ)); st.cInf = 0.8; break;
    }
    case 2: { // Caller, you're on the air. (presses the talk button)
      st.cam = studioMed();
      const pr = smooth((f - 70) / 6) * (1 - smooth((f - 100) / 6)), tap = f > 80 && f < 92 ? 0.04 * Math.sin((f - 80) * Math.PI / 6) : 0;
      put('marv', MARV, MX, MZ, { expr: 'grin', facing: -0.2, look: -0.4, hands: [handAt(lerp(-0.3, BTN[0], pr), lerp(1.0, BTN[1] + 0.03 + Math.abs(tap), pr)), handAt(0.3, 1.0)] });
      st.focus = st.cam.pos.distanceTo(V(SX, 1.3, MZ)); st.cInf = 2; st.flash = fin(); st.kick = jolt(f, 86, 4); break;
    }
    case 3: { // It's Tasha. She's cutting, it's ten PM, and she's holding family-size cookies.
      st.cam = aisleMed();
      put('tasha', TASHA, TX, TZ, { prop: 'phone', overHead: true, expr: f > 200 ? 'nervous' : 'smile', facing: 0.2 + 0.12 * Math.sin(f * 0.09), look: 0.3, headTilt: 4 * Math.sin(f * 0.13), hands: [boxHeld(-0.25, 1.05), handAt(0.21, 1.36)] });
      st.focus = st.cam.pos.distanceTo(V(TX, 1.2, TZ)); st.cInf = 2; st.flash = fin(); break;
    }
    case 4: { // Tasha, put the cookies down. (DJ leans into the mic, finger up)
      st.cam = studioMed();
      put('marv', MARV, MX, MZ, { expr: 'stern', facing: -0.1, look: -0.2, headTilt: -5, hands: [desk[0], handAt(0.2, 1.45)] });
      st.focus = st.cam.pos.distanceTo(V(SX, 1.3, MZ)); st.cInf = 2; st.flash = fin(); break;
    }
    case 5: { // …down. (she slides the box back into its gap on the shelf; hand on the box the whole way)
      st.cam = aisleMed();
      const k = smooth((f - 302) / 24), bx = lerp(TX - 0.35, BOX0[0], k), by = lerp(0.88, BOX0[1], k), bz = lerp(TZ - 0.05, BOX0[2], k);
      st.ckbox = [bx, by, bz, 0];
      const hx = bx - TX + 0.12, hy = by + 0.17;
      put('tasha', TASHA, TX, TZ, { prop: 'phone', overHead: true, expr: 'stern', facing: -0.3, look: -0.5, hands: [f > 328 ? rest[0] : handAt(hx, hy), handAt(0.21, 1.36)] });
      st.focus = st.cam.pos.distanceTo(V(TX, 1.2, TZ)); st.cInf = 2; st.flash = fin(); break;
    }
    case 6: { // phone: Goal Presets → Cutting, Sort → Protein → Quest Protein Cookie + locator (Slaughter and Manchaca H-E-B, Aisle 3)
      st.cam = still(V(-0.15, 1.52, 0.1), V(-0.15, 1.51, -0.05), V(-0.6, 1.28, -2.8), 46);
      put('tasha', TASHA, TX, TZ, { prop: 'phone', expr: f > 520 ? 'grin' : 'smile', look: 0.1, hands: [handAt(-0.12, 1.12), handAt(0.16, 1.18)] });
      st.focus = st.cam.pos.distanceTo(V(TX, 1.25, TZ)); st.flash = fin(0.3);
      st.cInf = f < 338 ? 2 : 2 + 12 * smooth((f - 338) / 10) * (1 - smooth((f - 680) / 10)); break;
    }
    case 7: { // She's in aisle seven. (wide; she looks up at the SNACKS · 7 sign)
      st.cam = still(V(0.15, 1.45, 1.55), V(0.15, 1.45, 1.55), V(-0.1, 1.75, -5.0), 52);
      put('tasha', TASHA, TX + 0.25, TZ, { prop: 'phone', expr: 'nervous', facing: 0.1, look: 0.2, headTilt: -10, hands: [handAt(-0.12, 1.0), handAt(0.16, 1.05)] });
      st.focus = st.cam.pos.distanceTo(V(TX, 1.4, TZ)); st.cInf = 1.2; st.flash = fin(); break;
    }
    case 8: { // Walk, Tasha. (she marches off toward the front of the store, past the camera)
      st.cam = still(V(0.15, 1.45, 1.55), V(0.15, 1.45, 1.55), V(-0.1, 1.5, -5.0), 52);
      const w = smooth((f - 734) / 34), x = lerp(TX + 0.25, 0.75, w), z = lerp(TZ, 0.4, w);
      put('tasha', TASHA, x, z, { prop: 'phone', mode: w > 0.02 && w < 0.99 ? 'march' : 'stand', phase: f / 7, expr: 'grin', facing: 0.3, look: 0.3, hands: [handAt(-0.12, 1.0), handAt(0.16, 1.05)] });
      st.focus = st.cam.pos.distanceTo(V(x, 1.2, z)); st.cInf = 1.2; st.flash = fin(); break;
    }
    case 9: { // This next song goes out… (DJ starts the record, sways)
      st.cam = studioMed(); st.spin = f > 784;
      const dr = smooth((f - 774) / 8) * (1 - smooth((f - 790) / 8));
      put('marv', MARV, MX, MZ, { expr: f > 790 ? 'grin' : 'smile', facing: 0.1, headTilt: f > 792 ? 6 * Math.sin((f - 792) * 0.21) : 0, hands: [desk[0], handAt(lerp(0.3, 0.62, dr), lerp(1.0, 0.97, dr))] });
      st.focus = st.cam.pos.distanceTo(V(SX, 1.3, MZ)); st.cInf = 2; st.flash = fin(); break;
    }
    case 10: { // …to the cookies she left behind. (the lonely box back on the shelf)
      st.cam = still(V(-0.45, 1.42, -1.6), V(-0.47, 1.42, -1.75), V(-1.28, 1.38, -2.8), 40);
      st.focus = st.cam.pos.distanceTo(V(BOX0[0], BOX0[1] + 0.17, BOX0[2])); st.cInf = 2.5; st.flash = fin(); break;
    }
  }
  return st;
}
