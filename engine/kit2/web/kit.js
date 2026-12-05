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
