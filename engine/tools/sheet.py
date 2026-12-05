import sys, glob, os
from PIL import Image, ImageDraw
src, out = sys.argv[1], sys.argv[2]; cols = int(sys.argv[3]) if len(sys.argv) > 3 else 4
files = sorted(glob.glob(src + '/f*.jpg')) if os.path.isdir(src) else sys.argv[4:]
tw, th = 270, 480
rows = (len(files) + cols - 1) // cols
im = Image.new('RGB', (cols * tw, rows * (th + 26)), (30, 30, 30)); d = ImageDraw.Draw(im)
for i, f in enumerate(files):
    t = Image.open(f).resize((tw, th)); x, y = (i % cols) * tw, (i // cols) * (th + 26)
    im.paste(t, (x, y + 26)); d.text((x + 6, y + 6), os.path.basename(f), fill=(255, 255, 0))
im.save(out, quality=88); print(out, len(files))
