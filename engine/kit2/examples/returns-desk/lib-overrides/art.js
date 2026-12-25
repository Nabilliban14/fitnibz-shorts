// Returns desk (Dec 26) — hero prop art, drawn ONCE and shared by the card props (toon.js via globalThis.__ART) and the 3D billboards
// (world.js), so the tower / slip / book keep one look in every shot.
export const TOWER = { w: 0.4, h: 0.56 };   // metres
export const BOOK = { w: 0.2, h: 0.26 };
export const SLIP = { w: 0.075, h: 0.13 };
const INK = '#2a1630';
const mk = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); g.lineJoin = 'round'; draw(g, w, h); return c; };
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };
const PACK = ['#a8432a', '#c2532f', '#7e3521'];   // three jerky pack colours (teriyaki / original / peppered), all labelled BEEF
function pack(g, x, y, w, h, col) {
  g.fillStyle = col; rr(g, x, y, w, h, 6); g.fill(); g.lineWidth = 4; g.strokeStyle = INK; g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.25)'; g.fillRect(x + 4, y + 5, w - 8, 5);                // crimp
  g.fillStyle = '#ffffff'; rr(g, x + 3, y + h * 0.44, w - 6, h * 0.32, 4); g.fill(); g.lineWidth = 2; g.stroke();
  g.fillStyle = '#c0261f'; g.font = `bold ${Math.round(Math.min(h * 0.24, w * 0.3))}px "Arial Black", Arial, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText('BEEF', x + w / 2, y + h * 0.605);
  g.fillStyle = '#e8a15a'; g.beginPath(); g.ellipse(x + w / 2, y + h * 0.27, w * 0.24, h * 0.08, -0.3, 0, 7); g.fill();  // jerky strip in the window
}
export const towerCanvas = mk(320, 470, (g, w, h) => {
  // three stacked boxes (bottom wide → top narrow), 3 packs standing in each = 9 packs; gold ribbon + bow on top
  const tiers = [[20, 300, 280, 150, '#e9d3a5'], [45, 170, 230, 130, '#f4e4c1'], [70, 62, 180, 108, '#e9d3a5']];
  tiers.forEach(([x, y, bw, bh, col], ti) => {
    g.fillStyle = col; rr(g, x, y, bw, bh, 10); g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke();
    g.fillStyle = 'rgba(0,0,0,0.18)'; g.fillRect(x + 4, y + bh - 16, bw - 8, 12);
    const pw = (bw - 40) / 3, ph = bh - 26;
    for (let i = 0; i < 3; i++) pack(g, x + 10 + i * (pw + 10), y + 8, pw, ph, PACK[(i + ti) % 3]);
  });
  // ribbon (vertical, behind the packs it crosses → drawn as two side ribbons) + bow
  g.fillStyle = '#f2c14e'; g.strokeStyle = INK; g.lineWidth = 4;
  for (const [x, y, bh] of [[16, 300, 150], [41, 170, 130], [66, 62, 108]]) { g.fillRect(x, y + bh / 2 - 7, 8, 14); g.fillRect(w - x - 8, y + bh / 2 - 7, 8, 14); }
  const bx = w / 2, by = 56;
  for (const s of [-1, 1]) { g.fillStyle = '#f2c14e'; g.beginPath(); g.moveTo(bx, by); g.bezierCurveTo(bx + s * 70, by - 60, bx + s * 80, by + 10, bx, by); g.fill(); g.stroke();
    g.beginPath(); g.moveTo(bx, by); g.lineTo(bx + s * 34, by + 2); g.lineTo(bx + s * 26, by + 14); g.closePath(); g.fill(); g.stroke(); }
  g.beginPath(); g.arc(bx, by, 11, 0, 7); g.fillStyle = '#e2a92e'; g.fill(); g.stroke();
});
export const slipCanvas = mk(120, 208, (g, w, h) => {
  g.fillStyle = '#fbfaf5'; g.fillRect(4, 4, w - 8, h - 8); g.lineWidth = 4; g.strokeStyle = INK; g.strokeRect(4, 4, w - 8, h - 8);
  g.fillStyle = '#c0261f'; g.fillRect(4, 4, w - 8, 26);
  g.fillStyle = '#9aa0aa'; for (let i = 0; i < 4; i++) g.fillRect(18, 44 + i * 14, w - 36 - (i % 2) * 22, 5);
  g.fillStyle = INK; g.font = 'bold 30px "Arial Black", Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('$24', w / 2, 132);
  g.fillStyle = '#9aa0aa'; g.fillRect(18, 164, w - 36, 5); g.fillRect(18, 178, w - 60, 5);
  g.fillStyle = INK; for (let x = 6; x < w - 6; x += 10) { g.beginPath(); g.moveTo(x, h - 4); g.lineTo(x + 5, h - 10); g.lineTo(x + 10, h - 4); g.fill(); }   // torn edge
});
export const bookCanvas = mk(200, 260, (g, w, h) => {
  g.fillStyle = '#2f7a42'; rr(g, 6, 6, w - 12, h - 12, 10); g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke();
  g.fillStyle = '#25633a'; g.fillRect(8, 8, 18, h - 16);                                                       // spine
  g.fillStyle = '#f4ecd8'; rr(g, 40, 26, w - 66, 46, 8); g.fill(); g.lineWidth = 3; g.stroke();
  g.fillStyle = '#2f7a42'; g.font = 'bold 26px "Arial Black", Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('VEGGIE', 40 + (w - 66) / 2, 50);
  // carrot
  g.save(); g.translate(w / 2 + 6, 165); g.rotate(0.5);
  g.fillStyle = '#f08a24'; g.beginPath(); g.moveTo(-22, -40); g.quadraticCurveTo(0, -52, 22, -40); g.lineTo(2, 58); g.quadraticCurveTo(0, 62, -2, 58); g.closePath(); g.fill(); g.lineWidth = 4; g.strokeStyle = INK; g.stroke();
  g.strokeStyle = '#c96a12'; g.lineWidth = 3; for (const y of [-18, 4, 26]) { g.beginPath(); g.moveTo(-12 + y * 0.2, y); g.lineTo(4, y + 3); g.stroke(); }
  g.fillStyle = '#56a85e'; g.strokeStyle = INK; g.lineWidth = 3; for (const a of [-0.5, 0, 0.5]) { g.save(); g.translate(0, -46); g.rotate(a); g.beginPath(); g.ellipse(0, -16, 7, 18, 0, 0, 7); g.fill(); g.stroke(); g.restore(); }
  g.restore();
});
globalThis.__ART = { tower: towerCanvas, slip: slipCanvas, book: bookCanvas, TOWER, BOOK, SLIP };
export const receiptCanvas = mk(120, 208, (g, w, h) => {
  g.fillStyle = '#fbfaf5'; g.fillRect(4, 4, w - 8, h - 8); g.lineWidth = 4; g.strokeStyle = INK; g.strokeRect(4, 4, w - 8, h - 8);
  g.fillStyle = '#9aa0aa'; for (let i = 0; i < 9; i++) g.fillRect(18, 22 + i * 18, w - 36 - (i % 3) * 18, 6);
  g.fillStyle = INK; for (let x = 6; x < w - 6; x += 10) { g.beginPath(); g.moveTo(x, h - 4); g.lineTo(x + 5, h - 10); g.lineTo(x + 10, h - 4); g.fill(); }
});
globalThis.__ART.receipt = receiptCanvas;
/** pack centres (metres, relative to the tower centre; +y up) for overlay pops */
export function packCenters() { const out = [], tiers = [[20, 300, 280, 150], [45, 170, 230, 130], [70, 62, 180, 108]];
  tiers.forEach(([x, y, bw, bh]) => { const pw = (bw - 40) / 3, ph = bh - 26; for (let i = 0; i < 3; i++) { const px = x + 10 + i * (pw + 10) + pw / 2, py = y + 8 + ph / 2; out.push([(px / 320 - 0.5) * TOWER.w, (0.5 - py / 470) * TOWER.h]); } });
  return out; }
