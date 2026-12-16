// Recalculating: Snack Route — shot plan (30 fps). Cutting. The car's GPS narrates a road-trip snack stop.
// GPS: gas station in half a mile → Luis (new) is cutting, road trips are his weakness → arrived at the candy aisle (250 cal, 4 g protein)
// → "Recalculating" → Fitnibz barcode scanner on a protein bar → Pure Protein, 200 cal, 20 g protein, Meets every filter
// → Route complete (real bite) → back on the highway → twist: he forgot to get gas (fuel gauge on E).
import { clamp01, smooth, V, camKeys, blinkAt, jolt, handAt, biteK, chewing, biteHand, lerp } from './kit.js';
import { DRIVER, WHEEL } from './carset.js';
export const TOTAL = 860;
export const LUIS = { jacket: '#e8833a', pants: '#3b4a6b', boots: '#ffffff', hat: 'cap', cap: '#2f3448', hair: '#2a1a12', skin: '#c08a5f', collar: '#fff1d6', moustache: '#2a1a12' };
export const SHOTS = [
  { id: 1, a: 0, b: 101 }, { id: 2, a: 102, b: 206 }, { id: 3, a: 207, b: 288 }, { id: 4, a: 289, b: 373 }, { id: 5, a: 374, b: 411 },
  { id: 6, a: 412, b: 710 }, { id: 7, a: 711, b: 751 }, { id: 8, a: 752, b: 808 }, { id: 9, a: 809, b: 859 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
function speed(g) { if (g < 752) return 0.45; if (g < 822) return 0.45; return 0.45 * (1 - smooth((g - 822) / 26)); }
function distAt(f) { let d = 0; for (let g = 0; g < f; g++) d += speed(g); return d; }
const MX = 200, LX = 200.55, LZ = -1.85, B7 = [714];
const WH = 0.9;
const onWheel = (f, k = 1) => { const t = 0.012 * Math.sin(f * 0.12) * k; return [handAt(-0.14, WH + 0.08 + t), handAt(0.14, WH + 0.08 - t)]; };
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'road', actors: [], cInf: 0, focus: 4, kick: 0, flash: 0, tint: 0, cam: null, dist: distAt(f), steer: 0, bump: 0 };
  const luis = (op, x, y, z, extra = {}) => st.actors.push({ id: 'luis', o: LUIS, view: 'front', x, y, z, blob: 0.45, op: { mode: 'stand', seed: 17, blink: blinkAt(f, 3), ...op }, ...extra });
  const driver = (op) => luis({ mode: 'sit', seat: 0.5, hands: onWheel(f), facing: 0, look: 0, ...op }, DRIVER[0], DRIVER[1], DRIVER[2], { blob: 0 });
  const carCam = (fov = 33) => camKeys([{ f: s.a, pos: V(0.2, 1.85, 5.9), look: V(0.2, 1.3, 0), fov }, { f: s.b, pos: V(0.2, 1.82, 5.7), look: V(0.2, 1.3, 0), fov }], f, 0);
  const moving = (k = 1) => { st.bump = k * 0.006 * Math.sin(f * 0.5); st.steer = k * 0.06 * Math.sin(f * 0.05); };
  const still = (p0, p1, l0, fov = 46) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p1, look: l0.clone(), fov }], f, 0);
  const fin = (k = 0.45) => (s.a === 0 ? 0 : f < s.a + 5 ? k * (1 - (f - s.a) / 5) : 0);
  const rest = [handAt(-0.2, 0.86), handAt(0.2, 0.86)];
  switch (s.id) {
    case 1: { // In half a mile, turn right. Gas station.
      st.cam = carCam(); moving();
      driver({ expr: f > 60 ? 'grin' : 'smile', headTilt: f > 72 ? 4 * Math.sin(f * 0.25) : 0 });
      st.focus = 5.8; break;
    }
    case 2: { // Luis is cutting, and road trips are his weakness. (forecourt: walks from the pump to the door)
      st.set = 'fore';
      st.cam = still(V(100.2, 2.0, 6.6), V(100.2, 1.98, 6.3), V(99.4, 1.25, -3.0), 58);
      // walks AROUND the pump island (x 101.7..103.5, z -2.4..-1.6): along its front edge, then up the clear lane to the door
      // gets out of his parked car (left pump, x 96.2..99.2) and walks straight to the door, clear of both pump islands
      const PATH = [[99.55, -0.55], [99.7, -1.6], [100.15, -5.5]], L1 = Math.hypot(0.15, 1.05), L2 = Math.hypot(0.45, 3.9);
      const w = smooth((f - 106) / 98), d = w * (L1 + L2), [[ax, az], [bx, bz]] = d < L1 ? [PATH[0], PATH[1]] : [PATH[1], PATH[2]], u = d < L1 ? d / L1 : (d - L1) / L2;
      const x = lerp(ax, bx, u), z = lerp(az, bz, u);
      luis({ mode: w > 0 && w < 1 ? 'stroll' : 'stand', phase: f / 9, expr: f > 168 ? 'grin' : 'smile', facing: -0.3, look: -0.2, hands: w > 0 && w < 1 ? null : rest }, x, 0, z);
      st.focus = st.cam.pos.distanceTo(V(x, 1.2, z)); st.cInf = 1.5; st.flash = fin(); break;
    }
    case 3: { // You have arrived... at the candy aisle.
      st.set = 'mart';
      st.cam = still(V(200.25, 1.45, 1.6), V(200.25, 1.44, 1.4), V(200.15, 1.15, -2.3), 48);
      const w = smooth((f - 207) / 26), x = lerp(201.6, LX, w);
      luis({ mode: w < 1 ? 'stroll' : 'stand', phase: f / 9, expr: f > 250 ? 'grin' : 'smile', facing: -0.5, look: -0.8, hands: w < 1 ? null : rest }, x, 0, LZ);
      st.focus = st.cam.pos.distanceTo(V(200.2, 1.2, -2.2)); st.cInf = 2; st.flash = fin(); break;
    }
    case 4: { // Two fifty calories, four grams of protein. (candy bar in hand)
      st.set = 'mart';
      st.cam = still(V(200.4, 1.5, 1.15), V(200.4, 1.49, 1.0), V(200.35, 1.3, -2.0), 48);
      luis({ prop: 'bar1', expr: 'stern', facing: -0.2, look: -0.1, hands: [rest[0], handAt(0.16, 1.12)] }, LX, 0, LZ);
      st.focus = st.cam.pos.distanceTo(V(LX, 1.3, LZ)); st.cInf = 3; st.flash = fin(); break;
    }
    case 5: { // Recalculating.
      st.set = 'mart';
      // a real cut (new angle + flash); he still holds the candy bar — it goes back on the shelf off-screen, over the next cut
      st.cam = still(V(200.05, 1.55, 1.15), V(200.07, 1.55, 1.07), V(200.4, 1.38, -1.9), 48);
      luis({ prop: 'bar1', expr: 'nervous', facing: -0.3, look: -0.4, headTilt: 5 * Math.sin(f * 0.3), hands: [rest[0], handAt(0.16, 1.12)] }, LX, 0, LZ);
      st.kick = jolt(f, 378, 6); st.focus = st.cam.pos.distanceTo(V(LX, 1.3, LZ)); st.cInf = 3; st.flash = fin(); break;
    }
    case 6: { // phone: barcode scanner → Pure Protein → Meets every filter
      st.set = 'mart';
      st.cam = still(V(200.4, 1.48, 1.1), V(200.4, 1.47, 0.9), V(200.35, 1.25, -2.0), 48);
      luis({ prop: 'phone', expr: f > 670 ? 'grin' : 'smile', facing: 0, look: 0.1 }, LX, 0, LZ);
      st.focus = st.cam.pos.distanceTo(V(LX, 1.2, LZ)); st.flash = fin(0.6);
      st.cInf = f < 418 ? 3 : 3 + 12 * smooth((f - 418) / 12) * (1 - smooth((f - 696) / 12)); break;
    }
    case 7: { // Route complete. (a real bite of the protein bar)
      st.set = 'mart';
      st.cam = still(V(200.45, 1.5, 1.1), V(200.45, 1.49, 1.0), V(200.4, 1.3, -2.0), 48);
      const op = { prop: 'bar2', overHead: true }, k = biteK(f, B7, 9, 5, 9);
      luis({ ...op, expr: k > 0.6 ? 'shock' : chewing(f, B7) ? 'grin' : 'smile', facing: 0, look: 0.1, hands: [rest[0], biteHand(LUIS, { mode: 'stand', seed: 17, ...op }, k, [0.18, 1.02], 'bar2')] }, LX, 0, LZ);
      st.focus = st.cam.pos.distanceTo(V(LX, 1.3, LZ)); st.cInf = 3; st.flash = fin(); break;
    }
    case 8: { // Luis is back on the highway.
      st.cam = carCam(31); moving();
      driver({ expr: 'grin', headTilt: 4 * Math.sin(f * 0.22) });
      st.focus = 5.8; st.flash = fin(); break;
    }
    case 9: { // He forgot to get gas. (car rolls to a stop)
      st.cam = camKeys([{ f: 809, pos: V(0.3, 1.7, 4.2), look: V(0.35, 1.35, 0), fov: 30 }, { f: 859, pos: V(0.3, 1.68, 3.9), look: V(0.35, 1.35, 0), fov: 30 }], f, 0);
      moving(1 - smooth((f - 822) / 26));
      driver({ expr: f > 828 ? 'shock' : 'grin', headTilt: 0 });
      st.focus = 4.0; st.kick = jolt(f, 830, 6); st.flash = fin(); break;
    }
  }
  return st;
}
