// Breakfast at the Bus Stop (Dec 30, 9 AM, bulking, Type B, original story). 30 fps, voice 28.03 s.
// S1 wide bus stop, 7:42 AM: Noah (new: orange beanie, olive jacket) eats plain instant oatmeal from a paper cup; an older commuter
// on the shelter bench. S2 medium: the numbers (100 cal, 4 g protein). S3 wide: two quick spoonfuls, the cup is empty, THEN the bus
// pulls in. S4 his work desk, 10:00 AM: starving (stomach growl). S5 phone at the desk: Goal Presets → Bulking → Sort by Calories →
// Quaker High Protein Oatmeal 300 cal / 22 g. S6 next morning, same stop, the blue-band high-protein cup. S7 wide: board says BUS 12
// DELAYED, the commuter checks it, Noah keeps eating calmly.
import { smooth, V, camKeys, handAt, clamp01, biteK, biteHand, chewing, EAT_ANG } from './kit.js';
import { OX, SH } from './world.js';
export const TOTAL = 845;
export const NOAH = { jacket: '#6b7a3a', pants: '#2f3448', boots: '#f4f1ea', hat: 'beanie', hatCol: '#e8833a', hair: '#1a1414', skin: '#7a4c33' };
export const RUTH = { jacket: '#c0567a', pants: '#3b4256', boots: '#5a3a22', hat: 'hair', style: 'bob', hair: '#cfc8be', skin: '#e8c4a0', glasses: true };
export const SHOTS = [
  { id: 1, a: 0, b: 112 }, { id: 2, a: 113, b: 260 }, { id: 3, a: 261, b: 350 }, { id: 4, a: 351, b: 413 },
  { id: 5, a: 414, b: 712 }, { id: 6, a: 713, b: 775 }, { id: 7, a: 776, b: 844 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const NX = 0.1, NZ = -0.35, RX = -0.98, RZ = SH.seatFront, DX = OX + 0.05, DZ = -0.95;
const basis = (cam, cx, cz) => { const th = Math.atan2(cam.pos.x - cx, cam.pos.z - cz); return { r: V(Math.cos(th), 0, -Math.sin(th)), n: V(Math.sin(th), 0, Math.cos(th)), th }; };
export function handWorld(cam, cx, cz, dx, dy, depth = 0) { const { r, n } = basis(cam, cx, cz); return [cx + r.x * dx + n.x * depth, dy, cz + r.z * dx + n.z * depth]; }
// oatmeal level per frame (plain cup): bites at 50, 228, 266, 286 and a last scrape at 304
const BITES1 = [50, 228, 266, 286, 304];
const level1 = (f) => { let lv = 1; for (const [b, l] of [[50, 0.78], [228, 0.56], [266, 0.32], [286, 0.1], [304, 0]]) if (f >= b + 5) lv = l; return lv; };
const BITES2 = [726, 756, 798];
const level2 = (f) => { let lv = 1; for (const [b, l] of [[726, 0.82], [756, 0.64], [798, 0.46]]) if (f >= b + 5) lv = l; return lv; };
const CUPH = [-0.17, 0.98]; // the cup hand (hands[0]); the cup sits in it, 8 cm in front of the card
const SPOON_REST = [-0.06, 1.04];
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'stop', actors: [], cInf: 0, focus: 4, flash: 0, tint: 0, cam: null, bus: null, board: 'idle', cup: null, cup2: null };
  const still = (p0, p1, l0, fov = 50) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p1, look: l0.clone(), fov }], f, 0);
  const fin = (k = 0.35) => (s.a === 0 ? 0 : f < s.a + 4 ? k * (1 - (f - s.a) / 4) : 0);
  const ruth = (op = {}) => st.actors.push({ id: 'ruth', o: RUTH, view: 'front', x: RX, y: 0, z: RZ, blob: 0.38, op: { mode: 'sit', seat: SH.seatTop, seed: 41, expr: 'neutral', facing: 0.15, hands: [handAt(-0.12, 0.62), handAt(0.12, 0.62)], ...op } });
  // Noah eating from a cup: left hand holds the 3D cup, right hand works the spoon (bite point computed onto the mouth)
  const eater = (bites, lvF, cupKey, op = {}) => {
    const k = biteK(f, bites), lv = lvF(f), spoonOp = { mode: 'stand', prop: 'spoon', propAng: EAT_ANG, overHead: true };
    const cur = bites.find((b) => f >= b && f < b + 16), food = cur !== undefined && k > 0.05 && lvF(cur) > 0.02;
    op = Object.fromEntries(Object.entries(op).filter(([, v]) => v !== undefined));
    st.actors.push({ id: 'noah', o: NOAH, view: 'front', x: NX, y: 0, z: NZ, blob: 0.45, op: { mode: 'stand', seed: 7, facing: 0.05, prop: 'spoon', propAng: EAT_ANG, overHead: true, forkFood: food, forkFoodColor: '#d9b98a',
      expr: k > 0.6 ? 'shock' : chewing(f, bites) ? 'smile' : 'grin', hands: [handAt(...CUPH), biteHand(NOAH, spoonOp, k, SPOON_REST, 'spoon', EAT_ANG)], ...op } });
    st[cupKey] = { p: handWorld(st.cam, NX, NZ, CUPH[0], CUPH[1] - 0.045, 0.08), ry: basis(st.cam, NX, NZ).th, level: lv, rx: op.cupTilt || 0 };
  };
  const wide = () => still(V(-0.42, 1.28, 3.4), V(-0.42, 1.27, 3.3), V(-0.42, 1.12, -1.0), 50);
  const mid = () => still(V(0.2, 1.42, 2.7), V(0.2, 1.42, 2.6), V(0.1, 1.26, -0.6), 46);
  switch (s.id) {
    case 1: { // Noah is bulking, and breakfast happens at the bus stop.
      st.cam = wide(); ruth({ look: 0.3 });
      eater(BITES1, level1, 'cup');
      st.focus = st.cam.pos.distanceTo(V(NX, 1.2, NZ)); st.cInf = 0.6; break;
    }
    case 2: { // One packet of plain instant oatmeal: a hundred calories, four grams of protein.
      st.cam = mid();
      eater(BITES1, level1, 'cup', { look: f < 220 ? -0.25 : 0.05 });
      st.focus = st.cam.pos.distanceTo(V(NX, 1.4, NZ)); st.cInf = 2.2; st.flash = fin(); break;
    }
    case 3: { // He finishes it before the bus even turns the corner. (two quick spoonfuls, the cup is empty, then the bus pulls in)
      st.cam = wide(); ruth({ look: f > 318 ? 0.6 : 0.3, expr: f > 330 ? 'smile' : 'neutral' });
      const peek = f >= 312 ? smooth((f - 312) / 8) : 0; // tips the empty cup toward us and keeps it tipped (empty) to the end of the shot
      eater(BITES1, level1, 'cup', { cupTilt: 0.55 * peek, look: f > 310 && f < 338 ? -0.3 : f > 338 ? 0.6 : 0, expr: f > 312 && f < 338 ? 'grin' : undefined });
      st.bus = 15 - 18 * smooth((f - 326) / 34); // comes round late in the line and is still rolling at the cut // pulls in after the cup is empty and stops behind the shelter
      st.focus = st.cam.pos.distanceTo(V(NX, 1.2, NZ)); st.cInf = 0.6; st.flash = fin(); break;
    }
    case 4: { // By ten, he's starving. (work desk, 10:00, stomach growl)
      st.set = 'desk';
      st.cam = still(V(DX + 0.05, 1.5, 1.6), V(DX + 0.05, 1.49, 1.5), V(DX, 1.22, -1.0), 46);
      const grab = f > 376 ? smooth((f - 376) / 6) : 0;
      st.actors.push({ id: 'noah', o: NOAH, view: 'front', x: DX, y: 0, z: DZ, blob: 0.42, op: { mode: 'stand', seed: 7, facing: 0, expr: f > 372 ? 'nervous' : 'neutral', look: f > 380 ? -0.2 : 0.2,
        hands: [handAt(-0.28, 1.02), grab ? handAt(0.28 - 0.26 * grab, 1.02 + 0.0 * grab) : handAt(0.28, 1.02)], headTilt: f > 384 ? -5 : 0 } });
      st.focus = st.cam.pos.distanceTo(V(DX, 1.3, DZ)); st.cInf = 1.6; st.flash = fin(); break;
    }
    case 5: { // phone at the desk (Noah on screen right, the phone overlay on the left)
      st.set = 'desk';
      st.cam = still(V(DX - 0.3, 1.48, 1.75), V(DX - 0.29, 1.47, 1.65), V(DX - 0.28, 1.12, -1.0), 48);
      st.actors.push({ id: 'noah', o: NOAH, view: 'front', x: DX, y: 0, z: DZ, blob: 0.42, op: { mode: 'stand', seed: 7, facing: -0.05, prop: 'phone', overHead: true, look: 0.05,
        expr: f > 650 ? 'grin' : f > 430 ? 'smile' : 'nervous', hands: [handAt(-0.1, 1.15), handAt(0.1, 1.19)] } });
      st.focus = st.cam.pos.distanceTo(V(DX, 1.3, DZ)); st.cInf = f < 428 ? 1.6 : 1.6 + 9 * smooth((f - 428) / 12) * (1 - smooth((f - 700) / 10)); st.flash = fin(); break;
    }
    case 6: { // Same cup. Same bus stop. (next morning, the high-protein cup)
      st.cam = mid();
      eater(BITES2, level2, 'cup2', { look: 0.05 });
      st.focus = st.cam.pos.distanceTo(V(NX, 1.4, NZ)); st.cInf = 2.2; st.flash = fin(); break;
    }
    case 7: { // Now the bus is the one running late. (wide: board DELAYED, the commuter checks it, Noah keeps eating)
      st.cam = wide(); st.board = 'late'; st.boardOn = Math.floor((f - 776) / 14) % 2 === 0 || f > 830;
      ruth({ look: f < 812 ? 0.75 : 0.45, expr: f > 800 ? 'stern' : 'neutral', headTilt: f < 812 ? 6 : 0 });
      eater(BITES2, level2, 'cup2', { look: f > 818 ? 0.35 : -0.1 });
      st.focus = st.cam.pos.distanceTo(V(NX, 1.2, NZ)); st.cInf = 0.6; st.flash = fin(); break;
    }
  }
  return st;
}
