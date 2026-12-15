// The Cashier Saw Everything — shot plan (30 fps). Checkout lane, register 4.
// Bev (cashier, new) narrates to the next customer: Imani (new, anti-inflammatory) puts cheese puffs on the belt →
// Bev just looks → Imani scans them with Fitnibz (Misses: Anti-Inflammatory) → Tags → Attributes → Anti-Inflammatory → Siete queso puffs
// → she runs back for them → twist: the listener (camera = next customer) has cheese puffs on the belt too.
import { clamp01, smooth, V, camKeys, blinkAt, jolt, handAt } from './kit.js';
export const TOTAL = 980;
export const BEV = { jacket: '#2a9d8f', pants: '#2f3448', boots: '#3b2a24', hat: 'pony', hair: '#a7adb5', skin: '#e8b48f', glasses: true, collar: '#ffffff', lapel: true };
export const IMANI = { jacket: '#e9a23b', pants: '#2f3448', boots: '#7a4a2f', hat: 'pony', hair: '#1a1a1a', skin: '#6b3f2a', collar: '#ffffff' };
export const SHOTS = [
  { id: 1, a: 0, b: 147 }, { id: 2, a: 148, b: 268 }, { id: 3, a: 269, b: 350 }, { id: 4, a: 351, b: 403 },
  { id: 5, a: 404, b: 760 }, { id: 6, a: 761, b: 815 }, { id: 7, a: 816, b: 897 }, { id: 8, a: 898, b: 979 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const BX = 2.3, BZ = -2.15, IX = 1.05, IZ = -0.92;
export const BELT = [1.55, 0.9, -1.36];
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'lane', actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, puff: null, siete: null, puff2: null };
  const actor = (id, o, x, z, op, extra = {}) => st.actors.push({ id, o, view: 'front', x, y: 0, z, blob: 0.45, ...extra, op: { mode: 'stand', seed: id === 'bev' ? 6 : 2, blink: blinkAt(f, id === 'bev' ? 6 : 2), ...op } });
  const still = (p0, p1, l0, fov = 46) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p1, look: l0.clone(), fov }], f, 0);
  const fin = (k = 0.45) => (s.a === 0 ? 0 : f < s.a + 5 ? k * (1 - (f - s.a) / 5) : 0);
  const rest = [handAt(-0.2, 0.82), handAt(0.2, 0.82)];
  const counterHands = [handAt(-0.22, 0.93), handAt(0.22, 0.93)]; // Bev's hands resting on the counter edge
  const talk = (k) => handAt(0.26 + 0.05 * Math.sin(f * 0.35), 1.05 + 0.04 * Math.sin(f * 0.5) * k);
  switch (s.id) {
    case 1: { // I'm Bev, register four, and I see everything.
      st.cam = still(V(1.75, 1.55, 1.2), V(1.8, 1.55, 1.0), V(2.25, 1.25, -2.1), 46);
      actor('bev', BEV, BX, BZ, { expr: f > 70 ? 'grin' : 'smile', facing: -0.3, look: -0.4, hands: f > 75 ? [counterHands[0], handAt(0.05, 1.42)] : counterHands, headTilt: f > 75 ? 4 : 0 });
      st.puff = null; st.focus = st.cam.pos.distanceTo(V(BX, 1.3, BZ)); st.cInf = 3; break;
    }
    case 2: { // Tuesday, Imani tells me she's eating anti-inflammatory now.
      st.cam = still(V(1.7, 1.55, 2.6), V(1.7, 1.55, 2.4), V(1.68, 1.15, -1.4), 50);
      actor('imani', IMANI, IX, IZ, { expr: f > 200 ? 'grin' : 'smile', facing: 0.45, look: 0.6, hands: [rest[0], f > 196 ? handAt(0.22 + 0.04 * Math.sin(f * 0.3), 1.12) : rest[1]] });
      actor('bev', BEV, BX, BZ, { expr: f > 230 ? 'neutral' : 'smile', facing: -0.5, look: -0.6, hands: counterHands });
      st.focus = st.cam.pos.distanceTo(V(1.6, 1.2, -1.4)); st.cInf = 3; st.flash = fin(); break;
    }
    case 3: { // Then she puts cheese puffs on my belt.
      st.cam = still(V(1.35, 1.5, 1.6), V(1.36, 1.49, 1.45), V(1.35, 1.1, -1.4), 46);
      const reach = smooth((f - 292) / 12), drop = smooth((f - 306) / 8), away = smooth((f - 318) / 10);
      const hx = 0.24 + 0.22 * reach - 0.16 * away, hy = 1.05 - 0.06 * reach;
      actor('imani', IMANI, IX, IZ, { expr: 'smile', facing: 0.3, look: 0.2, hands: [rest[0], handAt(hx, f < 318 ? hy : hy - 0.15 * away)] });
      const held = [IX + hx, hy - 0.16, IZ + 0.08];
      st.puff = f < 306 ? held : [held[0] + (BELT[0] - held[0]) * drop, held[1] + (BELT[1] - held[1]) * drop, held[2] + (BELT[2] - held[2]) * drop];
      st.focus = st.cam.pos.distanceTo(V(1.3, 1.0, -1.2)); st.cInf = 3; st.flash = fin(); break;
    }
    case 4: { // I just look at her.
      st.cam = camKeys([{ f: 351, pos: V(2.2, 1.55, 0.45), look: V(2.28, 1.35, -2.15), fov: 44 }, { f: 403, pos: V(2.22, 1.53, 0.15), look: V(2.28, 1.37, -2.15), fov: 44 }], f, 0);
      actor('bev', BEV, BX, BZ, { expr: 'stern', facing: -0.35, look: -0.5, hands: [handAt(-0.12, 1.05), handAt(0.12, 1.05)], headTilt: -3 });
      st.puff = BELT; st.focus = st.cam.pos.distanceTo(V(BX, 1.4, BZ)); st.cInf = 3; st.flash = fin(); st.kick = jolt(f, 360, 5); break;
    }
    case 5: { // She pulls out Fitnibz and scans the bag ... they made the list.
      st.cam = camKeys([{ f: 404, pos: V(1.0, 1.45, 1.05), look: V(1.1, 1.12, -1.2), fov: 46 }, { f: 760, pos: V(1.0, 1.44, 0.9), look: V(1.1, 1.13, -1.2), fov: 46 }], f, 0);
      actor('imani', IMANI, IX, IZ, { prop: 'phone', expr: f > 700 ? 'grin' : f > 500 && f < 600 ? 'nervous' : 'smile', facing: 0, look: 0.1 });
      actor('bev', BEV, BX, BZ, { expr: f > 700 ? 'smile' : 'stern', facing: -0.5, look: -0.6, hands: counterHands });
      st.puff = BELT; st.focus = st.cam.pos.distanceTo(V(IX, 1.1, IZ)); st.flash = fin(0.6);
      st.cInf = f < 412 ? 3 : 3 + 12 * smooth((f - 412) / 12) * (1 - smooth((f - 740) / 12)); break;
    }
    case 6: { // She runs back for them.
      st.cam = still(V(0.7, 1.55, 2.9), V(0.7, 1.55, 2.8), V(0.8, 1.1, -1.5), 52);
      const k = clamp01((f - 766) / 49), x = IX - 2.6 * k;
      actor('imani', IMANI, x, IZ + 0.1, { mode: 'march', phase: f / 7, expr: 'grin', facing: -0.8, look: -0.9, hands: [handAt(-0.24, 0.95 + 0.08 * Math.sin(f * 0.9)), handAt(0.24, 0.95 - 0.08 * Math.sin(f * 0.9))] });
      actor('bev', BEV, BX, BZ, { expr: f > 780 ? 'smile' : 'neutral', facing: -0.6, look: -0.8, hands: counterHands });
      st.puff = BELT; st.focus = st.cam.pos.distanceTo(V(1.4, 1.1, -1.3)); st.cInf = 3; st.flash = fin(); break;
    }
    case 7: { // So, honey, that's why I'm telling you.
      st.cam = camKeys([{ f: 816, pos: V(2.25, 1.52, 0.25), look: V(2.28, 1.32, -2.15), fov: 46 }, { f: 897, pos: V(2.25, 1.52, 0.05), look: V(2.28, 1.33, -2.15), fov: 46 }], f, 0);
      actor('bev', BEV, BX, BZ, { expr: f > 850 ? 'grin' : 'smile', facing: 0, look: 0, hands: [counterHands[0], talk(1)], headTilt: 3 * Math.sin((f - 816) * 0.08) });
      st.focus = st.cam.pos.distanceTo(V(BX, 1.4, BZ)); st.cInf = 3; st.flash = fin(); break;
    }
    case 8: { // You've got cheese puffs on my belt too.
      st.cam = still(V(1.55, 1.5, 0.35), V(1.58, 1.5, 0.25), V(1.95, 1.12, -1.9), 50);
      const slide = smooth((f - 900) / 14);
      st.puff2 = [1.25 + 0.25 * slide, 0.9, -1.15 - 0.2 * slide];
      const pt = f > 930;
      actor('bev', BEV, BX, BZ, { expr: f > 930 ? 'grin' : 'smile', facing: -0.2, look: -0.5, headTilt: f > 930 ? 5 : 0,
        hands: [pt ? handAt(-0.36, 1.1) : counterHands[0], counterHands[1]] });
      st.focus = st.cam.pos.distanceTo(V(1.8, 1.1, -1.6)); st.cInf = 3; st.flash = fin(); break;
    }
  }
  return st;
}
