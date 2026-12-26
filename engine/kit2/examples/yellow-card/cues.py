import sys; sys.path.insert(0, 'tools')
from sfxlib import *
# Yellow Card (Dec 27): cut whooshes, whistle, card pops, phone taps + ding, bowling ball roll + gutter clunk, red card
for f in [90, 151, 196, 361, 421, 469, 806, 881]: ONE.append((whoosh(0.3, True) * 0.6, F(f)))
ONE.append((pop() * 0.4, F(176)))
ONE.append((beep(3000, 0.18) * 0.8, F(199))); ONE.append((beep(3300, 0.28) * 0.8, F(205)))
ONE.append((pop() * 0.6, F(334))); ONE.append((thump(120, 0.2) * 0.6, F(339)))
for f in [498, 532, 550, 564, 606]: ONE.append((tap(), F(f)))
ONE.append((ding() * 0.8, F(626)))
ONE.append((thump(90, 0.25) * 0.7, F(842))); ONE.append((rattle(1.2) * 0.5, F(843))); ONE.append((thump(60, 0.3) * 0.7, F(862)))
ONE.append((beep(3000, 0.16) * 0.8, F(882))); ONE.append((pop() * 0.6, F(888))); ONE.append((thump(70, 0.35) * 0.8, F(892)))
N = 940
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
