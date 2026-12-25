import sys; sys.path.insert(0, 'tools')
from sfxlib import *
def crinkle(d=0.35):
    n = int(d * SR); x = rng.standard_normal(n) * (rng.random(n) < 0.25) * env(n, 0.01, d * 0.6, 0.3, 0.08)
    return hp(x, 2500) * 0.5
for f in [149, 273, 391, 471, 741, 867]: ONE.append((whoosh(0.3, True) * 0.5, F(f)))          # soft cut whooshes
for f in [8, 20, 32, 752, 764, 776]: ONE.append((step(f % 24 < 12) * 0.5, F(f)))               # porch footsteps
ONE.append((pop() * 0.5, F(36)))                                                               # TYPE 2 DIABETES chip
for f in [206, 238, 322, 350, 434, 924, 950]: ONE.append((tick() * 0.9, F(f)))                 # translation card snaps
for f in [151, 276, 394, 816, 871]: ONE.append((tick() * 0.4, F(f)))                           # subtitle bar
ONE.append((crinkle(0.4), F(176))); ONE.append((crinkle(0.3), F(193)))                         # foil plate handover
ONE.append((rattle(0.35) * 0.35, F(294))); ONE.append((rattle(0.25) * 0.45, F(311)))           # cookie tin
ONE.append((crinkle(0.45), F(402))); ONE.append((crinkle(0.3), F(419)))                        # foil tray
ONE.append((rattle(0.5) * 0.3, F(436)))                                                        # stack teeters
for f in [518, 539, 556, 573, 581, 628]: ONE.append((tap(), F(f)))                             # phone taps
for i in range(7): ONE.append((tap() * 0.35, F(584 + i * 2)))                                  # typing "cookies"
ONE.append((ding() * 0.8, F(648)))                                                             # verdict
ONE.append((pop() * 0.5, F(744)))                                                              # NEXT SUNDAY
ONE.append((flap() * 0.4, F(912)))                                                             # box hug
N = 1005
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
