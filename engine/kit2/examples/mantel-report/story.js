// Report From the Mantel — shot plan (30 fps). Low sugar · surveillance field report narrated by the nutcracker on the mantel.
// Rosie (new: 30s, curly dark hair, red-and-green plaid pajamas, fuzzy pink slippers) is cutting back on sugar on Christmas morning.
// Mug one: marshmallow cocoa, 27 g sugar. She reaches for the cocoa tin for mug two; the nutcracker can't move his arms. Wait: she
// opens Fitnibz → Filters → Tags → Attributes: No Added Sugar → Swiss Miss Reduced Calorie (40 cal · 4 g sugar) → "Meets every filter"
// (H-E-B, Aisle 16, $3.78). Mug two (green mug, reduced-calorie cocoa from the blue box) is APPROVED. She sets a tiny mug beside him.
import * as THREE from 'three';
import { smooth, easeOut, V, camKeys, blinkAt, jolt, handAt, lerp, clamp01, biteK, mouthAt } from './kit.js';
import { NUT, TINY_ON, MUG1_HOME, MUG2_HOME, TINY_HOME, TIN_POS, CTR } from './world.js';
import { WORDS } from './ui.js';
export const TOTAL = 930;
export const ROSIE = { jacket: '#c8262e', plaid: 'rgba(47,122,74,0.6)', pants: '#2f7a4a', boots: '#f7c6d9', hat: 'hair', longHair: true, curly: true, hair: '#2a1a14', skin: '#c58a5e', collar: '#2f7a4a', buttons: '#ffffff' };
export const SHOTS = [
  { id: 1, a: 0, b: 128 }, { id: 2, a: 129, b: 284 }, { id: 3, a: 285, b: 420 }, { id: 4, a: 421, b: 470 }, { id: 5, a: 471, b: 557 },
  { id: 6, a: 558, b: 785 }, { id: 7, a: 786, b: 837 }, { id: 8, a: 838, b: 895 }, { id: 9, a: 896, b: 929 },
].map((s) => ({ ...s, set: 'living' }));
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const RX = 1.2, RZ = -2.27;            // Rosie at the counter (front edge z -2.37), items to her left
export const R2 = [0.85, -2.2];                // Rosie beside the mantel's right end (shot 8)
const SIPS1 = [290, 326], SIP2 = 800;          // sips of mug one / mug two
const MUG_RY = Math.PI + 0.5;            // mugs standing on the counter: handle toward the back-left
const MR = 0.045, MH = 0.1, TR = 0.021, TH = 0.042;
const lerp3 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
/** card frame for an actor at (x, z) seen from cam: right + forward unit vectors (cards turn about y to face the camera) */
function frame(x, z, cam) { const th = Math.atan2(cam.x - x, cam.z - z); return { r: [Math.cos(th), -Math.sin(th)], fw: [Math.sin(th), Math.cos(th)], th }; }
/** world point p → (dx, dy) on the card plane where it lines up with p from the camera */
function onCard(x, z, cam, p) { const F = frame(x, z, cam), n = [F.fw[0], 0, F.fw[1]], c = [cam.x, cam.y, cam.z], d = [p[0] - c[0], p[1] - c[1], p[2] - c[2]];
  const t = ((x - c[0]) * n[0] + (0 - c[1]) * n[1] + (z - c[2]) * n[2]) / (d[0] * n[0] + d[1] * n[1] + d[2] * n[2]);
  const q = [c[0] + d[0] * t, c[1] + d[1] * t, c[2] + d[2] * t]; return [(q[0] - x) * F.r[0] + (q[2] - z) * F.r[1], q[1]]; }
/** card point (dx, dy) → world point on the plane `off` metres in front of the card, on the camera ray through the card point */
function front(x, z, cam, dx, dy, off = 0.06) { const F = frame(x, z, cam), w = [x + F.r[0] * dx, dy, z + F.r[1] * dx], c = [cam.x, cam.y, cam.z], n = [F.fw[0], 0, F.fw[1]];
  const d = [w[0] - c[0], w[1] - c[1], w[2] - c[2]], t = ((x + n[0] * off - c[0]) * n[0] + (z + n[2] * off - c[2]) * n[2] - c[1] * 0) / (d[0] * n[0] + d[2] * n[2]);
  return [c[0] + d[0] * t, c[1] + d[1] * t, c[2] + d[2] * t]; }
