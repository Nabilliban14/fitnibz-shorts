# Temporal flicker finder. Pixels that jump and come straight back (|a-2b+c| big, |a-c| small) are flicker
# (z-fighting, shadow acne, ink/aliasing crawl). Frames with huge counts (camera kicks, cuts) are skipped.
# usage: python3 flicker.py frames_dir a b out_sheet.jpg [win=45]
import sys, numpy as np
from PIL import Image
d, a, b, out = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), sys.argv[4]; win = int(sys.argv[5]) if len(sys.argv) > 5 else 45
ld = lambda f: np.asarray(Image.open(f'{d}/f{f:04d}.jpg').convert('L').resize((270, 480)), np.float32)
wins = []
for w0 in range(a, b - 2, win):
    w1 = min(b, w0 + win); acc = np.zeros((480, 270), np.float32); p2, p1 = ld(w0), ld(w0 + 1)
    for f in range(w0 + 2, w1 + 1):
        c = ld(f); fl = (np.abs(p2 - 2 * p1 + c) > 30) & (np.abs(p2 - c) < 12)
        if fl.sum() < 4000: acc += fl
        p2, p1 = p1, c
    score = int((acc >= 3).sum()); wins.append((score, w0, w1, acc))
wins.sort(key=lambda x: -x[0])
print('windows by flicker score (px flickering >=3 times):', [(s, w0, w1) for s, w0, w1, _ in wins[:8]])
tiles = []
for s, w0, w1, acc in wins[:6]:
    im = Image.open(f'{d}/f{(w0 + w1) // 2:04d}.jpg').convert('RGB').resize((270, 480))
    m = Image.fromarray((np.clip(acc / 4, 0, 1) * 255).astype(np.uint8))
    im.paste(Image.new('RGB', (270, 480), (255, 0, 255)), (0, 0), m); tiles.append(im)
sheet = Image.new('RGB', (270 * len(tiles), 480)); [sheet.paste(t, (i * 270, 0)) for i, t in enumerate(tiles)]; sheet.save(out)
