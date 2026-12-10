import sys; sys.path.insert(0, 'tools')
from sfxlib import *
for f in [168, 300, 390, 450, 505, 610, 1015, 1066, 1105]: ONE.append((whoosh(0.35, True), F(f)))
for f in [688, 706, 766, 790, 834]: ONE.append((tap(), F(f)))
for f in [221, 250, 264, 335, 404, 458, 514, 554, 588, 1020, 1140]: ONE.append((pop() * 0.7, F(f)))
ONE.append((ding(), F(960)))
N = 1214
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
