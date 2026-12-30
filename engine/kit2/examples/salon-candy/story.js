// Six Clients, Six Fun-Sizes — shot plan (30 fps, word starts from work/words.json). Cutting, Type B, original story.
// Tara is a hairstylist with a candy bowl at her salon chair. One fun-size Snickers: 80 cal, 1 g protein (DB). She has one after
// every client (client counter 1→6, the bowl visibly emptier). Fitnibz: Goal Presets → Cutting, Sort by Protein → ONE Protein Bar,
// Peanut Butter Cup (220 cal, 20 g protein, DB) → Meets every filter. One bar at lunch (12:00 PM). The bowl stays — FOR CLIENTS —
// and a client happily takes one.
import * as THREE from 'three';
import { smooth, V, camKeys, jolt, handAt, lerp, clamp01, biteK, chewing, biteHand, BITE } from './kit.js';
import { CHAIR, CLIENT, TARA, CART, BOWL } from './world.js';
export const TOTAL = 825;
export const TARA_O = { jacket: '#f2785c', vest: '#22252e', pants: '#2a2a33', boots: '#1f1b24', hat: 'hair', style: 'topknot', hair: '#1d1a22', tie2: '#e8483f', skin: '#a86b4a' };
const CAPE = '#6b7280';
export const CLIENTS = [
  { jacket: CAPE, pants: '#2f3448', boots: '#3b2a24', hat: 'hair', style: 'curly', hair: '#3b2a20', skin: '#f1c9a5' },
  { jacket: CAPE, pants: '#2f3448', boots: '#3b2a24', hat: 'hair', style: 'bob', hair: '#c0392b', skin: '#e0ac85' },
  { jacket: CAPE, pants: '#2f3448', boots: '#3b2a24', hat: 'hair', style: 'afro', hair: '#1d1a22', skin: '#7a4a2f' },
  { jacket: CAPE, pants: '#2f3448', boots: '#3b2a24', hat: 'hair', style: 'spiky', hair: '#e0b04a', skin: '#f6d5b8' },
  { jacket: CAPE, pants: '#2f3448', boots: '#3b2a24', hat: 'hair', style: 'wavy', hair: '#6b3e22', skin: '#c98a5f' },
  { jacket: CAPE, pants: '#2f3448', boots: '#3b2a24', hat: 'hair', style: 'mohawk', hair: '#4f8fd6', skin: '#f1c9a5' },
];
// the last client, cape off, on the way out (final shot)
export const LEAVER = { ...CLIENTS[5], jacket: '#56a85e', collar: '#ffffff' };
export const SHOTS = [
  { id: 1, a: 0, b: 112 },     // Tara is cutting, and she keeps a candy bowl at her salon chair.
  { id: 2, a: 113, b: 243 },   // One fun-size Snickers: eighty calories, one gram of protein.
  { id: 3, a: 244, b: 357 },   // She has one after every client. She has six clients.
  { id: 4, a: 358, b: 683 },   // So she opens Fitnibz … twenty grams of protein.
  { id: 5, a: 684, b: 735 },   // One bar, at lunch.
  { id: 6, a: 736, b: 824 },   // The candy bowl is still there. It's for the clients now.
].map((s) => ({ ...s, set: 'salon' }));
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const BEAT = 19, BEAT0 = 244;                               // montage: six beats of 19 frames
export const SNACK_BITES = [178, 206];
export const ONE_BITES = [689, 704, 719];
export const BOWLTOP = V(BOWL.x, BOWL.y + 0.13, BOWL.z);
/** hand target (card units) so the hand, drawn on the card plane, sits over world point P as seen from the camera */
export function planeHand(cam, cx, cz, P) {
  const C = cam.pos, th = Math.atan2(C.x - cx, C.z - cz), n = V(Math.sin(th), 0, Math.cos(th)), A = V(cx, 0, cz);
  const d = P.clone().sub(C), t = A.clone().sub(C).dot(n) / d.dot(n), I = C.clone().add(d.multiplyScalar(t));
  const r = V(Math.cos(th), 0, -Math.sin(th));
  return handAt(I.clone().sub(A).dot(r), I.y);
}
/** world point of a card-space offset (metres right / up of the card origin) as seen by the camera */
export function cardPoint(cam, cx, cz, dx, dy) {
  const th = Math.atan2(cam.pos.x - cx, cam.pos.z - cz);
  return V(cx + Math.cos(th) * dx, dy, cz - Math.sin(th) * dx);
}
const mix = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
/** a grab from the bowl: hand rest → over the bowl → into it → back to the hold point; returns [hand, holding] */
function grab(f, s, rest, hold, cam, cx, cz, { reach = 5, dip = 2, back = 5 } = {}) {
  const top = planeHand(cam, cx, cz, BOWLTOP.clone().add(V(0, 0.07, 0))), inn = planeHand(cam, cx, cz, BOWLTOP.clone().add(V(0, -0.02, 0)));
  if (f < s) return [rest, false];
  if (f < s + reach) return [mix(rest, top, smooth((f - s) / reach)), false];
  if (f < s + reach + dip) return [mix(top, inn, smooth((f - s - reach) / dip)), false];
  const t = f - s - reach - dip;                                    // candy in hand from here
  if (t < 2) return [mix(inn, top, t / 2), true];
  return [mix(top, hold, smooth((t - 2) / back)), true];
}
/** scissors in Tara's left hand at card offset [dx, dy] (metres), snipping when `snip` (open 0..0.5 rad, ~7-frame period) */
function scissors(st, f, dx, dy, snip) {
  const p = cardPoint(st.cam, TARA.x, TARA.z, dx, dy), c = st.cam.pos, toCam = V(c.x - p.x, 0, c.z - p.z).normalize().multiplyScalar(0.04);
  const open = snip ? 0.25 + 0.25 * Math.sin(f * 0.9) : 0.05;
  st.scis = { p: [p.x + toCam.x, p.y, p.z + toCam.z], open, tilt: -0.25, ry: Math.atan2(c.x - p.x, c.z - p.z) };
}
const SNIP = [-0.36, 1.36];   // left-hand card offset that puts the blade tips at the seated client's hair
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: s.set, actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, bowl: 14, sign: false, beat: -1, snackP: null, scis: null };
  const tara = (op, x = TARA.x, z = TARA.z, extra = {}) => st.actors.push({ id: 'tara', o: TARA_O, view: 'front', x, y: 0, z, blob: 0.4, ...extra, op: { mode: 'stand', seed: 11, facing: 0, expr: 'smile', ...op } });
  const client = (i, op = {}) => st.actors.push({ id: 'client' + i, o: CLIENTS[i], view: 'front', x: CLIENT.x, y: 0, z: CLIENT.z, blob: 0.35, op: { mode: 'sit', seat: CHAIR.seat, seed: 20 + i, facing: 0, expr: 'smile', hands: [handAt(-0.2, 0.72), handAt(0.2, 0.72)], ...op } });
  const still = (p0, l0, fov = 46, p1 = p0, l1 = l0) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p1, look: l1, fov }], f, 0);
  const fin = (k = 0.4, a = s.a) => (a === 0 ? 0 : f < a + 5 ? k * (1 - (f - a) / 5) : 0);
  const rest = [handAt(-0.22, 0.88), handAt(0.22, 0.88)];
  const hold = [0.14, 1.06];
  switch (s.id) {
    case 1: { // wide: the salon, client 1 in the chair, Tara beside her with a comb hand, the cart + bowl on her right
      st.cam = still(V(0.68, 1.55, 3.7), V(0.68, 1.12, -1.6), 46, V(0.68, 1.54, 3.45), V(0.68, 1.12, -1.6));
      client(0, { expr: 'smile', look: 0.3 });
      const point = smooth((f - 62) / 8) * (1 - smooth((f - 100) / 8));   // "candy bowl": she gestures at it
      // "Tara is cutting": she snips the client's hair (scissors in her left hand at the hair) the whole shot
      const hs = mix(rest[0], handAt(SNIP[0], SNIP[1]), smooth(f / 6));
      tara({ expr: f > 40 ? 'grin' : 'smile', look: f > 60 && f < 104 ? 0.6 : -0.45, hands: [hs, mix(rest[1], handAt(0.32, 1.0), point)] });
      scissors(st, f, SNIP[0], SNIP[1], f > 4);
      st.focus = st.cam.pos.distanceTo(V(0.7, 1.3, -0.8)); st.cInf = 0.8; break;
    }
    case 2: { // medium on Tara + cart: hand into the bowl, out with a fun-size, two bites
      st.cam = still(V(1.07, 1.5, 3.05), V(1.07, 1.15, -1.2), 42, V(1.07, 1.49, 2.9), V(1.07, 1.15, -1.2));
      const [hG, got] = grab(f, 118, rest[1], handAt(hold[0], hold[1]), st.cam, TARA.x, TARA.z, { reach: 7, dip: 3, back: 8 });
      const left = f < SNACK_BITES[0] + 5 ? 1 : f < SNACK_BITES[1] + 5 ? 0.55 : 0.18;
      BITE.funszS = [0, 4 - 24 * left + 3];
      const op = { prop: got ? 'funsz' : null, barLeft: left, propAng: 0, overHead: true, expr: chewing(f, SNACK_BITES) ? 'grin' : f > 150 ? 'smile' : 'neutral', look: f < 140 ? 0.55 : 0.1, hands: [rest[0]] };
      op.hands.push(f < 150 ? hG : biteHand(TARA_O, op, biteK(f, SNACK_BITES), hold, 'funszS'));
      tara(op);
      st.bowl = got ? 13 : 14;
      st.snackP = cardPoint(st.cam, TARA.x, TARA.z, hold[0], hold[1] + 0.03);
      st.focus = st.cam.pos.distanceTo(V(TARA.x, 1.4, TARA.z)); st.cInf = 1.0; st.flash = fin(); break;
    }
    case 3: { // montage: six beats, a new client each, a fun-size after each (one bite), the bowl one emptier each time
      const i = Math.min(5, Math.floor((f - BEAT0) / BEAT)), b0 = BEAT0 + i * BEAT, t = f - b0;
      st.beat = i;
      st.cam = still(V(0.68, 1.55, 3.55), V(0.68, 1.12, -1.5), 46, V(0.68, 1.54, 3.4), V(0.68, 1.12, -1.5));
      client(i, { expr: 'grin', look: 0.35 + 0.1 * Math.sin(i) });
      // a quick snip at the hair (t 0-6), then the grab (from t 5) and one bite (t 13)
      const [hG, got] = grab(f, b0 + 5, rest[1], handAt(hold[0], hold[1]), st.cam, TARA.x, TARA.z, { reach: 3, dip: 1, back: 2 });
      const bt = b0 + 13, left = f < bt + 2 ? 1 : 0.4;
      BITE.funszS = [0, 4 - 24 * left + 3];
      const op = { prop: got ? 'funsz' : null, barLeft: left, propAng: 0, overHead: true, expr: f > bt + 3 ? 'grin' : 'smile', look: t < 6 ? -0.45 : 0.3, hands: [handAt(SNIP[0], SNIP[1])] };
      op.hands.push(f < bt ? hG : biteHand(TARA_O, op, biteK(f, [bt], 2, 2, 2), hold, 'funszS'));
      scissors(st, f, SNIP[0], SNIP[1], t < 7);
      tara(op);
      st.bowl = 13 - i - (got ? 1 : 0);
      st.focus = st.cam.pos.distanceTo(V(0.6, 1.3, -0.9)); st.cInf = 0.9; st.flash = fin(0.28, b0); break;
    }
    case 4: { // phone: Tara holds her phone (screen-left), the app overlay on the right
      st.cam = still(V(1.21, 1.6, 2.6), V(1.21, 1.33, -1.2), 42, V(1.21, 1.6, 2.66), V(1.21, 1.33, -1.2));
      tara({ prop: 'phone', expr: f > 600 ? 'grin' : 'smile', look: 0.15 });
      st.bowl = 7;
      st.focus = st.cam.pos.distanceTo(V(TARA.x, 1.35, TARA.z));
      st.cInf = f < 368 ? 1.2 : 1.2 + 10 * smooth((f - 368) / 12) * (1 - smooth((f - 668) / 12)); st.flash = fin(); break;
    }
    case 5: { // 12:00 PM: one bar at lunch, two bites, the bar gets shorter; the bowl untouched beside her
      st.cam = still(V(1.03, 1.58, 2.35), V(1.03, 1.25, -1.2), 42, V(1.03, 1.57, 2.22), V(1.03, 1.25, -1.2));
      const left = f < ONE_BITES[0] + 5 ? 1 : f < ONE_BITES[1] + 5 ? 0.7 : f < ONE_BITES[2] + 5 ? 0.42 : 0.22;   // ends with the empty wrapper end in her hand
      BITE.onebarS = [0, 4 - 48 * left + 4];
      const op = { prop: 'onebar', peel: true, barLeft: left, propAng: 0, overHead: true, expr: chewing(f, ONE_BITES) ? 'grin' : 'smile', look: 0.1, hands: [rest[0]] };
      op.hands.push(biteHand(TARA_O, op, biteK(f, ONE_BITES), hold, 'onebarS'));
      tara(op);
      st.bowl = 7; st.snackP = cardPoint(st.cam, TARA.x, TARA.z, hold[0], hold[1] + 0.05);
      st.focus = st.cam.pos.distanceTo(V(TARA.x, 1.4, TARA.z)); st.cInf = 1.0; st.flash = fin(); break;
    }
    case 6: { // FOR CLIENTS: the last client (cape off) takes one from the bowl and grins; Tara by the empty chair, waving her brush
      st.cam = still(V(0.86, 1.5, 3.9), V(0.86, 1.1, -1.5), 46, V(0.86, 1.49, 3.8), V(0.86, 1.1, -1.5));
      st.sign = true;
      const [hG, got] = grab(f, 758, rest[1], handAt(hold[0], hold[1]), st.cam, TARA.x, TARA.z, { reach: 9, dip: 3, back: 9 });
      st.actors.push({ id: 'leaver', o: LEAVER, view: 'front', x: TARA.x, y: 0, z: TARA.z, blob: 0.4,
        op: { mode: 'stand', seed: 31, facing: 0, prop: got ? 'funsz' : null, propAng: 0.2, overHead: true, expr: got ? 'grin' : 'smile', look: f < 776 ? 0.6 : 0.1, hands: [rest[0], hG] } });
      const wave = 0.03 * Math.sin((f - 736) * 0.35);
      tara({ expr: 'grin', look: f > 776 ? 0.5 : 0.25, hands: [handAt(-0.2, 0.9 + wave * 0.3), handAt(0.2, 0.9)] }, 0.25, TARA.z);
      st.bowl = got ? 6 : 7;
      st.focus = st.cam.pos.distanceTo(V(0.6, 1.3, TARA.z)); st.cInf = 0.9; st.flash = fin(); break;
    }
  }
  return st;
}
