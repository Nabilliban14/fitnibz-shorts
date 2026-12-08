// Rosa's Tiny Tank — home (night) at x 100 (Rosa at the table) + grocery aisle at x 0 (phone moment).
import * as THREE from 'three';
import { makeHome, makeAisle } from './sets.js';
const aisle = makeAisle(0), home = makeHome(100, true);
export const SETS = { aisle, home };
export function setWorld(st) { home.update(st); aisle.cart.position.x = 0.55; aisle.cart.position.z = -0.9; aisle.cart.rotation.y = Math.PI; }
