// This Lunch Cannot Fly (Dec 29, bulking) — check-in counter (x 0) + airport shop (x 20), both from checkin.js.
// Hero props placed every frame from story state: the lunch bag (3D, on the scale or at a hand), rice cakes + cucumber (in the
// agent's hand when she holds them up), the stack of four Gatorade bars (Deshawn's hand in the shop), the shelf bars.
import * as THREE from 'three';
import { scene } from './engine.js';
import { makeCheckin, makeShop, lunchBag, riceCakes, cucumber, gBar } from './checkin.js';
const ci = makeCheckin(0), shop = makeShop(20);
export const TEXTPROPS = [
  { name: 'board', set: 'checkin', obj: ci.boardMesh },
  { name: 'readout', set: 'checkin', obj: ci.readMesh },
  { name: 'shopSign', set: 'shop', obj: shop.shopSign },
  { name: 'header', set: 'shop', obj: shop.header },
  { name: 'tag', set: 'shop', obj: shop.tag },
];
export const SETS = { checkin: { group: ci.group, light: ci.light }, shop: { group: shop.group, light: shop.light } };
const bag = lunchBag(scene), rc = riceCakes(scene), cu = cucumber(scene);
const stack = new THREE.Group(); scene.add(stack);
[[-0.05, -0.12], [-0.017, -0.04], [0.017, 0.04], [0.05, 0.12]].forEach(([x, r], i) => { const b = gBar(stack); b.position.set(x, -0.11, 0.004 * i); b.rotation.z = r; });
/** st.bag = {p:[x,y,z], ry, c:{rc,cu,bars}} | null; st.rc / st.cu / st.stack = {p, ry, rz} | null; st.shelfTaken (0..4);
 *  st.read = [value, state]; st.boarding */
export function setWorld(st) {
  bag.visible = !!st.bag; if (st.bag) { bag.position.set(...st.bag.p); bag.rotation.set(0, st.bag.ry || 0, st.bag.rz || 0); bag.set(st.bag.c || {}); }
  for (const [o, k] of [[rc, 'rc'], [cu, 'cu'], [stack, 'stack']]) { const v = st[k]; o.visible = !!v; if (v) { o.position.set(...v.p); o.rotation.set(v.rx || 0, v.ry || 0, v.rz || 0); } }
  shop.bars.forEach((b, i) => (b.visible = !(i >= 8 - (st.shelfTaken || 0))));
  if (st.read) ci.drawRead(st.read[0], st.read[1]);
  ci.drawBoard(!!st.boarding);
}
