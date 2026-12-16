import sys; sys.path.insert(0, 'tools')
from sfxlib import *
for f in [63, 151, 240, 344, 479, 770, 861]: ONE.append((whoosh(0.35, True), F(f)))
for f in [74, 152, 242]: ONE.append((pop() * 0.6, F(f)))
for f in [200, 296]: ONE.append((beep(600, 0.35) * 0.8, F(f)))
for f in [206, 303]: ONE.append((thump(60, 0.3), F(f)))
for f in range(112, 470, 33): ONE.append((tick() * 0.6, F(f)))
for f in [492, 506, 513, 518]: ONE.append((tap(), F(f)))
for f in [588]: ONE.append((beep(2200, 0.12), F(f)))
for f in [728]: ONE.append((ding(), F(f)))
ONE.append((bell() * 0.7, F(772))); ONE.append((sparkle(0.9, 10), F(775))); ONE.append((harp(False) * 0.5, F(896)))
N = 938
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
