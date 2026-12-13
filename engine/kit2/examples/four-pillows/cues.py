import sys; sys.path.insert(0, 'tools')
from sfxlib import *
for f in [136, 253, 452, 556, 800, 911]: ONE.append((whoosh(0.35, True), F(f)))
for f in [4, 48, 94, 176, 182, 188, 194, 273, 289, 490, 518, 868, 875, 882, 880]: ONE.append((pop() * 0.6, F(f)))
for f in [330, 368, 397, 930]: ONE.append((thump(80, 0.25), F(f)))
ONE.append((sparkle(0.8, 7), F(214)))
for f in [614, 628, 650, 666, 700]: ONE.append((tap(), F(f)))
ONE.append((ding(), F(762)))
N = 989
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
