import sys; sys.path.insert(0, 'tools')
from sfxlib import *
for f in [100, 207, 296, 372, 676, 725, 795]: ONE.append((whoosh(0.35, True), F(f)))
for f in [418, 434, 456, 486, 518, 540, 572]: ONE.append((tap(), F(f)))
for f in [8, 145, 238, 330, 682, 806, 834]: ONE.append((pop() * 0.7, F(f)))
ONE.append((thump(60, 0.3), F(262))); ONE.append((ding(), F(606))); ONE.append((clink(), F(706))); ONE.append((harp(False), F(800)))
N = 882
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
