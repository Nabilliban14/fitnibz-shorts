// Dana vs. the Freezer Aisle — world: frozen aisle (pints) at x 0, home (night) at x 100; hero pints.
import * as THREE from 'three';
import { scene } from './engine.js';
import { makeHome } from './sets.js';
import { makeFreezer, HERO } from './freezerset.js';
import { pint, pose } from './props.js';
const aisle = makeFreezer(0, 'pints'), home = makeHome(100, true);
const choc = pint('choc'), prot = pint('protein');
scene.add(choc, prot);
export const SETS = { aisle, home };
export function setWorld(st) { aisle.update(st); home.update(st); pose(choc, st.choc?.p, st.choc); pose(prot, st.prot?.p, st.prot); }
export { HERO };
