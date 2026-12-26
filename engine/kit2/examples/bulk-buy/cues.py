import sys; sys.path.insert(0, 'tools')
from sfxlib import *
# Bought in Bulk (Dec 27): cut whooshes, flatbed rattle + steps, callout pop, Dre steps + facepalm, phone taps + ding, stamp
for f in [115, 201, 306, 463, 746]: ONE.append((whoosh(0.3, True) * 0.6, F(f)))
ONE.append((rattle(2.3) * 0.45, F(120)))
for i in range(6): ONE.append((step(i % 2 == 0) * 0.45, F(122 + i * 12)))
ONE.append((pop() * 0.5, F(258)))
for i in range(3): ONE.append((step(i % 2 == 0) * 0.45, F(308 + i * 9)))
ONE.append((thump(140, 0.15) * 0.7, F(352)))
for f in [492, 528, 546, 566, 610]: ONE.append((tap(), F(f)))
ONE.append((ding() * 0.8, F(630)))
ONE.append((thump(140, 0.15) * 0.7, F(836))); ONE.append((thump(70, 0.35) * 0.9, F(830))); ONE.append((pop() * 0.5, F(831)))
N = 860
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
