import sys; sys.path.insert(0, 'tools')
from sfxlib import *
for f in [163, 218, 335, 358, 701, 820]: ONE.append((whoosh(0.3, True), F(f)))
ONE.append((beep(2600, 0.35), F(255))); ONE.append((tick(), F(283)))
ONE.append((beep(2600, 0.5), F(336)))
for f in [402, 440, 458, 480]: ONE.append((tap(), F(f)))
ONE.append((thump(80, 0.3), F(703))); ONE.append((sparkle(0.8, 8), F(706)))
ONE.append((beep(420, 0.6), F(797)))
ONE.append((pop() * 0.6, F(912)))
N = 933
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
