import sys; sys.path.insert(0, 'tools')
from sfxlib import *
for f in [92, 267, 352, 701, 721, 775]: ONE.append((whoosh(0.35, True), F(f)))
for f in [98, 118, 272]: ONE.append((clink(), F(f)))
for f in [156, 202, 234, 312, 336, 711, 739, 761]: ONE.append((pop() * 0.5, F(f)))
for f in [190, 300]: ONE.append((thump(80, 0.25), F(f)))
for f in [412, 458, 476, 494, 524]: ONE.append((tap(), F(f)))
ONE.append((ding(), F(600))); ONE.append((beep(2200, 0.25), F(664)))
for f in [826, 892]: ONE.append((flap(), F(f)))
for f in [836, 853]: ONE.append((tick(), F(f)))
ONE.append((thump(70, 0.3), F(853))); ONE.append((ding(), F(930)))
N = 969
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
