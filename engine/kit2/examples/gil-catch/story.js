// Gil Caught These Himself — shot plan (30 fps). Pescatarian. Fishing pier (new set).
// Gil (new: olive fishing vest, green cap, stubble) is pescatarian and will catch his own lunch → hour one: a boot → hour three:
// the same boot, again → hour five, sunset, starving → Fitnibz: Dietary → Pescatarian, sort by Protein → Arctic Fish Salmon Bites
// (200 cal, 27 g protein) → he heads to H-E-B → twist (the tall tale): back on the pier he holds the pouch up for a photo anyway —
// "Caught these myself."
import { smooth, V, camKeys, blinkAt, handAt, lerp, clamp01, jolt } from './kit.js';
import { COOLER, POUCH } from './world.js';
export const TOTAL = 845;
export const GIL = { jacket: '#e9e2cf', vest: '#7a8a5a', pants: '#3b4256', boots: '#5a3b22', hat: 'cap', cap: '#2f6b3f', hair: '#7a5232', skin: '#e8b48f', collar: '#e9e2cf', stubble: '#6a4a36' };
export const SHOTS = [
  { id: 1, a: 0, b: 118 }, { id: 2, a: 119, b: 180 }, { id: 3, a: 181, b: 270 }, { id: 4, a: 271, b: 355 }, { id: 5, a: 356, b: 625 },
  { id: 6, a: 626, b: 680 }, { id: 7, a: 681, b: 770 }, { id: 8, a: 771, b: 844 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const GX = 0.35, GZ = -0.5, SX = COOLER.x, SZ = COOLER.z + 0.28;
const basis = (cam, cx, cz) => { const th = Math.atan2(cam.pos.x - cx, cam.pos.z - cz); return { r: V(Math.cos(th), 0, -Math.sin(th)), n: V(Math.sin(th), 0, Math.cos(th)), th }; };
export function handWorld(cam, cx, cz, dx, dy, depth = 0) { const { r, n } = basis(cam, cx, cz); return [cx + r.x * dx + n.x * depth, dy, cz + r.z * dx + n.z * depth]; }
const TIP = [1.95, 2.35, -0.75];
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'pier', actors: [], cInf: 0, focus: 4, kick: 0, flash: 0, tint: 0, cam: null, rod: null, lineEnd: null, boot: null, pouch: null };
  const put = (id, o, x, z, op, extra = {}) => st.actors.push({ id, o, view: 'front', x, y: 0, z, blob: 0.45, ...extra, op: { mode: 'stand', seed: id.length * 7 + 3, blink: blinkAt(f, id.length), facing: 0, look: 0, expr: 'smile', ...op } });
  const still = (p0, p1, l0, fov = 50) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p1, look: l0.clone(), fov }], f, 0);
  const fin = (k = 0.45) => (s.a === 0 ? 0 : f < s.a + 5 ? k * (1 - (f - s.a) / 5) : 0);
  const rest = [handAt(-0.2, 0.86), handAt(0.2, 0.86)];
  const gil = (op = {}) => put('gil', GIL, GX, GZ, { expr: 'smile', facing: 0.3, look: 0.5, hands: rest, ...op });
  // fishing: right hand holds the rod butt, left hand on the reel; rod tip out over the right railing
  const fish = (op, reelK = 0, lift = 0) => {
    const hb = [0.24, 1.0 + 0.12 * lift], hr = [0.06 + 0.04 * Math.sin(reelK), 1.06 + 0.04 * Math.cos(reelK) + 0.1 * lift];
    gil({ ...op, hands: [handAt(...hr), handAt(...hb)] });
    const a = handWorld(st.cam, GX, GZ, hb[0], hb[1], 0.06);
    st.rod = { a, b: [TIP[0], TIP[1] + 0.25 * lift, TIP[2]] };
  };
  const wide = () => still(V(-1.0, 1.65, 3.4), V(-0.98, 1.64, 3.25), V(0.75, 1.35, -0.9), 54);
  switch (s.id) {
    case 1: { // Gil is pescatarian, so today, he catches his own lunch. (wide pier, line in the water)
      st.cam = wide(); fish({ expr: 'grin', facing: 0.4, look: 0.8 });
      st.lineEnd = [TIP[0] + 0.25, -1.2, TIP[2]];
      st.focus = st.cam.pos.distanceTo(V(GX, 1.2, GZ)); st.cInf = 0.8; break;
    }
    case 2: case 3: { // Hour one: a boot. / Hour three: the same boot, again. (he reels in; a boot rises dripping out of the water)
      st.cam = s.id === 2 ? still(V(-0.75, 1.65, 3.6), V(-0.74, 1.64, 3.5), V(1.0, 1.4, -0.9), 56) : still(V(-0.55, 1.6, 3.3), V(-0.54, 1.59, 3.2), V(1.05, 1.4, -0.8), 56);
      const f0 = s.id === 2 ? 122 : 186, k = smooth((f - f0) / 34), lift = smooth((f - f0 - 30) / 8);
      fish({ expr: f > f0 + 36 ? (s.id === 2 ? 'shock' : 'stern') : 'grin', facing: 0.4, look: 0.8, headTilt: s.id === 3 && f > f0 + 40 ? -5 : 0 }, (f - f0) * 0.9 * (1 - k), lift);
      const tip = st.rod.b, y = lerp(-1.25, tip[1] - 0.75, k);
      st.lineEnd = [tip[0] + 0.25 * (1 - k), y, tip[2]];
      if (y > -1.15) { st.boot = [st.lineEnd[0], y - 0.28, st.lineEnd[2]]; st.bootRz = 0.25 * Math.sin(f * 0.25) * (1 - smooth((f - f0 - 40) / 20)); }
      st.focus = st.cam.pos.distanceTo(V(GX + 0.6, 1.3, GZ)); st.cInf = 1.0; st.flash = fin(); break;
    }
    case 4: { // Hour five: Gil is starving. (sunset; slumped on the cooler, rod propped on the railing, the boot on the deck)
      st.cam = still(V(-0.55, 1.35, 2.6), V(-0.55, 1.34, 2.46), V(0.25, 0.95, -0.8), 52);
      st.tint = 0.22;
      st.rod = { a: [1.0, 0.0, -0.95], b: [TIP[0], TIP[1] - 0.15, TIP[2] - 0.2] }; st.lineEnd = [TIP[0] + 0.25, -1.2, TIP[2] - 0.2];
      st.boot = [0.55, 0.0, -0.35];
      const growl = f >= 318 && f < 336 ? Math.sin((f - 318) * 1.1) * 4 : 0;
      put('gil', GIL, SX, SZ, { mode: 'sit', seat: COOLER.top, expr: f > 316 ? 'nervous' : 'stern', facing: 0.1, look: 0.1, headTilt: -4 + growl, hands: [handAt(-0.12, 0.62), handAt(0.12, 0.62)] }, { blob: 0 });
      st.focus = st.cam.pos.distanceTo(V(SX, 1.0, SZ)); st.cInf = 1.2; st.flash = fin(); break;
    }
    case 5: { // Fitnibz: Dietary, Pescatarian, sort by protein → Arctic Fish Salmon Bites (phone left, Gil right on the cooler)
      st.cam = still(V(SX - 0.3, 1.15, 2.0), V(SX - 0.3, 1.15, 1.95), V(SX - 0.3, 0.95, SZ), 50);
      st.tint = 0.22;
      st.rod = { a: [1.0, 0.0, -0.95], b: [TIP[0], TIP[1] - 0.15, TIP[2] - 0.2] }; st.lineEnd = [TIP[0] + 0.25, -1.2, TIP[2] - 0.2]; st.boot = [0.55, 0.0, -0.35];
      put('gil', GIL, SX, SZ, { mode: 'sit', seat: COOLER.top, prop: 'phone', expr: f > 520 ? 'grin' : 'neutral', facing: -0.1, look: -0.3, hands: [handAt(-0.12, 0.62), handAt(0.2, 0.84)] }, { blob: 0 });
      st.focus = st.cam.pos.distanceTo(V(SX, 1.0, SZ)); st.flash = fin(0.4);
      st.cInf = 1.5 + 9 * smooth((f - 364) / 10) * (1 - smooth((f - 615) / 10)); break;
    }
    case 6: { // Gil heads to H-E-B. (side-on from over the water: he strolls off along the pier toward the shore, side view)
      st.cam = still(V(-5.0, 1.7, -1.0), V(-5.0, 1.7, -1.04), V(0.5, 0.95, -1.0), 50);
      st.tint = 0.22; st.boot = [0.55, 0.0, -0.35]; st.rod = { a: [1.0, 0.0, -0.95], b: [TIP[0], TIP[1] - 0.15, TIP[2] - 0.2] }; st.lineEnd = [TIP[0] + 0.25, -1.2, TIP[2] - 0.2];
      const w = smooth((f - 628) / 52), z = lerp(-0.25, -1.75, w);
      st.actors.push({ id: 'gil', o: GIL, view: 'front', x: 0.15, y: 0, z, blob: 0.45, op: { mode: w > 0.01 && w < 0.99 ? 'stroll' : 'stand', phase: f / 10, seed: 24, blink: blinkAt(f, 3), expr: 'smile', facing: -0.6, look: -0.8 } });
      st.focus = st.cam.pos.distanceTo(V(0.15, 1.1, z)); st.cInf = 0.9; st.flash = fin(); break;
    }
    case 7: case 8: { // Back on the pier, he holds them up for a photo anyway. / Caption: "Caught these myself." (selfie, flash)
      st.cam = s.id === 7 ? still(V(-0.3, 1.5, 2.55), V(-0.3, 1.5, 2.55), V(GX - 0.2, 1.3, GZ), 50) : still(V(GX - 0.66, 1.55, GZ + 4.3), V(GX - 0.66, 1.55, GZ + 4.26), V(GX - 0.66, 1.25, GZ), 50);
      st.tint = 0.18; st.boot = [0.55, 0.0, -0.35]; st.rod = { a: [1.0, 0.0, -0.95], b: [TIP[0], TIP[1] - 0.15, TIP[2] - 0.2] }; st.lineEnd = [TIP[0] + 0.25, -1.2, TIP[2] - 0.2];
      const up = smooth((f - 684) / 10), hP = [lerp(-0.2, -0.36, up), lerp(0.86, 1.62, up)], hS = [lerp(0.2, 0.38, up), lerp(0.86, 1.4, up)];
      gil({ prop: up > 0.5 ? 'phone' : null, expr: f > 700 ? 'grin' : 'smile', facing: 0, look: 0.1, hands: [handAt(...hP), handAt(...hS)] });
      const w = handWorld(st.cam, GX, GZ, hP[0], hP[1] + POUCH.h / 2 - 0.02, 0.05); st.pouch = { p: w, ry: basis(st.cam, GX, GZ).th, rz: -0.08 };
      st.flash = f >= 748 && f < 752 ? 0.85 * (1 - (f - 748) / 4) : fin();
      st.focus = st.cam.pos.distanceTo(V(GX, 1.4, GZ)); st.cInf = 1.4; break;
    }
  }
  return st;
}
