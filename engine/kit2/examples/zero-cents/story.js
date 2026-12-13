// Three Stores, Zero Cents — shot plan (30 fps). Jay (budget) drives to three stores to find the cheapest protein:
// the same tuna is 94¢ everywhere. Gas light on → Fitnibz Lean Protein + Sort by Price → his own H-E-B, aisle 8.
// Twist (narrator is wrong): $12 of gas to save zero cents.
import { clamp01, smooth, V, camKeys, blinkAt, jolt, handAt, lerp, mouthAt } from './kit.js';
import { DRIVER, STOREX } from './carset.js';
export const TOTAL = 1018;
const JAY = { jacket: '#56a85e', pants: '#3b3f52', boots: '#ffffff', hat: 'cap', cap: '#e8483f', hair: '#2b1d16', skin: '#b9774a', collar: '#f2f0e8' };
export const SHOTS = [
  { id: 1, a: 0, b: 114 }, { id: 2, a: 115, b: 218 }, { id: 3, a: 219, b: 289 }, { id: 4, a: 290, b: 367 }, { id: 5, a: 368, b: 442 },
  { id: 6, a: 443, b: 498 }, { id: 7, a: 499, b: 849 }, { id: 8, a: 850, b: 911 }, { id: 9, a: 912, b: 1017 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const SX = (i) => 100 + STOREX[i];
const WH = 0.9;
const onWheel = (f, k = 1) => { const t = 0.012 * Math.sin(f * 0.12) * k; return [handAt(-0.14, WH + 0.08 + t), handAt(0.14, WH + 0.08 - t)]; };
/** metres driven by frame f: stops for the pull-over (gas light) at 470–499, parked after */
function distAt(f) { let d = 0; const v = (g) => (g >= 466 && g < 499 ? 0.45 * (1 - smooth((g - 466) / 30)) : g >= 499 ? 0 : 0.45); for (let g = 0; g < f; g++) d += v(g); return d; }
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'road', actors: [], cInf: 0, focus: 4, kick: 0, flash: 0, tint: 0, cam: null, dist: distAt(f), steer: 0, bump: 0 };
  const jay = (op, x, y, z, extra = {}) => st.actors.push({ id: 'jay', o: JAY, view: 'front', x, y, z, op: { mode: 'stand', seed: 31, blink: f < 8 ? 0 : blinkAt(f, 5), ...op }, ...extra });
  const driver = (op) => jay({ mode: 'sit', seat: 0.5, hands: onWheel(f), facing: 0, look: 0, ...op }, DRIVER[0], DRIVER[1], DRIVER[2], { blob: 0 });
  const carCam = (fov = 33) => camKeys([{ f: s.a, pos: V(0.2, 1.85, 5.9), look: V(0.2, 1.3, 0), fov }, { f: s.b, pos: V(0.2, 1.82, 5.7), look: V(0.2, 1.3, 0), fov }], f, 0);
  const moving = (k = 1) => { st.bump = k * 0.006 * Math.sin(f * 0.5); st.steer = k * 0.06 * Math.sin(f * 0.05); };
  const storeCam = (i, dx = 0.3) => { const x = SX(i); return camKeys([{ f: s.a, pos: V(x + dx, 1.3, 2.2), look: V(x, 1.05, -2.7), fov: 40 }, { f: s.b, pos: V(x + dx, 1.3, 1.95), look: V(x, 1.05, -2.7), fov: 40 }], f, 0); };
  const flashIn = (a, k = 0.4) => (f < a + 5 ? k * (1 - (f - a) / 5) : 0);
  /** walk out of store i holding the can up, then present it to camera */
  const storeShot = (i, priceF, expr2) => {
    st.set = 'street'; st.cam = storeCam(i); const x = SX(i) - 0.1;
    const z = lerp(-3.7, -2.7, smooth((f - s.a - 2) / 30)), walking = f < s.a + 32;
    const lift = smooth((f - priceF + 10) / 9), hy = lerp(0.98, 1.08, lift);
    jay({ mode: walking ? 'stroll' : 'stand', phase: f / 22, expr: f >= priceF + 6 ? expr2 : 'neutral', facing: 0, look: 0,
      hands: [handAt(-0.13, hy), handAt(0.13, hy)], headTilt: f > priceF + 6 ? 4 : 0 }, x, 0, z);
    st.can = [x, hy + 0.02, z + 0.14, 0];
    st.focus = 7; st.flash = flashIn(s.a);
  };
  switch (s.id) {
    case 1: { // Jay is broke, and he's hunting the cheapest protein in town.
      st.cam = carCam(); moving();
      driver({ expr: f > 50 ? 'grin' : 'smile', headTilt: f > 72 ? 4 * Math.sin(f * 0.25) : 0 });
      st.focus = 5.8; break;
    }
    case 2: storeShot(0, 177, 'smile'); break;     // Store one: canned tuna, ninety-four cents.
    case 3: storeShot(1, 249, 'nervous'); break;   // Store two: ninety-four cents.
    case 4: storeShot(2, 321, 'shock'); st.kick = jolt(f, 331, 6); break; // Store three: ninety-four cents.
    case 5: { // The narrator calls this genius.
      st.cam = carCam(31); moving();
      driver({ expr: 'grin', headTilt: 6 * Math.sin(f * 0.18) });
      st.focus = 5.8; st.flash = flashIn(368); break;
    }
    case 6: { // Then the gas light comes on.
      st.cam = carCam(28); moving(f < 466 ? 1 : 1 - smooth((f - 466) / 30));
      driver({ expr: f > 470 ? 'shock' : 'grin', look: f > 456 ? -0.25 : 0 });
      st.kick = jolt(f, 470, 6); st.focus = 5.8; break;
    }
    case 7: { // Jay pulls over and opens Fitnibz … Aisle eight, at his own H-E-B.
      st.cam = carCam(36);
      const phoneUp = f >= 524;
      driver({ expr: f > 790 ? 'dazed' : f > 700 ? 'smile' : 'neutral', prop: phoneUp ? 'phone' : null, hands: phoneUp ? [handAt(-0.14, WH + 0.08)] : onWheel(f, 0), look: phoneUp ? -0.3 : 0 });
      st.focus = 5.8; st.cInf = f < 536 ? 0 : 12 * smooth((f - 536) / 12) * (1 - smooth((f - 830) / 10)); break;
    }
    case 8: { // Correction: not genius. (facepalm)
      st.cam = carCam(28); const m = mouthAt(JAY, { mode: 'sit', seat: 0.5, seed: 31 });
      driver({ expr: 'nervous', overHead: true, hands: [handAt(-0.16, WH), handAt(0.0, m.dy + 0.15)], headTilt: -4 });
      st.focus = 5.8; st.flash = flashIn(850, 0.6); break;
    }
    case 9: { // Jay spent twelve dollars on gas to save zero cents.
      st.cam = carCam(33);
      driver({ expr: f > 984 ? 'dazed' : 'nervous', hands: onWheel(f, 0), headTilt: f > 984 ? -3 : 0 });
      st.focus = 5.8; break;
    }
  }
  return st;
}
