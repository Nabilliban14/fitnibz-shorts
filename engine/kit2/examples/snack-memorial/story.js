// In Loving Memory of the Snack Packs — shot plan (30 fps). Bulking. Memorial chapel (new) + Dante's pantry (new).
// Dante (new, bulking: black tank top + black tie) gives a eulogy for his 100-calorie snack packs (1 g protein) → gym-bro
// mourners (new) → Fitnibz: Goal Presets Bulking → Find where to buy → RXBAR High Protein (270 cal, 18 g) → Montrose Market
// H-E-B, Front Edge of Healthy Living, A1 → "Rest easy" → twist: his pantry holds 42 more packs.
import { smooth, easeOut, V, camKeys, blinkAt, jolt, handAt, lerp, clamp01 } from './kit.js';
import { POD, PED, PORTRAIT, PEW_ROWS, SEATH, handleAt } from './world.js';
export const TOTAL = 895;
export const DANTE = { jacket: '#23262e', pants: '#2b2e36', boots: '#1f1f24', hat: 'hair', hair: '#1a1a1a', skin: '#6b4026', bare: true, sleeve: true, muscle: 0.6, collar: '#23262e', tie: '#111114' };
export const BRO1 = { jacket: '#8a96a8', pants: '#2b2e36', boots: '#f4f1ea', hat: 'cap', cap: '#e8483f', skin: '#e0b48c', bare: true, sleeve: true, muscle: 0.5, collar: '#8a96a8' };
export const BRO2 = { jacket: '#2a6f5a', pants: '#3b3f52', boots: '#2b2e36', hat: 'hair', hair: '#c98a4a', skin: '#f1c9a5', bare: true, sleeve: true, muscle: 0.45, collar: '#2a6f5a', moustache: '#c98a4a' };
export const SHOTS = [
  { id: 1, a: 0, b: 120, set: 'chapel' }, { id: 2, a: 121, b: 151, set: 'chapel' }, { id: 3, a: 152, b: 184, set: 'chapel' }, { id: 4, a: 185, b: 247, set: 'chapel' },
  { id: 5, a: 248, b: 326, set: 'chapel' }, { id: 6, a: 327, b: 734, set: 'chapel' }, { id: 7, a: 735, b: 784, set: 'chapel' },
  { id: 8, a: 785, b: 860, set: 'pantry' }, { id: 9, a: 861, b: 894, set: 'pantry' },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const DX = 0, DZ = POD.z - 0.35;            // Dante behind the podium
export const B1 = [1.55, PEW_ROWS[0] - 0.02], B2 = [2.2, PEW_ROWS[0] - 0.02]; // bros seated on the front-right pew
export const PDX = 19.3, PDZ = -2.55;              // Dante beside his pantry
/** door angle over time: hand pulls 0 → 0.35 rad (f 795–803), lets go, door swings on to 1.75 rad with a small bounce */
export function doorAt(f) {
  if (f < 795) return 0;
  if (f < 803) return 0.35 * smooth((f - 795) / 8);
  const t = (f - 803) / 14; if (t < 1) return 0.35 + (1.82 - 0.35) * easeOut(t);
  return 1.75 + 0.07 * Math.cos((f - 817) * 0.35) * Math.exp(-(f - 817) / 8);
}
/** Dante beside the pantry: starts with his hand 0.34 m left of the closed handle, steps back with the door while he pulls (to 0.35 rad) */
export function danteAt(f) { const h = handleAt(Math.min(doorAt(f), 0.35)); return [h[0] - 0.34, h[2] + 0.14]; }
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: s.set, actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, door: 0 };
  const put = (id, o, x, z, op, blob = 0.45) => st.actors.push({ id, o, view: 'front', x, y: 0, z, blob, op: { mode: 'stand', seed: id.length * 7 + 3, blink: blinkAt(f, id.length + 2), facing: 0, look: 0, expr: 'neutral', ...op } });
  const still = (p0, l0, fov = 46) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p0.clone(), look: l0.clone(), fov }], f, 0); // static: wood/carpet shimmer under creeps
  const fin = (k = 0.45) => (s.a === 0 ? 0 : f < s.a + 5 ? k * (1 - (f - s.a) / 5) : 0);
  const pod = [handAt(-0.27, 1.03), handAt(0.27, 1.03)];
  const dante = (op) => put('dante', DANTE, DX, DZ, { hands: pod, ...op }, 0);
  const seated = { mode: 'sit', seat: SEATH };
  switch (s.id) {
    case 1: { // We're gathered here to remember Dante's hundred-calorie snack packs. (back wide, Dante at the podium)
      st.cam = still(V(0, 1.6, 1.2), V(0, 1.4, -2.8), 48);
      dante({ expr: 'neutral', headTilt: -4 + 2 * Math.sin(f * 0.05), look: 0 });
      st.focus = st.cam.pos.distanceTo(V(DX, 1.4, DZ)); st.cInf = 0.8; break;
    }
    case 2: { // They were small. (insert: the tiny pack on its velvet pillow)
      st.cam = still(V(1.22, 1.24, -1.85), V(PED[0], 1.04, PED[2]), 40);
      st.focus = st.cam.pos.distanceTo(V(PED[0], 1.06, PED[2])); st.cInf = 3; st.flash = fin(); break;
    }
    case 3: { // They were crunchy. (reverse: two gym bros on the front pew; one dabs an eye, one hugs himself)
      st.cam = still(V(1.88, 1.72, -4.15), V(1.88, 0.78, -1.44), 54);
      const dab = smooth((f - 158) / 7);
      put('bro1', BRO1, B1[0], B1[1], { ...seated, expr: 'nervous', facing: 0.1, look: 0.15, headTilt: -6, hands: [handAt(-0.14, 0.66), handAt(lerp(0.14, 0.09, dab), lerp(0.66, 1.0, dab))] }, 0.4);
      put('bro2', BRO2, B2[0], B2[1], { ...seated, expr: f > 165 ? 'nervous' : 'neutral', facing: -0.15, look: -0.2, headTilt: 5, hands: [handAt(-0.12, 0.72), handAt(0.12, 0.72)] }, 0.4);
      st.focus = st.cam.pos.distanceTo(V(1.88, 0.95, -1.44)); st.cInf = 1.5; st.flash = fin(); break;
    }
    case 4: { // They did nothing for his bulk. (Dante flexes one arm at the podium, looks at it, deflates)
      st.cam = still(V(0.08, 1.62, -0.55), V(0, 1.5, DZ), 50);
      const up = smooth((f - 196) / 8) * (1 - smooth((f - 236) / 8));
      dante({ expr: f > 222 ? 'nervous' : 'neutral', facing: -0.15 * up, look: -0.5 * up, headTilt: -8 * up, hands: [up > 0.02 ? handAt(lerp(-0.27, -0.46, up), lerp(1.03, 1.5, up)) : pod[0], pod[1]] });
      st.focus = st.cam.pos.distanceTo(V(DX, 1.4, DZ)); st.cInf = 2; st.flash = fin(); break;
    }
    case 5: { // One gram of protein, per pack. (the portrait on the easel)
      st.cam = still(V(-1.05, 1.42, -1.0), V(PORTRAIT[0], 1.38, -3.03), 46);
      st.focus = st.cam.pos.distanceTo(V(PORTRAIT[0], 1.5, -3.03)); st.cInf = 2; st.flash = fin(); break;
    }
    case 6: { // So Dante opens Fitnibz … Montrose Market H-E-B. (phone)
      st.cam = still(V(0.05, 1.5, -0.8), V(0, 1.3, DZ), 48);
      dante({ prop: 'phone', expr: f > 660 ? 'grin' : f > 500 ? 'smile' : 'neutral', look: 0.1, hands: [pod[0], handAt(0.18, 1.1)] });
      st.focus = st.cam.pos.distanceTo(V(DX, 1.35, DZ)); st.flash = fin();
      st.cInf = f < 336 ? 2 : 2 + 12 * smooth((f - 336) / 10) * (1 - smooth((f - 708) / 10)); break;
    }
    case 7: { // Rest easy, little packs. (wide: podium + pillow; Dante hand on heart, head bowed)
      st.cam = still(V(0.36, 1.6, 0.9), V(0.36, 1.25, -2.8), 52);
      const h = smooth((f - 738) / 8);
      dante({ expr: 'neutral', headTilt: -9 * h, look: 0.3, facing: 0.15, hands: [pod[0], h > 0.02 ? handAt(lerp(0.27, 0.06, h), lerp(1.03, 1.34, h)) : pod[1]] });
      st.focus = st.cam.pos.distanceTo(V(0.5, 1.2, -2.8)); st.cInf = 1; st.flash = fin(); break;
    }
    case 8: { // You are survived by forty-two more. (pantry: Dante grips the handle, steps back pulling the door, lets go; it swings open)
      st.cam = still(V(19.82, 1.42, 1.3), V(19.82, 1.18, -2.9), 50);
      st.door = doorAt(f);
      const hd = handleAt(Math.min(st.door, 0.35)), [dx, dz] = danteAt(f);
      const reach = smooth((f - 786) / 6), rel = smooth((f - 804) / 8);
      const grip = handAt(hd[0] - dx, hd[1]);
      const hand = f <= 804 ? [lerp(handAt(0.2, 0.88)[0], grip[0], reach), lerp(handAt(0.2, 0.88)[1], grip[1], reach)] : [lerp(grip[0], handAt(0.2, 0.88)[0], rel), lerp(grip[1], handAt(0.2, 0.88)[1], rel)];
      const moving = f > 795 && f < 803;
      put('dante', DANTE, dx, dz, { mode: moving ? 'stroll' : 'stand', phase: f / 8, expr: f > 812 ? 'shock' : 'neutral', facing: 0.35, look: 0.6, hands: [handAt(-0.2, 0.88), hand] });
      st.kick = jolt(f, 816, 5);
      st.focus = st.cam.pos.distanceTo(V(19.9, 1.2, -2.9)); st.cInf = 1; st.flash = fin(); break;
    }
    case 9: { // In the pantry. (closer: Dante stares at the full shelves)
      st.cam = still(V(19.95, 1.4, 0.7), V(19.68, 1.2, -2.9), 50);
      st.door = doorAt(f);
      put('dante', DANTE, ...danteAt(f), { expr: 'dazed', facing: 0.45, look: 0.7, headTilt: 6, hands: [handAt(-0.22, 0.86), handAt(0.22, 0.86)] });
      st.focus = st.cam.pos.distanceTo(V(19.7, 1.2, -2.9)); st.cInf = 1.5; st.flash = fin(); break;
    }
  }
  return st;
}
