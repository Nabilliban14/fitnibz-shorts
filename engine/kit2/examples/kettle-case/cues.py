import sys; sys.path.insert(0, 'tools')
from sfxlib import *
# The Case of the Kettle Chips (Dec 27): cut whooshes, door, footsteps, scanner beep, phone taps + dings, desk slap, receipt, stamp
for f in [125, 222, 305, 419, 505, 773, 813, 894]: ONE.append((whoosh(0.3, True) * 0.6, F(f)))
ONE.append((flap() * 0.6, F(130)))
for i in range(5): ONE.append((step(i % 2 == 0) * 0.5, F(142 + i * 12)))
ONE.append((beep(1800, 0.12), F(336))); ONE.append((thump(160, 0.2) * 0.7, F(356)))
for f in [526, 550, 588, 604, 644]: ONE.append((tap(), F(f)))
ONE.append((ding() * 0.8, F(664)))
ONE.append((thump(70, 0.35) * 0.9, F(781))); ONE.append((pop() * 0.5, F(782)))
ONE.append((flap() * 0.4, F(910))); ONE.append((thump(80, 0.3) * 0.8, F(944))); ONE.append((pop() * 0.5, F(945)))
N = 975
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
