import sys; sys.path.insert(0, 'tools')
from sfxlib import *
for f in [94, 151, 319, 405, 739, 771]: ONE.append((whoosh(0.35, True), F(f)))
for f in [100, 156, 270, 324, 742]: ONE.append((pop() * 0.6, F(f)))
for f in [456, 470, 488, 508, 530, 596, 684]: ONE.append((tap(), F(f)))
for f in [636]: ONE.append((ding(), F(f)))
for f in [744]: ONE.append((thump(80, 0.25), F(f)))
for k in range(20): ONE.append((tick() * 0.4, F(362 + k * 2)))
N = 915
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
