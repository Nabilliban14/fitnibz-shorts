// Pickleball Milk (Jan 2, bulking, Type B) — shot plan (30 fps, voice 31.63 s → N = 949). See PLAN.md.
// 1 golden-hour singles rally, Arjun (near) vs Doris (far) · 2 bench: he sips a kids' chocolate milk box, numbers card ·
// 3 closer: the tiny straw; "recovery" (flex) · 4 phone: search "chocolate milk" → Goal Presets → Bulking → Sort by Protein →
// Core Power Elite Chocolate → Meets every filter · 5 bench: same chocolate, the big bottle, 5× PROTEIN · 6 back on court:
// Doris (71) hits a winner past him; he swings late; "DORIS, 71".
import { smooth, V, camKeys, handAt, lerp, clamp01, biteK, biteHand, mouthAt, jolt } from './kit.js';
import { BENCH } from './world.js';
export const TOTAL = 949;
export const ARJUN = { jacket: '#d63a3a', collar: '#ffffff', pants: '#2f3f6b', boots: '#ffffff', hat: 'hair', style: 'spiky', hair: '#1b1b22', skin: '#b9805a',
  build: 'lanky', bare: true, sleeve: true };
export const DORIS = { jacket: '#c39be0', collar: '#ffffff', pants: '#f4f1ea', boots: '#ffffff', hat: 'cap', cap: '#7b4bb3', hair: '#f4f1ea', style: 'curly', skin: '#f1c9a5',
  bare: true, sleeve: true, glasses: true };
