// Hardgainers Anonymous — shot plan (30 fps). Bulking. Community-center meeting room (new).
// Tyrell (new, skinny, grey hoodie) introduces himself at a support group: he forgets to eat; today's whole snack was one
// 90-calorie chewy granola bar → the group gasps → leader Big Lou (new) hands him his phone → Goal Presets → Bulking → Sort by
// Calories → Kind Protein Max Bar (250 cal, 20 g protein) → he bought the box → now he's on snacks next week. Twist: the rice cakes are worried.
import { smooth, easeOut, backOut, V, camKeys, blinkAt, jolt, handAt, lerp, clamp01 } from './kit.js';
import { CHAIRS, SEATH, TABLE, PLATE } from './world.js';
export const TOTAL = 892;
export const TYRELL = { jacket: '#8a96a8', pants: '#2b2e36', boots: '#f4f1ea', hat: 'hair', hair: '#1a1a1a', skin: '#6b4026', muscle: 0, collar: '#8a96a8' };
export const LOU = { jacket: '#2f4f7a', pants: '#3b3f52', boots: '#2b2e36', hat: 'bald', skin: '#c98a5a', bare: true, sleeve: true, muscle: 1, collar: '#2f4f7a', moustache: '#3b2a24' };
const M1 = { jacket: '#e8833a', pants: '#3b3f52', boots: '#2b2e36', hat: 'pony', hair: '#c98a4a', skin: '#f1c9a5', muscle: 0, collar: '#e8833a' };
const M2 = { jacket: '#56a85e', pants: '#2b2e36', boots: '#2b2e36', hat: 'cap', cap: '#e8483f', skin: '#e0b48c', muscle: 0, collar: '#56a85e', glasses: true };
const M3 = { jacket: '#c39be0', pants: '#3b3f52', boots: '#2b2e36', hat: 'hair', hair: '#2a1630', skin: '#8a5a3a', muscle: 0.1, collar: '#c39be0' };
export const SHOTS = [
  { id: 1, a: 0, b: 105 }, { id: 2, a: 106, b: 232 }, { id: 3, a: 233, b: 280 }, { id: 4, a: 281, b: 325 }, { id: 5, a: 326, b: 412 },
  { id: 6, a: 413, b: 735 }, { id: 7, a: 736, b: 767 }, { id: 8, a: 768, b: 842 }, { id: 9, a: 843, b: 891 },
].map((s) => ({ ...s, set: 'room' }));
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const TX = 0.25, TZ = -0.9;
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: s.set, actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, kindBox: false };
  const put = (id, o, x, z, op, blob = 0.45) => st.actors.push({ id, o, view: 'front', x, y: 0, z, blob, op: { mode: 'stand', seed: id.length * 7 + 3, blink: blinkAt(f, id.length + 2), facing: 0, look: 0, expr: 'neutral', ...op } });
  const still = (p0, l0, fov = 46) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p0.clone(), look: l0.clone(), fov }], f, 0);
  const glide = (p0, l0, p1, l1, fov = 46) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p1, look: l1, fov }], f, 0);
  const fin = (k = 0.45) => (s.a === 0 ? 0 : f < s.a + 5 ? k * (1 - (f - s.a) / 5) : 0);
  const seated = { mode: 'sit', seat: SEATH }, lap = [handAt(-0.14, 0.62), handAt(0.14, 0.62)];
  const sitAt = (id, o, i, op) => put(id, o, CHAIRS[i][0], CHAIRS[i][1] + 0.03, { ...seated, hands: lap, overHead: true, ...op }, 0.35);
  const group = (gasp = 0, lou = true) => {
    const cheek = (sx) => [handAt(-0.13 * sx, lerp(0.62, 1.12, gasp)), handAt(0.13 * sx, lerp(0.62, 1.12, gasp))];
    sitAt('m1', M1, 0, { expr: gasp > 0.3 ? 'shock' : 'neutral', look: 0.4, facing: 0.3, hands: gasp > 0.02 ? cheek(1) : lap });
    sitAt('m2', M2, 2, { expr: gasp > 0.3 ? 'shock' : 'smile', look: -0.3, facing: -0.2, hands: gasp > 0.02 ? cheek(1) : lap });
    sitAt('m3', M3, 3, { expr: gasp > 0.3 ? 'shock' : 'neutral', look: -0.5, facing: -0.35, hands: gasp > 0.02 ? cheek(1) : lap });
    if (lou) sitAt('lou', LOU, 1, { expr: gasp > 0.3 ? 'shock' : 'neutral', look: 0.2, facing: 0.15 });
  };
  switch (s.id) {
    case 1: { // Hi, I'm Tyrell, and I forget to eat. (wide: the circle; Tyrell stands up front and waves)
      st.cam = glide(V(0.05, 1.55, 3.9), V(0.0, 1.3, -1.6), V(0.08, 1.5, 3.4), V(0.05, 1.3, -1.6), 50);
      const wave = f < 40 ? Math.sin(f * 0.5) : 0;
      put('tyrell', TYRELL, TX, TZ, { expr: f > 60 ? 'nervous' : 'smile', look: -0.1, hands: [handAt(-0.2, 0.88), f < 44 ? handAt(0.36 + 0.05 * wave, 1.5) : handAt(0.2, 0.88)] });
      group(0);
      st.focus = st.cam.pos.distanceTo(V(TX, 1.3, TZ)); st.cInf = 0.8; break;
    }
    case 2: { // I'm bulking, and my whole snack today was one chewy granola bar. (medium; he holds up the tiny bar)
      st.cam = still(V(0.05, 1.4, TZ + 3.4), V(0.1, 1.35, TZ), 46);
      const up = smooth((f - 186) / 10);
      put('tyrell', TYRELL, TX, TZ, { prop: up > 0.05 ? 'granb' : null, expr: 'nervous', look: 0.1 * up, hands: [handAt(-0.2, 0.88), handAt(lerp(0.2, 0.18, up), lerp(0.88, 1.22, up))] });
      st.focus = st.cam.pos.distanceTo(V(TX, 1.3, TZ)); st.cInf = 1.5; st.flash = fin(); break;
    }
    case 3: { // Ninety calories. (closer on the bar held up beside his face)
      st.cam = still(V(0.3, 1.3, TZ + 2.2), V(TX + 0.03, 1.22, TZ), 46); st.hideBanner = true;
      put('tyrell', TYRELL, TX, TZ, { prop: 'granb', expr: 'nervous', look: 0.2, headTilt: 5, hands: [handAt(-0.2, 0.88), handAt(0.18, 1.22)] });
      st.focus = st.cam.pos.distanceTo(V(TX, 1.3, TZ)); st.cInf = 2.5; st.flash = fin(); break;
    }
    case 4: { // The group gasped. (reverse on the circle: hands fly to cheeks)
      st.cam = still(V(0.0, 1.5, 2.4), V(0.0, 0.85, -1.9), 60); st.hideBanner = true;
      group(smooth((f - 292) / 6));
      st.kick = jolt(f, 296, 7);
      st.focus = st.cam.pos.distanceTo(V(0, 1.0, -1.8)); st.cInf = 1; st.flash = fin(); break;
    }
    case 5: { // Our leader, Big Lou, slid me his phone. (two-shot; Lou holds out his phone, Tyrell takes it at the meet point)
      st.cam = still(V(-0.12, 1.4, 2.3), V(-0.12, 1.35, -1.1), 46);
      const LX = -0.5, LZ = -1.3, MX = TX - 0.32;                       // meet point (world x) between them, 1.1 m up
      const ext = smooth((f - 366) / 14), back = smooth((f - 394) / 10);
      const lHand = handAt(lerp(0.22, MX - LX, ext * (1 - back)) + 0 * back, lerp(0.9, 1.1, ext * (1 - back)));
      put('lou', LOU, LX, LZ, { prop: f < 392 ? 'phone' : null, expr: 'smile', look: 0.5, facing: 0.3, hands: [handAt(-0.24, 0.9), f < 392 ? lHand : handAt(lerp(MX - LX, 0.24, back), lerp(1.1, 0.9, back))] });
      const take = smooth((f - 380) / 10), hold = smooth((f - 396) / 12);
      const tHand = f < 392 ? handAt(lerp(0.2, MX - TX, take), lerp(0.88, 1.1, take)) : handAt(lerp(MX - TX, 0.16, hold), lerp(1.1, 1.12, hold));
      put('tyrell', TYRELL, TX, TZ, { prop: f >= 392 ? 'phone' : null, expr: f > 396 ? 'smile' : 'neutral', look: -0.5 * (1 - hold), facing: -0.3 * (1 - hold), hands: [handAt(-0.2, 0.88), tHand] });
      st.focus = st.cam.pos.distanceTo(V(0, 1.3, -1.1)); st.cInf = 1.5; st.flash = fin(); break;
    }
    case 6: { // Fitnibz … right there at H-E-B. (phone)
      st.cam = still(V(0.05, 1.4, TZ + 3.4), V(0.1, 1.35, TZ), 46);
      put('tyrell', TYRELL, TX, TZ, { prop: 'phone', expr: f > 590 ? 'grin' : 'neutral', look: 0.1, hands: [handAt(-0.2, 0.88), handAt(0.16, 1.12)] });
      st.focus = st.cam.pos.distanceTo(V(TX, 1.3, TZ)); st.cInf = 1.5 + 11 * smooth((f - 410) / 10) * (1 - smooth((f - 724) / 10)); break;
    }
    case 7: { // I bought the box. (he holds up a Kind Protein Max bar; grin)
      st.cam = still(V(0.05, 1.4, TZ + 3.4), V(0.1, 1.35, TZ), 46);
      const up = smooth((f - 738) / 8);
      put('tyrell', TYRELL, TX, TZ, { prop: 'kindmax', expr: 'grin', look: 0.1, hands: [handAt(-0.2, 0.88), handAt(0.18, lerp(0.95, 1.24, up))] });
      st.focus = st.cam.pos.distanceTo(V(TX, 1.3, TZ)); st.cInf = 1.5; st.flash = fin(); break;
    }
    case 8: { // Now I'm in charge of snacks next week. (behind the refreshment table; his Kind box set beside the rice cakes)
      st.kindBox = true;
      st.cam = still(V(1.9, 1.35, 0.8), V(1.9, 1.15, -2.3), 48);
      put('tyrell', TYRELL, 2.0, TABLE.z0 - 0.3, { expr: 'grin', look: -0.3, facing: -0.1, hands: [handAt(-0.24, 0.9), handAt(0.24, 0.9)] });
      st.focus = st.cam.pos.distanceTo(V(1.9, 1.1, -2.4)); st.cInf = 1; st.flash = fin(); break;
    }
    case 9: { // The rice cakes are worried. (insert on the plate; the cakes sweat)
      st.kindBox = true;
      st.cam = still(V(1.6, 1.05, -1.35), V(1.6, 0.8, PLATE[2]), 46);
      st.focus = st.cam.pos.distanceTo(V(PLATE[0], 0.8, PLATE[2])); st.cInf = 3; st.flash = fin(); break;
    }
  }
  return st;
}
