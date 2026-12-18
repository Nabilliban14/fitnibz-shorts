import sys; sys.path.insert(0, 'tools')
from sfxlib import *
for f in [81, 169, 235, 311, 411, 606, 761, 816]: ONE.append((whoosh(0.35, True), F(f)))
ONE.append((bell(), F(8))); ONE.append((pop() * 0.6, F(96))); ONE.append((pop() * 0.6, F(176)))
ONE.append((rattle(1.2), F(240))); ONE.append((pop() * 0.6, F(262))); ONE.append((ting(2400, 0.5), F(330)))
ONE.append((tap(), F(430))); ONE.append((beep(1800, 0.09), F(456))); ONE.append((thump(90, 0.25), F(478)))
for f in [522, 536, 569, 580]: ONE.append((tap(), F(f)))
ONE.append((sparkle(0.8, 7), F(610))); ONE.append((pop() * 0.6, F(690))); ONE.append((pop() * 0.6, F(712)))
ONE.append((pop() * 0.6, F(780))); ONE.append((thump(70, 0.3), F(892)))
N = 945
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
