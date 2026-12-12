import sys; sys.path.insert(0, 'tools')
from sfxlib import *
# cuts: whooshes; overlays: pops; taps; door rattle; stamp thumps
for f in [114, 204, 290, 371, 724, 791, 812, 867]: ONE.append((whoosh(0.35, True), F(f)))
for f in [8, 74, 117, 207, 293, 374, 728, 874]: ONE.append((pop() * 0.7, F(f)))
for f in [158, 258, 794, 829]: ONE.append((thump(80, 0.25), F(f)))
ONE.append((rattle(0.9) * 0.6, F(331)))
for f in [476, 486, 510, 532, 560]: ONE.append((tap(), F(f)))
ONE.append((ding(), F(594))); ONE.append((ting(2600, 0.6), F(683))); ONE.append((sparkle(0.8, 7), F(742)))
N = 920
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
