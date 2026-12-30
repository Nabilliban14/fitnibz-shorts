// His Peanut Butter Is a Powder (Dec 30, 5 PM, bulking, Type B, original story) — shot plan (30 fps, 918 frames).
// Isaac (new: delivery driver, brown polo + brown cap, stubble) is bulking, but his peanut butter is a POWDER (2 tbsp PB2 = 60 cal).
// He drives deliveries all day; lunch is a sandwich in the van — mostly bread. Fitnibz: Goal Presets → Bulking, Sort by Calories →
// Jif Creamy Peanut Butter (190 cal, 7 g protein; Fitnibz DB). Same bread, same van, a thick sandwich. Final gag: sandwich vs parcel
// in his two hands — the sandwich hand sinks (heavier than the packages).
import { smooth, V, camKeys, handAt, lerp, clamp01, biteK, biteHand, chewing, BITE } from './kit.js';
import { CABX, SEATTOP, PARCEL_W, PARCEL_H, STACK } from './world.js';
export const TOTAL = 918;
export const ISAAC = { jacket: '#5a3a22', collar: '#e9c78a', pants: '#3b3226', boots: '#2a2530', hat: 'cap', cap: '#6b4423', hair: '#1c120d', skin: '#d4a072', stubble: '#3a2418', bare: true, sleeve: true, muscle: 0.15 };
export const IX = -0.1, IZ = -0.75;            // street: in front of the open sliding door
export const CX = CABX + 0.32, CZ = -0.15;             // cab: card at the seat's front edge
export const SHOTS = [
  { id: 1, a: 0, b: 104 }, { id: 2, a: 105, b: 209 }, { id: 3, a: 210, b: 266 }, { id: 4, a: 267, b: 400 },
  { id: 5, a: 401, b: 785 }, { id: 6, a: 786, b: 838 }, { id: 7, a: 839, b: 917 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
const basis = (cam, cx, cz) => { const th = Math.atan2(cam.pos.x - cx, cam.pos.z - cz); return { r: V(Math.cos(th), 0, -Math.sin(th)), n: V(Math.sin(th), 0, Math.cos(th)) }; };
export function handWorld(cam, cx, cz, dx, dy, depth = 0) { const { r, n } = basis(cam, cx, cz); return [cx + r.x * dx + n.x * depth, dy, cz + r.z * dx + n.z * depth]; }
export function onCard(cam, cx, cz, P) { const { r, n } = basis(cam, cx, cz), O = cam.pos, D = V(P[0] - O.x, P[1] - O.y, P[2] - O.z);
  const t = ((cx - O.x) * n.x + (cz - O.z) * n.z) / (D.x * n.x + D.z * n.z); const X = V(O.x + D.x * t, O.y + D.y * t, O.z + D.z * t);
  return [(X.x - cx) * r.x + (X.z - cz) * r.z, X.y]; }
export const handFor = (cam, cx, cz, P) => { const [dx, dy] = onCard(cam, cx, cz, P); return handAt(dx, dy); };
const BR = 6, SANG = -1.4; // sandwich held upright (bitten end up)
/** sandwich bite point (card u, relative to the hand) for the share left + filling thickness — matches toon.js "sandw" */
function sandBite(left, thick) { const M = 1.5, th = (1.6 + 5 * thick) * M, x1 = (-8 + 32 * left) * M; BITE.sandw = [x1 - 3, -(2 * M + BR * M + th / 2)]; }
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'street', actors: [], cInf: 0, focus: 3, cam: null, parcel: null, flash: 0 };
  const still = (p0, p1, l0, fov = 46, l1 = l0) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p1, look: l1, fov }], f, 0);
  const fin = (k = 0.4) => (s.a === 0 ? 0 : f < s.a + 4 ? k * (1 - (f - s.a) / 4) : 0);
  const stand = (x, z, op) => st.actors.push({ id: 'isaac', o: ISAAC, view: 'front', x, y: 0.02, z, blob: 0.45, op: { mode: 'stand', seed: 23, facing: 0, ...op } });
  const sit = (op) => st.actors.push({ id: 'isaac', o: ISAAC, view: 'front', x: CX, y: 0, z: CZ, blob: 0.4, op: { mode: 'sit', seat: SEATTOP, seed: 23, facing: 0, ...op } });
  const foc = (x, y, z) => st.cam.pos.distanceTo(V(x, y, z));
  // eating in the cab: B = bite frames, shares = barLeft after each bite, thick 0/1
  const eat = (B, shares, thick, extra = {}) => {
    const n = B.filter((b) => f >= b + 8).length, left = shares[n];
    sandBite(left, thick);
    const base = { mode: 'sit', seat: SEATTOP, prop: 'sandw', propAng: SANG, overHead: true, barLeft: left, thick };
    const h = biteHand(ISAAC, base, biteK(f, B, 6, 5, 7), [0.15, 0.82], 'sandw', SANG);
    const kb = biteK(f, B, 6, 5, 7);
    sit({ ...base, hands: [handAt(-0.16, 0.74), h], expr: kb > 0.35 ? 'grin' : chewing(f, B) ? 'smile' : 'neutral', look: 0.15, ...extra, ...(kb > 0.35 ? { expr: 'grin' } : {}) });
    st.sandW = handWorld(st.cam, CX, CZ, 0.15 + 0.05, 0.82 + 0.03, 0.02); // rest position (callout shows between bites)
  };
  switch (s.id) {
    case 1: { // "Isaac is bulking, and his peanut butter is a powder." — wide: van with its door open, Isaac holding the jar up
      st.cam = still(V(2.5, 1.35, 3.1), V(2.4, 1.35, 3.0), V(-0.35, 1.1, -1.25), 46);
      const up = smooth((f - 48) / 10);
      stand(IX, IZ, { prop: 'pbjar', expr: f > 60 ? 'neutral' : 'smile', look: f > 60 ? -0.2 : 0.1, hands: [handAt(-0.2, 0.86), handAt(0.14, 1.0 + 0.22 * up)] });
      st.focus = foc(IX, 1.2, IZ); st.cInf = 1.1; break;
    }
    case 2: { // "Two tablespoons of PB2: sixty calories." — medium on Isaac + jar (a little shake: powder, not butter)
      st.cam = still(V(0.05, 1.42, 2.15), V(0.05, 1.42, 2.02), V(-0.05, 1.25, IZ), 46);
      const sh = f > 150 && f < 182 ? 0.018 * Math.sin((2 * Math.PI * (f - 150)) / 8) : 0;
      stand(IX, IZ, { prop: 'pbjar', expr: f > 168 ? 'stern' : 'neutral', look: -0.15, hands: [handAt(-0.2, 0.86), handAt(0.14 + sh, 1.2 + Math.abs(sh))] });
      st.focus = foc(IX, 1.3, IZ); st.cInf = 1.2; st.flash = fin(); break;
    }
    case 3: { // "He drives deliveries all day," — carries a parcel with both hands from the door toward the stack
      st.cam = still(V(0.3, 1.45, 3.1), V(0.3, 1.45, 3.0), V(0.25, 1.05, -0.9), 46);
      const x = lerp(-0.2, 0.55, smooth((f - 212) / 50)), walking = f > 212 && f < 260;
      const pb = handWorld(st.cam, x, IZ, 0, 0.74, 0.22), r = basis(st.cam, x, IZ).r;
      st.parcel = { p: pb, ry: Math.atan2(st.cam.pos.x - pb[0], st.cam.pos.z - pb[2]) };
      const side = (k) => [pb[0] + r.x * k * (PARCEL_W / 2 + 0.01), pb[1] + PARCEL_H * 0.45, pb[2] + r.z * k * (PARCEL_W / 2 + 0.01)];
      stand(x, IZ, { mode: walking ? 'stroll' : 'stand', phase: (f - 212) / 16, prop: null, expr: 'neutral', look: 0.2, hands: [handFor(st.cam, x, IZ, side(-1)), handFor(st.cam, x, IZ, side(1))] });
      st.focus = foc(x, 1.2, IZ); st.cInf = 1.2; st.flash = fin(); break;
    }
    case 4: { // "so lunch is a sandwich in the van, and the sandwich is mostly bread." — cab, thin sandwich, real bites
      st.set = 'cab';
      st.cam = still(V(CX + 2.35, 1.3, 0.05), V(CX + 2.25, 1.3, 0.04), V(CX, 1.05, -0.2), 46);
      eat([292, 318, 382], [1, 0.66, 0.4, 0.2], 0);
      st.focus = foc(CX, 1.1, CZ); st.cInf = 1.3; st.flash = fin(); break;
    }
    case 5: { // "So he opens Fitnibz..." — cab, Isaac on the right holding his phone, the app overlay on the left
      st.set = 'cab';
      st.cam = still(V(CX + 3.3, 1.35, CZ + 0.38), V(CX + 3.24, 1.35, CZ + 0.38), V(CX, 1.15, CZ + 0.38), 46);
      const lifted = smooth((f - 402) / 10);
      sit({ prop: 'phone', propAng: 0, overHead: true, expr: f > 690 ? 'grin' : f > 600 ? 'smile' : 'neutral', look: -0.1,
        hands: [handAt(-0.1, lerp(0.74, 0.96, lifted)), handAt(0.1, lerp(0.8, 1.0, lifted))] });
      st.focus = foc(CX, 1.1, CZ); st.cInf = 1.3; st.flash = fin(); break;
    }
    case 6: { // "Same bread. Same van." — cab, thick peanut-butter sandwich, one real bite
      st.set = 'cab';
      st.cam = still(V(CX + 2.35, 1.3, 0.05), V(CX + 2.27, 1.3, 0.04), V(CX, 1.05, -0.2), 46);
      eat([806], [1, 0.6], 1, { expr: f > 820 ? 'smile' : 'grin' });
      st.focus = foc(CX, 1.1, CZ); st.cInf = 1.3; st.flash = fin(); break;
    }
    case 7: { // "Now the sandwich is heavier than the packages." — at the door: parcel on his left palm, sandwich in his right; the sandwich hand sinks
      st.cam = still(V(0.0, 1.5, 2.05), V(0.0, 1.5, 1.95), V(-0.08, 1.2, IZ), 46);
      const tip = smooth((f - 866) / 12), wob = f > 878 ? 0.012 * Math.sin((2 * Math.PI * (f - 878)) / 10) * Math.max(0, 1 - (f - 878) / 30) : 0;
      const lh = 0.98 + 0.1 * tip + wob, rh = 0.98 - 0.2 * tip - wob;
      // small parcel resting on his flat left palm, held out to the side (fingers visible under it); sandwich arm sags; he leans to the sandwich side
      const PS = 0.6, pb = handWorld(st.cam, IX, IZ, -0.33, lh + 0.03, 0.03);
      st.parcel = { p: pb, ry: Math.atan2(st.cam.pos.x - pb[0], st.cam.pos.z - pb[2]) + 0.1, s: PS };
      sandBite(0.6, 1);
      stand(IX, IZ, { prop: 'sandw', propAng: SANG, overHead: true, barLeft: 0.6, thick: 1, tilt: -4 * tip, expr: f > 870 ? 'grin' : 'smile', look: f > 862 ? 0.25 : -0.1,
        hands: [handAt(-0.38, lh - 0.035), handAt(0.22, rh)] });
      st.focus = foc(IX, 1.3, IZ); st.cInf = 1.2; st.flash = fin(); break;
    }
  }
  return st;
}
