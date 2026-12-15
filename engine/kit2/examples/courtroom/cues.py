import sys; sys.path.insert(0, 'tools')
from sfxlib import *
for f in [46, 171, 309, 363, 656, 695, 813, 856]: ONE.append((whoosh(0.35, True), F(f)))
for f in [60, 120, 176, 262, 318, 784, 815, 860]: ONE.append((pop() * 0.6, F(f)))
for f in [418, 456, 474, 508, 544]: ONE.append((tap(), F(f)))
for f in [592, 616]: ONE.append((ding(), F(f)))
for f in [12, 30, 664, 680, 876]: ONE.append((thump(80, 0.25), F(f)))
ONE.append((growl(0.6) * 0.4, F(318)))
N = 900
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
