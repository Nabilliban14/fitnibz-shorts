import sys; sys.path.insert(0, 'tools')
from sfxlib import *
for f in [73, 166, 272, 372, 432, 511, 806, 883]: ONE.append((whoosh(0.3, True), F(f)))
ONE.append((flap() * 0.6, F(137))); ONE.append((ting(2200, 0.5), F(140)))
for f in [286, 376, 436]: ONE.append((pop() * 0.6, F(f)))
for f in [577, 607, 622, 638, 688]: ONE.append((tap(), F(f)))
ONE.append((ding(), F(752)))
for i in range(3): ONE.append((pop() * 0.35, F(830 + i * 14)))
ONE.append((beep(1200, 0.12), F(890)))
N = 944
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
