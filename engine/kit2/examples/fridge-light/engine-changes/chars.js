// Appliance characters drawn on a 600x1000 card (soles at y 975), same plum ink + flat colour look as the toon cast.
const INK = '#241726';
function eye(g, x, y, r, { closed = false, look = 0, lid = 0 } = {}) {
  g.lineWidth = 12; g.strokeStyle = INK; g.lineCap = 'round';
  if (closed) { g.beginPath(); g.arc(x, y - r * 0.2, r * 0.9, 0.25 * Math.PI, 0.75 * Math.PI); g.stroke(); return; }
  g.fillStyle = INK; g.beginPath(); g.ellipse(x + look * r * 0.35, y, r * 0.62, r * 0.82, 0, 0, 7); g.fill();
  g.fillStyle = '#ffffff'; g.beginPath(); g.arc(x + look * r * 0.35 - r * 0.2, y - r * 0.32, r * 0.2, 0, 7); g.fill();
  if (lid > 0) { g.fillStyle = INK; g.fillRect(x - r, y - r * 1.05, r * 2, r * 1.6 * lid); }
}
function brow(g, x, y, w, ang) { g.lineWidth = 12; g.strokeStyle = INK; g.lineCap = 'round'; g.beginPath(); g.moveTo(x - w / 2, y + ang * w * 0.5); g.lineTo(x + w / 2, y - ang * w * 0.5); g.stroke(); }
function mouth(g, x, y, kind, talk = 0, w = 60) {
  g.lineWidth = 12; g.strokeStyle = INK; g.lineCap = 'round'; g.lineJoin = 'round';
  if (kind === 'o' || talk > 0.15) { const h = kind === 'o' ? 34 : 14 + 30 * talk; g.fillStyle = '#7a2a3a'; g.beginPath(); g.ellipse(x, y + 6, w * (kind === 'o' ? 0.32 : 0.42), h * 0.6, 0, 0, 7); g.fill(); g.stroke(); return; }
  if (kind === 'smile') { g.beginPath(); g.arc(x, y - w * 0.35, w * 0.6, 0.2 * Math.PI, 0.8 * Math.PI); g.stroke(); return; }
  if (kind === 'wavy') { g.beginPath(); g.moveTo(x - w / 2, y); for (let i = 1; i <= 4; i++) g.lineTo(x - w / 2 + (w * i) / 4, y + (i % 2 ? -8 : 8)); g.stroke(); return; }
  if (kind === 'sleep') { g.beginPath(); g.arc(x, y + 6, w * 0.18, 0, 7); g.stroke(); return; }
  g.beginPath(); g.moveTo(x - w / 2, y); g.lineTo(x + w / 2, y); g.stroke();
}
/** op: { expr: 'neutral'|'smug'|'shock'|'tired'|'sleep'|'nervous', talk 0..1, look -1..1, blink, mask } */
export function drawBulb(g, op = {}) {
  const e = op.expr || 'neutral', cx = 300, cy = 470, R = 215;
  g.lineJoin = 'round';
  // light rays (opaque short strokes) unless asleep
  if (e !== 'sleep') { g.lineCap = 'round'; for (let i = 0; i < 9; i++) { const a = -Math.PI * 0.95 + (i * Math.PI * 0.9) / 8, r0 = R + 30, r1 = R + 72;
    g.strokeStyle = INK; g.lineWidth = 26; g.beginPath(); g.moveTo(cx + r0 * Math.cos(a), cy + r0 * Math.sin(a)); g.lineTo(cx + r1 * Math.cos(a), cy + r1 * Math.sin(a)); g.stroke();
    g.strokeStyle = '#ffd84a'; g.lineWidth = 12; g.stroke(); } }
  // glass globe + neck
  g.fillStyle = e === 'sleep' ? '#d9d3b8' : '#fff4b8'; g.strokeStyle = INK; g.lineWidth = 14;
  g.beginPath(); g.arc(cx, cy, R, Math.PI * 0.8, Math.PI * 2.2); g.lineTo(cx + 95, cy + 260); g.lineTo(cx - 95, cy + 260); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.85)'; g.beginPath(); g.ellipse(cx - 120, cy - 90, 26, 60, 0.5, 0, 7); g.fill();
  // filament hint
  g.strokeStyle = '#e0a030'; g.lineWidth = 7; g.beginPath(); g.moveTo(cx - 40, cy + 250); g.lineTo(cx - 40, cy + 170); g.moveTo(cx + 40, cy + 250); g.lineTo(cx + 40, cy + 170); g.stroke();
  // screw base
  for (let i = 0; i < 4; i++) { g.fillStyle = i % 2 ? '#9aa3ab' : '#c3cad0'; g.strokeStyle = INK; g.lineWidth = 12; const y = cy + 260 + i * 46; const w = 190 - i * 8; g.beginPath(); g.roundRect(cx - w / 2, y, w, 46, 14); g.fill(); g.stroke(); }
  g.fillStyle = INK; g.beginPath(); g.roundRect(cx - 50, cy + 444, 100, 46, 16); g.fill();
  // face
  const ey = cy - 10, look = op.look || 0;
  if (e === 'sleep') {
    eye(g, cx - 72, ey, 30, { closed: true }); eye(g, cx + 72, ey, 30, { closed: true });
    if (op.mask !== false) { g.fillStyle = '#8f6bd6'; g.strokeStyle = INK; g.lineWidth = 12; g.beginPath(); g.roundRect(cx - 160, ey - 48, 320, 86, 40); g.fill(); g.stroke();
      g.strokeStyle = '#ffffff'; g.lineWidth = 8; for (const s of [-1, 1]) { g.beginPath(); g.arc(cx + s * 72, ey + 2, 22, 0.15 * Math.PI, 0.85 * Math.PI); g.stroke(); } }
    mouth(g, cx, cy + 95, 'sleep');
    return;
  }
  const closed = op.blink && e !== 'shock';
  eye(g, cx - 72, ey, e === 'shock' ? 38 : 32, { closed, look, lid: e === 'tired' ? 0.45 : e === 'smug' ? 0.3 : 0 });
  eye(g, cx + 72, ey, e === 'shock' ? 38 : 32, { closed, look, lid: e === 'tired' ? 0.45 : e === 'smug' ? 0.3 : 0 });
  if (e === 'shock') { brow(g, cx - 72, ey - 70, 64, -0.25); brow(g, cx + 72, ey - 70, 64, 0.25); }
  else if (e === 'tired') { brow(g, cx - 72, ey - 52, 60, 0.2); brow(g, cx + 72, ey - 52, 60, -0.2);
    g.strokeStyle = '#b9a98a'; g.lineWidth = 8; for (const s of [-1, 1]) { g.beginPath(); g.arc(cx + s * 72, ey + 30, 26, 0.15 * Math.PI, 0.85 * Math.PI); g.stroke(); } }
  else if (e === 'smug') { brow(g, cx - 72, ey - 56, 60, 0.1); brow(g, cx + 72, ey - 62, 60, -0.15); }
  else brow(g, cx - 72, ey - 58, 56, 0), brow(g, cx + 72, ey - 58, 56, 0);
  mouth(g, cx, cy + 92, e === 'shock' ? 'o' : e === 'tired' ? 'wavy' : e === 'smug' ? 'smile' : 'line', op.talk || 0);
  // cheeks
  g.fillStyle = 'rgba(240,120,120,0.45)'; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(cx + s * 128, cy + 52, 26, 15, 0, 0, 7); g.fill(); }
}
/** microwave: op { expr: 'nervous'|'smile', talk, look, blink, clock } */
export function drawMicro(g, op = {}) {
  const e = op.expr || 'nervous', x0 = 40, x1 = 560, y0 = 600, y1 = 950;
  g.lineJoin = 'round'; g.strokeStyle = INK; g.lineWidth = 14;
  // feet
  g.fillStyle = INK; for (const x of [x0 + 50, x1 - 90]) { g.beginPath(); g.roundRect(x, y1 - 4, 40, 28, 8); g.fill(); }
  // body
  g.fillStyle = '#dfe4e8'; g.beginPath(); g.roundRect(x0, y0, x1 - x0, y1 - y0, 34); g.fill(); g.stroke();
  // door window (face lives here)
  const wx0 = x0 + 30, wx1 = x1 - 150, wy0 = y0 + 34, wy1 = y1 - 40;
  g.fillStyle = '#2f3b5c'; g.beginPath(); g.roundRect(wx0, wy0, wx1 - wx0, wy1 - wy0, 24); g.fill(); g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.18)'; g.beginPath(); g.moveTo(wx0 + 30, wy0 + 20); g.lineTo(wx0 + 90, wy0 + 20); g.lineTo(wx0 + 40, wy1 - 20); g.lineTo(wx0 + 14, wy1 - 20); g.closePath(); g.fill();
  // control panel
  g.fillStyle = '#c8ced3'; g.beginPath(); g.roundRect(x1 - 130, wy0, 100, wy1 - wy0, 14); g.fill(); g.stroke();
  g.fillStyle = '#1b2430'; g.beginPath(); g.roundRect(x1 - 120, wy0 + 14, 80, 46, 8); g.fill();
  g.fillStyle = '#7cf29a'; g.font = 'bold 34px monospace'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(op.clock || '2:00', x1 - 80, wy0 + 38);
  for (let r = 0; r < 3; r++) for (let c = 0; c < 2; c++) { g.fillStyle = '#9aa3ab'; g.beginPath(); g.arc(x1 - 100 + c * 40, wy0 + 100 + r * 46, 13, 0, 7); g.fill(); }
  // face in the window: light eyes on the dark glass
  const cx = (wx0 + wx1) / 2, cy = (wy0 + wy1) / 2, look = op.look || 0;
  const eyeW = (x, y) => { g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(x, y, 30, 36, 0, 0, 7); g.fill(); g.strokeStyle = INK; g.lineWidth = 8; g.stroke();
    if (op.blink) { g.fillStyle = '#2f3b5c'; g.fillRect(x - 34, y - 40, 68, 46); return; }
    g.fillStyle = INK; g.beginPath(); g.arc(x + look * 12, y + 4, 15, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(x + look * 12 - 5, y - 2, 5, 0, 7); g.fill(); };
  eyeW(cx - 62, cy - 24); eyeW(cx + 62, cy - 24);
  g.strokeStyle = '#ffffff'; g.lineWidth = 10; g.lineCap = 'round';
  if (e === 'nervous') { for (const s of [-1, 1]) { g.beginPath(); g.moveTo(cx + s * 62 - 28, cy - 78 + (s > 0 ? -8 : 8)); g.lineTo(cx + s * 62 + 28, cy - 78 + (s > 0 ? 8 : -8)); g.stroke(); }
    g.beginPath(); g.moveTo(cx - 44, cy + 52); for (let i = 1; i <= 4; i++) g.lineTo(cx - 44 + 22 * i, cy + 52 + (i % 2 ? -9 : 9)); g.stroke();
    if (op.talk > 0.15) { g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(cx, cy + 56, 22, 6 + 16 * op.talk, 0, 0, 7); g.fill(); }
    // sweat drop on the body corner
    g.fillStyle = '#8fd0f2'; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.moveTo(x0 + 18, y0 + 40); g.quadraticCurveTo(x0 - 16, y0 + 96, x0 + 18, y0 + 106); g.quadraticCurveTo(x0 + 52, y0 + 96, x0 + 18, y0 + 40); g.fill(); g.stroke();
  } else { g.beginPath(); g.arc(cx, cy + 20, 40, 0.2 * Math.PI, 0.8 * Math.PI); g.stroke(); }
}
