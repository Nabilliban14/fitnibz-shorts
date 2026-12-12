// Grandma Out-Macros the Gym Bro — Grandma Lupe's home (day): kitchen + dining table (makeHome).
import { makeHome } from './sets.js';
const home = makeHome(0, false);
export const SETS = { home };
export function setWorld(st) { home.update(st); }
