import sys; sys.path.insert(0, 'tools')
from sfxlib import *
for f in [131, 205, 306, 418, 521, 906, 964]: ONE.append((whoosh(0.35, True), F(f)))
for f in [596, 698]: ONE.append((tap(), F(f)))
for f in [10, 78, 164, 272, 382, 466, 928, 982, 1034]: ONE.append((pop() * 0.7, F(f)))
for f in [272, 382]: ONE.append((thump(80, 0.25), F(f)))
ONE.append((beep(1800, 0.12), F(624))); ONE.append((ding(), F(853))); ONE.append((ting(2600, 0.6), F(702)))
for i in range(10): ONE.append((flap() * 0.3, F(912 + i * 2.4 * 1.2)))
N = 1057
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
