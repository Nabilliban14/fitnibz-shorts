// High Noon, Soup Aisle — shot plan (30 fps). Heart, standoff format. Canned-soup aisle 12 at Walmart, western sunset grade.
// Walt (recurring heart lead: fedora, moustache, glasses) is watching his blood pressure. A can of Campbell's Chunky Classic
// Chicken Noodle (790 mg sodium per cup) stares him down from the shelf on his right. He draws his phone: Fitnibz Scan →
// "Fits 0 of your 1 needs" / "Misses: Heart". He holsters, reaches one shelf up to Chunky Healthy Request (410 mg, tagged
// heart-healthy), draws again → "A good fit for you", tosses it in his cart, and rides off into the sunset — pushing the cart
// at two miles an hour, one wheel squeaking.
import { smooth, easeOut, backOut, V, camKeys, blinkAt, jolt, handAt, lerp, clamp01 } from './kit.js';
import { HERO, BASKET } from './world.js';
export const TOTAL = 966;
export const WALT = { jacket: '#8a5a3a', pants: '#4a4f5c', boots: '#3b2a24', hat: 'fedora', hatCol: '#3b3f52', hair: '#d9d9de', skin: '#e2b08c', moustache: '#d9d9de', glasses: true, buttons: true, collar: '#f4f1ea' };
export const SHOTS = [
  { id: 1, a: 0, b: 65 }, { id: 2, a: 66, b: 193 }, { id: 3, a: 194, b: 280 }, { id: 4, a: 281, b: 340 }, { id: 5, a: 341, b: 375 },
  { id: 6, a: 376, b: 416 }, { id: 7, a: 417, b: 585 }, { id: 8, a: 586, b: 683 }, { id: 9, a: 684, b: 804 }, { id: 10, a: 805, b: 912 }, { id: 11, a: 913, b: 965 },
].map((s) => ({ ...s, set: 'aisle' }));
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const WX = 0.68, WZ = -3.0;                    // Walt's mark in the aisle (shelf on his right)
export const CART = [0.12, -3.1];                       // parked cart (handle on its +z side) on his left
export const CAN_A = [HERO.x, HERO.yA, HERO.z], CAN_B = [HERO.x, HERO.yB, HERO.z];
/** horizontal right vector of a camera */
const rightOf = (cam) => { const d = cam.look.clone().sub(cam.pos); d.y = 0; d.normalize(); return V(-d.z, 0, d.x); };
const toCam = (cam, C) => { const d = cam.pos.clone().sub(V(C[0], 0, C[1])); d.y = 0; return d.normalize(); };
/** hand (metres, card space) that touches world point P for a front card at C */
const handFor = (cam, C, P) => { const r = rightOf(cam); return [(P[0] - C[0]) * r.x + (P[2] - C[1]) * r.z, P[1]]; };
/** world point where a front card's hand (dx, dy) is (a little toward the camera so a held 3D object reads in front of the hand) */
const handWorld = (cam, C, dx, dy, fwd = 0.07) => { const r = rightOf(cam), t = toCam(cam, C); return [C[0] + r.x * dx + t.x * fwd, dy, C[1] + r.z * dx + t.z * fwd]; };
/** Walt's z on the ride-off: still until 812, then ~0.9 m/s (two miles an hour) toward the sunset at -z */
const WALK = (f) => -2.3 - 0.9 * Math.max(0, f - 812) / 30;
const mixH = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: s.set, actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, cart: [CART[0], CART[1], 0], canB: null, squeak: 0, weed: null };
  const walt = (op, x = WX, z = WZ) => st.actors.push({ id: 'walt', o: WALT, view: 'front', x, y: 0, z, blob: 0.45, op: { mode: 'stand', seed: 7, blink: blinkAt(f, 5), facing: 0, look: 0, expr: 'neutral', ...op } });
  const still = (p0, l0, fov = 46, creep = 0.0006) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p0.clone(), look: l0.clone(), fov }], f, creep); // slow creep: nothing static >= 0.6 s
  const fin = (k = 0.4) => (s.a === 0 ? 0 : f < s.a + 5 ? k * (1 - (f - s.a) / 5) : 0);
  const HIP = [0.22, 0.84], LHIP = [-0.22, 0.86];
  const twitch = (f0) => (f > f0 ? 0.015 * Math.sin((f - f0) * 0.9) * (Math.floor((f - f0) / 12) % 2) : 0);
  const canBInCart = () => [CART[0] + BASKET[0], BASKET[1], CART[1] + BASKET[2]];
  switch (s.id) {
    case 1: { // High noon, aisle twelve. (wide down the aisle to the sunset mural; Walt on his mark by his cart; tumbleweed rolls across)
      st.cam = still(V(0.15, 1.5, 2.6), V(0.25, 1.15, -6.0), 46);
      walt({ expr: 'neutral', hands: [handAt(...LHIP), handAt(...HIP)] });
      st.weed = [-0.95 + 1.9 * clamp01((f - 4) / 58), 0.17 + 0.05 * Math.abs(Math.sin(f * 0.35)), -0.6];
      st.focus = st.cam.pos.distanceTo(V(WX, 1.0, WZ)); st.cInf = 1.2; break;
    }
    case 2: { st.hideSign = true; // Walt's watching his blood pressure, and this aisle ain't big enough for the both of them. (medium; gun-hand twitch)
      st.cam = still(V(0.44, 1.4, -0.5), V(0.52, 1.22, -3.2), 46);
      walt({ expr: f > 150 ? 'stern' : 'neutral', look: f > 150 ? 0.35 : 0, facing: f > 150 ? 0.15 : 0, hands: [handAt(...LHIP), handAt(HIP[0] + 0.02, HIP[1] + twitch(150))] });
      st.focus = st.cam.pos.distanceTo(V(WX, 1.3, WZ)); st.cInf = 1.4; st.flash = fin(); break;
    }
    case 3: { // Across the way, a can of chunky chicken noodle. (reverse: the maroon can on the shelf, glaring back)
      st.cam = still(V(0.42, 1.5, -2.85), V(1.17, 1.24, -2.85), 42);
      st.focus = st.cam.pos.distanceTo(V(...CAN_A)); st.cInf = 3; st.flash = fin(); break;
    }
    case 4: { // Seven hundred ninety milligrams of sodium a cup. (closer on the can)
      st.cam = still(V(0.6, 1.42, -2.85), V(1.17, 1.28, -2.85), 42);
      st.focus = st.cam.pos.distanceTo(V(...CAN_A)); st.cInf = 4; st.flash = fin(); break;
    }
    case 5: { // (Walt's stare: brief reaction close-up)
      st.cam = still(V(0.62, 1.62, -1.45), V(0.66, 1.52, WZ), 44); st.hideSign = true;
      walt({ expr: 'stern', look: 0.4, facing: 0.15, hands: [handAt(...LHIP), handAt(HIP[0] + 0.02, HIP[1] + twitch(341))] });
      st.focus = st.cam.pos.distanceTo(V(WX, 1.65, WZ)); st.cInf = 4; st.flash = fin(); break;
    }
    case 6: { st.hideSign = true; // Walt draws first. (phone up from the hip, aimed at the can)
      st.cam = still(V(0.44, 1.4, -0.5), V(0.52, 1.22, -3.2), 46);
      const d = backOut((f - 389) / 6, 1.6);
      walt({ prop: f >= 391 ? 'phone' : null, expr: f > 393 ? 'grin' : 'stern', look: 0.35, facing: 0.15, hands: [handAt(...LHIP), handAt(lerp(HIP[0], 0.3, d), lerp(HIP[1], 1.12, d))] });
      st.kick = jolt(f, 393, 6);
      st.focus = st.cam.pos.distanceTo(V(WX, 1.3, WZ)); st.cInf = 1.4; st.flash = fin(); break;
    }
    case 7: { st.hideSign = true; // Fitnibz, scan. … Misses: heart. (Walt on the left third, the overlay phone on the right; his own phone hidden while it is up)
      st.cam = still(V(0.95, 1.4, -0.5), V(0.95, 1.22, -3.2), 46);
      walt({ prop: null, expr: f > 540 ? 'nervous' : 'stern', look: 0.4, facing: 0.15, hands: [handAt(...LHIP), handAt(0.3, 1.12)] });
      st.focus = st.cam.pos.distanceTo(V(WX, 1.3, WZ)); st.flash = fin();
      st.cInf = 1.4 + 7 * smooth((f - 417) / 10) * (1 - smooth((f - 566) / 10)); break;
    }
    case 8: { st.hideSign = true; // He holsters, reaches one shelf up, and draws again.
      // phone back to the hip pocket; the right hand reaches up to the top-shelf teal can, lifts it off, hands it to the left hand; phone drawn again
      const cam = still(V(-0.12, 1.42, -0.6), V(0.84, 1.18, -2.95), 48); st.cam = cam;
      const C = [WX, WZ], L = f - 586;
      const top = handFor(cam, C, [CAN_B[0] - 0.05, CAN_B[1] + 0.08, CAN_B[2]]);
      const M1 = [0.06, 1.16], M0 = [-0.04, 1.14], HOLD = [-0.16, 1.06];
      let h1 = [0.3, 1.12];
      if (L < 10) h1 = mixH([0.3, 1.12], HIP, smooth(L / 10));
      else if (L < 22) h1 = HIP;
      else if (L < 36) h1 = mixH(HIP, top, smooth((L - 22) / 14));
      else if (L < 40) h1 = top;
      else if (L < 52) h1 = mixH(top, M1, smooth((L - 40) / 12));
      else if (L < 60) h1 = mixH(M1, HIP, smooth((L - 52) / 8));
      else h1 = mixH(HIP, [0.32, 1.18], backOut((L - 60) / 6, 1.6));
      let h0 = LHIP;
      if (L >= 42 && L < 52) h0 = mixH(LHIP, M0, smooth((L - 42) / 10));
      else if (L >= 52) h0 = mixH(M0, HOLD, smooth((L - 54) / 8));
      if (L < 40) st.canB = CAN_B;
      else if (L < 52) st.canB = handWorld(cam, C, h1[0], h1[1] - 0.075);
      else st.canB = handWorld(cam, C, h0[0], h0[1] - 0.075);
      const phoneOn = L < 10 || L >= 61;
      walt({ prop: phoneOn ? 'phone' : null, expr: L > 64 ? 'grin' : 'stern', look: L > 12 && L < 50 ? 0.8 : 0.45, facing: 0.25, headTilt: L > 18 && L < 44 ? -8 : 0, hands: [handAt(...h0), handAt(...h1)] });
      st.kick = jolt(f, 652, 6);
      st.focus = st.cam.pos.distanceTo(V(WX + 0.2, 1.3, WZ)); st.cInf = 1.2; st.flash = fin(); break;
    }
    case 9: { st.hideSign = true; // Chunky Healthy Request. Four hundred ten. A good fit for you. (overlay phone on the right; then the can goes into the cart)
      const cam = camKeys([{ f: 684, pos: V(0.95, 1.4, -0.5), look: V(0.95, 1.2, -3.2), fov: 46 }, { f: 776, pos: V(0.95, 1.4, -0.48), look: V(0.95, 1.2, -3.2), fov: 46 },
        { f: 790, pos: V(0.42, 1.42, -0.45), look: V(0.42, 1.1, -3.2), fov: 48 }, { f: 804, pos: V(0.42, 1.42, -0.44), look: V(0.42, 1.1, -3.2), fov: 48 }], f, 0);
      st.cam = cam;
      const C = [WX, WZ], HOLD = [-0.16, 1.06];
      const over = handFor(cam, C, [CART[0] + BASKET[0], 1.02, CART[1] + BASKET[2]]);
      let h0 = HOLD, h1 = [0.12, 1.14];
      if (f >= 778) h1 = mixH([0.12, 1.14], HIP, smooth((f - 778) / 8));
      if (f >= 784) h0 = mixH(HOLD, [Math.max(over[0], -0.5), over[1]], smooth((f - 784) / 12));
      if (f < 797) st.canB = handWorld(cam, C, h0[0], h0[1] - 0.075);
      else { const w0 = handWorld(cam, C, h0[0], h0[1] - 0.075), k = clamp01((f - 797) / 6) ** 2, tgt = canBInCart(); st.canB = [lerp(w0[0], tgt[0], k), lerp(w0[1], tgt[1], k), lerp(w0[2], tgt[2], k)]; st.canBrz = 0.3 * (1 - k); }
      walt({ prop: null, expr: f > 760 ? 'grin' : f > 700 ? 'smile' : 'neutral', look: f < 784 ? 0.2 : -0.5, facing: f < 784 ? 0.1 : -0.2, hands: [handAt(...h0), handAt(...h1)] });
      st.focus = st.cam.pos.distanceTo(V(WX, 1.3, WZ)); st.flash = fin();
      st.cInf = 1.3 + 7 * smooth((f - 684) / 8) * (1 - smooth((f - 772) / 8)); break;
    }
    case 10: case 11: { // Walt rides off into the sunset. At two miles an hour. One wheel squeaking.
      // side view pushing the cart down the aisle toward the sunset mural at ~0.9 m/s; the can rides in the see-through basket
      const z = WALK(f);
      st.cart = [CART[0], z - 0.8, 0];
      st.canB = [CART[0] + BASKET[0], BASKET[1], z - 0.8 + BASKET[2]];
      const walking = f >= 812;
      if (s.id === 10) { st.hideSign = true; st.cam = still(V(0.72, 1.5, 0.7), V(-0.2, 1.0, -7.5), 50, 0); }
      else st.cam = camKeys([{ f: 913, pos: V(0.85, 0.95, -2.55), look: V(0.15, 0.6, -8.5), fov: 48 }, { f: 965, pos: V(0.85, 0.95, -2.55), look: V(0.15, 0.6, -8.5), fov: 48 }], f, 0);
      st.actors.push({ id: 'waltS', o: WALT, view: 'side', dir: [0.3, -1], x: CART[0], y: 0, z, blob: 0.4,
        op: { mode: walking ? 'march' : 'push', pushArms: true, pose: 0.35, stride: 0.5, stomp: 0.6, phase: walking ? (f - 812) / 22 : 0, seed: 7, expr: 'grin', blink: blinkAt(f, 5) } });
      st.squeak = walking ? (s.id === 11 ? 0.5 : 0.35) * Math.sin((f - 812) * 0.55) : 0;
      if (s.id === 10) st.weed = f > 840 ? [-0.95 + 1.9 * clamp01((f - 842) / 66), 0.17 + 0.05 * Math.abs(Math.sin(f * 0.35)), -8.0] : null;
      st.focus = s.id === 10 ? st.cam.pos.distanceTo(V(CART[0], 1.0, z - 0.4)) : st.cam.pos.distanceTo(V(CART[0] + 0.23, 0.1, z - 0.46));
      st.cInf = s.id === 10 ? 0.8 : 1.2; st.flash = fin(); break;
    }
  }
  return st;
}
