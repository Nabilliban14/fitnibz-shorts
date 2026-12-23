// Yiayia Rates My Snacks — shot plan (30 fps). Mediterranean. Yiayia's sunny patio on a Greek coast (new set).
// Kosta (new, 20s, navy hoodie) asks the toughest judge he knows, his yiayia (new, 70s, black dress, cardigan, grey hair,
// reading glasses), to rate his snacks. Snack one: a party-size bag of cheese puffs → she holds up a card: 0. He asks
// Nibz (Fitnibz chat): "What would a Greek grandma snack on?" → Lindsay Kalamata Olives (35 cal), Triscuit Thin Crisps
// (130 cal). One grocery run later: olives 10, crisps 9. Twist: one last card, for Kosta: 6 (call your grandmother more)
// — he sheepishly lifts his phone to call her; she points at the phone (she's right there).
import { smooth, easeOut, backOut, V, camKeys, blinkAt, handAt, lerp, clamp01 } from './kit.js';
import { TTOP, CHAIR_X, SEAT, CZ } from './world.js';
export const TOTAL = 915;
export const YIAYIA = { jacket: '#6b5a7a', pants: '#1b1b22', boots: '#2a1a14', dress: '#1f1d26', hat: 'pony', hair: '#c4c4cc', glasses: true, skin: '#e2b08c', collar: '#f4efe4' };
export const KOSTA = { jacket: '#1f3a5f', pants: '#3b3f52', boots: '#e9e4da', hat: 'hair', hair: '#2a1a14', skin: '#d9a07a', collar: '#1f3a5f' };
export const SHOTS = [
  { id: 1, a: 0, b: 177 }, { id: 3, a: 178, b: 360 }, { id: 4, a: 361, b: 592 },
  { id: 5, a: 593, b: 722 }, { id: 6, a: 723, b: 855 }, { id: 7, a: 856, b: 914 },
].map((s) => ({ ...s, set: 'patio' }));
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const YX = -CHAIR_X, KX = CHAIR_X, PZ = CZ + 0.02;     // seated cards on the floor just in front of the chair seats (behind the table)
const LAP = [0.1, 0.6], SHOW = [0.1, 1.6];                       // Yiayia's right hand: in her lap (card hidden below the table) / card held up above her head, left of every prop
// card timeline: [raise start, up, lower start, back in lap, number] — numbers are swapped while the card is in her lap
const CARDS = [[284, 296, 344, 354, '0'], [604, 616, 636, 646, '10'], [648, 662, 704, 714, '9'], [776, 790, 868, 878, '6']];
const TURN = [846, 862];                                         // the last card turns ~40° toward Kosta
const lerp2 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: s.set, actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, bag: null, jar: null, box: null, plate: null, card: null };
  const still = (p0, l0, fov = 46, creep = 0.0006) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p0.clone(), look: l0.clone(), fov }], f, creep);
  const after = f >= 593;                                        // one grocery run later
  if (!after) st.bag = [0.0, TTOP, 0.02, 0.0];
  else { st.jar = [-0.1, TTOP, 0.06]; st.box = [0.12, TTOP, 0.02, -0.06]; st.plate = [0.32, TTOP, 0.16]; }
  // ---- Yiayia's card hand: lap → table (pick up) → beside her face → table → lap ----
  let hand = LAP, num = null;
  for (const [a, b, c, d, n] of CARDS) {
    if (f >= a && f < b) { hand = lerp2(LAP, SHOW, smooth((f - a) / (b - a))); num = n; break; }
    if (f >= b && f < c) { hand = SHOW; num = n; break; }
    if (f >= c && f < d) { hand = lerp2(SHOW, LAP, smooth((f - c) / (d - c))); num = n; break; }
  }
  const turn = f >= TURN[0] && f < 878 ? smooth((f - TURN[0]) / (TURN[1] - TURN[0])) : 0;
  // twist: after the 6, Yiayia points at Kosta's phone
  const point = s.id === 7 ? smooth((f - 882) / 10) : 0;
  if (point > 0) hand = lerp2(LAP, [0.5, 1.1], point);
  // the card is drawn only while its top edge is above the table top (it rises from her lap behind the table)
  st.card = num && hand[1] + 0.25 > TTOP + 0.02 ? [YX + hand[0], hand[1] - 0.03, PZ + 0.07, turn * 0.7, 0, 0, num] : null;
  const yExpr = (num === '10' || num === '9') && st.card ? 'smile' : s.id === 7 ? 'grin' : 'stern';
  st.actors.push({ id: 'yiayia', o: YIAYIA, view: 'front', x: YX, y: 0, z: PZ, blob: 0.4, op: { mode: 'sit', seat: SEAT, seed: 9, blink: blinkAt(f, 9), expr: yExpr, look: 0.25, facing: 0.2, overHead: true, hands: [handAt(-0.2, 0.8), handAt(...hand)] } });
  // ---- Kosta ----
  const ph = s.id === 4 ? smooth((f - 362) / 8) : s.id === 7 ? smooth((f - 860) / 12) : 0;
  let kHand = [0.18, 0.8], kProp = null, kExpr = 'smile', kLook = -0.25;
  if (s.id === 4) { kHand = lerp2([0.18, 0.8], [0.08, 0.9], ph); kProp = f >= 364 ? 'phone' : null; kExpr = f > 500 ? 'grin' : 'neutral'; kLook = 0; }
  if (s.id === 3 && f > 300) kExpr = 'nervous';
  if (s.id === 5) kExpr = f > 690 ? 'grin' : 'smile';
  if (s.id === 6) kExpr = f > 830 ? 'nervous' : 'smile';
  if (s.id === 7) { kHand = lerp2([0.18, 0.8], [0.24, 1.2], ph); kProp = f >= 863 ? 'phone' : null; kExpr = 'nervous'; kLook = -0.3; }
  st.actors.push({ id: 'kosta', o: KOSTA, view: 'front', x: KX, y: 0, z: PZ, blob: 0.4, op: { mode: 'sit', seat: SEAT, seed: 4, blink: blinkAt(f, 4), expr: kExpr, look: kLook, facing: -0.2, prop: kProp, hands: [handAt(-0.18, 0.8), handAt(...kHand)] } });
  switch (s.id) {
    case 1: st.cam = camKeys([{ f: 0, pos: V(0, 1.38, 4.2), look: V(0, 1.06, -0.4), fov: 46 }, { f: 177, pos: V(-0.02, 1.32, 3.2), look: V(-0.02, 1.08, -0.4), fov: 46 }], f, 0); st.cInf = 0.8; break;
    case 3: st.cam = still(V(0, 1.32, 3.1), V(0, 1.1, -0.4), 46); st.cInf = 1.0; break;
    case 4: st.cam = still(V(0.03, 1.2, 3.3), V(0.03, 1.2, -0.4), 46, 0.0003); st.cInf = 1.0; break;
    case 5: case 6: case 7: st.cam = camKeys([{ f: 593, pos: V(-0.03, 1.28, 2.95), look: V(-0.03, 1.1, -0.3), fov: 46 }, { f: 722, pos: V(-0.02, 1.3, 3.0), look: V(-0.02, 1.1, -0.35), fov: 46 },
      { f: 800, pos: V(0, 1.32, 3.15), look: V(0, 1.12, -0.4), fov: 46 }, { f: 914, pos: V(0.02, 1.3, 3.0), look: V(0.02, 1.1, -0.4), fov: 46 }], f, 0); st.cInf = 1.0; break;
  }
  st.focus = st.cam.pos.distanceTo(V(0, 1.1, 0));
  return st;
}
