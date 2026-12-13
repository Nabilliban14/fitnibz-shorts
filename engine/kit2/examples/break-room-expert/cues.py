import sys; sys.path.insert(0, 'tools')
from sfxlib import *
for f in [123, 208, 691, 788]: ONE.append((whoosh(0.35, True), F(f)))
for f in [6, 96, 792]: ONE.append((pop() * 0.7, F(f)))
for f in [186, 360, 770]: ONE.append((thump(80, 0.25), F(f)))
ONE.append((beep(2600, 0.35), F(262))); ONE.append((beep(2600, 0.35), F(748)))
for f in [232, 400, 435, 452, 472, 518, 712]: ONE.append((tap(), F(f)))
ONE.append((ding(), F(645)))
for f in [810, 818, 826]: ONE.append((tick(), F(f)))
N = 846
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
