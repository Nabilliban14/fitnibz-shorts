// But Wait, There's More — shot plan (30 fps). Cutting. Infomercial parody: black-and-white "before" footage of Carmen (new)
// blacking out at the 3 p.m. vending machine and eating a 250-cal candy bar → colour studio: "Meet Carmen" → Fitnibz Goal Presets
// → Cutting, Sort by Protein → Quest Hero Bar (150 cal, 18 g protein) → "Not sold in stores! Just kidding" → product locator:
// Gulfgate H-E-B, Aisle 8, $2.82 → twist (fine print): side effects may include telling every coworker about it.
import { clamp01, smooth, V, camKeys, blinkAt, jolt, handAt, biteK, chewing, biteHand, lerp } from './kit.js';
import { VEND, PED } from './world.js';
export const TOTAL = 830;
export const CARMEN = { jacket: '#7b5cd6', pants: '#2b2e36', boots: '#2a1630', hat: 'pony', hair: '#3a1f14', skin: '#c68a5e', collar: '#ffffff', lapel: true };
export const KEN = { jacket: '#4f8fd6', pants: '#3b3f52', boots: '#3b2a24', hat: 'hair', hair: '#c9853a', skin: '#f1c9a5', glasses: true, collar: '#ffffff', tie: '#f2c14e' };
export const JO = { jacket: '#56a85e', pants: '#2f3448', boots: '#f4f1ea', hat: 'pony', hair: '#d9a05a', skin: '#e8b48f', collar: '#fff1d6', buttons: true };
export const SHOTS = [
  { id: 1, a: 0, b: 71 }, { id: 2, a: 72, b: 148 }, { id: 3, a: 149, b: 181 }, { id: 4, a: 182, b: 294 }, { id: 5, a: 295, b: 364 },
  { id: 6, a: 365, b: 594 }, { id: 7, a: 595, b: 660 }, { id: 8, a: 661, b: 733 }, { id: 9, a: 734, b: 829 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
const OX = -0.35, OZ = -0.75; // Carmen in the office, beside the vending machine
const SX = 99.65, SZ = 0.2;   // Carmen on the studio floor mark
const B4 = [208, 250];
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'bw', actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null };
  const put = (id, o, x, z, op) => st.actors.push({ id, o, view: 'front', x, y: 0, z, blob: 0.45, op: { mode: 'stand', seed: id.length * 5 + 2, blink: blinkAt(f, id.length + 3), ...op } });
  const still = (p0, p1, l0, fov = 46) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p1, look: l0.clone(), fov }], f, 0);
  const fin = (k = 0.45) => (s.a === 0 ? 0 : f < s.a + 5 ? k * (1 - (f - s.a) / 5) : 0);
  const rest = [handAt(-0.2, 0.86), handAt(0.2, 0.86)];
  const studioCam = (fov = 50) => still(V(SX + 0.55, 1.5, 4.2), V(SX + 0.55, 1.49, 4.0), V(SX + 0.55, 1.2, -0.3), fov);
  switch (s.id) {
    case 1: { // Are you cutting? Do you hit three p.m. (B&W: Carmen stares up at the 3:00 clock)
      st.cam = still(V(-0.3, 1.55, 3.6), V(-0.3, 1.54, 3.4), V(-0.4, 1.45, -1.2), 50);
      put('carmen', CARMEN, OX, OZ, { expr: f > 50 ? 'nervous' : 'neutral', facing: -0.2, look: -0.5, hands: rest });
      st.focus = st.cam.pos.distanceTo(V(OX, 1.2, OZ)); st.cInf = 1.5; break;
    }
    case 2: { // and black out in front of the vending machine? (dazed stare; the frame blacks out 110–120)
      st.cam = still(V(0.35, 1.5, 3.2), V(0.35, 1.49, 3.0), V(0.4, 1.15, -1.2), 50);
      put('carmen', CARMEN, OX, OZ, { expr: f > 92 ? 'dazed' : 'nervous', facing: 0.4, look: 0.8, headTilt: f > 92 ? 4 * Math.sin(f * 0.15) : 0, hands: rest });
      st.focus = st.cam.pos.distanceTo(V(OX, 1.2, OZ)); st.cInf = 1.5; st.flash = fin(); break;
    }
    case 3: { // Meet Carmen. (colour studio, waves on her floor mark)
      st.set = 'studio'; st.cam = studioCam();
      const wv = Math.sin(f * 0.5) * 0.06;
      put('carmen', CARMEN, SX, SZ, { expr: 'grin', facing: 0, look: 0, hands: [rest[0], handAt(0.32 + wv, 1.62)] });
      st.focus = st.cam.pos.distanceTo(V(SX, 1.2, SZ)); st.cInf = 1; st.flash = fin(0.3); break;
    }
    case 4: { // Every afternoon, a two hundred fifty calorie candy bar. (B&W: two real bites of the candy bar)
      st.cam = still(V(-0.1, 1.5, 2.9), V(-0.1, 1.49, 2.75), V(-0.2, 1.25, -1.2), 48);
      const op = { prop: 'bar1', overHead: true }, k = biteK(f, B4, 9, 5, 9);
      put('carmen', CARMEN, OX, OZ, { ...op, expr: k > 0.6 ? 'shock' : chewing(f, B4) ? 'grin' : 'smile', facing: 0, look: 0.1, hands: [rest[0], biteHand(CARMEN, { mode: 'stand', seed: 32, ...op }, k, [0.18, 1.02], 'bar1')] });
      st.focus = st.cam.pos.distanceTo(V(OX, 1.3, OZ)); st.cInf = 2; st.flash = fin(); break;
    }
    case 5: { // Then Carmen tried Fitnibz. (colour studio, phone)
      st.set = 'studio'; st.cam = studioCam(48);
      put('carmen', CARMEN, SX, SZ, { prop: 'phone', expr: 'grin', facing: 0, look: 0.1 });
      st.focus = st.cam.pos.distanceTo(V(SX, 1.2, SZ)); st.cInf = 1.5; st.flash = fin(0.3); break;
    }
    case 6: { // phone: Goal Presets → Cutting, Sort → Protein → Quest Hero Bar
      st.set = 'studio'; st.cam = still(V(SX + 0.2, 1.48, 2.9), V(SX + 0.2, 1.47, 2.75), V(SX + 0.15, 1.22, SZ), 46);
      put('carmen', CARMEN, SX, SZ, { prop: 'phone', expr: f > 560 ? 'grin' : 'smile', facing: 0, look: 0.1 });
      st.focus = st.cam.pos.distanceTo(V(SX, 1.2, SZ)); st.flash = fin(0.6);
      st.cInf = f < 370 ? 2 : 2 + 12 * smooth((f - 370) / 12) * (1 - smooth((f - 570) / 12)); break;
    }
    case 7: { // Not sold in stores! Just kidding. (presents the spinning pack on the pedestal)
      st.set = 'studio'; st.cam = studioCam(50);
      put('carmen', CARMEN, SX, SZ, { expr: f > 640 ? 'grin' : 'shock', facing: 0.3, look: 0.6, hands: [rest[0], handAt(0.42, 1.12)] });
      st.kick = jolt(f, 641, 5); st.focus = st.cam.pos.distanceTo(V(SX + 0.6, 1.1, SZ)); st.cInf = 1; st.flash = fin(); break;
    }
    case 8: { // Gulfgate H-E-B, aisle eight. (phone: the product locator row)
      st.set = 'studio'; st.cam = still(V(SX + 0.2, 1.48, 2.9), V(SX + 0.2, 1.47, 2.8), V(SX + 0.15, 1.22, SZ), 46);
      put('carmen', CARMEN, SX, SZ, { prop: 'phone', expr: 'grin', facing: 0, look: 0.1 });
      st.focus = st.cam.pos.distanceTo(V(SX, 1.2, SZ)); st.flash = fin(0.6);
      st.cInf = 2 + 12 * smooth((f - 661) / 8) * (1 - smooth((f - 712) / 10)); break;
    }
    case 9: { // Side effects may include telling every coworker about it. (colour office: Carmen + bar, two tired coworkers)
      st.set = 'office';
      st.cam = still(V(199.95, 1.55, 4.1), V(199.95, 1.54, 3.9), V(199.95, 1.2, -1.0), 52);
      const talk = Math.sin(f * 0.35) * 0.05;
      put('ken', KEN, 198.95, -0.55, { expr: f > 780 ? 'dazed' : 'neutral', facing: 0.3, look: 0.5, hands: rest });
      put('carmen', CARMEN, 199.95, -0.2, { prop: 'clif', expr: 'grin', facing: 0, look: 0, hands: [handAt(-0.28, 1.2 + talk), handAt(0.2, 1.15)] });
      put('jo', JO, 200.95, -0.65, { expr: f > 795 ? 'dazed' : 'neutral', facing: -0.3, look: -0.5, hands: rest });
      st.focus = st.cam.pos.distanceTo(V(199.95, 1.2, -0.2)); st.cInf = 1.2; st.flash = fin(); break;
    }
  }
  return st;
}
