import sys; sys.path.insert(0, 'tools')
from sfxlib import *
for f in [165, 243, 364, 491, 812, 898, 1004]: ONE.append((whoosh(0.3, True), F(f)))
ONE.append((tick(), F(2))); ONE.append((tick(), F(17))); ONE.append((pop() * 0.5, F(56))); ONE.append((sparkle(0.6, 6), F(124)))
for f in [200, 207, 214, 221, 228]: ONE.append((step(f % 2 == 0), F(f)))
ONE.append((pop() * 0.5, F(174)))
for f in [276, 395]: ONE.append((thump(90, 0.25), F(f)))
for f0 in [321, 443]:
    ONE.append((whoosh(0.55, False, 400, 5000), F(f0)))
    for k in range(0, 16, 3): ONE.append((tick() * 0.7, F(f0 + k)))
ONE.append((pop() * 0.6, F(337))); ONE.append((pop() * 0.6, F(460)))
for f in [581, 594, 604, 621, 650, 698]: ONE.append((tap(), F(f)))
ONE.append((ding(), F(770))); ONE.append((clink(), F(836))); ONE.append((sparkle(0.7, 7), F(866)))
ONE.append((tick(), F(904))); ONE.append((tick(), F(919))); ONE.append((thump(70, 0.35), F(934))); ONE.append((bell(), F(964))); ONE.append((pop() * 0.6, F(980)))
ONE.append((pop() * 0.6, F(1033))); ONE.append((pop() * 0.6, F(1042)))
N = 1060
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
