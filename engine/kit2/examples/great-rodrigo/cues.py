import sys; sys.path.insert(0, 'tools')
from sfxlib import *
for f in [68, 177, 237, 300, 457, 514, 843, 923, 960]: ONE.append((whoosh(0.35, True), F(f)))
ONE.append((sparkle(0.7, 6), F(14))); ONE.append((pop() * 0.6, F(36)))
for f in [145, 163, 183]: ONE.append((clink() * 0.35, F(f)))
ONE.append((thump(80, 0.25), F(180))); ONE.append((pop(), F(238))); ONE.append((harp(False) * 0.5, F(390)))
ONE.append((sparkle(0.6, 5), F(473)))
for f in [542, 573, 589, 606, 659]: ONE.append((tap(), F(f)))
ONE.append((ding(), F(698))); ONE.append((ting(1800, 0.6) * 0.5, F(766)))
ONE.append((sparkle(0.9, 8), F(848))); ONE.append((pop(), F(1026)))
for f in range(976, 1046, 8): ONE.append((tap() * 0.8, F(f)))
N = 1048
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
