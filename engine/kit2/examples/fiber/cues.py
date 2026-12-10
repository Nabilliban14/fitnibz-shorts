import sys; sys.path.insert(0, 'tools')
from sfxlib import *
for f in [49, 200, 328, 733, 781, 819]: ONE.append((whoosh(0.35, True), F(f)))
for f in [396, 418, 490, 600]: ONE.append((tap(), F(f)))
for f in [6, 90, 150, 203, 742, 784]: ONE.append((pop() * 0.7, F(f)))
ONE.append((thump(80, 0.25), F(266))); ONE.append((ding(), F(515))); ONE.append((thump(70, 0.3), F(854)))
N = 913
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
