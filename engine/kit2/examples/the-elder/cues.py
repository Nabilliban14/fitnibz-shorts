import sys; sys.path.insert(0, 'tools')
from sfxlib import *
for f in [139, 216, 346, 374, 400, 431, 473, 604, 921, 968, 1088, 1146]: ONE.append((whoosh(0.35, True), F(f)))
for f in [356, 384, 410]: ONE.append((pop() * 0.6, F(f)))
for f in [363, 391, 417]: ONE.append((clink() * 0.4, F(f)))
ONE.append((ting(1500, 1.0) * 0.5, F(434))); ONE.append((sparkle(0.6, 5), F(556)))
for f in [636, 652, 724, 790]: ONE.append((tap(), F(f)))
ONE.append((ding(), F(744))); ONE.append((pop(), F(926)))
ONE.append((thump(60, 0.35), F(1046))); ONE.append((pop() * 0.6, F(1150)))
N = 1208
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
