import sys; sys.path.insert(0, 'tools')
from sfxlib import *
def clap1():
    n = int(0.06 * SR); x = bp(rng.standard_normal(n), 700, 3200) * np.exp(-np.arange(n) / (0.012 * SR)); return x
def applause(d=2.0, dens=28):
    out = np.zeros(int((d + 0.3) * SR))
    for k in range(int(d * dens)): t = rng.random() * d; place(out, clap1() * (0.5 + 0.5 * rng.random()) * min(1, (t + 0.1) / 0.3) * min(1, (d - t + 0.1) / 0.5), t)
    return out
def munch(d=0.7):
    out = np.zeros(int((d + 0.2) * SR))
    for k in range(int(d * 5)):
        n = int(0.09 * SR); x = lp_fast(rng.standard_normal(n), 1400) * np.exp(-np.arange(n) / (0.03 * SR)); place(out, x, k / 5 + 0.02 * rng.random())
    return out
for f in [4, 12, 20, 28]: ONE.append((clink() * 0.8, F(f)))            # aunt taps her glass
ONE.append((pop() * 0.6, F(10)))                                       # award card
ONE.append((pop() * 0.7, F(102))); ONE.append((applause(1.6), F(104)))  # MALIK! + applause
ONE.append((whoosh(0.4, True, 300, 3000) * 0.6, F(104)))               # he jumps up
ONE.append((whoosh(0.5, False, 300, 5000), F(124))); ONE.append((harp(False) * 0.6, F(130)))   # into the flashback
ONE.append((pop() * 0.5, F(136)))
ONE.append((whoosh(0.4, True, 300, 5000), F(232)))                     # back to the present
ONE.append((applause(1.3, 22), F(240))); ONE.append((pop() * 0.5, F(240)))   # "Speech!"
ONE.append((sparkle(0.6, 6) * 0.6, F(258)))                             # trophy in his hand
ONE.append((clink() * 0.6, F(315)))                                    # fork picked up
ONE.append((clink() * 0.5, F(347)))                                    # fork laid down
ONE.append((flap() * 0.4, F(352)))                                     # phone out of the pocket
for f in [384, 418, 438, 458, 492]: ONE.append((tap(), F(f)))
ONE.append((whoosh(0.3, True, 400, 4000) * 0.4, F(460)))               # list re-sorts
ONE.append((ding(), F(540)))                                           # Meets every filter
ONE.append((flap() * 0.4, F(652))); ONE.append((pop() * 0.5, F(663)))  # bar out of the pocket
for f in [645, 650, 655, 660, 665]: ONE.append((pop() * 0.35, F(f)))   # timeline chips
ONE.append((flap() * 0.4, F(686)))                                     # bar back in the pocket
ONE.append((sparkle(0.5, 5) * 0.4, F(725))); ONE.append((sparkle(0.5, 5) * 0.4, F(760)))
ONE.append((flap() * 0.4, F(808)))                                     # grandma's phone
ONE.append((pop() * 0.5, F(812)))
ONE.append((applause(1.7, 26), F(816)))                                # aunt claps him off
ONE.append((thump(110, 0.2) * 0.6, F(829)))                            # trophy set on the table
ONE.append((thump(70, 0.3) * 0.7, F(836)))                             # sits back down
ONE.append((clink() * 0.5, F(842)))                                    # fork picked up
for b in [858, 886]: ONE.append((clink() * 0.35, F(b - 8))); ONE.append((munch(0.7), F(b + 9)))
ONE.append((clink() * 0.35, F(906)))
N = 912
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
