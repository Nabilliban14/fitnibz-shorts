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
