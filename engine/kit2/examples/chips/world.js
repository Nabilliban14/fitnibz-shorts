// Kev Misses Chips — world: home at night (game night at the dining table); XL chip bag + Quest bag.
import * as THREE from 'three';
import { scene } from './engine.js';
import { makeHome } from './sets.js';
import { chipBag, pose } from './props.js';
const home = makeHome(0, true);
const xl = chipBag('xl'), quest = chipBag('quest', 0.8);
scene.add(xl, quest);
export const SETS = { home };
export function setWorld(st) { home.update(st); pose(xl, st.xl?.p, st.xl); pose(quest, st.quest?.p, st.quest); }
