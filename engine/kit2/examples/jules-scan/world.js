// Jules Reads Every Label — grocery aisle (snacks) at x 0. The hanging aisle sign is hidden on shelf close shots, where it would sit half out of frame.
import * as THREE from 'three';
import { makeAisle } from './sets.js';
const aisle = makeAisle(0);
const signParts = aisle.group.children.filter((m) => Math.abs(m.position.z + 6) < 0.01 && m.position.y > 2.8 && m.position.y < 3.3);
export const SETS = { aisle };
export function setWorld(st) { const c = st.cartPos || [0.6, 3.5]; aisle.cart.position.set(c[0], 0, c[1]); for (const m of signParts) m.visible = !st.hideSign; }
