// Fourteen Floors of Donuts (Dec 29, cutting) — shot plan (30 fps), office elevator.
// Dana (recurring cutter: teal blazer, ponytail; flipped card so her phone hand is screen-left) rides up with Greg (NEW: tall,
// mustard sweater, glasses, short brown hair) and his pink donut box. The floor indicator flips on every "Floor X" number word.
// Floor 5 Greg opens the lid; floor 8 Dana asks Nibz (Chat) → Legendary Protein Donuts 160 cal · 20 g; floor 11 she stares;
// floor 14 the doors open on a surprise party for her — Maya lights the candle, Greg turns the box: LEGENDARY PROTEIN DONUTS.
import * as THREE from 'three';
import { smooth, V, camKeys, handAt, lerp, clamp01, biteK, chewing } from './kit.js';
import { BW, BD, BH, DONUT_XZ, TAKE, CANDLE_I, DT, LIGHTER_LEN } from './world.js';
import { mouthAnchor } from './lib/toon.js';
export const TOTAL = 911;
export const DANA = { jacket: '#2a9d8f', pants: '#2f3448', boots: '#3b2a24', hat: 'pony', hair: '#4a2c20', skin: '#f1c9a5', collar: '#ffffff', lapel: true };
export const GREG = { jacket: '#d9a521', pants: '#3b3f52', boots: '#3b2a24', hat: 'hair', hair: '#6b4428', skin: '#e0ac85', glasses: true, collar: '#ffffff' };
export const MAYA = { jacket: '#e8604f', pants: '#2f3448', boots: '#f4f1ea', hat: 'hair', style: 'curly', hair: '#1a1414', skin: '#8d5a3b' };
export const THEO = { jacket: '#4f8fd6', pants: '#3b3f52', boots: '#3b2a24', hat: 'hair', style: 'spiky', hair: '#2a1a14', skin: '#c98d64', collar: '#ffffff' };
export const ROSA = { jacket: '#56a85e', pants: '#2f3448', boots: '#3b2a24', hat: 'hair', style: 'bob', hair: '#c9a36a', skin: '#f1c9a5', buttons: true };
export const GS = 1.12;
export const SHOTS = [
  { id: 1, a: 0, b: 138 }, { id: 2, a: 139, b: 243 }, { id: 3, a: 244, b: 298 }, { id: 4, a: 299, b: 331 }, { id: 5, a: 332, b: 575 },
  { id: 6, a: 576, b: 668 }, { id: 7, a: 669, b: 739 }, { id: 8, a: 740, b: 862 }, { id: 9, a: 863, b: 910 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
// each flip lands 3 frames before the spoken number (words.json: two 5.00 s, five 7.44, eight 10.37, eleven 19.60, fourteen 22.66)
export const FLOORF = [[147, 2], [220, 5], [308, 8], [585, 11], [677, 14]];
export const floorAt = (f) => { let n = 1; for (const [g, k] of FLOORF) if (f >= g) n = k; return n; };
export const DX = -0.62, DZ = -0.3, GX = 0.7, GZ = -0.95;
const SU = 0.00216;
const LID_OPEN = 2.9; // ~166°: the lid flops open off the box's left short edge and lies almost flat beside the box (never up across a face)
// ---- card <-> world helpers (cards are billboards facing the camera; flip mirrors x) ----
const basis = (cam, x, z) => { const th = Math.atan2(cam.pos.x - x, cam.pos.z - z); return { r: V(Math.cos(th), 0, -Math.sin(th)), n: V(Math.sin(th), 0, Math.cos(th)), th }; };
/** card-unit hand target whose projection lands exactly on world point P */
export function toCard(cam, A, P) {
  const { r, n } = basis(cam, A.x, A.z), C = V(A.x, 0, A.z), p = V(...P), d = p.clone().sub(cam.pos);
  const t = C.clone().sub(cam.pos).dot(n) / d.dot(n), Q = cam.pos.clone().add(d.multiplyScalar(t)), s = A.scale ?? 1;
  let dx = Q.clone().sub(C).dot(r); if (A.flip) dx = -dx;
  return [300 + dx / (SU * s), 975 - Q.y / (SU * s)];
}
/** world point of a card-unit point, pulled `depth` metres toward the camera along the view ray */
export function fromCard(cam, A, h, depth = 0) {
  const { r } = basis(cam, A.x, A.z), s = A.scale ?? 1; let dx = (h[0] - 300) * SU * s; if (A.flip) dx = -dx;
  const Q = V(A.x, 0, A.z).add(r.multiplyScalar(dx)); Q.y = (975 - h[1]) * SU * s;
  return Q.add(cam.pos.clone().sub(Q).normalize().multiplyScalar(depth));
}
const rotY = (v, a) => [v[0] * Math.cos(a) + v[2] * Math.sin(a), v[1], -v[0] * Math.sin(a) + v[2] * Math.cos(a)];
const at = (B, l) => { const q = rotY(l, B.ry); return [B.p[0] + q[0], B.p[1] + q[1], B.p[2] + q[2]]; };
/** box-local point on the lid's free edge for lid angle a (hinge at the back top edge) */
/** box-local point on the lid's free (right) edge for lid angle a (hinge along the left top edge) */
const lidEdge = (z, a) => [-BW / 2 + BW * Math.cos(a), BH + BW * Math.sin(a), z];
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'elev', actors: [], cInf: 0, focus: 4, kick: 0, flash: 0, tint: 0, cam: null, floor: floorAt(f), doors: 0, box: null, taken: false, dn: null, candle: 0, lighter: null };
  const still = (p0, p1, l0, fov = 50) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p1, look: l0.clone(), fov }], f, 0);
  const fin = (k = 0.35) => (s.a === 0 ? 0 : f < s.a + 4 ? k * (1 - (f - s.a) / 4) : 0);
  st.doors = smooth((f - 684) / 18);
  st.candle = f >= 752 ? 1 : 0;
  const D = { x: DX, z: DZ, flip: true }, G = { x: GX, z: GZ, scale: GS };
  const dana = (op, A = D) => st.actors.push({ id: 'dana', o: DANA, view: 'front', x: A.x, y: 0, z: A.z, flip: true, blob: 0.45, op: { mode: 'stand', seed: 3, expr: 'smile', prop: 'phone', ...op } });
  const greg = (op, A = G) => st.actors.push({ id: 'greg', o: GREG, view: 'front', x: A.x, y: 0, z: A.z, scale: GS, blob: 0.45, op: { mode: 'stand', seed: 17, expr: 'smile', ...op } });
  const crowd = (cheer) => { // coworkers outside the doors (visible once the doors open)
    const arm = (k, ph) => lerp(1.0, 1.62 + 0.06 * Math.sin(f * 0.5 + ph), k);
    const ck = smooth((f - 700) / 8);
    st.actors.push({ id: 'theo', o: THEO, view: 'front', x: -0.2, y: 0, z: -2.55, blob: 0.4, op: { mode: 'stand', seed: 31, expr: cheer ? 'grin' : 'smile', look: 0.2, hands: [handAt(-0.3, arm(ck, 0)), handAt(0.3, arm(ck, 1))] } });
    st.actors.push({ id: 'rosa', o: ROSA, view: 'front', x: 0.3, y: 0, z: -2.8, blob: 0.4, scale: 0.95, op: { mode: 'stand', seed: 41, expr: cheer ? 'grin' : 'smile', look: -0.2, hands: [handAt(-0.28, arm(ck, 2)), handAt(0.28, arm(ck, 3))] } });
  };
  // ---- Greg's box: held in front of him (0.42 m toward the camera, 0.16 m to his screen-left), bottom at y 0.95 ----
  const boxAt = (cam, A, { dx = -0.16, fwd = 0.46, y = 0.95, spin = 0, lid = LID_OPEN } = {}) => { const { r, n, th } = basis(cam, A.x, A.z);
    return { p: [A.x + r.x * dx + n.x * fwd, y, A.z + r.z * dx + n.z * fwd], ry: th + spin, lid }; };
  const under = (cam, A, B) => [toCard(cam, A, at(B, [-0.13, -0.006, 0.02])), toCard(cam, A, at(B, [0.13, -0.006, 0.02]))];
  /** Maya + her long candle lighter (lit until she has lit the candle) */
  const maya = (cam, B, f, cheer) => {
    const wk = smooth((f - 710) / 28), M = { x: lerp(0.0, 0.25, wk), z: lerp(-2.15, -0.72, wk) };
    const wick = V(...at(B, [DONUT_XZ[CANDLE_I][0], 0.008 + DT + 0.086, DONUT_XZ[CANDLE_I][1]]));
    const lk = f < 776 ? smooth((f - 732) / 12) * (1 - smooth((f - 760) / 10)) : 0;
    // before lighting she holds it up; once the candle is lit she lowers it, pointing down at her side (never across a face)
    const done = f >= 756, Hrest = fromCard(cam, M, done ? handAt(0.27, 0.86) : handAt(0.3, 1.1), 0.04), Hnom = fromCard(cam, M, handAt(0.34, 1.02), 0.04);
    const dL = wick.clone().sub(Hnom).normalize(), Hl = wick.clone().sub(dL.clone().multiplyScalar(LIGHTER_LEN));
    const H = Hrest.clone().lerp(Hl, lk), dir = (done ? V(0.12, -1, 0.05) : V(0.15, 1, 0)).normalize().lerp(dL, lk).normalize();
    st.lighter = { from: H.toArray(), to: H.clone().add(dir).toArray(), on: f < 764 };
    st.actors.push({ id: 'maya', o: MAYA, view: 'front', x: M.x, y: 0, z: M.z, blob: 0.4, op: { mode: wk > 0 && wk < 1 ? 'stroll' : 'stand', phase: (f - 710) / 15, seed: 51, expr: cheer ? 'grin' : 'smile', look: f > 740 ? 0.5 : 0.2,
      hands: [handAt(-0.3, cheer && f < 740 ? 1.55 + 0.05 * Math.sin(f * 0.5) : 0.9), toCard(cam, M, H.toArray())] } });
  };
  const W1 = () => still(V(0, 1.62, 3.5), V(0, 1.61, 3.4), V(0, 1.32, -1.1), 50);
  switch (s.id) {
    case 1: { // Dana is cutting, and she's stuck in an elevator with a dozen donuts. (wide; indicator 1)
      st.cam = W1();
      const B = boxAt(st.cam, G, { lid: 0 }); st.box = B;
      greg({ expr: 'smile', look: 0.1, hands: under(st.cam, G, B) });
      dana({ expr: f > 70 ? 'nervous' : 'smile', look: f > 60 ? 0.6 : 0.1, hands: [null, handAt(0.12, 1.02)] });
      st.focus = 3.6; st.cInf = 0.5; break;
    }
    case 2: { // Floor two: vanilla glaze. Floor five (medium-wide two-shot; smell lines)
      st.cam = still(V(-0.06, 1.66, 3.2), V(-0.06, 1.65, 3.1), V(-0.06, 1.3, -1.1), 50);
      const B = boxAt(st.cam, G, { lid: 0 }); st.box = B;
      greg({ expr: 'smile', look: f > 200 ? -0.4 : 0.1, hands: under(st.cam, G, B) });
      const sniff = f >= 168 && f < 214;
      dana({ expr: sniff ? 'relief' : 'nervous', look: 0.6, headTilt: sniff ? -4 : 0, hands: [null, handAt(0.12, 1.02)] });
      st.focus = 2.9; st.cInf = 0.9; st.flash = fin(); break;
    }
    case 3: { // Greg opens the lid. (closer on Greg + box; Dana at the left)
      st.cam = still(V(0.5, 1.82, 1.7), V(0.5, 1.82, 1.7), V(0.5, 1.2, -1.0), 50);
      // he lifts the lid to upright (262..274), lets go, and it flops over (gravity) to lie almost flat beside the box (274..282)
      const a = f < 274 ? 1.6 * smooth((f - 262) / 12) : Math.min(LID_OPEN, 1.6 + (LID_OPEN - 1.6) * ((f - 274) / 8) ** 2); const B = boxAt(st.cam, G, { lid: a }); st.box = B;
      const [hl, hr] = under(st.cam, G, B);
      // right hand: from under the box to the lid's front edge (252..262), rides the edge up to ~100° (262..280), back under (284..296)
      const e3 = at(B, lidEdge(0.1, Math.min(a, 1.5))); e3[1] += 0.02; const edge = toCard(st.cam, G, e3);
      let h = hr; if (f >= 252 && f < 262) { const q = smooth((f - 252) / 10); h = [lerp(hr[0], edge[0], q), lerp(hr[1], edge[1], q)]; }
      else if (f >= 262 && f < 276) h = edge; else if (f >= 276) { const q = smooth((f - 276) / 12); h = [lerp(edge[0], hr[0], q), lerp(edge[1], hr[1], q)]; }
      greg({ expr: f > 266 ? 'grin' : 'smile', look: -0.35, hands: [hl, h] });
      dana({ expr: f > 278 ? 'shock' : 'nervous', look: 0.7, hands: [null, handAt(0.12, 1.02)] });
      st.focus = 2.3; st.cInf = 1.0; st.flash = fin(); break;
    }
    case 4: { // Floor eight (wide; Dana lifts her phone)
      st.cam = W1(); const B = boxAt(st.cam, G); st.box = B;
      greg({ expr: 'smile', look: 0.1, hands: under(st.cam, G, B) });
      const up = smooth((f - 312) / 12);
      dana({ expr: 'neutral', look: up > 0.5 ? -0.3 : 0.5, hands: [null, handAt(lerp(0.12, 0.16, up), lerp(1.02, 1.12, up))] });
      st.focus = 3.6; st.cInf = 0.5; st.flash = fin(); break;
    }
    case 5: { // she asks Nibz … twenty grams of protein. (Dana right of frame; phone overlay on the left)
      st.cam = still(V(0.35, 1.5, 2.6), V(0.34, 1.49, 2.5), V(-0.99, 1.3, -0.08), 50);
      const B = boxAt(st.cam, G); st.box = B;
      dana({ expr: f > 540 ? 'grin' : f > 430 ? 'smile' : 'neutral', look: -0.35, hands: [null, handAt(0.16, 1.12)] });
      st.focus = st.cam.pos.distanceTo(V(DX, 1.4, DZ)); st.cInf = 1.2 + 7 * smooth((f - 336) / 10) * (1 - smooth((f - 556) / 12)); st.flash = fin(); break;
    }
    case 6: { // Floor eleven: she stares at the box. (wide; slow push)
      st.cam = still(V(0, 1.66, 3.3), V(0, 1.66, 3.3), V(0.0, 1.3, -1.1), 50);
      const B = boxAt(st.cam, G); st.box = B;
      greg({ expr: 'smile', look: f > 630 ? -0.6 : 0.1, hands: under(st.cam, G, B) });
      dana({ expr: f > 612 ? 'nervous' : 'neutral', look: 0.85, still: f > 618, hands: [null, handAt(0.12, 1.02)] });
      st.focus = 3.4; st.cInf = 0.6; st.flash = fin(); break;
    }
    case 7: { // Floor fourteen. "Surprise!" It's her birthday. (wide on the doors; Maya walks in and lights the candle)
      st.cam = still(V(0, 1.62, 3.6), V(0, 1.6, 3.5), V(0, 1.45, -1.5), 50);
      const B = boxAt(st.cam, G); st.box = B;
      const cheer = f >= 704;
      greg({ expr: cheer ? 'grin' : 'smile', look: f > 700 ? -0.5 : 0.1, hands: under(st.cam, G, B) });
      dana({ expr: f >= 708 ? (f > 744 ? 'grin' : 'shock') : 'neutral', look: f > 744 ? 0.3 : 0.0, hands: [null, handAt(0.12, 1.02)] });
      crowd(cheer);
      // Maya: waits behind the doors with the lit lighter up, walks in to stand beside the box (716..744), lights the candle (746..758)
      maya(st.cam, B, f, cheer);
      st.focus = 4.2; st.cInf = 0.5; st.flash = fin(); break;
    }
    case 8: { // It's her birthday. (Maya lights the candle) And the box? Legendary Protein Donuts. (Greg turns the box round)
      st.cam = still(V(0.42, 1.75, 1.95), V(0.42, 1.75, 1.95), V(0.42, 1.12, -1.0), 44);
      const sp = Math.PI * smooth((f - 782) / 14); const B = boxAt(st.cam, G, { spin: sp }); st.box = B;
      greg({ expr: f > 796 ? 'grin' : 'smile', look: -0.2, hands: under(st.cam, G, B) });
      maya(st.cam, B, f, true); crowd(true);
      st.focus = st.cam.pos.distanceTo(V(B.p[0], 1.1, B.p[2])); st.cInf = 1.4; st.flash = fin(); break;
    }
    case 9: { // Greg asked Nibz first. (two-shot; Greg offers the box, Dana takes a donut and bites)
      st.cam = still(V(0.14, 1.65, 2.3), V(0.14, 1.65, 2.3), V(0.14, 1.3, -1.0), 50);
      const D9 = { x: -0.25, z: -0.4, flip: true };
      const B = boxAt(st.cam, G, { spin: Math.PI, dx: -0.32, fwd: 0.42 }); st.box = B;
      greg({ expr: 'grin', look: -0.4, hands: under(st.cam, G, B) });
      maya(st.cam, B, f, true); crowd(true);
      // Dana's free (screen-right) hand: reach into the box 864..874, lift 876..884, bite at 889
      const dl = DONUT_XZ[TAKE], inBox = at(B, [dl[0], 0.008 + DT + 0.012, dl[1]]);
      const rest = fromCard(st.cam, D9, handAt(-0.2, 0.86)).toArray(); // (flipped card: handAt(-x) = screen right)
      const hold = fromCard(st.cam, D9, handAt(-0.2, 1.08), 0.06).toArray();
      const opB = { mode: 'stand', seed: 3, expr: 'smile', prop: 'phone' };
      const m = mouthAnchor(DANA, opB), mouthH = [m.x, m.y + 4 * m.u], mouth = fromCard(st.cam, D9, mouthH, 0.07).toArray();
      const rk = smooth((f - 864) / 10), lk = smooth((f - 876) / 8), bk = biteK(f, [886], 5, 5, 6);
      let P = inBox, up = 0;
      if (f < 876) P = inBox; else { P = [lerp(inBox[0], hold[0], lk), lerp(inBox[1], hold[1], lk), lerp(inBox[2], hold[2], lk)]; up = lk; P = [lerp(P[0], mouth[0], bk), lerp(P[1], mouth[1], bk), lerp(P[2], mouth[2], bk)]; }
      st.taken = f >= 876; if (st.taken) st.dn = { p: P, up, ry: basis(st.cam, D9.x, D9.z).th, bitten: f >= 891 };
      const handP = st.taken ? [P[0], P[1] - 0.045 * up - 0.012, P[2]] : inBox;
      const reachH = toCard(st.cam, D9, handP), restH = handAt(-0.2, 0.86);
      const hR = f < 876 ? [lerp(restH[0], reachH[0], rk), lerp(restH[1], reachH[1], rk)] : reachH;
      dana({ expr: chewing(f, [886]) ? 'grin' : f > 868 ? 'grin' : 'smile', look: f < 880 ? 0.5 : 0.1, overHead: true, hands: [hR, handAt(0.14, 1.0)] }, D9);
      void rest;
      st.focus = 2.4; st.cInf = 1.0; st.flash = fin(); break;
    }
  }
  return st;
}
