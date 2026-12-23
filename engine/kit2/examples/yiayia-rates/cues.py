import sys; sys.path.insert(0, 'tools')
from sfxlib import *
for f in [178, 361, 593, 723, 856]: ONE.append((whoosh(0.35, True), F(f)))
for f in [12, 142, 188, 598, 802, 868]: ONE.append((pop() * 0.6, F(f)))
for f in [296, 616, 664, 792]: ONE.append((flap() * 0.6, F(f)))          # score card snaps up
ONE.append((thump(70, 0.35), F(329)))                                    # "Zero."
for f in [392, 420, 484, 556]: ONE.append((tap(), F(f)))
ONE.append((ding(), F(500))); ONE.append((ting(1600, 0.5) * 0.5, F(512)))
ONE.append((ting(2000, 0.6) * 0.6, F(621))); ONE.append((ting(1700, 0.5) * 0.5, F(668)))
ONE.append((thump(60, 0.4), F(842)))                                     # "Six."
for f in [876, 888, 900]: ONE.append((beep(1400, 0.12) * 0.6, F(f)))   # phone dialing
N = 915
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
