import sys; sys.path.insert(0, 'tools')
from sfxlib import *
for f in [158, 283, 373, 677, 713, 827]: ONE.append((whoosh(0.35, True), F(f)))
for f in [30, 162, 290, 298, 306, 680]: ONE.append((pop() * 0.6, F(f)))
for f in [400, 410, 466, 566]: ONE.append((tap(), F(f)))
for f in [598, 630]: ONE.append((ding(), F(f)))
for f in []: ONE.append((thump(80, 0.25), F(f)))
for k in range(4): ONE.append((bell() * 0.6, F(840 + k * 14)))
for k in range(25): ONE.append((tick() * 0.4, F(412 + k * 2)))
N = 900
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
