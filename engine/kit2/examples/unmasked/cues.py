import sys; sys.path.insert(0, 'tools')
from sfxlib import *
# cuts
for f in [124, 211, 298, 433, 553, 712, 768]: ONE.append((whoosh(0.3, True), F(f)))
# sips
for f in [10, 78, 718]: ONE.append((pop() * 0.5, F(f + 6)))
# suspicious beats + sugar cubes dropping
ONE.append((harp(False) * 0.5, F(166)))
for i in range(12): ONE.append((tick() * 0.6, F(222 + i * 3.33 + 4)))
ONE.append((thump(70, 0.35), F(242)))
# phone taps + verdict
for f in [340, 399, 407, 586]: ONE.append((tap(), F(f)))
ONE.append((ding(), F(656)))
# unmaskings: grab, whoosh-pop off, sparkle reveal
for s, r in [(460, 486), (848, 884)]:
    ONE.append((scratch() * 0.3, F(s - 6))); ONE.append((whoosh(0.35, True, 600, 7000), F(s - 2))); ONE.append((pop(), F(s)))
    ONE.append((sparkle(0.8, 8), F(s + 4))); ONE.append((thump(80, 0.3), F(r)))
ONE.append((ting(2600, 0.6), F(738)))
N = 925
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
