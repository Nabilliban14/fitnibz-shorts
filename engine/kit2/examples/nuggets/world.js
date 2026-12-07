// Nugget Night — world: home (night, game night) at x 0, frozen aisle stocked with nugget boxes at x 100.
import * as THREE from 'three';
import { scene } from './engine.js';
import { makeHome } from './sets.js';
import { makeFreezer } from './freezerset.js';
import { nugBox, nugPlate, pose } from './props.js';
const home = makeHome(0, true), aisle = makeFreezer(100, 'nuggets');
const boxB = nugBox('b'), boxH = nugBox('halal'), plate = nugPlate(14);
scene.add(boxB, boxH, plate);
export const SETS = { home, aisle };
export function setWorld(st) { home.update(st); aisle.update(st); pose(boxB, st.boxB?.p, st.boxB); pose(boxH, st.boxH?.p, st.boxH); pose(plate, st.plate?.p, st.plate); }
