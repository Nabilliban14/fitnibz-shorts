// Four Pillows — bedroom at night (bedroom.js, x 0). Hero props: the mint-chocolate cookie box (nightstand / held), pillow stacks.
import { makeBedroom, cookieBox, BED, NIGHT } from './bedroom.js';
const room = makeBedroom(0);
const scene = room.group.parent;
const boxM = cookieBox(scene);
export { BED, NIGHT };
export const SETS = { room };
export function setWorld(st) {
  room.setPillows(st.hers ?? 4, st.his ?? 1);
  const b = st.box; boxM.visible = !!b; if (b) { boxM.position.set(b[0], b[1], b[2]); boxM.rotation.set(0, b[3] || 0, 0); }
}
