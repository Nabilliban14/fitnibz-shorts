// It Was Never Willpower — shot plan (30 fps). Night kitchen; Dana at the counter, toaster at her left.
import { clamp01, smooth, V, camKeys, blinkAt, jolt, handAt, biteK, chewing, biteHand, EAT_ANG, lerp, BITE } from './kit.js';
import { PLATE, lightK } from './world.js';
export const TOTAL = 912;
export const DANA = { jacket: '#2a9d8f', pants: '#2f3448', boots: '#3b2a24', hat: 'pony', hair: '#4a2c20', skin: '#f1c9a5', collar: '#ffffff', lapel: true };
export const SHOTS = [
  { id: 1, a: 0, b: 160 }, { id: 2, a: 161, b: 326 }, { id: 3, a: 327, b: 374 }, { id: 4, a: 375, b: 404 }, { id: 5, a: 405, b: 704 },
  { id: 6, a: 705, b: 737 }, { id: 7, a: 738, b: 770 }, { id: 8, a: 771, b: 837 }, { id: 9, a: 838, b: 911 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const PX = -2.0, PZ = -2.45;
export const BITES2 = [248, 276, 302], BITES3 = [356, 366], BITES8 = [772, 784, 796];
const UP = 4, HOLD = 3, DOWN = 4;
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'night', food: [], actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, pop: 0, kod: s.id >= 6, dark: 0 };
  const OP = { mode: 'stand', seed: 3, facing: 0 };
  const dana = (op, x = PX) => st.actors.push({ id: 'dana', o: DANA, view: 'front', x, y: 0, z: PZ, op: { ...OP, blink: blinkAt(f, 1), ...op } });
  // waffle stack eaten bite by bite: shrinks at each bite's peak; the last bite takes the last piece (prop gone after it)
  const leftAt = (bites) => 1 - bites.filter((b) => f >= b + UP).length / bites.length;
  const bite = (bites, prop, extra = {}) => { const left = leftAt(bites); const k = biteK(f, bites, UP, HOLD, DOWN);
    const lastDone = f >= bites[bites.length - 1] + UP + HOLD;
    BITE[prop] = [-2, -4 - 26 * Math.max(left, 0.2) - 6]; // bite point = the bitten top edge
    const o = { ...OP, prop, propAng: EAT_ANG };
    const hand = biteHand(DANA, o, k, [0.2, 1.0], prop, EAT_ANG);
    return { prop: lastDone ? null : prop, propAng: EAT_ANG, overHead: true, barLeft: Math.max(left, 0.2), stack: true, ...extra,
      hands: [handAt(-0.14, 0.86), hand], expr: k > 0.6 ? 'shock' : chewing(f, bites) ? 'smile' : 'grin' }; };
  const cc = (z0, z1, fov = 48, x = -1.9) => camKeys([{ f: s.a, pos: V(x, 1.55, z0), look: V(x, 1.05, -2.8), fov }, { f: s.b, pos: V(x, 1.54, z1), look: V(x, 1.06, -2.8), fov: fov - 1 }], f, 0);
  const still = (z0, fov = 48, x = -1.9) => camKeys([{ f: s.a, pos: V(x, 1.55, z0), look: V(x, 1.05, -2.8), fov }, { f: s.b, pos: V(x, 1.55, z0), look: V(x, 1.05, -2.8), fov }], f, 0);
  const pf = () => st.cam.pos.distanceTo(V(PX, 1.2, PZ));
  // toaster pop + grab helper: pops at p, hand reaches the slot and comes back with the waffle
  const popGrab = (p, g0, prop, expr = 'grin') => {
    st.pop = f < p ? 0 : Math.min(1, smooth((f - p) / 4) * 1.15);
    const grab = smooth((f - g0) / 12), back = smooth((f - g0 - 12) / 10);
    const reach = grab * (1 - back);
    if (f > g0 + 10) st.pop = 0; // she took both
    dana({ prop: f > g0 + 10 ? prop : null, stack: true, expr, facing: 0.3, look: 0.5, overHead: true,
      hands: [handAt(-0.14, 0.86), handAt(0.2 + 0.24 * reach, 1.0 + 0.08 * reach)] });
    st.flash = 0; st.kick = jolt(f, p, 5);
  };
  switch (s.id) {
    case 1: // Dana is cutting, starving by 10 PM; blames her willpower
      st.cam = cc(1.4, 1.2);
      dana({ expr: f < 47 ? 'smile' : f < 128 ? 'nervous' : 'stern', facing: 0.2, look: f > 128 ? -0.3 : 0.4,
        hands: f < 47 ? [handAt(-0.14, 0.86), handAt(0.14, 0.86)] : [handAt(-0.1, 0.93), handAt(0.1, 0.9)] });
      st.focus = pf(); st.cInf = 3; st.kick = jolt(f, 60, 6); break;
    case 2: // look at her snack: two Eggos pop; 180 cal, 4 g protein; she eats them
      st.cam = still(1.05, 48, -1.8);
      if (f < 222) popGrab(175, 188, 'waffle');
      else { st.pop = 0; dana(bite(BITES2, 'waffle')); }
      st.focus = pf(); st.cInf = 4; break;
    case 3: // so she has two more
      st.cam = still(1.0, 48, -1.85);
      if (f < 356) popGrab(333, 334, 'waffle', 'smile');
      else { st.pop = 0; dana(bite(BITES3, 'waffle')); }
      st.focus = pf(); st.cInf = 4; break;
    case 4: // still hungry
      st.cam = still(1.2, 48, -1.95);
      dana({ expr: 'nervous', facing: 0, look: 0.2, hands: [handAt(-0.1, 0.92), handAt(0.1, 0.92)] });
      st.focus = pf(); st.cInf = 4; st.kick = jolt(f, 388, 6); break;
    case 5: // phone: Goal Presets, Cutting; Sort by Protein; Kodiak Power Waffles
      st.cam = still(1.55, 48, -2.48);
      st.hideBoxes = true;
      dana({ prop: 'phone', expr: f > 656 ? 'grin' : 'smile', look: 0.1 });
      st.focus = pf(); st.cInf = f < 418 ? 4 : 4 + 12 * smooth((f - 418) / 12); st.flash = f < 409 ? 0.12 * (1 - (f - 405) / 4) : 0;
      if (f > 690) st.cInf = 16 - 12 * smooth((f - 690) / 10); break;
    case 6: // same toaster: Kodiak waffles pop
      st.cam = still(1.05, 48, -1.8);
      popGrab(711, 720, 'kwaffle', 'grin');
      st.focus = pf(); st.cInf = 4; break;
    case 7: { // same syrup: insert on the plate, bottle pours from its opening
      st.stack = true; st.pop = 0;
      const PXp = PLATE[0], PZp = PLATE[2];
      st.cam = camKeys([{ f: s.a, pos: V(PXp - 0.03, 1.42, PZp + 0.7), look: V(PXp - 0.03, 0.99, PZp), fov: 44 }, { f: s.b, pos: V(PXp - 0.03, 1.42, PZp + 0.7), look: V(PXp - 0.03, 0.99, PZp), fov: 44 }], f, 0);
      const tilt = 2.0 * smooth((f - 740) / 12) - 0.6 * smooth((f - 762) / 8);
      const flow = f < 751 ? 0 : f < 763 ? Math.min(1, (f - 751) / 4) : Math.max(0, 1 - (f - 763) / 3);
      st.pour = { x: PXp + 0.14, y: PLATE[1] + 0.1 + 0.11 * smooth((f - 738) / 12), z: PZp, tilt, flow, arm: true };
      st.syrup = smooth((f - 753) / 14);
      st.focus = st.cam.pos.distanceTo(V(PXp, 1.0, PZp)); st.cInf = 3; break;
    }
    case 8: { // Dana has two, and goes to bed
      st.cam = still(1.2, 48, -1.95);
      if (f < 808) dana(bite(BITES8, 'kwaffle', { syrup: true }));
      else { const x = lerp(PX, -1.45, clamp01((f - 808) / 29));
        st.actors.push({ id: 'danaS', o: DANA, view: 'side', dir: [1, 0], x, y: 0, z: PZ, blob: 0.4, op: { mode: 'march', phase: (f - 808) / 9, stride: 0.6, seed: 3, expr: 'relief', blink: blinkAt(f, 1) } }); }
      st.focus = pf(); st.cInf = 4; break;
    }
    case 9: { // the toaster doesn't know what to do with itself
      st.dark = 1; st.pop = 0;
      st.cam = camKeys([{ f: s.a, pos: V(-1.55, 1.35, -1.9), look: V(-1.55, 1.05, -3.05), fov: 44 }, { f: s.b, pos: V(-1.55, 1.34, -2.0), look: V(-1.55, 1.05, -3.05), fov: 43 }], f, 0);
      const w = f >= 852 && f < 892 ? Math.sin((f - 852) * 2 * Math.PI / 12) * 0.2 * (1 - (f - 852) / 60) : 0;
      st.toastRot = w; st.toastHop = f >= 892 && f < 904 ? 0.05 * Math.sin((f - 892) / 12 * Math.PI) : 0;
      st.focus = st.cam.pos.distanceTo(V(-1.55, 1.0, -3.05)); st.cInf = 3; break;
    }
  }
  lightK(st.dark);
  return st;
}
