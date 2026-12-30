// Bagel Thin (Dec 31, bulking, Type B, original story). 30 fps, voice 35.63 s → N = 1069 story frames (+54 end card).
// Omari (new: lanky, short twists, navy-and-gold hockey jersey) eats one Thomas' Bagel Thin with cream cheese on the team bench
// before 6 AM practice; the bag says THIN in huge letters; on the ice he lags behind his teammates and leans on his stick by the
// second drill; Fitnibz: Goal Presets → Bulking, Sort by Calories, search "bagels" → Thomas' High Protein Bagels (300 cal, 21 g,
// H-E-B); same cream cheese, a thick bagel, "≈ ×3"; he tries to skate backwards, wobbles and sits down on the ice.
// SHOTS: 1 wide bench 6:00 · 2 medium bites + numbers · 3 the bag, THIN · 4 shrug · 5 ice wide, teammates zoom past ·
// 6 out of gas, leaning on the stick · 7 phone on the bench · 8 same cream cheese, ×3 · 9 skating backwards, sits down.
import { smooth, V, camKeys, handAt, lerp, clamp01, biteK, biteHand, chewing, EAT_ANG, mouthAt } from './kit.js';
import { BENCH } from './world.js';
export const TOTAL = 1069;
export const OMARI = { build: 'lanky', jacket: '#1f2d5a', jersey: '#f2c14e', num: true, pants: '#1b2030', boots: '#2a1630', skates: true, hat: 'hair', style: 'curly', hair: '#17110e', skin: '#6b4430' };
export const OMARI_ICE = { ...OMARI, hat: 'helmet', hatCol: '#1f2d5a', hatCol2: '#f2c14e', gloves: '#1f2d5a' };
export const TM1 = { jacket: '#f4f1ea', jersey: '#c0392b', pants: '#1b2030', boots: '#2a1630', skates: true, hat: 'helmet', hatCol: '#c0392b', hatCol2: '#ffffff', gloves: '#c0392b', skin: '#e8c4a0' };
export const TM2 = { jacket: '#2a7a4b', jersey: '#ffffff', pants: '#1b2030', boots: '#2a1630', skates: true, hat: 'helmet', hatCol: '#2a7a4b', hatCol2: '#ffffff', gloves: '#2a7a4b', skin: '#a8714a' };
export const TM3 = { jacket: '#e8833a', jersey: '#2a1630', pants: '#1b2030', boots: '#2a1630', skates: true, hat: 'helmet', hatCol: '#2a1630', hatCol2: '#e8833a', gloves: '#2a1630', skin: '#f0cfa8' };
export const COACH = { build: 'stout', jacket: '#3b3f52', collar: '#2a2f3a', pants: '#2a2f3a', boots: '#2a1630', skates: true, hat: 'cap', cap: '#c0392b', hair: '#6b5a4a', skin: '#d9a07a', moustache: true };
export const SHOTS = [
  { id: 1, a: 0, b: 134 }, { id: 2, a: 135, b: 288 }, { id: 3, a: 289, b: 359 }, { id: 4, a: 360, b: 401 }, { id: 5, a: 402, b: 493 },
  { id: 6, a: 494, b: 565 }, { id: 7, a: 566, b: 877 }, { id: 8, a: 878, b: 969 }, { id: 9, a: 970, b: 1068 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
// ---- card-plane geometry (cards yaw toward the camera position) ----
const basis = (cam, cx, cz) => { const th = Math.atan2(cam.pos.x - cx, cam.pos.z - cz); return { r: V(Math.cos(th), 0, -Math.sin(th)), n: V(Math.sin(th), 0, Math.cos(th)), th }; };
export const handWorld = (cam, cx, cz, dx, dy, depth = 0) => { const { r, n } = basis(cam, cx, cz); return V(cx + r.x * dx + n.x * depth, dy, cz + r.z * dx + n.z * depth); };
export const IX = -6.5, OX = 0.0, OZ = BENCH.front + 0.03, SEAT = BENCH.seat;
const H = (p) => handAt(p[0], p[1]);
// props on the bench (world)
const TUBP = { p: [0.85, 1.0, -0.99], ry: -0.15 }, TUB8 = { p: [0.5, 1.0, -0.99], ry: -0.15 }, BAGP = { p: [-0.75, 1.0, -0.99], ry: 0.2 };
// bites (start frames) and bite counts: thin bagel in shots 1–2, high-protein bagel in shot 8
const THIN_B = [24, 82, 160, 236], HERO_B = [882];
const nBites = (f, B) => B.filter((b) => f >= b + 6).length;
const REST = [0.17, 0.74], KNEE_L = [-0.17, 0.62];
// circling drill: a skater loops an oval (cx, cz, rx, rz) starting at phase p0, one lap per T frames; the side card faces the way it moves
const loop = (st, f, id, o, cx, cz, rx, rz, T, p0, seed, f0 = 0) => { const t = p0 + (f - f0) / T * Math.PI * 2, vx = -Math.sin(t);
  st.actors.push({ id, o, view: 'side', vx: vx >= 0 ? 1 : -1, x: cx + rx * Math.cos(t), y: 0, z: cz + rz * Math.sin(t), blob: 0.4,
    op: { mode: 'glide', stride2: Math.sin((f - f0) / 9 * Math.PI + seed), lean: 13 + 4 * Math.abs(vx), seed, expr: 'grin', blink: 0 } }); };
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'rink', actors: [], cInf: 0, focus: 3, flash: 0, tint: 0, cam: null, tub: null, thinbag: null, hpbag: null, clock: s.id === 7 ? '7:41' : '6:00' };
  const still = (p0, l0, fov = 50, p1 = p0, l1 = l0) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p1, look: l1, fov }], f, 0);
  const fin = (k = 0) => (s.a === 0 ? 0 : f < s.a + 4 ? k * (1 - (f - s.a) / 4) : 0);
  const omari = (op, o = OMARI) => st.actors.push({ id: 'omari', o, view: 'front', x: OX, y: 0, z: OZ, blob: 0, op: { mode: 'sit', seat: SEAT, seed: 5, facing: 0, ...op } });
  // eating a bagel half (right hand), bite point computed onto the mouth; the bagel tilts toward the mouth as it rises
  const eat = (B, prop, extra = {}) => { const k = biteK(f, B), ang = EAT_ANG * k, op = { mode: 'sit', seat: SEAT, prop, propAng: ang };
    return { prop, propAng: ang, bites: nBites(f, B), overHead: true, expr: k > 0.6 ? 'shock' : chewing(f, B) ? 'smile' : 'grin',
      hands: [H(KNEE_L), biteHand(OMARI, op, k, REST, prop, ang)], ...extra }; };
  const benchProps = (bag = true, seat = false) => { st.tub = TUBP; if (bag) st.thinbag = seat ? BAGSEAT : BAGP; };
  const BAGSEAT = { p: [-0.66, SEAT, -0.66], ry: 0.2 };
  const WIDE = () => still(V(0.12, 1.25, 3.3), V(-0.02, 2.05, -3.0), 48, V(0.12, 1.24, 3.2));
  switch (s.id) {
    case 1: { // Omari is bulking for hockey season, and practice is at six A.M. (bench, scoreboard 6:00 behind the glass)
      st.cam = WIDE(); benchProps(true, true);
      omari(eat(THIN_B, 'bagelt', { look: f > 96 ? 0.35 : undefined, headTilt: f > 96 && f < 128 ? 6 : undefined }));
      st.focus = 4.2; st.cInf = 0.5; break;
    }
    case 2: { // Breakfast is one bagel thin. A hundred ten calories, five grams of protein.
      st.cam = still(V(0.12, 1.12, 1.75), V(0.02, 0.98, -1.2), 46, V(0.12, 1.11, 1.68));
      benchProps(true, true); omari(eat(THIN_B, 'bagelt'));
      st.focus = 2.2; st.cInf = 2.0; st.flash = fin(); break;
    }
    case 3: { // It says thin. Right on the bag. (both hands hold the bag up, THIN toward us)
      st.cam = still(V(0.18, 1.08, 1.6), V(0.12, 0.84, -1.2), 46, V(0.18, 1.08, 1.52));
      st.tub = TUBP;
      const up = smooth((f - 289) / 10), dy = lerp(0.62, 0.8, up), bx = -0.02;
      const c = handWorld(st.cam, OX, OZ, bx, dy, 0.13), th = basis(st.cam, OX, OZ).th;
      st.thinbag = { p: [c.x, c.y - 0.1, c.z], ry: th };
      omari({ hands: [H([bx - 0.11, dy]), H([bx + 0.11, dy])], expr: f > 330 ? 'stern' : 'neutral', look: 0.0, headTilt: f > 320 ? -5 : 0, overHead: true });
      st.focus = 2.0; st.cInf = 2.0; st.flash = fin(); break;
    }
    case 4: { // He bought it anyway. (shrug, the bag back on the bench beside him)
      st.cam = still(V(-0.15, 1.2, 2.5), V(-0.12, 1.0, -1.2), 46, V(-0.15, 1.2, 2.4));
      benchProps();
      const sh = smooth((f - 364) / 8) * (1 - smooth((f - 392) / 8));
      omari({ hands: [H([-0.2 - 0.16 * sh, 0.62 + 0.42 * sh]), H([0.2 + 0.16 * sh, 0.62 + 0.42 * sh])], expr: sh > 0.3 ? 'grin' : 'smile', headTilt: 8 * sh, look: 0.1 });
      st.focus = 2.6; st.cInf = 1.6; st.flash = fin(); break;
    }
    case 5: { // Ninety minutes of skating on a hundred ten calories (ice, static camera: teammates zoom past, Omari glides slowly)
      st.cam = still(V(IX, 3.8, -2.4), V(IX, 0.4, -10.0), 48);
      const glide = (id, o, x0, x1, f0, f1, z, seed, ph = 10) => { if (f < f0 || f > f1) return; const k = (f - f0) / (f1 - f0);
        st.actors.push({ id, o, view: 'side', vx: Math.sign(x1 - x0), x: lerp(x0, x1, k), y: 0, z, blob: 0.4, op: { mode: 'glide', stride2: Math.sin((f - f0) / ph * Math.PI), seed, expr: 'grin', blink: 0 } }); };
      // each teammate loops a thin oval in its own depth lane (z -8.6 / -10.1 / -11.6, depth swing ±0.3 m), staggered, all behind Omari
      loop(st, f, 'tm1', TM1, IX, -9.0, 1.1, 0.2, 64, 0.4, 21); loop(st, f, 'tm2', TM2, IX, -11.0, 1.3, 0.2, 64, 2.6, 22); loop(st, f, 'tm3', TM3, IX, -13.4, 1.5, 0.2, 76, 1.6, 23);
      glide('omariS', OMARI_ICE, IX - 0.28, IX + 0.12, 402, 493, -6.4, 5, 22);
      st.actors.find((a) => a.id === 'omariS').op.expr = f > 470 ? 'nervous' : 'smile';
      st.actors.push({ id: 'coach', o: COACH, view: 'front', x: IX + 0.8, y: 0, z: -7.5, blob: 0.4, op: { mode: 'stand', seed: 31, prop: 'whistle', overHead: true,
        expr: f < 424 ? 'whistle' : 'stern', hands: [H([-0.22, 0.98]), f < 424 ? biteHand(COACH, { mode: 'stand', prop: 'whistle' }, 1, [0.2, 1.0], 'whistle') : H([0.24, 1.0])] } });
      st.focus = 4.5; st.cInf = 0.4; st.flash = fin(); break;
    }
    case 6: { // and he's out of gas by the second drill. (stopped, both gloves on the stick, out of breath; teammates zoom past behind)
      st.cam = still(V(IX + 0.1, 1.08, -3.5), V(IX, 0.92, -10), 46);
      const pant = Math.sin(f / 3.2), lean = smooth((f - 494) / 10);
      const sag = lerp(0.82, 0.68, lean); // hips drop as he slumps onto the stick
      st.actors.push({ id: 'omari', o: OMARI_ICE, view: 'front', x: IX + 0.05, y: 0, z: -6.6, blob: 0.4, rz: -0.06 * lean, op: { mode: 'sit', seat: sag * 0.8, seed: 5, prop: 'hstick', overHead: true,
        stickEnd: H([0.06, 0.02]), stickDir: 1, expr: f > 530 ? 'dazed' : 'nervous', headTilt: -12 * lean + 2 * pant, look: 0.15, breath: pant,
        hands: [H([0.02, sag * 0.8 + 0.3]), H([0.04, sag * 0.8 + 0.24])] } });
      const glide = (id, o, x0, x1, f0, f1, z, seed) => { if (f < f0 || f > f1) return; const k = (f - f0) / (f1 - f0);
        st.actors.push({ id, o, view: 'side', vx: Math.sign(x1 - x0), x: lerp(x0, x1, k), y: 0, z, blob: 0.4, op: { mode: 'glide', stride2: Math.sin((f - f0) / 9 * Math.PI), seed, expr: 'grin', blink: 0 } }); };
      loop(st, f, 'tm1', TM1, IX - 1.02, -10.4, 0.12, 0.3, 50, 0.4, 21); loop(st, f, 'tm2', TM2, IX + 1.06, -10.4, 0.12, 0.3, 50, 3.5, 22);
      st.focus = 3.4; st.cInf = 1.2; st.flash = fin(); break;
    }
    case 7: { // phone on the bench (Omari on screen right, the phone overlay on the left)
      st.cam = still(V(-0.32, 1.2, 2.45), V(-0.28, 1.04, -1.2), 48, V(-0.31, 1.19, 2.35));
      omari({ prop: 'phone', overHead: true, look: 0.05, expr: f > 800 ? 'grin' : f > 600 ? 'smile' : 'neutral', grip: true, hands: [(() => { const h = H([0.09, 0.9]); return [h[0] - 29, h[1] - 40]; })(), H([0.09, 0.9])] });
      st.focus = 2.6; st.cInf = f < 572 ? 1.6 : 1.6 + 8 * smooth((f - 572) / 12) * (1 - smooth((f - 866) / 10)); st.flash = fin(); break;
    }
    case 8: { // Same cream cheese, nearly three times the bagel. (one bite of the thick bagel, then both bagels side by side)
      st.cam = still(V(0.1, 1.12, 1.85), V(0.02, 0.98, -1.2), 46, V(0.1, 1.11, 1.78));
      st.tub = TUB8;
      const e = eat(HERO_B, 'bagelh'), cmp = smooth((f - 904) / 9);
      const hR = e.hands[1], tR = H([0.21, 0.78]), tL = H([-0.21, 0.78]), hL0 = H([-0.2, 0.66]);
      e.hands = [[lerp(hL0[0], tL[0], cmp), lerp(hL0[1], tL[1], cmp)], [lerp(hR[0], tR[0], cmp), lerp(hR[1], tR[1], cmp)]];
      e.prop0 = 'bagelt'; e.bites0 = 0; if (cmp > 0) { e.expr = 'grin'; e.look = 0.0; }
      omari(e);
      st.focus = 2.2; st.cInf = 2.0; st.flash = fin(); break;
    }
    case 9: { // He still can't skate backwards. That's a different app. (wobbles backwards, sits down on the ice; a teammate glides past backwards)
      st.cam = still(V(IX, 1.1, -3.0), V(IX, 1.2, -10), 48);
      const back = smooth((f - 972) / 40), wob = f < 1012 ? Math.sin((f - 970) / 3.4) * (0.05 + 0.12 * clamp01((f - 980) / 25)) : 0;
      const fall = smooth((f - 1010) / 12), z = -6.6 - 0.6 * back;
      const armsUp = clamp01((f - 978) / 8);
      if (f < 1010) st.actors.push({ id: 'omari', o: OMARI_ICE, view: 'front', x: IX + 0.05 * Math.sin((f - 970) / 7), y: 0, z, blob: 0.4, rz: wob,
        op: { mode: 'stand', seed: 5, expr: f > 990 ? 'shock' : f > 982 ? 'neutral' : 'grin', look: 0, still: false,
          hands: [H([-0.3 - 0.12 * armsUp, 0.9 + 0.25 * armsUp + 0.06 * Math.sin(f / 2.5)]), H([0.3 + 0.12 * armsUp, 0.9 + 0.25 * armsUp - 0.06 * Math.sin(f / 2.5)])] } });
      else { const seat = lerp(0.78, 0.1, fall); st.actors.push({ id: 'omari', o: OMARI_ICE, view: 'front', x: IX, y: 0, z: -7.2, blob: 0.4, rz: (1 - fall) * 0.12,
        op: { mode: 'sit', seat, seed: 5, expr: f > 1030 ? 'grin' : 'dazed', look: f > 1034 ? 0.3 : 0, still: f < 1024,
          hands: [H([-0.34, seat + 0.05]), H([0.34, seat + 0.05])] } }); }
      if (f >= 970) { const k = (f - 970) / 98; st.actors.push({ id: 'tm2', o: TM2, view: 'side', vx: 1, x: lerp(IX - 0.85, IX - 1.25, k), y: 0, z: -9.6, blob: 0.4,
        op: { mode: 'glide', stride2: 0.7 * Math.sin((f - 970) / 14 * Math.PI), lean: 8, seed: 22, expr: 'smile', blink: 0 } }); }
      st.focus = 3.4; st.cInf = 1.0; st.flash = fin(); break;
    }
  }
  // world points the overlay anchors to (bagel centres, thin bag, tub)
  const om = st.actors.find((a) => a.id === 'omari');
  if (om && om.op.hands && st.cam) { const toW = (h, up) => { const dx = (h[0] - 300) * 0.00216, dy = (975 - h[1]) * 0.00216 + up; return handWorld(st.cam, om.x, om.z, dx, dy, 0); };
    if (om.op.prop === 'bagelt' || om.op.prop === 'bagelh') st.bagelP = toW(om.op.hands[1], om.op.prop === 'bagelh' ? 0.11 : 0.085);
    if (om.op.prop0) st.bagel0P = toW(om.op.hands[0], 0.085); }
  return st;
}
// audit helper (not used for rendering): projected head boxes that overlap between two actors in a frame
import * as THREE_ from 'three';
globalThis.headOverlaps = (f) => { const st = frameState(f), c = st.cam, cam = new THREE_.PerspectiveCamera(c.fov, 1080 / 1920, 0.05, 200);
  cam.position.copy(c.pos); cam.lookAt(c.look); cam.updateMatrixWorld(); cam.updateProjectionMatrix();
  const right = new THREE_.Vector3().setFromMatrixColumn(cam.matrixWorld, 0); right.y = 0; right.normalize();
  const box = (a) => { const sc = a.scale ?? 1, top = (a.op.mode === 'sit' ? (a.op.seat ?? 0.51) + 1.06 : 1.86) * sc, bot = top - 0.45 * sc, w = 0.22 * sc, P = [];
    for (const sx of [-w, w]) for (const y of [bot, top]) { const v = new THREE_.Vector3(a.x + right.x * sx, a.y + y, a.z + right.z * sx).project(cam); P.push([(v.x + 1) * 540, (1 - v.y) * 960]); }
    return [Math.min(...P.map((p) => p[0])), Math.min(...P.map((p) => p[1])), Math.max(...P.map((p) => p[0])), Math.max(...P.map((p) => p[1]))]; };
  const B = st.actors.map((a) => [a.id, box(a)]), out = [];
  for (let i = 0; i < B.length; i++) for (let j = i + 1; j < B.length; j++) { const [p, q] = [B[i][1], B[j][1]]; if (p[0] < q[2] && q[0] < p[2] && p[1] < q[3] && q[1] < p[3]) out.push(B[i][0] + '/' + B[j][0]); }
  return out; };
