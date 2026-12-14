import sys; sys.path.insert(0, 'tools')
from sfxlib import *
for f in [155, 281, 342, 651, 705, 776]: ONE.append((whoosh(0.35, True), F(f)))
for f in [6, 82, 236, 286, 652, 798]: ONE.append((pop() * 0.7, F(f)))
ONE.append((thump(80, 0.25), F(78)))
for f in [378, 432, 450, 470, 525]: ONE.append((tap(), F(f)))
ONE.append((ting(2600, 0.6), F(502))); ONE.append((ding(), F(600)))
for i in range(7): ONE.append((tick() * 0.6, F(658 + i * 4)))
ONE.append((thump(70, 0.3), F(716))); ONE.append((thump(90, 0.25), F(766)))
N = 832
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
