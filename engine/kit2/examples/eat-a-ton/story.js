// I Eat a Ton (Dec 30, bulking, Type B; iterates "He's Not Bulking, He's Grazing", changed: angle + app pick) — shot plan (30 fps).
// Marcus (seated, middle chair) swears he eats a ton; his buddy Theo (new: mustard hoodie, afro, glasses) stands at the table end and
// writes it all down on a notepad. Breakfast rice cakes, lunch salad, dinner bigger salad. Theo turns the pad around: mostly blank.
// Fitnibz: Goal Presets → Bulking, Sort by Calories → Perfect Bar (340 cal, 17 g protein). One bar vs a stack of ten rice cakes.
// Theo writes it down — and it needs a second line.
import { smooth, V, camKeys, handAt, lerp, clamp01, biteK, biteHand, chewing, EAT_ANG, jolt } from './kit.js';
import { PAD_W, PAD_H, STACKP, PLATEP } from './world.js';
export const TOTAL = 996;
export const MARCUS = { jacket: '#4f8fd6', pants: '#2f3448', boots: '#f4f1ea', hat: 'hair', hair: '#2a1a12', skin: '#c99067', bare: true, sleeve: true, muscle: 0.35 };
export const THEO = { jacket: '#e9a21e', pants: '#3b3f52', boots: '#f4f1ea', hat: 'hair', style: 'curly', hair: '#1c1410', skin: '#7a4a30', glasses: true, collar: '#ffffff' };
export const MX = 0, MZ = -0.62, BX = 1.13, BZ = -0.12, SEAT = 0.51;
export const SHOTS = [
  { id: 1, a: 0, b: 114 }, { id: 2, a: 115, b: 168 }, { id: 3, a: 169, b: 273 }, { id: 4, a: 274, b: 326 }, { id: 5, a: 327, b: 389 },
  { id: 6, a: 390, b: 452 }, { id: 7, a: 453, b: 494 }, { id: 8, a: 495, b: 800 }, { id: 9, a: 801, b: 899 }, { id: 10, a: 900, b: 943 }, { id: 11, a: 944, b: 995 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
const basis = (cam, cx, cz) => { const th = Math.atan2(cam.pos.x - cx, cam.pos.z - cz); return { r: V(Math.cos(th), 0, -Math.sin(th)), n: V(Math.sin(th), 0, Math.cos(th)), th }; };
export function handWorld(cam, cx, cz, dx, dy, depth = 0) { const { r, n } = basis(cam, cx, cz); return [cx + r.x * dx + n.x * depth, dy, cz + r.z * dx + n.z * depth]; }
export function onCard(cam, cx, cz, P) { const { r, n } = basis(cam, cx, cz), O = cam.pos, D = V(P[0] - O.x, P[1] - O.y, P[2] - O.z);
  const t = ((cx - O.x) * n.x + (cz - O.z) * n.z) / (D.x * n.x + D.z * n.z); const X = V(O.x + D.x * t, O.y + D.y * t, O.z + D.z * t);
  return [(X.x - cx) * r.x + (X.z - cz) * r.z, X.y]; }
export const handFor = (cam, cx, cz, P) => { const [dx, dy] = onCard(cam, cx, cz, P); return handAt(dx, dy); };
// pad pose relative to Theo: centre dx/dy on his card + depth toward the camera. tilt 0 = upright, page to the camera; tilt 1 = tipped back
// to his writing angle (page facing up toward him and the camera). The tilt axis runs through the two side-edge midpoints, where his hands are.
const PADC0 = { dx: -0.02, dy: 0.93, depth: 0.13 }, PADCLOSE = { dx: -0.02, dy: 0.84, depth: 0.2 }, PADW = { dx: -0.02, dy: 1.0, depth: 0.2 }, WTILT = 1.1;
let PADC = PADC0;
function padPose(st, tilt, stage = 1, cS = PADC) {
  const cam = st.cam, c = { dx: lerp(cS.dx, PADW.dx, tilt), dy: lerp(cS.dy, PADW.dy, tilt), depth: lerp(cS.depth, PADW.depth, tilt) };
  const p = handWorld(cam, BX, BZ, c.dx, c.dy, c.depth), ry = Math.atan2(cam.pos.x - p[0], cam.pos.z - p[2]), rx = -WTILT * tilt;
  st.pad = { p, ry, rx, stage };
  const r = [Math.cos(ry), 0, -Math.sin(ry)], n = [Math.sin(ry), 0, Math.cos(ry)], sx = Math.sin(rx), cx = Math.cos(rx);
  const up = [n[0] * sx, cx, n[2] * sx], nor = [n[0] * cx, -sx, n[2] * cx];
  const pt = (x, y, h = 0) => [0, 1, 2].map((i) => p[i] + r[i] * x + up[i] * y + nor[i] * h);
  return { p, r, n, up, nor, pt, edge: (s2, out = 0) => pt(s2 * (PAD_W / 2 + out), 0) };
}
const add3 = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
const mix3 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
export function frameState(f) {
  const s = shotAt(f); PADC = s.id === 7 || s.id === 11 ? PADCLOSE : PADC0;
  const st = { shot: s.id, set: 'home', food: [], actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, pad: null, stack: null, pen: null, thumbs: null, plate: null };
  const still = (p0, p1, l0, fov = 46, l1 = l0) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p1, look: l1, fov }], f, 0);
  const fin = (k = 0.4) => (s.a === 0 ? 0 : f < s.a + 4 ? k * (1 - (f - s.a) / 4) : 0);
  const OP = { mode: 'sit', seat: SEAT, seed: 14, facing: 0 };
  const marcus = (op) => st.actors.push({ id: 'marcus', o: MARCUS, view: 'front', x: MX, y: 0, z: MZ, blob: 0.4, op: { ...OP, ...op } });
  const theo = (op) => st.actors.push({ id: 'theo', o: THEO, view: 'front', x: BX, y: 0, z: BZ, blob: 0.45, op: { mode: 'stand', seed: 41, expr: 'neutral', facing: -0.3, ...op } });
  // Theo's pad: tilt 0..1, pen mode 0 = writing on the page (tip on the line), 1 = held up out of his fist at the right edge.
  // The left hand always grips the left edge (thumb on the front), the right hand grips the right edge when the pen is "held".
  const pad = (op, { tilt = 1, held = 0, stage = 1, w0 = -1, w1 = -1, line = 0, lines = 1 } = {}) => {
    const P = padPose(st, tilt, stage), cam = st.cam;
    const on = f >= w0 && f <= w1, prog = on ? clamp01((f - w0) / Math.max(1, w1 - w0)) : 0, li = Math.min(lines - 1, Math.floor(prog * lines)), fr = prog * lines - li;
    const xw = -0.105 + 0.2 * (on ? fr : 0.15) + (on ? 0.006 * Math.sin((2 * Math.PI * f) / 6.5) : 0), yl = 0.093 - 0.028 * (line + li) + (on ? 0.003 * Math.sin((2 * Math.PI * f) / 6.5 + 1.3) : 0);
    const lift = on && fr > 0.9 ? 0.012 : 0;
    const tipW = P.pt(xw, yl, 0.004 + lift), aW = add3(add3(add3(tipW, [0, 0.1, 0]), P.n, -0.035), P.r, 0.035);
    const grip = P.edge(1, 0.012), aS = grip, tipS = add3(add3(grip, [0, 0.11, 0]), P.r, 0.045);
    const a = mix3(aW, aS, held), tip = mix3(tipW, tipS, held);
    st.pen = { a, b: tip };
    st.thumbs = [P.pt(-PAD_W / 2 + 0.014, 0, 0.009)]; if (held > 0.95) st.thumbs.push(P.pt(PAD_W / 2 - 0.014, 0, 0.009));
    theo({ prop: null, look: -0.25, hands: [handFor(cam, BX, BZ, P.edge(-1, 0.012)), handFor(cam, BX, BZ, a)], ...op });
  };
  const fork = (bites, extra = {}) => { const base = { ...OP, prop: 'fork', propAng: EAT_ANG, overHead: true }, k = biteK(f, bites, 6, 6, 7);
    return { ...base, hands: [handAt(-0.15, 0.82), biteHand(MARCUS, base, k, [0.13, 0.83], 'fork', EAT_ANG)], expr: chewing(f, bites) ? 'smile' : 'grin', ...extra }; };
  const closeCam = () => { const ref = { pos: V(BX - 0.08, 1.45, BZ + 2.0) }, pc = handWorld(ref, BX, BZ, PADC.dx, PADC.dy, PADC.depth), d = V(ref.pos.x - pc[0], 0, ref.pos.z - pc[2]).normalize();
    const pos = V(pc[0] + d.x * 0.92, pc[1] + 0.05, pc[2] + d.z * 0.92), look = V(pc[0], pc[1] - 0.06, pc[2]); return { pos: pos.clone().lerp(look, (f - s.a) * 0.0006), look, fov: 46, roll: 0 }; };
  const foc = (x = MX, y = 1.2, z = MZ) => st.cam.pos.distanceTo(V(x, y, z));
  switch (s.id) {
    case 1: { // "Marcus can't gain weight, and he swears he eats a ton." — wide two-shot
      st.cam = still(V(0.56, 1.42, 3.7), V(0.56, 1.42, 3.55), V(0.56, 1.1, -0.4), 48);
      const wide = smooth((f - 82) / 8);
      marcus({ expr: f > 84 ? 'grin' : 'smile', look: 0.35, hands: [handAt(-0.16 - 0.3 * wide, 0.83 + 0.4 * wide), handAt(0.16 + 0.3 * wide, 0.83 + 0.4 * wide)] });
      pad({ expr: f > 92 ? 'stern' : 'neutral', look: -0.55 }, { stage: 0 });
      st.focus = foc(0.56, 1.2, -0.4); st.cInf = 1.2; break;
    }
    case 2: { // "So his buddy writes it down." — Theo, medium
      st.cam = still(V(BX - 0.08, 1.62, BZ + 2.05), V(BX - 0.08, 1.62, BZ + 1.92), V(BX, 1.3, BZ), 46);
      pad({ expr: 'neutral', look: -0.1 }, { stage: 0, w0: 124, w1: 166, line: 0, lines: 1 });
      st.focus = foc(BX, 1.3, BZ); st.cInf = 1.2; st.flash = fin(); break;
    }
    case 3: { // Breakfast: two rice cakes. Seventy calories. — he picks one up off the plate and eats it (bites aimed at the mouth)
      st.cam = still(V(0.1, 1.5, 2.55), V(0.1, 1.49, 2.4), V(0.02, 1.0, -0.5), 46);
      const PICK = 200, B = [214, 236, 256], cake = [PLATEP[0] + 0.06, PLATEP[1] + 0.044 - 0.043, PLATEP[2]];
      st.plate = f < PICK ? 2 : 1;
      const base = { ...OP, prop: f >= PICK ? 'ricec' : null, propAng: 0, overHead: true, bites: B.filter((b) => f >= b + 6).length };
      const reach = handFor(st.cam, MX, MZ, cake), rest = handAt(0.14, 0.86);
      let h1;
      if (f < PICK) { const k = smooth((f - (PICK - 10)) / 10); h1 = [lerp(rest[0], reach[0], k), lerp(rest[1], reach[1], k)]; }
      else { const lk = smooth((f - PICK) / 9), lr = [lerp(reach[0], rest[0], lk), lerp(reach[1], rest[1], lk)], toM = [(lr[0] - 300) * 0.00216, (975 - lr[1]) * 0.00216];
        h1 = biteHand(MARCUS, base, biteK(f, B, 6, 6, 7), toM, 'ricec', 0); }
      marcus({ ...base, expr: chewing(f, B) ? 'smile' : f > 196 ? 'grin' : 'smile', look: 0.1, hands: [handAt(-0.15, 0.83), h1] });
      st.focus = foc(); st.cInf = 1.4; st.flash = fin(); break;
    }
    case 4: { // Lunch: a salad.
      st.cam = still(V(0.1, 1.5, 2.5), V(0.1, 1.49, 2.36), V(0.02, 1.0, -0.5), 46); st.food = ['saladS'];
      marcus(fork([284, 306])); st.focus = foc(); st.cInf = 1.4; st.flash = fin(); break;
    }
    case 5: { // Dinner: a bigger salad.
      st.cam = still(V(0.1, 1.52, 2.62), V(0.1, 1.51, 2.48), V(0.02, 1.02, -0.5), 46); st.food = ['saladL'];
      marcus(fork([338, 362], { look: 0.1 })); st.focus = foc(); st.cInf = 1.4; st.flash = fin(); break;
    }
    case 6: { // His buddy turns the paper around.
      st.cam = still(V(BX - 0.08, 1.62, BZ + 2.05), V(BX - 0.08, 1.62, BZ + 1.92), V(BX, 1.3, BZ), 46);
      pad({ expr: f > 414 ? 'stern' : 'neutral', look: f > 414 ? 0 : -0.1 }, { stage: 1, w0: 392, w1: 402, line: 2, lines: 1, held: smooth((f - 403) / 9), tilt: 1 - smooth((f - 414) / 18) });
      st.focus = foc(BX, 1.3, BZ); st.cInf = 1.2; st.flash = fin(); break;
    }
    case 7: { // It's mostly blank. — insert on the page (Theo's head out of shot above)
      st.cam = closeCam(); pad({ expr: 'stern', look: 0 }, { stage: 1, held: 1, tilt: 0 });
      st.focus = st.cam.look.distanceTo(st.cam.pos); st.cInf = 0.8; st.flash = fin(); break;
    }
    case 8: { // So Marcus opens Fitnibz: phone up (Marcus framed as in the meal shots), then the phone over the blurred kitchen
      if (f < 512) { st.cam = still(V(0.1, 1.5, 2.55), V(0.1, 1.5, 2.5), V(0.02, 1.0, -0.5), 46);
        marcus({ prop: 'phone', propAng: 0, overHead: true, expr: 'smile', look: 0.05, hands: [handAt(-0.1, 0.9), handAt(0.1, 0.95)] }); st.focus = foc(); st.cInf = 1.4; st.flash = fin(); }
      else { st.cam = camKeys([{ f: 512, pos: V(0.9, 1.5, 2.2), look: V(-0.6, 1.3, -3.0), fov: 46 }, { f: 800, pos: V(0.8, 1.5, 2.1), look: V(-0.6, 1.3, -3.0), fov: 46 }], f, 0);
        st.focus = 1.0; st.cInf = 14; }
      break;
    }
    case 9: { // That's almost ten rice cakes, in one hand.
      st.cam = still(V(-0.1, 1.5, 3.05), V(-0.1, 1.5, 2.92), V(-0.12, 1.12, -0.5), 46); st.stack = 822;
      const up = smooth((f - 866) / 9);
      marcus({ prop: 'pnbar', propAng: 0, overHead: true, expr: f > 870 ? 'grin' : 'smile', look: f < 860 ? -0.45 : 0.15,
        hands: [handAt(-0.28, 0.84), handAt(0.2 + 0.04 * up, 1.0 + 0.3 * up)] });
      st.focus = foc(-0.1, 1.0, -0.4); st.cInf = 1.4; st.flash = fin(); break;
    }
    case 10: { // His buddy writes it down.
      st.cam = still(V(BX - 0.08, 1.62, BZ + 2.05), V(BX - 0.08, 1.62, BZ + 1.92), V(BX, 1.3, BZ), 46);
      pad({ expr: 'neutral', look: -0.1 }, { stage: 2, w0: 904, w1: 940, line: 3, lines: 2 });
      st.focus = foc(BX, 1.3, BZ); st.cInf = 1.0; st.flash = fin(); break;
    }
    case 11: { // He needs a second line. — insert: the pad turns round, the Perfect Bar entry runs onto line 2
      st.cam = closeCam();
      pad({ expr: f > 962 ? 'grin' : 'neutral', look: 0 }, { stage: 2, held: smooth((f - 944) / 7), tilt: 1 - smooth((f - 950) / 13) });
      st.focus = st.cam.look.distanceTo(st.cam.pos); st.cInf = 0.8; st.flash = fin(); break;
    }
  }
  return st;
}
