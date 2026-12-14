import sys; sys.path.insert(0, 'tools')
from sfxlib import *
for f in [99, 221, 326, 363, 680, 768]: ONE.append((whoosh(0.35, True), F(f)))
for f in [68, 112, 278, 690, 852]: ONE.append((pop() * 0.7, F(f)))
for f in [190, 196, 202, 330, 336, 735, 741]: ONE.append((tick(), F(f)))
for f in [398, 416, 445, 466, 488, 550]: ONE.append((tap(), F(f)))
ONE.append((ding(), F(608))); ONE.append((ding(), F(650)))
ONE.append((thump(80, 0.25), F(751))); ONE.append((thump(90, 0.2), F(772)))
N = 899
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
