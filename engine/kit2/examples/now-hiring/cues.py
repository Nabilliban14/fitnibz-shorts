import sys; sys.path.insert(0, 'tools')
from sfxlib import *
for f in [110, 353, 621, 721]: ONE.append((whoosh(0.35, True), F(f)))
for f in [44, 116, 180, 264, 624, 802]: ONE.append((pop() * 0.6, F(f)))
ONE.append((flap() * 0.5, F(142)))                                        # clipboard picked up
ONE.append((thump(80, 0.25) * 0.6, F(296)))                               # "We'll be in touch" — clipboard down
for f in [306, 344]: ONE.append((rattle(0.35) * 0.35, F(f)))             # office-chair casters rolling
ONE.append((thump(110, 0.2) * 0.6, F(342)))                               # rice cake set on the desk
for f in [373, 409, 425, 451, 508]: ONE.append((tap(), F(f)))
ONE.append((ding(), F(540)))
ONE.append((thump(60, 0.4), F(692))); ONE.append((ting(2000, 0.6) * 0.6, F(694)))   # HIRED stamp
ONE.append((clink() * 0.7, F(764)))                                       # mug set down on the rice cake
N = 844
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
