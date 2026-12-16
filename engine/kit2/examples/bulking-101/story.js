// Bulking 101 — shot plan (30 fps). Bulking. A lecture: the professor (narrator) teaches Bulking 101.
// Lesson one: a salad is not a bulk → Rafael (new), front row, three salads this week, gained nothing (real salad bites)
// → Lesson two: calories per bite → Fitnibz: Goal Presets Bulking, Sort by Calories → Kodiak Protein Granola (270 cal, 17 g)
// → product locator: Westlake H-E-B, Aisle 13, A21 → "Lesson three is..." → twist: Rafael has left the building (empty seat,
// exit door swinging) — he's already in aisle 13.
import { clamp01, smooth, V, camKeys, blinkAt, jolt, handAt, biteK, chewing, biteHand, lerp, EAT_ANG } from './kit.js';
import { LECT, ROWS, SEATX, SALAD } from './world.js';
export const TOTAL = 986;
export const RAFAEL = { jacket: '#4f8fd6', pants: '#2f3448', boots: '#ffffff', hat: 'hair', hair: '#2a1a12', skin: '#d9a37a', collar: '#ffffff' };
export const PROF = { jacket: '#8a5a3a', pants: '#3b3f52', boots: '#3b2a24', hat: 'bald', hair: '#c9c9cf', skin: '#e2b08c', glasses: true, moustache: '#c9c9cf', collar: '#ffffff', tie: '#2a9d8f', buttons: true };
const STU = [
  { jacket: '#f2c14e', pants: '#3b5b8a', boots: '#3b2a24', hat: 'pony', hair: '#7a3b1f', skin: '#f1c9a5', collar: '#ffffff' },
  { jacket: '#56a85e', pants: '#2f3448', boots: '#ffffff', hat: 'cap', cap: '#e8483f', hair: '#2a1a12', skin: '#8a5a3c', collar: '#ffffff' },
  { jacket: '#c39be0', pants: '#3b3f52', boots: '#f4f1ea', hat: 'hair', hair: '#1f140f', skin: '#c68a5e', collar: '#ffffff', glasses: true },
  { jacket: '#e8483f', pants: '#2f3448', boots: '#3b2a24', hat: 'hair', hair: '#d9a05a', skin: '#f1c9a5', collar: '#ffffff' },
];
export const SHOTS = [
  { id: 1, a: 0, b: 69 }, { id: 2, a: 70, b: 172 }, { id: 3, a: 173, b: 329 }, { id: 4, a: 330, b: 409 },
  { id: 5, a: 410, b: 807 }, { id: 6, a: 808, b: 867 }, { id: 7, a: 868, b: 924 }, { id: 8, a: 925, b: 985 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
const RX = SEATX(2), RZ = ROWS[0].z + 0.58, PX = LECT.x, PZ = LECT.z - 0.35, B3 = [222, 268];
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'hall', actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, door: 0, gbox: null, saladEaten: f >= 330 ? 2 : 0 };
  const sit = (id, o, x, row, op) => st.actors.push({ id, o, view: 'front', x, y: ROWS[row].y, z: ROWS[row].z + 0.58, blob: 0, op: { mode: 'sit', seat: 0.51, seed: id.length * 5 + x * 3, blink: blinkAt(f, (id.length * 3) % 7), ...op } });
  const stand = (id, o, x, z, op) => st.actors.push({ id, o, view: 'front', x, y: 0, z, blob: 0.45, op: { mode: 'stand', seed: id.length * 5 + 2, blink: blinkAt(f, id.length + 2), ...op } });
  const still = (p0, p1, l0, fov = 46) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p1, look: l0.clone(), fov }], f, 0);
  const fin = (k = 0.45) => (s.a === 0 ? 0 : f < s.a + 5 ? k * (1 - (f - s.a) / 5) : 0);
  const desk = [handAt(-0.2, 0.86), handAt(0.2, 0.86)];
  const classmates = (lookX = RX) => { // fixed seats: front row k 1, 3; second row k 2, 4
    [[STU[0], 0, 0], [STU[1], 4, 0], [STU[2], 1, 1], [STU[3], 3, 1]].forEach(([o, k, row], i) => { const x = SEATX(k);
      sit('stu' + i, o, x, row, { expr: 'neutral', facing: clamp01(Math.abs(lookX - x)) * Math.sign(lookX - x) * 0.5, look: Math.sign(lookX - x) * 0.4, hands: desk, seed: 40 + i }); }); };
  const prof = (op) => stand('prof', PROF, PX, PZ, { facing: -0.3, look: -0.2, ...op });
  const profCam = () => still(V(1.15, 1.6, -0.75), V(1.16, 1.59, -0.9), V(1.4, 1.38, -3.1), 48);
  const classCam = () => still(V(-0.4, 1.55, -1.95), V(-0.4, 1.54, -1.8), V(-0.4, 1.05, 1.2), 56);
  switch (s.id) {
    case 1: { // Welcome to Bulking one-oh-one.
      st.cam = camKeys([{ f: 0, pos: V(-0.4, 1.7, 0.6), look: V(0.0, 1.6, -4), fov: 54 }, { f: 69, pos: V(1.15, 1.6, -0.75), look: V(1.4, 1.38, -3.1), fov: 48 }], f, 0);
      prof({ expr: 'grin', hands: [handAt(-0.32, 1.32), handAt(0.32, 1.32)] });
      st.focus = st.cam.pos.distanceTo(V(PX, 1.4, PZ)); st.cInf = 1.5; break;
    }
    case 2: { // Lesson one: a salad is not a bulk. (points at the board)
      st.cam = profCam();
      prof({ expr: f > 120 ? 'stern' : 'smile', facing: -0.6, look: -0.8, hands: [handAt(-0.42, 1.5), handAt(0.2, 1.05)] });
      st.focus = st.cam.pos.distanceTo(V(PX, 1.4, PZ)); st.cInf = 2; st.flash = fin(); break;
    }
    case 3: { // Rafael, front row, has eaten three salads this week and gained nothing. (two salad bites)
      st.cam = classCam();
      // each bite: fork dips into the bowl (leaf on), up to the mouth (leaf gone at the bite), back down empty; one leaf pair leaves the bowl per bite
      const REST = [0.24, 0.8], DIP = [0.1, 0.74], k = biteK(f, B3, 6, 5, 7);
      const s0 = B3.find((s) => f >= s - 14 && f < s + 11), dip = s0 === undefined ? 0 : f < s0 - 8 ? smooth((f - s0 + 14) / 6) : 1;
      const rest = [lerp(REST[0], DIP[0], dip), lerp(REST[1], DIP[1], dip)];
      const op = { prop: 'fork', propAng: EAT_ANG, overHead: true, forkFood: B3.some((s) => f >= s - 8 && f < s + 8) };
      st.saladEaten = B3.filter((s) => f >= s - 8).length;
      sit('rafael', RAFAEL, RX, 0, { ...op, seed: 21, expr: k > 0.6 ? 'shock' : chewing(f, B3) ? 'neutral' : f > 284 ? 'dazed' : 'neutral', facing: 0, look: 0.1, hands: [desk[0], biteHand(RAFAEL, { mode: 'sit', seat: 0.51, seed: 21, ...op }, k, rest, 'fork')] });
      classmates();
      st.focus = st.cam.pos.distanceTo(V(RX, 1.05, RZ)); st.cInf = 3; st.flash = fin(); break;
    }
    case 4: { // Lesson two: calories per bite.
      st.cam = profCam();
      prof({ expr: 'grin', facing: -0.1, look: 0, hands: [handAt(-0.2, 1.05), handAt(0.3, 1.45)] });
      st.focus = st.cam.pos.distanceTo(V(PX, 1.4, PZ)); st.cInf = 2; st.flash = fin(); break;
    }
    case 5: { // phone
      st.cam = still(V(-0.4, 1.42, -1.05), V(-0.4, 1.41, -0.85), V(-0.4, 1.05, RZ), 46);
      sit('rafael', RAFAEL, RX, 0, { prop: 'phone', seed: 21, expr: f > 760 ? 'grin' : 'smile', facing: 0, look: 0.1, hands: [handAt(-0.07, 0.98), handAt(0.05, 1.0)] }); st.deskFork = true; st.saladEaten = 2;
      classmates();
      st.focus = st.cam.pos.distanceTo(V(RX, 1.05, RZ)); st.flash = fin(0.6);
      st.cInf = f < 416 ? 3 : 3 + 12 * smooth((f - 416) / 12) * (1 - smooth((f - 793) / 12)); break;
    }
    case 6: { // Lesson three is...
      st.cam = profCam();
      prof({ expr: f > 845 ? 'shock' : 'grin', facing: f > 835 ? 0.1 : -0.6, look: f > 835 ? 0.2 : -0.8, hands: f > 835 ? [handAt(-0.2, 1.05), handAt(0.2, 1.05)] : [handAt(-0.42, 1.5), handAt(0.2, 1.05)] });
      st.focus = st.cam.pos.distanceTo(V(PX, 1.4, PZ)); st.cInf = 2; st.flash = fin(); st.kick = jolt(f, 846, 6); break;
    }
    case 7: { // Rafael has left the building. (empty seat, salad left behind, exit door swinging shut)
      st.cam = still(V(-0.4, 1.55, -1.95), V(-0.4, 1.54, -1.8), V(-0.4, 1.0, 1.2), 56);
      st.deskFork = true; st.saladEaten = 2;
      st.door = Math.max(0, Math.sin(clamp01((f - 868) / 50) * Math.PI) * (1 - clamp01((f - 868) / 56)));
      classmates(4.5);
      st.focus = st.cam.pos.distanceTo(V(RX, 1.0, RZ)); st.cInf = 2; st.flash = fin(); break;
    }
    case 8: { // He's already in aisle thirteen. (granola box off the shelf, into the cart)
      st.set = 'aisle';
      st.cam = still(V(99.62, 1.5, 1.9), V(99.62, 1.49, 1.75), V(99.66, 1.2, -1.5), 50);
      const lift = smooth((f - 930) / 16), x = 100 - 0.42, z = -0.6, hy = 0.94 + 0.06 * lift; // box already in his hand (taken off the shelf), lifted to show it
      st.gbox = [x + 0.3, hy + 0.15, z + 0.07, 0, 0];
      stand('rafael', RAFAEL, x, z, { seed: 21, expr: 'grin', facing: 0.2, look: 0.3, overHead: true, hands: [handAt(-0.2, 0.9), handAt(0.3, hy)] });
      st.focus = st.cam.pos.distanceTo(V(x, 1.2, z)); st.cInf = 2.5; st.flash = fin(); break;
    }
  }
  return st;
}
