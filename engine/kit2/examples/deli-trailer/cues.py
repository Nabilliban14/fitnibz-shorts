import sys; sys.path.insert(0, 'tools')
from sfxlib import *
for f in [52, 108, 186, 263, 361, 634, 690, 767]: ONE.append((whoosh(0.45, True, 200, 3000), F(f)))
ONE.append((thump(55, 0.6), F(2))); ONE.append((bell(), F(222))); ONE.append((thump(70, 0.35), F(301)))
for f in [437, 462, 536, 562]: ONE.append((tap(), F(f)))
ONE.append((ding(), F(606))); ONE.append((pop(), F(636))); ONE.append((rattle(1.6) * 0.4, F(700))); ONE.append((tick(), F(800))); ONE.append((tick(), F(830)))
N = 870
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
