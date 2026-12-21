import sys; sys.path.insert(0, 'tools')
from sfxlib import *
for f in [53, 84, 219, 305, 419, 457, 809, 863, 919, 964]: ONE.append((whoosh(0.35, True), F(f)))
ONE.append((sparkle(0.6, 5), F(12))); ONE.append((pop() * 0.6, F(100))); ONE.append((pop() * 0.6, F(162)))
ONE.append((sparkle(0.7, 6), F(184))); ONE.append((pop() * 0.6, F(253))); ONE.append((thump(80, 0.25), F(372)))
ONE.append((bell(), F(430))); ONE.append((bell() * 0.8, F(438)))
for f in [505, 543, 559, 585, 637]: ONE.append((tap(), F(f)))
ONE.append((ding(), F(656))); ONE.append((ting(1800, 0.6) * 0.5, F(767)))
for f in [817, 833]: ONE.append((thump(110, 0.18) * 0.8, F(f)))
ONE.append((pop(), F(849))); ONE.append((thump(70, 0.35), F(885))); ONE.append((sparkle(0.8, 6), F(888)))
ONE.append((bell(), F(987))); ONE.append((bell() * 0.8, F(995))); ONE.append((growl(0.7) * 0.6, F(1004)))
N = 1052
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
