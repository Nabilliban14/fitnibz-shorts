// Painted canvas textures: flat colour, dark painted seams, soft hand-made variation. All sRGB canvases.
import * as THREE from 'three';

const cache = new Map();
const rnd = (s) => { const x = Math.sin(s * 127.1) * 43758.5453; return x - Math.floor(x); };

export function ctex(key, w, h, draw, rep = [1, 1]) {
  const k = key + rep.join('x');
  if (cache.has(k)) return cache.get(k);
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d'); draw(g, w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]);
  cache.set(k, t); return t;
}

const mottle = (g, w, h, col, n = 220, a = 0.05, r = 60, seed = 1) => {
  for (let i = 0; i < n; i++) {
    const x = rnd(seed + i) * w, y = rnd(seed + i * 3.1) * h, rr = r * (0.4 + rnd(seed + i * 7.7));
    const gr = g.createRadialGradient(x, y, 0, x, y, rr);
    gr.addColorStop(0, col.replace('A', String(a))); gr.addColorStop(1, col.replace('A', '0'));
    g.fillStyle = gr; g.fillRect(x - rr, y - rr, 2 * rr, 2 * rr);
  }
};

export const plaster = (base, key = base) => ctex('pl' + key, 512, 512, (g, w, h) => {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  mottle(g, w, h, 'rgba(255,255,255,A)', 120, 0.06, 70, 3);
  mottle(g, w, h, 'rgba(60,40,30,A)', 120, 0.035, 60, 9);
});

export const tiles = (base, seam, n = 4) => ctex('ti' + base + n, 512, 512, (g, w, h) => {
  const s = w / n;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const k = 0.94 + 0.08 * rnd(i * 13 + j * 7);
    g.fillStyle = base; g.globalAlpha = 1; g.fillRect(i * s, j * s, s, s);
    g.fillStyle = k > 1 ? 'rgba(255,255,255,0.10)' : 'rgba(0,0,0,0.06)'; g.fillRect(i * s, j * s, s, s);
  }
  mottle(g, w, h, 'rgba(255,255,255,A)', 60, 0.05, 50, 5);
  g.strokeStyle = seam; g.lineWidth = 5;
  for (let i = 0; i <= n; i++) { g.beginPath(); g.moveTo(i * s, 0); g.lineTo(i * s, h); g.stroke(); g.beginPath(); g.moveTo(0, i * s); g.lineTo(w, i * s); g.stroke(); }
});

export const wood = (base, dark, key = base) => ctex('wd' + key, 512, 512, (g, w, h) => {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 70; i++) {
    const y = rnd(i * 5.3) * h, a = 0.05 + 0.08 * rnd(i);
    g.strokeStyle = `rgba(80,45,20,${a})`; g.lineWidth = 2 + 4 * rnd(i * 2);
    g.beginPath(); g.moveTo(0, y);
    for (let x = 0; x <= w; x += 32) g.lineTo(x, y + 6 * Math.sin(x / 60 + i));
    g.stroke();
  }
  g.strokeStyle = dark; g.lineWidth = 5; g.beginPath(); g.moveTo(0, 2); g.lineTo(w, 2); g.stroke();
});

export const cabinet = (base) => ctex('cb' + base, 256, 256, (g, w, h) => {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  mottle(g, w, h, 'rgba(0,0,0,A)', 30, 0.03, 50, 4);
  g.strokeStyle = 'rgba(40,30,30,0.55)'; g.lineWidth = 4; g.strokeRect(10, 10, w - 20, h - 20);
  g.strokeStyle = 'rgba(255,255,255,0.35)'; g.lineWidth = 3; g.strokeRect(16, 16, w - 32, h - 32);
  g.fillStyle = '#5b5f66'; g.fillRect(w / 2 - 34, 30, 68, 10);
});

export const carpet = (base) => ctex('cp' + base, 256, 256, (g, w, h) => {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 2600; i++) { g.fillStyle = `rgba(0,0,0,${0.03 + 0.04 * rnd(i)})`; g.fillRect(rnd(i * 1.3) * w, rnd(i * 2.7) * h, 2, 2); }
});

