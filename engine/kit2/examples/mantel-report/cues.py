import sys; sys.path.insert(0, 'tools')
from sfxlib import *
def sip():
    tt = t_(0.35); return bp(rng.standard_normal(len(tt)), 600, 3000) * np.sin(np.pi * tt / 0.35) ** 2 * (0.6 + 0.4 * np.sin(2 * np.pi * 9 * tt))
def rustle(d=0.4):
    out = np.zeros(int(d * SR) + 2000)
    for k in range(7): place(out, bp(rng.standard_normal(int(0.05 * SR)), 1500, 7000) * np.exp(-t_(0.05) * 60), k * d / 7 + 0.02 * rng.random())
    return out
for f in [129, 285, 421, 471, 558, 786, 838, 896]: ONE.append((whoosh(0.35, True), F(f)))
ONE.append((pop() * 0.6, F(6)))                                                 # lower third
for f in [134, 208, 288, 424, 474, 517, 903]: ONE.append((pop() * 0.6, F(f)))     # report tags
for f in [297, 333, 807]: ONE.append((sip() * 0.7, F(f)))                       # sips
ONE.append((pop() * 0.5, F(362)))                                               # 27 g callout
ONE.append((clink() * 0.7, F(432)))                                             # mug one set down
ONE.append((rustle(), F(450)))                                                  # hand on the cocoa tin (packets)
for f in [480, 492, 504]: ONE.append((tick() * 0.6, F(f)))                       # wooden creak: he can't move
ONE.append((thump(70, 0.3), F(559)))                                            # Wait.
for f in [590, 622, 661, 685, 714]: ONE.append((tap(), F(f)))                    # phone taps
ONE.append((ding(), F(736)))                                                    # Meets every filter
ONE.append((thump(60, 0.4), F(812)))                                            # APPROVED stamp
for f in range(842, 860, 8): ONE.append((step(False) * 0.45, F(f)))             # slipper steps
ONE.append((clink() * 0.6, F(882)))                                             # tiny mug on the mantel
N = 930
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
