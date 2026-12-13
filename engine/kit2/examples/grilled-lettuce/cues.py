import sys; sys.path.insert(0, 'tools')
from sfxlib import *
for f in [112, 215, 257, 651, 755, 848]: ONE.append((whoosh(0.35, True), F(f)))
for f in [6, 116, 440, 560, 852]: ONE.append((pop() * 0.7, F(f)))
for f in [217, 700, 773, 814]: ONE.append((thump(80, 0.25), F(f)))
ONE.append((sparkle(0.8, 7), F(162)))
for f in [282, 292, 384]: ONE.append((tap(), F(f)))
ONE.append((ding(), F(410)))
N = 927
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
