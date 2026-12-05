import { makeAisle } from './sets.js';
const aisle = makeAisle(0);
export const SETS = { aisle };
export function setWorld(st) { aisle.cart.position.x = st.cartX ?? 0.45; aisle.cart.position.z = st.cartZ ?? -7.5; }
