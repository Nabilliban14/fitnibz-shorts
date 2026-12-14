import sys; sys.path.insert(0, 'tools')
from sfxlib import *
for f in [128, 232, 357, 696, 748]: ONE.append((whoosh(0.35, True), F(f)))
for f in [6, 130, 146, 270, 612, 648, 726, 752, 806]: ONE.append((pop() * 0.7, F(f)))
ONE.append((thump(80, 0.25), F(189))); ONE.append((thump(60, 0.35), F(322)))
for f in [378, 388, 462]: ONE.append((tap(), F(f)))
ONE.append((ding(), F(482))); ONE.append((sparkle(0.7, 7), F(598)))
N = 834
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
