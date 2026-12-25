// card transforms shared by main.js (placement, checker) and story.js (aiming hands at world points, props at hands)
import * as THREE from 'three';
const SU = 0.00216;
/** a: actor {x,y,z,scale,flip,rz,recline (rad, tilts the card back about its own x axis), pivot (m, hip height above the card origin)} */
export function cardMat(a, camPos) {
  const th = Math.atan2(camPos.x - a.x, camPos.z - a.z), rec = a.recline || 0, s = a.scale ?? 1;
  const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(-rec, th, a.rz || 0, 'YXZ'));
  const S = new THREE.Vector3(a.flip ? -s : s, s, s);
  const p = new THREE.Vector3(a.x, a.y, a.z);
  if (a.pivot !== undefined && (rec || a.rz)) { // tilt + roll about the hips (pivot m above the card origin) so the hips stay on the seat
    const hl = new THREE.Vector3(0, a.pivot, 0); p.add(hl.clone().multiplyScalar(s)).sub(hl.clone().multiply(S).applyQuaternion(q)); }
  return new THREE.Matrix4().compose(p, q, S);
}
/** canvas point (design units) on the card → world */
export const cardToWorld = (a, camPos, cx, cy) => new THREE.Vector3((cx - 300) * SU, (975 - cy) * SU, 0).applyMatrix4(cardMat(a, camPos));
/** world point → canvas point on the card plane along the camera ray (so a hand drawn there covers P on screen) */
export function worldToCard(a, camPos, P) {
  const inv = cardMat(a, camPos).invert(), c = camPos.clone().applyMatrix4(inv), p = P.clone().applyMatrix4(inv), t = c.z / (c.z - p.z);
  return [300 + (c.x + (p.x - c.x) * t) / SU, 975 - (c.y + (p.y - c.y) * t) / SU];
}
