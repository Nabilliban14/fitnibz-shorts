import { makeGym, makeHome } from './sets.js';
const gym = makeGym(0), home = makeHome(100);
export const SETS = { gym, home };
export function setWorld(st) { home.update(st); }
