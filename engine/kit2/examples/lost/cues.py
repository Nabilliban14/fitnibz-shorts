import sys; sys.path.insert(0, 'tools')
from sfxlib import *
for f in [107, 200, 272, 305, 390, 790, 835, 865, 907]: ONE.append((whoosh(0.35, True), F(f)))
for f in [460, 493, 516, 535, 598]: ONE.append((tap(), F(f)))
for f in [8, 140, 203, 275, 795, 884, 920]: ONE.append((pop() * 0.7, F(f)))
for i in range(4): ONE.append((pop() * 0.5, F(334 + i * 7)))
ONE.append((thump(80, 0.25), F(838))); ONE.append((ding(), F(690))); ONE.append((ting(2600, 0.6), F(772)))
N = 956
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
