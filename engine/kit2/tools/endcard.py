# Fitnibz end card (1.8 s / 54 frames) composited over a blurred copy of the last story frame.
# Usage: python3 endcard.py <last_story_frame_index> [path/to/celebrate.png]
import math, os, sys
from PIL import Image, ImageDraw, ImageFilter, ImageFont
LAST = int(sys.argv[1]); MASCOT = sys.argv[2] if len(sys.argv) > 2 else 'web/assets/celebrate.png'
W, H = 1080, 1920; F0, N = LAST + 1, 54
BULK = os.environ.get('EC_STYLE') == 'bulk'
TEAL = (38, 38, 44) if BULK else (47, 163, 154); PLUM = (74, 26, 72); CREAM = (242, 120, 44) if BULK else (255, 246, 224)
TAG = 'Nib on groceries that fit your bulk.' if BULK else 'Nib on groceries that fit your diet.'
base = Image.open(f'frames/f{LAST:04d}.jpg').convert('RGB').filter(ImageFilter.GaussianBlur(22))
masc = Image.open(MASCOT).convert('RGBA')
masc = masc.crop(masc.getchannel('A').getbbox())
def font(paths, size):
    for p in paths + ['/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf']:
        if os.path.exists(p): return ImageFont.truetype(p, size)
    return ImageFont.load_default()
ARCHIVO = ['/usr/share/fonts/truetype/google-fonts/ofl/archivoblack/ArchivoBlack-Regular.ttf']
INTER = ['/usr/share/fonts/opentype/inter/Inter-ExtraBold.otf']
fw, ft, fp = font(ARCHIVO, 176), font(INTER, 50), font(INTER, 40)
cl = lambda x: max(0.0, min(1.0, x))
def back(t, s=1.9): t = cl(t) - 1; return t * t * ((s + 1) * t + s) + 1
def ss(t): t = cl(t); return t * t * (3 - 2 * t)
def star(d, cx, cy, r, col):
    w = r * 0.22
    d.polygon([(cx, cy - r), (cx + w, cy - w), (cx + r, cy), (cx + w, cy + w), (cx, cy + r), (cx - w, cy + w), (cx - r, cy), (cx - w, cy - w)], fill=col, outline=PLUM, width=5)
for i in range(N):
    im = base.copy()
    wipe = ss(i / 8)  # palmini: the iris starts large and soft (no dark dot) and overshoots the corners
    mask = Image.new('L', (W, H), 0); md = ImageDraw.Draw(mask)
    R = 240 + wipe * 1380; md.ellipse((W / 2 - R, H * 0.45 - R, W / 2 + R, H * 0.45 + R), fill=int(235 * ss((i + 1) / 4)))
    mask = mask.filter(ImageFilter.GaussianBlur(40 * (1 - wipe) + 2))
    im.paste(Image.new('RGB', (W, H), TEAL), (0, 0), mask)
    d = ImageDraw.Draw(im)
    k = back((i - 3) / 11)
    if k > 0.01:
        r = 330 * k; d.ellipse((W / 2 - r, 780 - r, W / 2 + r, 780 + r), fill=CREAM, outline=PLUM, width=10)
    if k > 0.01:
        bob = 10 * math.sin((i - 14) * 0.35) if i > 14 else 0
        mw = int(640 * k); mh = int(masc.height * mw / masc.width)
        m = masc.resize((max(1, mw), max(1, mh)), Image.LANCZOS).rotate(4 * math.sin(i * 0.3) if i > 14 else 0, resample=Image.BICUBIC, expand=True)
        im.paste(m, (int(W / 2 - m.width / 2), int(790 - m.height / 2 + bob)), m)
    for j, (sx, sy, t0) in enumerate([(230, 470, 12), (860, 560, 16), (180, 1020, 20), (900, 1060, 24)]):
        t = (i - t0) / 14
        if 0 < t < 1: star(d, sx, sy, 46 * math.sin(math.pi * t), (255, 243, 176))
    a = ss((i - 9) / 7)
    if a > 0:
        layer = Image.new('RGBA', (W, H), (0, 0, 0, 0)); ld = ImageDraw.Draw(layer)
        y = 1300 + 60 * (1 - a)
        ld.text((W / 2, y), 'Fitnibz', font=fw, fill=(255, 255, 255, 255), anchor='mm', stroke_width=12, stroke_fill=PLUM)
        a2 = ss((i - 15) / 7)
        if a2 > 0:
            ld.text((W / 2, 1450 + 30 * (1 - a2)), TAG, font=ft, fill=(255, 255, 255, 255), anchor='mm', stroke_width=5, stroke_fill=PLUM)
        a3 = ss((i - 21) / 7)
        if a3 > 0:
            y3 = 1580 + 20 * (1 - a3); pw = 560
            ld.rounded_rectangle((W / 2 - pw / 2, y3 - 46, W / 2 + pw / 2, y3 + 46), 46, fill=(242, 193, 78, 255), outline=PLUM, width=7)
            ld.text((W / 2, y3), 'On iPhone & Android', font=fp, fill=PLUM, anchor='mm')
        alpha = layer.getchannel('A').point(lambda v: int(v * a))
        layer.putalpha(alpha)
        im.paste(layer, (0, 0), layer)
    im.save(f'frames/f{F0 + i:04d}.jpg', quality=95)
print('end card frames', F0, '-', F0 + N - 1)
