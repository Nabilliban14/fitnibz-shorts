// Engine One to the Stomach Gate — shot plan (30 fps). Acid reflux · emergency-dispatch fire crew inside the chest.
// Gabe (new: 30s, round face, short curly hair, green flannel shirt with a chest pocket, grey sweatpants) reclined in his game room at
// 11 PM eating hot chili chips → inside his chest the tiny crew of ENGINE 1 (red helmets, tan coats with reflective stripes; the chief:
// white helmet + moustache) hoses flames rising past the STOMACH GATE, again and again → Gabe's Fitnibz: Filters → Health → Acid Reflux
// → Snyder's Pretzel Rounds (120 cal · 3g protein · no spice) → "A good fit for you" → he sits up, the station goes quiet (ALL CLEAR)
// → the tiny chief climbs out of Gabe's shirt pocket for one pretzel round, as big to him as a tire, and rolls it.
import * as THREE from 'three';
import { smooth, V, camKeys, blinkAt, handAt, lerp, clamp01, biteK, chewing, biteHand, EAT_ANG, BITE } from './kit.js';
import { CH, TB, GATE, ENG, PR_R } from './world.js';
import { cardToWorld, worldToCard } from './cardmath.js';
import { pocketAnchor, mouthAnchor } from './lib/toon.js';
export const TOTAL = 1040;
export const GABE = { jacket: '#3f8a4f', plaid: '#2a5e36', pocket: '#3a7f49', pants: '#8d929c', boots: '#f4f1ea', hat: 'hair', hair: '#2b1a12', skin: '#e2b08a', collar: '#3a7f49', build: 'stout', stubble: '#5a3a2a' };
const COAT = { jacket: '#c9a86a', stripes: '#ffd84a', pants: '#3b3f52', boots: '#1d1b22', hat: 'firehelm', collar: '#c9a86a' };
export const CREW1 = { ...COAT, hatCol: '#d63a3a', skin: '#c98f6a' };
export const CREW2 = { ...COAT, hatCol: '#d63a3a', skin: '#f1c9a5' };
export const CHIEF = { ...COAT, hatCol: '#f4f1ea', shield: '#d63a3a', skin: '#e8b48f', moustache: '#6b5a4a', build: 'stout' };
export const SHOTS = [
  { id: 1, a: 0, b: 87 }, { id: 2, a: 88, b: 141 }, { id: 3, a: 142, b: 228 }, { id: 4, a: 229, b: 371 }, { id: 5, a: 372, b: 499 },
  { id: 6, a: 500, b: 748 }, { id: 7, a: 749, b: 781 }, { id: 8, a: 782, b: 836 }, { id: 9, a: 837, b: 959 }, { id: 10, a: 960, b: 1039 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
const CX = 100;                                   // chest set offset
export const GX = 0, GZ = CH.zf + 0.02;           // Gabe's card: just in front of the recliner seat's front edge
export const BITES = [10, 46, 98, 124, 200];
const SU = 0.00216;
export const ROLL = 0.55;
const toM = (c) => [(c[0] - 300) * SU, (975 - c[1]) * SU];       // canvas → handAt metres
const mixC = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
/** recline angle (rad) of Gabe + his recliner over time */
export function reclineAt(f) {
  if (f < 142) return 0.45;
  if (f < 171) return lerp(0.45, 0.78, smooth((f - 144) / 7));                       // "Recliner." — clunk back
  if (f < 749) return lerp(0.78, 1.0, smooth((f - 172) / 26));                       // "Lying almost flat."
  return lerp(1.0, 0, smooth((f - 752) / 12));                                       // "He sits up."
}
const footAt = (f) => (f < 142 ? 0 : f < 749 ? smooth((f - 145) / 7) : 1 - smooth((f - 752) / 10));
export const PRETZ_SET = 942;                     // pretzel set down on the side table (standing on its edge)
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'room', actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, room: {}, chest: null };
  const fin = (k = 0.45) => (s.a === 0 ? 0 : f < s.a + 5 ? k * (1 - (f - s.a) / 5) : 0);
  const still = (p0, p1, l0, l1, fov0, fov1 = fov0) => camKeys([{ f: s.a, pos: p0, look: l0, fov: fov0 }, { f: s.b, pos: p1, look: l1, fov: fov1 }], f, 0);
  const rec = reclineAt(f), sole = 0.47 * (1 - Math.cos(rec));
  st.room = { back: rec + 0.06, foot: footAt(f), soleY: sole, chips: f >= 749 ? 'aside' : 'table', pretzBag: f >= 749, phone: f < 512 };
  const gabeA = (op, extra = {}) => ({ id: 'gabe', o: GABE, view: 'front', x: GX, y: 0, z: GZ, recline: rec, rz: ROLL * rec, pivot: CH.seat, blob: 0, ...extra,
    op: { mode: 'sit', seat: CH.seat, seed: 5, blink: blinkAt(f, 4), facing: 0, look: 0, expr: 'smile', legSkew: 44 * Math.tan(ROLL * rec), ...op } });
  const bagTop = V(TB.x0 + 0.12, TB.top + 0.2, TB.z0 + 0.15);
  /** chip eating: the right hand dips into the bag on the side table, the chip's bite point lands on the mouth */
  const eat = (op = {}) => {
    const cam = st.cam, k = biteK(f, BITES, 6, 4, 6), base = gabeA({}), restC = worldToCard(base, cam.pos, bagTop), rest = toM(restC);
    const eop = { mode: 'sit', seat: CH.seat, seed: 5, prop: 'chip1', propAng: EAT_ANG };
    st.actors.push(gabeA({ prop: k > 0.02 ? 'chip1' : null, propAng: EAT_ANG, overHead: true, expr: k > 0.6 ? 'shock' : chewing(f, BITES) ? 'grin' : 'smile', look: k > 0.3 ? 0 : 0.35,
      hands: [handAt(-0.16, 0.62), biteHand(GABE, eop, k, rest, 'chip1', EAT_ANG)], ...op }));
  };
  switch (s.id) {
    case 1: // Gabe has acid reflux, and it's eleven P.M. (wide game room, reclined, munching)
      st.cam = still(V(1.1, 1.65, 1.85), V(1.07, 1.63, 1.72), V(0.06, 0.82, -1.4), V(0.06, 0.82, -1.4), 46);
      eat(); st.focus = st.cam.pos.distanceTo(V(0, 0.9, -1.4)); st.cInf = 1.0; break;
    case 2: // Hot chili chips. (closer on Gabe + the bag)
      st.cam = still(V(0.42, 1.5, 1.75), V(0.4, 1.49, 1.65), V(0.04, 0.85, -1.4), V(0.04, 0.85, -1.4), 45);
      eat(); st.focus = st.cam.pos.distanceTo(V(0.3, 0.8, -1.3)); st.cInf = 1.4; st.flash = fin(); break;
    case 3: // Recliner. Lying almost flat.
      st.cam = still(V(1.0, 1.7, 2.1), V(1.0, 1.7, 2.0), V(-0.08, 0.8, -1.45), V(-0.08, 0.8, -1.45), 46);
      st.kick = f >= 145 && f < 152 ? f - 145 : 0;
      eat();
      if (f > 150 && f < 168) st.actors[0].op.expr = 'shock';
      st.focus = st.cam.pos.distanceTo(V(0, 0.8, -1.5)); st.cInf = 1.0; st.flash = fin(); break;
    case 4: { // Inside his chest: "Engine One, we've got a fire rising past the stomach gate!"
      st.set = 'chest';
      st.cam = still(V(CX - 0.3, 1.5, 3.7), V(CX - 0.3, 1.48, 3.5), V(CX - 0.3, 1.05, -3.0), V(CX - 0.3, 1.05, -3.0), 50);
      const up = smooth((f - 300) / 40);
      st.chest = { flame: 0.25 + 0.85 * up, alert: true, beacon: true, noz: null };
      crew(st, f, 'alarm'); st.tint = f >= 269 ? 0.18 * (Math.floor(f / 8) % 2) : 0;
      st.focus = st.cam.pos.distanceTo(V(CX, 1.0, -2.5)); st.cInf = 0.8; st.flash = f < 236 ? 0.9 * (1 - (f - 229) / 7) : 0; break;
    }
    case 5: { // The tiny crew hoses it down. Again. And again.
      st.set = 'chest';
      st.cam = still(V(CX - 0.3, 1.5, 3.5), V(CX - 0.3, 1.48, 3.35), V(CX - 0.3, 1.05, -3.0), V(CX - 0.3, 1.05, -3.0), 50);
      // three spray cycles: 372–430 (douse), 436 flames back → 440–460 spray, 463 back → 468–495 spray
      const cyc = [[378, 428, 436], [440, 458, 463], [468, 492, 999]];
      let flame = 1.1, spray = 0, sprayF = 378;
      for (const [a, b, back] of cyc) { if (f >= a) { sprayF = a; spray = smooth((f - a) / 4) * (1 - smooth((f - b) / 5)); flame = lerp(1.1, 0.12, smooth((f - a - 6) / (b - a - 4))); }
        if (f >= back) { flame = lerp(0.12, 1.1, smooth((f - back) / 5)); spray = 0; } }
      st.chest = { flame, alert: true, beacon: true, spray, sprayF, puff: clamp01(1 - flame) * 0.8 };
      crew(st, f, f >= 463 ? 'tired' : 'hose');
      st.focus = st.cam.pos.distanceTo(V(CX, 1.0, -2.5)); st.cInf = 0.8; st.flash = fin(); break;
    }
    case 6: { // So Gabe opens Fitnibz: Health, Acid Reflux. Snyder's Pretzel Rounds… (reclined; phone overlay on the right)
      st.cam = f < 522 ? camKeys([{ f: 500, pos: V(0.5, 1.6, 1.8), look: V(0.05, 0.82, -1.45), fov: 51 }, { f: 521, pos: V(0.5, 1.6, 1.8), look: V(0.05, 0.82, -1.45), fov: 51 }], f, 0)
        : camKeys([{ f: 522, pos: V(-0.18, 1.45, 0.9), look: V(-0.18, 1.08, -1.25), fov: 46 }, { f: 748, pos: V(-0.18, 1.44, 0.84), look: V(-0.18, 1.08, -1.25), fov: 46 }], f, 0);
      const base = gabeA({}), ph = toM(worldToCard(base, st.cam.pos, V(TB.x0 + 0.14, TB.top + 0.01, TB.z1 - 0.07)));
      const reach = smooth((f - 500) / 8) * (1 - smooth((f - 508) / 10));            // hand to the phone on the table, then up
      const held = f >= 512, hold = [0.24, 0.78];
      let h1 = held ? mixC(ph, hold, smooth((f - 512) / 8)) : mixC([0.16, 0.62], ph, smooth((f - 500) / 9));
            st.actors.push(gabeA({ prop: held ? 'phone' : null, expr: f > 700 ? 'grin' : f > 600 ? 'smile' : 'neutral', look: 0.25, facing: 0.1,
        hands: [handAt(-0.16, 0.62), handAt(...h1)] }));
      st.room.phone = f < 512;
      void reach;
      st.focus = st.cam.pos.distanceTo(V(0, 0.9, -1.5)); st.cInf = 1.0 + 2.5 * smooth((f - 522) / 10) * (1 - smooth((f - 730) / 10)); st.flash = fin(); break;
    }
    case 7: // He sits up. (recliner returns upright; pretzel bag on the side table, chip bag pushed aside)
      st.cam = still(V(0.3, 1.65, 2.3), V(0.3, 1.64, 2.2), V(0.1, 0.9, -1.4), V(0.2, 0.9, -1.4), 46);
      st.actors.push(gabeA({ expr: f > 762 ? 'grin' : 'shock', look: 0.1, hands: [handAt(-0.2, 0.7), handAt(0.2, 0.7)] }));
      st.room.phone = true;
      st.focus = st.cam.pos.distanceTo(V(0, 0.9, -1.3)); st.cInf = 1.0; st.flash = fin(); break;
    case 8: { // The station goes quiet. (crew sitting on the engine's running board; ALL CLEAR)
      st.set = 'chest';
      st.cam = still(V(CX - 0.62, 0.9, 2.6), V(CX - 0.62, 0.89, 2.52), V(CX - 0.6, 0.72, -2.0), V(CX - 0.6, 0.72, -2.0), 54);
      st.chest = { flame: 0, clear: true, beacon: false, puff: 0 };
      crew(st, f, 'rest');
      st.focus = st.cam.pos.distanceTo(V(CX - 0.5, 0.6, -1.3)); st.cInf = 0.8; st.flash = fin(); break;
    }
    case 10: { // To him, it's the size of a tire. (table-level insert: the chief rolls the pretzel along the side table)
      const cam = still(V(0.8, 0.71, -0.62), V(0.79, 0.71, -0.66), V(0.6, 0.7, -1.27), V(0.6, 0.7, -1.27), 40); st.cam = cam;
      st.room.phone = true; chiefScene(st, f, cam, gabeA);
      st.focus = cam.pos.distanceTo(V(0.62, 0.68, -1.25)); st.cInf = 2.2; st.flash = fin(0.3); break;
    }
    case 9: { // Then the tiny chief climbs out of his shirt pocket for one pretzel. To him, it's the size of a tire.
      const cam = still(V(0.2, 1.0, 1.6), V(0.2, 0.99, 1.5), V(0.2, 0.92, -1.2), V(0.2, 0.92, -1.2), 38); st.cam = cam;
      st.room.phone = true;
      chiefScene(st, f, cam, gabeA);
      st.focus = cam.pos.distanceTo(V(0.3, 0.8, -1.25)); st.cInf = 0.6; st.flash = fin(); break;
    }
  }
  // footrest top under the soles (actual world height of the feet after tilt + roll)
  const gb = st.actors.find((a) => a.id === 'gabe');
  if (gb && st.set === 'room') { const u = mouthAnchor(GABE, gb.op).u, ys = [-1, 1].map((sd) => cardToWorld(gb, st.cam.pos, 300 + sd * 44 * u, 975 - 8 * u + sd * (gb.op.legSkew || 0) * u).y);
    st.room.soleY = Math.min(...ys) - 0.025;
    const fm = [-1, 1].map((sd) => cardToWorld(gb, st.cam.pos, 300 + sd * 44 * u, 975 - 8 * u)); st.room.footW = fm[0].clone().add(fm[1]).multiplyScalar(0.5); }
  return st;
}

