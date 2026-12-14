// This Is How Ana Missed Dinner (Dec 15) — seafood counter (seafood.js, x 0, new set) + frozen aisle (freezerset.js, x 100) for the payoff.
// Hero prop: one keta salmon box model (ketaBox) — held in the final shot.
import { makeSeafood, ketaBox } from './seafood.js';
import { makeFreezer } from './freezerset.js';
const counter = makeSeafood(0), frozen = makeFreezer(100, 'boxes');
export const KETA = ketaBox();
export const SETS = { counter, frozen };
export function setWorld(st) {
  counter.setClock(st.clockH ?? 8, st.clockMin ?? 57); counter.setShutter(st.shutter || 0); counter.signs(!st.hideFC, !st.hideCL);
  frozen.update(st);
  KETA.visible = !!st.keta; if (st.keta) { KETA.position.set(...st.keta); KETA.rotation.set(0, st.ketaRy || 0, st.ketaRz || 0); }
}