/** mug held in front of a card: base at card (bx, by), tilted a (top toward the card's right), handle toward the card's left.
 * returns { pose (world), hand (card dx, dy at the handle) } */
function heldMug(x, z, cam, bx, by, a, r, h, off = 0.06) {
  const F = frame(x, z, cam), loc = (lx, ly) => [bx - (lx * Math.cos(a) - ly * Math.sin(a)), by + (lx * Math.sin(a) + ly * Math.cos(a))];
  const hp = loc(1.5 * r, 0.5 * h);
  return { pose: [...front(x, z, cam, bx, by, off), 0, F.th + Math.PI, a], hand: hp };
}
/** base position (card coords) that puts the mug's near rim (toward the card's right) on the mouth for tilt a */
function sipBase(m, a, r, h) { const lx = -r, ly = h; return [m.dx + 0.02 - (-(lx * Math.cos(a) - ly * Math.sin(a))), m.dy - 0.006 - (lx * Math.sin(a) + ly * Math.cos(a))]; }
/** world position of a mug's handle grip for pose [x, y, z, rx, ry, rz] (handle on local +x; rz ignored: only used upright) */
const handleW = (p, r, h) => [p[0] + Math.cos(p[4]) * 1.5 * r, p[1] + 0.5 * h, p[2] - Math.sin(p[4]) * 1.5 * r];
/** nutcracker jaw: chatters while the narration is on */
function jawAt(f) { const w = WORDS.find((q) => f >= q.s && f < q.e); return w ? 0.35 + 0.65 * Math.abs(Math.sin((f - w.s) * 0.9)) : 0; }
const restMug = [-0.13, 1.0];   // held mug at rest: base in front of the chest, left hand on the handle
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: s.set, actors: [], cInf: 0.8, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, faces: [],
    mug1: [...MUG1_HOME, 0, MUG_RY, 0], mug2: [...MUG2_HOME, 0, MUG_RY, 0], tiny: [...TINY_HOME, 0, MUG_RY, 0], mug2Full: f >= 786, nutEye: [0, -0.2], nutJaw: jawAt(f), nutTilt: 0, nutWob: 0 };
  const still = (p0, l0, fov = 46, creep = 0.0006) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p0.clone(), look: l0.clone(), fov }], f, creep);
  const WIDE = [V(0.66, 1.45, 1.75), V(0.66, 1.2, -2.4)];
  switch (s.id) {
    case 1: st.cam = camKeys([{ f: 0, pos: V(0.3, 1.5, 3.4), look: V(0.3, 1.2, -2.4), fov: 50 }, { f: 120, pos: WIDE[0], look: WIDE[1], fov: 50 }], f, 0); break;
    case 2: st.cam = still(V(1.05, 1.55, 0.17), V(1.05, 1.45, -2.3), 50, 0.0005); break;
    case 3: st.cam = still(V(1.05, 1.6, 0.39), V(1.05, 1.45, -2.27), 50, 0.0004); break;
    case 4: st.cam = still(V(0.35, 1.65, 0.1), V(0.95, 1.15, -2.4), 50, 0.0004); break;
    case 5: st.cam = still(V(0.1, 1.52, -1.45), V(0.08, 1.48, -2.8), 46, 0.0008); break;
    case 6: st.cam = still(V(1.555, 1.4, 0.52), V(1.555, 1.35, -2.27), 50, 0); break;
    case 7: st.cam = still(...WIDE, 50, 0.0006); break;
    case 8: st.cam = still(V(0.1, 1.45, 0.75), V(0.55, 1.3, -2.4), 50, 0.0003); break;
    case 9: st.cam = still(V(0.18, 1.52, -1.4), V(0.17, 1.5, -2.75), 46, 0.0008); break;
  }
  const cam = st.cam.pos;
  // ---- the nutcracker: rigid. Only eyes, a little head tilt and the jaw move ----
  const dart = (a, b, sp = 9) => (f >= a && f < b ? (Math.floor((f - a) / sp) % 2 ? -0.9 : 0.9) : null);
  if (s.id === 1) st.nutEye = f < 40 ? [0, 0] : [0.85, -0.45];
  if (s.id === 2 || s.id === 3 || s.id === 4) st.nutEye = [0.9, -0.5];
  if (s.id === 5) { const d = dart(471, 515, 8); st.nutEye = d !== null ? [d, -0.2] : f < 530 ? [0, 0] : [0.9, -0.4]; st.nutWob = f >= 478 && f < 512 ? 0.022 * Math.sin((f - 478) * 1.6) : 0; st.nutTilt = f >= 516 && f < 545 ? -0.06 * smooth((f - 516) / 6) : 0; }
  if (s.id === 6) st.nutEye = [0.9, -0.45];
  if (s.id === 7) st.nutEye = [0.9, -0.45];
  if (s.id === 8) st.nutEye = f < 868 ? [0.9, -0.3] : [1, -0.5];
  if (s.id === 9) { st.nutEye = f < 908 ? [1, -0.5] : [0, 0]; st.nutTilt = f >= 910 ? -0.05 * smooth((f - 910) / 8) : 0; }
  // ---- Rosie ----
  let x = RX, z = RZ, walking = false, ph = 0;
  if (s.id >= 8) { const X0 = 1.0, k = clamp01((f - 840) / 20); x = lerp(X0, R2[0], smooth(k)); z = lerp(RZ, R2[1], smooth(k)); walking = f >= 840 && f < 860; ph = (f - 840) / 13; }
  const op = { mode: walking ? 'stroll' : 'stand', phase: ph, seed: 7, blink: blinkAt(f, 4), expr: 'smile', look: 0.15, facing: 0.1, hands: [handAt(-0.22, 0.88), handAt(0.22, 0.88)] };
  let lH = [-0.22, 0.88], rH = [0.22, 0.88];
  const m = () => mouthAt(ROSIE, op);
  if (s.id <= 3) {
    // mug one in her left hand (sips computed at the mouth in shot 3)
    let k = 0; if (s.id === 3) { k = biteK(f, SIPS1, 7, 12, 8); op.headTilt = -4 * k; }
    const pr = s.id === 3 ? smooth((f - 352) / 10) * (1 - smooth((f - 408) / 10)) : 0, rest = [lerp(restMug[0], -0.4, pr), lerp(restMug[1], 1.17, pr)];
    const a = 0.95 * k, mm = m(), sb = sipBase(mm, a, MR, MH), b = [lerp(rest[0], sb[0], k), lerp(rest[1], sb[1], k)];
    const H = heldMug(x, z, cam, b[0], b[1], a, MR, MH); st.mug1 = H.pose; lH = H.hand;
    if (s.id === 3) { op.overHead = true; if (k > 0.6) op.expr = 'whistle'; else if (f > SIPS1[0] + 20) op.expr = f > 380 ? 'nervous' : 'relief'; if (pr > 0.3) { op.look = -0.4; op.facing = -0.2; } }
    if (s.id === 2) { op.expr = f > 200 ? 'grin' : 'smile'; op.look = 0.25; op.facing = 0.15; rH = [0.24, 0.9 + 0.03 * Math.sin(f * 0.08)]; }
    if (s.id === 1) { op.look = 0.1; }
  }
  if (s.id === 4) {
    // sets mug one down on the counter (421..433), lets go, reaches across to the cocoa tin (438..452)
    const dn = smooth((f - 421) / 12);
    const held = heldMug(x, z, cam, restMug[0], restMug[1], 0, MR, MH);
    st.mug1 = f < 433 ? [...lerp3(held.pose, MUG1_HOME, dn), 0, lerp(held.pose[4], MUG_RY, dn), 0] : [...MUG1_HOME, 0, MUG_RY, 0];
    const onMug = onCard(x, z, cam, handleW(st.mug1, MR, MH));
    const tinSide = onCard(x, z, cam, [TIN_POS[0] + 0.07, TIN_POS[1] + 0.1, TIN_POS[2] + 0.02]);
    const go = smooth((f - 438) / 14);
    lH = f < 433 ? onMug : [lerp(onMug[0], tinSide[0], go), lerp(onMug[1], tinSide[1], go) + 0.06 * Math.sin(Math.PI * go)];
    op.expr = f > 440 ? 'grin' : 'smile'; op.look = -0.35; op.facing = -0.2;
  }
  if (s.id === 6) {
    // hand leaves the tin, phone comes up in the right hand
    const tinSide = onCard(x, z, cam, [TIN_POS[0] + 0.07, TIN_POS[1] + 0.1, TIN_POS[2] + 0.02]);
    const back = smooth((f - 560) / 10); lH = [lerp(tinSide[0], -0.22, back), lerp(tinSide[1], 0.88, back)];
    // phone comes out of her pajama-pants pocket: hand down to the pocket (562..568), phone in hand from 569, raised by 578;
    // at the end it goes back down into the pocket (776..783), leaves the hand there at 784
    const POCKET = [0.17, 0.78], HOLD = [0.13, 1.12];
    const dn = smooth((f - 562) / 6), up = smooth((f - 569) / 9), stow = smooth((f - 776) / 7);
    rH = f < 569 ? [lerp(0.22, POCKET[0], dn), lerp(0.88, POCKET[1], dn)] : f < 776 ? [lerp(POCKET[0], HOLD[0], up), lerp(POCKET[1], HOLD[1], up)] : [lerp(HOLD[0], POCKET[0], stow), lerp(HOLD[1], POCKET[1], stow)];
    if (f >= 569 && f < 784) op.prop = 'phone';
    op.expr = f < 566 ? 'shock' : f > 700 ? 'grin' : 'neutral'; op.look = f < 566 ? 0.2 : -0.05; op.facing = 0.0;
    if (f < 566) st.kick = jolt(f, 559, 6);
    op.headTilt = 2.2 * Math.sin(f * 0.11); if (f >= 580 && f < 774) rH = [rH[0], rH[1] + 0.012 * Math.sin(f * 0.17)];   // idle sway + phone bob: never static on the locked camera
  }
  if (s.id === 7) {
    // mug two (full, reduced-calorie cocoa) in her left hand: one approving sip
    const k = biteK(f, [SIP2], 7, 12, 8); op.headTilt = -4 * k;
    const a = 0.95 * k, mm = m(), sb = sipBase(mm, a, MR, MH), b = [lerp(restMug[0], sb[0], k), lerp(restMug[1], sb[1], k)];
    const H = heldMug(x, z, cam, b[0], b[1], a, MR, MH); st.mug2 = H.pose; lH = H.hand;
    op.overHead = true; op.expr = k > 0.6 ? 'whistle' : f > SIP2 + 20 ? 'grin' : 'smile'; op.look = 0.15;
  }
  if (s.id >= 8) {
    // carries the tiny mug over, sets it on the mantel beside him (hand stays on it until it rests), steps back her hand
    const held = heldMug(x, z, cam, -0.36, 1.0, 0, TR, TH);
    const reach = smooth((f - 866) / 16), F = frame(x, z, cam);
    const target = [...TINY_ON, 0, F.th + Math.PI, 0];
    const p = f < 866 ? held.pose : f < 884 ? [...lerp3(held.pose, TINY_ON, reach), 0, F.th + Math.PI, 0] : target;
    st.tiny = p;
    const onT = onCard(x, z, cam, handleW(p, TR, TH));
    const away = smooth((f - 888) / 12);
    lH = f < 888 ? onT : [lerp(onT[0], -0.22, away), lerp(onT[1], 0.88, away)];
    op.expr = f > 890 ? 'grin' : 'smile'; op.look = f < 900 ? -0.4 : -0.2; op.facing = f < 900 ? -0.3 : -0.15;
  }
  if (s.id === 5) { /* Rosie is off to the right of this tight shot (on the far side of the counter) */ }
  op.hands = [handAt(...lH), handAt(...rH)];
  if (s.id !== 5 && s.id !== 9) {
    st.actors.push({ id: 'rosie', o: ROSIE, view: 'front', x, y: 0, z, blob: 0.4, op });
    const mm = mouthAt(ROSIE, op), F = frame(x, z, cam), hx = x + F.r[0] * mm.dx, hz = z + F.r[1] * mm.dx;
    st.faces.push({ name: 'rosie face', pts: [[hx - F.r[0] * 0.28, mm.dy - 0.12, hz - F.r[1] * 0.28], [hx + F.r[0] * 0.28, mm.dy + 0.46, hz + F.r[1] * 0.28]] });
  }
  st.focus = cam.distanceTo(s.id === 5 || s.id === 9 ? V(NUT[0], 1.45, NUT[2]) : V(x, 1.4, z));
  return st;
}
