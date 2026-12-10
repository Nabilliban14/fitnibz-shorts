import sys; sys.path.insert(0, 'tools')
from sfxlib import *
for f in [150, 300, 410, 877, 958]: ONE.append((whoosh(0.35, True), F(f)))
for f in [474, 490, 562, 622, 648, 698]: ONE.append((tap(), F(f)))
for f in [8, 112, 158, 190, 230, 303, 312, 900, 975]: ONE.append((pop() * 0.7, F(f)))
ONE.append((thump(80, 0.25), F(372))); ONE.append((ding(), F(830)))
N = 1041
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
