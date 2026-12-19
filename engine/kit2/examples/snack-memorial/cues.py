import sys; sys.path.insert(0, 'tools')
from sfxlib import *
for f in [121, 152, 185, 248, 327, 735, 785, 861]: ONE.append((whoosh(0.35, True), F(f)))
ONE.append((ting(1250, 1.2) * 0.6, F(14))); ONE.append((pop() * 0.6, F(132))); ONE.append((pop() * 0.6, F(266))); ONE.append((thump(80, 0.25), F(292)))
ONE.append((pop() * 0.5, F(540)))
for f in [386, 423, 436, 446, 456, 463, 485, 632]: ONE.append((tap(), F(f)))
ONE.append((ding(), F(664))); ONE.append((whoosh(0.3, False, 200, 1500), F(795))); ONE.append((thump(60, 0.3), F(816)))
ONE.append((sparkle(0.7, 6), F(818))); ONE.append((pop() * 0.6, F(861)))
N = 895
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