// ---------------- inside the chest: crew ----------------
const CS = 0.55;  // crew card scale (their own world)
function crew(st, f, mode) {
  const cam = st.cam;
  const put = (id, o, x, z, op, extra = {}) => st.actors.push({ id, o, view: 'front', x: CX + x, y: 0, z, scale: CS, blob: 0.35, ...extra,
    op: { mode: 'stand', seed: id.length * 3 + 1, blink: blinkAt(f, id.length + 2), facing: 0, look: 0, expr: 'stern', ...op } });
  if (mode === 'rest') { // sitting on the running board (top 0.16 → seat 0.16 / CS), chief in the middle
    const seat = 0.19 / CS, z = ENG.position.z + 0.45;
    put('crew1', CREW1, ENG.position.x - 0.5, z, { mode: 'sit', seat, expr: 'relief', hands: [handAt(-0.15, 0.55), handAt(0.15, 0.55)] }, { blob: 0 });
    put('chief', CHIEF, ENG.position.x - 0.22, z + 0.01, { mode: 'sit', seat, expr: f > 808 ? 'smile' : 'relief', hands: [handAt(-0.15, 0.55), handAt(0.15, 0.55)] }, { blob: 0 });
    put('crew2', CREW2, ENG.position.x + 0.06, z, { mode: 'sit', seat, expr: 'relief', headTilt: 6, hands: [handAt(-0.15, 0.55), handAt(0.15, 0.55)] }, { blob: 0 });
    return;
  }
  // standing crew: chief points (alarm), crew1 holds the nozzle, crew2 behind on the hose
  const x1 = 0.22, z1 = -1.0, x2 = -0.08, z2 = -1.3;
  const tired = mode === 'tired', hose = mode !== 'alarm';
  const sag = tired ? 0.03 * Math.sin(f * 0.25) : 0;
  const a1 = { id: 'crew1', o: CREW1, x: CX + x1, y: 0, z: z1, scale: CS };
  const hN = [handAt(-0.02, 0.98 + sag), handAt(0.14, 1.0 + sag)];
  if (hose) {
    put('crew1', CREW1, x1, z1, { expr: tired ? 'dazed' : 'stern', facing: -0.6, look: -0.8, hands: hN });
    put('crew2', CREW2, x2, z2, { expr: tired ? 'dazed' : 'stern', facing: -0.4, look: -0.6, hands: [handAt(-0.1, 0.9 + sag), handAt(0.12, 0.9 + sag)] });
    // nozzle: in crew1's hands (world point of the hand midpoint), aimed at the flames
    const hw = cardToWorld(a1, cam.pos, (hN[0][0] + hN[1][0]) / 2, (hN[0][1] + hN[1][1]) / 2);
    const tgt = new THREE.Vector3(CX, GATE.y - 0.1, GATE.z + 0.45), d = tgt.clone().sub(hw).normalize(); d.y += 0.25; d.normalize();
    st.chest.noz = { p: [hw.x - CX, hw.y, hw.z + 0.03], dir: [d.x, d.y, d.z] };
  } else {
    // alarm: crew jump up, grab gear
    const hop = Math.max(0, Math.sin((f - 269) * 0.35)) * (f > 269 && f < 300 ? 0.05 : 0);
    put('crew1', CREW1, x1, z1, { expr: f > 272 ? 'shock' : 'neutral', look: -0.3, hands: [handAt(-0.2, 0.85), handAt(0.2, 0.85)] }, { y: hop });
    put('crew2', CREW2, x2, z2, { expr: f > 274 ? 'shock' : 'neutral', look: -0.2, hands: [handAt(-0.2, 0.85), handAt(0.2, 0.85)] }, { y: hop * 0.8 });
  }
  const chiefPoint = !tired;
  put('chief', CHIEF, 0.42, -0.8, { expr: tired ? 'dazed' : 'stern', facing: -0.3, look: -0.5,
    hands: chiefPoint ? [handAt(-0.32, 1.32), handAt(0.2, 0.86)] : [handAt(-0.2, 0.86), handAt(0.2, 0.86)] });
}

