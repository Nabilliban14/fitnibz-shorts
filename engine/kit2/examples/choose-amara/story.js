// Choose Amara's Adventure — shot plan (30 fps). PCOS. Holiday brunch at home, told as a choose-your-own-adventure storybook.
// Amara (new lead, 30s, burgundy sweater, curly dark hair in a bun) and her brother (new, 30s, forest-green sweater).
// Page 10 (giant blueberry muffin → muffin the size of her head → napping on the couch at 11:00) → "Go back" (reverse page turn) →
// page 12 (Fitnibz: Health → PCOS, Sort by Protein → Sweet Logic Muffin → still awake at 12:00, winning at cards) → THE END →
// her brother puts his hand on the giant muffin → page turn → PAGE 10: he's napping on the couch with it.
import { smooth, V, camKeys, blinkAt, handAt, lerp } from './kit.js';
import { T, SEAT, CSEAT, CZ, COUCH_Z, COUCH_X } from './world.js';
export const TOTAL = 1130;
export const AMARA = { jacket: '#8a2232', pants: '#2b2b3a', boots: '#3a2418', hat: 'hair', hair: '#1e120c', bun: true, curly: true, bunTie: '#f2c14e', skin: '#8d5a3b', collar: '#8a2232' };
export const BRO = { jacket: '#2f5d3a', pants: '#3b3f52', boots: '#2a1a14', hat: 'hair', hair: '#1a100a', skin: '#8d5a3b', collar: '#2f5d3a' };
export const SHOTS = [
  { id: 1, a: 0, b: 165 },      // establishing: the brunch table, the giant muffin
  { id: 2, a: 166, b: 293 },    // option 1: her hand on the muffin
  { id: 3, a: 294, b: 404 },    // PAGE 10: the muffin is the size of her head
  { id: 4, a: 405, b: 485 },    // PAGE 10: napping on the couch at 11:00
  { id: 5, a: 486, b: 869 },    // go back → option 2: she opens Fitnibz (phone)
  { id: 9, a: 870, b: 899 },     // PAGE 12: the couch is empty, the clock says 12:00
  { id: 6, a: 900, b: 1083 },   // PAGE 12: still awake at 12:00, winning at cards → THE END → brother's hand on the muffin
  { id: 7, a: 1084, b: 1129 },  // PAGE 10 (again): brother napping with the muffin
].map((s) => ({ ...s, set: 'home' }));
export const WIPES = [{ f: 293, dir: 1 }, { f: 485, dir: -1 }, { f: 869, dir: 1 }, { f: 1083, dir: 1 }];   // page turns centred on the cut
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const AX = -0.55, BX = 0.55, MUF_T = [0, T + 0.02, -0.1];
const lerp3 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
const lerp2 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
const REST_L = [-0.2, 0.82], REST_R = [0.2, 0.82];
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: s.set, actors: [], cInf: 0.9, focus: 3, cam: null, muf: MUF_T, mplate: true, phone3d: true, cards: false, handDown: false, clock: 10, sleep: null };
  // ---------- Amara at the table ----------
  const am = { id: 'amara', o: AMARA, view: 'front', x: AX, y: 0, z: CZ, blob: 0.4, op: { mode: 'sit', seat: SEAT, seed: 3, blink: blinkAt(f, 3), expr: 'smile', look: 0.3, facing: 0.15, hands: [handAt(...REST_L), handAt(...REST_R)] } };
  const br = { id: 'bro', o: BRO, view: 'front', x: BX, y: 0, z: CZ, blob: 0.4, op: { mode: 'sit', seat: SEAT, seed: 7, blink: blinkAt(f, 7), expr: 'smile', look: -0.3, facing: -0.15, hands: [handAt(...REST_L), handAt(...REST_R)] } };
  if (s.id === 1) { am.op.expr = f < 70 ? 'neutral' : 'smile'; am.op.look = 0.4; br.op.look = -0.4; }
  if (s.id === 2) { // her hand travels to the muffin's left side and rests on it
    const k = smooth((f - 200) / 24); am.op.hands[1] = handAt(...lerp2(REST_R, [0.36, 0.98], k)); am.op.expr = f > 225 ? 'grin' : 'smile'; am.op.look = 0.5; }
  if (s.id === 3) { // lifts the muffin up beside her head (palm under it)
    const k = smooth((f - 298) / 26), p = lerp3([0, T + 0.02, -0.1], [-0.08, 1.12, -0.4], k);
    st.muf = p; st.mplate = true; am.op.hands[1] = handAt(lerp(0.36, p[0] - AX, k), lerp(0.98, p[1] - 0.03, k));
    am.op.expr = f > 340 ? 'grin' : 'smile'; am.op.look = 0.5; }
  if (s.id === 5) { // go back: muffin on the table; she picks up her phone (from the table at 520)
    // right hand reaches the phone lying at the table's back edge (500-510), grips it (510-514), lifts it to her chest (514-528)
    const GRIP = [0.25, 0.755], reach = smooth((f - 500) / 10), lift = smooth((f - 514) / 14), down = smooth((f - 852) / 12);
    if (f < 514) { am.op.hands[1] = handAt(...lerp2(REST_R, GRIP, reach)); if (f >= 511) { am.op.prop = 'phone'; st.phone3d = false; } }
    else { am.op.prop = 'phone'; st.phone3d = false; am.op.hands[1] = handAt(...lerp2(lerp2(GRIP, [0.12, 0.86], lift), REST_R, down)); }
    if (f >= 864) { am.op.prop = null; }
    am.op.expr = f > 780 ? 'grin' : 'smile'; am.op.look = f > 520 ? 0 : 0.2; }
  // ---------- page 12 (+ THE END + the brother's reach) ----------
  if (s.id === 6) {
    st.cards = true; st.clock = 12; st.phone3d = true;
    const slap = smooth((f - 950) / 8);
    am.op.prop = 'mugmuf'; am.op.hands[1] = handAt(0.18, 1.0);
    if (f < 958) { am.op.fan = true; am.op.hands[0] = handAt(...lerp2([-0.22, 1.02], [-0.05, 0.82], slap)); }
    else { st.handDown = true; am.op.hands[0] = handAt(...lerp2([-0.05, 0.82], [-0.2, 0.86], smooth((f - 962) / 10))); }
    am.op.expr = f > 958 ? 'grin' : 'smile'; am.op.look = f > 1030 ? 0.5 : 0.1;
    // brother's fan: held up, then set face down on the table (1018-1028) before he reaches for the muffin
    const setDown = smooth((f - 1018) / 8), back = smooth((f - 1028) / 8);
    br.op.fan = f < 1026; st.broPile = f >= 1026; br.op.hands[0] = handAt(...lerp2(lerp2([-0.12, 1.0], [-0.1, 0.775], setDown), REST_L, back)); br.op.expr = f > 960 ? 'nervous' : 'neutral';
    // twist: brother's hand reaches the giant muffin and rests on it
    const r = smooth((f - 1040) / 16); br.op.hands[1] = handAt(...lerp2(REST_R, [-0.36, 0.98], r)); if (r > 0) { br.op.look = -0.5; br.op.expr = f > 1050 ? 'grin' : 'smile'; }
  }
  // ---------- couch naps ----------
  if (s.id === 9) { st.clock = 12; st.cam = camKeys([{ f: s.a, pos: V(COUCH_X, 1.25, 0.5), look: V(COUCH_X, 1.15, -2.6), fov: 46 }, { f: s.b, pos: V(COUCH_X, 1.25, 0.3), look: V(COUCH_X, 1.15, -2.6), fov: 46 }], f, 0); }
  if (s.id === 4 || s.id === 7) {
    st.clock = 11; st.mplate = false; st.phone3d = false;
    const who = s.id === 4 ? AMARA : BRO, id = s.id === 4 ? 'amara' : 'bro';
    st.muf = [COUCH_X, CSEAT + 0.06, COUCH_Z + 0.2];
    st.actors.push({ id, o: who, view: 'front', x: COUCH_X, y: 0, z: COUCH_Z, blob: 0.4, op: { mode: 'sit', seat: CSEAT, seed: s.id === 4 ? 3 : 7, blink: 1, expr: 'neutral', look: 0, facing: 0, headTilt: 14, hands: [handAt(-0.22, 0.66), handAt(0.22, 0.66)] } });
    st.sleep = { x: COUCH_X + 0.12, y: 1.5, z: COUCH_Z };
    st.cam = camKeys([{ f: s.a, pos: V(COUCH_X, 1.2, 0.6), look: V(COUCH_X, 1.1, -2.6), fov: 46 }, { f: s.b, pos: V(COUCH_X, 1.18, 0.3), look: V(COUCH_X, 1.1, -2.6), fov: 46 }], f, 0);
  } else if (s.id !== 9) st.actors.push(am, br);
  // ---------- cameras ----------
  const W1 = { pos: V(0, 1.36, 3.5), look: V(0, 1.06, -0.8), fov: 46 };
  switch (s.id) {
    case 1: st.cam = camKeys([{ f: 0, pos: W1.pos, look: W1.look, fov: 46 }, { f: 165, pos: V(0, 1.35, 3.3), look: V(0, 1.06, -0.8), fov: 46 }], f, 0); break;
    case 2: case 3: case 5: st.cam = camKeys([{ f: s.a, pos: V(-0.45, 1.3, 1.95), look: V(-0.33, 1.12, -0.6), fov: 46 }, { f: s.b, pos: V(-0.45, 1.3, 1.85), look: V(-0.33, 1.12, -0.6), fov: 46 }], f, 0); break;
    case 6: st.cam = camKeys([{ f: 900, pos: V(0, 1.35, 3.4), look: V(0, 1.06, -0.8), fov: 46 }, { f: 1083, pos: V(0, 1.35, 3.25), look: V(0, 1.06, -0.8), fov: 46 }], f, 0); break;
  }
  st.focus = st.cam.pos.distanceTo(V(0, 1.1, -0.6));
  return st;
}
