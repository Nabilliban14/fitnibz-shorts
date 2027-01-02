// Shared motion helpers (pure functions of the frame).
import * as THREE from 'three';
export const FPS = 30;
export const clamp01 = (x) => Math.max(0, Math.min(1, x));
export const smooth = (x) => { const u = clamp01(x); return u * u * u * (u * (u * 6 - 15) + 10); };
export const easeOut = (x) => 1 - (1 - clamp01(x)) ** 3;
export const backOut = (x, s = 1.7) => { const t = clamp01(x) - 1; return t * t * ((s + 1) * t + s) + 1; };
export const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const lerp = (a, b, t) => a + (b - a) * t;
/** camera from keys [{f, pos, look, fov, roll, ease}] + creeping push toward look */
export function camKeys(keys, f, creep = 0.0012, ease = smooth) {
  let a = keys[0], b = keys[0], t = 0;
  for (let i = 0; i < keys.length - 1; i++) if (f >= keys[i].f) { a = keys[i]; b = keys[i + 1]; t = (f - a.f) / Math.max(1, b.f - a.f); }
  if (f >= keys[keys.length - 1].f) { a = b = keys[keys.length - 1]; t = 0; }
  const e = (b.ease ?? ease)(t);
  const pos = a.pos.clone().lerp(b.pos, e), look = a.look.clone().lerp(b.look, e);
  const fov = a.fov + (b.fov - a.fov) * e, roll = (a.roll ?? 0) + ((b.roll ?? 0) - (a.roll ?? 0)) * e;
  pos.lerp(look, Math.min(0.25, (f - keys[0].f) * creep));
  return { pos, look, fov, roll };
}
export const walkX = (f, a, b, x0, x1) => x0 + (x1 - x0) * clamp01((f - a) / (b - a));
export const blinkAt = (f, seed) => { const p = (f + seed * 37) % (45 + seed * 7); return p < 4 ? 1 : 0; };
/** small alternating shake for n frames after f0 */
export const jolt = (f, f0, n = 7) => (f >= f0 && f < f0 + n ? f - f0 : 0);

/** hand target in card design units: dx metres right of the card centre, dy metres above the card origin (scale 1) */
export const handAt = (dx, dy) => [300 + dx / 0.00216, 975 - dy / 0.00216];
/** seat geometry: put a seated card at the seat's front edge on the floor, hips at seat height */
export const SEAT = 0.51;
/** eating cycle: 0 = hand down at the plate, 1 = food at the mouth; bites start at the given frames, each ~16 frames */
export function biteK(f, starts, up = 5, hold = 5, down = 6) {
  for (const s of starts) { const L = f - s; if (L >= 0 && L < up + hold + down) return L < up ? smooth(L / up) : L < up + hold ? 1 : 1 - smooth((L - up - hold) / down); }
  return 0;
}
/** chewing after a bite: true on alternate 3-frame beats for ~20 frames after each bite */
export const chewing = (f, starts) => starts.some((s) => f - s >= 8 && f - s < 28 && Math.floor((f - s) / 3) % 2 === 0);

// ---- eating / drinking contact (Nabil, Dec 7: "the fork goes past his mouth or behind his head") ----
import { mouthAnchor } from './lib/toon.js';
/** where each held prop's bite point / rim sits relative to the hand, in card u (x right, y down) */
export const BITE = { bagelt: [0, -34], bagelh: [0, -45], whistle: [0, -9], fudge: [0, -14], fudgeh: [0, -9], fork: [2, -45], noodfork: [2, -45], spoon: [2, -47], spoonv: [2, -47], chip1: [2, -12], nug1: [2, -12], bar: [0, -40], mug: [-1, -26], cup: [0, -30], bagel: [0, -30], donut: [0, -18], icecream: [0, -19], baklava: [0, -40], cola: [0, -40], olipop: [0, -40], mwbar: [0, -42], bbar: [0, -42], nesq: [0, -48], fshake: [0, -48], cookie: [2, -16], qcookie: [2, -16], waffle: [0, -18], kwaffle: [0, -18], bar1: [0, -42], bar2: [0, -42], bar3: [0, -42], bar4: [0, -42], caramel: [1, -10], dud: [1, -10], brownie: [0, -18], pbrown: [0, -18], crisp: [0, -16], nchip: [1, -12], pop1: [1, -11], frap: [0, -48], ppcafe: [0, -48], clif: [0, -42], fbar: [0, -42], mgbar: [0, -42], pnbar: [0, -42], tnbar: [0, -42], candyk: [0, -42], david: [0, -42], granb: [0, -42], kindmax: [0, -42], larab: [0, -42], sardcr: [0, -12], chkcr: [0, -12], pcrack: [0, -26], puff1: [1, -8], olive1: [1, -10], pretz1: [1, -14], pretzh: [1, -14], pretz3: [1, -14], gator: [0, -42], ricec: [2, -32], dchip: [2, -16], gchewy: [0, -39], nvlayer: [0, -39] };
/** mouth position of a front card in metres relative to the card origin: { dx, dy, u } */
export function mouthAt(o, op) { const m = mouthAnchor(o, op); return { dx: (m.x - 300) * 0.00216, dy: (975 - m.y) * 0.00216, u: m.u * 0.00216, card: m }; }
/** EAT_ANG: utensils come in at an angle from the hand side (Nabil, Dec 7: "it should go at an angle, it looks weird going straight up"); pass it as op.propAng and draw the arm over the head (overHead: true) for the whole eating shot so nothing slips behind the head */
export const EAT_ANG = -0.75;
/** hand target (card units) for a bite cycle: k = 0 rest hand [dx, dy] in metres, k = 1 the prop's bite point exactly at the mouth */
export function biteHand(o, op, k, rest, prop = op.prop, ang = op.propAng || 0) {
  const m = mouthAnchor(o, op), b0 = (prop === 'gchewy' || prop === 'nvlayer') ? [0, 4 - 48 * (op.barLeft ?? 1) + 5] : BITE[prop] || [0, -30], /* pottery-bar: bitten bars aim their current top at the mouth */ b = [b0[0] * Math.cos(ang) - b0[1] * Math.sin(ang), b0[0] * Math.sin(ang) + b0[1] * Math.cos(ang)];
  const at = [m.x - b[0] * m.u, m.y - b[1] * m.u], r = handAt(rest[0], rest[1]);
  return [r[0] + (at[0] - r[0]) * k, r[1] + (at[1] - r[1]) * k];
}
