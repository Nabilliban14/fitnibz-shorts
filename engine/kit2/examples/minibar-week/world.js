// Five Nights, One Minibar — hotel room at night (hotel.js, x 0). Hero props: minibar candy bars (shelf / held bar1),
// the Barebells four-pack (armchair arm / bed), Dev's rolling suitcase.
import { makeHotel, barePack, suitcase, BED, CHAIR, MB } from './hotel.js';
const room = makeHotel(0);
const scene = room.group.parent;
const pack = barePack(scene), bag = suitcase(scene);
export { BED, CHAIR, MB };
export const SETS = { room };
export function setWorld(st) {
  room.setDoor(st.door ?? 0); room.setCandy(st.candy ?? 3);
  const p = st.pack; pack.visible = !!p; if (p) { pack.position.set(p[0], p[1], p[2]); pack.rotation.set(0, p[3] || 0, 0); }
  const b = st.bag; bag.visible = !!b; if (b) { bag.position.set(b[0], 0, b[1]); bag.rotation.set(0, b[2] || 0, 0); }
}
