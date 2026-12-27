// Grandma Is My Personal Trainer (Dec 28, bulking) — shot plan (30 fps), gym floor.
// Jalen (new: skinny, orange tank top, mohawk) curls a dumbbell in his LEFT hand (3D dumbbell at the hand); Grandma (new: lavender
// cardigan, navy track pants, silver bob, glasses) coaches beside him (flipped card so her prop hand is on his side).
// Rep 1 "Did you eat breakfast?" → Rep 2 "Half a banana is not breakfast." → Rep 3 she picks his phone up off the plyo box →
// Fitnibz: Goal Presets → Bulking → Sort by Calories → Perfect Bar (340 cal, 17 g) → Rep 4 he sets the dumbbell on the stand, she
// hands him the bar, he bites → Rep 5 she lifts his dumbbell off the stand and curls it one-handed.
import { smooth, V, camKeys, handAt, lerp, clamp01, biteK, biteHand, chewing } from './kit.js';
import { BOX, RACK } from './world.js';
export const TOTAL = 843;
export const JALEN = { jacket: '#e8833a', pants: '#2f3448', boots: '#f4f1ea', hat: 'hair', style: 'mohawk', hair: '#1a1414', skin: '#7a4a32', bare: true, sleeve: true, muscle: 0.06 };
export const GRAN = { jacket: '#b48fd6', pants: '#33415e', boots: '#f4f1ea', hat: 'hair', style: 'bob', hair: '#d4d6de', skin: '#c98d64', glasses: true, buttons: true, collar: '#f4f1ea', build: 'stout' };
export const GS = 0.9; // Grandma's card scale
export const SHOTS = [
  { id: 1, a: 0, b: 150 }, { id: 2, a: 151, b: 320 }, { id: 3, a: 321, b: 395 }, { id: 4, a: 396, b: 650 }, { id: 5, a: 651, b: 725 }, { id: 6, a: 726, b: 842 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const JX = -0.45, JZ = -0.55, GX = 0.62, GZ = -0.78, GX6 = -1.5, GZ6 = -0.62;
const basis = (cam, cx, cz) => { const th = Math.atan2(cam.pos.x - cx, cam.pos.z - cz); return { r: V(Math.cos(th), 0, -Math.sin(th)), n: V(Math.sin(th), 0, Math.cos(th)), th }; };
/** world position of a card-relative point: dx metres to the card's screen-right, dy up, depth toward the camera */
export function handWorld(cam, cx, cz, dx, dy, depth = 0) { const { r, n } = basis(cam, cx, cz); return [cx + r.x * dx + n.x * depth, dy, cz + r.z * dx + n.z * depth]; }
/** curl cycle: 0 = arm down, 1 = top; each top frame is reached after `up` frames and left over `down` frames */
const curlK = (f, tops, up = 10, down = 10) => { for (const t of tops) { if (f >= t - up && f <= t) return smooth((f - t + up) / up); if (f > t && f <= t + down) return 1 - smooth((f - t) / down); } return 0; };
const J_TOPS = [36, 84, 132, 163, 231, 334, 662];
const G_TOPS = [778, 801, 826];
const DB_REST = [-0.2, 0.84], DB_TOP = [-0.12, 1.3];
const DROP = [JX - 0.5, RACK.top + 0.055, RACK.z]; // where Jalen sets the dumbbell down on the stand (world)
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'gym', actors: [], cInf: 0, focus: 4, kick: 0, flash: 0, tint: 0, cam: null, db: null, phoneOnBox: true };
  const still = (p0, p1, l0, fov = 50) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p1, look: l0.clone(), fov }], f, 0);
  const fin = (k = 0.35) => (s.a === 0 ? 0 : f < s.a + 4 ? k * (1 - (f - s.a) / 4) : 0);
  const jal = (op) => st.actors.push({ id: 'jalen', o: JALEN, view: 'front', x: JX, y: 0, z: JZ, blob: 0.45, op: { mode: 'stand', seed: 11, expr: 'smile', facing: 0.15, look: 0.3, ...op } });
  const gran = (op, x = GX, z = GZ, flip = true) => st.actors.push({ id: 'gran', o: GRAN, view: 'front', x, y: 0, z, blob: 0.42, scale: GS, flip, op: { mode: 'stand', seed: 23, expr: 'smile', facing: 0.3, look: 0.4, ...op } });
  // Jalen's curling left hand + the 3D dumbbell at it (bar runs left-right on screen, plates either side of the fist)
  const curl = (k) => [lerp(DB_REST[0], DB_TOP[0], k), lerp(DB_REST[1], DB_TOP[1], k)];
  const dbAt = (cx, cz, h, sc = 1) => { const w = handWorld(st.cam, cx, cz, h[0] * sc, h[1] * sc, 0.07); return { p: w, ry: basis(st.cam, cx, cz).th }; };
  const crossed = [handAt(0.1, 1.02), handAt(-0.1, 0.98)];
  const twoShot = () => still(V(0.09, 1.5, 3.75), V(0.09, 1.49, 3.62), V(0.09, 1.08, -0.7), 50);
  switch (s.id) {
    case 1: { // Jalen is bulking, and today, his grandma is his personal trainer. (wide gym)
      st.cam = still(V(-0.25, 1.55, 3.6), V(-0.24, 1.54, 3.45), V(-0.1, 1.05, -0.9), 52);
      const h = curl(curlK(f, J_TOPS)); jal({ expr: 'grin', hands: [handAt(...h), handAt(0.22, 0.86)] }); st.db = dbAt(JX, JZ, h);
      gran({ expr: f > 72 ? 'grin' : 'smile', hands: crossed, look: f > 76 ? 0.6 : 0.2 });
      st.focus = st.cam.pos.distanceTo(V(0, 1.2, -0.7)); st.cInf = 0.6; break;
    }
    case 2: { // Rep one: "Did you eat breakfast?" Rep two: "Half a banana is not breakfast."
      st.cam = twoShot();
      const h = curl(curlK(f, J_TOPS)); jal({ expr: f > 246 ? 'nervous' : f > 190 ? 'neutral' : 'grin', look: f > 180 ? 0.7 : 0.3, hands: [handAt(...h), handAt(0.22, 0.86)] }); st.db = dbAt(JX, JZ, h);
      const point = f >= 178 && f < 214 || f >= 250 && f < 312;
      gran({ expr: f >= 284 && f < 316 ? 'stern' : 'smile', hands: point ? [handAt(0.14, 0.98), handAt(0.42, 1.28)] : crossed, prop: null, look: 0.6 });
      st.focus = st.cam.pos.distanceTo(V(0, 1.4, -0.65)); st.cInf = 1.0; st.flash = fin(); break;
    }
    case 3: { // Rep three: she takes his phone. (she reaches to the plyo box and picks it up)
      st.cam = still(V(0.14, 1.45, 3.45), V(0.14, 1.44, 3.33), V(0.14, 1.05, -0.8), 50);
      const h = curl(curlK(f, J_TOPS)); jal({ expr: f > 360 ? 'shock' : 'neutral', look: f > 356 ? 0.6 : 0.2, hands: [handAt(...h), handAt(0.22, 0.86)] }); st.db = dbAt(JX, JZ, h);
      // reach: from crossed arms to the phone on the box (world x BOX.x-0.08) at 352..366, pick up at 366, lift to the chest by 386
      const ph = [BOX.x - 0.08, BOX.top + 0.02], off = (GX - ph[0]) / GS, reachH = [off, ph[1] / GS];
      const k1 = smooth((f - 350) / 16), k2 = smooth((f - 368) / 18);
      // the phone stays a flat 3D slab in her hand as it leaves the box, tilts up as she lifts, and only becomes the held card
      // phone (upright, beside her face at chest height, never over the mouth) once it is upright at 386
      const hp = f < 368 ? [lerp(0.3, reachH[0], k1), lerp(1.0, reachH[1], k1)] : [lerp(reachH[0], 0.26, k2), lerp(reachH[1], 0.98, k2)];
      gran({ expr: 'smile', look: f < 368 ? 0.9 : 0.2, prop: f >= 386 ? 'phone' : null, hands: [handAt(-0.14, 0.98), handAt(...hp)] });
      st.phoneOnBox = f < 366;
      if (f >= 366 && f < 386) { const up = smooth((f - 368) / 18), w = handWorld(st.cam, GX, GZ, -hp[0] * GS, hp[1] * GS + 0.012 + 0.03 * up, 0.04);
        w[1] += 0.03 * up; st.phoneAt = { p: w, rx: (Math.PI / 2) * up, ry: basis(st.cam, GX, GZ).th, sc: 1 + 0.35 * up }; }
      st.focus = st.cam.pos.distanceTo(V(0.1, 1.3, -0.7)); st.cInf = 1.0; st.flash = fin(); break;
    }
    case 4: { // Fitnibz: Goal Presets, Bulking, sort by calories. Perfect Bar: 340 cal, 17 g protein. (phone left, Grandma right)
      st.cam = still(V(1.4, 1.4, 2.15), V(1.39, 1.4, 2.08), V(0.25, 1.1, -0.8), 50);
      st.phoneOnBox = false;
      gran({ expr: f > 600 ? 'grin' : 'neutral', look: -0.1, facing: -0.15, prop: 'phone', hands: [handAt(-0.14, 0.98), handAt(0.12, 1.04)] });
      st.focus = st.cam.pos.distanceTo(V(GX, 1.3, GZ)); st.flash = fin(); st.cInf = 1.4 + 8 * smooth((f - 402) / 10) * (1 - smooth((f - 640) / 10)); break;
    }
    case 5: { // Rep four: she hands him the bar. (he sets the dumbbell on the stand, takes the bar, bites)
      st.cam = still(V(0.06, 1.5, 3.75), V(0.06, 1.49, 3.64), V(0.06, 1.08, -0.7), 50);
      st.phoneOnBox = false;
      // left hand: rep-four curl (top 662), then down to the stand (674..690), release at 690, back to the side
      let hL, db = null; const dropH = [(DROP[0] - JX), DROP[1] + 0.02];
      if (f < 672) { hL = curl(curlK(f, J_TOPS)); db = dbAt(JX, JZ, hL); }
      else if (f < 690) { const k = smooth((f - 672) / 18); hL = [lerp(DB_REST[0], dropH[0], k), lerp(DB_REST[1], dropH[1], k)]; db = dbAt(JX, JZ, hL); }
      else { const k = smooth((f - 692) / 10); hL = [lerp(dropH[0], -0.22, k), lerp(dropH[1], 0.86, k)]; }
      if (f >= 690) db = { p: [DROP[0], DROP[1], DROP[2]], ry: 0 };
      st.db = db;
      // the bar: Grandma's hand and Jalen's right hand meet at world x MEET, y 1.02 at 700; he holds it from 703, bites at 710
      const MEET = (JX + GX) / 2 + 0.02, my = 1.02, gk = smooth((f - 684) / 16), jk = smooth((f - 688) / 13);
      const gH = [lerp(0.16, (GX - MEET) / GS, gk), lerp(1.0, my / GS, gk)], gBack = smooth((f - 706) / 12);
      const gHand = f < 704 ? gH : [lerp((GX - MEET) / GS, -0.12, gBack), lerp(my / GS, 0.98, gBack)];
      const jIn = [lerp(0.22, MEET - JX, jk), lerp(0.86, my, jk)];
      const has = f >= 703;
      const jop = { expr: chewing(f, [710]) ? 'smile' : f > 700 ? 'grin' : 'neutral', look: f < 703 ? 0.6 : 0.1, prop: has ? 'bar' : null };
      const jR = has ? biteHand(JALEN, { mode: 'stand', facing: 0.15, seed: 11 }, biteK(f, [710]), [MEET - JX - 0.15 * smooth((f - 703) / 6), my - 0.1 * smooth((f - 703) / 6)], 'bar') : handAt(...jIn);
      jal({ ...jop, hands: [handAt(...hL), jR] });
      gran({ expr: 'grin', look: 0.6, prop: f < 703 ? 'bar' : null, hands: [handAt(-0.14, 0.98), handAt(...gHand)] });
      st.focus = st.cam.pos.distanceTo(V(0, 1.4, -0.65)); st.cInf = 1.0; st.flash = fin(); break;
    }
    case 6: { // Rep five: Grandma curls his dumbbell. One-handed. (she has stepped to the stand; Jalen chews, stunned)
      st.cam = still(V(-0.97, 1.5, 3.6), V(-0.97, 1.49, 3.45), V(-0.97, 1.08, -0.7), 50);
      st.phoneOnBox = false;
      jal({ expr: 'shock', look: -0.7, facing: -0.25, prop: 'bar', hands: [handAt(-0.22, 0.86), handAt(0.16, 0.98)] });
      // pick-up: right hand (screen right, toward the stand) reaches the dumbbell at 744..756, lifts to the curl rest by 768
      const pick = [(DROP[0] - GX6) / GS, (DROP[1] + 0.02) / GS], restR = [0.22, 0.86 / GS * 0.92];
      const topR = [0.22, 1.1];
      let hR, held = f >= 756;
      if (f < 756) { const k = smooth((f - 740) / 16); hR = [lerp(0.2, pick[0], k), lerp(0.86, pick[1], k)]; }
      else if (f < 768) { const k = smooth((f - 756) / 12); hR = [lerp(pick[0], restR[0], k), lerp(pick[1], restR[1], k)]; }
      else { const k = curlK(f, G_TOPS, 9, 9); hR = [lerp(restR[0], topR[0], k), lerp(restR[1], topR[1], k)]; }
      gran({ expr: f > 770 ? 'grin' : 'smile', look: f > 790 ? 0.5 : 0.8, facing: 0.2, hands: [handAt(-0.24, 0.98), handAt(...hR)] }, GX6, GZ6, false);
      st.db = held ? dbAt(GX6, GZ6, hR, GS) : { p: [DROP[0], DROP[1], DROP[2]], ry: 0 };
      st.focus = st.cam.pos.distanceTo(V(-1.0, 1.3, -0.6)); st.cInf = 1.0; st.flash = fin(); break;
    }
  }
  return st;
}
