// Three Stores for One Pizza — shot plan (30 fps). Sam (celiac) drives store to store for a gluten-free pizza; Fitnibz product locator says it was at store one (aisle 26) all along.
import { clamp01, smooth, V, camKeys, blinkAt, jolt, handAt, lerp, mouthAt } from './kit.js';
import { DRIVER, STOREX } from './carset.js';
export const TOTAL = 920;
const SAM = { jacket: '#e8833a', pants: '#3b3f52', boots: '#ffffff', hat: 'cap', cap: '#4f8fd6', hair: '#3b2a20', skin: '#c98a5a', collar: '#ffffff' };
export const SHOTS = [
  { id: 1, a: 0, b: 113 }, { id: 2, a: 114, b: 203 }, { id: 3, a: 204, b: 289 }, { id: 4, a: 290, b: 370 }, { id: 5, a: 371, b: 469 },
  { id: 6, a: 470, b: 723 }, { id: 7, a: 724, b: 790 }, { id: 8, a: 791, b: 811 }, { id: 9, a: 812, b: 866 }, { id: 10, a: 867, b: 919 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const SX = (i) => 100 + STOREX[i];
export const SHELFBOX = [200 - 1.03, 1.39, -2.6];
const WH = 0.9; // wheel centre height above the card origin (car floor)
const onWheel = (f, k = 1) => { const t = 0.012 * Math.sin(f * 0.12) * k; return [handAt(-0.14, WH + 0.08 + t), handAt(0.14, WH + 0.08 - t)]; };
/** metres driven by frame f (speed eases down to a stop for the pull-over) */
function distAt(f) { let d = 0; const v = (g) => (g >= 422 && g < 470 ? 0.45 * (1 - smooth((g - 422) / 23)) : g >= 470 && g < 812 ? 0 : 0.45); for (let g = 0; g < f; g++) d += v(g); return d; }
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'road', actors: [], cInf: 0, focus: 4, kick: 0, flash: 0, tint: 0, cam: null, dist: distAt(f), steer: 0, bump: 0, dashBox: false };
  const sam = (op, x, y, z, extra = {}) => st.actors.push({ id: 'sam', o: SAM, view: 'front', x, y, z, op: { mode: 'stand', seed: 22, blink: f < 8 ? 0 : blinkAt(f, 4), ...op }, ...extra });
  const driver = (op) => sam({ mode: 'sit', seat: 0.5, hands: onWheel(f), facing: 0, look: 0, ...op }, DRIVER[0], DRIVER[1], DRIVER[2], { blob: 0 });
  const carCam = (fov = 33) => camKeys([{ f: s.a, pos: V(0.2, 1.85, 5.9), look: V(0.2, 1.3, 0), fov }, { f: s.b, pos: V(0.2, 1.82, 5.7), look: V(0.2, 1.3, 0), fov }], f, 0);
  const moving = (k = 1) => { st.bump = k * 0.006 * Math.sin(f * 0.5); st.steer = k * 0.06 * Math.sin(f * 0.05); };
  const storeCam = (i, dx = 0.35) => { const x = SX(i); return camKeys([{ f: s.a, pos: V(x + dx, 1.6, 4.4), look: V(x, 1.55, -3.4), fov: 45 }, { f: s.b, pos: V(x + dx, 1.6, 4.25), look: V(x, 1.55, -3.4), fov: 45 }], f, 0); };
  const flashIn = (a, k = 0.4) => (f < a + 5 ? k * (1 - (f - a) / 5) : 0);
  switch (s.id) {
    case 1: { // Sam has celiac disease, and Friday is pizza night.
      st.cam = carCam(); moving();
      driver({ expr: f > 58 ? 'grin' : 'smile', headTilt: f > 80 ? 4 * Math.sin(f * 0.25) : 0 });
      st.focus = 5.8; break;
    }
    case 2: { // Store one: no gluten-free pizza.
      st.set = 'street'; st.cam = storeCam(0); const x = SX(0);
      const z = lerp(-3.75, -2.7, smooth((f - 116) / 34)), walking = f < 150;
      const shrug = smooth((f - 156) / 8);
      sam({ mode: walking ? 'stroll' : 'stand', phase: f / 24, expr: f > 156 ? 'nervous' : 'neutral', facing: 0, look: 0,
        hands: [handAt(lerp(-0.2, -0.38, shrug), lerp(0.85, 1.12, shrug)), handAt(lerp(0.2, 0.38, shrug), lerp(0.85, 1.12, shrug))], headTilt: f > 160 ? -5 : 0 }, x - 0.1, 0, z);
      st.focus = 7; st.flash = flashIn(114); break;
    }
    case 3: { // Store two: one box, crushed.
      st.set = 'street'; st.cam = storeCam(1); const x = SX(1) - 0.1, z = -2.7;
      const hy = 1.02 + 0.015 * Math.sin(f * 0.2);
      sam({ expr: f > 256 ? 'shock' : 'nervous', facing: 0, look: 0.1, hands: [handAt(-0.17, hy), handAt(0.17, hy)] }, x, 0, z);
      st.crushed = [x, hy, z + 0.14, Math.PI / 2, 0];
      st.kick = jolt(f, 258, 6); st.focus = 7; st.flash = flashIn(204); break;
    }
    case 4: { // Store three: closed for inventory.
      st.set = 'street'; st.cam = storeCam(2, 0.2); const x = SX(2);
      const tug = f > 330 ? 0.025 * Math.sin((f - 330) * 1.0) * clamp01((362 - f) / 6) : 0;
      sam({ expr: f > 326 ? 'shock' : 'neutral', facing: -0.4, look: -0.5, hands: [handAt(-0.33 + tug, 1.18), handAt(0.2, 0.86)] }, x + 0.75 + tug * 0.3, 0, -3.62);
      st.focus = 7; st.flash = flashIn(290); break;
    }
    case 5: { // Forty miles later, Sam pulls over and opens Fitnibz.
      st.cam = carCam(); moving(f < 440 ? 1 - smooth((f - 422) / 18) : 0);
      const phoneUp = f >= 449;
      driver({ expr: f < 425 ? 'dazed' : 'neutral', prop: phoneUp ? 'phone' : null, hands: phoneUp ? [handAt(-0.16, WH)] : onWheel(f), look: phoneUp ? -0.3 : 0 });
      st.focus = 5.8; st.flash = flashIn(371); break;
    }
    case 6: { // phone: Dietary → Gluten-Free → Against the Grain → Sienna H-E-B, aisle 26
      st.cam = carCam(36);
      driver({ expr: f > 690 ? 'shock' : f > 594 ? 'smile' : 'neutral', prop: 'phone', hands: [handAt(-0.14, WH + 0.08)], look: -0.3 });
      st.focus = 5.8; st.cInf = f < 482 ? 0 : 12 * smooth((f - 482) / 12) * (1 - smooth((f - 712) / 10)); break;
    }
    case 7: { // That's store one. He walked right past it. (flashback in aisle 26)
      st.set = 'aisle'; st.tint = 0.22;
      st.cam = camKeys([{ f: s.a, pos: V(200.35, 1.55, 1.9), look: V(199.7, 1.15, -3.0), fov: 46 }, { f: s.b, pos: V(200.35, 1.55, 1.9), look: V(199.7, 1.15, -3.0), fov: 46 }], f, 0);
      const z = lerp(-6.2, -1.7, smooth((f - 726) / 64));
      sam({ mode: 'stroll', phase: f / 22, expr: 'neutral', facing: 0.7, look: 0.8, hands: [handAt(-0.2, 0.86), handAt(0.2, 0.86)] }, 200.35, 0, z);
      st.focus = 5; st.flash = flashIn(724, 0.7); break;
    }
    case 8: { // facepalm in the car
      st.cam = carCam(28); const m = mouthAt(SAM, { mode: 'sit', seat: 0.5, seed: 22 });
      driver({ expr: 'nervous', overHead: true, hands: [handAt(-0.16, WH), handAt(0.0, m.dy + 0.15)], headTilt: -4 });
      st.focus = 5.8; break;
    }
    case 9: { // Pizza night is back on. (store one exit, box held up)
      st.set = 'street'; st.cam = storeCam(0); const x = SX(0) - 0.1;
      const z = lerp(-3.7, -2.75, smooth((f - 813) / 22)), lift = smooth((f - 830) / 8);
      const hy = lerp(0.98, 1.08, lift);
      sam({ mode: f < 835 ? 'stroll' : 'stand', phase: f / 22, expr: 'grin', facing: 0, look: 0, hands: [handAt(-0.18, hy), handAt(0.18, hy)] }, x, 0, z);
      st.heldBox = [x, hy, z + 0.14, Math.PI / 2];
      st.focus = 7; st.flash = flashIn(812); break;
    }
    case 10: { // Sam takes the long way home anyway.
      st.cam = carCam(); moving(); st.dashBox = true;
      driver({ expr: 'grin', headTilt: 3 * Math.sin(f * 0.2) });
      st.focus = 5.8; break;
    }
  }
  return st;
}
