// Namaste, DiGiorno (Jan 2, 2027, cutting, Type B) — shot plan (30 fps, voice 30.35 s → N = 911). See PLAN.md.
// 1 wide studio: Lucia leads the class (arms up) · 2 back room: microwave dings, she opens the door and takes out the personal DiGiorno
// (680 CAL · 26g) · 3 studio: prayer hands, "listen to your bodies" · 4 MCU: hand on her stomach, pizza thought bubble ·
// 5 back room phone: search "personal pizza" → Goal Presets → Cutting → Sort by Protein → Vital Pursuit Cheese Lovers → Meets every filter ·
// 6 same framing: the Vital Pursuit pizza on the same plate, 680 → 360 CAL · 7 namaste bow, then a slice and a bite.
import { smooth, V, camKeys, handAt, lerp, clamp01, chewing, biteK, biteHand, EAT_ANG } from './kit.js';
import { BO, MW, TOP } from './world.js';
export const TOTAL = 911;
export const LUCIA = { jacket: '#2a9d8f', pants: '#22222e', boots: '#c98f6a', hat: 'pony', hair: '#2a1a14', tie2: '#ff7a6b', skin: '#c98f6a', collar: '#2a9d8f', nobuttons: true };
export const NORA = { jacket: '#f2c14e', pants: '#3b3f52', boots: '#7a4a2f', hat: 'hair', style: 'afro', hair: '#1d1416', skin: '#7a4a2f', collar: '#f2c14e', nobuttons: true };
export const GLEN = { jacket: '#4f8fd6', pants: '#3b3f52', boots: '#f1c9a5', hat: 'hair', style: 'curly', hair: '#8a8078', skin: '#f1c9a5', collar: '#4f8fd6', nobuttons: true };
export const SHOTS = [
  { id: 1, a: 0, b: 123 }, { id: 2, a: 124, b: 310 }, { id: 3, a: 311, b: 387 }, { id: 4, a: 388, b: 447 }, { id: 5, a: 448, b: 750 }, { id: 6, a: 751, b: 835 }, { id: 7, a: 836, b: 910 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
const basis = (cam, cx, cz) => { const th = Math.atan2(cam.pos.x - cx, cam.pos.z - cz); return { r: V(Math.cos(th), 0, -Math.sin(th)), n: V(Math.sin(th), 0, Math.cos(th)), th }; };
export const handWorld = (cam, cx, cz, dx, dy, depth = 0) => { const { r, n } = basis(cam, cx, cz); return V(cx + r.x * dx + n.x * depth, dy, cz + r.z * dx + n.z * depth); };
export function cardPt(cam, cx, cz, P) { const { r, n } = basis(cam, cx, cz), C = V(cx, 0, cz), d = P.clone().sub(cam.pos), t = n.dot(C.clone().sub(cam.pos)) / n.dot(d);
  const X = cam.pos.clone().addScaledVector(d, t); return [r.dot(X.clone().sub(C)), X.y]; }
const H = (p) => handAt(p[0], p[1]);
const lerp2 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
// ---- positions ----
export const SX = 0, SZ = -0.6;                     // Lucia on her mat in the studio
export const S1 = [-0.9, -1.55], S2 = [0.9, -1.55];
export const LX = BO + 0.02, LZ = -0.5;             // Lucia in the back room, in front of the counter
const MWC = V(BO + MW.x - 0.06, TOP + 0.03, MW.z);  // plate inside the microwave
const HANDLE = (open) => { const a = -1.15 * open, hx = MW.w - 0.155; return V(BO + MW.x - MW.w / 2 + Math.cos(a) * hx, TOP + MW.h / 2, MW.z + MW.d / 2 - Math.sin(a) * hx + 0.06); };
const REST = [[-0.2, 0.9], [0.2, 0.9]];
const PLATEH = [[-0.13, 1.02], [0.13, 1.02]];        // both hands under the plate at the chest
export const PLATE_ON = [BO - 0.42, TOP, -1.12];     // plate on the counter (left of Lucia)
export const PLATE_R = [BO + 0.4, TOP, -0.99];        // plate on the counter by her right hand (shot 7)
const BITES = [882];
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'studio', actors: [], cInf: 0, focus: 3, flash: 0, tint: 0, cam: null, mw: { open: 0, on: false }, plate: null, boxes: { dg: false, vp: false } };
  const still = (p0, l0, fov = 46, p1 = p0, l1 = l0) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p1, look: l1, fov }], f, 0);
  const put = (id, o, x, z, op) => st.actors.push({ id, o, view: 'front', x, y: 0, z, blob: 0.45, op: { mode: 'stand', seed: id.length * 5 + 2, expr: 'smile', facing: 0, ...op } });
  const onCard = (P, cx = LX, cz = LZ) => cardPt(st.cam, cx, cz, P);
  const plateAt = (hands, cx = LX, cz = LZ) => { const m = [(hands[0][0] + hands[1][0]) / 2, (hands[0][1] + hands[1][1]) / 2], w = handWorld(st.cam, cx, cz, m[0], m[1] - 0.012, 0.1); return [w.x, w.y, w.z]; };
  // yoga arms: 0 = rest, 1 = raised overhead (palms together)
  const arms = (k) => [H(lerp2(REST[0], [-0.08, 2.02], k)), H(lerp2(REST[1], [0.08, 2.02], k))];
  const flow = (f0) => smooth((f - f0) / 14) * (1 - smooth((f - f0 - 80) / 14));
  const pray = (k = 1) => [H(lerp2(REST[0], [-0.035, 1.22], k)), H(lerp2(REST[1], [0.035, 1.22], k))];
  const students = (hands, expr = 'smile') => { put('nora', NORA, S1[0], S1[1], { expr, hands: hands(1), look: 0.2 }); put('glen', GLEN, S2[0], S2[1], { expr, hands: hands(2), look: -0.2 }); };
  switch (s.id) {
    case 1: { // Lucia is cutting, and she teaches yoga all day on Saturdays.  (wide studio, the class raises arms)
      st.cam = still(V(0.1, 1.62, 4.7), V(0.1, 1.12, -1.3), 56, V(0.1, 1.6, 4.5));
      put('lucia', LUCIA, SX, SZ, { expr: f > 60 ? 'grin' : 'smile', hands: arms(flow(6)) });
      students((i) => arms(flow(i === 1 ? 12 : 16)));
      st.focus = st.cam.pos.distanceTo(V(SX, 1.2, SZ)); st.cInf = 0.8; break;
    }
    case 2: { // Between classes, she heats up a personal DiGiorno. Six hundred eighty calories, twenty-six grams of protein.
      st.set = 'back'; st.boxes.dg = true;
      st.cam = still(V(BO + 0.26, 1.32, 2.3), V(BO + 0.26, 1.0, -1.0), 50);
      const open = smooth((f - 198) / 12); st.mw = { open, on: f < 188 };
      const rHandle = onCard(HANDLE(open)), tap = f < 186 ? 0.012 * Math.sin(f * 0.9) : 0;
      let hL = REST[0], hR = [0.18, 0.93 + tap], plate = null, expr = 'neutral';
      const inMw = lerp2(onCard(MWC), onCard(MWC), 0), pL = [inMw[0] - 0.1, inMw[1] + 0.01], pR = [inMw[0] + 0.1, inMw[1] + 0.01];
      const held = V(...plateAt(PLATEH)), pk = smooth((f - 222) / 12), pc = MWC.clone().lerp(held, pk), rim = onCard(V(pc.x + 0.11, pc.y + 0.01, pc.z));
      if (f < 186) { hR = [0.2, 0.93 + tap]; expr = 'neutral'; }
      else if (f < 196) hR = lerp2([0.2, 0.93], rHandle, smooth((f - 186) / 9));
      else if (f < 212) hR = rHandle;
      else if (f < 222) hR = lerp2(rHandle, rim, smooth((f - 212) / 9));
      else { hR = rim; plate = pc; hL = lerp2(REST[0], PLATEH[0], smooth((f - 226) / 10)); }
      if (plate) st.plate = { p: [plate.x, plate.y, plate.z], kind: 'dg', ry: 0 };
      if (f >= 186) expr = f > 240 ? 'grin' : 'smile';
      put('lucia', LUCIA, LX, LZ, { expr, look: f < 240 ? 0.45 : 0, facing: f < 240 ? 0.15 : 0, hands: [H(hL), H(hR)] });
      st.focus = st.cam.pos.distanceTo(V(LX, 1.3, LZ)); st.cInf = 1.2; break;
    }
    case 3: { // She tells her class to listen to their bodies.  (studio, prayer hands, class eyes closed)
      st.cam = still(V(0.0, 1.5, 4.0), V(0.0, 1.1, -1.1), 54, V(0.0, 1.49, 3.88));
      const k = smooth((f - 316) / 10);
      put('lucia', LUCIA, SX, SZ, { expr: 'smile', hands: pray(k), headTilt: 3 * Math.sin(f * 0.12) });
      students(() => pray(smooth((f - 324) / 10)), 'relief');
      st.focus = st.cam.pos.distanceTo(V(SX, 1.3, SZ)); st.cInf = 1.0; break;
    }
    case 4: { // Hers keeps saying pizza.  (MCU Lucia: hand on stomach, growl; pizza thought bubble)
      st.cam = still(V(0.05, 1.45, 2.05), V(0.0, 1.2, -0.6), 48, V(0.05, 1.45, 1.92));
      const belly = smooth((f - 392) / 8), gr = f >= 404 && f < 420 ? Math.sin((f - 404) * 0.9) * 3 : 0;
      put('lucia', LUCIA, SX, SZ, { expr: f > 412 ? 'nervous' : 'smile', look: f > 412 ? 0.3 : 0, headTilt: gr - 4 * belly,
        hands: [H(lerp2([-0.035, 1.22], [-0.2, 0.9], belly)), H(lerp2([0.035, 1.22], [0.05, 1.0], belly))] });
      st.focus = st.cam.pos.distanceTo(V(SX, 1.45, SZ)); st.cInf = 1.6; break;
    }
    case 5: { // So she opens Fitnibz ... thirty-three grams of protein.  (back room, phone; DiGiorno on the counter)
      st.set = 'back'; st.boxes.dg = true; st.mw = { open: 1, on: false };
      st.plate = { p: PLATE_ON, kind: 'dg', ry: 0 };
      st.cam = still(V(LX - 0.36, 1.32, 2.3), V(LX - 0.36, 1.0, -1.0), 50, V(LX - 0.36, 1.32, 2.2));
      put('lucia', LUCIA, LX, LZ, { prop: 'phone', overHead: true, expr: f > 700 ? 'grin' : f > 600 ? 'smile' : 'neutral', look: 0.05, facing: -0.05, hands: [H([-0.1, 0.94]), H([0.1, 0.98])] });
      st.focus = st.cam.pos.distanceTo(V(LX, 1.3, LZ)); st.cInf = f < 458 ? 1.3 : 1.3 + 9 * smooth((f - 458) / 12) * (1 - smooth((f - 738) / 10)); break;
    }
    case 6: { // Same little pizza. About half the calories.  (same framing as shot 2's end: the Vital Pursuit pizza on the same plate)
      st.set = 'back'; st.boxes.vp = true;
      st.cam = still(V(BO + 0.2, 1.32, 2.15), V(BO + 0.2, 1.0, -1.0), 50);
      const up = smooth((f - 756) / 10), hands = [lerp2(PLATEH[0], [-0.13, 1.12], up), lerp2(PLATEH[1], [0.13, 1.12], up)];
      const pw = plateAt(hands); st.plate = { p: pw, kind: 'vp', ry: 0 };
      put('lucia', LUCIA, LX, LZ, { expr: f > 790 ? 'grin' : 'smile', look: -0.1, hands: [H(hands[0]), H(hands[1])] });
      st.focus = st.cam.pos.distanceTo(V(LX, 1.3, LZ)); st.cInf = 1.2; break;
    }
    case 7: { // Namaste. Also, pizza.  (prayer-hands bow, then she takes a slice from the plate on the counter and bites)
      st.set = 'back'; st.boxes.vp = true;
      st.cam = still(V(LX + 0.12, 1.34, 2.08), V(LX + 0.12, 1.04, -1.0), 50);
      const take = f >= 870;
      st.plate = { p: PLATE_R, kind: 'vp', ry: 0.6, cut: take ? 1 : 0 };
      const bow = smooth((f - 840) / 6) * (1 - smooth((f - 860) / 6));
      const slicePt = onCard(V(PLATE_R[0] - 0.02, TOP + 0.05, PLATE_R[2] + 0.06));
      const eop = { mode: 'stand', seed: 7, prop: take ? 'pslice' : null, propAng: EAT_ANG * 0.6, overHead: true, barLeft: f >= BITES[0] + 4 ? 0.62 : 1 };
      const sliceRest = [0.2, 1.08];
      let hR;
      if (f < 862) hR = H(lerp2(REST[1], [0.035, 1.22], smooth((f - 838) / 5)));
      else if (f < 870) hR = H(lerp2([0.035, 1.22], slicePt, smooth((f - 862) / 7)));
      else if (f < 876) hR = H(lerp2(slicePt, sliceRest, smooth((f - 870) / 6)));
      else hR = biteHand(LUCIA, eop, biteK(f, BITES), sliceRest, 'pslice', eop.propAng);
      const hL = f < 862 ? H(lerp2(REST[0], [-0.035, 1.22], smooth((f - 838) / 5))) : H(lerp2([-0.035, 1.22], REST[0], smooth((f - 862) / 8)));
      const k = biteK(f, BITES);
      put('lucia', LUCIA, LX, LZ, { ...eop, expr: bow > 0.3 ? 'relief' : k > 0.6 ? 'shock' : chewing(f, BITES) ? 'smile' : 'grin', headTilt: 0, look: f > 864 && f < 872 ? -0.4 : 0, hands: [hL, hR], nod: 14 * bow });
      st.focus = st.cam.pos.distanceTo(V(LX, 1.35, LZ)); st.cInf = 1.2; break;
    }
  }
  return st;
}
