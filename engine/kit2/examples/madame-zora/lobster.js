// Cartoon lobster customer, drawn in the toon card style (600x1000 design canvas, soles/tail at y 975, plum ink).
const RED = '#e2483a', DARK = '#a8302a', LIGHT = '#f47b5e';
export function drawLobster(p, op = {}) {
  const t = op.t || 0, sw = Math.sin(t * 0.18) * 6, shock = !!op.shock, blink = !!op.blink;
  p.ol = 10;
  // antennae
  p.line([[262, 360], [230, 250], [170, 150 + sw], [120, 120 + sw]], DARK, 6);
  p.line([[338, 360], [370, 250], [430, 150 - sw], [480, 120 - sw]], DARK, 6);
  // tail fan on the floor + abdomen segments
  for (const [x, a] of [[230, -28], [268, -12], [300, 0], [332, 12], [370, 28]]) p.ell(x, 940, 34, 44, LIGHT, 8, 0, 360, a);
  for (let i = 0; i < 4; i++) { const y = 870 - i * 62, w = 70 + i * 12; p.ell(300, y, w, 42, i % 2 ? RED : LIGHT, 10); }
  // walking legs
  for (const s of [-1, 1]) for (let i = 0; i < 3; i++) p.line([[300 + s * 70, 640 + i * 30], [300 + s * 120, 680 + i * 34], [300 + s * 130, 740 + i * 34]], DARK, 7);
  // carapace
  p.ell(300, 520, 112, 150, RED, 12);
  p.ell(268, 470, 34, 60, LIGHT, 0);
  for (let i = 0; i < 3; i++) p.arc(300, 600 + i * 16, 80 - i * 10, 14, 200, 340, 4, DARK);
  // claws (arms up at the table, pincers)
  const claw = (s) => {
    const sx = 300 + s * 105, ex = 300 + s * 175, cx = 300 + s * 190;
    p.line([[sx, 540], [ex, 600], [cx, 520]], RED, 26);
    p.ell(cx, 450, 58, 74, RED, 12, 0, 360, s * 12);
    p.ell(cx - s * 26, 378, 26, 46, LIGHT, 10, 0, 360, -s * 20);
    p.ell(cx + s * 24, 384, 22, 44, RED, 10, 0, 360, s * 18);
  };
  claw(-1); claw(1);
  // eyes on stalks + mouth
  for (const s of [-1, 1]) {
    const x = 300 + s * 44;
    p.line([[300 + s * 26, 400], [x, 350]], DARK, 10);
    if (blink && !shock) p.arc(x, 340, 22, 6, 0, 180, 6);
    else { p.ell(x, 335, shock ? 30 : 26, shock ? 32 : 26, '#ffffff', 8); p.dot(x + s * 2, 338, shock ? 6 : 11, '#241726'); p.dot(x + s * 2 - 4, 333, shock ? 2 : 4, '#ffffff'); }
  }
  if (shock) p.ell(300, 455, 18, 22, '#5a1a1a', 7);
  else p.arc(300, 440, 36, 18, 20, 160, 7);
  p.ell(240, 455, 16, 9, '#ff9a8a', 0); p.ell(360, 455, 16, 9, '#ff9a8a', 0);
}
