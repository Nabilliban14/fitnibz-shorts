// The Snack Boss Is Nine (Dec 15) — Grandpa Teo's home (day): kitchen + dining table (makeHome). Cookie packs are card props (ckpack, hkbox).
import { makeHome } from './sets.js';
const home = makeHome(0, false);
export const SETS = { home };
export function setWorld(st) { home.update(st); }
