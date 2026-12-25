// Mom Speaks Fluent "Just a Little" — shot plan (30 fps). Diabetes · subtitled "translation" of a mom's food-pushing phrases on her porch.
// Ray (recurring "Uncle Ray": 50s, stocky, salt-and-pepper beard, navy quarter-zip, glasses) is leaving; Mom (new: 70s, short white curls,
// pink cardigan, mint apron with flour, pearl earrings) keeps loading his arms at the door: half a pie → the whole cookie tin → a "light"
// foil tray (stack teeters). Ray on the porch bench: Fitnibz Filters → Health → Diabetes → search "cookies" → Voortman Zero Sugar Oatmeal
// (80 cal · 0g sugar) → "A good fit for you". Next Sunday: Ray brings his own box; "Just a little?" "Just a little." → he's keeping the box.
import { smooth, V, camKeys, blinkAt, handAt, lerp, clamp01 } from './kit.js';
import { PLATE_R, PLATE_H, TIN_R, TIN_H, TRAY, BENCH, VBOX } from './world.js';
export const TOTAL = 1005;
export const RAY = { jacket: '#22305a', pants: '#4a4f5e', boots: '#3b2a24', hat: 'hair', hair: '#8d8780', beard: '#9a958f', glasses: true, build: 'stout', skin: '#c68a5e', qzip: true };
export const MOM = { jacket: '#f2a7bf', pants: '#76688a', boots: '#5a4646', hat: 'hair', hair: '#f4f2ee', curls: true, pearls: true, skin: '#eab792', apron: '#9fd0c0' };
export const MS = 0.93;                                   // Mom's card scale
export const SHOTS = [
  { id: 1, a: 0, b: 148 }, { id: 2, a: 149, b: 272 }, { id: 3, a: 273, b: 390 }, { id: 4, a: 391, b: 470 },
  { id: 5, a: 471, b: 740 }, { id: 6, a: 741, b: 866 }, { id: 7, a: 867, b: 1004 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const MX = 0.0, MZ = -1.82;                        // Mom on the threshold, doorway behind her
export const RX = 0.66, RZ = -1.42;                       // Ray on the porch
export const SX = 1.98, SZ = BENCH.zf + 0.02;             // Ray seated on the bench (right end)
export const PH = 0.98;                                   // held plate height (bottom)
// world point -> hand target (card units) on a card at (cx, cz) with scale s, as seen from the camera
function planeHand(cam, cx, cz, px, py, pz, s = 1) {
  const c = cam.pos, t = (cz - c.z) / (pz - c.z);
  return handAt((c.x + (px - c.x) * t - cx) / s, (c.y + (py - c.y) * t) / s);
}
const mixH = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
const mix3 = (a, b, k) => a.map((v, i) => lerp(v, b[i], k));
export const camWide = (s, f) => camKeys([{ f: s.a, pos: V(0.25, 1.42, 3.1), look: V(0.25, 1.05, -1.6), fov: 46 }, { f: s.b, pos: V(0.25, 1.42, 2.95), look: V(0.25, 1.05, -1.6), fov: 46 }], f, 0);
export const camTwo = (s, f) => camKeys([{ f: s.a, pos: V(0.33, 1.38, 2.35), look: V(0.33, 1.1, -1.6), fov: 44 }, { f: s.b, pos: V(0.33, 1.38, 2.3), look: V(0.33, 1.1, -1.6), fov: 44 }], f, 0);
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'porch', actors: [], cInf: 1.0, focus: 4, kick: 0, flash: 0, tint: 0, cam: null, plate: null, stacked: 0, tin: null, tray: null, box: null, wob: 0 };
  const put = (id, o, x, z, op, extra = {}) => st.actors.push({ id, o, view: 'front', x, y: 0, z, blob: 0.45, ...extra, op: { mode: 'stand', seed: id.length * 7 + 3, blink: blinkAt(f, id.length), facing: 0, look: 0, expr: 'smile', ...op } });
  const fin = (k = 0.4) => (s.a === 0 ? 0 : f < s.a + 5 ? k * (1 - (f - s.a) / 5) : 0);
  const rest = [handAt(-0.22, 0.84), handAt(0.22, 0.84)];
  const mRest = [handAt(-0.2, 0.84), handAt(0.2, 0.84)];
  const ray = (op, x = RX, z = RZ) => put('ray', RAY, x, z, op);
  const mom = (op, x = MX, z = MZ) => put('mom', MOM, x, z, op, { scale: MS });
  // rim grips (card units) for an item of half-width hw centred at world point P, seen on the card at (cx, cz)
  const grips = (cam, cx, cz, P, hw, dy, sc = 1) => [planeHand(cam, cx, cz, P[0] - hw, P[1] + dy, P[2], sc), planeHand(cam, cx, cz, P[0] + hw, P[1] + dy, P[2], sc)];
  const rayPlate = [RX, PH, RZ + 0.15];
  switch (s.id) {
    case 1: { // Ray has type 2 diabetes, and his mom speaks fluent "just a little." (wide porch: Ray steps out, Mom in the doorway)
      const cam = camWide(s, f); st.cam = cam;
      const k = smooth((f - 4) / 34), x = lerp(0.3, RX, k), z = lerp(-1.66, RZ, k), walking = f > 4 && f < 38;
      ray({ mode: walking ? 'stroll' : 'stand', phase: f / 24, expr: f > 110 ? 'nervous' : 'smile', facing: f > 60 ? -0.35 : 0.1, look: f > 60 ? -0.5 : 0.1, hands: walking ? undefined : rest }, x, z);
      mom({ expr: 'grin', facing: 0.35, look: 0.55, hands: f > 112 && f < 140 ? [mRest[0], handAt(0.3, 1.1 + 0.04 * Math.sin((f - 112) * 0.5))] : mRest });
      st.focus = cam.pos.distanceTo(V(0.35, 1.2, -1.6)); break;
    }
    case 2: { // "Take just a little pie." Translation: half the pie. (Mom hands him the half-pie plate, hand to hand)
      const cam = camTwo(s, f); st.cam = cam;
      const momPlate = [MX + 0.02, PH + 0.02, MZ + 0.15];
      const k = smooth((f - 172) / 24), P = mix3(momPlate, rayPlate, k);
      st.plate = P;
      const mG = grips(cam, MX, MZ, P, PLATE_R + 0.03, 0.012, MS), rG = grips(cam, RX, RZ, P, PLATE_R + 0.03, 0.012);
      const mRel = clamp01((f - 191) / 8), rGrab = clamp01((f - 176) / 8);
      mom({ expr: f > 200 ? 'grin' : 'smile', facing: 0.3, look: 0.5, hands: [mixH(mG[0], mRest[0], smooth(mRel)), mixH(mG[1], mRest[1], smooth(mRel))] });
      ray({ expr: f > 236 ? 'nervous' : 'smile', facing: -0.3, look: f > 236 ? 0.1 : -0.5, hands: [mixH(rest[0], rG[0], smooth(rGrab)), mixH(rest[1], rG[1], smooth(rGrab))] });
      st.focus = cam.pos.distanceTo(V(0.33, 1.2, -1.6)); st.flash = fin(); break;
    }
    case 3: { // "Just one cookie." Translation: the whole tin. (Mom sets the whole tin on the pie in his arms)
      const cam = camTwo(s, f); st.cam = cam; st.plate = rayPlate;
      const top = [RX, PH + PLATE_H + 0.045, RZ + 0.15], held = [MX + 0.03, 1.02, MZ + 0.15];
      const k = smooth((f - 292) / 20), lift = Math.sin(Math.PI * k) * 0.06, T = mix3(held, top, k); T[1] += lift;
      if (f >= 312) st.stacked = 1; else st.tin = T;
      const TP = f >= 312 ? top : T, mG = grips(cam, MX, MZ, [TP[0], TP[1], TP[2]], TIN_R + 0.01, 0.05, MS), mRel = smooth((f - 314) / 8);
      mom({ expr: f > 320 ? 'grin' : 'smile', facing: 0.3, look: 0.5, hands: [mixH(mG[0], mRest[0], mRel), mixH(mG[1], mRest[1], mRel)] });
      const rG = grips(cam, RX, RZ, rayPlate, PLATE_R + 0.03, 0.012), sag = f >= 312 && f < 322 ? 0.012 * Math.sin((f - 312) / 10 * Math.PI) : 0;
      if (sag) { st.plate = [RX, PH - sag, RZ + 0.15]; }
      ray({ expr: f > 330 ? 'dazed' : 'nervous', facing: -0.25, look: f > 330 ? 0 : -0.4, hands: rG.map((h) => [h[0], h[1] + sag / 0.00216]) });
      st.focus = cam.pos.distanceTo(V(0.33, 1.2, -1.6)); st.flash = fin(); break;
    }
    case 4: { // "I made them light." She did not. (foil tray on top; the stack teeters)
      const cam = camTwo(s, f); st.cam = cam; st.plate = rayPlate; st.stacked = 1;
      const trayTop = [RX, PH + PLATE_H + 0.045 + TIN_H + 0.008, RZ + 0.15], held = [MX + 0.03, 1.05, MZ + 0.15];
      const k = smooth((f - 400) / 20), T = mix3(held, trayTop, k); T[1] += Math.sin(Math.PI * k) * 0.07;
      if (f >= 420) st.stacked = 2; else st.tray = T;
      const TP = f >= 420 ? trayTop : T, mG = grips(cam, MX, MZ, TP, TRAY.w / 2 + 0.01, 0.03, MS), mRel = smooth((f - 422) / 8);
      mom({ expr: 'grin', facing: 0.3, look: f > 430 ? 0.2 : 0.5, hands: [mixH(mG[0], mRest[0], mRel), mixH(mG[1], mRest[1], mRel)] });
      // slow wobble (24-frame period, damped) of tin + tray about the plate top
      const t = f - 434, wob = t >= 0 ? 0.075 * Math.sin(t / 24 * Math.PI * 2) * Math.exp(-t / 40) : 0; st.wob = wob;
      const rG = grips(cam, RX, RZ, rayPlate, PLATE_R + 0.03, 0.012);
      ray({ expr: f > 434 ? 'shock' : 'nervous', facing: -0.15, look: 0, headTilt: -wob * 40, hands: rG });
      st.focus = cam.pos.distanceTo(V(0.33, 1.2, -1.6)); st.flash = fin(); break;
    }
    case 5: { // So Ray opens Fitnibz … zero grams of sugar. (Ray seated on the bench, the stack beside him; phone overlay on the left)
      st.cam = camKeys([{ f: s.a, pos: V(1.55, 1.18, 2.35), look: V(1.55, 0.86, -1.6), fov: 46 }, { f: s.b, pos: V(1.55, 1.17, 2.25), look: V(1.55, 0.86, -1.6), fov: 46 }], f, 0);
      st.plate = [1.42, BENCH.top, -1.76]; st.stacked = 2;
      const R0 = [0.24, 0.66], Pk = [0.21, 0.5], U = [0.17, 0.8];   // rest, trouser pocket, phone up
      const ph = f >= 497 && f <= 727;
      const handP = f < 484 ? R0 : f < 494 ? mixH(R0, Pk, smooth((f - 484) / 10)) : f < 497 ? Pk : f < 509 ? mixH(Pk, U, smooth((f - 497) / 12))
        : f < 712 ? U : f < 724 ? mixH(U, Pk, smooth((f - 712) / 12)) : f < 731 ? Pk : mixH(Pk, R0, smooth((f - 731) / 10));
      ray({ mode: 'sit', seat: BENCH.top, prop: ph ? 'phone' : null, expr: f > 668 ? 'grin' : f > 560 ? 'smile' : 'neutral', facing: ph ? 0.15 : -0.05, look: ph || (f > 484 && f < 740) ? 0.45 : 0,
        hands: [handAt(-0.24, 0.66), handAt(...handP)] }, SX, SZ);
      st.focus = st.cam.pos.distanceTo(V(SX, 1.0, SZ)); st.flash = fin(); break;
    }
    case 6: { // Next Sunday, he brings his own box. Mom: "Just a little?" (wide: Ray at the door with his box, Mom comes out)
      const cam = camWide(s, f); st.cam = cam;
      const k = smooth((f - 748) / 30), x = lerp(0.86, RX, k), walking = f > 748 && f < 778;
      const B = [x, 0.86, RZ + 0.15]; st.box = [B[0], B[1], B[2]];
      const g = grips(cam, x, RZ, B, VBOX.w / 2 + 0.008, 0.16);
      ray({ mode: walking ? 'stroll' : 'stand', phase: f / 24, expr: f > 790 ? 'grin' : 'smile', facing: walking ? -0.2 : f > 820 ? -0.3 : 0, look: f > 820 ? -0.4 : 0, hands: g }, x, RZ);
      const mk = smooth((f - 770) / 30), mz = lerp(-2.7, MZ, mk), mw = f > 770 && f < 800;
      const reach = smooth((f - 838) / 10) * (1 - smooth((f - 860) / 6));
      const tgt = planeHand(cam, MX, MZ, RX - VBOX.w / 2 - 0.06, 1.05, RZ + 0.15, MS);
      mom({ mode: mw ? 'stroll' : 'stand', phase: f / 26, expr: f > 830 ? 'smile' : 'grin', facing: 0.3, look: 0.5, hands: mw ? undefined : [mRest[0], mixH(mRest[1], tgt, reach * 0.8)] }, MX, mz);
      st.focus = cam.pos.distanceTo(V(0.35, 1.2, -1.6)); st.flash = fin(); break;
    }
    case 7: { // Ray: "Just a little." Translation: he's keeping the box. (two-shot: he hugs the box; Mom's eyebrow goes up)
      const cam = camTwo(s, f); st.cam = cam;
      const hug = smooth((f - 912) / 10), sway = hug * 0.08 * Math.sin((f - 912) / 30 * Math.PI * 2);
      const B = [RX, lerp(0.86, 0.91, hug), RZ + lerp(0.15, 0.11, hug)]; st.box = [B[0], B[1], B[2], sway * 0.5, 0];
      const g = grips(cam, RX, RZ, B, VBOX.w / 2 + 0.008 - 0.03 * hug, lerp(0.16, 0.2, hug));
      ray({ expr: f > 912 ? 'grin' : 'smile', facing: f > 912 ? 0 : -0.3, look: f > 912 ? 0 : -0.4, headTilt: f > 912 ? 6 * hug + 40 * sway : 0, hands: g });
      mom({ expr: f > 900 ? 'skeptic' : 'smile', facing: 0.3, look: 0.5, headTilt: f > 905 ? -4 : 0, hands: f > 925 ? [mRest[0], handAt(0.16, 1.02)] : mRest });
      st.focus = cam.pos.distanceTo(V(0.33, 1.2, -1.6)); st.flash = fin(); break;
    }
  }
  return st;
}
