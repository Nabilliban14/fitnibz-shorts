// Touchdown in Aisle Seven — shot plan (30 fps). Anti-inflammatory, SPORTS-COMMENTARY format. Snack aisle 7 at an H-E-B.
// Tasha (new: royal-blue track jacket, topknot) is eating anti-inflammatory this month. Play-by-play: the cheese-puff display
// "comes in hard", she fakes left, pulls out Fitnibz (Tags → Attributes: Anti-Inflammatory → Wonderful Pistachios, 160 cal; locator:
// Lincoln Heights Market H-E-B, In Produce, A11), sprints the whole store to the produce corner, TOUCHDOWN (bag held high). Replay:
// cheese puffs in the cart (there since shot 1). Ruling on the field: they're for her husband. The call stands.
import { smooth, easeOut, backOut, V, camKeys, blinkAt, jolt, handAt, lerp, clamp01 } from './kit.js';
import { DISP, BIN, PIST0 } from './world.js';
export const TOTAL = 810;
export const TASHA = { jacket: '#2456b8', pants: '#1f2937', boots: '#f4f1ea', hat: 'hair', style: 'topknot', hair: '#16110e', skin: '#6e4329', collar: '#ffffff', nobuttons: true };
export const SHOTS = [
  { id: 1, a: 0, b: 62 }, { id: 2, a: 63, b: 126 }, { id: 3, a: 127, b: 195 }, { id: 4, a: 196, b: 228 }, { id: 5, a: 229, b: 514 },
  { id: 6, a: 515, b: 566 }, { id: 7, a: 567, b: 602 }, { id: 8, a: 603, b: 703 }, { id: 9, a: 704, b: 776 }, { id: 10, a: 777, b: 809 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
const rightOf = (cam) => { const d = cam.look.clone().sub(cam.pos); d.y = 0; d.normalize(); return V(-d.z, 0, d.x); };
const toCam = (cam, C) => { const d = cam.pos.clone().sub(V(C[0], 0, C[1])); d.y = 0; return d.normalize(); };
const handFor = (cam, C, P) => { const r = rightOf(cam); return [(P[0] - C[0]) * r.x + (P[2] - C[1]) * r.z, P[1]]; };
const handWorld = (cam, C, dx, dy, fwd = 0.08) => { const r = rightOf(cam), t = toCam(cam, C); return [C[0] + r.x * dx + t.x * fwd, dy, C[1] + r.z * dx + t.z * fwd]; };
export const RX = -0.15;                     // her running line (clear of the display at x 0.3..0.94 and the bin at x -1.36..-0.64)
/** crossing: cart z over the store (shot 6 and its replay) */
export const crossZ = (t) => lerp(-4.0, 6.0, smooth((t - 517) / 44));
export const CROSS_CAM = { pos: V(0.75, 1.55, 9.8), look: V(0.0, 1.0, -3), fov: 44 };
const TD = [-0.18, 5.45];                     // Tasha's touchdown mark (beside the pistachio bin), cart parked at [RX, 6.0]
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'aisle', actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, cart: [-0.05, -2.0, 0], hop: 0, pist: null, replay: false };
  const put = (op, x, z, extra = {}) => st.actors.push({ id: 'tasha', o: TASHA, view: 'front', x, y: 0, z, blob: 0.45, ...extra, op: { mode: 'stand', seed: 11, facing: 0, expr: 'smile', ...op } });
  const push = [handAt(-0.22, 0.97), handAt(0.22, 0.97)];
  const pusher = (cx, cz, op) => { st.cart = [cx, cz, 0]; put({ hands: push, ...op }, cx, cz - 0.62); };
  const still = (p0, l0, fov = 46, creep = 0) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p0.clone(), look: l0.clone(), fov }], f, creep);
  const fin = (k = 0.4) => (s.a === 0 ? 0 : f < s.a + 5 ? k * (1 - (f - s.a) / 5) : 0);
  switch (s.id) {
    case 1: { // And Tasha is in aisle seven! (wide down the aisle, she pushes her cart toward us)
      st.cam = still(V(0.1, 1.6, 3.0), V(0, 1.05, -5), 50);
      const cz = lerp(-4.2, -2.0, smooth(f / 62));
      pusher(-0.05, cz, { mode: 'stroll', phase: f / 14, expr: 'grin', look: 0.1 });
      st.focus = 5.5; st.cInf = 0.6; break;
    }
    case 2: { // She's eating anti-inflammatory this month, (medium, she rolls to a stop; player lower third)
      st.cam = still(V(0.15, 1.5, 1.2), V(0, 1.15, -2.0), 46);
      const k = smooth((f - 63) / 34), cz = lerp(-2.0, -1.25, k);
      pusher(-0.05, cz, { mode: k < 0.98 ? 'stroll' : 'stand', phase: f / 14, expr: 'smile', look: 0.15 });
      st.focus = 3.1; st.cInf = 1.0; st.flash = fin(); break;
    }
    case 3: { // and the cheese puffs are coming in hard. (the puff display on the right, its top bags hopping toward her)
      st.cam = still(V(-0.95, 1.5, 2.3), V(0.2, 1.1, -1.35), 50, 0.0004); st.hideSign = true;
      st.hop = smooth((f - 150) / 12);
      pusher(-0.05, -1.25, { expr: f > 160 ? 'nervous' : 'neutral', facing: 0.4, look: 0.7 });
      st.focus = st.cam.pos.distanceTo(V(0.3, 1.0, -1.3)); st.cInf = 1.2; st.flash = fin(); break;
    }
    case 4: { // She fakes left. (front: a quick juke with the cart, then back)
      st.cam = still(V(0.05, 1.5, 1.7), V(0, 1.1, -2.2), 46);
      st.hop = 1;
      st.hideSign = true; const out = smooth((f - 200) / 6) * (1 - smooth((f - 213) / 8)), dx = -0.32 * out;
      pusher(-0.05 + dx, -1.25, { expr: f > 204 ? 'grin' : 'stern', facing: -0.5 * out, look: -0.6 * out + 0.2, headTilt: 6 * out });
      st.focus = st.cam.pos.distanceTo(V(0, 1.4, -1.87)); st.cInf = 1.2; st.flash = fin(); break;
    }
    case 5: { // She pulls out Fitnibz! … locator says produce, A eleven. (Tasha right third with her phone; the phone overlay left)
      st.cam = still(V(-0.42, 1.42, 1.05), V(-0.42, 1.18, -2.4), 46); st.hideSign = true;
      st.hop = 1; st.cart = [-0.05, -1.25, 0];
      const d = backOut((f - 231) / 7, 1.5);
      put({ prop: f >= 234 ? 'phone' : null, expr: f > 395 ? 'grin' : 'smile', look: -0.35, facing: -0.15, hands: [handAt(-0.22, 0.97), handAt(lerp(0.22, 0.2, d), lerp(0.97, 1.16, d))] }, -0.05, -1.87);
      st.focus = st.cam.pos.distanceTo(V(-0.05, 1.4, -1.87)); st.flash = fin();
      st.cInf = 1.2 + 7 * smooth((f - 238) / 10) * (1 - smooth((f - 500) / 12)); break;
    }
    case 6: { // She crosses the whole store. (from the produce end: she sprints the length of the aisle toward us)
      st.cam = camKeys([{ f: s.a, ...CROSS_CAM }, { f: s.b, ...CROSS_CAM }], f, 0);
      const cz = crossZ(f), run = cz > -3.9 && cz < 5.95;
      pusher(RX, cz, { mode: run ? 'stroll' : 'stand', phase: f / 6, expr: 'grin', look: 0 });
      st.hideSign = false; st.focus = 8; st.cInf = 0.4; st.flash = fin(); break;
    }
    case 7: { // Touchdown! (she steps to the bin, grabs a bag with her left hand and spikes it up high)
      const cam = still(V(-0.55, 1.55, 10.2), V(-0.72, 1.15, 5.4), 48, 0.0005); st.cam = cam; st.hideSign = true;
      st.cart = [RX, 6.0, 0];
      const k = smooth((f - 567) / 8), C = [lerp(RX, TD[0], k), lerp(5.38, TD[1], k)];
      const grab = handFor(cam, C, [PIST0[0] + 0.02, PIST0[1] + 0.06, PIST0[2]]);
      const reach = smooth((f - 571) / 5), lift = easeOut((f - 578) / 8);
      const rest = [-0.24, 0.9], up = [-0.34, 1.5];
      let hL = [lerp(rest[0], grab[0], reach), lerp(rest[1], grab[1], reach)];
      if (f >= 578) hL = [lerp(grab[0], up[0], lift), lerp(grab[1], up[1], lift)];
      const hR = f >= 580 ? [lerp(0.24, 0.3, lift), lerp(0.9, 1.2, lift)] : [0.24, 0.9];
      put({ overHead: true, expr: f >= 578 ? 'grin' : 'smile', look: f < 578 ? -0.6 : 0.1, facing: f < 578 ? -0.3 : 0, hands: [handAt(...hL), handAt(...hR)] }, ...C);
      if (f >= 578) { const w = handWorld(cam, C, hL[0], hL[1] + 0.09); st.pist = { p: w, ry: Math.atan2(cam.pos.x - C[0], cam.pos.z - C[1]) }; }
      st.kick = jolt(f, 588, 6);
      st.focus = cam.pos.distanceTo(V(C[0], 1.4, C[1])); st.cInf = 1.0; st.flash = f >= 586 && f < 590 ? 0.5 * (1 - (f - 586) / 4) : fin(); break;
    }
    case 8: { // Wait, we're going to the replay. Cheese puffs in the cart? (slow-motion replay of the sprint, broadcast zoom on the cart)
      st.replay = true; st.hideSign = true;
      const t = 521 + (f - 603) * 0.22;
      const cz = crossZ(t);
      st.cam = { pos: CROSS_CAM.pos.clone(), look: V(RX, 0.95, -1.2), fov: 30, roll: 0 };
      pusher(RX, cz, { mode: 'stroll', phase: t / 6, expr: 'grin', look: 0 });
      st.focus = 9; st.cInf = 0.4; st.flash = f < 607 ? 0.7 * (1 - (f - 603) / 4) : 0; break;
    }
    case 9: case 10: { // Ruling on the field: they're for her husband. / The call stands. (she shrugs, bag in hand; ref card, stamp)
      const cam = camKeys([{ f: 704, pos: V(-0.6, 1.55, 10.0), look: V(-0.72, 1.15, 5.45), fov: 48 }, { f: 809, pos: V(-0.62, 1.54, 9.7), look: V(-0.72, 1.16, 5.45), fov: 48 }], f, 0); st.cam = cam; st.hideSign = true;
      st.cart = [RX, 6.0, 0];
      const sh = s.id === 9 ? smooth((f - 748) / 8) * (1 - smooth((f - 770) / 8)) : 0;
      const hL = [lerp(-0.34, -0.42, sh), lerp(1.34, 1.42, sh)], hR = [lerp(0.3, 0.42, sh), lerp(1.0, 1.22, sh)];
      put({ overHead: true, expr: s.id === 10 ? 'grin' : f > 745 ? 'smile' : 'neutral', look: 0.05, headTilt: 7 * sh, hands: [handAt(...hL), handAt(...hR)] }, ...TD);
      const w = handWorld(cam, TD, hL[0], hL[1] + 0.09); st.pist = { p: w, ry: Math.atan2(cam.pos.x - TD[0], cam.pos.z - TD[1]) };
      st.focus = cam.pos.distanceTo(V(TD[0], 1.4, TD[1])); st.cInf = 1.0; st.flash = s.id === 9 ? fin(0.4) : 0; break;
    }
  }
  return st;
}
