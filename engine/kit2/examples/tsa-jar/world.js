// TSA Took the Peanut Butter — airport (x 0: gate, x 20: kiosk, x 40: security; airport.js) + night home kitchen for the packing flashback (x 100).
import * as THREE from 'three';
import { makeHome } from './sets.js';
import { makeAirport, pbJar, bar, bag } from './airport.js';
const airport = makeAirport(0), home = makeHome(100, true);
const scene = airport.group.parent;
export const K = 20, S = 40, HX = 100, TABLE = 0.77;
// packing flashback: four items lined up on the home table (front edge z 0.5) — positions in world space
export const ITEMS = { bar: [HX - 0.38, TABLE, 0.2], jerky: [HX - 0.13, TABLE, 0.18], trail: [HX + 0.13, TABLE, 0.18], pb: [HX + 0.37, TABLE, 0.2] };
const it = { bar: bar(scene), jerky: bag(scene, 'jerky', '#8a4a2a', '#f2c14e', 'JERKY'), trail: bag(scene, 'trail', '#c9a36a', '#56a85e', 'TRAIL'), pb: pbJar(scene) };
// security: the same jar + the other items in the bin; a trail-mix bag on the gate seat
const trailSeat = bag(scene, 'trail', '#c9a36a', '#56a85e', 'TRAIL'); trailSeat.position.set(0.6 + 1.86 + 0.28, 0.47, -1.25); trailSeat.rotation.x = -0.15;
const binBar = bar(scene), binJerky = bag(scene, 'jerky', '#8a4a2a', '#f2c14e', 'JERKY');
binBar.position.set(S - 1.75, 0.88, -1.6); binJerky.position.set(S - 1.42, 0.88, -1.62); binJerky.rotation.x = -1.35;
export const SETS = { airport, home: { group: home.group, light: { ...home.light } } };
export function setWorld(st, f) {
  home.update({ food: [] });
  for (const k in it) { const p = st.items && st.items[k]; it[k].visible = !!p; if (p) { it[k].position.set(p[0], p[1], p[2]); it[k].scale.setScalar((p[3] ?? 1) * 0.72); } }
  if (st.jar) { it.pb.visible = true; it.pb.position.set(st.jar[0], st.jar[1], st.jar[2]); it.pb.rotation.set(0, 0, st.jar[3] || 0); it.pb.scale.setScalar(1); } else it.pb.rotation.set(0, 0, 0);
  trailSeat.visible = !!st.trailSeat; binBar.visible = binJerky.visible = !!st.bin;
}
