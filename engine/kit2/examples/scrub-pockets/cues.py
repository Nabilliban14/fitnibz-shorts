import sys; sys.path.insert(0, 'tools')
from sfxlib import *
for f in [92, 218, 440, 594, 698, 767, 858, 902]: ONE.append((whoosh(0.35, True), F(f)))
for f in [262, 299, 318, 340]: ONE.append((tap(), F(f)))
for f in [8, 62, 116, 164, 446, 598, 702, 836, 958]: ONE.append((pop() * 0.7, F(f)))
for f in [556, 676, 748]: ONE.append((thump(110, 0.18) * 0.6, F(f)))
for f in [802, 832, 868, 890]: ONE.append((clink() * 0.35, F(f)))
for i in range(14): ONE.append((tick() * 0.45, F(100 + i * 8)))
ONE.append((ting(2600, 0.6), F(376))); ONE.append((ding(), F(771))); ONE.append((thump(80, 0.25), F(910))); ONE.append((sparkle(0.8, 7), F(912))); ONE.append((thump(70, 0.3), F(972)))
N = 1000
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
