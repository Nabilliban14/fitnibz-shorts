import sys; sys.path.insert(0, 'tools')
from sfxlib import *
for f in [71, 159, 186, 266, 334, 418, 733, 781, 855]: ONE.append((whoosh(0.35, True), F(f)))
ONE.append((ding(), F(8))); ONE.append((pop() * 0.6, F(100))); ONE.append((flap(), F(160)))
for f in [192, 272, 340]: ONE.append((pop() * 0.6, F(f)))
ONE.append((thump(70, 0.3), F(368)))
for f in [444, 563, 620, 636, 660]: ONE.append((tap(), F(f)))
ONE.append((beep(1500, 0.12), F(478))); ONE.append((thump(90, 0.25), F(494))); ONE.append((ding(), F(706))); ONE.append((ding(), F(788))); ONE.append((sparkle(0.7, 6), F(870)))
N = 920
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
