// Dad Grilled Her Lettuce — backyard BBQ (backyard.js, x 0).
import { makeBackyard, GRILL } from './backyard.js';
const yard = makeBackyard(0);
export { GRILL };
export const SETS = { yard };
export function setWorld(st) { yard.lettuce.visible = st.food === 'lettuce'; yard.patties.visible = st.food === 'patties'; }
