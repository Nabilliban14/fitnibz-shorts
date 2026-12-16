import sys; sys.path.insert(0, 'tools')
from sfxlib import *
for f in [151, 246, 323, 406, 656]: ONE.append((whoosh(0.35, True), F(f)))
for f in [40, 199, 277, 670, 784, 800, 814]: ONE.append((pop() * 0.7, F(f)))
for f in [20, 50, 80, 110, 140]: ONE.append((thump(160, 0.08) * 0.6, F(f)))
for f in [410, 430, 450, 482, 496, 536]: ONE.append((tap(), F(f)))
for f in [572, 612]: ONE.append((ding(), F(f)))
ONE.append((scratch() * 0.5, F(730))); ONE.append((thump(70, 0.3), F(735)))
N = 836
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
