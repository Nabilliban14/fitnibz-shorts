// Food characters for "Unmasked: The Smoothie". One drawing per character, used both as a held toon prop
// (toon.js prop 'food', op.food = spec) and as a standing card on the table (main.js view 'food'), at the same u,
// so every shot shows the same model and scale.
// spec: { kind: 'gsmooth'|'gmask'|'shake'|'smask'|'candy'|'owyn', expr, look, sweat, squash }
// (hx, hy) = the grip point: bottles/cup/bar are gripped low on the body (base at +6u); masks hang from the hand at the cap/cream top.
const INK = '#241726';
const lw = (u) => 2.4 * u;

function face(g, x, y, u, expr = 'smile', look = 0, blank = false) {
  const ex = 5.2 * u, er = 3.3 * u;
  for (const s of [-1, 1]) {
    const cx = x + s * ex;
    g.beginPath(); g.ellipse(cx, y, er * (expr === 'shock' ? 1.15 : 1), er * (expr === 'shock' ? 1.35 : 1.15), 0, 0, 7);
    g.fillStyle = blank ? '#2a1630' : '#ffffff'; g.fill(); g.lineWidth = 1.5 * u; g.strokeStyle = INK; g.stroke();
    if (!blank) { g.beginPath(); g.arc(cx + look * 1.5 * u, y + 0.4 * u, (expr === 'shock' ? 1.1 : 1.6) * u, 0, 7); g.fillStyle = INK; g.fill();
      g.beginPath(); g.arc(cx + look * 1.5 * u - 0.5 * u, y - 0.5 * u, 0.5 * u, 0, 7); g.fillStyle = '#fff'; g.fill(); }
    // brows
    g.lineWidth = 1.4 * u; g.lineCap = 'round'; g.beginPath();
    const by = y - er * 1.55, tilt = expr === 'shifty' ? s * 0.8 : expr === 'busted' ? -s * 1.2 : expr === 'shock' ? -0.6 : expr === 'smug' ? -s * 0.6 : 0;
    g.moveTo(cx - 2.4 * u, by + tilt * u); g.lineTo(cx + 2.4 * u, by - tilt * u); if (!blank) g.stroke();
  }
  // mouth
  const my = y + 6.2 * u; g.lineWidth = 1.5 * u; g.strokeStyle = INK; g.lineCap = 'round';
  if (blank) { g.beginPath(); g.ellipse(x, my, 3 * u, 1.6 * u, 0, 0, 7); g.fillStyle = '#2a1630'; g.fill(); return; }
  g.beginPath();
  if (expr === 'smile' || expr === 'smug') { g.arc(x, my - 2 * u, 3.4 * u, 0.2 * Math.PI, 0.8 * Math.PI); g.stroke(); }
  else if (expr === 'shifty') { g.moveTo(x - 3.2 * u, my); g.quadraticCurveTo(x - 1.6 * u, my - 1.2 * u, x, my); g.quadraticCurveTo(x + 1.6 * u, my + 1.2 * u, x + 3.2 * u, my); g.stroke(); }
  else if (expr === 'shock') { g.ellipse(x, my, 2.2 * u, 2.8 * u, 0, 0, 7); g.fillStyle = '#7a2a3a'; g.fill(); g.stroke(); }
  else if (expr === 'busted') { g.rect(x - 4 * u, my - 1.8 * u, 8 * u, 3.6 * u); g.fillStyle = '#ffffff'; g.fill(); g.stroke(); g.beginPath(); g.moveTo(x - 4 * u, my); g.lineTo(x + 4 * u, my); g.moveTo(x, my - 1.8 * u); g.lineTo(x, my + 1.8 * u); g.stroke(); }
  else { g.moveTo(x - 2.5 * u, my); g.lineTo(x + 2.5 * u, my); g.stroke(); }
}
function sweatDrop(g, x, y, u) {
  g.beginPath(); g.moveTo(x, y - 3 * u); g.quadraticCurveTo(x + 2.4 * u, y + 1 * u, x, y + 2.4 * u); g.quadraticCurveTo(x - 2.4 * u, y + 1 * u, x, y - 3 * u);
  g.fillStyle = '#8fd0f2'; g.fill(); g.lineWidth = 1.1 * u; g.strokeStyle = INK; g.stroke();
}
function label(g, x0, y0, w, h, u, text, bg, fg) {
  g.fillStyle = bg; g.fillRect(x0, y0, w, h); g.lineWidth = 1.2 * u; g.strokeStyle = INK; g.strokeRect(x0, y0, w, h);
  g.fillStyle = fg; g.font = `900 ${6.2 * u}px Archivo, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, x0 + w / 2, y0 + h / 2 + 0.4 * u);
}
function rbody(g, x0, y0, x1, y1, r) { g.beginPath(); g.moveTo(x0 + r, y0); g.lineTo(x1 - r, y0); g.quadraticCurveTo(x1, y0, x1, y0 + r); g.lineTo(x1, y1 - r); g.quadraticCurveTo(x1, y1, x1 - r, y1); g.lineTo(x0 + r, y1); g.quadraticCurveTo(x0, y1, x0, y1 - r); g.lineTo(x0, y0 + r); g.quadraticCurveTo(x0, y0, x0 + r, y0); g.closePath(); }

/** green smoothie bottle, local coords: base at +6, shoulders -36, cap top -53 */
function bottle(g, u, S, mask) {
  const body = mask ? '#8bc97a' : '#6fbf5a', dark = '#3f8f3f';
  // neck + cap
  g.beginPath(); g.moveTo(-13 * u, -30 * u); g.quadraticCurveTo(-13 * u, -38 * u, -6 * u, -42 * u); g.lineTo(6 * u, -42 * u); g.quadraticCurveTo(13 * u, -38 * u, 13 * u, -30 * u); g.closePath();
  g.fillStyle = body; g.fill(); g.lineWidth = lw(u); g.strokeStyle = INK; g.stroke();
  rbody(g, -6.5 * u, -51 * u, 6.5 * u, -42 * u, 1.5 * u); g.fillStyle = dark; g.fill(); g.lineWidth = 2 * u; g.stroke();
  rbody(g, -13 * u, -32 * u, 13 * u, 6 * u, 5 * u); g.fillStyle = body; g.fill(); g.lineWidth = lw(u); g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.45)'; rbody(g, -10.5 * u, -28 * u, -7.5 * u, -4 * u, 1.5 * u); g.fill();
  label(g, -13 * u, -8 * u, 26 * u, 9 * u, u, 'GREEN', '#fffbea', '#3f8f3f');
  // leaf on the label corner
  g.beginPath(); g.ellipse(9.6 * u, -9.2 * u, 2.4 * u, 1.3 * u, -0.6, 0, 7); g.fillStyle = '#3f8f3f'; g.fill();
  if (mask) { // rubbery wrinkles of an empty mask
    g.strokeStyle = 'rgba(36,23,38,0.55)'; g.lineWidth = 1.1 * u; g.lineCap = 'round';
    for (const [a, b, c] of [[-11, -14, -5], [8, -26, 11], [-9, 1, -4]]) { g.beginPath(); g.moveTo(a * u, b * u); g.quadraticCurveTo((a + c) / 2 * u, (b + 2) * u, c * u, (b - 1) * u); g.stroke(); }
  }
  face(g, 0, -20 * u, u, S.expr, S.look || 0, mask);
  if (S.sweat && !mask) sweatDrop(g, 14 * u, -28 * u, u);
}
/** pink milkshake cup, local coords: base +6, cup rim -30, cream top -44, straw to -60 */
function shake(g, u, S, mask) {
  const pink = mask ? '#f7b9cf' : '#f48fb1';
  // straw (behind cream)
  g.save(); g.translate(5 * u, -38 * u); g.rotate(0.25);
  g.fillStyle = '#ffffff'; g.fillRect(-1.8 * u, -22 * u, 3.6 * u, 22 * u); g.fillStyle = '#e8483f'; for (let i = 0; i < 4; i++) g.fillRect(-1.8 * u, (-21 + i * 5.5) * u, 3.6 * u, 2.6 * u);
  g.lineWidth = 1.3 * u; g.strokeStyle = INK; g.strokeRect(-1.8 * u, -22 * u, 3.6 * u, 22 * u); g.restore();
  // cream
  g.beginPath(); for (const [x, y, r] of [[-8, -33, 6], [0, -37, 7], [8, -33, 6], [-3, -42, 5], [4, -41, 4.5]]) { g.moveTo((x + r) * u, y * u); g.arc(x * u, y * u, r * u, 0, 7); }
  g.fillStyle = '#fffaf0'; g.fill(); g.lineWidth = 2 * u; g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.arc(0.5 * u, -47.5 * u, 2.6 * u, 0, 7); g.fillStyle = '#d6223a'; g.fill(); g.lineWidth = 1.4 * u; g.stroke();
  // cup
  g.beginPath(); g.moveTo(-14 * u, -30 * u); g.lineTo(14 * u, -30 * u); g.lineTo(10 * u, 6 * u); g.lineTo(-10 * u, 6 * u); g.closePath();
  g.fillStyle = pink; g.fill(); g.lineWidth = lw(u); g.strokeStyle = INK; g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.4)'; g.fillRect(-11 * u, -27 * u, 2.6 * u, 26 * u);
  g.fillStyle = '#ffffff'; for (const [x, y] of [[-6, -3], [5, 0], [7, -24], [-8, -25]]) { g.beginPath(); g.arc(x * u, y * u, 1.2 * u, 0, 7); g.fill(); }
  if (mask) { g.strokeStyle = 'rgba(36,23,38,0.55)'; g.lineWidth = 1.1 * u; g.lineCap = 'round'; for (const [a, b, c] of [[-10, -6, -4], [6, -24, 10]]) { g.beginPath(); g.moveTo(a * u, b * u); g.quadraticCurveTo((a + c) / 2 * u, (b + 2) * u, c * u, (b - 1) * u); g.stroke(); } }
  face(g, 0, -17 * u, u, S.expr, S.look || 0, mask);
  if (S.sweat && !mask) sweatDrop(g, 13 * u, -24 * u, u);
}
/** candy bar standing on end: base +6, top -44 */
function candy(g, u, S) {
  const crimp = (y, dir) => { g.beginPath(); g.moveTo(-12 * u, y * u); for (let i = 0; i <= 8; i++) g.lineTo((-12 + i * 3) * u, (y + (i % 2 ? dir * 3 : 0)) * u); g.lineTo(12 * u, y * u); g.closePath(); g.fillStyle = '#c0392b'; g.fill(); g.lineWidth = 1.6 * u; g.strokeStyle = INK; g.stroke(); };
  crimp(-40, -1); crimp(2, 1);
  rbody(g, -12 * u, -40 * u, 12 * u, 2 * u, 2 * u); g.fillStyle = '#7a3b1f'; g.fill(); g.lineWidth = lw(u); g.strokeStyle = INK; g.stroke();
  label(g, -12 * u, -10 * u, 24 * u, 8.5 * u, u, 'CANDY', '#f2c14e', '#7a3b1f');
  g.fillStyle = 'rgba(255,255,255,0.25)'; g.fillRect(-9.5 * u, -37 * u, 2.4 * u, 25 * u);
  face(g, 0, -25 * u, u, S.expr, S.look || 0, false);
  if (S.sweat) sweatDrop(g, 13 * u, -33 * u, u);
}
/** OWYN protein shake bottle (held): base +6, cap -50 */
function owyn(g, u) {
  g.beginPath(); g.moveTo(-11 * u, -30 * u); g.quadraticCurveTo(-11 * u, -38 * u, -5 * u, -41 * u); g.lineTo(5 * u, -41 * u); g.quadraticCurveTo(11 * u, -38 * u, 11 * u, -30 * u); g.closePath();
  g.fillStyle = '#f4ecd8'; g.fill(); g.lineWidth = lw(u); g.strokeStyle = INK; g.stroke();
  rbody(g, -5.5 * u, -49 * u, 5.5 * u, -41 * u, 1.5 * u); g.fillStyle = '#4f8fd6'; g.fill(); g.lineWidth = 2 * u; g.stroke();
  rbody(g, -11 * u, -32 * u, 11 * u, 6 * u, 4 * u); g.fillStyle = '#f4ecd8'; g.fill(); g.lineWidth = lw(u); g.stroke();
  label(g, -11 * u, -20 * u, 22 * u, 9 * u, u, 'OWYN', '#8fc1ec', '#1f3b63');
  g.fillStyle = 'rgba(255,255,255,0.5)'; rbody(g, -8.5 * u, -29 * u, -6 * u, -22 * u, 1.2 * u); g.fill();
}
export const FS = 1.6; // food characters are cartoon-big, same factor held and standing
export function drawFood(p, S, hx, hy, u, ang = 0) {
  u *= FS;
  const g = p.g ?? p; g.save(); g.translate(hx, hy); g.rotate(ang); g.lineJoin = 'round';
  // masks hang from the hand: shift so the grip point is the cap (bottle) / cream top (shake)
  if (S.kind === 'gmask') { g.translate(0, 47 * u); bottle(g, u, S, true); }
  else if (S.kind === 'smask') { g.translate(0, 44 * u); shake(g, u, S, true); }
  else if (S.kind === 'gsmooth') bottle(g, u, S, false);
  else if (S.kind === 'shake') shake(g, u, S, false);
  else if (S.kind === 'candy') candy(g, u, S);
  else if (S.kind === 'owyn') owyn(g, u);
  // Ava's hand gripping the top (her card is behind this one, so the grip dot is drawn here, on her arm's exact screen spot)
  if (S.grip) { g.beginPath(); g.arc(0, (S.kind === 'gsmooth' ? -47 : -44) * u, 5.5 * u / FS, 0, 7); g.fillStyle = INK; g.fill(); }
  g.restore();
}
/** local y of the top (cap / cream / wrapper) for each standing kind, in u above the grip */
export const TOP = { gsmooth: -51, shake: -47, candy: -43 };
