// Loser Cleans the Mini Fridge — shot plan (30 fps). Dorm room; Jamal (bulking, new) + roommate Chris (new).
// The bet → rice cakes (35 cal) → loser cleans the mini fridge → Goal Presets Bulking + Sort Calories → Planters trail mix
// → Jamal eats it all week, WINNER → twist: Chris opens the mini fridge, closes it, asks for a rematch.
import * as THREE from 'three';
import { clamp01, smooth, V, camKeys, blinkAt, jolt, handAt, biteK, chewing, biteHand, EAT_ANG } from './kit.js';
import { FRIDGE } from './world.js';
export const TOTAL = 832;
export const JAMAL = { jacket: '#e8483f', pants: '#2b2e36', boots: '#ffffff', hat: 'hair', hair: '#1a1a1a', skin: '#7a4a2f', bare: true, muscle: 0.4 };
export const CHRIS = { jacket: '#8c96a3', pants: '#3b5b8a', boots: '#e9e4d8', hat: 'hair', hair: '#c0562a', skin: '#f1c9a5', glasses: true, collar: '#6b7480' };
export const SHOTS = [
  { id: 1, a: 0, b: 155 }, { id: 2, a: 156, b: 281 }, { id: 3, a: 282, b: 342 }, { id: 4, a: 343, b: 651 },
  { id: 5, a: 652, b: 705 }, { id: 6, a: 706, b: 776 }, { id: 7, a: 777, b: 831 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const CH = { x: -1.1, z: -1.77, seat: 0.48 };
const B5 = [655, 683], B7 = [790];
/** door angle 0..1 (world.js multiplies by 1.45 rad) */
export const doorAt = (f) => (f < 716 ? 0 : f < 740 ? smooth((f - 716) / 14) : f < 758 ? 1 : 1 - smooth((f - 758) / 10));
/** world point of the fridge door's free-edge handle for door opening k */
export function handleAt(k) { const a = k * 1.45, w = FRIDGE.x1 - FRIDGE.x0; return V(FRIDGE.x1 - w * Math.cos(a) - 0.0, FRIDGE.y0 + 0.5, FRIDGE.zf + w * Math.sin(a) + 0.05); }
/** hand target (card units) that projects onto world point T for a card standing at (x, z) seen from camera C */
export function reach(x, z, T, C) {
  const n = new THREE.Vector3(C.x - x, 0, C.z - z).normalize(), r = new THREE.Vector3(n.z, 0, -n.x);
  const d = T.clone().sub(C), t = n.dot(new THREE.Vector3(x, 0, z).sub(C)) / n.dot(d), p = C.clone().add(d.multiplyScalar(t));
  return handAt(p.clone().sub(new THREE.Vector3(x, 0, z)).dot(r), p.y);
}
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'dorm', actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, fridge: 0, pack: null };
  const actor = (id, o, x, z, op, extra = {}) => st.actors.push({ id, o, view: 'front', x, y: 0, z, ...extra, op: { mode: 'stand', seed: id === 'jamal' ? 4 : 9, blink: blinkAt(f, id === 'jamal' ? 4 : 9), ...op } });
  const still = (p0, p1, l0, l1, fov0, fov1 = fov0) => camKeys([{ f: s.a, pos: p0, look: l0, fov: fov0 }, { f: s.b, pos: p1, look: l1, fov: fov1 }], f, 0);
  const fin = (k = 0.4) => (s.a === 0 ? 0 : f < s.a + 5 ? k * (1 - (f - s.a) / 5) : 0);
  const side = [handAt(-0.2, 0.82), handAt(0.2, 0.82)];
  const eat = (bites, extra = {}) => { const k = biteK(f, bites, 5, 4, 5), op = { mode: 'sit', seat: CH.seat, seed: 4, prop: 'tmix', propAng: EAT_ANG };
    actor('jamal', JAMAL, CH.x, CH.z, { ...op, propL: 'tmpouch', overHead: true, expr: k > 0.6 ? 'shock' : chewing(f, bites) ? 'grin' : 'smile', hands: [handAt(-0.16, 0.68), biteHand(JAMAL, op, k, [0.18, 0.72], 'tmix', EAT_ANG)], ...extra }); };
  switch (s.id) {
    case 1: { // Jamal is bulking, and his roommate Chris bet him he can't do it on dorm snacks.
      st.cam = still(V(0, 1.45, 2.7), V(0, 1.45, 2.5), V(0, 1.12, -1.4), V(0, 1.13, -1.4), 46);
      const sh = f >= 74 && f < 150 ? smooth((f - 74) / 6) * (1 - smooth((f - 142) / 8)) : 0, pump = 0.03 * Math.sin((f - 80) * 0.5) * (f > 80 && f < 140 ? 1 : 0);
      actor('jamal', JAMAL, -0.42, -1.3, { expr: f > 60 ? 'grin' : 'smile', facing: 0.35, look: 0.5, hands: [handAt(-0.2, 0.82), sh ? handAt(0.2 + 0.2 * sh, 0.85 + 0.12 * sh + pump) : handAt(0.2, 0.82)] });
      actor('chris', CHRIS, 0.42, -1.5, { expr: f > 30 ? 'smile' : 'neutral', facing: 0.35, look: 0.5, headTilt: f > 40 && f < 74 ? 4 : 0,
        hands: [handAt(-0.2, 0.82), sh ? handAt(0.2 + 0.2 * sh, 0.85 + 0.12 * sh + pump) : handAt(0.2, 0.82)] }, { flip: true });
      st.focus = st.cam.pos.distanceTo(V(0, 1.2, -1.4)); st.cInf = 3; break;
    }
    case 2: { // Jamal's snack shelf: rice cakes. Thirty-five calories each.
      st.cam = still(V(-1.0, 1.5, 1.3), V(-1.0, 1.5, 1.1), V(-1.0, 1.25, -2.6), V(-1.0, 1.26, -2.6), 46);
      const up = smooth((f - 200) / 10), x = -0.72, z = -2.12, hx = 0.28, hy = 0.92 + 0.28 * up;
      st.pack = [x + hx, hy - 0.12, z + 0.08];
      actor('jamal', JAMAL, x, z, { expr: f > 250 ? 'nervous' : f > 200 ? 'stern' : 'neutral', facing: -0.2, look: f < 200 ? -0.5 : 0.1, hands: [handAt(-0.2, 0.82), handAt(hx, hy)] });
      st.focus = st.cam.pos.distanceTo(V(-0.6, 1.3, -2.2)); st.cInf = 3; st.flash = fin(); break;
    }
    case 3: { // Loser cleans the mini fridge.
      st.cam = still(V(1.2, 1.4, 1.6), V(1.22, 1.4, 1.4), V(1.6, 0.98, -2.5), V(1.62, 0.98, -2.5), 46);
      const T = V((FRIDGE.x0 + FRIDGE.x1) / 2 - 0.12, FRIDGE.y1 - 0.12, FRIDGE.zf + 0.02), x = 1.25, z = -2.05;
      actor('chris', CHRIS, x, z, { expr: 'grin', facing: 0.3, look: 0.4, hands: [handAt(-0.2, 0.82), f > 288 ? reach(x, z, T, st.cam.pos) : handAt(0.2, 0.82)] });
      st.focus = st.cam.pos.distanceTo(V(1.7, 0.9, -2.3)); st.cInf = 3; st.flash = fin(); break;
    }
    case 4: { // Jamal opens Fitnibz. Goal Presets, Bulking. Sort by Calories. Planters trail mix ... eight grams of protein.
      st.cam = camKeys([{ f: 343, pos: V(-1.05, 1.3, 1.1), look: V(-1.08, 0.95, -2.5), fov: 46 }, { f: 651, pos: V(-1.05, 1.29, 0.95), look: V(-1.08, 0.96, -2.5), fov: 45 }], f, 0);
      actor('jamal', JAMAL, CH.x, CH.z, { mode: 'sit', seat: CH.seat, prop: 'phone', expr: f > 600 ? 'grin' : f > 500 ? 'smile' : 'neutral', facing: 0, look: 0.1 });
      st.focus = st.cam.pos.distanceTo(V(CH.x, 0.9, CH.z)); st.flash = fin(0.6);
      st.cInf = f < 352 ? 3 : 3 + 12 * smooth((f - 352) / 12) * (1 - smooth((f - 630) / 12)); break;
    }
    case 5: { // Jamal wins the week.
      st.cam = still(V(-0.95, 1.35, 1.5), V(-0.95, 1.35, 1.35), V(-1.0, 1.0, -2.5), V(-1.0, 1.01, -2.5), 46);
      eat(B5, { facing: 0, look: 0.1 });
      st.focus = st.cam.pos.distanceTo(V(CH.x, 1.0, CH.z)); st.cInf = 3; st.flash = fin(); break;
    }
    case 6: { // Chris opens the mini fridge, closes it,
      st.cam = still(V(0.95, 1.38, 1.3), V(0.97, 1.38, 1.15), V(1.6, 0.92, -2.5), V(1.62, 0.92, -2.5), 46);
      const k = doorAt(f), x = 1.3, z = -2.2, onDoor = f >= 708;
      st.fridge = k;
      const recoil = f > 724 && f < 760 ? 1 : 0;
      actor('chris', CHRIS, x, z, { expr: f < 722 ? 'smile' : f < 764 ? 'shock' : 'dazed', facing: 0.3, look: 0.45, headTilt: recoil ? -6 : 0,
        hands: [recoil ? handAt(-0.05, 1.45) : handAt(-0.2, 0.82), onDoor ? reach(x, z, handleAt(k), st.cam.pos) : handAt(0.2, 0.82)] });
      st.kick = jolt(f, 726, 6);
      st.focus = st.cam.pos.distanceTo(V(1.7, 0.9, -2.3)); st.cInf = 3; st.flash = fin(); break;
    }
    case 7: { // and asks for a rematch.
      st.cam = still(V(-0.72, 1.38, 1.7), V(-0.72, 1.38, 1.55), V(-0.72, 1.02, -2.2), V(-0.72, 1.03, -2.2), 46);
      eat(B7, { facing: 0.35, look: 0.5 });
      actor('chris', CHRIS, -0.3, -1.45, { expr: 'nervous', facing: -0.4, look: -0.55, headTilt: 3 * Math.sin(f * 0.15), hands: [handAt(-0.22, 0.95), handAt(0.05, 1.15)] }, { flip: false });
      st.focus = st.cam.pos.distanceTo(V(-0.7, 1.1, -1.6)); st.cInf = 3; st.flash = fin(); break;
    }
  }
  return st;
}