/** window view: daytime city skyline (unlit material) */
export const cityDay = () => ctex('cityDay', 512, 512, (g, w, h) => {
  const sky = g.createLinearGradient(0, 0, 0, h); sky.addColorStop(0, '#6fb3ec'); sky.addColorStop(1, '#cfe8fb');
  g.fillStyle = sky; g.fillRect(0, 0, w, h);
  g.fillStyle = 'rgba(255,255,255,0.9)';
  for (const [x, y, r] of [[90, 90, 40], [140, 80, 50], [190, 96, 36], [380, 130, 34], [420, 118, 44]]) { g.beginPath(); g.ellipse(x, y, r, r * 0.7, 0, 0, 7); g.fill(); }
  const cols = ['#8fa7c4', '#a6b9d1', '#7e95b3', '#b4c3d6'];
  for (let i = 0; i < 9; i++) {
    const x = i * 60 - 10, bw = 50 + 30 * rnd(i), bh = 150 + 220 * rnd(i * 3);
    g.fillStyle = cols[i % 4]; g.fillRect(x, h - bh, bw, bh);
    g.fillStyle = 'rgba(255,255,255,0.45)';
    for (let yy = h - bh + 14; yy < h - 10; yy += 26) for (let xx = x + 8; xx < x + bw - 10; xx += 16) g.fillRect(xx, yy, 7, 12);
  }
});

export const cityNight = () => ctex('cityNight', 512, 512, (g, w, h) => {
  const sky = g.createLinearGradient(0, 0, 0, h); sky.addColorStop(0, '#0f1535'); sky.addColorStop(1, '#2c2f63');
  g.fillStyle = sky; g.fillRect(0, 0, w, h);
  g.fillStyle = '#fff6cf'; g.beginPath(); g.arc(380, 110, 42, 0, 7); g.fill();
  g.fillStyle = '#2c2f63'; g.beginPath(); g.arc(398, 98, 38, 0, 7); g.fill();
  for (let i = 0; i < 40; i++) { g.fillStyle = 'rgba(255,255,240,0.8)'; g.fillRect(rnd(i) * w, rnd(i * 4) * h * 0.5, 3, 3); }
  for (let i = 0; i < 9; i++) {
    const x = i * 60 - 10, bw = 50 + 30 * rnd(i), bh = 150 + 220 * rnd(i * 3);
    g.fillStyle = '#1b2148'; g.fillRect(x, h - bh, bw, bh);
    for (let yy = h - bh + 14; yy < h - 10; yy += 26) for (let xx = x + 8; xx < x + bw - 10; xx += 16) { if (rnd(xx * yy) > 0.55) { g.fillStyle = '#ffd77a'; g.fillRect(xx, yy, 7, 12); } }
  }
});

/** abstract poster: mountains + sun (no text) */
export const poster = (a, b, c) => ctex('po' + a + b, 256, 340, (g, w, h) => {
  g.fillStyle = '#fbf3e4'; g.fillRect(0, 0, w, h);
  g.fillStyle = a; g.fillRect(18, 18, w - 36, h - 36);
  g.fillStyle = c; g.beginPath(); g.arc(w * 0.66, h * 0.36, 40, 0, 7); g.fill();
  g.fillStyle = b; g.beginPath(); g.moveTo(18, h - 18); g.lineTo(w * 0.38, h * 0.45); g.lineTo(w * 0.62, h * 0.7); g.lineTo(w * 0.8, h * 0.52); g.lineTo(w - 18, h - 18); g.closePath(); g.fill();
});

/** wall clock face, hour hand angle in hours */
export const clockFace = (hrs, min = 0) => ctex('clk' + hrs + '_' + min, 256, 256, (g) => {
  g.fillStyle = '#fffdf6'; g.beginPath(); g.arc(128, 128, 124, 0, 7); g.fill();
  g.strokeStyle = '#2a2230'; g.lineWidth = 14; g.stroke();
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; g.lineWidth = i % 3 ? 4 : 9; g.beginPath(); g.moveTo(128 + Math.sin(a) * 92, 128 - Math.cos(a) * 92); g.lineTo(128 + Math.sin(a) * 108, 128 - Math.cos(a) * 108); g.stroke(); }
  const ha = (hrs % 12 + min / 60) / 12 * Math.PI * 2, ma = min / 60 * Math.PI * 2;
  g.lineCap = 'round'; g.lineWidth = 12; g.beginPath(); g.moveTo(128, 128); g.lineTo(128 + Math.sin(ha) * 58, 128 - Math.cos(ha) * 58); g.stroke();
  g.lineWidth = 7; g.beginPath(); g.moveTo(128, 128); g.lineTo(128 + Math.sin(ma) * 86, 128 - Math.cos(ma) * 86); g.stroke();
  g.fillStyle = '#d64545'; g.beginPath(); g.arc(128, 128, 9, 0, 7); g.fill();
}, [1, 1]);

