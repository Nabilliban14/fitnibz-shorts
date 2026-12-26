// Yellow Card — shot plan (30 fps). Cutting. Bowling alley on family night (new set).
// Nina (new: orange puffer, ponytail) is cutting; two dozen donuts on the lane-side table → she reaches for one → her daughter Lily
// (new, 8, teal soccer jersey) blows a whistle and shows her a yellow card → "Mom. You're cutting." → Lily on the phone: Fitnibz Goal
// Presets → Cutting, sort by Protein → Legendary Protein Donuts (240 cal, 20 g protein; Westlake H-E-B, Aisle 6, B8, $2.98)
// → twist (the referee goes too far): Grandpa (new) bowls a gutter ball. Red card.
import { smooth, V, camKeys, blinkAt, handAt, lerp, clamp01, biteK, chewing, biteHand, jolt, mouthAt } from './kit.js';
import { TOP, LANES } from './world.js';
export const TOTAL = 940;
export const NINA = { jacket: '#e8833a', puffer: true, pants: '#3b4256', boots: '#f4f1ea', hat: 'pony', hair: '#5a3424', skin: '#c68a5e', collar: '#f4f1ea' };
export const LILY = { build: 'kid', jacket: '#2a9d8f', pants: '#1f2937', boots: '#f4f1ea', hat: 'pony', hair: '#3a2216', skin: '#c68a5e', collar: '#ffffff' };
export const GRAMPS = { jacket: '#56a85e', pants: '#7a6a5a', boots: '#3b2a24', hat: 'bald', hair: '#d9d9d9', skin: '#e8b48f', collar: '#f2c14e', moustache: '#e6e6e6', glasses: true };
export const SHOTS = [
  { id: 1, a: 0, b: 89 }, { id: 2, a: 90, b: 150 }, { id: 4, a: 151, b: 195 }, { id: 5, a: 196, b: 360 },
  { id: 6, a: 361, b: 420 }, { id: 7, a: 421, b: 468 }, { id: 8, a: 469, b: 805 }, { id: 11, a: 806, b: 880 }, { id: 12, a: 881, b: 939 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const NX = -0.95, NZ = 0.62, LX = -0.05, LZ = 0.8, GX = LANES[1], GZ = -1.95;
export const DONUT = [-0.47, TOP + 0.09, 0.1];   // the front-right donut of the left box (index 11)
const basis = (cam, cx, cz) => { const th = Math.atan2(cam.pos.x - cx, cam.pos.z - cz); return { r: V(Math.cos(th), 0, -Math.sin(th)), n: V(Math.sin(th), 0, Math.cos(th)), th }; };
export function planeHand(cam, cx, cz, P) {
  const { r, n } = basis(cam, cx, cz), C = V(cx, 0, cz), c = cam.pos, Q = V(...P), d = Q.clone().sub(c);
  const t = n.dot(C.clone().sub(c)) / n.dot(d), H = c.clone().add(d.multiplyScalar(t));
  return [H.clone().sub(C).dot(r), H.y];
}
export function handWorld(cam, cx, cz, dx, dy, depth = 0) { const { r, n } = basis(cam, cx, cz); return [cx + r.x * dx + n.x * depth, dy, cz + r.z * dx + n.z * depth]; }
const mixH = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'alley', actors: [], cInf: 0, focus: 4, kick: 0, flash: 0, tint: 0, cam: null, boxes: [12, 12], pd: null, card: null, cdonut: null, ball: null };
  const put = (id, o, x, z, op, extra = {}) => st.actors.push({ id, o, view: 'front', x, y: 0, z, blob: 0.45, ...extra, op: { mode: 'stand', seed: id.length * 7 + 3, blink: blinkAt(f, id.length), facing: 0, look: 0, expr: 'smile', ...op } });
  const still = (p0, p1, l0, fov = 50) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p1, look: l0.clone(), fov }], f, 0);
  const fin = (k = 0.45) => (s.a === 0 ? 0 : f < s.a + 5 ? k * (1 - (f - s.a) / 5) : 0);
  const rest = [handAt(-0.2, 0.86), handAt(0.2, 0.86)], kidRest = [handAt(-0.15, 0.6), handAt(0.15, 0.6)];
  const nina = (op = {}) => put('nina', NINA, NX, NZ, { expr: 'smile', facing: 0.2, look: 0.3, hands: rest, ...op });
  const LS = 0.82; const lily = (op = {}, x = LX, z = LZ) => put('lily', LILY, x, z, { expr: 'stern', facing: -0.3, look: -0.6, hands: kidRest, ...op }, { scale: LS });
  const gramps = (op = {}) => put('gramps', GRAMPS, GX, GZ, { expr: 'smile', facing: 0, look: 0, hands: rest, ...op });
  const cardUp = (cx, cz, h) => { const w = handWorld(st.cam, cx, cz, h[0] * LS, (h[1] + 0.07) * LS, 0.04); st.card = { p: w, ry: basis(st.cam, cx, cz).th, rz: 0.12 }; };
  const two = () => still(V(-0.4, 1.35, 4.5), V(-0.4, 1.34, 4.35), V(-0.4, 0.95, 0.3), 52);
  switch (s.id) {
    case 1: { // Nina is cutting, and it's family bowling night. (wide: table, lanes beyond, Grandpa on the approach)
      st.cam = still(V(-0.1, 1.75, 5.4), V(-0.12, 1.74, 5.15), V(-0.5, 1.0, -4.0), 54);
      nina({ expr: 'smile', facing: 0.2, look: 0.4 }); gramps({ expr: 'smile', facing: 0.3, look: 0.3 });
      st.focus = st.cam.pos.distanceTo(V(NX, 1.1, NZ)); st.cInf = 0.8; break;
    }
    case 2: { // Two dozen donuts on the table. (the table: two open boxes, Nina beside them)
      st.cam = still(V(-1.1, 1.45, 3.25), V(-1.1, 1.44, 3.15), V(-0.95, 0.95, 0.0), 54);
      nina({ expr: 'grin', facing: 0.35, look: 0.7 });
      gramps({ expr: 'smile', facing: 0.2, look: 0.3 }); st.focus = st.cam.pos.distanceTo(V(-0.4, TOP, 0)); st.cInf = 1.4; st.flash = fin(); break;
    }
    case 4: { // Nina reaches for one. (her hand goes to the front-right donut, picks it up)
      st.cam = still(V(-0.8, 1.4, 3.3), V(-0.79, 1.39, 3.15), V(-0.75, 0.98, 0.2), 50);
      const reach = smooth((f - 154) / 14), lift = smooth((f - 176) / 12);
      const at = planeHand(st.cam, NX, NZ, [DONUT[0], DONUT[1] + 0.02, DONUT[2]]);
      const h = f < 176 ? mixH([0.2, 0.86], at, reach) : mixH(at, [0.36, 1.05], lift);
      nina({ prop: f >= 176 ? 'donut' : null, expr: f > 178 ? 'grin' : 'smile', facing: 0.35, look: 0.8, hands: [rest[0], handAt(...h)] });
      if (f >= 176) st.boxes = [11, 12];
      gramps({ expr: 'smile', facing: 0.2, look: 0.3 }); st.focus = st.cam.pos.distanceTo(V(-0.7, 1.0, 0.3)); st.cInf = 1.5; st.flash = fin(); break;
    }
    case 5: { // Tweet! Lily, age eight, plays soccer. She brought her cards. Yellow card. (whistle, then the card goes up)
      st.cam = two();
      st.boxes = [11, 12];
      const up = smooth((f - 330) / 8);
      const h1 = mixH([-0.15, 0.6], [-0.26, 1.2], up);
      const blow = f >= 194 && f < 232;   // two-finger whistle: both hands at the mouth
      const m = mouthAt(LILY, { mode: 'stand', seed: 'lily'.length * 7 + 3, facing: -0.35 }), bk = smooth((f - 192) / 5) * (1 - smooth((f - 228) / 6));
      const wL = mixH([-0.15, 0.6], [m.dx - 0.03, m.dy - 0.01], bk), wR = mixH([0.15, 0.6], [m.dx + 0.03, m.dy - 0.01], bk);
      lily({ expr: blow ? 'shock' : f > 300 ? 'stern' : 'smile', facing: -0.35, look: -0.7, overHead: true, hands: [f < 300 ? handAt(...wL) : handAt(...h1), handAt(...wR)] });
      if (up > 0.05) cardUp(LX, LZ, h1);
      nina({ prop: 'donut', expr: f > 199 ? 'shock' : 'grin', facing: 0.4, look: 0.8, hands: [rest[0], handAt(0.36, 1.05)] });
      st.kick = jolt(f, 199, 4); gramps({ expr: 'smile', facing: 0.2, look: 0.3 }); st.focus = st.cam.pos.distanceTo(V(-0.4, 0.9, 0.7)); st.cInf = 1.4; st.flash = fin(); break;
    }
    case 6: { // "Mom. You're cutting." (card still up; Nina puts the donut back in the box)
      st.cam = two();
      const back = smooth((f - 372) / 14), let_ = smooth((f - 390) / 10);
      const at = planeHand(st.cam, NX, NZ, [DONUT[0], DONUT[1] + 0.02, DONUT[2]]);
      const h = f < 390 ? mixH([0.36, 1.05], at, back) : mixH(at, [0.2, 0.86], let_);
      nina({ prop: f < 390 ? 'donut' : null, expr: 'nervous', facing: 0.4, look: 0.8, hands: [rest[0], handAt(...h)] });
      st.boxes = [f < 390 ? 11 : 12, 12];
      const h1 = [-0.26, 1.2]; lily({ expr: 'stern', facing: -0.35, look: -0.7, hands: [handAt(...h1), kidRest[1]] }); cardUp(LX, LZ, h1);
      gramps({ expr: 'smile', facing: 0.2, look: 0.3 }); st.focus = st.cam.pos.distanceTo(V(-0.4, 1.0, 0.6)); st.cInf = 1.3; st.flash = fin(); break;
    }
    case 7: { // Lily grabs the phone. (Nina holds it out, Lily takes it)
      st.cam = two();
      const ex = [-0.48, 0.76, 0.72], give = smooth((f - 424) / 10), take = f >= 440;
      const nh = planeHand(st.cam, NX, NZ, ex), lh0 = planeHand(st.cam, LX, LZ, ex), lh = [lh0[0] / LS, lh0[1] / LS];
      nina({ prop: take ? null : 'phone', expr: 'nervous', facing: 0.4, look: 0.8, hands: [rest[0], handAt(...(take ? mixH(nh, [0.2, 0.86], smooth((f - 440) / 8)) : mixH([0.2, 0.86], nh, give)))] });
      lily({ prop: take ? 'phone' : null, expr: 'stern', facing: -0.35, look: -0.7, hands: [kidRest[0], handAt(...(take ? mixH(lh, [0.14, 0.7], smooth((f - 440) / 10)) : mixH([0.15, 0.6], lh, smooth((f - 430) / 8))))] });
      gramps({ expr: 'smile', facing: 0.2, look: 0.3 }); st.focus = st.cam.pos.distanceTo(V(-0.4, 1.0, 0.6)); st.cInf = 1.3; st.flash = fin(); break;
    }
    case 8: { // phone: Goal Presets → Cutting, sort by Protein → Legendary Protein Donuts → Westlake H-E-B, aisle six
      st.cam = still(V(1.5, 1.4, 3.0), V(1.5, 1.4, 2.96), V(0.1, 0.9, 0.3), 52);
      lily({ prop: 'phone', expr: f > 620 ? 'smile' : 'stern', facing: -0.2, look: -0.1, headTilt: 4, hands: [kidRest[0], handAt(0.14, 0.7)] });
      nina({ expr: f > 650 ? 'smile' : 'nervous', facing: 0.4, look: 0.7 });
      gramps({ expr: 'smile', facing: 0.2, look: 0.3 }); st.focus = st.cam.pos.distanceTo(V(-0.4, 1.0, 0.6)); st.flash = fin(0.4);
      st.cInf = 1.2 + 8 * smooth((f - 474) / 10) * (1 - smooth((f - 795) / 10)); break;
    }
    case 11: { // Then Grandpa bowls a gutter ball. (camera down the lane looking back: swing, release at 842, ball drifts into the gutter)
      st.cam = still(V(GX - 0.5, 1.35, -6.9), V(GX - 0.5, 1.35, -6.8), V(GX - 0.5, 0.4, GZ - 0.6), 48);
      const back = smooth((f - 810) / 16), fwd = smooth((f - 826) / 14), thru = smooth((f - 842) / 10), rel = 840;
      const h = f < 826 ? mixH([0.26, 0.9], [0.42, 1.38], back) : f < 842 ? mixH([0.42, 1.38], [0.2, 0.3], fwd) : mixH([0.2, 0.3], [0.12, 1.05], thru);
      gramps({ expr: f > 860 ? 'shock' : 'stern', facing: 0, look: f > 850 ? 0.2 : 0, headTilt: f > 860 ? -4 : 0, hands: [rest[0], handAt(...h)] });
      if (f < rel) { const w = handWorld(st.cam, GX, GZ, h[0], h[1] - 0.1, 0.06); st.ball = [w[0], Math.max(0.11, w[1]), w[2]]; }
      else { const t = f - rel, z = GZ - 0.03 - t * 0.06, dx = Math.min(0.43, 0.0008 * t * t + 0.006 * t), y = dx > 0.31 ? 0.07 : 0.11;
        const w0 = handWorld(st.cam, GX, GZ, 0.2, 0.3, 0.06); st.ball = [w0[0] - dx, y, Math.max(-3.1, z)]; st.ballRot = -t * 0.9; }
      st.focus = st.cam.pos.distanceTo(V(GX, 1.0, GZ)); st.cInf = 1.4; st.flash = fin(); break;
    }
    case 12: { // Red card. (back at the table: Lily holds a red card up at Grandpa)
      st.cam = still(V(-0.1, 1.4, 4.4), V(-0.1, 1.39, 4.25), V(-0.35, 0.95, -0.8), 54);
      const up = smooth((f - 884) / 7), h1 = mixH([-0.15, 0.6], [-0.26, 1.2], up);
      lily({ expr: 'stern', facing: -0.3, look: -0.4, hands: [handAt(...h1), kidRest[1]] }); if (up > 0.05) { cardUp(LX, LZ, h1); st.cardRed = true; }
      gramps({ expr: f > 892 ? 'shock' : 'nervous', facing: 0.2, look: 0.4 });
      nina({ expr: f > 900 ? 'grin' : 'smile', facing: 0.3, look: 0.6 });
      st.kick = jolt(f, 892, 4); st.focus = st.cam.pos.distanceTo(V(-0.4, 1.0, 0.0)); st.cInf = 1.0; st.flash = fin(); break;
    }
  }
  return st;
}
