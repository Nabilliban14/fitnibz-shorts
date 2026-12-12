// The Case of the Soy Sauce — shot plan (30 fps). Sam (celiac) in fedora + trench coat, sushi night at home, noir grade.
// Suspect mugshots (rice, salmon, seaweed), the scan of the soy sauce (contains wheat), the reveal, Filters → Gluten-Free →
// San-J tamari, colour returns on "case closed" and Sam eats a nigiri with the tamari on the table.
import { clamp01, smooth, V, camKeys, blinkAt, jolt, handAt, biteK, chewing, biteHand } from './kit.js';
import { SUS, SOY } from './world.js';
export const TOTAL = 784;
export const SAM = { jacket: '#b89c6a', pants: '#3b3f52', boots: '#2a1a12', hat: 'fedora', hatCol: '#4a4652', hair: '#3b2a20', skin: '#c98a5a', collar: '#f4f1ea', lapel: true, tie: '#7a2a2a', belt: '#7a6040', nobuttons: true };
export const SHOTS = [
  { id: 1, a: 0, b: 137 },    // Sam has celiac disease; sushi night doesn't add up
  { id: 2, a: 138, b: 184 },  // mugshot 1: the rice? Clean.
  { id: 3, a: 185, b: 231 },  // mugshot 2: the salmon? Clean.
  { id: 4, a: 232, b: 293 },  // mugshot 3: the seaweed? Clean as a whistle.
  { id: 5, a: 294, b: 475 },  // Sam scans the soy sauce → Contains gluten, wheat, which you avoid
  { id: 6, a: 476, b: 547 },  // mugshot: the soy sauce was wheat all along
  { id: 7, a: 548, b: 672 },  // Filters → Gluten-Free → San-J Tamari → Meets every filter
  { id: 8, a: 673, b: 783 },  // case closed: colour returns, Sam eats sushi, tamari on the table
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const T = 0.77, SEATZ = -0.62, SEAT = 0.51, SX = 1.05, SZ = 0.65;
export const COLOR_F = 677;
const still = (s, f, p0, l0, fov, p1, l1, fov1) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p1 || p0, look: l1 || l0, fov: fov1 ?? fov }], f, 0);
// mugshot camera on a table item at (x, z)
const mug = (s, f, x, z, h = 0.76) => still(s, f, V(x, h + 0.14, z + 0.95), V(x, h, z - 0.1), 40, V(x, h + 0.13, z + 0.88), V(x, h, z - 0.1), 40);
export function frameState(f) {
  const s = shotAt(f);
  const noir = 1 - smooth((f - COLOR_F) / 24);
  const st = { shot: s.id, set: 'home', actors: [], cInf: 3, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, board: false, tamari: null, soy: true, sat: 1.0 - 0.8 * noir, noir, vig: 0.22 + 0.25 * noir };
  const sam = (op, x = SX, z = SZ, flip = false) => st.actors.push({ id: 'sam', o: SAM, view: 'front', x, y: 0, z, flip, op: { mode: 'stand', seed: 9, blink: blinkAt(f, 2), ...op } });
  const cut = (a) => (f < a + 5 ? 0.35 * (1 - (f - a) / 5) : 0);
  switch (s.id) {
    case 1: { // establishing: Sam inspects sushi night with a magnifier
      st.cam = still(s, f, V(0.4, 1.5, 4.3), V(0.4, 1.0, 0.0), 46, V(0.4, 1.49, 4.05), V(0.4, 1.0, 0.0), 45);
      const sweep = 0.05 * Math.sin(f * 0.06);
      sam({ prop: 'magnifier', expr: f > 95 ? 'stern' : 'neutral', facing: -0.6, look: -0.8, hands: [handAt(-0.15, 0.95), handAt(0.42 + sweep, 1.08)] }, SX, SZ, true);
      st.focus = st.cam.pos.distanceTo(V(0.6, 1.1, 0.3)); st.cInf = 2; break;
    }
    case 2: case 3: case 4: { // mugshots of the three suspects
      const i = s.id - 2, [x, z] = SUS[i];
      st.cam = mug(s, f, x, z); st.board = true; st.soy = false;
      st.focus = st.cam.pos.distanceTo(V(x, T + 0.08, z)); st.cInf = 3; st.flash = cut(s.a); break;
    }
    case 5: { // Sam scans the soy sauce: phone held out toward the bottle
      st.cam = still(s, f, V(0.95, 1.45, 3.3), V(0.88, 1.08, 0.2), 46, V(0.95, 1.44, 3.1), V(0.88, 1.08, 0.2), 45);
      const reach = smooth((f - 300) / 14);
      sam({ prop: 'phone', expr: f > 414 ? 'shock' : 'stern', facing: -0.5, look: -0.7, hands: [handAt(-0.15, 0.95), handAt(0.12 + 0.24 * reach, 1.0 + 0.04 * reach)] }, SX, SZ, true);
      st.focus = st.cam.pos.distanceTo(V(SX, 1.3, SZ)); st.cInf = f < 330 ? 3 : 3 + 12 * smooth((f - 330) / 12); st.flash = cut(s.a);
      st.kick = jolt(f, 413, 6); break;
    }
    case 6: { // the soy sauce mugshot: wheat all along
      st.cam = still(s, f, V(SOY[0] - 0.05, 1.08, SOY[1] + 1.35), V(SOY[0], 0.86, SOY[1] - 0.1), 40, V(SOY[0] - 0.05, 1.07, SOY[1] + 1.25), V(SOY[0], 0.86, SOY[1] - 0.1), 40); st.board = true; st.tents = false;
      st.focus = st.cam.pos.distanceTo(V(SOY[0], T + 0.12, SOY[1])); st.cInf = 3; st.flash = cut(s.a); st.kick = jolt(f, 503, 7); st.tint = 0.6 * smooth((f - 503) / 6); break;
    }
    case 7: { // Filters → Gluten-Free → San-J Tamari
      st.cam = still(s, f, V(0.95, 1.5, 3.4), V(0.9, 1.1, 0.2), 46, V(0.95, 1.49, 3.2), V(0.9, 1.1, 0.2), 45);
      sam({ prop: 'phone', expr: f > 636 ? 'grin' : 'stern', facing: 0, look: 0.1 }, SX, SZ);
      st.focus = st.cam.pos.distanceTo(V(SX, 1.3, SZ)); st.cInf = f < 556 ? 3 : 3 + 12 * smooth((f - 556) / 12); st.flash = cut(s.a); break;
    }
    case 8: { // case closed: colour returns, Sam seated eating a nigiri, tamari where the soy sauce stood
      st.cam = still(s, f, V(0.15, 1.42, 3.0), V(0.15, 0.98, -0.25), 46, V(0.15, 1.41, 2.8), V(0.15, 0.98, -0.25), 45);
      st.soy = false; st.tamari = [SOY[0], T, SOY[1], -0.55];
      const bites = [712, 748], k = biteK(f, bites), rest = [0.2, 0.86];
      const op = { mode: 'sit', seat: SEAT, seed: 9, facing: 0, prop: 'nigiri', propAng: 0 };
      st.actors.push({ id: 'sam', o: SAM, view: 'front', x: 0, y: 0, z: SEATZ, blob: 0.4, op: { ...op, blink: blinkAt(f, 2), overHead: true, look: 0.1, expr: k > 0.6 ? 'shock' : chewing(f, bites) ? 'smile' : 'grin', hands: [handAt(-0.18, 0.84), biteHand(SAM, op, k, rest, 'nigiri', 0)] } });
      st.focus = st.cam.pos.distanceTo(V(0, 1.1, -0.3)); st.cInf = 2; st.flash = cut(s.a) + (f >= COLOR_F && f < COLOR_F + 6 ? 0.25 * (1 - (f - COLOR_F) / 6) : 0); break;
    }
  }
  return st;
}
