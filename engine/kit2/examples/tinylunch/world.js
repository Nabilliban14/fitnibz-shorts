import { makeHome, makeClinic } from './sets.js';
const home = makeHome(100), clinic = makeClinic(0);
export const SETS = { home, clinic };
export function setWorld(st) { home.update(st); }
