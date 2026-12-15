// Snack Duty, Cutting Edition — shot plan (30 fps). Youth soccer sideline (new set). Cutting.
// Hector (new) is cutting and on snack duty → the other dads (new) brought powdered donuts (250 cal, 2 g protein)
// → Hector stares down the box → Goal Presets Cutting, Sort Protein → Legendary protein donut (160 cal, 20 g)
// → same donut energy (real bites) → halftime: kids get orange slices → twist: every dad is lined up at Hector's cooler.
import { clamp01, smooth, V, camKeys, blinkAt, jolt, handAt, biteK, chewing, biteHand } from './kit.js';
import { DBOX } from './world.js';
export const TOTAL = 870;
export const HECTOR = { jacket: '#e8483f', pants: '#2f3448', boots: '#ffffff', hat: 'cap', cap: '#2f6fb3', skin: '#c68a5e', moustache: '#2a1a12', collar: '#ffffff' };
const DADS = [
  { jacket: '#f2c14e', pants: '#3b5b8a', boots: '#3b2a24', hat: 'hair', hair: '#6b4a2f', skin: '#f1c9a5' },
  { jacket: '#4f8fd6', pants: '#2f3448', boots: '#ffffff', hat: 'bald', skin: '#8a5a3c', glasses: true },
  { jacket: '#56a85e', pants: '#2f3448', boots: '#3b2a24', hat: 'cap', cap: '#ffffff', skin: '#e8b48f' },
];
const KID = (c, h, s) => ({ build: 'kid', jacket: c, pants: '#ffffff', boots: '#2b2e36', hat: h, hair: '#2a1a12', skin: s, collar: '#ffffff' });
const KIDS = [KID('#e8483f', 'pony', '#a8714c'), KID('#e8483f', 'hair', '#f1c9a5'), KID('#e8483f', 'hair', '#6b3f2a')];
export const SHOTS = [
  { id: 1, a: 0, b: 113 }, { id: 2, a: 114, b: 265 }, { id: 3, a: 266, b: 330 }, { id: 4, a: 331, b: 619 },
  { id: 5, a: 620, b: 668 }, { id: 6, a: 669, b: 746 }, { id: 7, a: 747, b: 869 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const HX = 1.6, HZ = -1.1;
const B5 = [628, 650];
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'field', actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, oranges: false };
  const actor = (id, o, x, z, op, extra = {}) => st.actors.push({ id, o, view: 'front', x, y: 0, z, blob: 0.45, ...extra, op: { mode: 'stand', seed: id.length * 2 + 3, blink: blinkAt(f, id.length * 2 + 3), ...op } });
  const still = (p0, p1, l0, fov = 46) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p1, look: l0.clone(), fov }], f, 0);
  const fin = (k = 0.45) => (s.a === 0 ? 0 : f < s.a + 5 ? k * (1 - (f - s.a) / 5) : 0);
  const rest = [handAt(-0.2, 0.82), handAt(0.2, 0.82)];
  const players = () => [[-2.2, -5.5, 0], [0.4, -6.5, 1], [2.4, -5.0, 2], [-0.8, -7.5, 3]].forEach(([x, z, i]) =>
    actor('pl' + i, KIDS[i % 3], x + 0.9 * Math.sin(f * 0.03 + i * 2), z, { mode: 'march', phase: f / 9 + i * 0.3, expr: 'grin', facing: Math.sin(f * 0.03 + i * 2) > 0 ? 0.6 : -0.6, look: 0, seed: 20 + i }));
  switch (s.id) {
    case 1: { // Hector is cutting, and this Saturday he's on soccer snack duty.
      st.cam = still(V(1.15, 1.6, 2.4), V(1.15, 1.6, 2.2), V(1.15, 1.05, -2.5), 52);
      players();
      actor('hector', HECTOR, HX, HZ, { expr: f > 50 ? 'grin' : 'smile', facing: -0.2, look: -0.2, hands: [rest[0], f > 50 ? handAt(0.18, 1.55) : rest[1]] });
      actor('dad0', DADS[0], -1.45, -1.8, { expr: 'smile', facing: 0.2, look: 0.3, hands: rest });
      actor('dad1', DADS[1], -0.7, -1.85, { expr: 'smile', facing: 0.3, look: 0.4, hands: rest });
      st.focus = st.cam.pos.distanceTo(V(0.4, 1.1, -1.4)); st.cInf = 2; break;
    }
    case 2: { // The other dads brought powdered donuts. Two fifty a serving, two grams of protein.
      st.cam = still(V(-1.05, 1.55, 2.0), V(-1.05, 1.55, 1.85), V(-1.05, 1.12, -1.6), 46);
      actor('dad0', DADS[0], -1.6, -1.8, { expr: 'grin', facing: 0.2, look: 0.3, hands: [rest[0], handAt(0.22, 0.86)] });
      actor('dad1', DADS[1], -0.6, -1.85, { expr: 'grin', facing: -0.2, look: -0.3, hands: [handAt(-0.28, 0.86), rest[1]] });
      st.focus = st.cam.pos.distanceTo(V(-1.1, 1.0, -1.4)); st.cInf = 3; st.flash = fin(); break;
    }
    case 3: { // Hector stares down the box.
      st.cam = still(V(-1.75, 1.15, -0.45), V(-1.7, 1.15, -0.5), V(1.6, 1.4, -1.1), 40);
      actor('hector', HECTOR, HX, HZ, { expr: 'stern', facing: -0.5, look: -0.8, hands: [handAt(-0.12, 1.02), handAt(0.12, 1.02)] });
      st.kick = jolt(f, 300, 5); st.focus = st.cam.pos.distanceTo(V(HX, 1.4, HZ)); st.cInf = 4; st.flash = fin(); break;
    }
    case 4: { // He opens Fitnibz ... twenty grams of protein.
      st.cam = camKeys([{ f: 331, pos: V(1.5, 1.45, 1.0), look: V(1.55, 1.12, -1.1), fov: 46 }, { f: 619, pos: V(1.5, 1.44, 0.85), look: V(1.55, 1.13, -1.1), fov: 46 }], f, 0);
      actor('hector', HECTOR, HX, HZ, { prop: 'phone', expr: f > 560 ? 'grin' : 'smile', facing: 0, look: 0.1 });
      st.focus = st.cam.pos.distanceTo(V(HX, 1.1, HZ)); st.flash = fin(0.6);
      st.cInf = f < 340 ? 3 : 3 + 12 * smooth((f - 340) / 12) * (1 - smooth((f - 604) / 12)); break;
    }
    case 5: { // Same donut energy. (two real bites)
      st.cam = still(V(1.45, 1.5, 1.65), V(1.45, 1.5, 1.5), V(1.45, 1.2, -1.1), 46);
      const k = biteK(f, B5, 5, 4, 5), op = { prop: 'donut', overHead: true };
      actor('hector', HECTOR, HX, HZ, { ...op, expr: k > 0.6 ? 'shock' : chewing(f, B5) ? 'grin' : 'smile', facing: 0, look: 0.1, hands: [rest[0], biteHand(HECTOR, { mode: 'stand', ...op }, k, [0.2, 1.0], 'donut', 0)] });
      st.focus = st.cam.pos.distanceTo(V(HX, 1.3, HZ)); st.cInf = 3; st.flash = fin(); break;
    }
    case 6: { // By halftime, the kids have orange slices,
      st.cam = still(V(-0.75, 1.35, 1.5), V(-0.75, 1.35, 1.35), V(-0.75, 0.95, -1.5), 46);
      st.oranges = true;
      KIDS.forEach((o, i) => { const x = -1.2 + i * 0.45, z = -1.75 - (i % 2) * 0.22, cheer = i !== 1 && Math.sin(f * 0.4 + i) > 0;
        actor('kid' + i, o, x, z, { expr: 'grin', facing: 0, look: 0.1 * (i - 1), seed: 30 + i, hands: i === 1 ? [rest[0], handAt(0.18, 0.78)] : cheer ? [handAt(-0.22, 1.25), handAt(0.22, 1.25)] : rest }); });
      st.focus = st.cam.pos.distanceTo(V(-1.0, 0.9, -1.6)); st.cInf = 3; st.flash = fin(); break;
    }
    case 7: { // and every dad on the sideline is standing in line at Hector's cooler.
      st.cam = still(V(0.15, 1.65, 3.0), V(0.17, 1.65, 2.9), V(0.6, 1.15, -1.2), 52);
      const hand = Math.floor((f - 747) / 40) % 2 === 0;
      actor('hector', HECTOR, 1.5, -1.55, { prop: 'donut', expr: 'grin', facing: -0.4, look: -0.5, hands: [rest[0], hand ? handAt(-0.12, 1.02) : handAt(0.18, 0.95)] });
      [[0.65, -1.0], [0.15, -0.65], [-0.3, -0.32]].forEach(([x, z], i) => actor('dad' + i, DADS[i], x, z, { expr: i === 0 ? 'grin' : 'smile', facing: 0.4, look: 0.6, hands: i === 0 && hand ? [rest[0], handAt(0.3, 1.02)] : rest }));
      st.focus = st.cam.pos.distanceTo(V(0.5, 1.2, -1.1)); st.cInf = 2.5; st.flash = fin(); break;
    }
  }
  return st;
}