// ---------------- the chief and the pretzel ----------------
export const CHS = 0.1;          // chief card scale ≈ 9 cm tall
export const TABLE_P = V(TB.x0 + 0.075, TB.top + PR_R, TB.z1 - 0.07);
export const PRB = { x: TB.x0 + 0.16, z: TB.z0 + 0.1 };    // where the pretzel stands on the table
function chiefScene(st, f, cam, gabeA) {
  // Gabe upright; pocket on his left chest (screen right). Pretzel bag stays on the side table (back left).
  const gop = { mode: 'sit', seat: CH.seat, seed: 5, facing: 0.15 };
  const g0 = gabeA({}); st.room.bagBack = true;
  const pa = pocketAnchor(GABE, gop), pocketTop = cardToWorld(g0, cam.pos, pa.x, pa.y);
  const toC = (P) => toM(worldToCard(g0, cam.pos, P));
  const hW = (h) => { const c = handAt(...h); return cardToWorld(g0, cam.pos, c[0], c[1]); };
  const bagIn = V(PRB.x, TB.top + 0.2, PRB.z + 0.02), out = V(TB.x0 + 0.08, TB.top + 0.12, TB.z1 - 0.06);
  const rest = [0.2, 0.66], pc = toC(pocketTop), palmUp = [pc[0] + 0.07, pc[1] - 0.06];
  const tableDrop = toC(V(TB.x0 + 0.03, TB.top + 0.03, TB.z1 - 0.06));
  const setP = toC(TABLE_P.clone().add(V(0, PR_R * 0.4, 0)));
  // right hand: up under the pocket as a lift (856–866), carries the chief down to the table (878–898), then the pretzel
  let hand = rest;
  if (f >= 850 && f < 866) hand = mixC(rest, palmUp, smooth((f - 850) / 14));
  else if (f >= 866 && f < 878) hand = palmUp;
  else if (f >= 878 && f < 900) hand = mixC(palmUp, tableDrop, smooth((f - 878) / 20));
  else if (f >= 900 && f < 912) hand = mixC(tableDrop, toC(bagIn), smooth((f - 900) / 12));
  else if (f >= 912 && f < 916) hand = toC(bagIn.clone().add(V(0, -0.05 * Math.sin(Math.PI * (f - 912) / 4), 0)));
  else if (f >= 916 && f < 928) hand = mixC(toC(bagIn), toC(out), smooth((f - 916) / 12));
  else if (f >= 928 && f < PRETZ_SET) hand = mixC(toC(out), setP, smooth((f - 928) / 14));
  else if (f >= PRETZ_SET && f < 958) hand = mixC(setP, rest, smooth((f - PRETZ_SET - 2) / 14));
  // pretzel: out of the bag in the hand (914), set standing on edge (942), rolled to the right by the chief (972–1032)
  const roll0 = 972, roll1 = 1032, dx = 0.085 * smooth((f - roll0) / (roll1 - roll0));
  let pz = null;
  if (f >= 914 && f < PRETZ_SET) { const w = hW(hand); pz = [w.x, w.y + PR_R * 0.3, w.z + 0.03, 0]; }
  else if (f >= PRETZ_SET) pz = [TABLE_P.x + dx, TABLE_P.y, TABLE_P.z, -dx / PR_R];
  st.room.pretz = pz;
  st.actors.push(gabeA({ expr: f > 960 ? 'grin' : f > 866 ? 'smile' : 'shock', facing: 0.15, look: f < 900 ? 0.55 : 0.75, headTilt: 0, hands: [handAt(-0.2, 0.6), handAt(...hand)] }));
  // chief
  const CH_H = 1.86 * CHS;
  const chief = { id: 'chief', o: CHIEF, view: 'front', x: pocketTop.x, y: pocketTop.y - CH_H, z: pocketTop.z + 0.03, scale: CHS, blob: 0,
    op: { mode: 'stand', seed: 7, blink: blinkAt(f, 6), facing: 0, look: 0, expr: 'smile', hands: [handAt(-0.2, 0.86), handAt(0.2, 0.86)] } };
  const rim = (k) => [handAt(-0.3, lerp(1.05, 0.9, k)), handAt(0.3, lerp(1.05, 0.9, k))];
  const land = V(TABLE_P.x - PR_R - 0.03, TB.top, TABLE_P.z + 0.005);
  if (f < 866) { // climbs up out of the pocket, hands on the rim (clipped at the pocket's top edge)
    const rise = smooth((f - 840) / 24); chief.y = pocketTop.y - CH_H * (1 - rise * 0.62) - 0.004;
    chief.clipY = Math.round(worldToCard(chief, cam.pos, pocketTop)[1]);
    const ry = (pocketTop.y - chief.y) / CHS; chief.op.hands = [handAt(-0.26, ry + 0.02 * Math.sin(f * 0.7)), handAt(0.26, ry + 0.02 * Math.sin(f * 0.7 + 2))];
    chief.op.expr = f > 856 ? 'grin' : 'neutral';
  } else if (f < 900) { // steps over the rim onto Gabe's palm, rides it down to the table
    const pw = hW(hand), k = smooth((f - 866) / 8), from = V(pocketTop.x, pocketTop.y - CH_H * 0.38, pocketTop.z + 0.03);
    chief.x = lerp(from.x, pw.x, k); chief.y = lerp(from.y, pw.y + 0.012, k) + 0.012 * Math.sin(Math.PI * k); chief.z = lerp(from.z, pw.z + 0.035, k);
    chief.clipY = f < 870 ? Math.round(worldToCard(chief, cam.pos, pocketTop)[1]) : undefined;
    chief.op.hands = f < 874 ? rim(k) : [handAt(-0.3, 1.2), handAt(0.3, 1.2)]; chief.op.expr = 'grin'; chief.op.look = 0.3;
  } else { // short hop off the palm onto the table (900–905), then waits; hugs the pretzel; rolls it
    const pw = hW(tableDrop), k = clamp01((f - 900) / 5), e = smooth(k);
    chief.x = lerp(pw.x, land.x, e); chief.z = lerp(pw.z + 0.035, land.z, e); chief.y = lerp(pw.y + 0.012, land.y, e) + 0.025 * Math.sin(Math.PI * k);
    chief.op.look = 0.4; chief.op.expr = f > 940 ? 'grin' : 'smile';
    if (k > 0 && k < 1) chief.op.hands = [handAt(-0.3, 1.4), handAt(0.3, 1.4)];
    if (f >= 948) { const h = smooth((f - 948) / 8); chief.x = lerp(land.x, TABLE_P.x - PR_R - 0.008, h);
      chief.op.hands = [handAt(lerp(-0.2, 0.12, h), lerp(0.86, 0.5, h)), handAt(lerp(0.2, 0.36, h), lerp(0.86, 0.62, h))]; chief.op.expr = 'grin'; }
    if (f >= roll0) { chief.x = TABLE_P.x - PR_R - 0.008 + dx; chief.op.hands = [handAt(0.14, 0.42 + 0.04 * Math.sin(f * 0.5)), handAt(0.3, 0.55 + 0.04 * Math.sin(f * 0.5 + 2))];
      chief.op.phase = (f - roll0) * 0.045; chief.op.mode = f < roll1 ? 'stroll' : 'stand'; }
  }
  st.actors.push(chief);
}