/** pink pastry box print: plain stripes, no brand */
export const boxPrint = () => ctex('boxPrint', 256, 256, (g, w, h) => {
  g.fillStyle = '#f6a9c0'; g.fillRect(0, 0, w, h);
  g.fillStyle = 'rgba(255,255,255,0.35)';
  for (let x = -h; x < w; x += 36) { g.beginPath(); g.moveTo(x, h); g.lineTo(x + 16, h); g.lineTo(x + 16 + h, 0); g.lineTo(x + h, 0); g.closePath(); g.fill(); }
});

export const monitorScreen = () => ctex('mon', 320, 200, (g, w, h) => {
  g.fillStyle = '#e9f3fb'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#4f8fd6'; g.fillRect(0, 0, w, 26);
  g.fillStyle = '#c7dbee'; for (let i = 0; i < 5; i++) g.fillRect(20, 44 + i * 28, 200 - 30 * (i % 2), 12);
  g.fillStyle = '#f2b84b'; g.fillRect(240, 50, 60, 100);
});

export const vendWindow = () => ctex('vendWin', 400, 630, (g, w, h) => {
  g.fillStyle = '#20232c'; g.fillRect(0, 0, w, h);
  const items = [['#e8483f', 'bar'], ['#f2a02c', 'bag'], ['#4f8fd6', 'bag'], ['#7a3b1f', 'bar'], ['#c0392b', 'king'], ['#f06ea9', 'bag'], ['#f2a02c', 'cheesy'], ['#56a85e', 'bag'], ['#e9c46a', 'bar'], ['#8e44ad', 'bag'], ['#e8483f', 'bag'], ['#f2c14e', 'bar']];
  for (let r = 0; r < 4; r++) {
    const y = 30 + r * 150;
    g.fillStyle = '#9aa3ad'; g.fillRect(10, y + 118, w - 20, 8);
    for (let c = 0; c < 3; c++) {
      const [col, k] = items[r * 3 + c], x = 30 + c * 125;
      g.strokeStyle = '#8b939c'; g.lineWidth = 4; for (let i = 0; i < 5; i++) { g.beginPath(); g.ellipse(x + 50, y + 108, 34, 9, 0, Math.PI, 0); g.stroke(); }
      g.fillStyle = col; g.strokeStyle = '#120b14'; g.lineWidth = 5;
      if (k === 'bar' || k === 'king') { g.beginPath(); g.roundRect(x + 10, y + 46, 82, 54, 8); g.fill(); g.stroke(); g.fillStyle = '#ffd24a'; g.fillRect(x + 36, y + 48, 26, 50); if (k === 'king') { g.fillStyle = '#fff'; g.font = 'bold 22px sans-serif'; g.textAlign = 'center'; g.fillText('KING', x + 51, y + 80); } }
      else { g.beginPath(); g.moveTo(x + 14, y + 10); g.lineTo(x + 88, y + 10); g.lineTo(x + 92, y + 104); g.lineTo(x + 10, y + 104); g.closePath(); g.fill(); g.stroke(); g.fillStyle = 'rgba(255,255,255,0.85)'; g.beginPath(); g.ellipse(x + 51, y + 70, 20, 14, 0, 0, 7); g.fill(); if (k === 'cheesy') { g.fillStyle = '#ffe14d'; g.fillRect(x + 18, y + 26, 66, 18); g.fillStyle = '#c0392b'; g.font = 'bold 17px sans-serif'; g.textAlign = 'center'; g.fillText('CHEESY', x + 51, y + 41); } }
      g.fillStyle = '#ffffff'; g.fillRect(x + 32, y + 128, 40, 16); g.fillStyle = '#20232c'; g.font = 'bold 13px sans-serif'; g.textAlign = 'center'; g.fillText('B' + (r * 3 + c + 1), x + 52, y + 141);
    }
  }
  g.fillStyle = 'rgba(255,255,255,0.10)'; g.beginPath(); g.moveTo(0, 0); g.lineTo(140, 0); g.lineTo(0, 240); g.closePath(); g.fill();
});
