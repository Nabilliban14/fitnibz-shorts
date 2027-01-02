// Faint Stars, Faint Snack (Jan 3, 2027, 10 PM, bulking, Type B) — shot plan (30 fps, voice 32.13 s → N = 970). See PLAN.md.
// 1 wide: observatory at night, Cyrus at the staff desk under the slit peels the thin-cookie sleeve open and takes a cookie (11:58 PM) ·
// 2 medium: computed bites, a second cookie from the sleeve (4 THIN COOKIES · 140 CAL · 1g PROTEIN) ·
// 3 wide by the telescope: the tour group; he points up at the slit with the red flashlight, the visitors look up ·
// 4 insert: the empty sleeve + crumbs on the desk (SAME WITH HIS SNACK) ·
// 5 seated at the desk with the phone (search "cookies" → Bulking → Sort by Calories → Lenny & Larry's → H-E-B Aisle 3) ·
// 6 next night: one big chocolate-chip cookie, computed bites, a glance up at the starry slit (PER SNACK 140 → 440 CAL).
import { smooth, V, camKeys, handAt, lerp, chewing, biteK, biteHand, BITE, EAT_ANG } from './kit.js';
import { CHAIR, SLV, DESK } from './world.js';
export const TOTAL = 970;
export const CYRUS = { jacket: '#22305e', pants: '#6b6f7a', boots: '#2b2b33', hat: 'hair', style: 'afro', hair: '#2b1f1a', skin: '#8a5636', glasses: true, sbeard: '#4a3226', lanyard: '#e8483f', collar: '#3a4a86' };
const VIS = [
  { id: 'mara', o: { jacket: '#2a9d8f', pants: '#3b3f52', boots: '#f0ece4', hat: 'hair', style: 'bob', hair: '#b5462f', skin: '#f1c7a5' }, x: -0.2, z: -0.1, seed: 11 },
  { id: 'dev', o: { jacket: '#e8833a', pants: '#2b3550', boots: '#3a2a22', hat: 'hair', style: 'spiky', hair: '#1c1a1a', skin: '#c98e62', puffer: true }, x: 0.9, z: 0.0, seed: 12 },
  { id: 'june', o: { jacket: '#7b5ea7', pants: '#2a2a33', boots: '#2a2a33', hat: 'hair', style: 'braids', hair: '#2a1a12', skin: '#8d5a3a' }, x: 0.35, z: 0.45, seed: 13 },
];
export const SHOTS = [
  { id: 1, a: 0, b: 112 }, { id: 2, a: 113, b: 258 }, { id: 3, a: 259, b: 400 }, { id: 4, a: 401, b: 438 }, { id: 5, a: 439, b: 844 }, { id: 6, a: 845, b: 969 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
const basis = (cam, cx, cz) => { const th = Math.atan2(cam.pos.x - cx, cam.pos.z - cz); return { r: V(Math.cos(th), 0, -Math.sin(th)), n: V(Math.sin(th), 0, Math.cos(th)), th }; };
export function cardPt(cam, cx, cz, P) { const { r, n } = basis(cam, cx, cz), C = V(cx, 0, cz), d = P.clone().sub(cam.pos), t = n.dot(C.clone().sub(cam.pos)) / n.dot(d);
  const X = cam.pos.clone().addScaledVector(d, t); return [r.dot(X.clone().sub(C)), X.y]; }
const H = (p) => handAt(p[0], p[1]);
const lerp2 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
// ---- positions ----
export const CX = CHAIR.x, CZ = CHAIR.zf, SEAT = CHAIR.h;     // seated card on the floor at the chair's front edge
export const GX = -0.76, GZ = 0.35;                            // Cyrus standing with the tour
// sleeve points in world space (sleeve yaw 0.12 is small; use its centre line)
const slvPt = (dx, dy, dz = 0) => V(SLV.x + dx, DESK.top + dy, SLV.z + dz);
export const BITES1 = [122, 150], BITES2 = [206, 234], BITES6 = [858, 922, 938];
// each thin cookie takes two bites; the last bite leaves a sliver at the lips until the bite closes (b + 10), then it is gone
const othinLeft = (f, bites) => { const n = bites.filter((b) => f >= b + 5).length; if (n < bites.length) return 1 - 0.5 * n; return f >= bites[bites.length - 1] + 10 ? 0 : 0.2; };
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'obs', actors: [], cInf: 0, focus: 3, flash: 0, tint: 0, cam: null, film: 1, ck: 0, sleeve: true, crumbs: false, wrap: false };
  const still = (p0, l0, fov = 46, p1 = p0, l1 = l0) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p1, look: l1, fov }], f, 0);
  const cyrus = (x, z, op, extra = {}) => st.actors.push({ id: 'cyrus', o: CYRUS, view: 'front', x, y: 0, z, scale: 1.03, blob: 0.45, ...extra, op: { mode: 'stand', seed: 7, expr: 'neutral', facing: 0, ...op } });
  const onCard = (P) => cardPt(st.cam, CX, CZ, P);
  const seated = { mode: 'sit', seat: SEAT, seed: 7 };
  switch (s.id) {
    case 1: { // Cyrus is bulking, and his midnight snack at the observatory ...  (peels the sleeve's film back, takes the first cookie)
      st.cam = still(V(-0.3, 1.45, -1.0), V(0.0, 1.2, -3.9), 60, V(-0.28, 1.45, -1.2), V(0.0, 1.2, -3.9));
      st.film = smooth((f - 30) / 20); st.ck = f < 72 ? 4 : 3;
      // hand targets on the sleeve's top/back edges (projected onto the card plane) so the hands read on top of it
      const edge = onCard(slvPt(0.03, SLV.Ht + 0.012 + st.film * 0.04, 0.03 - st.film * 0.07)), endL = onCard(slvPt(-0.095, SLV.Ht + 0.008, -0.02)), inS = onCard(slvPt(-0.065, SLV.Ht - 0.005, -0.01)), rim = onCard(slvPt(-0.065, SLV.Ht + 0.04, -0.01));
      const restR = [0.2, 0.8], restL = [-0.2, 0.8], hold = [0.16, 1.0];
      let hL = restL, hR = restR, ck = false;
      if (f < 12) { hL = restL; hR = restR; }
      else if (f < 26) { const t = smooth((f - 12) / 14); hL = lerp2(restL, endL, t); hR = lerp2(restR, onCard(slvPt(0.02, 0.06, 0.03)), t); }
      else if (f < 52) { hL = endL; hR = edge; }
      else if (f < 62) { hL = endL; hR = lerp2(edge, rim, smooth((f - 52) / 10)); }
      else if (f < 68) { hL = endL; hR = lerp2(rim, inS, smooth((f - 62) / 6)); }
      else if (f < 72) { hL = endL; hR = inS; }
      else if (f < 90) { hL = lerp2(endL, restL, smooth((f - 76) / 12)); hR = lerp2(inS, hold, smooth((f - 72) / 18)); ck = true; }
      else { hL = restL; hR = hold; ck = true; }
      cyrus(CX, CZ, { ...seated, prop: ck ? 'othin' : null, propAng: -0.2, overHead: true, expr: f > 86 ? 'smile' : 'neutral', look: f < 80 ? 0.1 : 0, hands: [H(hL), H(hR)] });
      st.focus = st.cam.pos.distanceTo(V(CX, 1.3, CZ)); st.cInf = 0.8; break;
    }
    case 2: { // ... is four Oreo Thins. A hundred forty calories, one gram of protein.  (two bites, second cookie from the sleeve, two bites)
      st.cam = still(V(0.08, 1.3, -1.05), V(-0.02, 1.05, -3.75), 44, V(0.08, 1.3, -1.2));
      const second = f >= 182; st.ck = second ? 2 : 3;
      const bites = second ? BITES2 : BITES1, left = othinLeft(f, bites);
      const leftB = 1 - 0.5 * bites.filter((b) => f >= b + 16).length;   // bite point from the cookie as it was when this bite started
      BITE.othin = [0, -17 + (1 - leftB) * 12];
      const op = { ...seated, propAng: EAT_ANG * 0.5, overHead: true };
      const k = biteK(f, bites), rest = [0.16, 1.0];
      let hR = biteHand(CYRUS, { ...op, prop: 'othin' }, k, rest, 'othin', op.propAng), prop = left > 0.04 ? 'othin' : null;   // card units
      const inS = onCard(slvPt(-0.025, SLV.Ht - 0.005, -0.01)), rim = onCard(slvPt(-0.025, SLV.Ht + 0.04, -0.01));
      if (f >= 160 && f < 196) { prop = f >= 182 ? 'othin' : null; // reach into the sleeve for cookie two
        let m; if (f < 170) m = lerp2(rest, rim, smooth((f - 160) / 10)); else if (f < 176) m = lerp2(rim, inS, smooth((f - 170) / 6)); else if (f < 182) m = inS; else m = lerp2(inS, rest, smooth((f - 182) / 14));
        hR = H(m); }
      const chew = chewing(f, bites);
      cyrus(CX, CZ, { ...op, prop, barLeft: second ? othinLeft(f, BITES2) : othinLeft(f, BITES1), expr: k > 0.6 ? 'shock' : chew ? 'smile' : f > 236 ? 'neutral' : 'smile', look: 0,
        hands: [H([-0.2, 0.8]), hR] });
      st.focus = st.cam.pos.distanceTo(V(CX, 1.4, CZ)); st.cInf = 1.2; break;
    }
    case 3: { // He tells every tour, some stars are so faint, you barely know they're there.  (wide with the group, points up at the slit)
      st.cam = still(V(0.0, 1.3, 4.35), V(0.0, 1.9, -2.5), 62, V(0.0, 1.3, 4.2), V(0.0, 1.95, -2.5));
      st.sleeve = false;
      const up = smooth((f - 298) / 14), em = f > 336 && f < 352 ? Math.sin((f - 336) / 16 * Math.PI) : 0;
      const hUp = lerp2([0.22, 1.0], [0.42 + 0.03 * em, 1.98 + 0.04 * em], up);
      cyrus(GX, GZ, { prop: 'flashl', lit: up > 0.5 ? '#ff4a4a' : false, propAng: 0.35 * up, overHead: true, expr: f > 300 ? 'smile' : 'smile', look: 0.35, lookUp: 0.6 * up, headTilt: 4 * up,
        hands: [H([-0.2, 0.95]), H(hUp)] });
      for (const v of VIS) { const lu = smooth((f - 312 - v.seed % 3 * 4) / 10);
        st.actors.push({ id: v.id, o: v.o, view: 'front', x: v.x, y: 0, z: v.z, blob: 0.45, op: { mode: 'stand', seed: v.seed, expr: f > 362 && v.id === 'june' ? 'shock' : 'smile', lookUp: 0.9 * lu, look: lu > 0.5 ? 0 : -0.35, headTilt: (v.seed % 2 ? 3 : -3) * lu,
          hands: [H([-0.2, 0.92]), H([0.2, 0.92])] } }); }
      st.focus = 3.6; st.cInf = 0.4; break;
    }
    case 4: { // Same with his snack.  (insert: the empty sleeve and crumbs on the desk, chair empty)
      st.cam = still(V(0.22, 1.2, -2.78), V(-0.12, 0.78, -3.62), 42, V(0.2, 1.17, -2.9));
      st.ck = 0; st.crumbs = true;
      st.focus = st.cam.pos.distanceTo(V(SLV.x, DESK.top, SLV.z)); st.cInf = 1.4; break;
    }
    case 5: { // So he opens Fitnibz ... at his H-E-B.  (seated with the phone; phone overlay)
      st.cam = still(V(-0.33, 1.32, -0.55), V(-0.33, 1.08, -3.75), 46, V(-0.33, 1.32, -0.7));
      st.ck = 0; st.crumbs = true;
      cyrus(CX, CZ, { ...seated, prop: 'phone', overHead: true, expr: f > 640 ? 'smile' : 'neutral', look: 0.05, grip: true, hands: [H([-0.07, 0.81]), H([0.06, 0.83])] });   // phone held up in both hands, above the desk line
      st.focus = st.cam.pos.distanceTo(V(CX, 1.3, CZ)); st.cInf = f < 450 ? 1.2 : 1.2 + 8 * smooth((f - 450) / 12) * (1 - smooth((f - 826) / 10)); break;
    }
    case 6: { // Tonight's forecast: clear skies, and one real cookie.  (next night: the big cookie, bites, a glance up at the slit)
      st.cam = still(V(0.12, 1.2, -1.0), V(0.0, 1.35, -3.9), 56, V(0.12, 1.2, -1.15));
      st.sleeve = false; st.wrap = true;
      const n = BITES6.filter((b) => f >= b + 5).length, left = 1 - 0.11 * n;
      const leftB = 1 - 0.11 * BITES6.filter((b) => f >= b + 16).length;   // bite point from the cookie as it was when this bite started
      BITE.bigcookie = [0, -31 + (1 - leftB) * 28];
      const op = { ...seated, prop: 'bigcookie', propAng: EAT_ANG * 0.7, overHead: true };
      const k = biteK(f, BITES6), glance = smooth((f - 884) / 6) * (1 - smooth((f - 910) / 6));
      const hand = biteHand(CYRUS, op, k, [0.22, 0.8], 'bigcookie', op.propAng);
      const chew = chewing(f, BITES6);
      cyrus(CX, CZ, { ...op, barLeft: left, expr: k > 0.6 ? 'shock' : glance > 0.3 ? 'smile' : chew ? 'smile' : 'smile', look: 0, lookUp: glance, headTilt: -3 * glance,
        hands: [H([-0.2, 0.8]), hand] });
      st.focus = st.cam.pos.distanceTo(V(CX, 1.4, CZ)); st.cInf = 0.9; break;
    }
  }
  return st;
}
