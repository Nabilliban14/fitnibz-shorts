// Four Stores, One Cookie Swap — shot plan (30 fps, N = 1064). Nut allergy, road-trip format.
// Marco (new: olive jacket, moustache) drives his son Leo (new, 8, booster in the back) around town for nut-free cookies for
// tomorrow's class cookie swap: bakery (every tag: MAY CONTAIN PEANUTS) → gas station (PEANUT BUTTER EVERYTHING) → almond shop.
// Mile 40, parked, he opens Fitnibz: Tags → Avoid allergens: Peanuts, Tree Nuts → Sweet Loren's cookie dough → product locator:
// Mueller H-E-B, Aisle 12, A76, $5.98. Twist: it's the H-E-B he drove past in the very first shot (pylon behind the car).
// Last beat: in aisle 12, Marco reads the label anyway, Leo pointing at it.
import { clamp01, smooth, V, camKeys, blinkAt, jolt, handAt, lerp } from './kit.js';
import { DRIVER } from './carset.js';
export const TOTAL = 1064;
export const MARCO = { jacket: '#6b7d3a', pants: '#3b3f52', boots: '#3b2a24', hat: 'hair', hair: '#2b1d16', skin: '#c98d5e', moustache: '#2b1d16', collar: '#f4f1ea', buttons: true };
export const LEO = { jacket: '#f2a02c', pants: '#4f8fd6', boots: '#ffffff', hat: 'hair', hair: '#2b1d16', skin: '#c98d5e', collar: '#ffffff', build: 'kid' };
export const SHOTS = [
  { id: 1, a: 0, b: 155, set: 'road' }, { id: 2, a: 156, b: 200, set: 'road', map: 1 }, { id: 3, a: 201, b: 326, set: 'bakery' },
  { id: 4, a: 327, b: 370, set: 'road', map: 2 }, { id: 5, a: 371, b: 465, set: 'gas' }, { id: 6, a: 466, b: 505, set: 'road', map: 3 },
  { id: 7, a: 506, b: 577, set: 'almond' }, { id: 8, a: 578, b: 620, set: 'road' }, { id: 9, a: 621, b: 928, set: 'road' },
  { id: 10, a: 929, b: 990, set: 'road', map: 4 }, { id: 11, a: 991, b: 1063, set: 'heb' },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
const KID = [-0.42, 0.3, -1.1];           // Leo on the booster behind the folded passenger seat (booster top 0.94 → seat 0.64)
const WH = 0.9;
const onWheel = () => [handAt(-0.15, 0.99), handAt(0.15, 0.99)];   // 10 and 2 on the rim (3D hands on the rim: st.wheelHands)
/** metres per frame: cruising, slows to a stop at mile 40 (578–606), parked after */
function speed(g) { if (g < 578) return 0.32; if (g < 606) return 0.32 * (1 - smooth((g - 578) / 28)); return 0; }
const DIST = []; { let d = 0; for (let g = 0; g <= TOTAL; g++) { DIST.push(d); d += speed(g); } }
export function frameState(f) {
  const s = shotAt(f);
  const carX = s.id === 8 ? -1.8 * smooth((f - 582) / 26) : (s.id === 9 || s.id === 10) ? -1.8 : 0; // pulls onto the shoulder at mile 40
  const st = { shot: s.id, set: s.set, map: s.map || 0, actors: [], cInf: 0, focus: 4, kick: 0, flash: 0, tint: 0, cam: null, dist: DIST[f], steer: 0, bump: 0, tube: null, carX, wheelHands: s.set === 'road' ? [true, true] : [false, false], hazard: (s.id === 9 || s.id === 10 || (s.id === 8 && f > 604)) && Math.floor(f / 9) % 2 === 0 };
  const flashIn = (a, k = 0.4) => (f < a + 5 ? k * (1 - (f - a) / 5) : 0);
  const marco = (op, x, y, z, extra = {}) => st.actors.push({ id: 'marco', o: MARCO, view: 'front', x, y, z, op: { mode: 'stand', seed: 21, blink: blinkAt(f, 5), ...op }, ...extra });
  const leo = (op, x, y, z, extra = {}) => st.actors.push({ id: 'leo', o: LEO, view: 'front', x, y, z, op: { mode: 'stand', seed: 9, blink: blinkAt(f, 3), ...op }, ...extra });
  const driver = (op) => marco({ mode: 'sit', seat: 0.5, hands: onWheel(), facing: 0, look: 0, ...op }, DRIVER[0] + carX, DRIVER[1], DRIVER[2], { blob: 0 });
  const passenger = (op) => leo({ mode: 'sit', seat: 0.64, facing: 0, look: 0, hands: [handAt(-0.12, 0.9), handAt(0.12, 0.9)], ...op }, KID[0] + carX, KID[1], KID[2], { blob: 0 });
  const carCam = (fov = 33) => camKeys([{ f: s.a, pos: V(0.2 + carX, 1.85, 5.9), look: V(0.2 + carX, 1.3, 0), fov }, { f: s.b, pos: V(0.2 + carX, 1.82, 5.7), look: V(0.2 + carX, 1.3, 0), fov }], f, 0);
  const moving = (k = 1) => { st.bump = k * 0.006 * Math.sin(f * 0.5); st.steer = k * 0.06 * Math.sin(f * 0.05); };
  const still = (p0, l0, fov = 42) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p0.clone().add(V(0, 0, -0.12)), look: l0.clone(), fov }], f, 0);
  const ox = { bakery: 100, gas: 200, almond: 300, heb: 400 }[s.set] || 0;
  switch (s.id) {
    case 1: { // Marco's son has a peanut allergy, and tomorrow is the class cookie swap. (the H-E-B pylon recedes behind the car)
      st.cam = carCam(); moving();
      driver({ expr: f > 100 ? 'smile' : 'neutral', look: f > 40 && f < 90 ? -0.2 : 0 });
      passenger({ expr: f > 96 ? 'grin' : 'smile', headTilt: f > 110 ? 4 * Math.sin(f * 0.25) : 0 });
      st.focus = 5.8; break;
    }
    case 2: case 4: case 6: case 10: { // road-trip map interstitials over the moving car (blurred); 10 = parked, the twist
      st.cam = carCam(s.id === 10 ? 30 : 33);
      if (s.id !== 10) moving();
      const shock = s.id === 10 && f > 944;
      driver({ expr: s.id === 10 ? (shock ? 'shock' : 'neutral') : 'neutral', hands: onWheel() });
      passenger({ expr: s.id === 10 ? (f > 950 ? 'nervous' : 'neutral') : s.id === 6 ? 'nervous' : 'smile', look: s.id === 10 ? 0.3 : 0 });
      st.focus = 5.8; st.cInf = 0; st.flash = flashIn(s.a); break;
    }
    case 3: { // Stop one: the bakery. Every cookie says may contain peanuts.
      st.cam = still(V(ox + 0.25, 1.5, 3.7), V(ox + 0.2, 1.05, -0.9), 46);
      const read = f > 236;
      marco({ expr: f > 289 ? 'shock' : read ? 'neutral' : 'smile', look: read ? -0.45 : 0, facing: -0.2, headTilt: read && f < 289 ? -6 : 0,
        hands: [handAt(-0.2, 0.92), read ? handAt(-0.34, lerp(0.95, 1.05, smooth((f - 236) / 10))) : handAt(0.2, 0.92)] }, ox + 0.85, 0, -0.45);
      leo({ expr: f > 292 ? 'nervous' : 'smile', look: -0.4, facing: -0.2, hands: [handAt(-0.1, 0.5), handAt(0.1, 0.5)] }, ox + 0.56, 0, 0.2);
      st.focus = st.cam.pos.distanceTo(V(ox, 1.0, -0.4)); st.cInf = 1.0; st.flash = flashIn(s.a); st.kick = jolt(f, 289, 6); break;
    }
    case 5: { // Stop two: the gas station. Peanut butter everything.
      st.cam = still(V(ox - 0.6, 1.55, 3.8), V(ox - 0.75, 1.25, -1.6), 46);
      marco({ expr: f > 400 ? 'dazed' : 'neutral', look: -0.5, facing: -0.25, hands: [handAt(-0.2, 0.92), handAt(0.2, 0.92)] }, ox - 0.12, 0, -0.55);
      leo({ expr: 'nervous', look: -0.4, facing: -0.2, hands: [handAt(-0.1, 0.5), handAt(0.1, 0.5)] }, ox - 0.55, 0, -0.25);
      st.focus = st.cam.pos.distanceTo(V(ox, 1.1, -1.4)); st.cInf = 1.0; st.flash = flashIn(s.a); break;
    }
    case 7: { // Stop three: a shop that smells like almonds. (Leo sniffs and leans in; Marco's hand on his shoulder pulls him back)
      st.cam = still(V(ox + 0.05, 1.55, 2.9), V(ox - 0.05, 0.95, -1.6), 48);
      const pull = smooth((f - 548) / 10), lean = smooth((f - 520) / 14) * (1 - pull);
      const lx = ox + 0.25, lz = lerp(-0.55, -0.7, lean);
      leo({ expr: f > 548 ? 'shock' : f > 522 ? 'smile_closed' : 'neutral', look: -0.1, headTilt: 8 * lean, facing: 0, hands: [handAt(-0.1, 0.5), handAt(0.1, 0.5)] }, lx, 0, lz);
      marco({ expr: f > 540 ? 'shock' : 'neutral', look: 0.3, facing: 0.2, hands: [handAt(-0.2, 0.92), f > 538 ? handAt(lerp(0.2, 0.4, smooth((f - 538) / 8)), lerp(0.92, 0.8, smooth((f - 538) / 8))) : handAt(0.2, 0.92)] }, ox - 0.3, 0, -0.35);
      st.focus = st.cam.pos.distanceTo(V(ox, 1.1, -0.5)); st.cInf = 1.0; st.flash = flashIn(s.a); st.kick = jolt(f, 548, 6); break;
    }
    case 8: { // Mile forty. (pulls over and stops; Marco slumps, Leo dozes)
      st.cam = carCam(31); moving(1 - smooth((f - 578) / 28));
      driver({ expr: f > 600 ? 'dazed' : 'neutral', headTilt: f > 600 ? -5 : 0 });
      passenger({ expr: 'smile_closed', headTilt: 9 });
      st.focus = 5.8; st.flash = flashIn(s.a); break;
    }
    case 9: { // Marco finally opens Fitnibz … aisle twelve. (parked; phone overlay)
      st.cam = carCam(36);
      const up = f >= 640;
      driver({ expr: f > 880 ? 'grin' : f > 820 ? 'smile' : 'neutral', prop: up ? 'phone' : null, hands: up ? [handAt(-0.15, 0.99), handAt(0.24, 0.9)] : onWheel(), look: up ? -0.3 : 0, headTilt: up ? -6 : 0 });
      st.wheelHands = [true, !up];
      passenger({ expr: f > 860 ? 'grin' : 'neutral', look: 0.25, headTilt: f < 660 ? 9 * (1 - smooth((f - 630) / 20)) : 0 });
      st.focus = 5.8; st.flash = flashIn(s.a); st.cInf = f < 646 ? 0 : 5 * smooth((f - 646) / 12) * (1 - smooth((f - 912) / 10)); break;
    }
    case 11: { // Still, check the label, Marco. (aisle 12: Marco holds the tube in both hands and reads it; Leo points at the label)
      st.cam = still(V(ox + 0.05, 1.5, 3.0), V(ox + 0.05, 1.2, -1.2), 44);
      const MX = ox - 0.3, MZ = -0.95, hy = 1.14; // tube 0.32 long: hands on its ends
      marco({ expr: f > 1030 ? 'smile' : 'neutral', look: -0.05, headTilt: -11, facing: 0.1, hands: [handAt(-0.16, hy), handAt(0.16, hy)] }, MX, 0, MZ);
      st.tube = [MX, hy, MZ + 0.08, 0, 0];
      const pt = smooth((f - 1018) / 8);
      leo({ expr: 'grin', look: -0.5, facing: -0.3, hands: [handAt(-0.1, 0.5), handAt(lerp(0.1, -0.3, pt), lerp(0.5, 0.92, pt))] }, ox + 0.22, 0, -0.62);
      st.focus = st.cam.pos.distanceTo(V(MX, 1.2, MZ)); st.cInf = 1.0; st.flash = flashIn(s.a); break;
    }
  }
  return st;
}
