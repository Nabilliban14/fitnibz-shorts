import sys; sys.path.insert(0, 'tools')
from sfxlib import *
for f in [112, 246, 290, 332, 387, 690, 783, 826]: ONE.append((whoosh(0.35, True), F(f)))
for f in [434, 472, 492, 510, 570]: ONE.append((tap(), F(f)))
for f in [6, 46, 82, 156, 700, 726, 800, 872]: ONE.append((pop() * 0.7, F(f)))
for f in [118, 698]: ONE.append((clink(), F(f)))
for f in [255, 272, 297, 314, 744, 762, 858, 878, 896]: ONE.append((pop() * 0.3, F(f + 6)))
ONE.append((growl(0.7), F(348))); ONE.append((ding(), F(640)))
N = 912
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
