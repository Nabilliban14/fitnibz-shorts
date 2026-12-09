import sys; sys.path.insert(0, 'tools')
from sfxlib import *
for f in [133, 224, 291, 367, 736, 785]: ONE.append((whoosh(0.35, True), F(f)))
for f in [420, 434, 456, 470, 486, 501, 544]: ONE.append((tap(), F(f)))
for f in [14, 87, 179, 226, 255, 294, 334, 740, 823]: ONE.append((pop() * 0.7, F(f)))
for i in range(3): ONE.append((pop() * 0.5, F(320 + i * 4)))
ONE.append((ding(), F(578))); ONE.append((ting(2600, 0.6), F(703))); ONE.append((clink(), F(758)))
N = 862
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
