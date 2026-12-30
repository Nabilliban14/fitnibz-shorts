// Taco Truck (Dec 31, bulking, Type B, original story) — shot plan (30 fps, N = 1060). See work/PLAN.md.
// Javi (new: slim, short black hair under a red bandana, moustache, black tee, white apron) owns a taco truck and is bulking,
// but his own lunch is two small tacos on Carb Balance tortillas (70 cal each) — because one customer asked for them once and he has
// been eating the leftovers for two years. Fitnibz: search "tortillas", Goal Presets → Bulking, Sort by Calories → Mission Burrito Size
// (210 cal, 6 g protein; DB). Same chicken, three times the tortilla: one big burrito. The whole line wants one. Not on the menu. Yet.
import { smooth, V, camKeys, handAt, lerp, clamp01, biteK, biteHand, chewing, BITE, EAT_ANG, mouthAt } from './kit.js';
import { FL, LEDGE, KX, GR, CTR, CHICK0, TOWER, TOWER_TOP, CB } from './world.js';
export const TOTAL = 1060;
export const JAVI = { jacket: '#1f1f24', bare: true, sleeve: true, pants: '#2f3448', boots: '#3b2a22', hat: 'bandana', hatCol: '#d6332f', hair: '#141010', skin: '#b97a52', moustache: '#1a1210', apron: true };
export const MAE = { jacket: '#4f8fd6', hoodie: true, collar: '#2f6fb3', pants: '#3b4256', boots: '#f4f1ea', hat: 'hair', style: 'curly', hair: '#3a2216', skin: '#8d5a3b' };
export const DEV = { jacket: '#e8833a', pants: '#5a4a3a', boots: '#2a2530', hat: 'cap', cap: '#2f3448', hair: '#1a1414', skin: '#d4a072', stubble: '#3a2418', bare: true, sleeve: true };
export const ROSIE = { jacket: '#7a45c9', pants: '#2f3448', boots: '#5a3a22', hat: 'hair', style: 'braids', hair: '#2a1a14', tie2: '#f2c14e', skin: '#6b4430' };
export const LENA = { jacket: '#f2c14e', pants: '#4a5a7a', boots: '#7a4a2f', hat: 'hair', style: 'bob', hair: '#c98a4a', skin: '#f0c8a0', glasses: true };
export const SHOTS = [
  { id: 1, a: 0, b: 100 }, { id: 2, a: 101, b: 160 }, { id: 3, a: 161, b: 310 }, { id: 4, a: 311, b: 349 }, { id: 5, a: 350, b: 419 },
  { id: 6, a: 420, b: 500 }, { id: 7, a: 501, b: 787 }, { id: 8, a: 788, b: 872 }, { id: 9, a: 873, b: 946 }, { id: 10, a: 947, b: 996 }, { id: 11, a: 997, b: 1059 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
// positions: lot (world = local), kitchen (world x = KX + local)
export const JX = -0.6, JZ = -1.55;                       // Javi inside the truck, standing on the floor (y FL)
export const MX = 0.02, MZ = -0.42, DX = -1.42, DZ = -0.35, RX = -1.88, RZ = 0.05; // Mae (at the window, flipped), Dev, Rosie
export const LX = -1.4, LZ = -0.4;                        // Lena (2 years ago)
export const KJX = KX - 0.74, KJZ = -0.56;                // Javi at the griddle
export const TJX = KX + 0.45, TJZ = -0.49;                 // Javi at the tower / phone
export const PLATE_P = [-0.3, LEDGE.y, -1.05];
// ---- card-plane geometry (cards yaw toward the camera position) ----
const basis = (cam, cx, cz) => { const th = Math.atan2(cam.pos.x - cx, cam.pos.z - cz); return { r: V(Math.cos(th), 0, -Math.sin(th)), n: V(Math.sin(th), 0, Math.cos(th)), th }; };
export const handWorld = (cam, cx, cz, dx, dy, depth = 0, y0 = 0) => { const { r, n } = basis(cam, cx, cz); return V(cx + r.x * dx + n.x * depth, y0 + dy, cz + r.z * dx + n.z * depth); };
/** where a world point P appears on a card's plane: [dx right, dy above the card origin y0] */
export function cardPt(cam, cx, cz, P, y0 = 0) { const { r, n } = basis(cam, cx, cz), C = V(cx, y0, cz), d = P.clone().sub(cam.pos), t = n.dot(C.clone().sub(cam.pos)) / n.dot(d);
  const X = cam.pos.clone().addScaledVector(d, t); return [r.dot(X.clone().sub(C)), X.y - y0]; }
const H = (p) => handAt(p[0], p[1]);
const lerp2 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
const rotY = (v, ry) => [v[0] * Math.cos(ry) + v[2] * Math.sin(ry), v[1], -v[0] * Math.sin(ry) + v[2] * Math.cos(ry)];
/** a 3D object held at a hand: grip = the object's local point that sits in the hand */
function heldPose(cam, cx, cz, h, grip, depth, y0, extra = {}) { const { th } = basis(cam, cx, cz), w = handWorld(cam, cx, cz, h[0], h[1], depth, y0), q = rotY(grip, th);
  return { p: [w.x - q[0], w.y - q[1], w.z - q[2]], ry: th, ...extra }; }
// ---- held food: bite point follows the shrinking end (matches toon.js "taco" / "burrito") ----
const tacoBite = (left) => { BITE.taco = [-2, -(2 + 10 + 46 * left) + 3]; };
const burrBite = (left) => { BITE.burrito = [0, -(18 + 62 * left) + 4]; };
/** spatula: hand (card units) that puts the blade tip on a card-plane point tgt [dx, dy] (blade tip = local (0, -54)) */
function spatHand(tgt, A) { const u = mouthAt(JAVI, { mode: 'stand' }).card.u, b = [0, -54], q = [b[0] * Math.cos(A) - b[1] * Math.sin(A), b[0] * Math.sin(A) + b[1] * Math.cos(A)], T = H(tgt);
  return [T[0] - q[0] * u, T[1] - q[1] * u]; }
// bites: taco (shot 3), burrito (shot 9)
const TACO_B = [196, 238, 280], TACO_L = [1, 0.7, 0.42, 0.16];
const BURR_B = [886, 918], BURR_L = [1, 0.74, 0.5];
const leftAt = (f, B, Ls) => Ls[B.filter((b) => f >= b + 8).length];

export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'lot', actors: [], cInf: 0, focus: 4, flash: 0, tint: 0, cam: null, plate: null, cb: null, chick: CHICK0, bigT: null, burr: null, bz: false, steam: null };
  const still = (p0, l0, fov = 48, p1 = p0, l1 = l0) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p1, look: l1, fov }], f, 0);
  const fin = (k = 0.12) => (s.a === 0 ? 0 : f < s.a + 4 ? k * (1 - (f - s.a) / 4) : 0);
  const javi = (x, z, y, op) => st.actors.push({ id: 'javi', o: JAVI, view: 'front', x, y, z, blob: 0, op: { mode: 'stand', seed: 17, facing: 0, expr: 'smile', ...op } });
  const guest = (id, o, x, z, op, extra = {}) => st.actors.push({ id, o, view: 'front', x, y: 0, z, blob: 0.45, ...extra, op: { mode: 'stand', seed: { mae: 5, dev: 29, rosie: 43, lena: 61 }[id], facing: 0, expr: 'smile', ...op } });
  const winJ = (op) => javi(JX, JZ, FL, op);                      // Javi at the service window
  const onJ = (P) => cardPt(st.cam, JX, JZ, P, FL);              // world point → Javi's card (relative to his floor)
  const foc = (x, y, z) => st.cam.pos.distanceTo(V(x, y, z));
  const linePeople = (op = {}) => { // Dev and Rosie waiting in line (looking at the window)
    guest('dev', DEV, DX, DZ, { look: 0.5, hands: [H([-0.2, 0.86]), H([0.2, 0.86])], ...(op.dev || {}) });
    guest('rosie', ROSIE, RX, RZ, { look: 0.55, expr: 'neutral', hands: [H([-0.2, 0.86]), H([0.2, 0.86])], ...(op.rosie || {}) });
  };
  const WIDE = () => still(V(-1.0, 1.55, 4.45), V(-0.98, 1.66, -1.2), 56, V(-1.0, 1.55, 4.32));
  const WINMED = () => still(V(-0.6, 1.66, 2.35), V(-0.6, 1.95, -1.5), 44, V(-0.6, 1.66, 2.25));
  const KIT = (x = -0.55) => still(V(KX + x, 1.42, 2.5), V(KX + x, 1.12, -0.6), 46);
  switch (s.id) {
    case 1: { // Javi is bulking, and he owns a taco truck. (wide: Javi hands a taco out of the window to Mae; Dev + Rosie in line)
      st.cam = WIDE(); st.plate = 2;
      st.cb = { p: [-1.15, LEDGE.y, -1.06], ry: 0.12 };
      const hand0 = [0.33, 1.02], pass = 44;            // handover point on Javi's card; the taco changes hands at `pass`
      const P = handWorld(st.cam, JX, JZ, hand0[0], hand0[1], 0, FL);
      const onM = cardPt(st.cam, MX, MZ, P);            // the same point on Mae's card (she is flipped: mirror x)
      const mReach = smooth((f - 8) / 18), mBack = smooth((f - pass - 4) / 16), jBack = smooth((f - pass - 2) / 12);
      const mRest = [0.16, 1.0], mHand = f < pass ? lerp2(mRest, [-onM[0], onM[1]], mReach) : lerp2([-onM[0], onM[1]], [0.18, 1.08], mBack);
      tacoBite(1);
      winJ({ prop: f < pass ? 'taco' : null, propAng: -0.2, barLeft: 1, expr: f > 60 ? 'grin' : 'smile', look: f < 60 ? 0.45 : 0.1, hands: [H([-0.22, 0.95]), H(lerp2(hand0, [0.22, 0.95], jBack))] });
      guest('mae', MAE, MX, MZ, { prop: f >= pass ? 'taco' : null, propAng: 0.2, barLeft: 1, look: -0.5, expr: f > pass + 6 ? 'grin' : 'smile', hands: [H([0.2, 0.86]), H(mHand)] }, { flip: true });
      linePeople();
      st.focus = foc(-0.6, 1.6, -1.0); st.cInf = 0.8; break;
    }
    case 2: { // He makes tacos all day. (griddle: spatula works the chicken, steam)
      st.set = 'kit'; st.cam = KIT(-0.7);
      const A = 2.75, wob = 0.05 * Math.sin((f - 101) / 30 * 2 * Math.PI * 1.6);
      st.chick = [CHICK0[0] + 0.3 * wob, CHICK0[1], CHICK0[2]];
      const tip = cardPt(st.cam, KJX, KJZ, V(KX + CHICK0[0] + 0.06 + wob, GR.top + 0.012, CHICK0[2]));
      javi(KJX, KJZ, 0, { prop: 'spat', propAng: A, expr: 'grin', look: 0.25, hands: [H([-0.3, 0.8]), spatHand(tip, A)] });
      st.steam = { pts: [[KX + CHICK0[0], GR.top, CHICK0[2]]] };
      st.focus = foc(KJX, 1.2, KJZ); st.cInf = 1.4; st.flash = fin(); break;
    }
    case 3: { // His own lunch: two tacos on Carb Balance tortillas. Seventy calories each. (picks a taco off his plate; computed bites)
      st.cam = WINMED(); st.cb = { p: [-1.12, LEDGE.y, -1.06], ry: 0.12 };
      const grab = 176, tacoP = onJ(V(PLATE_P[0] + 0.05, PLATE_P[1] + 0.06, PLATE_P[2] + 0.035)), REST = [0.2, 1.02];
      st.plate = f < grab ? 2 : 1;
      const left = leftAt(f, TACO_B, TACO_L); tacoBite(left);
      const op = { mode: 'stand', prop: 'taco', propAng: EAT_ANG, barLeft: left };
      let hand, prop = null, k = 0;
      if (f < grab) hand = H(lerp2([0.22, 0.95], tacoP, smooth((f - 163) / 12)));
      else if (f < grab + 14) { prop = 'taco'; hand = H(lerp2(tacoP, REST, smooth((f - grab) / 12))); }
      else { prop = 'taco'; k = biteK(f, TACO_B); hand = biteHand(JAVI, { ...op, seed: 17 }, k, REST, 'taco', EAT_ANG); }
      winJ({ ...op, seed: 17, prop, overHead: true, breath: 0, expr: k > 0.6 ? 'shock' : chewing(f, TACO_B) ? 'smile' : 'neutral', look: k > 0.2 ? 0 : f < grab + 10 ? 0.3 : -0.1, hands: [H([-0.22, 0.95]), hand] });
      st.focus = foc(JX, 2.1, JZ); st.cInf = 1.3; st.flash = fin(); break;
    }
    case 4: { // Why Carb Balance? (he lifts the pack off the ledge with his left hand under it, puzzled; the last bit of taco in his right hand)
      st.cam = WINMED(); st.plate = 1;
      const GRIP = [0, -0.03, 0], ledgeP = onJ(V(-1.12, LEDGE.y - 0.03, -1.06)), up = smooth((f - 316) / 12), hL = lerp2(ledgeP, [-0.24, 1.08], up);
      st.cb = up <= 0 ? { p: [-1.12, LEDGE.y, -1.06], ry: 0.12 } : heldPose(st.cam, JX, JZ, hL, GRIP, 0.05, FL, { rz: 0.06 * up });
      tacoBite(TACO_L[3]);
      winJ({ prop: 'taco', propAng: -0.3, barLeft: TACO_L[3], overHead: true, expr: f > 322 ? 'nervous' : 'neutral', look: f > 322 ? -0.35 : 0, headTilt: f > 322 ? -7 : 0, hands: [H(f < 313 ? lerp2([-0.22, 0.95], ledgeP, smooth((f - 311) / 3)) : hL), H([0.22, 0.98])] });
      st.focus = foc(JX, 2.1, JZ); st.cInf = 1.3; st.flash = fin(); break;
    }
    case 5: { // One customer asked for them, once. (2 YEARS AGO: Lena asks at the window; THEN Javi lifts a pack up into view; she points at it; one finger: once)
      st.cam = still(V(-0.8, 1.6, 4.4), V(-0.78, 1.75, -1.2), 50, V(-0.8, 1.6, 4.28));
      const GRIP = [0, -0.03, 0], down = smooth((f - 374) / 6), lift = smooth((f - 382) / 10);
      const hJ = f < 382 ? lerp2([-0.22, 0.95], [-0.22, 0.72], down) : lerp2([-0.22, 0.72], [-0.24, 1.1], lift);
      if (f >= 382) st.cb = heldPose(st.cam, JX, JZ, hJ, GRIP, 0.05, FL, { rz: 0.05 });
      const packW = st.cb ? V(st.cb.p[0], st.cb.p[1] + CB.h * 0.55, st.cb.p[2]) : null, onL = packW ? cardPt(st.cam, LX, LZ, packW) : [0.4, 1.6];
      const ask = smooth((f - 356) / 8), point = smooth((f - 390) / 6), once = smooth((f - 398) / 6);
      let lH = lerp2([0.18, 0.95], [0.26, 1.42], ask);
      lH = lerp2(lH, [Math.min(0.5, onL[0] * 0.8), Math.min(1.62, 1.2 + 0.6 * (onL[1] - 1.2))], point);
      lH = lerp2(lH, [0.22, 1.66], once);
      winJ({ expr: f > 384 ? 'smile' : 'neutral', look: -0.45, hands: [H(hJ), H([0.22, 0.98])] });
      guest('lena', LENA, LX, LZ, { look: 0.5, expr: f > 396 ? 'grin' : 'smile', hands: [H([-0.2, 0.86]), H(lH)] });
      st.focus = foc(-1.0, 1.8, -0.8); st.cInf = 1.0; st.flash = fin(); break;
    }
    case 6: { // He's been eating the leftovers for two years. (tower of Carb Balance packs; his hand pats the top pack)
      st.set = 'kit'; st.cam = still(V(KX + 0.74, 1.42, 2.34), V(KX + 0.74, 1.0, -0.5), 48);
      const pat = Math.max(0, Math.sin((f - 440) / 10 * Math.PI)) * (f > 440 && f < 480 ? 1 : 0);
      const top = cardPt(st.cam, TJX, TJZ, V(KX + TOWER.x - 0.13, TOWER_TOP + 0.006, TOWER.z));
      const reach = smooth((f - 422) / 12);
      javi(TJX, TJZ, 0, { expr: f > 470 ? 'smile' : 'neutral', look: 0.5, facing: 0.1, hands: [H([-0.24, 0.85]), H(lerp2([0.22, 0.98], [top[0], top[1] + 0.025 * pat], reach))] });
      st.focus = foc(KX + 0.8, 1.1, -0.5); st.cInf = 1.3; st.flash = fin(); break;
    }
    case 7: { // So he opens Fitnibz ... two hundred ten calories each. (phone held at the chest; overlay on the left)
      st.set = 'kit'; st.cam = still(V(KX + 0.12, 1.46, 2.4), V(KX + 0.12, 1.24, -0.6), 48, V(KX + 0.12, 1.46, 2.32));
      javi(TJX, TJZ, 0, { prop: 'phone', overHead: true, expr: f > 700 ? 'grin' : f > 520 ? 'smile' : 'neutral', look: 0.05, hands: [H([-0.1, 0.98]), H([0.1, 1.01])] });
      st.focus = foc(TJX, 1.3, TJZ); st.cInf = f < 512 ? 1.3 : 1.3 + 8 * smooth((f - 512) / 12) * (1 - smooth((f - 772) / 10)); st.flash = fin(); break;
    }
    case 8: { // Same chicken. Three times the tortilla. (big tortilla on the griddle; spatula slides the chicken on; his hand rolls it into a burrito, chicken inside; paper wrap)
      st.set = 'kit'; st.cam = KIT(-0.55); st.bz = true;
      const TP = [-0.9, GR.top + 0.001, -0.23], R0 = 0.165;
      const slide = smooth((f - 794) / 18), A = 2.75;
      const cx = lerp(CHICK0[0], TP[0] + 0.02, slide), cz = CHICK0[2] + (TP[2] - CHICK0[2]) * slide;
      const k = smooth((f - 836) / 26), zl = TP[2] + R0 * (1 - k), far = TP[2] - R0 + R0 * clamp01((k - 0.7) / 0.3), s = 0.35 + 0.65 * k;
      const rolling = f >= 836;
      st.chick = rolling && zl < TP[2] + 0.04 ? false : [cx, CHICK0[1] + 0.008 * slide, cz];
      st.bigT = { p: [TP[0], TP[1], (zl + far) / 2], sz: rolling ? (zl - far) / (2 * R0) : 1 };
      st.burr = rolling && k > 0.02 ? { p: [TP[0], GR.top + 0.001, zl], ry: 0, s, paper: f >= 866 ? 1 : 0 } : null;
      // right hand: spatula pushes the chicken left onto the tortilla, then rests its blade on the griddle at the tortilla's right edge
      const tipW = f < 820 ? V(KX + cx + 0.075, GR.top + 0.012, cz) : V(KX + TP[0] + 0.2, GR.top + 0.012, TP[2]);
      const tip = cardPt(st.cam, KJX, KJZ, tipW);
      // left hand: down at his side, then onto the near tortilla edge, rides on top of the roll as it rolls back, then wraps the paper at the end
      const onRoll = cardPt(st.cam, KJX, KJZ, V(KX + TP[0] - 0.04, GR.top + 0.076 * s + 0.01, zl)), endP = cardPt(st.cam, KJX, KJZ, V(KX + TP[0] - 0.1, GR.top + 0.07, TP[2]));
      let hL = [-0.3, 0.8];
      if (f >= 824 && f < 836) hL = lerp2([-0.3, 0.8], onRoll, smooth((f - 824) / 10));
      else if (f >= 836 && f < 862) hL = onRoll;
      else if (f >= 862) hL = lerp2(onRoll, endP, smooth((f - 862) / 5));
      javi(KJX, KJZ, 0, { prop: 'spat', propAng: A, expr: f > 840 ? 'grin' : 'smile', look: 0.25, hands: [H(hL), spatHand(tip, A)] });
      st.steam = { pts: [[KX + TP[0], GR.top, TP[2]]] };
      st.focus = foc(KJX, 1.2, KJZ); st.cInf = 1.4; st.flash = fin(); break;
    }
    case 9: { // Now lunch is one big burrito. (at the window; computed bites, the burrito shortens)
      st.cam = WINMED();
      const left = leftAt(f, BURR_B, BURR_L); burrBite(left);
      const op = { mode: 'stand', prop: 'burrito', propAng: EAT_ANG, barLeft: left, seed: 17 };
      const k = biteK(f, BURR_B, 6, 5, 7), hand = biteHand(JAVI, op, k, [0.27, 0.86], 'burrito', EAT_ANG);
      winJ({ ...op, overHead: true, breath: 0, expr: k > 0.6 ? 'shock' : chewing(f, BURR_B) ? 'smile' : 'grin', look: k > 0.2 ? 0 : 0.1, hands: [H([-0.22, 0.95]), hand] });
      st.focus = foc(JX, 2.1, JZ); st.cInf = 1.3; st.flash = fin(); break;
    }
    case 10: { // The whole line wants one. (wide: all three point at his burrito)
      st.cam = WIDE();
      const left = BURR_L[2]; burrBite(left);
      const hB = [0.27, 0.92], bW = handWorld(st.cam, JX, JZ, hB[0], hB[1] + 0.12, 0, FL);
      // each points with an arm that crosses no face: Mae (flipped) to her left, Dev to his right, Rosie (behind Dev's shoulder) steeply up
      const pt = (tgt, delay) => H(lerp2([0.18, 0.95], tgt, smooth((f - 950 - delay) / 8)));
      winJ({ prop: 'burrito', propAng: -0.2, barLeft: left, overHead: true, expr: f > 975 ? 'grin' : 'smile', look: f < 970 ? -0.35 : 0, hands: [H([-0.22, 0.95]), H(hB)] });
      guest('mae', MAE, MX, MZ, { look: -0.5, expr: 'shock', hands: [H([0.2, 0.86]), pt([0.44, 1.62], 0)] }, { flip: true });
      guest('dev', DEV, DX, DZ, { look: 0.5, expr: 'shock', hands: [H([-0.2, 0.86]), pt([0.44, 1.62], 6)] });
      guest('rosie', ROSIE, RX, RZ, { look: 0.55, expr: 'grin', hands: [H([-0.2, 0.86]), pt([0.13, 2.02], 11)] });
      st.focus = foc(-0.6, 1.6, -1.0); st.cInf = 0.8; st.flash = fin(); break;
    }
    case 11: { // It's not on the menu. Yet. (window + menu board; Javi grins)
      st.cam = still(V(0.6, 1.9, 5.6), V(0.6, 1.95, -1.2), 54, V(0.6, 1.9, 5.5));
      const left = BURR_L[2]; burrBite(left);
      winJ({ prop: 'burrito', propAng: -0.2, barLeft: left, overHead: true, expr: f > 1036 ? 'grin' : 'smile', look: f > 1030 ? 0 : 0.5, hands: [H([-0.22, 0.95]), H([0.27, 0.92])] });
      guest('mae', MAE, MX, MZ, { look: -0.4, expr: 'smile', hands: [H([0.2, 0.86]), H([0.18, 0.95])] }, { flip: true });
      st.focus = foc(0.4, 1.9, -1.1); st.cInf = 0.9; st.flash = fin(); break;
    }
  }
  return st;
}
