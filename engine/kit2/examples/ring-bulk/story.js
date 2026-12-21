// In This Corner: Breakfast — shot plan (30 fps). Bulking. Boxing ring in a dark arena (new).
// The ring announcer (new, tux, silver hair + moustache, microphone) introduces Dante (new, skinny 19-year-old, red tank top, navy
// trunks) at 138 lb, trying to bulk, vs. his undefeated opponent: breakfast, one rice cake (35 cal) standing on the blue corner's stool.
// Round one: Fitnibz → Goal Presets → Bulking → Sort by Calories → Perfect Bar Peanut Butter (340 cal, 17 g protein; Whole Foods Domain,
// Austin: Dairy, $9.99 4-ct). Jab, jab (two bites), gone (third). The rice cake topples flat. The announcer raises Dante's arm — wait:
// Round two: lunch.
import { smooth, easeOut, backOut, V, camKeys, blinkAt, jolt, handAt, lerp, clamp01, biteK, chewing, biteHand, BITE } from './kit.js';
import { STAGE, STOOL_L, STOOL_R } from './world.js';
export const TOTAL = 1052;
export const DANTE = { jacket: '#d64545', pants: '#1f2a44', boots: '#f4f1ea', hat: 'hair', hair: '#1a1a1a', skin: '#8a5a3a', bare: true, muscle: 0, collar: '#d64545' };
export const ANN = { jacket: '#1b1b22', pants: '#1b1b22', boots: '#111114', hat: 'hair', hair: '#b8bcc6', skin: '#f1c9a5', moustache: '#b8bcc6', collar: '#ffffff', tie: '#b3263f', lapel: '#3a3a44' };
export const SHOTS = [
  { id: 1, a: 0, b: 52 }, { id: 2, a: 53, b: 83 }, { id: 3, a: 84, b: 218 }, { id: 4, a: 219, b: 304 }, { id: 5, a: 305, b: 418 },
  { id: 6, a: 419, b: 456 }, { id: 7, a: 457, b: 808 }, { id: 8, a: 809, b: 862 }, { id: 9, a: 863, b: 918 }, { id: 10, a: 919, b: 963 },
  { id: 11, a: 964, b: 1051 },
].map((s) => ({ ...s, set: 'ring' }));
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const DX = -1.25, DZ = -3.5;           // Dante in front of his stool (back-left corner)
export const AX = 0.1, AZ = -2.4;             // announcer, centre ring
export const BITES = [812, 828, 844];
export const TOPPLE = [873, 885];             // rice cake falls flat on its stool
BITE.micA = [-20, -42];                       // mic head sits just beside/below the mouth (head = hand + [0,-34]u)
const barLeft = (f) => (f < BITES[0] + 5 ? 1 : f < BITES[1] + 5 ? 0.66 : f < BITES[2] + 5 ? 0.33 : 0);
export const cakeK = (f) => smooth((f - TOPPLE[0]) / (TOPPLE[1] - TOPPLE[0]));
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: s.set, actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, cakeK: cakeK(f), hideBan: s.id !== 1 && s.id !== 6 };
  const put = (id, o, x, z, op, extra = {}) => st.actors.push({ id, o, view: 'front', x, y: STAGE, z, blob: 0.4, ...extra, op: { mode: 'stand', seed: id === 'dante' ? 7 : 19, blink: blinkAt(f, id === 'dante' ? 3 : 5), facing: 0, look: 0, expr: 'neutral', ...op } });
  const still = (p0, l0, fov = 46) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p0.clone(), look: l0.clone(), fov }], f, 0.0008);
  const glide = (p0, l0, p1, l1, fov = 46) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p1, look: l1, fov }], f, 0);
  const fin = () => 0;   // hard cuts (reviewer, Dec 22)
  /** announcer with the mic at his mouth in hands[1]; free = hands[0] */
  const ann = (x, z, free, op = {}, extra = {}) => { const o = { prop: 'mic', overHead: true, expr: 'grin', ...op }; o.hands = [free, null]; o.hands[1] = biteHand(ANN, o, 1, [0.2, 1.0], 'micA'); put('ann', ANN, x, z, o, extra); };
  const dante = (x, z, op) => put('dante', DANTE, x, z, op);
  const DMED = [V(DX + 0.15, 2.2, DZ + 3.0), V(DX + 0.05, 1.85, DZ)];
  switch (s.id) {
    case 1: { // Ladies and gentlemen! (wide from outside the ring: the arena, the announcer mid-ring, arm up)
      st.cam = glide(V(0, 3.0, 5.6), V(0, 1.75, -2.4), V(0, 2.85, 5.0), V(0, 1.8, -2.4), 50);
      const up = backOut(clamp01((f - 6) / 10), 1.6);
      ann(AX, AZ, handAt(lerp(-0.24, -0.42, up), lerp(0.92, 1.62, up)));
      dante(DX, DZ, { expr: 'nervous', look: 0.3, hands: [handAt(-0.2, 0.88), handAt(0.2, 0.88)] });
      st.focus = st.cam.pos.distanceTo(V(0, 1.8, AZ)); st.cInf = 0.6; break;
    }
    case 2: { // In this corner, (medium: he swings his free arm toward the red corner)
      st.cam = still(V(AX + 0.1, 2.3, AZ + 3.2), V(AX, 1.85, AZ), 46);
      const pt = backOut(clamp01((f - 56) / 9), 1.5);
      ann(AX, AZ, handAt(lerp(-0.42, -0.5, pt), lerp(1.62, 1.38, pt)), { look: -0.5 * pt, facing: -0.2 * pt });
      st.focus = st.cam.pos.distanceTo(V(AX, 2.2, AZ)); st.cInf = 1.4; st.flash = fin(); break;
    }
    case 3: { // weighing 138 pounds and trying to bulk: Dante! (red corner: Dante bounces, then flexes on his name — tiny arms)
      st.cam = still(DMED[0], DMED[1], 46);
      const flex = backOut(clamp01((f - 180) / 8), 1.8), bob = 0.012 * Math.sin(f * 0.45) * (1 - flex);
      const hands = flex > 0.01
        ? [handAt(lerp(-0.2, -0.34, flex), lerp(0.88, 1.52, flex)), handAt(lerp(0.2, 0.34, flex), lerp(0.88, 1.52, flex))]
        : [handAt(-0.16, 1.08 + bob), handAt(0.16, 1.1 - bob)];     // guard up, bouncing
      dante(DX, DZ + bob, { expr: f > 180 ? 'grin' : 'smile', look: 0.05, hands });
      st.focus = st.cam.pos.distanceTo(V(DX, 2.1, DZ)); st.cInf = 1.4; st.flash = fin(); break;
    }
    case 4: { // And his opponent, undefeated all week: (announcer, mirrored, points to the blue corner)
      st.cam = still(V(AX - 0.1, 2.3, AZ + 3.2), V(AX, 1.85, AZ), 46);
      const pt = backOut(clamp01((f - 224) / 9), 1.5);
      ann(AX, AZ, handAt(lerp(-0.24, -0.5, pt), lerp(0.92, 1.38, pt)), { look: -0.5 * pt, facing: -0.2 * pt, expr: f > 262 ? 'neutral' : 'grin' }, { flip: true });
      st.focus = st.cam.pos.distanceTo(V(AX, 2.2, AZ)); st.cInf = 1.4; st.flash = fin(); break;
    }
    case 5: { // breakfast. One rice cake. Thirty-five calories. (insert: the rice cake on the blue stool; slow push)
      st.cam = glide(V(STOOL_R[0] - 0.05, 1.42, STOOL_R[1] + 1.3), V(STOOL_R[0], 1.2, STOOL_R[1]), V(STOOL_R[0] - 0.03, 1.36, STOOL_R[1] + 1.05), V(STOOL_R[0], 1.2, STOOL_R[1]), 46);
      st.focus = st.cam.pos.distanceTo(V(STOOL_R[0], 1.22, STOOL_R[1])); st.cInf = 2.5; st.flash = fin(); break;
    }
    case 6: { // Round one! (wide from the front-right: bell table in the foreground, both corners; announcer steps out of the way)
      st.cam = still(V(1.6, 2.35, 3.6), V(0.1, 1.35, -2.6), 52);
      ann(1.0, -1.2, handAt(-0.4, 1.55), { look: 0.2 });
      dante(DX, DZ, { expr: 'neutral', look: 0.4, facing: 0.25, hands: [handAt(-0.16, 1.08), handAt(0.16, 1.1)] });
      st.kick = jolt(f, 432, 6);
      st.focus = st.cam.pos.distanceTo(V(0, 1.6, -2.5)); st.cInf = 0.6; st.flash = fin(); break;
    }
    case 7: { // Dante opens Fitnibz … dairy case at Whole Foods. (medium on Dante with his phone; phone overlay)
      st.cam = still(DMED[0], DMED[1], 46);
      const dn = smooth((f - 797) / 5), upb = smooth((f - 803) / 5), hasBar = f >= 803;
      const hand = f < 803 ? handAt(lerp(0.16, 0.24, dn), lerp(1.15, 0.74, dn)) : handAt(lerp(0.24, 0.2, upb), lerp(0.74, 1.1, upb));   // phone into the trunks pocket, Perfect Bar out
      dante(DX, DZ, { prop: f < 802 ? 'phone' : hasBar ? 'pfbar' : null, overHead: true, expr: f > 660 ? 'grin' : 'neutral', look: 0.1, hands: [handAt(-0.2, 0.88), hand] });
      st.focus = st.cam.pos.distanceTo(V(DX, 2.1, DZ)); st.cInf = 1.4 + 11 * smooth((f - 462) / 10) * (1 - smooth((f - 790) / 10)); st.flash = fin(); break;
    }
    case 8: { // Jab. Jab. Gone. (closer: three quick bites of the Perfect Bar; jab-like snaps)
      st.cam = still(V(DX + 0.1, 2.2, DZ + 2.3), V(DX + 0.05, 1.98, DZ), 46);
      const k = biteK(f, BITES, 4, 4, 5), left = barLeft(f), top = 4 - 48 * left;
      BITE.pfbarS = [0, top + 26];
      const op = { prop: left > 0 ? 'pfbar' : null, barLeft: left, overHead: true, expr: k > 0.5 ? 'shock' : chewing(f, BITES) ? (Math.floor(f / 3) % 2 ? 'grin' : 'neutral') : f >= 849 ? 'grin' : 'neutral', look: 0.05, hands: [handAt(-0.16, 1.08)] };
      op.hands.push(left > 0 ? biteHand(DANTE, op, k, [0.2, 1.1], 'pfbarS') : handAt(lerp(0.2, 0.34, smooth((f - 850) / 6)), lerp(1.1, 1.5, smooth((f - 850) / 6))));
      if (left === 0) op.hands[0] = handAt(lerp(-0.16, -0.34, smooth((f - 850) / 6)), lerp(1.08, 1.5, smooth((f - 850) / 6)));
      dante(DX, DZ, op);
      st.focus = st.cam.pos.distanceTo(V(DX, 2.15, DZ)); st.cInf = 1.8; st.flash = fin(); break;
    }
    case 9: { // The rice cake is down! (blue corner: it topples back flat onto its stool)
      st.cam = still(V(STOOL_R[0] - 0.1, 1.95, STOOL_R[1] + 1.15), V(STOOL_R[0], 1.12, STOOL_R[1]), 48);
      st.kick = jolt(f, TOPPLE[1], 7);
      st.focus = st.cam.pos.distanceTo(V(STOOL_R[0], 1.18, STOOL_R[1])); st.cInf = 2.2; st.flash = fin(); break;
    }
    case 10: case 11: { // And the winner is... wait. Round two: lunch. (two-shot from outside the ring: the announcer holds up Dante's wrist)
      st.cam = camKeys([{ f: 919, pos: V(0.03, 2.2, -0.26), look: V(0.03, 1.62, -2.35), fov: 62 }, { f: 1051, pos: V(0.03, 2.2, -0.26), look: V(0.03, 1.62, -2.35), fov: 62 }], f, 0.0004);   // inside the ring: no front rope across the feet, one framing for both shots
      const PX = -0.27, PZ = -2.45, QX = 0.33, QZ = -2.22;
      const raise = s.id === 10 ? smooth((f - 921) / 12) : 1 - smooth((f - 990) / 10);
      const pump = s.id === 10 ? 0.035 * Math.sin((f - 933) * 0.42) * smooth((f - 933) / 6) : 0;   // celebratory fist pumps (no frozen hold)
      const wrist = [lerp(0.24, 0.3, raise), lerp(1.0, 1.66, raise) + pump];      // Dante's right hand (rel. to Dante)
      const growl = s.id === 11 && f > 1000;
      const dHands = [growl ? handAt(-0.08, 0.98) : handAt(-0.2, 0.88), handAt(...wrist)];
      if (growl) dHands[1] = handAt(lerp(wrist[0], 0.08, smooth((f - 1000) / 8)), lerp(wrist[1], 0.92, smooth((f - 1000) / 8)));
      dante(PX, PZ, { expr: s.id === 10 ? 'grin' : f < 975 ? 'neutral' : 'nervous', look: s.id === 11 && f < 990 ? 0.5 : 0.1, hands: dHands });
      // announcer's left hand grips Dante's wrist while it is up, then lets go and drops when the arm comes down
      const grip = s.id === 10 || f < 990;
      const free = grip ? handAt(PX + wrist[0] - QX, wrist[1] - 0.06) : handAt(lerp(PX + 0.3 - QX, -0.24, smooth((f - 990) / 10)), lerp(1.6, 0.92, smooth((f - 990) / 10)));
      ann(QX, QZ, free, { expr: s.id === 10 ? 'grin' : f > 970 ? 'shock' : 'grin', look: s.id === 11 && f > 966 ? -0.4 : -0.1, facing: -0.15 });
      st.kick = jolt(f, 987, 6);
      st.focus = st.cam.pos.distanceTo(V(0, 2.0, -2.3)); st.cInf = 0.9; st.flash = s.id === 10 ? fin() : 0; break;
    }
  }
  return st;
}
