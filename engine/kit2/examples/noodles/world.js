// The Noodle Cup Intervention — world: grandparents' home (day) at x 0, clinic at x 100; noodle cup + soup bowl.
import * as THREE from 'three';
import { scene } from './engine.js';
import { makeHome, makeClinic } from './sets.js';
import { noodleCup, soupBowl, pose } from './props.js';
const home = makeHome(0, false), clinic = makeClinic(100);
const cup = noodleCup(), bowl = soupBowl();
scene.add(cup, bowl);
export const SETS = { home, clinic };
export function setWorld(st) { home.update(st); pose(cup, st.cup?.p, st.cup); pose(bowl, st.bowl?.p, st.bowl); }
