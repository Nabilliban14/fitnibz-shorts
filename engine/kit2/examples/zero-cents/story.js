// Three Stores, Zero Cents v3 — shot plan (30 fps). Jay (budget) drove to three stores last week comparing tuna; gas light;
// now Fitnibz "Find where to buy": 5 mi radius → albacore tuna → Sort Cheapest: MacGregor Market H-E-B $1.76 vs Walmart S Wayside $1.98
// (real DB prices near the University of Houston, Dec 13). Twist: still broke, just a little less broke.
import { clamp01, smooth, V, camKeys, blinkAt, jolt, handAt, lerp, mouthAt } from './kit.js';
import { DRIVER, STOREX } from './carset.js';
export const TOTAL = 897;
const JAY = { jacket: '#56a85e', pants: '#3b3f52', boots: '#ffffff', hat: 'cap', cap: '#e8483f', hair: '#2b1d16', skin: '#b9774a', collar: '#f2f0e8' };
export const SHOTS = [
  { id: 1, a: 0, b: 116 }, { id: 2, a: 117, b: 150 }, { id: 3, a: 151, b: 183 }, { id: 4, a: 184, b: 217 }, { id: 5, a: 218, b: 288 },
  { id: 6, a: 289, b: 743 }, { id: 7, a: 744, b: 801 }, { id: 8, a: 802, b: 896 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const SX = (i) => 100 + STOREX[i];
const WH = 0.9;
const onWheel = (f, k = 1) => { const t = 0.012 * Math.sin(f * 0.12) * k; return [handAt(-0.14, WH + 0.08 + t), handAt(0.14, WH + 0.08 - t)]; };
/** metres driven: moving, slows to a stop for the gas light (236–270), parked through the phone + store, moving again from 802 */
function speed(g) { if (g < 236) return 0.45; if (g < 270) return 0.45 * (1 - smooth((g - 236) / 34)); if (g < 802) return 0; return 0.45 * smooth((g - 802) / 20); }
function distAt(f) { let d = 0; for (let g = 0; g < f; g++) d += speed(g); return d; }
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'road', actors: [], cInf: 0, focus: 4, kick: 0, flash: 0, tint: 0, cam: null, dist: distAt(f), steer: 0, bump: 0 };
  const jay = (op, x, y, z, extra = {}) => st.actors.push({ id: 'jay', o: JAY, view: 'front', x, y, z, op: { mode: 'stand', seed: 31, blink: f < 8 ? 0 : blinkAt(f, 5), ...op }, ...extra });
  const driver = (op) => jay({ mode: 'sit', seat: 0.5, hands: onWheel(f), facing: 0, look: 0, ...op }, DRIVER[0], DRIVER[1], DRIVER[2], { blob: 0 });
  const carCam = (fov = 33) => camKeys([{ f: s.a, pos: V(0.2, 1.85, 5.9), look: V(0.2, 1.3, 0), fov }, { f: s.b, pos: V(0.2, 1.82, 5.7), look: V(0.2, 1.3, 0), fov }], f, 0);
  const moving = (k = 1) => { st.bump = k * 0.006 * Math.sin(f * 0.5); st.steer = k * 0.06 * Math.sin(f * 0.05); };
  const storeCam = (i, dx = 0.3) => { const x = SX(i); return camKeys([{ f: s.a, pos: V(x + dx, 1.3, 2.2), look: V(x, 1.05, -2.7), fov: 40 }, { f: s.b, pos: V(x + dx, 1.3, 2.05), look: V(x, 1.05, -2.7), fov: 40 }], f, 0); };
  const flashIn = (a, k = 0.4) => (f < a + 5 ? k * (1 - (f - a) / 5) : 0);
  /** quick store visit (flashback): walks out holding the can, unimpressed */
  const storeShot = (i, expr2, walkIn = true) => {
    st.set = 'street'; st.cam = storeCam(i); const x = SX(i) - 0.1;
    const z = walkIn ? lerp(-3.4, -2.7, smooth((f - s.a) / 22)) : -2.7, hy = 1.02;
    jay({ mode: walkIn && f < s.a + 22 ? 'stroll' : 'stand', phase: f / 18, expr: f > s.a + 14 ? expr2 : 'neutral', facing: 0, look: 0, hands: [handAt(-0.13, hy), handAt(0.13, hy)] }, x, 0, z);
    st.can = [x, hy + 0.02, z + 0.14, 0]; st.focus = 7; st.flash = flashIn(s.a); st.tint = 0.12;
  };
  switch (s.id) {
    case 1: { // Jay is broke, and he's hunting the cheapest protein in town.
      st.cam = carCam(); moving();
      driver({ expr: f > 50 ? 'grin' : 'smile', headTilt: f > 72 ? 4 * Math.sin(f * 0.25) : 0 });
      st.focus = 5.8; break;
    }
    case 2: storeShot(0, 'neutral'); break;   // Last week, he drove
    case 3: storeShot(1, 'nervous'); break;   // to three stores
    case 4: storeShot(2, 'dazed'); break;     // comparing tuna.
    case 5: { // Gas light. Never again.
      st.cam = carCam(29); moving(f < 236 ? 1 : 1 - smooth((f - 236) / 34));
      driver({ expr: f > 262 ? 'stern' : f > 224 ? 'shock' : 'neutral', look: f > 220 && f < 262 ? -0.25 : 0, headTilt: f > 262 ? 6 * Math.sin((f - 262) * 0.4) * clamp01((288 - f) / 10) : 0 });
      st.kick = jolt(f, 226, 6); st.focus = 5.8; st.flash = flashIn(218); break;
    }
    case 6: { // So Jay opens Fitnibz … aisle seven. (parked)
      st.cam = carCam(36);
      const phoneUp = f >= 296;
      driver({ expr: f > 640 ? 'grin' : f > 486 ? 'smile' : 'neutral', prop: phoneUp ? 'phone' : null, hands: phoneUp ? [handAt(-0.14, WH + 0.08)] : onWheel(f, 0), look: phoneUp ? -0.3 : 0 });
      st.focus = 5.8; st.flash = flashIn(289); st.cInf = f < 308 ? 0 : 12 * smooth((f - 308) / 12) * (1 - smooth((f - 726) / 10)); break;
    }
    case 7: { // One store, one trip.
      st.set = 'street'; st.cam = storeCam(0); const x = SX(0) - 0.1;
      const z = lerp(-3.6, -2.7, smooth((f - 746) / 24)), lift = smooth((f - 772) / 8), hy = lerp(0.98, 1.08, lift);
      jay({ mode: f < 770 ? 'stroll' : 'stand', phase: f / 22, expr: 'grin', facing: 0, look: 0, hands: [handAt(-0.13, hy), handAt(0.13, hy)] }, x, 0, z);
      st.can = [x, hy + 0.02, z + 0.14, 0]; st.focus = 7; st.flash = flashIn(744); break;
    }
    case 8: { // Jay is still broke. Just a little less broke.
      st.cam = carCam(); moving(smooth((f - 802) / 20));
      driver({ expr: f > 872 ? 'grin' : 'neutral', headTilt: f > 872 ? 3 * Math.sin(f * 0.2) : 0 });
      st.focus = 5.8; st.flash = flashIn(802); break;
    }
  }
  return st;
}
