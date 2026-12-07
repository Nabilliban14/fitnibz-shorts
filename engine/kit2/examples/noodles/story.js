// The Noodle Cup Intervention — shot plan (30 fps). Home at x 0, clinic at x 100.
import { clamp01, smooth, easeOut, V, camKeys, blinkAt, jolt, handAt, biteK, chewing, biteHand, mouthAt, EAT_ANG } from './kit.js';
export const TOTAL = 970;
const JOE = { jacket: '#2a9d8f', pants: '#4a4f5c', boots: '#5a3b2a', hat: 'bald', hair: '#dedee3', skin: '#e0b088', build: 'stout', moustache: '#e6e6ea', glasses: true, collar: '#ffffff', buttons: true };
const GMA = { jacket: '#9b7fd1', pants: '#4a4f5c', boots: '#7a4a2f', hat: 'hair', hair: '#dedee3', skin: '#c99067', glasses: true, collar: '#fff1d6' };
const DOC = { jacket: '#ffffff', pants: '#4a5568', boots: '#2b2e36', hat: 'pony', hair: '#2a1a12', skin: '#a86d4a', collar: '#9fd4ff', lapel: true, glasses: true };
const C = 100, T = 0.77, SEATZ = -0.62, SEAT = 0.51;
export const CUP = [0.02, T, -0.15];
export const SHOTS = [
  { id: 1, a: 0, b: 101, set: 'clinic' }, { id: 2, a: 102, b: 169 }, { id: 3, a: 170, b: 285 }, { id: 4, a: 286, b: 378 },
  { id: 5, a: 379, b: 435 }, { id: 6, a: 436, b: 496 }, { id: 7, a: 497, b: 790 }, { id: 8, a: 791, b: 867 }, { id: 9, a: 868, b: 969 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: s.set || 'home', food: [], actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, cup: null, bowl: null };
  const joe = (op, x = 0, z = SEATZ) => st.actors.push({ id: 'joe', o: JOE, view: 'front', x, y: 0, z, blob: 0.4, op: { mode: 'sit', seat: SEAT, seed: 9, blink: blinkAt(f, 2), ...op } });
  const gma = (op, x, z = SEATZ) => st.actors.push({ id: 'gma', o: GMA, view: 'front', x, y: 0, z, blob: 0.4, op: { mode: 'sit', seat: SEAT, seed: 21, blink: blinkAt(f, 4), ...op } });
  const cam = (a, b, p0, p1, l, fov = 46) => camKeys([{ f: a, pos: p0, look: l, fov }, { f: b, pos: p1, look: l.clone(), fov }], f, 0);
  // noodle eating: fork from the cup to the mouth
  const JOP = { mode: 'sit', seat: SEAT, seed: 9, facing: 0, propAng: EAT_ANG };
  const slurp = (bites) => { const k = biteK(f, bites, 6, 7, 7); return { k, op: { prop: 'noodfork', propAng: EAT_ANG, hands: [handAt(-0.12, 0.8), biteHand(JOE, JOP, k, [0.2, 0.86], 'noodfork')], overHead: true, expr: k > 0.6 ? 'shock' : chewing(f, bites) ? 'smile' : 'grin' } }; };
  switch (s.id) {
    case 1: // the doctor: watch your blood pressure
      st.cam = cam(0, 101, V(C + 0.1, 1.5, 3.2), V(C + 0.1, 1.49, 3.0), V(C + 0.1, 1.05, -1.0), 48);
      joe({ expr: f < 70 ? 'neutral' : 'nervous', facing: 1, look: 0.5, hands: [handAt(-0.12, 0.6), handAt(0.12, 0.6)] }, C - 0.4, -0.52);
      st.actors.push({ id: 'doc', o: DOC, view: 'front', x: C + 0.65, y: 0, z: -1.25, op: { mode: 'stand', seed: 12, expr: 'smile', facing: -1, look: -0.5, blink: blinkAt(f, 5), wave: f > 40 && f < 90 ? 1 : 0 } });
      st.focus = st.cam.pos.distanceTo(V(C + 0.1, 1.2, -1.0)); st.cInf = 3; break;
    case 2: { // Joe's lunch: a noodle cup
      st.cam = cam(102, 169, V(0.15, 1.52, 2.75), V(0.15, 1.51, 2.6), V(0.02, 1.0, -0.5), 46);
      st.cup = { p: CUP }; const e = slurp([128, 150]);
      joe({ ...e.op, facing: 0, look: 0.2 });
      st.focus = st.cam.pos.distanceTo(V(0, 1.0, -0.4)); st.cInf = 4; st.flash = f < 107 ? 0.6 * (1 - (f - 102) / 5) : 0; break;
    }
    case 3: case 4: { // 1,190 mg sodium; half a day
      st.cam = s.id === 3 ? cam(170, 285, V(0.35, 1.45, 2.55), V(0.35, 1.44, 2.4), V(0.08, 0.98, -0.35), 45) : cam(286, 378, V(-0.25, 1.47, 2.6), V(-0.25, 1.46, 2.45), V(0.0, 1.0, -0.4), 45);
      st.cup = { p: CUP }; const e = slurp(s.id === 3 ? [176, 262] : [300, 350]);
      joe({ ...e.op, expr: s.id === 4 && f > 340 ? 'nervous' : e.op.expr, facing: 0, look: 0.1 });
      st.focus = st.cam.pos.distanceTo(V(0, 1.0, -0.3)); st.cInf = 5; st.kick = s.id === 3 ? jolt(f, 238, 5) : 0; break;
    }
    case 5: { // "a light snack": drinks the broth
      st.cam = cam(379, 435, V(0.15, 1.47, 2.55), V(0.15, 1.46, 2.4), V(0.02, 1.05, -0.4), 45);
      const up = smooth((f - 383) / 8) * (1 - smooth((f - 420) / 8)), m = mouthAt(JOE, JOP), rz = 0.6 * up;
      // cup base sits low-right of the mouth; tilted so the rim's inner edge meets the lips; hand on the cup body
      const base = [0.13 + (m.dx + 0.085 - 0.13) * up, T + (m.dy - 0.075 - T) * up];
      st.cup = { p: [base[0], base[1], SEATZ + 0.1 + 0.05 * up], rz };
      const hx = base[0] - Math.sin(rz) * 0.05, hy = base[1] + Math.cos(rz) * 0.05;
      joe({ expr: up > 0.6 ? 'shock' : 'grin', facing: 0, look: 0.2, hands: [handAt(-0.12, 0.8), handAt(hx, hy)], overHead: up > 0.05 });
      st.focus = st.cam.pos.distanceTo(V(0, 1.05, -0.5)); st.cInf = 5; break;
    }
    case 6: // Grandma: a salt lick
      st.cam = cam(436, 496, V(0.2, 1.55, 2.7), V(0.2, 1.54, 2.5), V(0.1, 1.1, -0.6), 48);
      st.cup = { p: CUP };
      joe({ expr: f > 470 ? 'nervous' : 'smile', facing: 1, look: 0.6, hands: [handAt(-0.12, 0.8), handAt(0.12, 0.8)] }, -0.1);
      st.actors.push({ id: 'gma', o: GMA, view: 'front', x: 0.75, y: 0, z: -0.95, blob: 0.45, op: { mode: 'stand', seed: 21, blink: blinkAt(f, 4), expr: f > 460 ? 'onebrow' : 'stern', facing: -1, look: -0.6, hands: [handAt(-0.1, 1.05), handAt(0.1, 1.08)] } });
      st.focus = st.cam.pos.distanceTo(V(0.3, 1.1, -0.7)); st.cInf = 4; st.kick = jolt(f, 474, 5); break;
    case 7: // Grandma opens Fitnibz
      st.cam = cam(497, 790, V(0.05, 1.55, 3.2), V(0.05, 1.53, 2.9), V(0, 1.02, -0.7), 48);
      st.cup = { p: [0.5, T, -0.2] };
      gma({ prop: 'phone', expr: f > 740 ? 'grin' : 'smile', facing: 1, look: 0.4 }, -0.55);
      joe({ expr: f < 700 ? 'nervous' : 'smile', facing: -1, look: -0.5, hands: [handAt(-0.12, 0.8), handAt(0.12, 0.8)] }, 0.55, SEATZ - 0.02);
      st.focus = st.cam.pos.distanceTo(V(0, 1.0, -0.6)); st.cInf = f < 510 ? 4 : 4 + 12 * smooth((f - 510) / 12); st.flash = f < 503 ? 1 - (f - 497) / 6 : 0;
      if (f > 778) st.cInf = 16 - 12 * smooth((f - 778) / 10); break;
    case 8: { // still noodles, still slurpable
      st.cam = cam(791, 867, V(0.15, 1.47, 2.6), V(0.15, 1.46, 2.45), V(0.02, 1.0, -0.4), 45);
      st.bowl = { p: [0, T, -0.15] }; const bites = [800, 836], k = biteK(f, bites, 6, 7, 7);
      joe({ prop: 'noodfork', propAng: EAT_ANG, hands: [handAt(-0.12, 0.8), biteHand(JOE, JOP, k, [0.2, 0.86], 'noodfork')], overHead: true, expr: k > 0.6 ? 'shock' : chewing(f, bites) ? 'smile' : 'grin', facing: 0, look: 0.1 });
      st.focus = st.cam.pos.distanceTo(V(0, 1.0, -0.4)); st.cInf = 5; st.flash = f < 796 ? 0.6 * (1 - (f - 791) / 5) : 0; break;
    }
    case 9: { // approves; asks if it comes in a cup (holds up the old cup)
      st.cam = cam(868, 969, V(0.2, 1.55, 3.35), V(0.2, 1.54, 3.15), V(0.12, 1.05, -0.7), 48);
      st.bowl = { p: [0.55, T, -0.15] };
      const nod = f < 900 ? 5 * Math.sin((f - 868) / 7 * Math.PI) : 0, up = smooth((f - 912) / 10);
      st.cup = f < 912 ? { p: [0.92, T, -0.1] } : { p: [0.55 + 0.16, 0.95 + 0.3 * up - 0.06, -0.5] };
      joe({ expr: f < 912 ? 'grin' : 'smile', facing: -0.5, look: -0.6, headTilt: nod + (f > 925 ? 4 : 0), hands: [handAt(-0.12, 0.8), f < 912 ? handAt(0.12, 0.8) : handAt(0.16, 0.95 + 0.3 * up)], overHead: up > 0.3 }, 0.55);
      gma({ expr: f > 925 ? 'onebrow' : 'smile', facing: 1, look: 0.6, hands: [handAt(-0.12, 0.8), handAt(0.12, 0.8)] }, -0.55);
      st.focus = st.cam.pos.distanceTo(V(0, 1.05, -0.6)); st.cInf = 4; st.flash = f < 874 ? 0.5 * (1 - (f - 868) / 6) : 0; break;
    }
  }
  return st;
}
