import sys; sys.path.insert(0, 'tools')
from sfxlib import *
for f in [106, 233, 281, 326, 413, 736, 768, 843]: ONE.append((whoosh(0.35, True), F(f)))
ONE.append((pop() * 0.6, F(18))); ONE.append((pop() * 0.6, F(112))); ONE.append((thump(80, 0.25), F(236)))
ONE.append((thump(70, 0.3), F(296))); ONE.append((flap() * 0.6, F(392)))
for f in [442, 472, 491, 511, 579]: ONE.append((tap(), F(f)))
ONE.append((ding(), F(600))); ONE.append((pop(), F(744))); ONE.append((pop() * 0.6, F(786)))
ONE.append((rattle(0.6) * 0.5, F(850)))
N = 892
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