export const SHOTS = [
  { id: 1, a: 0, b: 140 }, { id: 2, a: 141, b: 313 }, { id: 3, a: 314, b: 420 }, { id: 4, a: 421, b: 739 },
  { id: 5, a: 740, b: 837 }, { id: 6, a: 838, b: 897 }, { id: 7, a: 898, b: 948 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const BZ = BENCH.z + 0.02, AX = 0;
// sips: straw tip / bottle rim computed onto the mouth (kit.js biteHand + BITE.mbox / BITE.cpe); long holds for a drink
export const SIP2 = [178, 258], SIP3 = [322], SIP5 = [756, 800];
const sipK = (f, s, hold) => biteK(f, s, 6, hold, 7);
// rally: contacts alternate near/far; each hitter winds up, swings through the contact frame, follows through (wrong-group-chat pattern)
const KEYS = [[-16, 0.32, 0.98, 0], [-6, 0.46, 1.06, 1.0], [0, 0.36, 1.12, -0.35], [5, 0.44, 1.34, -0.9], [18, 0.32, 0.98, 0]]; // review Jan 2: paddle stays beside the face
const poseAt = (u) => { if (u <= KEYS[0][0] || u >= KEYS[KEYS.length - 1][0]) return KEYS[0].slice(1);
  for (let i = 0; i < KEYS.length - 1; i++) if (u >= KEYS[i][0] && u <= KEYS[i + 1][0]) { const k = smooth((u - KEYS[i][0]) / (KEYS[i + 1][0] - KEYS[i][0])); return [1, 2, 3].map((j) => KEYS[i][j] + (KEYS[i + 1][j] - KEYS[i][j]) * k); } };
const head = (x, z, q) => [x + q[0] - 0.2 * Math.sin(q[2]), q[1] - 0.02 + 0.2 * Math.cos(q[2]), z + 0.06];
export const PA = { x: 0.35, z: 0.3 }, PD = { x: -0.45, z: -6.2 };
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'court', actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, paddles: [], ball: null, sipPt: null, held: null };
  const still = (p0, l0, fov = 46, p1 = p0, l1 = l0) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p1, look: l1, fov }], f, 0);
  const stand = (id, o, x, z, op) => st.actors.push({ id, o, view: 'front', x, y: 0, z, blob: 0.45, op: { mode: 'stand', seed: id.length * 6 + 1, ...op } });
  const sit = (op) => st.actors.push({ id: 'arjun', o: ARJUN, view: 'front', x: AX, y: 0, z: BZ, blob: 0.35, op: { mode: 'sit', seat: BENCH.seat, seed: 31, ...op } });
  const lapL = handAt(-0.13, 0.67); // on the thigh (review Jan 2)
  // hitters: [id, o, x, z, facing]; contacts [{f, who}] (who = 0 Arjun, 1 Doris)
  const P2 = [['arjun', ARJUN, PA.x, PA.z, 0.15], ['doris', DORIS, PD.x, PD.z, -0.15]];
  const players = (contacts, exprOf = () => null, lateMiss = null, dropAfter = 1e9) => {
    P2.forEach(([id, o, x, z, look], i) => {
      let u = 1e9; for (const c of contacts) if (c.who === i) { const d = f - c.f; if (Math.abs(d) < Math.abs(u)) u = d; }
      if (lateMiss && i === 0) { const d = f - lateMiss; if (Math.abs(d) < Math.abs(u)) u = d; }
      const q = i === 0 && f >= dropAfter ? [0.4, 0.78, 0.5] : poseAt(u), ex = exprOf(i) ?? (Math.abs(u) < 8 ? 'stern' : 'grin');
      stand(id, o, x, z, { expr: ex, facing: look, look: look * 1.2, hands: [handAt(-0.2, 0.92), handAt(q[0], q[1])], seed: 50 + i, overHead: true });
      st.paddles.push([x + q[0], q[1] - 0.02, z + 0.06, q[2]]);
    });
  };
  const hitPt = (i) => { const [, , x, z] = P2[i]; return head(x, z, KEYS[2].slice(1)); };
  const flight = (c0, c1) => { const tt = (f - c0.f) / (c1.f - c0.f), p0 = hitPt(c0.who), p1 = hitPt(c1.who);
    return [lerp(p0[0], p1[0], tt), lerp(p0[1], p1[1], tt) + 1.15 * 4 * tt * (1 - tt), lerp(p0[2], p1[2], tt) + 0.02]; };
  // bench sipping: prop in hands[1], hand computed so the straw tip / bottle rim meets the mouth
  const sipping = (prop, sips, hold, extra = {}) => {
    const k = sipK(f, sips, hold), tilt = prop === 'cpe' ? -1.0 * k : 0;
    const op = { mode: 'sit', seat: BENCH.seat, seed: 31, prop, propAng: tilt, overHead: true };
    const rest = prop === 'cpe' ? [0.2, 0.66] : [0.18, 0.7];
    const hR = biteHand(ARJUN, op, k, rest, prop, tilt);
    const m = mouthAt(ARJUN, op); st.sipPt = [AX + m.dx, m.dy, BZ + 0.05];
    const hm = [(hR[0] - 300) * 0.00216, (975 - hR[1]) * 0.00216]; st.held = [AX + hm[0], hm[1] + 0.06, BZ + 0.05];
    sit({ ...op, expr: k > 0.6 ? 'whistle' : 'smile', look: k > 0.3 ? 0 : 0.1, hands: [lapL, hR], ...extra });
    return k;
  };
  const benchPaddle = () => st.paddles.push([AX - 0.62, BENCH.seat + 0.015, BZ - 0.06, 0.15, -Math.PI / 2]); // lying flat on the seat
  switch (s.id) {
    case 1: { // Arjun is bulking, and he plays pickleball for three hours every Saturday.
      st.cam = still(V(0.35, 1.95, 4.15), V(-0.05, 0.95, -3), 60, V(0.3, 1.9, 3.75), V(-0.05, 0.95, -3));
      const C = []; for (let k = -1; k < 6; k++) C.push({ f: 10 + k * 40, who: ((k % 2) + 2) % 2 });
      players(C);
      const c0 = C.filter((c) => c.f <= f).pop(), c1 = C.find((c) => c.f > f); st.ball = flight(c0, c1);
      st.focus = 7; st.cInf = 1; break;
    }
    case 2: { // After, he drinks a kids' chocolate milk box. A hundred fifty calories, eight grams of protein.
      st.cam = still(V(0.25, 1.32, 10.7), V(0.05, 1.0, 5.6), 40, V(0.22, 1.31, 10.45), V(0.05, 1.0, 5.6));
      sipping('mbox', SIP2, 16); benchPaddle();
      st.focus = st.cam.pos.distanceTo(V(AX, 0.95, BZ)); st.cInf = 3; break;
    }
    case 3: { // Through the tiny straw. He calls it recovery. (long sip, then the flex)
      st.cam = still(V(0.1, 1.25, 8.75), V(0.0, 1.08, 5.6), 44, V(0.1, 1.24, 8.55), V(0.0, 1.08, 5.6));
      const flex = f >= 372 ? smooth((f - 372) / 8) : 0, up = handAt(-0.42, 1.2);
      sipping('mbox', SIP3, 26, flex > 0 ? { hands: [[lerp(lapL[0], up[0], flex), lerp(lapL[1], up[1], flex)], handAt(0.18, 0.7)],
        expr: f >= 380 ? 'grin' : 'relief', look: 0.05 } : {});
      st.flex = flex; benchPaddle();
      st.focus = st.cam.pos.distanceTo(V(AX, 0.95, BZ)); st.cInf = 4; break;
    }
    case 4: { // phone
      st.cam = still(V(-0.55, 1.35, 10.6), V(-0.6, 1.0, 5.6), 44, V(-0.55, 1.34, 10.45), V(-0.6, 1.0, 5.6));
      sit({ prop: 'phone', expr: f > 650 ? 'grin' : 'smile', look: -0.15, facing: -0.1, hands: [lapL, handAt(0.16, 0.78)], overHead: true }); benchPaddle();
      st.focus = st.cam.pos.distanceTo(V(AX, 0.95, BZ)); st.cInf = 3 + 8 * smooth((f - 432) / 14) * (1 - smooth((f - 726) / 10)); break;
    }
    case 5: { // Still chocolate. Five times the protein.
      st.cam = still(V(0.25, 1.32, 10.7), V(0.05, 1.0, 5.6), 40, V(0.22, 1.31, 10.45), V(0.05, 1.0, 5.6));
      sipping('cpe', SIP5, 10, f > 786 && sipK(f, SIP5, 10) < 0.3 ? { expr: 'grin' } : {}); benchPaddle();
      st.focus = st.cam.pos.distanceTo(V(AX, 0.95, BZ)); st.cInf = 3; break;
    }
    case 6: case 7: { // He still loses to Doris. Doris is seventy-one. (she wins the point; his swing comes late)
      st.cam = still(V(0.02, 1.65, 4.1), V(-0.02, 1.0, -3), 50, V(0.04, 1.63, 3.85), V(-0.02, 1.0, -3));
      const C = [{ f: 806, who: 1 }, { f: 842, who: 0 }, { f: 862, who: 1 }];
      const miss = 881, done = f > 874;
      players(C, (i) => (i === 1 ? (f > 868 ? 'grin' : null) : done ? (f > 888 ? 'dazed' : 'shock') : null), miss, 884);
      if (f < 862) { const c0 = C.filter((c) => c.f <= f).pop(), c1 = C.find((c) => c.f > f); st.ball = flight(c0, c1); }
      else { // winner: low and fast past his backhand side, bounces, rolls off toward the camera side of the court
        const p0 = hitPt(1), pB = [PA.x - 0.7, 0.05, PA.z + 0.6], pE = [PA.x - 2.6, 0.05, PA.z + 2.5];
        if (f <= 876) { const t = (f - 862) / 14; st.ball = [lerp(p0[0], pB[0], t), lerp(p0[1], pB[1], t) + 0.35 * 4 * t * (1 - t), lerp(p0[2], pB[2], t)]; }
        else if (f <= 892) { const t = (f - 876) / 16; st.ball = [lerp(pB[0], pE[0], t), 0.05 + 0.35 * 4 * t * (1 - t), lerp(pB[2], pE[2], t)]; }
        else st.ball = null;
      }
      if (s.id === 7) { st.actors = st.actors.filter((a) => a.id !== 'doris' ? false : true); st.paddles = [st.paddles[1]];
        const d = st.actors[0], up = smooth((f - 898) / 8), hp = [0.26 + 0.04 * up, 1.0 + 0.45 * up];
        d.op.hands = [handAt(-0.2, 0.92), handAt(hp[0], hp[1])]; d.op.expr = 'grin'; st.paddles[0] = [PD.x + hp[0], hp[1] - 0.02, PD.z + 0.06, 0.3 * (1 - up)];
        st.cam = still(V(PD.x + 0.15, 1.45, -2.35), V(PD.x, 1.05, PD.z), 44, V(PD.x + 0.15, 1.44, -2.55), V(PD.x, 1.05, PD.z));
        st.focus = st.cam.pos.distanceTo(V(PD.x, 1.2, PD.z)); st.cInf = 3; st.ball = null; break; }
      st.focus = 7; st.cInf = 1; break;
    }
  }
  return st;
}
