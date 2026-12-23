// Spell It: Gluten — shot plan (30 fps). Gluten-free. Community-center auditorium stage (new set).
// Sam (celiac, recurring look from The Case of the Soy Sauce) at the microphone spells MALT and SEITAN; the judge (new, 60s,
// glasses, bow tie, grey hair) dings his desk bell on each "Correct". Final round: the snack table — Sam scans the PRETZELS bag
// (Contains Wheat, which you avoid), then the GLUTEN-FREE PRETZELS bag (Snyder's GF Pretzel Sticks, Meets every filter). Champion.
// Twist: the judge takes a pretzel from the gluten-free bag, bites it, and is surprised.
import { smooth, V, camKeys, blinkAt, handAt, lerp, biteK, chewing, biteHand } from './kit.js';
import { SEAT, C1, C2, JT, ST, RB, GB } from './world.js';
export const TOTAL = 992;
export const SAM = { jacket: '#b89c6a', pants: '#3b3f52', boots: '#2a1a12', hat: 'fedora', hatCol: '#4a4652', hair: '#3b2a20', skin: '#c98a5a', collar: '#fbf6ee', lapel: true, belt: '#7a6040', nobuttons: true, longHair: true };
export const JUDGE = { jacket: '#5b5f6a', pants: '#3b3f48', boots: '#2a1a12', hat: 'bald', hair: '#d4d4da', glasses: true, bowtie: '#c0392b', collar: '#ffffff', skin: '#e8b996', lapel: true, nobuttons: true, moustache: '#c8c8ce' };
export const ROSA = { jacket: '#e07a5f', pants: '#3b3f52', boots: '#2a1a12', hat: 'pony', hair: '#5a3420', skin: '#a86b4a', collar: '#f4efe4' };
export const DEV = { jacket: '#2a9d8f', pants: '#2f3342', boots: '#1b1b22', hat: 'hair', hair: '#1b1b1b', skin: '#f1c6a0', collar: '#ffffff' };
export const SHOTS = [
  { id: 1, a: 0, b: 131 },    // wide: Sam at the mic, the toughest speller in the bee
  { id: 2, a: 132, b: 283 },  // Sam at the mic: MALT, M-A-L-T, contains gluten
  { id: 3, a: 284, b: 322 },  // judge: Correct (bell)
  { id: 4, a: 323, b: 511 },  // Sam at the mic: SEITAN, S-E-I-T-A-N, basically pure gluten
  { id: 5, a: 512, b: 543 },  // judge: Correct (bell)
  { id: 6, a: 544, b: 826 },  // final round: the snack table — scan PRETZELS (wheat), scan GF bag (meets every filter)
  { id: 7, a: 827, b: 856 },  // wide: Champion
  { id: 8, a: 857, b: 991 },  // the judge tries one from the gluten-free bag
].map((s) => ({ ...s, set: 'stage' }));
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const SX = 0, SZ = 0.2;                       // Sam at the microphone
export const JX = JT.x, JZ = -0.12;                  // judge seated behind his table (card plane in front of the bell)
export const KX = ST.x - 0.12, KZ = ST.z - 0.34;     // Sam behind the snack table (shot 6)
export const QX = ST.x + 0.2, QZ = ST.z - 0.3, PX = ST.x - 0.25, PZ = ST.z - 0.52;   // shot 8: judge at the GF bag, Sam beside him (0.22 m further back)
const lerp2 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
const still = (s, f, p0, l0, fov = 46, p1 = null, l1 = null) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p1 || p0.clone(), look: l1 || l0.clone(), fov }], f, 0);
// bell presses: [down start, contact, release]
const PRESS = [[285, 290, 296], [512, 516, 522]];
function bell(f) { for (const [a, b, c] of PRESS) { if (f >= a - 6 && f < b) return smooth((f - (a - 6)) / (b - a + 6)); if (f >= b && f < c) return 1; if (f >= c && f < c + 8) return 1 - smooth((f - c) / 8); } return 0; }
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: s.set, actors: [], cInf: 1, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, press: 0 };
  const wide = s.id === 1 || s.id === 7;
  const mic = s.id === 2 || s.id === 4;
  const onStage = s.id <= 5 || s.id === 7;
  // ---- contestants (seated behind Sam on folding chairs) ----
  if (onStage) {
    const clap = s.id === 7 ? Math.abs(Math.sin((f - 827) * 0.55)) : 0;
    st.actors.push({ id: 'rosa', o: ROSA, view: 'front', x: C1.x, y: 0, z: C1.z, blob: 0.4, op: { mode: 'sit', seat: SEAT, seed: 3, blink: blinkAt(f, 3), expr: s.id === 7 ? 'smile' : 'nervous', look: 0.3, facing: 0.15,
      hands: s.id === 7 ? [handAt(-0.05 - 0.07 * clap, 1.0), handAt(0.05 + 0.07 * clap, 1.0)] : [handAt(-0.15, 0.6), handAt(0.15, 0.6)] } });
    st.actors.push({ id: 'dev', o: DEV, view: 'front', x: C2.x, y: 0, z: C2.z, blob: 0.4, op: { mode: 'sit', seat: SEAT, seed: 6, blink: blinkAt(f, 6), expr: 'smile', look: -0.3, facing: -0.15,
      hands: s.id === 7 ? [handAt(-0.05 - 0.07 * clap, 1.0), handAt(0.05 + 0.07 * clap, 1.0)] : [handAt(-0.15, 0.6), handAt(0.15, 0.6)] } });
  }
  // ---- Sam at the microphone ----
  if (onStage) {
    let expr = 'stern';
    if (s.id === 1) expr = f < 70 ? 'neutral' : 'stern';
    if (s.id === 2) expr = f >= 256 ? 'grin' : 'stern';
    if (s.id === 4) expr = f >= 468 ? 'grin' : 'stern';
    if (s.id === 7) expr = 'grin';
    const up = s.id === 7 ? smooth((f - 830) / 8) : 0;      // Champion: both fists up
    st.actors.push({ id: 'sam', o: SAM, view: 'front', x: SX, y: 0, z: SZ, blob: 0.5, op: { mode: 'stand', seed: 9, blink: blinkAt(f, 2), expr, look: 0.05, facing: 0,
      hands: [handAt(-0.24 - 0.06 * up, 0.86 + 0.95 * up), handAt(0.24 + 0.06 * up, 0.86 + 0.95 * up)] } });
  }
  // ---- judge seated at his table ----
  if (onStage) {
    const p = bell(f), hand = lerp2([0.24, 0.98], [0.29, 0.86], p);
    st.press = p > 0.9 ? 1 : 0;
    const jExpr = s.id === 3 || s.id === 5 ? (p > 0.5 ? 'grin' : 'smile') : 'smile';
    st.actors.push({ id: 'judge', o: JUDGE, view: 'front', x: JX, y: 0, z: JZ, blob: 0.3, op: { mode: 'sit', seat: SEAT, seed: 5, blink: blinkAt(f, 5), expr: jExpr, look: -0.35, facing: -0.2,
      hands: [handAt(-0.2, 0.82), handAt(...hand)] } });
  }
  // ---- shot 6: Sam at the snack table with her phone ----
  if (s.id === 6) {
    const lift = smooth((f - 614) / 10), toR = smooth((f - 630) / 12), toG = smooth((f - 748) / 12), down = smooth((f - 806) / 12);
    let hand = lerp2([0.24, 0.86], [0.14, 1.14], lift);
    hand = lerp2(hand, [RB.x - KX - 0.02, 1.08], toR); hand = lerp2(hand, [GB.x - KX - 0.08, 1.08], toG); hand = lerp2(hand, [0.14, 1.14], down);
    const expr = f >= 776 ? 'grin' : f >= 690 ? 'shock' : f >= 614 ? 'stern' : 'neutral';
    st.actors.push({ id: 'sam', o: SAM, view: 'front', x: KX, y: 0, z: KZ, blob: 0.4, op: { mode: 'stand', seed: 9, blink: blinkAt(f, 2), expr, look: f >= 614 ? 0.35 : 0.1, facing: 0.1,
      prop: f >= 614 ? 'phone' : null, hands: [handAt(-0.2, 0.84), handAt(...hand)] } });
  }
  // ---- shot 8: the judge tries one ----
  if (s.id === 8) {
    const bites = [894], k = biteK(f, bites), rest = [0.22, 1.12];
    const reach = smooth((f - 858) / 10), lift = smooth((f - 874) / 10);
    const op = { mode: 'stand', seed: 5, facing: -0.15, propAng: 0 };
    const inBag = [GB.x - QX - 0.02, 1.02];
    let hand = lerp2([0.2, 0.86], inBag, reach); let prop = null;
    hand = handAt(...hand);
    if (f >= 870) { prop = f >= 900 ? 'pretzh' : 'pretz1'; hand = handAt(...lerp2(inBag, rest, lift)); if (f >= 884) hand = biteHand(JUDGE, { ...op, prop }, k, rest, prop, 0); }
    const jExpr = f >= 905 ? 'shock' : chewing(f, bites) ? 'smile' : 'smile';
    st.actors.push({ id: 'judge', o: JUDGE, view: 'front', x: QX, y: 0, z: QZ, blob: 0.4, op: { ...op, blink: f >= 905 ? 0 : blinkAt(f, 5), expr: jExpr, look: f >= 905 ? 0 : 0.2, overHead: true, prop,
      hands: [handAt(-0.2, 0.84), hand] } });
    st.actors.push({ id: 'sam', o: SAM, view: 'front', x: PX, y: 0, z: PZ, blob: 0.4, op: { mode: 'stand', seed: 9, blink: blinkAt(f, 2), expr: f >= 905 ? 'grin' : 'smile', look: 0.35, facing: 0.15,
      hands: [handAt(-0.2, 0.84), handAt(0.2, 0.84)] } });
  }
  // ---- cameras ----
  if (wide) st.cam = still(s, f, V(0.12, 1.55, 6.6), V(0.12, 1.45, 0), 46, V(0.12, 1.53, 6.2), V(0.12, 1.45, 0));
  if (mic) st.cam = still(s, f, V(0.02, 1.55, 3.3), V(0.02, 1.6, 0), 46, V(0.02, 1.55, 3.1), V(0.02, 1.6, 0));
  if (s.id === 3 || s.id === 5) st.cam = still(s, f, V(JX - 0.15, 1.5, 3.3), V(JX - 0.15, 0.85, -0.1), 44, V(JX - 0.15, 1.49, 3.2), V(JX - 0.15, 0.85, -0.1));
  if (s.id === 6) st.cam = still(s, f, V(ST.x + 0.08, 1.55, 3.4), V(ST.x + 0.08, 1.58, 0.3), 46, V(ST.x + 0.08, 1.55, 3.15), V(ST.x + 0.08, 1.58, 0.3));
  if (s.id === 8) st.cam = still(s, f, V(ST.x + 0.0, 1.5, 3.45), V(ST.x + 0.0, 1.5, 0.3), 40, V(ST.x + 0.0, 1.5, 3.35), V(ST.x + 0.0, 1.5, 0.3));
  st.focus = st.cam.pos.distanceTo(st.cam.look);
  return st;
}
